import { GuidedDetailsRequired, guidedDetailFields } from './guided-required-details';
import { inject } from '@angular/core';
import {
  Observable,
  defer,
  exhaustMap,
  filter,
  map,
  of,
  switchMap,
  take,
  tap,
  timeout,
  timer,
} from 'rxjs';
import { AuthSession, organizationIdFor } from '../../core/auth/auth-session.service';
import {
  AiAssistantService,
  AiSessionResponse,
} from '../../features/ai-assistant/ai-assistant.service';
import { recordValue } from '../forms/value-conversion';

const record = (value: unknown): Record<string, unknown> => recordValue(value) ?? {};

/** Page-scoped coordinator. Chat journeys keep their own navigation and workflow. */
export type GuidedChannel = 'event' | 'raffle' | 'auction' | 'workshop' | 'store';

export class ChannelGuidedCreationService {
  constructor(readonly channel: GuidedChannel = 'event') {}
  private prepared = false;
  private preparedResponse: AiSessionResponse | null = null;
  private createdResult: Record<string, unknown> | null = null;
  private requestedAvailability: boolean | null = null;
  private readonly ai = inject(AiAssistantService);
  private owner = '';
  private conversationId = '';
  private intake: Record<string, unknown> | null = null;
  private pending: { key: string; id: string } | null = null;
  private purpose = '';
  private followupPurpose: string | null = null;
  private followupAnswers: Record<string, unknown> = {};
  private savedEdits = '';
  private publishRequested = false;

  get publicationStarted(): boolean {
    return (
      this.publishRequested ||
      this.prepared ||
      !!this.pending?.key.includes(`generate_${this.channel}_draft`)
    );
  }

  recommend(
    session: AuthSession,
    purpose: string,
    details: Record<string, unknown> = {},
  ): Observable<Record<string, unknown>> {
    return defer(() => {
      this.checkOwner(session);
      if (this.followupPurpose === purpose) details = { ...this.followupAnswers, ...details };
      const intakeKey = JSON.stringify({ purpose, details });
      if (this.publishRequested)
        throw new Error('Finish the current publish request before starting another channel.');
      if (intakeKey !== this.purpose && this.pending)
        throw new Error('Check the current recommendation before changing its purpose.');
      if (intakeKey !== this.purpose && this.followupPurpose !== purpose) {
        this.followupPurpose = null;
        this.followupAnswers = {};
        this.conversationId = '';
        this.intake = null;
        this.prepared = false;
        this.preparedResponse = null;
        this.createdResult = null;
        this.requestedAvailability = null;
        this.savedEdits = '';
        this.purpose = intakeKey;
      }
      this.purpose = intakeKey;
      const intake$ = this.intake
        ? of(this.intake)
        : this.request(session, {
            action_type: 'start_journey',
            creation_source: 'ai_guided',
            channel: this.channel,
            chat_type: 'journey',
            message: `Start ${this.channel}`,
          }).pipe(
            map((response) => {
              const data = response.blocks?.find(
                (block) => record(block.data?.['ui'])['fields'],
              )?.data;
              if (!data) throw new Error('Unable to start recommendations. Please try again.');
              this.intake = data;
              return data;
            }),
          );
      return intake$.pipe(
        switchMap((data) =>
          this.request(session, {
            conversation_id: this.conversationId,
            journey_instance_id: data['journey_instance_id'],
            journey_type: data['journey_type'] || `create_${this.channel}`,
            channel: this.channel,
            chat_type: 'journey',
            message: 'Start Recommendation',
            ui_action: 'submit_journey_intake',
            input_source: 'form',
            ui_submission: {
              data: {
                ...details,
                [this.channel === 'event' ? 'purpose' : `${this.channel}_purpose`]: purpose,
              },
            },
          }),
        ),
        map((response) => {
          const requested = response.blocks?.find(block => block.data && guidedDetailFields(block.data).length)?.data;
          if (requested) {
            this.intake = { ...this.intake, ...requested };
            this.followupPurpose = purpose;
            this.followupAnswers = details;
            throw new GuidedDetailsRequired(requested);
          }
          const recommendation = response.blocks?.find(
            (block) => block.type === `${this.channel}_recommendation`,
          )?.data;
          if (!recommendation) {
            const followup = response.blocks?.find((block) => record(block.data?.['ui'])['fields']);
            const ui = record(followup?.data?.['ui']);
            throw new Error(
              String(
                ui['description'] ||
                  followup?.data?.['message'] ||
                  'Add the required dates, location and other details to your purpose, then try again.',
              ),
            );
          }
          this.followupPurpose = null;
          this.followupAnswers = {};
          return recommendation;
        }),
      );
    });
  }

  save(session: AuthSession, values: Record<string, unknown>): Observable<Record<string, unknown>> {
    return this.publish(session, values, false);
  }

  publish(
    session: AuthSession,
    values: Record<string, unknown>,
    makeAvailable = true,
  ): Observable<Record<string, unknown>> {
    return defer(() => {
      this.checkOwner(session);
      if (!this.conversationId) throw new Error('Generate a recommendation before publishing.');
      if (!this.publicationStarted) this.requestedAvailability = null;
      if (this.requestedAvailability !== null && this.requestedAvailability !== makeAvailable)
        throw new Error('Finish the current Save or Publish request before switching actions.');
      this.requestedAvailability = makeAvailable;
      if (this.createdResult) return of(this.createdResult);
      const edits = JSON.stringify(values);
      if (this.publishRequested && edits !== this.savedEdits) {
        throw new Error('Check the publish result before changing these details.');
      }
      const update$: Observable<AiSessionResponse | null> =
        edits === this.savedEdits
          ? of(null)
          : this.request(session, {
              conversation_id: this.conversationId,
              action_type: `modify_${this.channel}_recommendation`,
              action_payload: { 'channel-data-updates': values },
              message: `Apply ${this.channel} changes`,
            }).pipe(
              tap(() => {
                this.savedEdits = edits;
                this.prepared = false;
              }),
            );
      return update$.pipe(
        switchMap(() => {
          if (this.channel === 'event' || this.prepared) return of(null);
          // Existing server workflows require preparation. Keep it inside the single
          // Publish operation; do not expose an extra draft step or change Chat actions.
          return this.request(session, {
            conversation_id: this.conversationId,
            action_type: `generate_${this.channel}_draft`,
            action_payload: { 'channel-data-updates': values },
            message: `Prepare ${this.channel} for publication`,
          }).pipe(
            tap((response) => {
              if (!response.blocks?.some((block) => block.type === `${this.channel}_draft_review`))
                throw new Error('Preparation was not confirmed. Retry before publishing.');
              this.prepared = true;
              this.preparedResponse = response;
            }),
          );
        }),
        switchMap(() => {
          this.publishRequested = true;
          if (this.channel === 'store' && !makeAvailable) return of(this.preparedResponse!);
          return this.request(session, {
            conversation_id: this.conversationId,
            action_type:
              !makeAvailable && this.channel !== 'event'
                ? `approve_${this.channel}_draft`
                : `publish_${this.channel}`,
            ...(['event', 'raffle', 'auction'].includes(this.channel)
              ? { action_payload: { guided_make_available: makeAvailable } }
              : {}),
            message: `${makeAvailable ? 'Publish' : 'Save'} ${this.channel}`,
          });
        }),
        map((response) => {
          const result = response.blocks?.find(
            (block) =>
              block.type ===
              (this.channel === 'event'
                ? 'event_publish_success'
                : this.channel === 'store'
                  ? makeAvailable
                    ? 'store_published'
                    : 'store_draft_review'
                  : `${this.channel}_draft_created`),
          )?.data;
          if (!result)
            throw new Error(
              'Publication is not confirmed. Check the publish result before making changes.',
            );
          this.createdResult = result;
          return result;
        }),
      );
    });
  }

  /** Resume a known in-flight request on retry rather than submit it twice. */
  private request(
    session: AuthSession,
    payload: Record<string, unknown>,
  ): Observable<AiSessionResponse> {
    const key = JSON.stringify(payload);
    if (this.pending && this.pending.key !== key) {
      throw new Error(
        'A request is still processing. Check its status before starting another action.',
      );
    }
    const start$: Observable<AiSessionResponse> = this.pending
      ? of({ session_id: this.pending.id })
      : this.ai.createSession(session, payload).pipe(timeout(30000));
    return start$.pipe(
      switchMap((response) => {
        if ('conversation_id' in response && response.conversation_id)
          this.conversationId = response.conversation_id;
        if (!response.session_id)
          throw new Error(
            'The request did not return a status identifier. Publication has not been confirmed.',
          );
        const id = response.session_id;
        this.pending = { key, id };
        return timer(0, 2000).pipe(
          exhaustMap(() => this.ai.getSessionStatus(session, id).pipe(timeout(30000))),
          tap((status) => {
            if (status.conversation_id) this.conversationId = status.conversation_id;
          }),
          filter(
            (status) =>
              !['processing', 'queued', 'created'].includes(
                status.session_state || status.state || '',
              ) &&
              !status.blocks?.some(
                (block) => block.type === `${this.channel}_recommendation_processing`,
              ),
          ),
          take(1),
          timeout(660000),
        );
      }),
      map((response) => {
        this.pending = null;
        const failure = response.blocks?.find(
          (block) =>
            block.type === 'error' ||
            block.type === `${this.channel}_publish_failed` ||
            block.type === `${this.channel}_draft_failed`,
        );
        if (
          failure ||
          ['failed', 'error'].includes(response.session_state || response.state || '')
        ) {
          throw new Error(
            String(
              failure?.data?.['message'] ||
                failure?.data?.['text'] ||
                'The request failed. Please try again.',
            ),
          );
        }
        return response;
      }),
    );
  }

  private checkOwner(session: AuthSession): void {
    const owner = organizationIdFor(session);
    if (!owner || (this.owner && owner !== this.owner)) {
      throw new Error('Your organization changed. Reopen the creation page to continue.');
    }
    this.owner = owner;
  }
}
