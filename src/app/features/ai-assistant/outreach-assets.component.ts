import { NgTemplateOutlet } from '@angular/common';
import { CrmOutreachService } from '../crm/crm-outreach.service';
import { CrmService, arrayFromApi } from '../crm/crm.service';
import { instagramImageUrlError } from '../crm/social-post.model';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { appEnvironment, emailBuilderEnabledForOrganization } from '../../core/config/app-environment';
import { EmailBuilderComponent } from '../../shared/email-builder/email-builder.component';
import { allEmailBlocks, EmailDocument, EmailResourceOption, validateEmail } from '../../shared/email-builder/email-document';
import { EmailResourceCatalogService } from '../../shared/email-builder/email-resource-catalog.service';
import { canConvertPlainEmail, plainEmailDocument, journeyEmailSavePayload, journeyActionDocument } from '../../shared/email-builder/email-journey-draft';
import { firstValueFrom } from 'rxjs';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { confirmAction } from '../../shared/ui/confirm-action';
import { EventService, EventRecord, objectFromApi } from '../event/event.service';
import {
  Component,
  ChangeDetectorRef,
  Injector,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  inject,
  DestroyRef,
} from '@angular/core';
import { EmailPreviewPipe } from '../../shared/ui/email-preview.pipe';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { CampaignService } from '../campaign/campaign.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
type Item = Record<string, any> & {
  actions?: any;
  action_type?: any;
  payload?: any;
  journey_instance_id?: any;
  resource_id?: any;
  original?: any;
  working?: any;
  locked?: any;
  asset_id?: any;
  editor_json?: any;
  editor_revision?: any;
  editor_pending?: any;
  editor_staged?: boolean;
  localPreview?: string;
  editor_converted_plain_text?: any;
  approved?: any;
  title?: any;
  subject?: any;
  platform?: any;
  connection_id?: any;
  page_id?: any;
  image_url?: any;
  content?: any;
  description?: any;
  body?: any;
  week_number?: any;
  day_number?: any;
  donor_groups?: any;
  key?: any;
};
@Component({
  selector: 'app-outreach-assets',
  imports: [
    NgTemplateOutlet,
    EmailBuilderComponent,
    EmailPreviewPipe,
    DropDownListModule,
    CurrencyPipe,
    FormsModule,
    ButtonModule,
    CheckBoxModule,
    DialogModule,
    NumericTextBoxModule,
    TextBoxModule,
  ],
  templateUrl: './outreach-assets.component.html',
  styleUrl: './outreach-assets.component.css',
})
export class OutreachAssetsComponent implements OnChanges {
  @Input() data: Item = {};
  @Input() campaign: Item = {};
  @Input() busy = false;
  @Input() scheduled = false;
  @Output() schedule = new EventEmitter<Item>();
  private readonly changeDetector = inject(ChangeDetectorRef, { optional: true });
  private readonly injector = inject(Injector);
  private readonly campaigns = inject(CampaignService);
  private readonly events = inject(EventService);
  private readonly sessions = inject(AuthSessionService);
  private readonly destroy = inject(DestroyRef);
  private readonly socialOutreach = inject(CrmOutreachService);
  socialConnections: { id: string; name: string }[] = [];
  socialPages: { id: string; name: string }[] = [];
  readonly socialFields = { text: 'name', value: 'id' };
  socialLoading = false;
  socialError = '';
  private socialRequest = 0;

  async loadSocialConnections(): Promise<void> {
    const editing = this.editing;
    const session = this.sessions.session();
    if (!editing || !session) { this.socialError = 'Sign in to select a connected account.'; return; }
    const organization = organizationIdFor(session);
    const request = ++this.socialRequest;
    this.socialConnections = []; this.socialPages = []; this.socialError = ''; this.socialLoading = true;
    try {
      const response = await firstValueFrom(this.socialOutreach.getSocialConnections(organization).pipe(takeUntilDestroyed(this.destroy)));
      if (request !== this.socialRequest || this.editing !== editing || organizationIdFor(this.sessions.session()) !== organization) return;
      this.socialConnections = arrayFromApi<Record<string, unknown>>(response, 'social_connections', 'connections')
        .filter(connection => String(connection['platform'] || connection['Platform']).toLowerCase() === editing.platform &&
          String(connection['status'] || connection['Status']).toLowerCase() === 'connected')
        .map(connection => ({ id: String(connection['social_connection_id'] || connection['SocialConnectionID'] || ''),
          name: String(connection['display_name'] || connection['DisplayName'] || connection['platform'] || '') }));
      if (!this.socialConnections.some(connection => connection.id === this.editValue.connection_id)) {
        this.editValue.connection_id = this.socialConnections.length === 1 ? this.socialConnections[0].id : '';
        this.editValue.page_id = '';
      }
      if (!this.socialConnections.length) this.socialError = 'Connect an account for this platform in the nonprofit’s Social Posting settings.';
      if (this.editValue.connection_id) await this.loadSocialPages(false);
    } catch {
      if (request === this.socialRequest && this.editing === editing && organizationIdFor(this.sessions.session()) === organization) this.socialError = 'Connected accounts could not be loaded. Close and reopen this editor to retry.';
    } finally {
      if (request === this.socialRequest) this.socialLoading = false;
      this.changeDetector?.markForCheck();
    }
  }

  async loadSocialPages(clear = true): Promise<void> {
    const editing = this.editing;
    const session = this.sessions.session();
    if (!editing || !session) return;
    if (clear) this.editValue.page_id = '';
    this.socialPages = [];
    const request = ++this.socialRequest;
    this.socialLoading = false;
    this.socialError = '';
    if (!['facebook', 'linkedin'].includes(editing.platform)) return;
    const connection = this.editValue.connection_id;
    if (!connection) return;
    const organization = organizationIdFor(session);
    this.socialLoading = true; this.socialError = '';
    try {
      const response = await firstValueFrom(this.socialOutreach.getSocialConnection(organization, connection).pipe(takeUntilDestroyed(this.destroy)));
      if (request !== this.socialRequest || this.editing !== editing || organizationIdFor(this.sessions.session()) !== organization) return;
      this.socialPages = arrayFromApi<Record<string, unknown>>(response, editing.platform === 'facebook' ? 'facebook_pages' : 'linkedin_pages')
        .map(page => ({ id: String(page['ID'] || page['id'] || ''), name: String(page['Name'] || page['name'] || '') }));
      if (!this.socialPages.some(page => page.id === this.editValue.page_id))
        this.editValue.page_id = this.socialPages.length === 1 ? this.socialPages[0].id : '';
      if (!this.socialPages.length) this.socialError = 'No manageable nonprofit Pages were found for this account.';
    } catch {
      if (request === this.socialRequest && this.editing === editing && organizationIdFor(this.sessions.session()) === organization) this.socialError = 'Pages could not be loaded. Check the account connection and try again.';
    } finally {
      if (request === this.socialRequest) this.socialLoading = false;
      this.changeDetector?.markForCheck();
    }
  }

  socialValidation(item: Item): string {
    if (!['facebook', 'instagram', 'threads', 'x', 'linkedin'].includes(item.platform))
      return 'TikTok requires its video composer and privacy consent. Deselect it to schedule the other posts.';
    if (!item.connection_id) return 'Edit each social post and select a connected nonprofit account.';
    if (['facebook', 'linkedin'].includes(item.platform) && !item.page_id) return 'Select the nonprofit Page for each Facebook or LinkedIn post.';
    if (item.platform === 'instagram') return instagramImageUrlError(item.image_url || '');
    return '';
  }

  original: Item = {};
  working: Item = {};
  loaded: Item | null = null;
  savedCampaign: Item = {};
  storageKey = '';
  storageError = '';
  locked = false;
  expanded = new Set<string>();
  editing: Item | null = null;
  editValue: Item = {};
  editError = '';
  editDocument: EmailDocument | null = null;
  editDocumentError = '';
  private convertedPlainText = false;
  editorResources: EmailResourceOption[] = [];
  editorResourcesLoading = false;
  editorResourcesError = '';
  private readonly resourceRequests = new Set<string>();
  private readonly resourceLoaded = new Set<string>();
  get mediaEnabled(): boolean {
    const session = this.sessions.session();
    return !!session && appEnvironment.emailMediaOrganizations?.includes(organizationIdFor(session)) === true;
  }
  get editorEnabled(): boolean {
    const session = this.sessions.session();
    return !!session && emailBuilderEnabledForOrganization(organizationIdFor(session));
  }
  async loadEditorResources(kind: string): Promise<void> {
    const session = this.sessions.session(); if (!session) return;
    const organization = organizationIdFor(session); const key = organization + ':' + kind;
    if (this.resourceRequests.has(key) || this.resourceLoaded.has(key)) return;
    this.resourceRequests.add(key); this.editorResourcesLoading = true; this.editorResourcesError = '';
    try {
      const options = await firstValueFrom(this.injector.get(EmailResourceCatalogService).load(organization, kind).pipe(takeUntilDestroyed(this.destroy)));
      const current = this.sessions.session();
      if (!current || organizationIdFor(current) !== organization) return;
      this.editorResources = [...this.editorResources.filter(row => row.kind !== kind), ...options];
      this.resourceLoaded.add(key);
    } catch { this.editorResourcesError = 'Resources could not be loaded. Select the block again to retry.'; }
    finally { this.resourceRequests.delete(key); this.editorResourcesLoading = this.resourceRequests.size > 0; }
  }
  actionOptions: readonly Record<string, unknown>[] = [];
  actionOptionsError = '';
  get canTrackActions(): boolean {
    const session = this.sessions.session();
    return !!session && session.subscriptionInfo?.['subscription'] !== 'free';
  }
  actionBlocks(document: EmailDocument) {
    return allEmailBlocks(document).filter(block => block.callToAction);
  }
  private loadActions(): void {
    const original = this.editDocument;
    const asset = this.editing;
    const session = this.sessions.session();
    this.actionOptions = [];
    this.actionOptionsError = '';
    if (!session || !this.canTrackActions) return;
    const organization = organizationIdFor(session);
    this.injector.get(CrmService).getEmailTemplateActions(organization)
      .pipe(takeUntilDestroyed(this.destroy)).subscribe({
        next: response => {
          const current = this.sessions.session();
          if (!current || organizationIdFor(current) !== organization || asset !== this.editing) return;
          this.actionOptions = arrayFromApi<Record<string, unknown>>(response, 'actions');
          // A late catalog response must never replace edits or reopen a canceled dialog.
          if (original && this.editDocument === original && this.canTrackActions) {
            const source = (this.working['actions'] || []).find((a: Item) => a.action_type === 'schedule_outreach_tasks')?.payload;
            const kind = source?.resource_type || this.campaign['source_type'] || this.campaign['resource_type'];
            const id = source?.resource_id || this.campaign['source_id'] || this.campaign['resource_id'] || this.campaign[kind + '_id'];
            const url = this.campaign['source_url'] || this.campaign['resource_url'] || this.campaign[kind + '_url'] || '';
            if (kind && id) this.editDocument = journeyActionDocument(original, kind, id, organization, url, this.actionOptions) || original;
          }
          this.changeDetector?.markForCheck();
        },
        error: () => {
          if (asset !== this.editing) return;
          this.actionOptionsError = 'Unable to load trackable actions. Reopen the email to retry.';
          this.changeDetector?.markForCheck();
        },
      });
  }
  private saveEditorDraft(): void {
    if (!this.editing || !this.editDocument || !this.editorEnabled) return;
    try {
      const payload = journeyEmailSavePayload(this.editing, this.editValue, this.editDocument, this.convertedPlainText);
      const timing = { week_number: payload['week_number'], day_number: payload['day_number'] };
      Object.assign(this.editing, timing, {
        editor_json: payload['editor_json'], subject: payload['subject'], editor_staged: true,
        editor_revision: payload['editor_revision'], editor_converted_plain_text: this.convertedPlainText,
        localPreview: allEmailBlocks(this.editDocument).map(block =>
          block.callToAction?.action_label || block.text || block.alt).filter(Boolean).join('\n'),
      });
      delete this.editing.editor_pending;
      Object.assign(this.task(this.editing), timing);
      this.persist();
      this.cancelEdit();
    } catch (error) { this.editError = error instanceof Error ? error.message : 'Unable to prepare the email draft.'; }
  }
  imageFailed = false;
  channels = [
    { key: 'emails', title: 'CRM Email Assets', icon: 'bi-envelope' },
    { key: 'sms_messages', title: 'SMS Text Message Assets', icon: 'bi-chat-dots' },
    { key: 'social_posts', title: 'Social Post Assets', icon: 'bi-share' },
  ];
  ngOnChanges(): void {
    if (this.scheduled && this.loaded === this.data) {
      this.locked = true;
      this.editing = null;
      this.persist();
      return;
    }
    if (this.loaded === this.data) return;
    this.loaded = this.data;
    this.editorResources = []; this.resourceLoaded.clear(); this.editorResourcesError = '';
    const result = this.data['result'] || this.data;
    this.original = this.clone(result);
    this.working = this.clone(result);
    // New reviews include every asset. Restore the saved review below so explicit
    // deselections survive reopening; never alter an already scheduled review.
    if (!this.scheduled) {
      for (const channel of this.channels) {
        for (const item of this.items(channel.key)) this.task(item).approved = true;
      }
    }
    this.locked = false;
    const action = (result.actions || []).find(
      (a: Item) => a.action_type === 'schedule_outreach_tasks',
    );
    const id = action?.payload?.journey_instance_id;
    this.storageKey = id
      ? `giveanywhere-outreach-review:${this.sessions.session()?.accountId}:${id}`
      : '';
    try {
      const saved = this.storageKey && localStorage.getItem(this.storageKey);
      if (saved) {
        const state = JSON.parse(saved);
        if (JSON.stringify(state.original) === JSON.stringify(this.original)) {
          this.working = state.working;
          this.locked = state.locked === true;
        }
      }
    } catch {
      this.storageError = 'This browser could not save a recovery copy. Keep this page open and copy your draft before leaving.';
    }
    if (this.scheduled) {
      this.locked = true;
      this.persist();
    }
    const campaignId =
      this.campaign['event_id'] || this.campaign['campaign_id'] || action?.payload?.resource_id;
    if (campaignId && this.resourceLabel === 'Event') {
      const session = this.sessions.session();
      if (session)
        this.events
          .getOrganizationEventDetails(organizationIdFor(session), campaignId)
          .pipe(takeUntilDestroyed(this.destroy))
          .subscribe({
            next: (info) =>
              (this.savedCampaign = objectFromApi<EventRecord>(info, 'event', 'ticket') || {}),
            error: () => {},
          });
      return;
    }
    if (campaignId)
      this.campaigns
        .getCampaignInfo(campaignId)
        .pipe(takeUntilDestroyed(this.destroy))
        .subscribe({
          next: (info) => (this.savedCampaign = info['campaign_info'] || info['data'] || info),
          error: () => {},
        });
  }
  clone(value: Item): Item {
    return JSON.parse(JSON.stringify(value));
  }
  items(key: string): Item[] {
    return this.working[key] || [];
  }
  task(item: Item): Item {
    return (
      (this.working['tasks'] || []).find((task: Item) => task.asset_id === item.asset_id) || item
    );
  }
  selected(item: Item): boolean {
    return this.task(item).approved === true;
  }
  selectedCount(key: string): number {
    return this.items(key).filter((item) => this.selected(item)).length;
  }
  get dirty(): boolean {
    return JSON.stringify(this.original) !== JSON.stringify(this.working);
  }
  get count(): number {
    return this.channels.reduce((sum, c) => sum + this.selectedCount(c.key), 0);
  }
  get resourceLabel(): string {
    return this.campaign['resource_type'] === 'event' ? 'Event' : 'Campaign';
  }
  get title(): string {
    return (
      this.savedCampaign['name'] ||
      this.campaign['name'] ||
      this.campaign['event_name'] ||
      this.savedCampaign['campaign'] ||
      this.campaign['campaign_name'] ||
      this.campaign['purpose'] ||
      this.campaign['fundraising_purpose'] ||
      'Campaign Outreach'
    );
  }
  get image(): string {
    return (
      (!this.imageFailed &&
        (this.savedCampaign['image_url'] ||
          this.campaign['image_url'] ||
          this.campaign['recommendation_drawing_url'])) ||
      '/assets/management-console/campaign.webp'
    );
  }
  get goal(): number {
    return Number(this.savedCampaign['goal_amount'] || this.campaign['goal_amount'] || 0);
  }
  get groups(): number {
    return new Set(
      [...this.items('emails'), ...this.items('sms_messages')]
        .filter((i) => this.selected(i))
        .flatMap((i) => i.donor_groups || []),
    ).size;
  }
  get duration(): number {
    return Number(this.data['parameters']?.duration_weeks || this.working['duration_weeks'] || 0);
  }
  label(item: Item): string {
    return this.task(item).title || item.subject || item.platform || 'Outreach asset';
  }
  preview(item: Item): string {
    return item.subject || item.body || item.content || this.task(item).description || '';
  }
  persist(): void {
    if (!this.storageKey) return;
    try {
      localStorage.setItem(
        this.storageKey,
        JSON.stringify({ original: this.original, working: this.working, locked: this.locked }),
      );
    } catch {
      this.storageError = 'Changes are kept for this visit but could not be saved locally.';
    }
  }
  toggle(item: Item, checked: boolean): void {
    if (this.locked) return;
    item.approved = checked;
    this.task(item).approved = checked;
    this.persist();
  }
  toggleAll(key: string, event: Event | { checked?: boolean }): void {
    this.items(key).forEach((i) =>
      this.toggle(
        i,
        'checked' in event
          ? event.checked === true
          : ((event as Event).target as HTMLInputElement).checked,
      ),
    );
  }
  toggleItem(item: Item, event: Event | { checked?: boolean }): void {
    this.toggle(
      item,
      'checked' in event
        ? event.checked === true
        : ((event as Event).target as HTMLInputElement).checked,
    );
  }
  async remove(key: string, item: Item): Promise<void> {
    if (
      this.locked ||
      !(await confirmAction(`Remove "${this.label(item)}" from this outreach plan?`))
    )
      return;
    this.working[key] = this.items(key).filter((i) => i !== item);
    this.working['tasks'] = (this.working['tasks'] || []).filter(
      (t: Item) => t.asset_id !== item.asset_id,
    );
    this.persist();
  }
  undo(): void {
    if (this.locked) return;
    this.working = this.clone(this.original);
    this.editing = null;
    this.expanded.clear();
    this.persist();
  }
  expand(item: Item): void {
    this.expanded.has(item.asset_id)
      ? this.expanded.delete(item.asset_id)
      : this.expanded.add(item.asset_id);
  }
  edit(item: Item, key: string): void {
    if (this.locked) return;
    ++this.socialRequest;
    this.socialLoading = false;
    this.socialError = '';
    this.editing = item;
    this.editError = '';
    this.editDocument = null; this.editDocumentError = '';
    this.convertedPlainText = item.editor_converted_plain_text === true;
    if (key === 'emails' && item.editor_json) {
      try {
        const document = JSON.parse(String(item.editor_json)) as EmailDocument;
        const error = validateEmail(document); if (error) throw new Error(error);
        this.editDocument = document;
      } catch { this.editDocumentError = 'This structured draft cannot be opened by this editor version. Original content is preserved.'; }
    }
    this.editValue = {
      key,
      platform: item.platform,
      connection_id: item.connection_id || '',
      page_id: item.page_id || '',
      image_url: item.image_url || '',
      subject: item.subject || '',
      content: item.body || item.content || '',
      week_number: item.week_number || this.task(item).week_number || 1,
      day_number: this.task(item).day_number || item.day_number || 1,
    };
    if (key === 'emails' && !item.editor_json && this.editorEnabled && canConvertPlainEmail(this.editValue.content)) {
      this.editDocument = plainEmailDocument(this.editValue.content);
      this.convertedPlainText = true;
    }
    if (this.editDocument && this.editorEnabled) this.loadActions();
    if (key === 'social_posts') void this.loadSocialConnections();
  }
  cancelEdit(): void {
    // Editor state is a detached draft. Closing must not persist or emit it.
    this.editing = null;
    this.editDocument = null;
    this.editValue = {};
    this.editError = '';
    this.editDocumentError = '';
    this.convertedPlainText = false;
    ++this.socialRequest;
  }
  isHtmlEmail(item: Item): boolean {
    return !!item.editor_json || /<[A-Za-z!/][^>]*>/.test(String(item.body || ''));
  }
  saveEdit(): void {
    if (!this.editing || this.locked || this.busy) return;
    if (this.editDocumentError) { this.editError = this.editDocumentError; return; }
    if (this.editDocument) { this.saveEditorDraft(); return; }
    const v = this.editValue;
    if (v.key === 'social_posts') {
      const error = this.socialValidation(v);
      if (this.socialLoading || this.socialError || error) { this.editError = this.socialError || error || 'Wait for account details to load.'; return; }
      if (!this.socialConnections.some(connection => connection.id === v.connection_id)) { this.editError = 'Select a connected nonprofit account.'; return; }
      if (['facebook', 'linkedin'].includes(v.platform) && !this.socialPages.some(page => page.id === v.page_id)) { this.editError = 'Select a manageable nonprofit Page.'; return; }
    }
    if (
      !v.content.trim() ||
      (v.key === 'emails' && !v.subject.trim()) ||
      !Number.isInteger(v.week_number) ||
      v.week_number < 1 ||
      !Number.isInteger(v.day_number) ||
      v.day_number < 1 ||
      v.day_number > 7
    ) {
      this.editError = 'Enter content, a subject for email, a positive week, and day 1–7.';
      return;
    }
    const item = this.editing!;
    item.week_number = v.week_number;
    item.day_number = v.day_number;
    this.task(item).week_number = v.week_number;
    this.task(item).day_number = v.day_number;
    if (v.key === 'emails') {
      item.subject = v.subject;
      item.body = v.content;
    } else if (v.key === 'sms_messages') item.body = v.content;
    else { item.content = v.content; item.connection_id = v.connection_id; item.page_id = v.page_id; item.image_url = v.image_url; }
    this.editing = null;
    this.persist();
  }
  get incompletePost(): Item | undefined {
    return this.items('social_posts').find(post => this.selected(post) && !!this.socialValidation(post));
  }
  canAddAction(document: EmailDocument): boolean {
    const blocks = allEmailBlocks(document);
    return blocks.length < 100 && blocks.filter(block => block.callToAction).length < 3;
  }
  get validation(): string {
    if (this.items('emails').some(item => this.selected(item) && item.editor_pending))
      return 'Reopen and save the pending email locally before approval.';
    for (const post of this.items('social_posts').filter(item => this.selected(item))) {
      const error = this.socialValidation(post);
      if (error) return error;
    }
    if (!this.count) return 'Select at least one outreach asset before scheduling.';
    for (const channel of this.channels)
      for (const item of this.items(channel.key).filter((i) => this.selected(i))) {
        if (
          !item.asset_id ||
          !(item.body || item.content || '').trim() ||
          (channel.key === 'emails' && !(item.subject || '').trim()) ||
          (channel.key === 'sms_messages' && (item.body || '').length > 1600)
        )
          return 'Complete the selected asset content before scheduling.';
      }
    return '';
  }
  submit(): void {
    if (this.busy || this.locked || this.validation) return;
    const action = (this.working['actions'] || []).find(
      (a: Item) => a.action_type === 'schedule_outreach_tasks',
    );
    if (!action) return;
    const selected = (key: string) =>
      this.items(key)
        .filter((i) => this.selected(i))
        .map(({ localPreview, ...i }) => ({
          ...this.task(i),
          ...i,
          ...(i.editor_staged ? { convert_plain_text: !!i.editor_converted_plain_text } : {}),
          day_number: this.task(i).day_number,
          approved: true,
          task_type: key === 'emails' ? 'send_email' : key === 'sms_messages' ? 'send_sms' : 'social_post',
          asset_type: key === 'emails' ? 'crm_email' : key === 'sms_messages' ? 'sms' : 'social_post',
        }));
    this.schedule.emit({
      ...action,
      payload: {
        ...action.payload,
        crm_outreach_assets: selected('emails'),
        social_posts: selected('social_posts'),
        sms_messages: selected('sms_messages'),
      },
    });
  }
}
