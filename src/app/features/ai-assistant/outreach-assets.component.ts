import { appEnvironment, emailBuilderEnabledForOrganization } from '../../core/config/app-environment';
import { EmailBuilderComponent } from '../../shared/email-builder/email-builder.component';
import { EmailDocument, EmailResourceOption, validateEmail } from '../../shared/email-builder/email-document';
import { EmailResourceCatalogService } from '../../shared/email-builder/email-resource-catalog.service';
import { canConvertPlainEmail, plainEmailDocument, journeyEmailSavePayload } from '../../shared/email-builder/email-journey-draft';
import { firstValueFrom } from 'rxjs';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { confirmAction } from '../../shared/ui/confirm-action';
import { EventService, EventRecord, objectFromApi } from '../event/event.service';
import {
  Component,
  Injector,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  inject,
  DestroyRef,
} from '@angular/core';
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
  editor_converted_plain_text?: any;
  approved?: any;
  title?: any;
  subject?: any;
  platform?: any;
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
    EmailBuilderComponent,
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
  private readonly injector = inject(Injector);
  private readonly campaigns = inject(CampaignService);
  private readonly events = inject(EventService);
  private readonly sessions = inject(AuthSessionService);
  private readonly destroy = inject(DestroyRef);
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
  get canConvertEmail(): boolean { return this.editValue.key === 'emails' && !this.editing?.editor_json && canConvertPlainEmail(this.editValue.content); }
  async startVisualEmail(): Promise<void> {
    if (!this.editorEnabled || this.busy || this.locked || !this.canConvertEmail) return;
    if (!await confirmAction('Convert this plain-text email to editable blocks? The original body will be retained.')) return;
    this.editDocument = plainEmailDocument(this.editValue.content);
    this.convertedPlainText = true;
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
  private saveEditorDraft(): void {
    if (!this.editing || !this.editDocument || !this.editorEnabled) return;
    const action = (this.working.actions || []).find((item: Item) => item.action_type === 'edit_outreach_assets');
    if (!action) { this.editError = 'Reopen the latest outreach review to save this draft.'; return; }
    try {
      const payload = journeyEmailSavePayload(this.editing, this.editValue, this.editDocument, this.convertedPlainText);
      // Retain a recovery copy without claiming a successful server save or advancing revision.
      Object.assign(this.editing, { editor_json: payload['editor_json'], subject: payload['subject'], editor_pending: true,
        editor_converted_plain_text: this.convertedPlainText, week_number: payload['week_number'] });
      this.task(this.editing).day_number = payload['day_number'];
      this.persist();
      this.editing = null;
      this.schedule.emit({ ...action, label: 'Save email draft', payload: { ...action.payload, ...payload } });
    } catch (error) { this.editError = error instanceof Error ? error.message : 'Unable to prepare the email draft.'; }
  }
  imageFailed = false;
  channels = [
    { key: 'emails', title: 'CRM Email Assets', icon: 'bi-envelope' },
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
      this.items('emails')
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
    return item.subject || item.content || this.task(item).description || '';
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
      subject: item.subject || '',
      content: item.body || item.content || '',
      week_number: item.week_number || this.task(item).week_number || 1,
      day_number: this.task(item).day_number || 1,
    };
  }
  saveEdit(): void {
    if (!this.editing || this.locked || this.busy) return;
    if (this.editDocumentError) { this.editError = this.editDocumentError; return; }
    if (this.editDocument) { this.saveEditorDraft(); return; }
    const v = this.editValue;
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
    this.task(item).week_number = v.week_number;
    this.task(item).day_number = v.day_number;
    if (v.key === 'emails') {
      item.subject = v.subject;
      item.body = v.content;
    } else item.content = v.content;
    this.editing = null;
    this.persist();
  }
  get validation(): string {
    if (this.items('emails').some(item => item.editor_json))
      return 'Structured email drafts are saved for review. Scheduling is unavailable until their delivery integration is enabled.';
    if (this.selectedCount('social_posts'))
      return 'Social scheduling is not yet implemented in this workflow. Disable social posts to schedule emails.';
    if (!this.count) return 'Select at least one outreach asset before scheduling.';
    for (const channel of this.channels)
      for (const item of this.items(channel.key).filter((i) => this.selected(i))) {
        if (
          !item.asset_id ||
          !(item.body || item.content || '').trim() ||
          (channel.key === 'emails' && !(item.subject || '').trim())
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
        .map((i) => ({
          ...this.task(i),
          ...i,
          day_number: this.task(i).day_number,
          approved: true,
          task_type: key === 'emails' ? 'send_email' : 'social_post',
          asset_type: key === 'emails' ? 'crm_email' : 'social_post',
        }));
    this.schedule.emit({
      ...action,
      payload: {
        ...action.payload,
        crm_outreach_assets: selected('emails'),
        social_posts: selected('social_posts'),
      },
    });
  }
}
