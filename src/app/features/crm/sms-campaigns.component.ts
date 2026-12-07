import { CrmFieldErrorDirective } from '../../shared/forms/crm-field-error.directive';
import { smsTrackingResource, smsTrackingLinkMessageId } from './sms-campaign.model';
import { SmsInsightsComponent } from './sms-insights.component';
import { SmsTrackingCampaignComponent } from './sms-tracking-campaign.component';
import { isApiRejection } from '../../core/api/api-response';
import { CRM_SUPPORT_CONTEXT } from '../../core/auth/crm-support-context';
import { SmsSenderSelectorComponent } from './sms-sender-selector.component';
import { SmsTriggersComponent } from './sms-triggers.component';
import { TabSectionHeadingComponent } from '../../shared/ui/tab-section-heading/tab-section-heading.component';
import { CrmHistoryTabsComponent } from './crm-history-tabs.component';
import { errorMessage } from '../../core/api/api-error';
import { Component, DestroyRef, Input, OnInit, computed, inject, signal } from '@angular/core';
import { organizationTimeZone, smsScheduledUtc, smsDisplayTime, smsPickerTime } from './sms-time';
import { JsonPipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { firstValueFrom } from 'rxjs';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DateTimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule, MultiSelectModule, CheckBoxSelectionService, } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { TabModule, SelectEventArgs } from '@syncfusion/ej2-angular-navigations';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { confirmAction } from '../../shared/ui/confirm-action';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { CrmService, arrayFromApi, objectFromApi } from './crm.service';
import { CrmOutreachService } from './crm-outreach.service';
import { SmsTemplatesComponent } from './sms-templates.component';
import { SmsTemplate, readSmsTemplates, writeSmsTemplates } from './sms-template.model';
import { SmsRecord, SmsAnalysis, SmsSendResult, DonorGroupSummary, CombinedAudienceSummary, smsAudience, smsContactId, smsContactName, smsPhone, smsExclusion, smsOptedOut, smsPayload, normalizeSmsMessage, smsSegmentInfo, analyzeSmsAudienceMessage, computeCombinedSummary, computeGroupSummary, BulkPreviewInfo, parseBulkPreviewResponse, } from './sms-campaign.model';

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-sms-campaigns',
  imports: [CrmFieldErrorDirective, SmsInsightsComponent, SmsTrackingCampaignComponent, SmsSenderSelectorComponent, SmsTriggersComponent, TabSectionHeadingComponent, CrmHistoryTabsComponent, JsonPipe, DecimalPipe, FormsModule, ButtonModule, SwitchModule, DateTimePickerModule, DropDownListModule, MultiSelectModule, GridModule, TextBoxModule, TabModule, DialogModule, SmsTemplatesComponent,],
  providers: [PageService, SortService, CheckBoxSelectionService],
  templateUrl: './sms-campaigns.component.html',
  styleUrl: './sms-campaigns.component.css',
})
export class SmsCampaignsComponent implements OnInit {
  readonly support = inject(CRM_SUPPORT_CONTEXT, { optional: true });
  readonly crmPath = (path: string): string => this.support?.path(path) ?? path;

  @Input() standaloneComposer = false;
  private readonly sessions = inject(AuthSessionService);
  private readonly crm = inject(CrmService);
  private readonly outreach = inject(CrmOutreachService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private organizationId = '';
  trackingCampaignId = '';
  private outreachCampaignId = '';
  readonly trackedPreview = signal('');
  readonly trackingPreviewLoading = signal(false);
  readonly trackingPreviewError = signal('');
  readonly trackedCredits = signal<number | null>(null);
  private trackingPreviewVersion = 0;
  readonly lastTrackingId = signal('');

  changeTrackingCampaign(value: string): void {
    this.trackingCampaignId = value;
    this.outreachCampaignId = '';
    this.invalidateTrackingPreview();
  }

  private invalidateTrackingPreview(): void {
    ++this.trackingPreviewVersion;
    this.trackingPreviewLoading.set(false);
    this.trackedPreview.set('');
    this.trackedCredits.set(null);
    this.trackingPreviewError.set('');
    this.bulkPreview.set(null);
  }

  private usesServerAudience(): boolean {
    // The bulk group endpoint does not personalize contact placeholders.
    return this.recipientType === 'all' && !/{{\s*(first_name|last_name|phone)\s*}}/i.test(this.body);
  }

  private trackingFields() {
    return this.trackingCampaignId ? { ...smsTrackingResource(this.trackingCampaignId),
      ...(this.outreachCampaignId ? { text_message_campaign_id: this.outreachCampaignId } : {}) } : {};
  }

  async previewTracking(): Promise<boolean> {
    const version = ++this.trackingPreviewVersion;
    this.trackingPreviewError.set('');
    if (!this.trackingCampaignId) return true;
    this.trackingPreviewLoading.set(true);
    this.trackedPreview.set('');
    this.trackedCredits.set(null);
    try {
      this.assertContext();
      if (this.usesServerAudience() && !this.schedule) {
        await this.fetchBulkPreview();
        if (version !== this.trackingPreviewVersion) return false;
        const preview = this.bulkPreview();
        if (!preview?.bodyPreview || preview.trackingStatus !== 'tracked' || !preview.campaignId) {
          throw new Error(this.bulkPreviewError() || 'Tracked preview is unavailable. Please contact support before sending.');
        }
        this.outreachCampaignId = preview.campaignId;
        this.trackedPreview.set(preview.bodyPreview);
        this.trackedCredits.set(preview.estimatedCredits);
      } else {
        const recipients = this.eligible().length ? this.eligible() : [{}];
        const bodies = new Map<string, number>();
        for (const contact of recipients) {
          const body = smsPayload(this.body.trim(), contact, this.organizationName, this.sender).body;
          bodies.set(body, (bodies.get(body) || 0) + 1);
        }
        let credits = 0;
        for (const [body, count] of bodies) {
          const response = await firstValueFrom(this.outreach.previewTextMessage(this.organizationId, { body, ...this.trackingFields() }));
          if (version !== this.trackingPreviewVersion) return false;
          this.assertContext();
          const preview = objectFromApi<SmsRecord>(response);
          const tracking = preview['tracking'] as SmsRecord | undefined;
          if (preview['preview_only'] !== true || tracking?.['status'] !== 'tracked' || !tracking['text_message_campaign_id'] || !preview['body_preview']) {
            throw new Error('Tracked preview is unavailable. Please contact support before sending.');
          }
          this.outreachCampaignId = String(tracking['text_message_campaign_id']);
          if (!this.trackedPreview()) this.trackedPreview.set(String(preview['body_preview']));
          const units = Number(preview['credits_per_recipient']);
          if (!Number.isFinite(units) || units < 1) throw new Error('Unable to verify SMS credits.');
          credits += units * count;
        }
        this.trackedCredits.set(this.eligible().length ? credits : 0);
      }
      if (this.trackedPreview().length > 1600) throw new Error('The tracked message exceeds 1600 characters. Shorten it before sending.');
      return true;
    } catch (error) {
      if (version === this.trackingPreviewVersion) this.trackingPreviewError.set(errorMessage(error, 'Unable to preview tracking. Retry before sending.', true));
      return false;
    } finally { if (version === this.trackingPreviewVersion) this.trackingPreviewLoading.set(false); }
  }
  private audienceVersion = 0;
  readonly timeZone = signal<string | null>(null);
  readonly displayTime = smsDisplayTime;
  readonly view = signal('scheduled');
  readonly loading = signal(false);
  readonly busy = signal(false);
  readonly audienceLoading = signal(false);
  readonly audienceError = signal('');
  readonly error = signal('');
  readonly notice = signal('');
  readonly messages = signal<SmsRecord[]>([]);
  readonly audience = signal<SmsRecord[]>([]);
  readonly search = signal('');
  readonly eligible = computed(() => this.audience().filter((contact) => !smsExclusion(contact)));
  readonly excluded = computed(() => this.audience().filter((contact) => !!smsExclusion(contact)));
  readonly scheduled = computed(() => this.messages().filter((row) => ['scheduled', 'queued', 'processing'].includes(String(row['status'])),),);
  readonly sent = computed(() => this.messages().filter((row) => !['scheduled', 'queued', 'processing'].includes(String(row['status'])),),);
  readonly rows = computed(() => (this.view() === 'sent' ? this.sent() : this.scheduled()).filter((row) => `${row['body']} ${row['to_phone_number']} ${row['status']}`.toLowerCase().includes(this.search().toLowerCase().trim()),),);
  readonly smsRecipientTypes = [
    { label: 'All Contacts', value: 'all' },
    { label: 'Managed Group', value: 'managed' },
    { label: 'Segmented Group', value: 'segmented' },
  ];
  recipientType = 'managed';
  readonly groupsLoading = signal(false);
  readonly groupsError = signal('');
  private groupLoadVersion = 0;

  async changeRecipientType(): Promise<void> {
    const version = ++this.groupLoadVersion;
    ++this.audienceVersion;
    this.selectedGroupIds = [];
    this.groups = [];
    this.audience.set([]);
    this.groupSummaries.set([]);
    this.combinedSummary.set(null);
    this.audienceLoading.set(false);
    this.audienceError.set('');
    this.groupsError.set('');
    this.groupsLoading.set(false);
    this.bulkPreview.set(null);
    this.bulkPreviewError.set('');
    this.bulkPreviewLoading.set(false);
    if (this.recipientType === 'all') {
      await this.updateAudience();
      return;
    }
    this.groupsLoading.set(true);
    try {
      this.assertContext();
      const response = await firstValueFrom(this.crm.getGroupsByType(this.organizationId, this.recipientType));
      if (version !== this.groupLoadVersion) return;
      this.assertContext();
      this.groups = arrayFromApi<SmsRecord>(response, 'contactgroups', 'contact_groups', 'groups', 'data', 'items')
        .map(group => ({ ...group, id: group['contact_group_id'] || group['id'] }));
    } catch {
      if (version === this.groupLoadVersion) this.groupsError.set('Unable to load contact groups.');
    } finally {
      if (version === this.groupLoadVersion) this.groupsLoading.set(false);
    }
  }

  groups: SmsRecord[] = [];
  templates: SmsTemplate[] = [];
  readonly composerStep = signal(0);
  readonly composerSteps = ['Audience', 'Message', 'Review & Send'];
  readonly previewContactId = signal('');
  readonly previewOptions = computed(() =>
    this.eligible().map((contact) => ({
      id: smsContactId(contact),
      name: smsContactName(contact),
    })),
  );
  readonly preview = computed(() => {
    const contact = this.eligible().find((row) => smsContactId(row) === this.previewContactId()) ?? this.eligible()[0];
    return contact ? smsPayload(this.body, contact, this.organizationName, this.sender).body : smsPayload(this.body, {}, this.organizationName, this.sender).body;
  });

  insertPersonalization(value: unknown): void {
    if (!this.busy() && typeof value === 'string' && this.tokens.some(token => token.value === value)) {
      this.body += value;
    }
  }

  canReview(): boolean {
    return (!!this.body.trim() && this.sendersReady() && smsPayload(this.body, {}, this.organizationName, this.sender).body.length <= 1600 && this.eligible().every(contact => smsPayload(this.body, contact, this.organizationName, this.sender).body.length <= 1600) && (!/{{\s*organization_name\s*}}/i.test(this.body) || !!this.organizationName.trim()));
  }

  canAdvanceAudience(): boolean {
    return (!this.busy() && !this.loading() && !this.audienceLoading() && !this.audienceError() && (this.eligible().length > 0 || (this.recipientType === 'all' && (this.bulkPreview()?.eligibleRecipients ?? 0) > 0)));
  }

  selectDeliveryMode(event: SelectEventArgs): void {
    if (this.busy()) return;
    this.schedule = event.selectedIndex === 1;
    this.triggerMode = event.selectedIndex === 2;
  }

  groupName(id: string): string {
    return String(this.groups.find((group) => String(group['id']) === id)?.['name'] ?? id);
  }

  removeGroup(id: string): void {
    this.selectedGroupIds = this.selectedGroupIds.filter((value) => value !== id);
    void this.updateAudience();
  }

  selectedGroupIds: string[] = [];
  private readonly organizationLabel = signal('');
  get organizationName(): string {
    return this.organizationLabel();
  }

  set organizationName(value: string) {
    this.organizationLabel.set(value);
  }

  private readonly senderSignature = signal('');
  readonly sendersReady = signal(true);
  get sender(): string { return this.senderSignature(); }
  set sender(value: string) { this.senderSignature.set(value || ''); this.invalidateTrackingPreview(); }
  private readonly messageBody = signal('');
  get body(): string {
    return this.messageBody();
  }

  set body(value: string) {
    this.messageBody.set(value);
    this.invalidateTrackingPreview();
  }

  triggerMode = false;
  schedule = false;
  scheduledAt: Date | null = null;
  templateName = '';
  readonly availableCredits = signal<number>(0);
  readonly creditBalanceKnown = signal(false);
  readonly groupSummaries = signal<DonorGroupSummary[]>([]);
  readonly combinedSummary = signal<CombinedAudienceSummary | null>(null);
  readonly sendResult = signal<SmsSendResult | null>(null);
  readonly showSendSummaryDialog = signal<boolean>(false);
  readonly showInsufficientCreditsDialog = signal<boolean>(false);
  readonly showCreditTopupDialog = signal<boolean>(false);
  readonly bulkPreview = signal<BulkPreviewInfo | null>(null);
  readonly bulkPreviewLoading = signal(false);
  readonly bulkPreviewError = signal('');
  readonly messageAnalysis = computed<SmsAnalysis>(() =>
    analyzeSmsAudienceMessage(this.body.trim(), this.eligible(), this.organizationName, this.sender),
  );

  readonly creditsRequired = computed(() => {
    if (this.trackedCredits() !== null) return this.trackedCredits()!;
    if (this.recipientType === 'all' && this.bulkPreview()) {
      return this.bulkPreview()!.estimatedCredits;
    }
    return this.messageAnalysis().estimatedSmsCredits;
  });

  readonly creditsRemaining = computed(() => this.availableCredits() - this.creditsRequired());
  readonly hasInsufficientCredits = computed(() => this.creditBalanceKnown() && this.creditsRequired() > this.availableCredits());
  readonly additionalCreditsNeeded = computed(() => Math.max(0, this.creditsRequired() - this.availableCredits()),);
  readonly saveTemplateDialog = signal(false);
  readonly detail = signal<SmsRecord | null>(null);
  readonly detailLoading = signal(false);
  readonly detailError = signal('');
  private detailRequestVersion = 0;
  readonly historyContact = signal<SmsRecord | null>(null);
  readonly history = signal<SmsRecord[]>([]);
  readonly historyLoading = signal(false);
  readonly rescheduleTarget = signal<SmsRecord | null>(null);
  rescheduleBody = '';
  rescheduleAt: Date | null = null;
  private rescheduleCancelled = false;
  readonly fields = { text: 'name', value: 'id' };
  readonly templateFields = { text: 'name', value: 'body' };
  readonly pageSettings = { pageSize: 20, pageSizes: [10, 20, 50] };
  readonly scheduledSort = { columns: [{ field: 'scheduledDate', direction: 'Descending' as const }] };
  readonly sentSort = { columns: [{ field: 'sentDate', direction: 'Descending' as const }] };
  readonly compareGridDates = compareGridDates;
  readonly contactName = smsContactName;
  readonly phone = smsPhone;
  readonly exclusion = smsExclusion;
  readonly optedOut = smsOptedOut;
  readonly segmentInfo = smsSegmentInfo;
  readonly tokens = [
    { label: 'First Name', value: '{{first_name}}' },
    { label: 'Last Name', value: '{{last_name}}' },
    { label: 'Organization', value: '{{organization_name}}' },
    { label: 'Phone', value: '{{phone}}' },
    { label: 'Donation link', value: '{{donation_link}}' },
  ];

  ngOnInit(): void {
    this.organizationId = (this.support ? this.support.organizationId : organizationIdFor(this.sessions.session()));
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      this.sender = params.get('sender') || '';
      const tab = this.support ? (params.get('tab') === 'sent' ? 'sent' : 'scheduled') : params.get('tab') || (this.standaloneComposer ? 'compose' : 'scheduled');
      if (tab === 'compose' && !this.standaloneComposer) {
        void this.router.navigate([this.crmPath('/crm/sms/create')], { queryParams: { tab: null }, queryParamsHandling: 'merge', replaceUrl: true });
        return;
      }
      this.view.set(this.standaloneComposer ? (tab === 'templates' ? 'templates' : 'compose') :
        (['scheduled', 'sent', 'templates', 'insights'].includes(tab) ? tab : 'scheduled'));
      if (!this.support) this.loadTemplates();
      const templateName = params.get('template');
      if (templateName && !this.body) {
        this.body = this.templates.find(template => template.name === templateName)?.body || '';
      }
    });

    if (this.organizationId) {
      this.outreach.getOrganizationProfile(this.organizationId).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (profile) => {
          this.timeZone.set(organizationTimeZone(profile));
          this.organizationName = String(profile['organization_name'] || profile['name'] || '');
          const credits = profile['sms_credits'] ?? profile['sms_credits_available'] ?? profile['available_credits'];
          if (typeof credits === 'number' && Number.isFinite(credits)) {
            this.availableCredits.set(credits);
            this.creditBalanceKnown.set(true);
          }
        },
        error: () => this.timeZone.set(null),
      });
    }
    void this.load();
  }

  private completedHistoryTab = 'sent';

  closeSendSummary(): void {
    this.showSendSummaryDialog.set(false);
    this.switchTab(this.completedHistoryTab);
  }

  switchTab(tab: string): void {
    if (this.standaloneComposer && this.showSendSummaryDialog() && ['scheduled', 'sent'].includes(tab)) {
      this.completedHistoryTab = tab;
      return;
    }
    const destination = tab === 'compose' ? this.crmPath('/crm/sms/create') :
      this.standaloneComposer && tab === 'templates' ? this.crmPath('/crm/sms/create') : this.crmPath('/crm/sms');
    void this.router.navigate([destination], {
      queryParams: { tab: tab === 'compose' ? null : tab, template: null, ...(tab === 'compose' ? { sender: this.sender } : {}) },
      queryParamsHandling: 'merge',
    });
  }

  selectList(event: SelectEventArgs): void {
    if (event.isInteracted) this.switchTab(event.selectedIndex === 1 ? 'sent' : 'scheduled');
  }

  useTemplate(template: SmsTemplate): void {
    this.body = template.body;
    if (this.standaloneComposer) this.switchTab('compose');
    else void this.router.navigate([this.crmPath('/crm/sms/create')], { queryParams: { template: template.name } });
  }

  back(): void {
    if (['compose', 'templates'].includes(this.view())) this.switchTab('scheduled');
    else void this.router.navigateByUrl('/dashboard');
  }

  private assertContext(): void {
    if (!this.organizationId || this.organizationId !== (this.support ? this.support.organizationId : organizationIdFor(this.sessions.session()))) {
      throw new Error('Organization context changed or is unavailable. Reopen this page.');
    }
  }

  private deliveryOutcomeIsUnconfirmed(error: unknown): boolean {
    if (error instanceof Error) return false;
    if (typeof error !== 'object' || error === null) return true;

    const status = Number((error as Record<string, unknown>)['status']);
    return !Number.isFinite(status) || status === 0 || status >= 500;
  }

  private showError(error: unknown): void {
    this.error.set(errorMessage(error, 'Unable to complete this operation. Please retry.', true));
  }

  loadTemplates(): void {
    try {
      this.templates = readSmsTemplates(localStorage, this.organizationId);
    } catch {
      this.templates = [];
      this.error.set('Unable to read SMS templates in this browser.');
    }
  }

  async load(): Promise<void> {
    this.loading.set(true);
    this.error.set('');
    try {
      this.assertContext();
      const groups = await firstValueFrom(this.crm.getGroupsByType(this.organizationId, this.recipientType));
      this.assertContext();
      this.groups = arrayFromApi<SmsRecord>(groups, 'contactgroups', 'contact_groups', 'groups', 'data', 'items').map((group) => ({ ...group, id: group['contact_group_id'] || group['id'] }),);
      await this.loadMessages();
    } catch (error) {
      this.showError(error);
    } finally {
      this.loading.set(false);
    }
  }

  async loadMessages(): Promise<void> {
    const result = await firstValueFrom(this.outreach.getTextMessages(this.organizationId));
    this.assertContext();
    this.messages.set(arrayFromApi<SmsRecord>(result, 'messages', 'text_messages', 'data', 'items').map(normalizeSmsMessage,),
    );
  }

  async updateAudience(): Promise<void> {
    this.invalidateTrackingPreview();
    const version = ++this.audienceVersion;
    this.audienceLoading.set(true);
    this.audienceError.set('');
    this.audience.set([]);
    this.groupSummaries.set([]);
    this.combinedSummary.set(null);
    try {
      this.assertContext();
      if (this.recipientType === 'all') {
        const response = await firstValueFrom(this.crm.getContacts(this.organizationId));
        if (version !== this.audienceVersion) return;
        this.assertContext();
        const contacts = arrayFromApi<SmsRecord>(response, 'contacts', 'crm_contacts', 'data', 'items');
        const audience = smsAudience(contacts);
        this.audience.set(audience);
        this.combinedSummary.set(computeCombinedSummary(audience, 0, contacts.length));
        if (this.body.trim()) {
          void this.fetchBulkPreview();
        }
        return;
      }
      if (this.recipientType === 'segmented') {
        if (this.selectedGroupIds.length)
          this.audienceError.set('Segmented-group recipient resolution is not available in the backend yet. Choose All Contacts or Managed Group to send SMS.');
        return;
      }
      const groups = await Promise.all((this.selectedGroupIds || []).map((id) => firstValueFrom(this.crm.getGroupContacts(this.organizationId, id))));
      if (version !== this.audienceVersion) return;
      this.assertContext();
      const perGroupSummaries: DonorGroupSummary[] = [];
      let totalMemberships = 0;
      const allGroupContacts: SmsRecord[] = [];
      (this.selectedGroupIds || []).forEach((groupId, index) => {
        const groupObj = this.groups.find((g) => g['id'] === groupId);
        const groupName = String(groupObj?.['name'] || groupId);
        const rawGroup = groups[index];
        const contacts = arrayFromApi<SmsRecord>(rawGroup, 'contacts', 'data', 'items');
        totalMemberships += contacts.length;
        allGroupContacts.push(...contacts);
        const backendSummary = rawGroup && typeof rawGroup === 'object' && 'total_contacts' in (rawGroup as Record<string, unknown>) ? (rawGroup as Record<string, unknown>) : null;
        if (backendSummary) {
          perGroupSummaries.push({
            donorGroupId: String(backendSummary['donor_group_id'] || groupId),
            donorGroupName: String(backendSummary['donor_group_name'] || groupName),
            totalContacts: Number(backendSummary['total_contacts']) || contacts.length,
            contactsWithEmail: Number(backendSummary['contacts_with_email']) || 0,
            contactsWithPhone: Number(backendSummary['contacts_with_phone']) || 0,
            emailOptOut: Number(backendSummary['email_opt_out']) || 0,
            smsOptOut: Number(backendSummary['sms_opt_out']) || 0,
            eligibleForEmail: Number(backendSummary['eligible_for_email']) || 0,
            eligibleForSms: Number(backendSummary['eligible_for_sms']) || 0,
          });
        } else {
          perGroupSummaries.push(computeGroupSummary(groupId, groupName, contacts));
        }
      });

      this.groupSummaries.set(perGroupSummaries);
      const dedupedAudience = smsAudience(allGroupContacts);
      this.audience.set(dedupedAudience);
      if ((this.selectedGroupIds && this.selectedGroupIds.length > 0)) {
        const combined = computeCombinedSummary(
          dedupedAudience,
          this.selectedGroupIds ? this.selectedGroupIds.length : 0,
          totalMemberships,
        );
        this.combinedSummary.set(combined);
      }
    } catch {
      if (version === this.audienceVersion)
        this.audienceError.set('Unable to load the complete audience. Retry before sending.');
    } finally {
      if (version === this.audienceVersion) this.audienceLoading.set(false);
    }
  }

  selectAllGroups(): void {
    this.selectedGroupIds = this.groups.map((g) => String(g['id']));
    void this.updateAudience();
  }

  clearAllGroups(): void {
    this.selectedGroupIds = [];
    void this.updateAudience();
  }

  async fetchBulkPreview(): Promise<void> {
    if (!this.usesServerAudience() || !this.body.trim()) return;
    const version = this.trackingPreviewVersion;
    this.bulkPreviewLoading.set(true);
    this.bulkPreviewError.set('');
    try {
      this.assertContext();
      const response = await firstValueFrom(
        this.outreach.previewBulkTextMessages(this.organizationId, {
          preview_only: true,
          group_type: 'all',
          country_code: 'US',
          body: smsPayload(this.body.trim(), {}, this.organizationName, this.sender).body,
          ...this.trackingFields(),
        }),
      );
      this.assertContext();
      if (version !== this.trackingPreviewVersion) return;
      const preview = parseBulkPreviewResponse(response, this.eligible().length);
      this.bulkPreview.set(preview);
    } catch (error) {
      this.bulkPreviewError.set(errorMessage(error, 'Unable to preview bulk SMS credits from server.'));
    } finally {
      this.bulkPreviewLoading.set(false);
    }
  }

  async send(): Promise<void> {
    if (this.busy() || this.audienceLoading() || this.audienceError() || this.groupsLoading() || this.groupsError() || this.recipientType === 'segmented') return;
    this.error.set('');
    this.notice.set('');
    if (!this.canReview() || !this.eligible().length) {
      this.error.set('Enter a message of 1–1600 characters including personalization and signature, and select at least one eligible contact.',);
      return;
    }

    if (/{{\s*organization_name\s*}}/i.test(this.body) && !this.organizationName.trim()) {
      this.error.set('Set your organization name in organization settings to use organization personalization.');
      return;
    }

    if (this.trackingCampaignId) {
      this.busy.set(true);
      const validPreview = await this.previewTracking();
      this.busy.set(false);
      if (!validPreview) return;
    }
    if (this.hasInsufficientCredits()) {
      this.showInsufficientCreditsDialog.set(true);
      this.error.set(
        `You do not have enough SMS credits to send these text messages. This send requires ${this.creditsRequired().toLocaleString()} SMS credits, but only ${this.availableCredits().toLocaleString()} are available. Add SMS credits, reduce the number of recipients, or shorten your message and try again.`,
      );
      return;
    }

    const scheduled = this.schedule;
    let scheduledAt: string | undefined;
    try {
      scheduledAt = scheduled ? smsScheduledUtc(this.scheduledAt, this.timeZone()) : undefined;
    } catch (error) {
      this.showError(error);
      return;
    }

    const recipients = [...this.eligible()];
    const payloads = recipients.map((contact) => smsPayload(this.body.trim(), contact, this.organizationName.trim(), this.sender),);
    this.busy.set(true);
    try {
      if (this.usesServerAudience() && !this.bulkPreview() && !scheduled) {
        try {
          await this.fetchBulkPreview();
        } catch {
          // Proceed with client estimation if preview check fails
        }
      }
      this.assertContext();
      const analysis = this.messageAnalysis();
      const serverPreview = this.usesServerAudience() ? this.bulkPreview() : null;
      const recipientCount = serverPreview ? serverPreview.eligibleRecipients : recipients.length;
      const segmentsCount = serverPreview ? serverPreview.segmentsPerRecipient : analysis.segmentsPerRecipient;
      const confirmationText = [`Ready to ${scheduled ? 'Schedule' : 'Send'} SMS Outreach?`, `Recipients: ${recipientCount.toLocaleString()} eligible contacts${serverPreview ? ' (Server Verified)' : ''}`, this.recipientType === 'all' ? 'Audience: All Contacts' : `Selected donor groups: ${this.selectedGroupIds.length}`, `Message segments: ${segmentsCount}`, `SMS credits required: ${this.creditsRequired().toLocaleString()}`, this.creditBalanceKnown() ? `Available credits: ${this.availableCredits().toLocaleString()}` : 'Available balance: checked by server', this.creditBalanceKnown() ? `Estimated credits remaining: ${this.creditsRemaining().toLocaleString()}` : '', scheduled ? `Delivery: ${this.displayTime(scheduledAt, this.timeZone())}` : '', `\nMessage preview:\n${this.trackedPreview() || payloads[0]?.body || this.body}`].filter(Boolean).join('\n');
      if (!(await confirmAction(confirmationText, { cssClass: 'platform-dialog-accent-header' }))) return;
      this.assertContext();
      if (scheduled && new Date(scheduledAt!).getTime() <= Date.now())
        throw new Error('Delivery time has passed. Select a future time.');
      let succeededCount = 0;
      let response: unknown;
      const tracking = this.trackingFields();
      if (this.usesServerAudience() && !scheduled) {
        response = await firstValueFrom(this.outreach.sendBulkTextMessages(this.organizationId, {
          preview_only: false, group_type: 'all', country_code: 'US',
          body: smsPayload(this.body.trim(), {}, this.organizationName, this.sender).body, ...tracking,
        }));
        succeededCount = serverPreview?.eligibleRecipients ?? recipients.length;
      } else if (payloads.length > 1) {
        // Bulk scheduling is supported by the same backend outbox and one retry key.
        response = await firstValueFrom(this.outreach.sendBulkTextMessages(this.organizationId, {
          preview_only: false, country_code: 'US', messages: payloads, ...tracking,
          ...(scheduled ? { scheduled_at_utc: scheduledAt } : {}),
        }));
        succeededCount = payloads.length;
      } else {
        const payload = { ...payloads[0], ...tracking, ...(scheduled ? { scheduled_at_utc: scheduledAt } : {}) };
        response = await firstValueFrom(scheduled
          ? this.outreach.scheduleTextMessage(this.organizationId, payload)
          : this.outreach.sendTextMessage(this.organizationId, payload));
        succeededCount = 1;
      }
      const accepted = objectFromApi<SmsRecord>(response);
      const acceptedTracking = accepted['tracking'] as SmsRecord | undefined;
      this.lastTrackingId.set(String(acceptedTracking?.['text_message_campaign_id'] || this.outreachCampaignId));


      const totalTargeted = serverPreview?.totalContacts ?? this.audience().length;
      const skipped = serverPreview?.excludedCount ?? this.excluded().length;
      const optedOutCount = serverPreview?.optedOutCount ?? this.audience().filter((c) => smsOptedOut(c)).length;
      const invalidPhoneCount = serverPreview?.invalidPhoneCount ?? this.audience().filter((c) => !smsPhone(c)).length;
      const suppressedCount = this.audience().filter((c) => c['is_suppressed'] === true || c['is_suppressed'] === 'true',).length;
      const creditsConsumed = this.creditsRequired();
      this.sendResult.set({
        targeted: totalTargeted,
        sentToProvider: succeededCount,
        skipped,
        optedOut: optedOutCount,
        invalidPhone: invalidPhoneCount,
        suppressed: suppressedCount,
        smsSegments: creditsConsumed,
        creditsConsumed,
      });
      this.showSendSummaryDialog.set(true);

      // Only the authoritative credit balance may change available credits.
      this.notice.set(scheduled ? 'SMS outreach scheduled.' : 'SMS request accepted. Check Sent for delivery status.');
      this.body = '';
      this.changeTrackingCampaign('');
      this.selectedGroupIds = [];
      this.recipientType = 'managed';
      this.audience.set([]);
      this.groupSummaries.set([]);
      this.combinedSummary.set(null);
      this.bulkPreview.set(null);
      this.bulkPreviewError.set('');
      this.schedule = false;
      this.scheduledAt = null;
      this.switchTab(scheduled ? 'scheduled' : 'sent');
      await this.loadMessages();
    } catch (error) {
      this.showError(error);
      if (!scheduled && !isApiRejection(error))
        this.error.update((message) => message + ' Delivery may be unconfirmed. Check Sent before retrying to avoid duplicates.');
    } finally {
      this.busy.set(false);
    }
  }

  async cancel(message: SmsRecord): Promise<void> {
    if (this.busy() || !message['id']) return;
    this.busy.set(true);
    try {
      if (!(await confirmAction('Cancel scheduled SMS? This removes the message from the delivery queue.', { cssClass: 'platform-dialog-accent-header' },))) return;
      this.assertContext();
      await firstValueFrom(this.outreach.cancelTextMessage(this.organizationId, String(message['id'])),);
      this.notice.set('Scheduled SMS cancelled.');
      await this.loadMessages();
    } catch (error) {
      this.showError(error);
    } finally {
      this.busy.set(false);
    }
  }

  openReschedule(message: SmsRecord): void {
    this.rescheduleTarget.set(message);
    const messageId = String(message['id']);
    const campaign = message['TextMessageCampaignID'] || message['text_message_campaign_id'];
    this.rescheduleBody = String(message['body']).replace(/https:\/\/[^\s<>"']+/g, link => {
      // A replacement receives a new message ID; never retain the old redirect.
      if (!campaign) return link;
      return smsTrackingLinkMessageId(link) === messageId.toLowerCase() ? '{{donation_link}}' : link;
    });
    this.rescheduleAt = smsPickerTime(message['scheduledDate'] as Date | null, this.timeZone());
    this.rescheduleCancelled = false;
  }

  async reschedule(): Promise<void> {
    const target = this.rescheduleTarget();
    if (!target || this.busy()) return;
    if (!this.rescheduleBody.trim()) {
      this.error.set('Enter a message.');
      return;
    }
    let date: string;
    try {
      date = smsScheduledUtc(this.rescheduleAt, this.timeZone());
    } catch (error) {
      this.showError(error);
      return;
    }
    this.busy.set(true);
    try {
      if (!(await confirmAction('Replace this scheduled SMS with the edited message and delivery time?', { cssClass: 'platform-dialog-accent-header' },))) return;
      this.assertContext();
      if (new Date(date).getTime() <= Date.now())
        throw new Error('Delivery time has passed. Choose a future time.');
      const campaignId = String(target['TextMessageCampaignID'] || target['text_message_campaign_id'] || '');
      const tracking = campaignId ? {
        text_message_campaign_id: campaignId,
        resource_id: String(target['ResourceID'] || target['resource_id'] || ''),
        resource_type: String(target['ResourceType'] || target['resource_type'] || ''),
        destination_url: String(target['DestinationUrl'] || target['destination_url'] || ''),
      } : {};
      if (campaignId) {
        const preview = objectFromApi<SmsRecord>(await firstValueFrom(this.outreach.previewTextMessage(
          this.organizationId, {body: this.rescheduleBody.trim(), ...tracking})));
        if (preview['preview_only'] !== true || (preview['tracking'] as SmsRecord)?.['status'] !== 'tracked') {
          throw new Error('Unable to verify replacement tracking. The original message has not been cancelled.');
        }
        this.assertContext();
      }
      if (!this.rescheduleCancelled) {
        await firstValueFrom(this.outreach.cancelTextMessage(this.organizationId, String(target['id'])),);
        this.rescheduleCancelled = true;
      }

      await firstValueFrom(this.outreach.scheduleTextMessage(this.organizationId, {
        ...smsPayload(
          this.rescheduleBody.trim(),
          { contact_id: target['contact_id'], phone: target['to_phone_number'] },
          this.organizationName,
        ),
        scheduled_at_utc: date,
        ScheduledAtUtc: date,
        ...tracking,
      }),
      );
      this.rescheduleTarget.set(null);
      this.notice.set('SMS rescheduled.');
      await this.loadMessages();
    } catch (error) {
      this.showError(error);
      if (this.rescheduleCancelled)
        this.error.set('The original SMS was cancelled, but replacement delivery is unconfirmed. Your edits are kept. Check Scheduled before retrying.',);
    } finally {
      this.busy.set(false);
    }
  }

  async showDetails(message: SmsRecord): Promise<void> {
    const requestVersion = ++this.detailRequestVersion;
    const selected = normalizeSmsMessage(message);
    const messageId = String(selected['id'] ?? '').trim();
    this.detail.set(selected);
    this.detailError.set('');
    this.detailLoading.set(!!messageId);
    if (!messageId) return;

    try {
      this.assertContext();
      const response = await firstValueFrom(this.outreach.getTextMessage(this.organizationId, messageId));
      const result = objectFromApi<SmsRecord>(
        response,
        'send_text_message',
        'text_message',
        'message',
        'data',
      );
      if (requestVersion === this.detailRequestVersion && this.detail()?.['id'] === messageId) {
        this.detail.set(normalizeSmsMessage({ ...selected, ...result }));
      }
    } catch (error) {
      if (requestVersion === this.detailRequestVersion && this.detail()?.['id'] === messageId) {
        this.detailError.set(
          errorMessage(error, 'Unable to load SMS delivery details.'),
        );
      }
    } finally {
      if (requestVersion === this.detailRequestVersion) this.detailLoading.set(false);
    }
  }

  closeDetails(): void {
    ++this.detailRequestVersion;
    this.detailLoading.set(false);
    this.detailError.set('');
    this.detail.set(null);
  }

  async showHistory(contact: SmsRecord): Promise<void> {
    this.historyContact.set(contact);
    this.history.set([]);
    this.historyLoading.set(true);
    try {
      this.assertContext();
      const result = await firstValueFrom(this.outreach.getContactTextMessages(this.organizationId, smsContactId(contact)),);
      if (this.historyContact() === contact)
        this.history.set(arrayFromApi<SmsRecord>(result, 'text_messages', 'messages', 'data', 'items').map(normalizeSmsMessage,),);
    } catch (error) {
      this.showError(error);
    } finally {
      this.historyLoading.set(false);
    }
  }

  async consent(contact: SmsRecord, optIn: boolean): Promise<void> {
    if (this.busy() || !smsContactId(contact) || !smsPhone(contact)) return;
    this.busy.set(true);
    try {
      if (!(await confirmAction(optIn ? `Confirm that ${smsContactName(contact)} has explicitly agreed to receive SMS. Record this consent?` : `Record SMS opt-out for ${smsContactName(contact)}?`, { cssClass: 'platform-dialog-accent-header' })))
        return;
      this.assertContext();
      const request = {
        contact_id: smsContactId(contact),
        phone_number: smsPhone(contact),
        source: 'crm-sms-campaign',
      };
      await firstValueFrom(this.outreach.updateTextConsent(this.organizationId, optIn, request));
      const update = {
        text_optin: optIn,
        sms_optin: optIn,
        sms_opted_out: !optIn,
        is_suppressed: !optIn,
      };
      this.audience.set(
        this.audience().map((item) =>
          smsContactId(item) === smsContactId(contact) ? { ...item, ...update } : item,
        ),
      );
      this.notice.set(optIn ? 'SMS consent recorded.' : 'SMS opt-out recorded.');
    } catch (error) {
      this.showError(error);
    } finally {
      this.busy.set(false);
    }
  }

  saveDraftTemplate(): void {
    if (!this.templateName.trim() || !this.body.trim()) {
      this.error.set('Enter a template name and message.');
      return;
    }

    try {
      this.assertContext();
      const templates = readSmsTemplates(localStorage, this.organizationId);
      templates.unshift({ name: this.templateName.trim(), body: this.body.trim() });
      writeSmsTemplates(localStorage, this.organizationId, templates);
      this.templates = templates;
      this.templateName = '';
      this.saveTemplateDialog.set(false);
      this.notice.set('Template saved.');
    } catch (error) {
      this.showError(error);
    }
  }
}
