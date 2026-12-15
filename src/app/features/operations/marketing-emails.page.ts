import { confirmAction } from '../../shared/ui/confirm-action';
import { MarketingEmailEditorComponent } from './marketing-email-editor.component';
import { starterEmailDocument, prepareEmailDocument, ensureEmailBranding, synchronizeEmailArticles } from './marketing-email-document';
import { marketingEmailStarters } from './marketing-email-starters';
import { MarketingLinkPreviewComponent, starterHeadline, starterIntroduction, starterButton } from './marketing-link-preview.component';
import { EmailPreviewPipe } from '../../shared/ui/email-preview.pipe';
import { Component, HostListener, ViewChild, DestroyRef, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MarketingContentUploadComponent } from '../resources/marketing-content-upload.component';
import { ResourcePublishingService, EditableResource } from '../../core/resource-center/resource-publishing.service';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { FormsModule } from '@angular/forms';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import {
  DropDownListModule,
  MultiSelectModule,
  CheckBoxSelectionService,
} from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DateTimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { GridModule, PageService } from '@syncfusion/ej2-angular-grids';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { formatEventTime } from '../event/event-time-zone';
import {
  MarketingEmailsService,
  MarketingOptions,
  MarketingPreview,
  MarketingSelection,
  MarketingStatus,
  MarketingEmail,
  MarketingOption,
} from './marketing-emails.service';

@Component({
  selector: 'app-marketing-emails',
  imports: [
    MarketingEmailEditorComponent,
    MarketingLinkPreviewComponent,
    RouterLink,
    EmailPreviewPipe,
    MarketingContentUploadComponent,
    DialogModule,
    FormsModule,
    ButtonModule,
    CheckBoxModule,
    DropDownListModule,
    MultiSelectModule,
    TextBoxModule,
    DateTimePickerModule,
    GridModule,
  ],
  providers: [PageService, CheckBoxSelectionService],
  templateUrl: './marketing-emails.page.html',
  styleUrl: './marketing-emails.page.css',
})
export class MarketingEmailsPage {
  private readonly route = inject(ActivatedRoute, { optional: true });
  private readonly destroyRef = inject(DestroyRef);
  @ViewChild(MarketingEmailEditorComponent) private emailEditor?: MarketingEmailEditorComponent;
  @HostListener('window:beforeunload', ['$event'])
  protectUnsavedEmail(event: BeforeUnloadEvent): void {
    if (this.dirty && !this.submitted()) { event.preventDefault(); event.returnValue = ''; }
  }
  async canLeave(): Promise<boolean> {
    if (this.busy()) return false;
    if (this.emailEditor && !this.emailEditor.disabled) this.emailEditor.flush();
    return !this.dirty || this.submitted() || await confirmAction('Leave this email? Changes since your last save will be lost.');
  }
  readonly editorValid = signal(true);
  readonly editorSeed = signal('');
  get editorHtml(): string {
    const html = this.selection.edited_html || this.editorSeed() || (this.isWebsiteLink ? starterEmailDocument(this.selection) : '');
    return html ? ensureEmailBranding(html) : '';
  }
  get supportsEditor(): boolean { return !!this.options().editor_html_supported && (this.options().editor_version || 0) >= 2; }
  readonly senderSetupOpened = signal(false);
  get senderNeedsVerification(): boolean {
    return this.options().senders.find(item => item.id === this.selection.sender_id)?.name.toLowerCase().includes('verification required') || false;
  }
  get editorDestination(): string {
    return this.selectedContent[0]?.landing_url || (this.selectedIds[0] ? window.location.origin + '/resources/view?resourceId=' + encodeURIComponent(this.selectedIds[0]) : '');
  }
  editHtml(html: string): void {
    if (!this.supportsEditor) return;
    this.selection.edited_html = html;
    this.editorContentKey = this.contentKey();
    this.starterEdited.add('headline');
    this.starterEdited.add('introduction');
    this.invalidate();
  }
  readonly designHtml = signal('');
  readonly designLoading = signal(false);
  readonly designError = signal('');
  private designTimer?: ReturnType<typeof setTimeout>;
  private designRequest = 0;
  private editorContentKey = '';
  private contentKey(): string { return JSON.stringify([this.selection.template_id, this.selection.use_uploaded_design, this.selectedIds, this.selection.token_values]); }

  readonly signatureOptions = computed<MarketingOption[]>(() => {
    return [{ id: '', name: 'No signature' }, ...(this.options().signatures || [])];
  });
  selectSender(id: string | null): void {
    this.selection.sender_id = id || '';

    this.invalidate();
  }
  selectSignature(id: string | null): void {
    this.selection.signature_id = id || '';
    this.invalidate();
  }
  get selectedSignatureHtml(): string {
    return (
      this.options().signatures?.find((item) => item.id === this.selection.signature_id)?.html || ''
    );
  }
  async refreshSenders(): Promise<void> {
    await this.run(async () => {
      this.options.set(await this.service.options());
      this.invalidate();
      this.selectSender(this.selection.sender_id);
      this.message.set('Senders and their CRM signatures refreshed. Addresses marked verification required must be verified before sending.');
    });
  }
  refreshDesignPreview(): void {
    clearTimeout(this.designTimer);
    const request = ++this.designRequest;
    this.designHtml.set('');
    this.designError.set('');
    this.designLoading.set(false);
    const key = this.contentKey();
    if (!this.isWebsiteLink && !this.selectedIds.length && this.selection.edited_html?.includes('data-marketing-content')) {
      this.selection.edited_html = synchronizeEmailArticles(this.selection.edited_html, '');
      this.editorContentKey = key;
    }
    if (this.isWebsiteLink || (!this.selectedIds.length && !this.selection.template_id) || (this.selection.edited_html && key === this.editorContentKey)) return;
    if (!this.selection.sender_id) {
      this.designError.set('Choose a sending address to preview this design.');
      return;
    }
    this.designLoading.set(true);
    const selection = {
      ...this.selection,
      resource_ids: [...(this.selection.resource_ids || [])],
      subject: this.selection.subject.trim() || this.selectedContent[0]?.name || 'Email preview',
      edited_html: undefined,
    };
    this.designTimer = setTimeout(async () => {
      try {
        const result = await this.service.render(selection);
        if (request === this.designRequest) {
          this.designHtml.set(result.html);
          const fresh = prepareEmailDocument(result.editor_html || result.html);
          if (this.selection.edited_html && !this.selection.use_uploaded_design && !this.selection.template_id) {
            this.selection.edited_html = synchronizeEmailArticles(this.selection.edited_html, fresh);
          }
          this.editorSeed.set(fresh);
          this.editorContentKey = key;
        }
      } catch (error: any) {
        if (request === this.designRequest)
          this.designError.set(
            error?.error?.Message || 'We could not load your design. Please retry.',
          );
      } finally {
        if (request === this.designRequest) this.designLoading.set(false);
      }
    }, 300);
  }
  private readonly publishing = inject(ResourcePublishingService);
  get isWebsiteLink(): boolean { return this.selection.email_style === 'website_link'; }
  readonly emailStyles = [
    { id: 'website_link', name: 'Short email with a button' },
    { id: '', name: 'Full email design or newsletter' },
  ];
  selectEmailStyle(style: string): void {
    if ((style || '') === (this.selection.email_style || '')) return;
    this.selection.email_style = style || '';
    this.selection.template_id = '';
    this.selection.resource_id = '';
    this.selection.resource_ids = [];
    this.selection.use_uploaded_design = false;
    this.showTemplates = false;
    this.suggestStarter();
    this.invalidate();
  }
  readonly destination = signal<EditableResource | null>(null);
  readonly destinationLoading = signal(false);
  readonly destinationError = signal('');
  private destinationRequest = 0;
  private destinationId = '';
  private starterEdited = new Set<string>();

  editStarter(field: 'subject' | 'headline' | 'introduction' | 'button_text', value: string): void {
    this.selection[field] = value;
    this.starterEdited.add(field);
    this.invalidate();
  }
  readonly emailTypes = marketingEmailStarters;
  selectEmailType(type: string): void {
    if (!this.emailTypes.some(item => item.id === type)) return;
    this.selection.email_type = type;
    // Changing the message category must not replace a saved design or edited body.
    this.suggestStarter();
    this.invalidate();
  }
  private suggestStarter(): void {
    if (!this.isWebsiteLink) return;
    const starter = this.emailTypes.find(item => item.id === this.selection.email_type) || this.emailTypes[0];
    this.selection.email_type = starter.id;
    if (!this.starterEdited.has('subject')) this.selection.subject = starter.headline;
    if (!this.starterEdited.has('headline')) this.selection.headline = starter.headline;
    if (!this.starterEdited.has('introduction')) this.selection.introduction = starter.introduction;
    if (!this.starterEdited.has('button_text')) this.selection.button_text = starter.button_text;
  }
  async loadDestination(force = false): Promise<void> {
    const id = this.isWebsiteLink ? this.selectedIds[0] || '' : '';
    if (!force && id === this.destinationId) return;
    this.destinationId = id;
    const request = ++this.destinationRequest;
    this.destination.set(null);
    this.destinationError.set('');
    this.destinationLoading.set(!!id);
    if (!id) return;
    try {
      // Resolve the actual managed resource, not the lightweight options record.
      const content = await this.publishing.get(id);
      if (request === this.destinationRequest) this.destination.set(content);
    } catch {
      if (request === this.destinationRequest) this.destinationError.set('We could not load this content. Retry before sending.');
    } finally {
      if (request === this.destinationRequest) this.destinationLoading.set(false);
    }
  }
  readonly showUpload = signal(false);
  readonly showContentPicker = signal(false);
  pendingContentIds: string[] = [];
  pickerError = '';

  openContentPicker(): void {
    this.pendingContentIds = [...this.selectedIds];
    this.search = '';
    this.pickerError = '';
    this.showContentPicker.set(true);
  }

  togglePendingContent(item: MarketingOption): void {
    this.pickerError = '';
    if (this.pendingContentIds.includes(item.id)) {
      this.pendingContentIds = this.pendingContentIds.filter((id) => id !== item.id);
    } else if (this.isWebsiteLink || item.has_html) {
      this.pendingContentIds = [item.id];
    } else {
      const ids = this.pendingContentIds.filter(
        (id) => !this.options().resources.find((resource) => resource.id === id)?.has_html,
      );
      if (ids.length >= 12) {
        this.pickerError = 'You can add up to 12 items to one email.';
        return;
      }
      this.pendingContentIds = [...ids, item.id];
    }
  }

  applyContentPicker(): void {
    if (this.busy()) return;
    if (JSON.stringify(this.pendingContentIds) !== JSON.stringify(this.selectedIds)) {
      this.selection.resource_ids = [...this.pendingContentIds];
      this.selection.resource_id = '';
      this.selection.template_id = '';
      const first = this.options().resources.find((item) => item.id === this.pendingContentIds[0]);
      this.selection.use_uploaded_design = !this.isWebsiteLink && this.pendingContentIds.length === 1 && !!first?.has_html;
      if (this.selection.use_uploaded_design) { this.selection.edited_html = ''; this.editorSeed.set(''); }
      if (this.selection.use_uploaded_design && !this.selection.subject.trim()) {
        this.selection.subject = first!.name;
      }
      this.suggestStarter();
      this.invalidate();
    }
    this.showContentPicker.set(false);
  }

  async uploadedContent(content: EditableResource): Promise<void> {
    this.showUpload.set(false);
    const item: MarketingOption = {
      id: content.content_id,
      name: content.title,
      summary: content.summary,
      body: content.body,
      type: content.type,
      visibility: content.visibility,
      status: content.status,
      html_url: content.html_url,
      has_html: !!content.html_document_id,
    };
    this.options.update((options) => ({
      ...options,
      resources: [...options.resources.filter((resource) => resource.id !== item.id), item],
    }));
    this.selection.resource_ids = [item.id];
    this.selection.resource_id = '';
    this.selection.template_id = '';
    this.selection.use_uploaded_design = !this.isWebsiteLink;
    if (!this.isWebsiteLink) { this.selection.edited_html = ''; this.editorSeed.set(''); }
    if (!this.selection.subject.trim()) this.selection.subject = content.title;
    if (!this.selection.name?.trim()) this.selection.name = content.title;
    this.suggestStarter();
    this.invalidate();
    this.message.set(this.isWebsiteLink ? 'Content saved. The button destination is updated; we make the page available when you send.' : 'Your design is saved and added to this email.');
  }
  private readonly service = inject(MarketingEmailsService);
  private readonly access = inject(OperationsAccessService);
  readonly allowed = this.access.allowed;
  readonly options = signal<MarketingOptions>({
    resources: [],
    templates: [],
    senders: [],
    groups: [],
  });
  readonly emails = signal<MarketingEmail[]>([]);
  readonly view = signal<'list' | 'compose' | 'audience' | 'review' | 'detail'>('list');
  readonly listFilter = signal('all');
  readonly preview = signal<MarketingPreview | null>(null);
  readonly status = signal<MarketingStatus | null>(null);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly message = signal('');
  readonly tested = signal(false);
  readonly submitted = signal(false);
  readonly fields = { text: 'name', value: 'id' };
  readonly audiences = [
    { id: 'organizations', name: 'Organizations' },
    { id: 'individuals', name: 'Individuals' },
    { id: 'groups', name: 'Choose contact groups' },
  ];
  readonly filters = [
    { id: 'all', name: 'All emails' },
    { id: 'draft', name: 'Drafts' },
    { id: 'queued', name: 'Scheduled & sending' },
    { id: 'complete', name: 'Sent' },
    { id: 'needs_review', name: 'Needs attention' },
  ];
  selection = this.emptySelection();
  search = '';
  draftId = '';
  revision = '';
  nextCursor: string | null = null;
  testGroup = '';
  readonly groupTestRecipients = signal<MarketingPreview['recipients']>([]);
  get testRecipients(): MarketingPreview['recipients'] {
    return this.testGroup ? this.groupTestRecipients() : this.preview()?.recipients || [];
  }
  async selectTestGroup(id: string): Promise<void> {
    this.testGroup = id || '';
    this.testContact = '';
    this.groupTestRecipients.set([]);
    const preview = this.preview();
    if (!id || !preview) return;
    await this.run(async () => {
      const result = await this.service.testRecipients(preview.preview_id, id);
      if (this.testGroup === id && this.preview()?.preview_id === preview.preview_id) this.groupTestRecipients.set(result.recipients);
    });
  }
  testContact = '';
  scheduledAt: Date | null = null;
  confirmed = false;
  dirty = false;
  showTemplates = false;
  showRecipients = false;
  detailHtml = '';
  detailId = '';
  campaignHistory: MarketingEmail[] = [];
  detailIsDraft = false;
  detailSchedule = '';
  readonly entries = (value: Record<string, number>) => Object.entries(value);

  constructor() {
    this.destroyRef.onDestroy(() => {
      clearTimeout(this.designTimer);
      this.designRequest++;
      this.destinationRequest++;
    });
    if (this.allowed())
      void this.run(async () => {
        this.options.set(await this.service.options());
        await this.loadEmails();
        const resourceId = this.route?.snapshot.queryParamMap.get('resource');
        const item = this.options().resources.find((resource) => resource.id === resourceId);
        if (item) {
          this.create();
          this.selection.email_style = 'website_link';
          this.selection.resource_ids = [item.id];
          this.selection.use_uploaded_design = false;
          this.suggestStarter();
          this.selection.name = item.name;
          this.dirty = true;
          this.refreshDesignPreview();
        }
      });
  }
  get timezone(): string {
    return this.options().timezone || '';
  }
  get selectedIds(): string[] {
    return this.selection.resource_ids?.length
      ? this.selection.resource_ids
      : this.selection.resource_id
        ? [this.selection.resource_id]
        : [];
  }
  get selectedContent(): MarketingOption[] {
    return this.selectedIds.map(
      (id) =>
        this.options().resources.find((item) => item.id === id) ?? {
          id,
          name: 'Content unavailable',
          summary: 'Remove this item or refresh the library.',
        },
    );
  }
  get filteredContent(): MarketingOption[] {
    const search = this.search.trim().toLowerCase();
    return this.options().resources.filter((item) =>
      `${item.name} ${item.summary || ''} ${item.type || ''}`.toLowerCase().includes(search),
    );
  }
  private campaignKey(email: MarketingEmail): string {
    return email.campaign_id || 'record:' + email.email_id;
  }
  get campaignRows(): MarketingEmail[] {
    const campaigns = new Map<string, MarketingEmail>();
    for (const email of this.emails()) {
      const key = this.campaignKey(email);
      const current = campaigns.get(key);
      if (!current || Date.parse(email.updated_at) > Date.parse(current.updated_at)) campaigns.set(key, email);
    }
    return [...campaigns.values()].filter(email => email.status !== 'deleted');
  }
  get filteredEmails(): MarketingEmail[] {
    return this.campaignRows.filter(
      (email) =>
        this.listFilter() === 'all' ||
        email.status === this.listFilter() ||
        (this.listFilter() === 'needs_review' &&
          ['testing', 'test_needs_review'].includes(email.status)) ||
        (this.listFilter() === 'draft' && ['preview', 'tested'].includes(email.status)),
    );
  }
  get canContinue(): boolean {
    return (
      this.editorValid() && !this.designLoading() &&
      (!this.isWebsiteLink || (this.selectedIds.length === 1 &&
        ['draft', 'published'].includes(this.selectedContent[0]?.status || '') &&
        !!this.selection.button_text?.trim() && this.selection.button_text.length <= 80)) &&
      !!this.selection.subject.trim() &&
      this.selection.subject.length <= 250 &&
      !!this.selection.sender_id &&
      (this.selectedIds.length > 0 || !!this.selection.template_id) &&
      this.selectedIds.every((id) => this.options().resources.some((item) => item.id === id))
    );
  }
  reason(value: string): string {
    const labels: Record<string, string> = {
      draft: 'Draft',
      preview: 'Draft preview',
      tested: 'Test sent',
      testing: 'Test in progress',
      queued: 'Scheduled / sending',
      complete: 'Sent',
      needs_review: 'Needs attention',
      test_needs_review: 'Test needs attention',
      accepted: 'Accepted for delivery',
      pending: 'Waiting to send',
      excluded: 'Not eligible',
      sending: 'Sending',
      duplicate_account_or_email: 'Duplicate contacts',
      not_opted_in: 'Not subscribed',
      no_account: 'No linked account',
      invalid_email: 'Email address needs updating',
      organization_not_onboarded: 'Organization setup is not complete',
      missing_account_link: 'Contact is not linked to an account',
      delivery_suppressed: 'Email delivery is paused for this contact',
      missing_referral: 'Referral details are not available',
      outside_audience: 'Not in the selected audience',
      outside_platform_crm: 'Not a platform contact',
      unsupported_account_type: 'Account type is not eligible',
    };
    return labels[value] || value.replaceAll('_', ' ');
  }
  displayDate(value: string): string {
    return formatEventTime(value, this.timezone || 'UTC');
  }
  private emptySelection(): MarketingSelection {
    return {
      email_style: '',
      button_text: 'Read more',
      signature_id: '',
      name: '',
      preview_text: '',
      introduction: '',
      resource_ids: [],
      resource_id: '',
      template_id: '',
      sender_id: '',
      subject: '',
      audience: 'organizations',
      group_ids: [],
    };
  }
  create(): void {
    this.editorSeed.set('');
    this.editorValid.set(true);
    this.selection = this.emptySelection();
    this.selection.campaign_id = crypto.randomUUID();
    this.selection.email_style = 'website_link';
    this.starterEdited.clear();
    this.suggestStarter();
    this.selection.sender_id =
      this.options().senders.find(
        (sender) => sender.name.toLowerCase() === 'no-reply@gogiveanywhere.com',
      )?.id ??
      this.options().senders[0]?.id ??
      '';
    this.selection.signature_id = '';
    this.draftId = '';
    this.revision = '';
    this.search = '';
    this.showTemplates = false;
    this.scheduledAt = null;
    this.invalidate();
    this.dirty = false;
    this.view.set('compose');
  }
  invalidate(): void {
    // Give preview components a new input reference after editing a field.
    this.selection = { ...this.selection, resource_ids: [...(this.selection.resource_ids || [])] };
    void this.loadDestination();
    this.refreshDesignPreview();
    this.recipientRefreshError.set('');
    this.preview.set(null);
    this.status.set(null);
    this.tested.set(false);
    this.submitted.set(false);
    this.confirmed = false;
    this.message.set('');
    this.testContact = '';
    this.testGroup = '';
    this.groupTestRecipients.set([]);
    this.dirty = true;
  }
  toggleContent(item: MarketingOption): void {
    if (this.busy()) return;
    const ids = this.selection.use_uploaded_design && !item.has_html ? [] : this.selectedIds;
    this.selection.use_uploaded_design = !!item.has_html && !ids.includes(item.id);
    if (this.selection.use_uploaded_design) {
      this.selection.resource_ids = [item.id];
      this.selection.resource_id = '';
      this.selection.template_id = '';
      if (!this.selection.subject.trim()) this.selection.subject = item.name;
      this.invalidate();
      return;
    }
    if (!ids.includes(item.id) && ids.length >= 12) {
      this.error.set('You can add up to 12 items to one email.');
      return;
    }
    this.selection.resource_ids = ids.includes(item.id)
      ? ids.filter((id) => id !== item.id)
      : [...ids, item.id];
    this.selection.resource_id = '';
    this.selection.template_id = '';
    this.error.set('');
    this.invalidate();
  }
  moveContent(index: number, direction: number): void {
    const ids = [...this.selectedIds];
    const target = index + direction;
    if (target < 0 || target >= ids.length || this.busy()) return;
    [ids[index], ids[target]] = [ids[target], ids[index]];
    this.selection.resource_ids = ids;
    this.invalidate();
  }
  selectTemplate(): void {
    this.selection.email_style = '';
    this.selection.edited_html = '';
    this.editorSeed.set('');
    this.selection.use_uploaded_design = false;
    const template = this.options().templates.find(
      (item) => item.id === this.selection.template_id,
    );
    if (template) {
      this.selection.resource_id = template.resource_id || '';
      this.selection.resource_ids = [];
      this.selection.subject = template.subject || this.selection.subject;
      this.selection.token_values = { ...(template.token_defaults || {}) };
    } else {
      this.selection.resource_ids = this.selectedIds;
      this.selection.resource_id = '';
    }
    this.invalidate();
  }
  get templateFields(): string[] {
    return this.options().templates.find(item => item.id === this.selection.template_id)?.token_fields || [];
  }
  setTemplateToken(token: string, value: string): void {
    this.selection.token_values = { ...this.selection.token_values, [token]: value };
    this.selection.edited_html = undefined;
    this.editorSeed.set('');
    this.invalidate();
  }
  continueToAudience(): void {
    if (this.emailEditor && !this.emailEditor.disabled && !this.emailEditor.flush()) return;
    if (this.canContinue && !this.busy()) this.view.set('audience');
  }
  async saveDraft(): Promise<void> {
    if (this.emailEditor && !this.emailEditor.disabled && !this.emailEditor.flush()) return;
    if (!this.editorValid() || this.designLoading()) return;
    if (this.selection.edited_html && !this.supportsEditor) {
      this.error.set('The email service must be updated before saving an edited email.');
      return;
    }
    await this.run(async () => {
      const result = await this.service.saveDraft(this.selection, this.draftId, this.revision);
      this.draftId = result.email_id;
      this.revision = result.revision;
      this.dirty = false;
      this.message.set('Draft saved. You can come back to it later.');
    });
  }
  async backToList(): Promise<void> {
    if (this.emailEditor && !this.emailEditor.disabled && !this.emailEditor.flush()) return;
    if (!this.editorValid()) return;
    await this.run(async () => {
      if (this.dirty && !this.submitted() && this.view() !== 'detail') {
        const result = await this.service.saveDraft(this.selection, this.draftId, this.revision);
        this.draftId = result.email_id;
        this.revision = result.revision;
        this.dirty = false;
      }
      await this.loadEmails();
      this.view.set('list');
      this.message.set('');
    });
  }
  async loadMore(): Promise<void> {
    await this.run(() => this.loadEmails(true));
  }
  private async loadEmails(append = false): Promise<void> {
    const rows = new Map((append ? this.emails() : []).map(item => [item.email_id, item]));
    let cursor = append ? this.nextCursor || '' : '';
    const seen = new Set<string>();
    do {
      if (seen.has(cursor)) throw new Error('Email history could not finish loading. Please retry.');
      seen.add(cursor);
      const page = await this.service.list(cursor);
      page.items.forEach(item => rows.set(item.email_id, item));
      cursor = page.next_cursor || '';
    } while (cursor);
    this.emails.set([...rows.values()].sort((a, b) => (Date.parse(b.updated_at) || 0) - (Date.parse(a.updated_at) || 0)));
    this.nextCursor = null;
  }
  canDeleteEmail(email: MarketingEmail): boolean {
    return ['draft', 'preview', 'tested'].includes(email.status);
  }
  async deleteEmail(email: MarketingEmail): Promise<void> {
    if (this.busy() || !this.canDeleteEmail(email)) return;
    if (!await confirmAction(`Delete draft "${email.name || email.subject || 'Untitled email'}"? It will be removed from the email list.`)) return;
    await this.run(async () => {
      await this.service.deleteDraft(email.email_id);
      this.emails.update(items => items.map(item => item.email_id === email.email_id ? { ...item, status: 'deleted' } : item));
      this.message.set('Draft deleted.');
    });
  }
  async open(email: MarketingEmail, editDraft = false): Promise<void> {
    await this.run(async () => {
      const detail = await this.service.detail(email.email_id);
      this.campaignHistory = this.emails().filter(item => this.campaignKey(item) === this.campaignKey(email));
      this.detailIsDraft = detail.status === 'draft';
      this.selection = { ...this.emptySelection(), ...detail.selection };
      if (detail.selection.signature_id === undefined) this.selection.signature_id = '';
      this.editorSeed.set('');
      this.editorContentKey = this.contentKey();
      this.editorValid.set(true);
      this.starterEdited = new Set(['subject', 'headline', 'introduction', 'button_text']);
      this.invalidate();
      this.dirty = false;
      if (detail.status === 'draft' && editDraft) {
        this.draftId = detail.email_id;
        this.revision = detail.revision;
        this.view.set('compose');
      } else {
        this.detailId = detail.email_id;
        this.detailHtml = detail.html;
        this.detailSchedule = detail.scheduled_at;
        this.status.set(detail.status === 'draft' ? null : await this.service.status(detail.email_id));
        this.view.set('detail');
      }
    });
  }
  copyEmail(): void {
    this.draftId = '';
    this.revision = '';
    this.scheduledAt = null;
    this.selection = {
      ...this.selection,
      campaign_id: crypto.randomUUID(),
      name: `${this.selection.name || this.selection.subject} (copy)`,
    };
    this.invalidate();
    this.view.set('compose');
  }
  async previewAudience(): Promise<void> {
    if (
      !this.canContinue ||
      (this.selection.audience === 'groups' && !this.selection.group_ids.length)
    )
      return;
    this.invalidate();
    await this.run(async () => {
      this.preview.set(await this.service.preview(this.selection));
      this.view.set('review');
    });
    if (this.preview() && this.selection.audience === 'groups' && this.selection.group_ids.length) {
      await this.selectTestGroup(this.selection.group_ids[0]);
    }
  }
  get selectedAudienceGroups(): string {
    return this.selection.group_ids.map(id => this.options().groups.find(group => group.id === id)?.name || id).join(', ');
  }
  readonly recipientRefreshError = signal('');
  get sendDisabledReasons(): string[] {
    const reasons: string[] = [];
    if (this.busy()) reasons.push('Please wait while the current request finishes.');
    if (this.recipientRefreshError()) reasons.push(this.recipientRefreshError());
    if (!this.preview()) reasons.push('Create a recipient preview first.');
    else if (!this.preview()!.eligible) {
      const exclusions = Object.entries(this.preview()!.excluded || {}).map(([key, count]) => `${this.reason(key)}: ${count}`).join('; ');
      reasons.push('No eligible campaign recipients.' + (exclusions ? ' ' + exclusions : ' The selected audience has no subscribed contacts.'));
    }
    if (!this.tested()) reasons.push('Send a successful test of this email first.');
    if (!this.confirmed) reasons.push('Check the confirmation box after reviewing the email and audience.');
    if (this.scheduledAt && !this.timezone) reasons.push('Set your organization’s time zone before scheduling.');
    if (this.submitted()) reasons.push('This email has already been submitted.');
    return reasons;
  }
  @HostListener('window:focus')
  async refreshCampaignRecipients(): Promise<void> {
    if (this.view() !== 'review' || this.submitted() || !this.preview() || this.busy()) return;
    await this.run(() => this.updateCampaignRecipients());
  }
  private async updateCampaignRecipients(): Promise<void> {
    const previous = this.preview();
    const wasTested = this.tested();
    if (!previous) return;
    try {
      const refreshed = await this.service.refreshRecipients(previous.preview_id);
      if (this.preview()?.preview_id !== previous.preview_id) return;
      this.preview.set(refreshed);
      this.tested.set(refreshed.tested);
      this.status.set(refreshed.tested ? { preview_id: refreshed.preview_id, status: 'tested' } : null);
      this.recipientRefreshError.set('');
      if (refreshed.audience_changed || !refreshed.tested) this.confirmed = false;
      if (refreshed.audience_changed) this.message.set(`Recipients refreshed: ${refreshed.eligible} eligible. Review the audience and confirm below.${refreshed.tested ? ' Your successful test is still valid.' : ''}`);
      else if (wasTested && !refreshed.tested) this.message.set('The email or sender changed. Send a new test before sending or scheduling.');
    } catch (error) {
      this.recipientRefreshError.set('Campaign recipients could not be refreshed. Retry the recipient refresh before sending.');
      throw error;
    }
  }
  async sendTest(): Promise<void> {
    const preview = this.preview();
    if (
      !preview ||
      !this.testContact ||
      this.tested() ||
      !this.testRecipients.some((contact) => contact.id === this.testContact)
    )
      return;
    await this.run(async () => {
      await this.publishDestination();
      this.status.set(await this.service.test(preview.preview_id, this.testContact, this.testGroup));
      this.tested.set(true);
      this.message.set('Test email accepted. Check your inbox, then confirm below.');
      await this.updateCampaignRecipients();
    });
  }
  private async publishDestination(): Promise<void> {
      if (this.isWebsiteLink) {
        const page = await this.publishing.get(this.selectedIds[0]);
        if (!['draft', 'published'].includes(page.status)) throw new Error('This content is unavailable. Choose another page.');
        if (page.status === 'draft') {
          await this.publishing.setPublished(page.content_id, true);
          this.destination.set({ ...page, status: 'published' });
          this.options.update(options => ({ ...options, resources: options.resources.map(item => item.id === page.content_id ? { ...item, status: 'published' } : item) }));
        }
      }
  }
  async submit(): Promise<void> {
    const preview = this.preview();
    if (!preview || this.sendDisabledReasons.length)
      return;
    if (this.scheduledAt && !this.timezone) {
      this.error.set(
        'Your organization needs a time zone before you can schedule an email. You can still send now.',
      );
      return;
    }
    await this.run(async () => {
      await this.updateCampaignRecipients();
      if (!this.tested() || !this.confirmed || !this.preview()?.eligible) return;
      await this.publishDestination();
      this.status.set(
        await this.service.submit(this.preview()!.preview_id, this.scheduledAt, this.timezone),
      );
      this.submitted.set(true);
      this.dirty = false;
      this.message.set(
        this.scheduledAt ? 'Your email is scheduled.' : 'Your email is queued for sending.',
      );
    });
  }
  async refresh(): Promise<void> {
    const id = this.view() === 'detail' ? this.detailId : this.preview()?.preview_id;
    if (id) await this.run(async () => this.status.set(await this.service.status(id)));
  }
  private async run(action: () => Promise<void>): Promise<void> {
    if (this.busy() || !this.allowed()) return;
    this.busy.set(true);
    this.error.set('');
    try {
      await action();
    } catch (error: any) {
      this.error.set(
        error?.error?.Message ||
          error?.error?.message ||
          error?.message ||
          'We could not complete that step. Please try again.',
      );
    } finally {
      this.busy.set(false);
    }
  }
}



