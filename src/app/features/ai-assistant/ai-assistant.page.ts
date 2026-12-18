import { organizationDisplayZone } from '../../shared/ui/organization-display-zone';
import { organizationDateTime } from '../../shared/ui/organization-date';
import { imagePublicationBlocked, isChannelPublishAction, recommendationImageUrl } from '../../shared/image-field/recommendation-image-policy';
import { CampaignRecommendationCardComponent } from '../campaign/campaign-recommendation-card.component';
import { campaignDrawing, campaignTiers, campaignHasRecurring, campaignGivingLabel, campaignReasons } from '../campaign/campaign-recommendation-display';
import { eventRecommendationValues } from '../event/event-recommendation.model';
import { EventRecommendationComponent } from '../event/event-recommendation.component';
import { SpeechToTextComponent } from '../../shared/ui/speech-to-text.component';
import { mergeStoreProductImages } from './journey-image';
import { StoreJourneyComponent } from './store-journey.component';
import { emailPerformance, performanceTaskChannel } from './outreach-performance.model';
import { dateString } from '../../shared/forms/calendar-date';
import { draftActionLabel, isCreateDraftAction, isSecondaryJourneyAction, isForwardJourneyAction } from './journey-action-presentation';
import { OutreachDonorSelectorComponent } from './outreach-donor-selector.component';
import { calendarDate, recordArray as arrayData } from '../../shared/forms/value-conversion';
import { RaffleAuctionJourneyComponent } from './raffle-auction-journey.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import {
  AI_PURPOSE_MIN_WORDS,
  aiPurposeMinWords,
  purposeWordCount,
  isPurposeField,
} from '../../core/config/ai-purpose-settings';
import { confirmAction } from '../../shared/ui/confirm-action';
import { OutreachAssetsComponent } from './outreach-assets.component';
import { AccordionModule } from '@syncfusion/ej2-angular-navigations';
import { CampaignPublishedComponent } from './campaign-published.component';
import { CurrencyPipe, NgClass, NgTemplateOutlet } from '@angular/common';
import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import {
  ButtonModule,
  RadioButtonModule,
  CheckBoxModule,
  SwitchModule,
} from '@syncfusion/ej2-angular-buttons';
import { DatePickerModule, DateTimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule, MultiSelectModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, PageService, SearchService, SortService } from '@syncfusion/ej2-angular-grids';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { filter, finalize, timer, timeout, takeWhile } from 'rxjs';
import { AuthSession, AuthSessionService } from '../../core/auth/auth-session.service';
import {
  AiAssistantService,
  AiBlock,
  AiConversation,
  AiMessage,
  AiSessionResponse,
} from './ai-assistant.service';
import { EventService, objectFromApi, EventRecord } from '../event/event.service';
import { environment } from '../../../environments/environment';

type AiView = 'conversation' | 'journey' | 'performance';
type JourneyStep = 1 | 2 | 3;

interface JourneyType {
  readonly value: string;
  readonly title: string;
  readonly description: string;
  readonly icon: string;
  readonly disabled: boolean;
}

interface JourneyField {
  readonly name: string;
  readonly label?: string;
  readonly type?: string;
  readonly required?: boolean;
  readonly options?: readonly Record<string, unknown>[];
  readonly validation?: Record<string, unknown>;
  readonly value?: unknown;
  readonly default_value?: unknown;
}


@Component({
  selector: 'app-ai-assistant-page',
  imports: [CampaignRecommendationCardComponent,EventRecommendationComponent, SpeechToTextComponent,
    OutreachDonorSelectorComponent,
    RaffleAuctionJourneyComponent,
    StoreJourneyComponent,
    DateTimePickerModule,
    SwitchModule,
    CurrencyPipe,
    OutreachAssetsComponent,
    AccordionModule,
    CampaignPublishedComponent,
    ButtonModule,
    CheckBoxModule,
    DatePickerModule,
    DialogModule,
    DropDownListModule,
    GridModule,
    MultiSelectModule,
    NgClass,
    NgTemplateOutlet,
    NumericTextBoxModule,
    RadioButtonModule,
    ReactiveFormsModule,
    TextBoxModule,
  ],
  providers: [PageService, SearchService, SortService],
  styleUrl: './ai-assistant.page.css',
  templateUrl: './ai-assistant.page.html',
})
export class AiAssistantPage implements OnInit {
  get campaignOrganizationId(): string { return organizationIdFor(this.session()); }
  readonly isSecondaryJourneyAction = isSecondaryJourneyAction;
  readonly draftActionLabel = draftActionLabel;
  readonly isCreateDraftAction = isCreateDraftAction;
  readonly isForwardJourneyAction = isForwardJourneyAction;
  readonly campaignEditRevision = signal(0);
  private readonly ai = inject(AiAssistantService);
  private readonly events = inject(EventService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly sessions = inject(AuthSessionService);

  readonly session = this.sessions.session;
  readonly activeView = signal<AiView>('conversation');
  readonly sidebarTab = signal<'journeys' | 'history'>('journeys');
  readonly searchVisible = signal(false);
  readonly conversations = signal<readonly AiConversation[]>([]);
  readonly currentConversation = signal<AiConversation | null>(null);
  readonly messages = signal<readonly AiMessage[]>([]);
  readonly scheduledOutreach = signal<readonly Record<string, unknown>[]>([]);
  readonly completedAssets = signal<readonly Record<string, unknown>[]>([]);
  readonly journeyStep = signal<JourneyStep>(1);
  readonly journeyFields = signal<readonly JourneyField[]>([]);
  readonly journeyFormData = signal<Record<string, unknown> | null>(null);
  readonly isLoading = signal(false);
  readonly requestElapsed = signal(0);
  readonly requestActivity = signal('');
  readonly canCheckRequest = signal(false);
  private requestVersion = 0;
  private requestStartedAt = 0;
  private pendingRequest: { session: AuthSession; sessionId: string; fromJourney: boolean; refreshSchedule: boolean } | null = null;

  private startRequestClock(): void {
    this.requestStartedAt = Date.now();
    this.requestElapsed.set(0);
    const version = this.requestVersion;
    timer(0, 1000).pipe(
      takeWhile(() => this.isLoading() && version === this.requestVersion),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe(() => this.requestElapsed.set(Math.floor((Date.now() - this.requestStartedAt) / 1000)));
  }

  checkRequestStatus(): void {
    const pending = this.pendingRequest;
    if (!pending || this.isLoading()) return;
    this.canCheckRequest.set(false);
    this.isLoading.set(true);
    this.requestActivity.set('Checking the existing request');
    this.startRequestClock();
    this.pollStatus(pending.session, pending.sessionId, pending.fromJourney, pending.refreshSchedule);
  }

  private pauseRequest(message: string): void {
    this.isLoading.set(false);
    this.canCheckRequest.set(!!this.pendingRequest);
    this.setStatus('error', message);
    const sessionId = this.pendingRequest?.sessionId;
    this.messages.set(this.messages().map(item => item.session_id === sessionId
      ? { ...item, isloading: false, state: 'status_unconfirmed' } : item));
  }


  readonly statusMessage = signal('');
  readonly statusType = signal<'success' | 'error' | 'info'>('info');
  readonly performanceLoading = signal(false);
  readonly performanceTasksLoading = signal(false);
  readonly performanceError = signal('');
  readonly performanceLoaded = signal(false);
  readonly performanceRow = signal<Record<string, unknown>>({});
  readonly performanceTaskId = signal('');
  private performanceRequest = 0;
  private completedTasksRequest = 0;
  readonly performanceDateOptions = ['All available data'];
  readonly selectedPerformanceTask = computed(() => this.completedAssets().find(task =>
    String(task['asset_id'] || task['outreach_schedule_id']) === this.performanceTaskId()));
  readonly selectedPerformanceChannel = computed(() => performanceTaskChannel(this.selectedPerformanceTask()));
  readonly performanceSummary = computed(() => emailPerformance(this.performanceRow()));
  readonly performanceChannelRows = computed(() => {
    const data = this.performanceSummary();
    const available = this.performanceLoaded();
    return ['Email', 'SMS', 'Social Media'].map(channel => ({
      channel,
      sent: '0',
      delivered: channel === 'Email' && available ? this.metricValue(data.delivered ?? 0) : '0',
      opened: channel === 'Email' && available ? this.metricValue(data.opened ?? 0) : '0',
      clicked: channel === 'Email' && available ? this.metricValue(data.clicked ?? 0) : '0',
      converted: channel === 'Email' && available ? this.metricValue(data.converted ?? 0) : '0',
      amount: channel === 'Email' && available ? this.money(data.amount ?? 0) : this.money(0),
    }));
  });

  metricValue(value: number | null): string { return value === null ? '—' : value.toLocaleString(); }
  metricRate(value: number | null): string { return value === null ? 'Unavailable' : `${value.toLocaleString()}%`; }

  selectPerformanceTask(value: unknown): void {
    const id = String(value || '');
    if (id === this.performanceTaskId()) return;
    this.performanceForm.patchValue({ assetId: id });
    this.loadPerformance();
  }

  readonly performance = signal({
    opened: 0,
    openRate: 0,
    clicked: 0,
    clickRate: 0,
    converted: 0,
    amount: 0,
  });

  readonly currentConversationId = computed(
    () =>
      this.currentConversation()?.conversation_id ??
      this.route.snapshot.paramMap.get('chatid') ??
      '',
  );
  readonly activeJourneys = computed(() =>
    this.conversations().filter(
      (chat) => String(chat.journey_completion_state ?? '').trim() === 'incomplete',
    ),
  );
  readonly completedJourneys = computed(() =>
    this.conversations().filter(
      (chat) => String(chat.journey_completion_state ?? '').trim() === 'completed',
    ),
  );
  readonly scheduledPending = computed(() =>
    this.scheduledOutreach().filter(
      (item) => String(item['status_state'] ?? '').trim() !== 'completed',
    ),
  );
  readonly scheduledCompleted = computed(() =>
    this.scheduledOutreach().filter(
      (item) => String(item['status_state'] ?? '').trim() === 'completed',
    ),
  );
  readonly reviewJourneyTypeField = computed(() =>
    this.journeyFields().find((field) => field.name === 'event_type'),
  );
  readonly reviewJourneyFields = computed(() =>
    this.journeyFields().filter((field) => field.name !== 'event_type'),
  );

  readonly optionFields = { text: 'label', value: 'value' };
  readonly assetFields = { text: 'title', value: 'asset_id' };

  readonly chatForm = this.fb.nonNullable.group({
    message: ['', Validators.required],
    conversation_id: [''],
  });

  readonly journeyForm: UntypedFormGroup = this.fb.group({
    type: ['campaign', Validators.required],
  });

  readonly performanceForm = this.fb.nonNullable.group({
    assetId: [''],
  });

  private readonly eventWorkingCopies = new WeakMap<object, Record<string, unknown>>();
  private readonly campaignWorkingCopies = new WeakMap<object, Record<string, unknown>>();
  readonly campaignEditing = signal(false);
  private readonly outreachWorkingCopies = new WeakMap<object, Record<string, unknown>>();

  outreachValues(data: unknown): Record<string, unknown> {
    const source = recordData(data);
    const cached = this.outreachWorkingCopies.get(source);
    if (cached) return cached;
    const copy = JSON.parse(JSON.stringify(recordData(source['result'] ?? source)));
    this.outreachWorkingCopies.set(source, copy);
    this.eventOriginals.set(copy, JSON.stringify(copy));
    return copy;
  }

  outreachAssetsScheduled(data: unknown): boolean {
    let seen = false;
    for (const message of this.messages()) {
      for (const block of this.normalizedBlocks(message)) {
        if (block.type === 'outreach_assets' && block.data === data) seen = true;
        if (
          seen &&
          block.type === 'outreach_schedule' &&
          (this.outreachCompletion(block.data).count ?? 0) > 0
        )
          return true;
      }
    }
    return false;
  }

  outreachCampaignSummary(data: unknown): Record<string, any> {
    const source = recordData(data);
    const parameters = recordData(source['parameters']);
    // The outreach child identifies its own channel, even with older cards in the chat.
    const sourceType = parameters['source_type'] || parameters['resource_type'];
    if (sourceType) return {
      ...parameters,
      resource_type: sourceType,
      resource_name: parameters['source_name'] || parameters['resource_name'],
    };
    for (const message of [...this.messages()].reverse()) {
      const block = message.blocks?.find(
        (item) => item.type === 'campaign_publish_success' || item.type === 'event_publish_success',
      );
      if (block)
        return {
          ...recordData(block.data?.['result'] ?? block.data),
          ...parameters,
          resource_type: block.type === 'event_publish_success' ? 'event' : 'campaign',
        };
    }
    return {
      ...parameters,
      resource_type: parameters['source_type'] || parameters['resource_type'] || 'campaign',
    };
  }

  outreachActions(data: unknown) {
    return this.actions(data).filter(
      (action) => this.eventActionType(action) !== 'modify_outreach_recommendation',
    );
  }

  readonly outreachEditVisible = signal(false);
  outreachEditResourceType = 'campaign';
  outreachEditDraft: Record<string, unknown> = {};
  private outreachEditOwner: Record<string, unknown> | null = null;

  openOutreachEditor(value: Record<string, unknown>, resourceType = 'campaign'): void {
    if (this.isLoading() || this.outreachEditVisible()) return;
    this.outreachEditResourceType = resourceType;
    this.outreachEditOwner = value;
    this.outreachEditDraft = structuredClone(value);
    this.outreachEditVisible.set(true);
  }

  cancelOutreachEditor(): void {
    this.outreachEditVisible.set(false);
    this.outreachEditOwner = null;
    this.outreachEditDraft = {};
  }

  saveOutreachEditor(): void {
    if (this.isLoading() || !this.outreachEditOwner || this.outreachValidation(this.outreachEditDraft)) return;
    Object.assign(this.outreachEditOwner, this.outreachEditDraft);
    this.cancelOutreachEditor();
  }

  outreachValidation(value: Record<string, unknown>): string {
    const smsCount = this.numberValue(value['sms_count']);
    if (!Number.isInteger(smsCount) || smsCount < 0 || smsCount > 4)
      return 'Enter an SMS count between 0 and 4.';
    if (smsCount > 0 && value['can_use_sms'] === false)
      return 'SMS outreach requires available organization credits.';
    if (this.numberValue(value['social_post_count']) > 0 && !arrayData(value['social_platforms']).some(platform => platform['selected'] === true))
      return 'Select a connected social platform.';
    if (!Number.isInteger(value['duration_weeks']) || this.numberValue(value['duration_weeks']) < 1)
      return 'Enter a duration of at least one week.';
    if (!Number.isInteger(value['email_count']) || this.numberValue(value['email_count']) < 0)
      return 'Enter a valid email count.';
    if (
      (this.numberValue(value['email_count']) > 0 || this.numberValue(value['sms_count']) > 0) &&
      !arrayData(value['donor_groups']).some((group) => group['selected'] === true)
    )
      return 'Select at least one donor group for email or SMS.';
    return '';
  }

  submitOutreachAction(action: Record<string, unknown>, value: Record<string, unknown>): void {
    if (this.isLoading() || this.outreachEditVisible() || this.outreachValidation(value)) return;
    const recommendation = JSON.parse(JSON.stringify(value));
    delete recommendation['actions'];
    this.actionEvent(
      {
        ...action,
        payload: {
          ...recordData(action['payload']),
          outreach_recommendation: recommendation,
        },
      },
      recommendation['donor_groups'],
    );
  }
  allOutreachGroupsSelected(groups: readonly Record<string, unknown>[]): boolean {
    return groups.length > 0 && groups.every((group) => group['selected'] === true);
  }

  selectOutreachGroups(
    groups: readonly Record<string, unknown>[],
    event: { checked?: boolean },
  ): void {
    const selected = event.checked === true;
    groups.forEach((group) => (group['selected'] = selected));
  }
  readonly campaignTierVisible = signal(false);
  readonly campaignTierForm = this.fb.group({
    name: [''],
    description: ['', Validators.required],
    amount: [null as number | null, [Validators.required, Validators.min(1), Validators.pattern(/^[0-9]+$/)]],
  });
  private campaignTierOwner: Record<string, unknown> | null = null;
  private newCampaignTierFrequency = 'monthly';
  private campaignTierTarget: Record<string, unknown> | null = null;
  private readonly eventOriginals = new WeakMap<object, string>();
  private readonly normalizedEventBlocks = new WeakMap<AiBlock, AiBlock>();

  readonly searchControl = new FormControl('');
  readonly sidebarOpen = signal(true);

  readonly journeyTypes: readonly JourneyType[] = [
    {
      value: 'campaign',
      title: 'Campaign',
      description: 'Raise money through an online fundraising campaign.',
      icon: '/assets/management-console/campaign.webp',
      disabled: false
    },
    {
      value: 'event',
      title: 'Event',
      description: 'Organize fundraising events and sell tickets.',
      icon: '/assets/management-console/event.webp',
      disabled: false
    },
    {
      value: 'auction',
      title: 'Auction',
      description: 'Run an auction experience for supporters.',
      icon: '/assets/management-console/auction.webp',
      disabled: false
    },
    {
      value: 'store',
      title: 'Store',
      description: 'Create store items connected to fundraising.',
      icon: '/assets/management-console/store.webp',
      disabled: false
    },
    {
      value: 'raffle',
      title: 'Raffle',
      description: 'Create a raffle fundraising experience.',
      icon: '/assets/management-console/raffel.webp',
      disabled: false
    },
    {
      value: 'workshop',
      title: 'Workshop',
      description: 'Create class or workshop fundraising.',
      icon: '/assets/management-console/time-management.png',
      disabled: false
    },
  ];


  readonly isProduction = computed(
    () => environment.production
  );
  private readonly eventCreation = this.router.getCurrentNavigation?.()?.extras.state?.['eventCreation'];
  private pendingEventPurpose = '';
  private eventCreationConsumed = false;

  ngOnInit(): void {
    this.loadRecentConversations();
    this.loadScheduledOutreach();
    this.bindRouteChanges();
    this.bindSearch();

  }

  newChat(): void {
    this.requestVersion++;
    this.pendingRequest = null;
    this.canCheckRequest.set(false);
    this.isLoading.set(false);
    this.currentConversation.set(null);
    this.messages.set([]);
    this.chatForm.reset();
    this.activeView.set('conversation');
    this.router.navigate(['/ai-assistant']);
  }

  showJourney(): void {
    this.newChat();
    this.sidebarTab.set('journeys');
    this.activeView.set('journey');
    this.journeyStep.set(1);
    this.resetJourneyDynamicFields();
  }

  openSearchDialog(): void {
    this.sidebarTab.set('history');
    this.searchVisible.set(true);
  }

  closeSearchDialog(): void {
    this.searchVisible.set(false);
  }

  selectConversationFromSearch(conversation: AiConversation): void {
    this.closeSearchDialog();
    this.selectConversation(conversation);
  }

  selectConversation(conversation: AiConversation): void {
    const id = conversation.conversation_id;
    if (!id) return;
    this.sidebarTab.set('history');
    this.router.navigate(['/ai-assistant', id]);
  }

  sendMessage(): void {
    const session = this.requireSession();
    if (!session || this.chatForm.invalid || this.isLoading()) return;
    const values = this.chatForm.getRawValue();
    this.sendRequest(session, {
      message: values.message.trim(),
      conversation_id: values.conversation_id || this.currentConversationId(),
    });
  }



  nextStep(): void {
    if (this.journeyStep() === 1) {
      this.startJourney();
      return;
    }
    if (this.journeyStep() === 2 && this.journeyForm.invalid) {
      this.journeyForm.markAllAsTouched();
      return;
    }
    if (this.journeyStep() === 2) {
      this.confirmJourney();
      return;
    }
    this.journeyStep.set((this.journeyStep() + 1) as JourneyStep);
  }

  previousStep(): void {
    if (this.journeyStep() > 1) this.journeyStep.set((this.journeyStep() - 1) as JourneyStep);
  }

  startJourney(): void {
    const session = this.requireSession();
    if (!session) return;
    const channel = String(this.journeyForm.value['type'] ?? 'campaign');
    this.sendRequest(
      session,
      {
        action_type: 'start_journey',
        channel,
        message: this.journeyTypes.find((type) => type.value === channel)?.title
          ? `Start ${this.titleCase(channel)}`
          : channel,
      },
      true,
    );
  }

  confirmJourney(): void {
    const session = this.requireSession();
    if (!session || this.journeyForm.invalid || this.isLoading()) return;
    const { type, ...formValues } = this.journeyForm.getRawValue();
    const data = this.journeyFormData();
    if (type === 'workshop' || type === 'class' || data?.['journey_type'] === 'create_workshop') {
      for (const key of ['start_date', 'recurrence_end_date']) {
        const day = (formValues as Record<string, unknown>)[key];
        if (day instanceof Date && !Number.isNaN(day.getTime()))
          (formValues as Record<string, unknown>)[key] = dateString(day);
      }
    }
    this.journeyStep.set(3);
    this.activeView.set('conversation');
    this.sendRequest(
      session,
      {
        chat_type: 'journey',
        journey_instance_id: data?.['journey_instance_id'],
        conversation_id: this.currentConversationId(),
        journey_type: data?.['journey_type'],
        channel: type,
        message: 'Start Recommendation',
        ui_action: 'submit_journey_intake',
        input_source: 'form',
        ui_submission: { data: formValues },
      },
      true,
      true,
    );
  }

  actionEvent(action: Record<string, unknown>, data: unknown = null): void {
    if (data && this.channelPublishBlocked(action, recordData(data))) return;
    const url = String(action['url'] ?? '').trim();
    const actionType = this.eventActionType(action);
    if (actionType === 'download_event_qr_code' || actionType === 'download_event_poster') {
      this.downloadEventAsset(actionType, recordData(action['payload']));
      return;
    }
    if (this.isUndoEventAction(action)) {
      this.undoEventChanges(recordData(data));
      return;
    }

    if (url) {
      if (
        actionType === 'download_qr_code' ||
        actionType === 'download_qrcode' ||
        actionType === 'download_poster'
      ) {
        const link = document.createElement('a');
        link.href = url;
        link.download = '';
        link.rel = 'noopener';
        link.click();
      } else {
        window.open(url, '_blank', 'noopener');
      }
      return;
    }

    const session = this.requireSession();
    if (!session) return;
    if (!actionType) {
      this.setStatus(
        'error',
        `Unable to run ${String(action['label'] ?? 'this action')}: the response did not include an action type.`,
      );
      return;
    }

    const payload = { ...recordData(action['payload']) };
    if (actionType === 'publish_event') payload['guided_make_available'] = true;
    if (actionType === 'generate_outreach_assets') payload['selected_donor_groups'] = data ?? [];
    if (actionType === 'schedule_outreach_tasks') payload['crm_outreach_assets'] ??= data ?? [];
    if (actionType === 'modify_event_recommendation' || actionType === 'generate_event_draft') {
      payload['channel-data-updates'] = data ?? {};
    }

    this.sendRequest(
      session,
      {
        conversation_id: this.currentConversationId(),
        action_type: actionType,
        action_payload: payload,
        message: String(action['label'] ?? this.titleCase(actionType)),
      },
      false,
      actionType === 'schedule_outreach_tasks',
    );
  }

  async deleteConversation(conversation: AiConversation, event: Event): Promise<void> {
    event.stopPropagation();
    const session = this.requireSession();
    const id = conversation.conversation_id;
    if (!session || !id || !(await confirmAction('Delete Chat?'))) return;

    this.ai.deleteConversation(session, id).subscribe({
      next: () => {
        if (id === this.currentConversationId()) this.newChat();
        this.loadRecentConversations();
        this.setStatus('success', 'Chat deleted.');
      },
      error: () => this.setStatus('error', 'Unable to delete chat.'),
    });
  }

  openPerformance(item: Record<string, unknown>): void {
    const conversationId = String(item['conversation_id'] ?? '');
    const assetId = String(item['outreach_schedule_id'] ?? item['asset_id'] ?? '');
    if (conversationId && assetId) {
      this.router.navigate(['/ai-assistant', conversationId, 'scheduled', assetId, 'completed']);
    }
  }

  loadPerformance(): void {
    const session = this.requireSession();
    const assetId = this.performanceForm.getRawValue().assetId;
    if (!session || !assetId) return;
    if (this.performanceLoading() && this.performanceTaskId() === assetId) return;
    const request = ++this.performanceRequest;
    this.performanceTaskId.set(assetId);
    this.performanceLoaded.set(false);
    this.performanceLoading.set(true);
    this.performanceError.set('');

    const escapedOrgId = sqlString(organizationIdFor(session));
    const escapedAssetId = sqlString(assetId);
    const query =
      `with filtered_data as (` +
      ` select * from vwcrmemaildelivery where deliverystatus='delivery'` +
      ` and hasactionsection is true and hastrackableaction is true` +
      ` and lower(sourcetype) = 'outreach-schedule'` +
      ` and organizationid in ('${escapedOrgId}')` +
      ` and sourcetypeid in ('${escapedAssetId}')` +
      ` ), cte_data as (` +
      ` select count(distinct emaildeliveryid) as trackable_mails` +
      ` ,count(distinct emaildeliveryid) Filter(where readstatus = 'read') as opened_mails` +
      ` ,count(distinct emaildeliveryid) Filter(where readstatus = 'read' and actionpage is true) as clicked_link_mails` +
      ` ,count(distinct emaildeliveryid) Filter(where readstatus = 'read' and transactiondate is not null ) as converted_mails` +
      ` ,sum(actionamount) as amount from filtered_data` +
      ` ) select trackable_mails, opened_mails` +
      ` ,coalesce(round(opened_mails*100.0/Nullif(trackable_mails,0),2),0) as open_rate` +
      ` ,clicked_link_mails` +
      ` ,coalesce(round(clicked_link_mails*100.0/Nullif(opened_mails,0),2),0) as ctr` +
      ` ,converted_mails` +
      ` ,coalesce(round(converted_mails*100.0/Nullif(clicked_link_mails,0),2),0) as conversion_rate` +
      ` ,amount` +
      ` ,round(coalesce(amount/nullif(converted_mails,0),0),2) as avgdonation from cte_data`;

    this.ai.runSql(query).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (response) => {
        if (request !== this.performanceRequest) return;
        this.performanceLoading.set(false);
        this.performanceLoaded.set(true);
        const row = response.data_set?.[0] ?? {};
        this.performanceRow.set(row);
        this.performance.set({
          opened: Number(row['opened_mails'] ?? 0),
          openRate: Number(row['open_rate'] ?? 0),
          clicked: Number(row['clicked_link_mails'] ?? 0),
          clickRate: Number(row['ctr'] ?? 0),
          converted: Number(row['converted_mails'] ?? 0),
          amount: Number(row['amount'] ?? 0),
        });
      },
      error: () => {
        if (request !== this.performanceRequest) return;
        this.performanceLoading.set(false);
        this.performanceError.set('Unable to load outreach performance. Please retry.');
        this.setStatus('error', 'Unable to load outreach performance.');
      },
    });
  }

  visibleMessages(): readonly AiMessage[] {
    const messages = this.messages();
    const normalize = (text: unknown) =>
      String(text ?? '')
        .replace(/\s+/g, ' ')
        .trim();
    return messages.filter((message, index) => {
      if (message.role !== 'assistant') return true;
      const next = messages[index + 1];
      if (!next || next.role !== 'assistant') return true;
      const card = this.normalizedBlocks(next).find(
        (block) => block.type === 'outreach_recommendation',
      );
      if (!card) return true;
      const data = recordData(card.data);
      const recommendation = normalize(
        recordData(data['result'])['recommendation'] ?? data['recommendation'],
      );
      const blocks = this.normalizedBlocks(message);
      const text =
        blocks.length === 1 && ['text', 'markdown'].includes(blocks[0].type || '')
          ? (blocks[0].data?.['text'] ?? blocks[0].text)
          : !blocks.length
            ? message.content
            : '';
      return !recommendation || normalize(text) !== recommendation;
    });
  }

  private readonly parsedMessageBlocks = new WeakMap<AiMessage, {
    content: string | undefined;
    blocks: readonly AiBlock[];
  }>();

  normalizedBlocks(message: AiMessage): readonly AiBlock[] {
    if (message.blocks?.length) return message.blocks.map((block) => this.normalizeAiBlock(block));
    // Working copies are keyed by block data identity. Re-parsing unchanged
    // conversation content would discard saved edits on the next render.
    const cached = this.parsedMessageBlocks.get(message);
    if (cached && cached.content === message.content) return cached.blocks;
    const parsed = this.parseContent(message.content);
    const completion = this.scheduleTextBlock(message.content || '');
    const blocks = recordData(parsed)['blocks']
      ? (arrayData(recordData(parsed)['blocks']) as readonly AiBlock[]).map((block) =>
          this.normalizeAiBlock(block),
        )
      : completion ? [completion] : [];
    this.parsedMessageBlocks.set(message, { content: message.content, blocks });
    return blocks;
  }

  private scheduleTextBlock(text: string): AiBlock | null {
    const match = text.match(/Created\s+(\d+)\s+scheduled outreach tasks?\b/i);
    return match && /outreach plan has been approved/i.test(text)
      ? {
          type: 'outreach_schedule',
          data: { scheduled_count: Number(match[1]) },
        }
      : null;
  }

  outreachCompletion(data: unknown) {
    const outer = recordData(data);
    const result = recordData(outer['result'] ?? outer);
    const items = arrayData(result['schedule_items']).filter(
      (item) => String(item['status_state'] ?? '').toLowerCase() === 'scheduled',
    );
    const dates = items
      .map((item) => Date.parse(String(item['scheduled_date'] ?? '')))
      .filter(Number.isFinite)
      .sort((a, b) => a - b);
    const count = Array.isArray(result['schedule_items'])
      ? items.length
      : typeof result['scheduled_count'] === 'number'
        ? result['scheduled_count']
        : null;
    const channels = [
      { label: 'Campaign emails', icon: 'bi-envelope', pattern: /email/i },
      {
        label: 'Social posts',
        icon: 'bi-share',
        pattern: /social|facebook|instagram|linkedin/i,
      },
      {
        label: 'SMS messages',
        icon: 'bi-chat-dots',
        pattern: /sms|text.message/i,
      },
    ]
      .map((channel) => ({
        ...channel,
        count: items.filter((item) =>
          channel.pattern.test(String(item['task_type'] || item['asset_type'] || '')),
        ).length,
      }))
      .filter((channel) => channel.count > 0);
    return {
      count,
      channels,
      first: dates.length ? new Date(dates[0]).toISOString() : '',
      weeks: dates.length
        ? Math.max(1, Math.ceil((dates[dates.length - 1] - dates[0]) / 604800000))
        : null,
    };
  }

  openOutreachMonitoring(data?: unknown): void {
    const outer = recordData(data), result = recordData(outer['result'] ?? outer);
    const parameters = recordData(outer['parameters'] ?? result['parameters']);
    const selected = this.completedAssets().find(row => String(row['outreach_schedule_id'] || row['asset_id']) === this.performanceForm.getRawValue().assetId);
    const journey = outer['journey_instance_id'] || result['journey_instance_id'] || parameters['journey_instance_id'] ||
      arrayData(result['schedule_items'])[0]?.['journey_instance_id'] || this.route.snapshot.queryParamMap.get('journey') || selected?.['journey_instance_id'];
    const conversation = outer['conversation_id'] || parameters['conversation_id'] || this.route.snapshot.paramMap.get('chatid') ||
      this.currentConversation()?.conversation_id || this.chatForm.getRawValue().conversation_id;
    if (!conversation) { this.setStatus('error', 'Open the conversation to view its outreach plan.'); return; }
    void this.router.navigate(['/ai-assistant', conversation, 'outreach'], {queryParams: journey ? {journey} : {}});
  }

  outreachCampaignUrl(data: unknown): string {
    const outer = recordData(data);
    const result = recordData(outer['result'] ?? outer);
    const direct = String(result['campaign_url'] ?? '').trim();
    if (direct) return direct;
    for (const message of [...this.messages()].reverse()) {
      for (const block of message.blocks ?? []) {
        if (block.type === 'campaign_publish_success') {
          const published = recordData(block.data?.['result'] ?? block.data);
          return String(published['campaign_url'] ?? '').trim();
        }
      }
    }
    return '';
  }

  private downloadEventAsset(actionType: string, payload: Record<string, unknown>): void {
    const session = this.requireSession();
    const eventId = String(payload['event_id'] ?? '');
    if (!session || !eventId) return;
    this.events.getOrganizationEventDetails(organizationIdFor(session), eventId).subscribe({
      next: async (response) => {
        try {
          const event = objectFromApi<EventRecord>(response, 'event', 'ticket');
          const qrUrl = event?.qrcode_url || String(payload['qrcode_url'] ?? '');
          if (!qrUrl)
            throw new Error(
              'No event QR code was returned. Open the saved event and retry its Downloads.',
            );
          const qrResponse = await fetch(qrUrl);
          if (!qrResponse.ok) throw new Error('Unable to download the event QR code.');
          const qrBlob = await qrResponse.blob();
          let blob = qrBlob;
          let filename = `event-${eventId}-qr.${qrBlob.type.includes('svg') ? 'svg' : qrBlob.type.includes('jpeg') ? 'jpg' : 'png'}`;
          if (actionType === 'download_event_poster') {
            const qrData = await new Promise<string>((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => resolve(String(reader.result));
              reader.onerror = () => reject(new Error('Unable to prepare the event poster.'));
              reader.readAsDataURL(qrBlob);
            });
            const escape = (value: unknown) =>
              String(value ?? '').replace(
                /[&<>"']/g,
                (char) =>
                  ({
                    '&': '&amp;',
                    '<': '&lt;',
                    '>': '&gt;',
                    '"': '&quot;',
                    "'": '&#39;',
                  })[char]!,
              );
            const title = escape(event?.name || payload['name'] || 'Event');
            const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>${title}</title><style>body{font-family:Arial,sans-serif;color:#271234;text-align:center;max-width:760px;margin:40px auto;padding:32px;border:3px solid #542488}h1{font-size:38px}p{line-height:1.6;white-space:pre-line;overflow-wrap:anywhere}img{width:240px;height:240px;object-fit:contain}@media print{body{margin:0;border:0}}</style><body><p>GiveAnywhere</p><h1>${title}</h1><p>${escape(event?.event_datetime_str || event?.event_datetime)}</p><p>${escape(event?.location_name)}</p><p>${escape(event?.description)}</p><img src="${qrData}" alt="Event QR code"><p>Scan to view event details</p><p>${escape(payload['event_url'])}</p></body></html>`;
            blob = new Blob([html], { type: 'text/html;charset=utf-8' });
            filename = `event-${eventId}-poster.html`;
          }
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = filename;
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        } catch (error) {
          this.setStatus(
            'error',
            error instanceof Error ? error.message : 'Unable to download event asset.',
          );
        }
      },
      error: () => this.setStatus('error', 'Unable to load event details for download.'),
    });
  }

  showProcessing(message: AiMessage): boolean {
    return (
      Boolean(message.isloading) &&
      !this.normalizedBlocks(message).some((block) => block.type === 'event_recommendation')
    );
  }

  private normalizeAiBlock(block: AiBlock): AiBlock {
    // Current and resumed outreach drafts share the same review component.
    // Keep the original asset objects, identifiers and action payloads intact.
    if (['outreach_draft', 'outreach_draft_review'].includes(block.type || '')) {
      const cached = this.normalizedEventBlocks.get(block);
      if (cached) return cached;
      const data = recordData(block.data);
      const normalized: AiBlock = {
        ...block,
        type: 'outreach_assets',
        data: { ...data, result: data['result'] ?? data['draft'] ?? data },
      };
      this.normalizedEventBlocks.set(block, normalized);
      return normalized;
    }

    if (['text', 'markdown', 'status'].includes(block.type || '')) {
      const completion = this.scheduleTextBlock(String(block.data?.['text'] ?? block.text ?? ''));
      if (completion) return completion;
    }
    // Only legacy untyped/text responses need event-shape inference.
    // Published, draft, processing and failure cards retain their server type.
    if (block.type && !['text', 'markdown', 'json'].includes(block.type)) return block;
    const cached = this.normalizedEventBlocks.get(block);
    if (cached) return cached;
    const sourceData = recordData(block.data);
    const sourceResult = recordData(sourceData['result']);
    const embeddedValues = recordData(
      sourceResult['recommended_values'] ??
        sourceData['recommended_values'] ??
        sourceData['parameters'],
    );
    const raw = String(sourceData['text'] ?? block.text ?? '').trim();
    const parsed = Object.keys(embeddedValues).length ? embeddedValues : this.parseJsonRecord(raw);
    if (!parsed || !this.looksLikeEventRecommendation(parsed)) return block;

    const actions = sourceData['actions'] ?? parsed['actions'] ?? [];
    const normalized: AiBlock = {
      type: 'event_recommendation',
      data: {
        ...sourceData,
        result: {
          recommended_values: parsed,
          actions,
          image_url: parsed['image_url'] ?? parsed['imageurl'] ?? '',
        },
      },
    };
    this.normalizedEventBlocks.set(block, normalized);
    return normalized;
  }

  private parseJsonRecord(value: string): Record<string, unknown> | null {
    if (!value) return null;
    const normalized = value
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();
    try {
      const parsed = JSON.parse(normalized);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
        ? (parsed as Record<string, unknown>)
        : null;
    } catch {
      return null;
    }
  }

  private looksLikeEventRecommendation(value: Record<string, unknown>): boolean {
    return (
      Boolean(value['name']) &&
      Boolean(
        value['event_type'] ||
        Array.isArray(value['tickets']) ||
        Array.isArray(value['sponsorships']),
      )
    );
  }

  blockText(block: AiBlock): string {
    return String(block.data?.['text'] ?? block.text ?? '');
  }

  blockDataText(block: AiBlock, key: string): string {
    return String(block.data?.[key] ?? this.blockText(block));
  }

  visibleData(data: unknown): readonly { key: string; value: unknown }[] {
    const record = recordData(data);
    return Object.entries(record)
      .filter(
        ([key, value]) =>
          !['actions', 'blocks', 'items', 'tasks', 'donor_groups'].includes(key) &&
          value !== null &&
          value !== undefined &&
          typeof value !== 'object',
      )
      .slice(0, 12)
      .map(([key, value]) => ({ key, value }));
  }

  actions(data: unknown): readonly Record<string, unknown>[] {
    const record = recordData(data);
    const nested = recordData(record['result']);
    const explicit = arrayData(record['actions'] ?? nested['actions']);
    if (explicit.length) return explicit;
    const available = Array.isArray(record['available_actions']) ? record['available_actions'] : [];
    return available
      .filter((action): action is string => typeof action === 'string' && action.trim().length > 0)
      .map((action) => ({
        action_type: action,
        label: this.titleCase(action),
      }));
  }

  arrayData(value: unknown): readonly Record<string, unknown>[] {
    return arrayData(value);
  }

  displayValue(value: unknown): string {
    if (typeof value === 'number') return value.toLocaleString('en-US', { maximumFractionDigits: 0 });
    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    return String(value ?? '');
  }

  eventValues(data: unknown): Record<string, unknown> {
    const record = recordData(data);
    const working = this.eventWorkingCopies.get(record);
    if (working) return working;
    const copy = eventRecommendationValues(record);
    this.eventWorkingCopies.set(record, copy);
    this.eventOriginals.set(copy, JSON.stringify(copy));
    return copy;
  }

  campaignValues(data: unknown): Record<string, unknown> {
    let record = recordData(data);
    const journey = this.campaignJourneyId(record);
    // Historical cards remain interactive, so all cards for this journey must
    // share the newest server snapshot and its staged working copy.
    if (journey) {
      for (const message of this.messages()) {
        for (const block of this.normalizedBlocks(message)) {
          if (!['campaign_recommendation', 'campaign_draft_review'].includes(block.type || '')) continue;
          const candidate = recordData(block.data);
          if (this.campaignJourneyId(candidate) === journey) record = candidate;
        }
      }
    }
    const cached = this.campaignWorkingCopies.get(record);
    if (cached) return cached;
    const result = recordData(record['result']);
    const merged = {
      ...record,
      ...recordData(record['parameters']),
      ...recordData(result['recommended_values']),
      ...result,
      ...recordData(record['draft'] ?? result['draft']),
    };
    const copy = JSON.parse(JSON.stringify(merged)) as Record<string, unknown>;
    const imageParameters = recordData(copy['extracted_parameters']);
    for (const key of ['recommendation_id', 'image_url', 'image_uri', 'image_status', 'image_prompt', 'generate_images', 'image_requested']) {
      if (copy[key] == null || copy[key] === '') copy[key] = imageParameters[key];
    }
    copy['name'] = this.firstText(copy['name'], copy['campaign_name']);
    delete copy['campaign_name'];
    copy['goal_amount'] ??= copy['campaign_goal'];
    this.campaignWorkingCopies.set(record, copy);
    this.eventOriginals.set(copy, JSON.stringify(copy));
    return copy;
  }

  private campaignJourneyId(data: Record<string, unknown>): string {
    return this.firstText(data['journey_instance_id'], recordData(data['result'])['journey_instance_id']);
  }

  campaignEndDate(campaign: Record<string, unknown>): Date | null {
    const value = campaign['end_date'] ?? campaign['deadline'];
    const date = value ? calendarDate(value, true) : null;
    return date && !Number.isNaN(date.getTime()) ? date : null;
  }

  setCampaignEndDate(value: Date | null): void {
    // The date picker represents a calendar day, not a UTC instant.
    const date = value && !Number.isNaN(value.getTime())
      ? [value.getFullYear(), String(value.getMonth() + 1).padStart(2, '0'),
          String(value.getDate()).padStart(2, '0')].join('-')
      : '';
    this.campaignDetailDraft['end_date'] = date;
    this.campaignDetailDraft['deadline'] = date;
  }

  readonly campaignDrawing = campaignDrawing;
  campaignDrawingFallback(event: Event): void {
    const image = event.target as HTMLImageElement;
    image.onerror = null;
    image.src = '/assets/management-console/campaign.webp';
  }


  readonly campaignGivingLabel = campaignGivingLabel;

  readonly campaignReasons = campaignReasons;

  campaignDetailOwner: Record<string, unknown> | null = null;
  campaignDetailDraft: Record<string, unknown> = {};

  openCampaignDetails(campaign: Record<string, unknown>): void {
    if (this.isLoading() || this.campaignEditing() || this.campaignTierVisible()) return;
    this.campaignDetailOwner = campaign;
    this.campaignDetailDraft = structuredClone(campaign);
    this.campaignEditing.set(true);
  }

  cancelCampaignDetails(): void {
    this.campaignEditing.set(false);
    this.campaignDetailOwner = null;
    this.campaignDetailDraft = {};
  }

  saveCampaignDetails(): void {
    if (
      this.isLoading() ||
      !this.campaignDetailOwner ||
      this.campaignValidation(this.campaignDetailDraft)
    )
      return;
    const owner = this.campaignDetailOwner;
    Object.assign(owner, this.campaignDetailDraft);
    this.cancelCampaignDetails();
  }

  editingCampaignTier(
    campaign: Record<string, unknown>,
    tier: Record<string, unknown> | null = null,
  ): boolean {
    return (
      this.campaignTierVisible() &&
      this.campaignTierOwner === campaign &&
      this.campaignTierTarget === tier
    );
  }

  cancelCampaignTier(): void {
    this.campaignTierVisible.set(false);
    this.campaignTierOwner = null;
    this.campaignTierTarget = null;
  }

  get campaignTierHeading(): string {
    return this.campaignTierTarget ? 'Edit Giving Option' : 'Add Giving Option';
  }

  openCampaignTier(campaign: Record<string, unknown>, tier?: Record<string, unknown>, frequency = 'monthly'): void {
    if (this.isLoading() || this.campaignEditing() || this.campaignTierVisible()) return;
    this.newCampaignTierFrequency = frequency;
    this.campaignTierOwner = campaign;
    this.campaignTierTarget = tier ?? null;
    this.campaignTierForm.reset({
      name: String(tier?.['name'] ?? tier?.['title'] ?? ''),
      description: String(tier?.['description'] ?? ''),
      amount: tier ? this.numberValue(tier['amount']) : null,
    });
    this.campaignTierVisible.set(true);
  }

  saveCampaignTier(): void {
    if (this.isLoading()) return;
    if (!this.campaignTierOwner || this.campaignTierForm.invalid) {
      this.campaignTierForm.markAllAsTouched();
      return;
    }
    const value = this.campaignTierForm.getRawValue();
    if (!value.description?.trim()) {
      this.campaignTierForm.controls.description.setErrors({ required: true });
      return;
    }
    if (this.campaignTierTarget) Object.assign(this.campaignTierTarget, value);
    else
      this.campaignTierOwner['donation_tiers'] = [
        ...this.arrayData(this.campaignTierOwner['donation_tiers']),
        { ...value, frequency: this.newCampaignTierFrequency },
      ];
    const owner = this.campaignTierOwner;
    this.updateCampaignGiving(owner);
    this.cancelCampaignTier();
  }

  async deleteCampaignTier(
    campaign: Record<string, unknown>,
    tier: Record<string, unknown>,
  ): Promise<void> {
    if (this.isLoading() || this.campaignEditing() || this.campaignTierVisible()) return;
    if (!(await confirmAction('Delete this donation tier?'))) return;
    campaign['donation_tiers'] = this.arrayData(campaign['donation_tiers']).filter(
      (item) => item !== tier,
    );
    this.updateCampaignGiving(campaign);
    // Notify Angular after the external confirmation dialog resolves.
    this.campaignEditRevision.update(revision => revision + 1);
  }

  private updateCampaignGiving(campaign: Record<string, unknown>): void {
    const recurring = campaignHasRecurring(campaign);
    const once = this.campaignTiers(campaign, 'onetime').length > 0;
    campaign['giving_model'] = recurring ? (once ? 'both' : 'recurring') : 'one_time';
    campaign['supports_recurring'] = recurring;
  }

  campaignValidation(campaign: Record<string, unknown>): string {
    if (!this.arrayData(campaign['donation_tiers']).length)
      return 'Add at least one donation tier before continuing.';
    if (!String(campaign['name'] ?? '').trim()) return 'Enter a campaign name.';
    if (!String(campaign['story'] || campaign['description'] || '').trim())
      return 'Enter a campaign story.';
    if (this.numberValue(campaign['goal_amount']) <= 0)
      return 'Enter a fundraising goal greater than zero.';
    if (
      (campaign['end_date'] || campaign['deadline']) &&
      !campaign['is_open_ended'] &&
      !this.campaignEndDate(campaign)
    )
      return 'Enter a valid end date.';
    if (
      this.arrayData(campaign['donation_tiers']).some(
        (tier) =>
          this.numberValue(tier['amount']) <= 0 || !String(tier['description'] ?? '').trim(),
      )
    )
      return 'Each donation tier needs a positive amount and description.';
    return '';
  }

  private readonly campaignImagesReady = new WeakMap<Record<string, unknown>, boolean>();
  setCampaignImageReady(campaign: Record<string, unknown>, ready: boolean): void {
    this.campaignImagesReady.set(campaign, ready);
  }
  hasPublishAction(actions: readonly Record<string, unknown>[]): boolean {
    return actions.some(isChannelPublishAction);
  }

  channelPublishBlocked(action: Record<string, unknown>, values: Record<string, unknown>): boolean {
    return isChannelPublishAction(action) && imagePublicationBlocked(values, this.campaignImagesReady.get(values) === true);
  }
  campaignPublishBlocked(action: Record<string, unknown>, campaign: Record<string, unknown>): boolean {
    return this.channelPublishBlocked(action, campaign);
  }

  publishedCampaignImage(data: unknown): string {
    const published = recordData(data);
    const result = recordData(published['result'] ?? published);
    const journey = published['journey_instance_id'] || result['journey_instance_id'];
    const name = String(result['campaign_name'] || result['name'] || '').trim();
    let image = '';
    for (const message of this.messages()) {
      for (const block of this.normalizedBlocks(message)) {
        if (block.data === data) return image;
        if (!['campaign_recommendation', 'campaign_draft_review'].includes(block.type || '')) continue;
        const source = recordData(block.data);
        const sourceResult = recordData(source['result']);
        const sourceJourney = source['journey_instance_id'] || sourceResult['journey_instance_id'];
        const values = this.campaignValues(source);
        // Never reuse artwork from another journey or a differently named campaign.
        const matches = journey && sourceJourney
          ? journey === sourceJourney
          : !!name && String(values['name'] || '').trim() === name;
        if (!matches) continue;
        const candidate = recommendationImageUrl(values);
        if (typeof candidate === 'string' && candidate.trim()) image = candidate;
      }
    }
    return image;
  }

  campaignActions(data: unknown): readonly Record<string, unknown>[] {
    return this.actions(data).filter(
      (action) =>
        !['edit_campaign_draft', 'modify_campaign_recommendation'].includes(
          this.eventActionType(action),
        ),
    );
  }

  submitCampaignAction(action: Record<string, unknown>, campaign: Record<string, unknown>): void {
    if (this.campaignPublishBlocked(action, campaign)) return;
    if (
      this.campaignValidation(campaign) ||
      this.isLoading() ||
      this.campaignEditing() ||
      this.campaignTierVisible()
    )
      return;
    const edits: Record<string, unknown> = {};
    for (const key of [
      'name',
      'headline',
      'tagline',
      'story',
      'description',
      'goal_amount',
      'end_date',
      'deadline',
      'is_open_ended',
      'donation_tiers',
      'giving_model',
      'supports_recurring',
    ]) {
      if (campaign[key] !== undefined) edits[key] = campaign[key];
    }
    this.actionEvent({
      ...action,
      payload: { ...recordData(action['payload']), ...edits },
    });
  }

  readonly campaignTiers = campaignTiers;

  eventActionLabel(action: Record<string, unknown>): string {
    const label = String(action['label'] ?? '');
    if (
      this.eventActionType(action).replace(/[_-]/g, '').toLowerCase() === 'stopjourney' ||
      /^stop\s+journey$/i.test(label.trim())
    )
      return 'Finish Here';
    return this.eventActionType(action) === 'modify_event_recommendation' ||
      /update\s+and\s+review\s+changes/i.test(label)
      ? 'Undo Changes'
      : label || this.titleCase(this.eventActionType(action));
  }

  private eventActionType(action: Record<string, unknown>): string {
    const explicitType = this.firstText(
      action['action_type'],
      action['actionType'],
      action['type'],
      action['id'],
    );
    if (explicitType) return explicitType;

    const label = String(action['label'] ?? '').trim();
    if (/update(?:\s+and\s+review)?\s+changes/i.test(label)) return 'modify_event_recommendation';
    if (/create\s+event\s+draft/i.test(label)) return 'generate_event_draft';
    return '';
  }

  isUndoEventAction(action: Record<string, unknown>): boolean {
    return this.eventActionType(action) === 'modify_event_recommendation';
  }

  hasEventChanges(event: Record<string, unknown>): boolean {
    const original = this.eventOriginals.get(event);
    return original !== undefined && original !== JSON.stringify(event);
  }

  undoEventChanges(event: Record<string, unknown>): void {
    const original = this.eventOriginals.get(event);
    if (!original) return;
    for (const key of Object.keys(event)) delete event[key];
    Object.assign(event, JSON.parse(original));
  }

  private firstText(...values: unknown[]): string {
    return values.map((value) => String(value ?? '').trim()).find(Boolean) ?? '';
  }

  numberValue(value: unknown): number {
    const number = Number(value);
    return Number.isFinite(number) ? number : 0;
  }

  fieldType(field: JourneyField): string {
    const type = String(field.type ?? 'text').toLowerCase();
    const semanticName = `${field.name} ${field.label ?? ''}`.toLowerCase();
    if (type === 'dropdown' || type === 'select') return 'select';
    if (type === 'date') return 'date';
    if (type === 'currency' || type === 'number') return 'currency';
    if (
      type === 'textarea' ||
      type === 'long_text' ||
      /tell\s+(us\s+)?about|description|details|summary|story/.test(semanticName)
    )
      return 'textarea';
    return 'text';
  }

  numberValidation(field: JourneyField, key: string): number | null {
    const value = Number(field.validation?.[key]);
    return Number.isFinite(value) ? value : null;
  }

  fieldError(field: JourneyField): string {
    const control = this.journeyForm.get(field.name);
    if (!control?.touched || !control.errors) return '';
    if (control.errors['required'])
      return `${field.label || this.titleCase(field.name)} is required`;
    if (control.errors['minwords'])
      return `Enter at least ${AI_PURPOSE_MIN_WORDS} words.`;
    if (control.errors['minlength'])
      return `Minimum ${field.validation?.['min_length']} characters required`;
    if (control.errors['maxlength'])
      return `Maximum ${field.validation?.['max_length']} characters allowed`;
    if (control.errors['min']) return `Value must be at least ${field.validation?.['min']}`;
    if (control.errors['max']) return `Value must be at most ${field.validation?.['max']}`;
    return 'Invalid value';
  }

  reviewValue(field: JourneyField): string {
    const value = this.journeyForm.value[field.name];
    if (this.fieldType(field) === 'select') {
      const selected = field.options?.find((option) => String(option['value']) === String(value));
      return String(selected?.['label'] ?? value ?? '');
    }
    if (value instanceof Date) return value.toLocaleDateString();
    if (this.fieldType(field) === 'currency') return this.money(value);
    return String(value ?? '');
  }

  readonly isPurposeField = isPurposeField;

  minimumTextCount(field: JourneyField): number {
    const backendMinimum = Number(field.validation?.['min_length']);
    return isPurposeField(field.name) ? AI_PURPOSE_MIN_WORDS
      : Number.isFinite(backendMinimum) ? backendMinimum : 0;
  }

  textCount(field: JourneyField): number {
    const value = String(this.journeyForm.get(field.name)?.value ?? '');
    return isPurposeField(field.name) ? purposeWordCount(value) : value.length;
  }

  selectedJourneyTypeLabel(): string {
    const selectedType = String(this.journeyForm.get('type')?.value ?? '');
    return (
      this.journeyTypes.find((type) => type.value === selectedType)?.title ??
      this.titleCase(selectedType)
    );
  }

  reviewLabel(field: JourneyField): string {
    const label = field.label || this.titleCase(field.name);
    return /tell\s+(us\s+)?about\s+your\s+event/i.test(label) ? 'Event Description' : label;
  }

  setOutreachApproval(tasks: readonly Record<string, unknown>[], event: Event): void {
    this.toggleAllTasks(tasks, {
      checked: (event.target as HTMLInputElement).checked,
    });
  }

  toggleTask(task: Record<string, unknown>): void {
    task['approved'] = task['approved'] === false;
  }

  toggleAllTasks(tasks: readonly Record<string, unknown>[], event: { checked?: boolean }): void {
    tasks.forEach((task) => (task['approved'] = Boolean(event.checked)));
  }

  allApproved(tasks: readonly Record<string, unknown>[]): boolean {
    return tasks.length > 0 && tasks.every((task) => task['approved'] === true);
  }

  private readonly displayZone = organizationDisplayZone(() => this.campaignOrganizationId);
  formatDate(value: unknown): string {
    if (!value) return '';
    const label = organizationDateTime(value, this.displayZone());
    return label === '—' ? '' : label;
  }

  titleCase(value: unknown): string {
    return String(value ?? '')
      .replace(/[_-]/g, ' ')
      .trim()
      .replace(/\w\S*/g, (part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase());
  }

  money(value: unknown): string {
    return Number(value ?? 0).toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
  }

  private bindRouteChanges(): void {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.applyRoute());
    this.applyRoute();
  }

  private bindSearch(): void {
    this.searchControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((query) => {
      const session = this.session();
      const value = String(query ?? '').trim();
      if (!session || value.length <= 3) {
        this.loadRecentConversations(false);
        return;
      }
      this.ai.searchConversations(session, value).subscribe({
        next: (response) => this.conversations.set(response.items ?? response.conversations ?? []),
        error: () => this.setStatus('error', 'Unable to search chats.'),
      });
    });
  }

  private applyRoute(): void {
    const conversationId = this.route.snapshot.paramMap.get('chatid');
    const assetId = this.route.snapshot.paramMap.get('assetid');
    if (!conversationId && !this.eventCreationConsumed && this.eventCreation) {
      this.eventCreationConsumed = true;
      const purpose = String(this.eventCreation.purpose || '').trim();
      if (this.eventCreation.organizationId === organizationIdFor(this.session()) &&
          purposeWordCount(purpose) >= AI_PURPOSE_MIN_WORDS && purpose.length <= 500) {
        this.pendingEventPurpose = purpose;
        this.journeyForm.patchValue({ type: 'event' });
        this.sidebarTab.set('journeys');
        this.activeView.set('journey');
        this.startJourney();
        return;
      }
    }
    if (conversationId && assetId) {
      this.activeView.set('performance');
      this.loadCompletedAssets(conversationId, assetId);
      return;
    }
    if (conversationId) {
      this.activeView.set('conversation');
      this.loadConversation(conversationId);
      return;
    }
  }

  private loadRecentConversations(showError = true): void {
    const session = this.session();
    if (!session) return;
    this.ai.getRecentConversations(session).subscribe({
      next: (response) => this.conversations.set(response.conversations ?? []),
      error: () => {
        if (showError && this.messages().length)
          this.setStatus('error', 'Unable to load AI conversations.');
      },
    });
  }

  private loadConversation(conversationId: string): void {
    const session = this.requireSession();
    if (!session) return;
    this.ai.getConversation(session, conversationId).subscribe({
      next: (response) => {
        const conversation = response.conversation ?? null;
        this.currentConversation.set(conversation);
        this.chatForm.patchValue({
          conversation_id: conversation?.conversation_id ?? conversationId,
        });
        this.messages.set(conversation?.recent_messages ?? []);
        for (const message of conversation?.recent_messages || []) {
          if (message.session_id && message.blocks?.some(block => (block.type?.startsWith('workshop_') || block.type?.startsWith('store_')) &&
              ['pending', 'processing'].includes(String(recordData(block.data?.['result'])['image_status'] || ''))))
            this.pollWorkshopImages(session, message.session_id, 0);
        }
      },
      error: () => this.setStatus('error', 'Unable to load conversation.'),
    });
  }

  private loadScheduledOutreach(): void {
    const session = this.session();
    if (!session) return;
    this.ai.getScheduledOutreach(session).subscribe({
      next: (response) =>
        this.scheduledOutreach.set(
          [...(response.outreach_schedule ?? [])].sort((a, b) =>
            String(a['schedule_date']).localeCompare(String(b['schedule_date'])),
          ),
        ),
      error: () => this.scheduledOutreach.set([]),
    });
  }

  private loadCompletedAssets(conversationId: string, assetId: string): void {
    const session = this.requireSession();
    if (!session) return;
    const request = ++this.completedTasksRequest;
    ++this.performanceRequest;
    this.performanceLoading.set(false);
    this.performanceLoaded.set(false);
    this.performanceTaskId.set('');
    this.completedAssets.set([]);
    this.performanceError.set('');
    this.performanceTasksLoading.set(true);
    this.ai.getCompletedOutreachAssets(session, conversationId).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (response) => {
        if (request !== this.completedTasksRequest) return;
        this.performanceTasksLoading.set(false);
        const assets = (response.outreach_schedule ?? []).filter(
          (item) => String(item['status_state'] ?? '').trim() === 'completed',
        );
        this.completedAssets.set(assets);
        this.performanceForm.patchValue({ assetId });
        this.loadPerformance();
      },
      error: () => {
        if (request !== this.completedTasksRequest) return;
        this.performanceTasksLoading.set(false);
        this.performanceError.set('Unable to load completed tasks. Reload this page to retry.');
        this.setStatus('error', 'Unable to load completed outreach assets.');
      },
    });
  }

  private sendRequest(
    session: AuthSession,
    request: Record<string, unknown>,
    fromJourney = false,
    refreshSchedule = false,
  ): void {
    if (this.isLoading()) return;
    if (this.canCheckRequest()) {
      this.setStatus('info', 'Check the existing request status before submitting another request.');
      return;
    }
    const version = ++this.requestVersion;
    this.pendingRequest = null;
    this.canCheckRequest.set(false);
    this.statusMessage.set('');
    this.isLoading.set(true);
    this.requestActivity.set(request['action_type'] === 'start_journey' ? 'Opening your journey'
      : request['ui_action'] === 'submit_journey_intake' ? 'Checking your details' : 'Processing your request');
    this.startRequestClock();
    const userMessage = String(request['message'] ?? '');
    this.messages.set([...this.messages(), { role: 'user', content: userMessage }]);

    this.ai
      .createSession(session, request)
      .pipe(timeout(30000), takeUntilDestroyed(this.destroyRef), finalize(() => this.chatForm.patchValue({ message: '' })))
      .subscribe({
        next: (response) => {
          if (version !== this.requestVersion) return;
          const currentConversation = this.currentConversation();
          this.currentConversation.set({
            ...currentConversation,
            conversation_id: response.conversation_id ?? currentConversation?.conversation_id,
            session_id: response.session_id ?? currentConversation?.session_id,
          });
          if (response.output)
            this.messages.set([
              ...this.messages(),
              { role: 'assistant', content: response.output },
            ]);
          if (response.session_id) {
            this.pendingRequest = { session, sessionId: response.session_id, fromJourney, refreshSchedule };
            const state =
              fromJourney && this.journeyStep() === 3
                ? 'Checking your details...'
                : 'processing';
            this.messages.set([
              ...this.messages(),
              {
                role: 'assistant',
                session_id: response.session_id,
                isloading: true,
                state,
                percent: 20,
              },
            ]);
            this.pollStatus(session, response.session_id, fromJourney, refreshSchedule);
          } else {
            this.isLoading.set(false);
          }
        },
        error: (error) => {
          if (version !== this.requestVersion) return;
          this.isLoading.set(false);
          this.setStatus('error', error?.name === 'TimeoutError' ? 'No confirmation received after 30 seconds. Check Recent Chats before submitting again; the request may have been accepted.' : this.errorMessage(error, 'Unable to send AI Assistant request.'));
        },
      });
  }

  private pollStatus(
    session: AuthSession,
    sessionId: string,
    fromJourney: boolean,
    refreshSchedule: boolean,
    version = this.requestVersion,
  ): void {
    if (version !== this.requestVersion) return;
    this.ai.getSessionStatus(session, sessionId).pipe(timeout(30000), takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (response) => {
        if (version !== this.requestVersion) return;
        this.requestActivity.set(response.state || response.session_state || 'Processing your request');
        const workshopReady = response.blocks?.some(block =>
          ['workshop_recommendation', 'workshop_draft_review', 'workshop_draft_created', 'store_recommendation', 'store_draft_review', 'store_published'].includes(block.type || '') &&
          Object.keys(recordData(recordData(block.data?.['result'])['recommended_values'])).length > 0,
        ) ?? false;
        const failed = ['failed', 'error'].includes(response.session_state || response.state || '') || response.blocks?.some(block => block.type === 'error');
        const processing = !failed && !workshopReady && ['processing', 'queued', 'created'].includes(response.session_state || '');
        if (workshopReady) this.pollWorkshopImages(session, sessionId, 0);
        this.replaceLoadingMessage(
          sessionId,
          response,
          processing,
        );
        if (processing) {
          if (this.requestStartedAt && Date.now() - this.requestStartedAt >= 120000) {
            this.pauseRequest('Still no completion after two minutes. The server last reported processing; this does not confirm it is hung. Check status to refresh the existing request.');
            return;
          }
          timer(3000)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(() => this.pollStatus(session, sessionId, fromJourney, refreshSchedule, version));
          return;
        }
        this.isLoading.set(false);
        this.canCheckRequest.set(false);
        this.pendingRequest = null;
        if (failed) {
          const errorBlock = response.blocks?.find(block => block.type === 'error');
          this.setStatus('error', String(errorBlock?.data?.['text'] || 'The request failed. Your saved details are still available.'));
          if (fromJourney && this.journeyStep() === 3) {
            this.journeyStep.set(2);
            this.activeView.set('journey');
          }
          return;
        }
        if (response.conversation_id && !this.currentConversationId()) {
          this.router.navigate(['/ai-assistant', response.conversation_id]);
        }
        if (fromJourney && this.journeyStep() === 1) {
          this.createJourneyForm(response);
          this.journeyStep.set(2);
        } else if (fromJourney && this.journeyStep() === 2) {
          this.createJourneyForm(response, true);
        } else if (fromJourney && this.journeyStep() === 3) {
          const intakeBlock = response.blocks?.find(
            (block) => arrayData(recordData(block.data?.['ui'])['fields']).length > 0,
          );
          if (intakeBlock) {
            this.createJourneyForm({ ...response, blocks: [intakeBlock] }, true);
            this.journeyStep.set(2);
            this.activeView.set('journey');
            return;
          }
          this.activeView.set('conversation');
          this.journeyStep.set(1);
          this.resetJourneyDynamicFields();
          this.loadRecentConversations(false);
        }
        this.applyEventCreationPurpose();
        if (refreshSchedule) this.loadScheduledOutreach();
      },
      error: () => {
        if (version !== this.requestVersion) return;
        this.pauseRequest('Unable to confirm request status. The server may still be working. Check status to reconnect without submitting again.');
      },
    });
  }

  // Image refreshes never hold the journey busy or replace edits/actions from newer requests.
  private pollWorkshopImages(session: AuthSession, sessionId: string, attempt: number): void {
    if (attempt >= 240) return;
    timer(attempt < 20 ? 3000 : 5000).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      if (!this.messages().some(message => message.session_id === sessionId)) return;
      this.ai.getSessionStatus(session, sessionId).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: response => {
          let pending = false;
          const blocks = response.blocks || [];
          this.messages.update(messages => messages.map(message => {
            if (message.session_id !== sessionId) return message;
            return { ...message, blocks: message.blocks?.map(block => {
              if (!(block.type?.startsWith('workshop_') || block.type?.startsWith('store_'))) return block;
              const oldResult = recordData(block.data?.['result']);
              const latest = blocks.find(candidate => candidate.type === block.type &&
                recordData(candidate.data?.['result'])['recommendation_id'] === oldResult['recommendation_id']);
              if (!latest) return block;
              const result = recordData(latest.data?.['result']);
              pending ||= ['pending', 'processing'].includes(String(result['image_status'] || ''));
              return { ...block, data: { ...block.data, result: { ...oldResult,
                image_url: result['image_url'], image_status: result['image_status'], image_error: result['image_error'],
                ...(block.type?.startsWith('store_') ? { recommended_values: { ...recordData(oldResult['recommended_values']),
                  items: mergeStoreProductImages(recordData(oldResult['recommended_values'])['items'] || [], recordData(result['recommended_values'])['items'] || []) } } : {}) } } };
            }) };
          }));
          if (pending) this.pollWorkshopImages(session, sessionId, attempt + 1);
        },
        error: () => { /* A failed image refresh does not invalidate the usable recommendation. */ },
      });
    });
  }

  private replaceLoadingMessage(
    sessionId: string,
    response: AiSessionResponse,
    isLoading: boolean,
  ): void {
    this.messages.set(
      this.messages().map((message) => {
        if (message.session_id !== sessionId) return message;
        return {
          ...message,
          blocks: response.blocks ?? message.blocks,
          state: response.state ?? response.session_state ?? message.state,
          percent: response.percent ?? message.percent,
          isloading: isLoading,
        };
      }),
    );
  }

  private createJourneyForm(response: AiSessionResponse, preserveExisting = false): void {
    if (!preserveExisting) this.resetJourneyDynamicFields();
    const firstBlock = response.blocks?.[0];
    const data = firstBlock?.data ?? {};
    const fields = arrayData(
      recordData(data['ui'])['fields'],
    ) as readonly unknown[] as readonly JourneyField[];
    this.journeyFormData.set({
      ...(preserveExisting ? this.journeyFormData() : {}),
      ...data,
    });
    const existingFields = preserveExisting ? this.journeyFields() : [];
    this.journeyFields.set([
      ...existingFields.filter((existing) => !fields.some((field) => field.name === existing.name)),
      ...fields,
    ]);

    fields.forEach((field) => {
      const validators = [];
      if (field.required) validators.push(Validators.required);
      const minLength = this.minimumTextCount(field);
      const maxLength = Number(field.validation?.['max_length']);
      const min = Number(field.validation?.['min']);
      const max = Number(field.validation?.['max']);
      if (minLength > 0)
        validators.push(
          isPurposeField(field.name)
            ? aiPurposeMinWords
            : Validators.minLength(minLength),
        );
      if (Number.isFinite(maxLength)) validators.push(Validators.maxLength(maxLength));
      if (Number.isFinite(min)) validators.push(Validators.min(min));
      if (Number.isFinite(max)) validators.push(Validators.max(max));
      const existingControl = this.journeyForm.get(field.name);
      if (existingControl) {
        existingControl.setValidators(validators);
        existingControl.updateValueAndValidity();
      } else {
        this.journeyForm.addControl(
          field.name,
          new FormControl(field.value ?? field.default_value ?? '', {
            validators,
          }),
        );
      }
    });
  }

  private applyEventCreationPurpose(): void {
    if (this.pendingEventPurpose && this.journeyForm.value['type'] === 'event') {
      const purposeField = this.journeyFields().find(field => isPurposeField(field.name));
      if (purposeField) {
        this.journeyForm.get(purposeField.name)?.setValue(this.pendingEventPurpose);
        this.pendingEventPurpose = '';
        if (this.journeyForm.valid) this.confirmJourney();
      }
    }
  }

  private resetJourneyDynamicFields(): void {
    Object.keys(this.journeyForm.controls)
      .filter((key) => key !== 'type')
      .forEach((key) => this.journeyForm.removeControl(key));
    this.journeyFields.set([]);
    this.journeyFormData.set(null);
  }

  private parseContent(content: unknown): unknown {
    if (typeof content !== 'string') return content;
    try {
      return JSON.parse(content);
    } catch {
      return content;
    }
  }

  private requireSession(): AuthSession | null {
    const session = this.session();
    if (!organizationIdFor(session)) {
      this.setStatus('error', 'AI Assistant requires an organization account session.');
      return null;
    }
    return session;
  }

  onJourneyValidation(message: string): void { this.setStatus('error', message); }

  private setStatus(type: 'success' | 'error' | 'info', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }

  private errorMessage(error: unknown, fallback: string): string {
    const root = recordData(error);
    const rawBody = root['error'];
    const body = recordData(rawBody);
    const parsedBody = typeof rawBody === 'string' ? (this.parseJsonRecord(rawBody) ?? {}) : body;
    return (
      [
        root['message'],
        body['message'],
        body['Message'],
        parsedBody['message'],
        parsedBody['Message'],
        body['error_description'],
        root['statusText'],
      ]
        .map((value) => String(value ?? '').trim())
        .find(Boolean) || fallback
    );
  }
}

function recordData(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function sqlString(value: unknown): string {
  return String(value ?? '').replace(/'/g, "''");
}
