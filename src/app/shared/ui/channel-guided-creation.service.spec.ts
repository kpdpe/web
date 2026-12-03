import { GuidedDetailsRequired } from './guided-required-details';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom, of, throwError } from 'rxjs';
import { ChannelGuidedCreationService, GuidedChannel } from './channel-guided-creation.service';
import { AiAssistantService } from '../../features/ai-assistant/ai-assistant.service';
import { AuthSession } from '../../core/auth/auth-session.service';

for (const channel of ['raffle', 'auction', 'workshop', 'store'] as GuidedChannel[]) {
  describe(`${channel} page-guided creation`, () => {
    const session = {
      accountType: 'staff',
      accountId: 'staff',
      organizationId: 'org',
    } as AuthSession;
    const create = vi.fn();
    const status = vi.fn();
    let flow: ChannelGuidedCreationService;
    const purpose =
      'Create a community fundraiser supporting children and families in our local area.';
    const edits = {
      name: 'Edited recommendation',
      campaign_id: 'chosen-campaign',
      items: [{ name: 'Gift', price: 20 }],
    };
    const successType = channel === 'store' ? 'store_published' : `${channel}_draft_created`;
    beforeEach(() => {
      vi.useFakeTimers();
      create.mockReset();
      status.mockReset();
      TestBed.configureTestingModule({
        providers: [
          {
            provide: AiAssistantService,
            useValue: { createSession: create, getSessionStatus: status },
          },
        ],
      });
      flow = TestBed.runInInjectionContext(() => new ChannelGuidedCreationService(channel));
      create.mockImplementation((_session, payload) =>
        of({
          session_id: payload.action_type || payload.ui_action,
          conversation_id: 'conversation',
        }),
      );
      status.mockImplementation((_session, id) =>
        of({
          session_state: 'completed',
          conversation_id: 'conversation',
          blocks: [
            id === 'start_journey'
              ? {
                  type: 'journey_intake',
                  data: {
                    journey_instance_id: 'journey',
                    ui: { fields: [{ name: `${channel}_purpose` }] },
                  },
                }
              : id === `generate_${channel}_draft`
                ? { type: `${channel}_draft_review`, data: {} }
                : id === `publish_${channel}` || id === `approve_${channel}_draft`
                  ? { type: successType, data: { result: { resource: { resource_id: 'saved' } } } }
                  : {
                      type: `${channel}_recommendation`,
                      data: { result: { recommended_values: { name: 'Recommendation' } } },
                    },
          ],
        }),
      );
    });
    afterEach(() => vi.useRealTimers());
    async function recommend() {
      const task = firstValueFrom(flow.recommend(session, purpose));
      await vi.runAllTimersAsync();
      return task;
    }
    it('keeps recommendation and publication on the page and carries edited association and items', async () => {
      await recommend();
      const task = firstValueFrom(flow.publish(session, edits));
      await vi.runAllTimersAsync();
      await task;
      expect(create.mock.calls.map((call) => call[1].action_type || call[1].ui_action)).toEqual([
        'start_journey',
        'submit_journey_intake',
        `modify_${channel}_recommendation`,
        `generate_${channel}_draft`,
        `publish_${channel}`,
      ]);
      expect(create.mock.calls[1][1].ui_submission.data[`${channel}_purpose`]).toBe(purpose);
      expect(create.mock.calls[2][1].action_payload['channel-data-updates']).toEqual(edits);
      expect(create.mock.calls[3][1].action_payload['channel-data-updates']).toEqual(edits);
      expect(create.mock.calls.every((call) => call[0] === session)).toBe(true);
    });
    it('saves a closed record without requesting public availability or creating twice', async () => {
      await recommend();
      const task = firstValueFrom(flow.save(session, edits));
      await vi.runAllTimersAsync();
      await task;
      const actions = create.mock.calls.map((call) => call[1].action_type || call[1].ui_action);
      expect(actions).toEqual([
        'start_journey',
        'submit_journey_intake',
        `modify_${channel}_recommendation`,
        `generate_${channel}_draft`,
        ...(channel === 'store' ? [] : [`approve_${channel}_draft`]),
      ]);
      expect(
        create.mock.calls.every((call) => !call[1].action_payload?.guided_make_available),
      ).toBe(true);
      const count = create.mock.calls.length;
      await firstValueFrom(flow.save(session, edits));
      expect(create).toHaveBeenCalledTimes(count);
      await expect(firstValueFrom(flow.publish(session, edits))).rejects.toThrow(
        'switching actions',
      );
    });
    it('opens only channels that require the explicit guided availability flag', async () => {
      await recommend();
      const task = firstValueFrom(flow.publish(session, edits));
      await vi.runAllTimersAsync();
      await task;
      const publish = create.mock.calls.find(
        (call) => call[1].action_type === `publish_${channel}`,
      )![1];
      expect(publish.action_payload?.guided_make_available).toBe(
        ['raffle', 'auction'].includes(channel) ? true : undefined,
      );
    });
    for (const interrupted of [`generate_${channel}_draft`, `publish_${channel}`]) {
      it(`resumes ${interrupted} without duplicating requests`, async () => {
        await recommend();
        const normal = status.getMockImplementation()!;
        status.mockImplementation((owner, id) =>
          id === interrupted ? throwError(() => new Error('Offline')) : normal(owner, id),
        );
        const attempt = firstValueFrom(flow.publish(session, edits)).catch(
          (error) => error.message,
        );
        await vi.runAllTimersAsync();
        expect(await attempt).toBe('Offline');
        status.mockImplementation(normal);
        const retry = firstValueFrom(flow.publish(session, edits));
        await vi.runAllTimersAsync();
        await retry;
        expect(
          create.mock.calls.filter((call) => call[1].action_type === interrupted),
        ).toHaveLength(1);
      });
    }
    it('submits channel-specific intake details without changing the purpose', async () => {
      const task = firstValueFrom(
        flow.recommend(session, purpose, { workshop_frequency: 'weekly' }),
      );
      await vi.runAllTimersAsync();
      await task;
      expect(create.mock.calls[1][1].ui_submission.data).toMatchObject({
        [channel + '_purpose']: purpose,
        workshop_frequency: 'weekly',
      });
    });
    it('never publishes when preparation is unconfirmed', async () => {
      await recommend();
      const normal = status.getMockImplementation()!;
      status.mockImplementation((owner, id) =>
        id === `generate_${channel}_draft`
          ? of({ session_state: 'completed', blocks: [] })
          : normal(owner, id),
      );
      const task = firstValueFrom(flow.publish(session, edits)).catch((error) => error.message);
      await vi.runAllTimersAsync();
      expect(await task).toContain('Preparation was not confirmed');
      expect(create.mock.calls.some((call) => call[1].action_type === `publish_${channel}`)).toBe(
        false,
      );
    });
    it('rejects an organization change before any mutation', async () => {
      await recommend();
      await expect(
        firstValueFrom(flow.publish({ ...session, organizationId: 'other' }, edits)),
      ).rejects.toThrow('organization changed');
      expect(create).toHaveBeenCalledTimes(2);
    });
  });
}


for (const channel of ['event', 'raffle', 'auction', 'workshop', 'store'] as GuidedChannel[]) {
  describe(`${channel} additional details continuation`, () => {
    it('keeps the journey, accumulates answers, and starts fresh for a new purpose', async () => {
      vi.useFakeTimers();
      const requests: any[] = [];
      let submissions = 0;
      const createSession = vi.fn((_session, request) => {
        requests.push(request);
        return of({ session_id: String(requests.length), conversation_id: 'conversation' });
      });
      const getSessionStatus = vi.fn((_session, id) => {
        const request = requests[Number(id) - 1];
        const start = request.action_type === 'start_journey';
        if (!start) submissions++;
        return of({ session_state: 'completed', conversation_id: 'conversation', blocks: [
          start ? { type: 'journey_intake', data: { journey_instance_id: 'journey', ui: { fields: [{ name: 'purpose' }] } } }
          : submissions < 3 ? { type: 'journey_intake', data: { ui: { fields: [{ name: submissions === 1 ? 'event_type' : 'attendance_goal', required: true }] } } }
          : { type: `${channel}_recommendation`, data: { result: { name: 'Ready' } } },
        ] });
      });
      TestBed.configureTestingModule({ providers: [{ provide: AiAssistantService, useValue: { createSession, getSessionStatus } }] });
      const flow = TestBed.runInInjectionContext(() => new ChannelGuidedCreationService(channel));
      const session = { accountType: 'staff', accountId: 'staff', organizationId: 'org' } as AuthSession;
      const purpose = 'Host a community event to support families in our neighborhood.';
      try {
        let task = firstValueFrom(flow.recommend(session, purpose)).catch(error => error);
        await vi.runAllTimersAsync();
        expect(await task).toBeInstanceOf(GuidedDetailsRequired);
        task = firstValueFrom(flow.recommend(session, purpose, { event_type: 'gala' })).catch(error => error);
        await vi.runAllTimersAsync();
        expect(await task).toBeInstanceOf(GuidedDetailsRequired);
        task = firstValueFrom(flow.recommend(session, purpose, { attendance_goal: 100 }));
        await vi.runAllTimersAsync();
        expect(await task).toEqual({ result: { name: 'Ready' } });
        expect(requests.filter(request => request.action_type === 'start_journey')).toHaveLength(1);
        expect(requests[3]).toMatchObject({ conversation_id: 'conversation', journey_instance_id: 'journey', ui_submission: { data: { event_type: 'gala', attendance_goal: 100 } } });
        task = firstValueFrom(flow.recommend(session, 'A different community purpose with different requirements for a new channel.'));
        await vi.runAllTimersAsync();
        await task;
        expect(requests.filter(request => request.action_type === 'start_journey')).toHaveLength(2);
        expect(requests.at(-1).ui_submission.data.event_type).toBeUndefined();
      } finally { vi.useRealTimers(); }
    });
  });
}
