import { MarketingAiEmailComponent } from './marketing-ai-email.component';
import { EmailAiProposal } from '../../shared/email-builder/email-ai-proposal.service';
import { EmailHtmlImportComponent, AcceptedEmailImport } from '../../shared/email-builder/email-html-import.component';
import { blankClassicEmailDocument, hasClassicEmailContent } from './marketing-email-document';
import { EmailMediaLibraryComponent } from '../../shared/email-builder/email-media-library.component';
import { EmailMediaItem, validEmailMedia } from '../../shared/email-builder/email-media.service';
import { newEmailBlock } from '../../shared/email-builder/email-document';
import { MarketingDesignLibraryComponent } from './marketing-design-library.component';
import { independentMarketingDesign, marketingContentSection } from './marketing-design-content';
import { MarketingLibraryItem, MarketingLibraryKind, MarketingDesignContentItem } from './marketing-emails.service';
import { EmailDraftAutosave } from '../../shared/email-builder/email-draft-autosave';
import { EmailBuilderComponent } from '../../shared/email-builder/email-builder.component';
import { EmailDocument, blankEmail, validateEmail } from '../../shared/email-builder/email-document';
import { MARKETING_EMAIL_CONTEXT } from '../../shared/email-builder/email-designer-context';
import { confirmAction } from '../../shared/ui/confirm-action';
import { MarketingEmailEditorComponent } from './marketing-email-editor.component';
import { starterEmailDocument, prepareEmailDocument, ensureEmailBranding, synchronizeEmailArticles } from './marketing-email-document';
import { marketingEmailStarters } from './marketing-email-starters';
import { MarketingLinkPreviewComponent, starterHeadline, starterIntroduction, starterButton } from './marketing-link-preview.component';
import { EmailPreviewPipe } from '../../shared/ui/email-preview.pipe';
import { ChangeDetectorRef, Component, HostListener, ViewChild, DestroyRef, computed, inject, signal } from '@angular/core';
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
    EmailBuilderComponent,
    MarketingAiEmailComponent,
    EmailHtmlImportComponent,
    EmailMediaLibraryComponent,
    MarketingDesignLibraryComponent,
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
  private readonly changes = inject(ChangeDetectorRef, { optional: true });
  private readonly destroyRef = inject(DestroyRef);
  @ViewChild(MarketingEmailEditorComponent) private emailEditor?: MarketingEmailEditorComponent;
  @HostListener('window:beforeunload', ['$event'])
  protectUnsavedEmail(event: BeforeUnloadEvent): void {
    if (this.dirty && !this.submitted()) { event.preventDefault(); event.returnValue = ''; }
  }
  async canLeave(): Promise<boolean> {
    if (this.busy() || this.designerSaving()) return false;
    if (this.emailEditor && !this.emailEditor.disabled) this.emailEditor.flush();
    return !this.dirty || this.submitted() || await confirmAction('Leave this email? Changes since your last save will be lost.');
  }
  private designerAutosave?: EmailDraftAutosave<MarketingSelection>;
  readonly designerSaveStatus = signal('Unsaved draft');
  readonly designerSaveError = signal('');
  readonly designerSaving = signal(false);
  private initializeDesignerAutosave(): void {
    this.designerAutosave?.dispose();
    if (!(this.isDesigned && this.supportsDesigner) && !(this.isStandalone && this.standaloneEnabled)) { this.designerAutosave = undefined; return; }
    let id = this.draftId;
    let revision = this.revision;
    this.designerAutosave = new EmailDraftAutosave(this.selection, 0, async selection => {
      const saved = await this.service.saveDraft(selection, id, revision);
      id = saved.email_id;
      revision = saved.revision;
      this.draftId = id;
      this.revision = revision;
    }, state => {
      this.designerSaving.set(state.saving);
      this.designerSaveError.set(state.error);
      this.dirty = state.dirty;
      this.designerSaveStatus.set(state.error ? 'Unable to save — Retry' : state.saving ? 'Saving changes…' : state.dirty ? 'Unsaved changes' : id ? 'All changes saved' : 'New draft — add content to save');
    }, selection => selection.editor_mode === 'DESIGNED' ? (selection.design_document ? validateEmail(selection.design_document) : 'Add an email design.') : null);
  }
  @ViewChild(EmailBuilderComponent) private designedEditor?: EmailBuilderComponent;
  standaloneMediaOpen = false;
  get mediaAdapter() { return this.service.media; }
  get supportsMedia(): boolean { return this.options().media_enabled === true; }
  insertStandaloneMedia(item: EmailMediaItem): void {
    if (!this.supportsMedia || this.busy() || !validEmailMedia(item)) return;
    if (this.selection.editor_mode === 'CLASSIC') this.emailEditor?.insertMedia(item);
    else if (this.selection.editor_mode === 'HTML') {
      const document = new DOMParser().parseFromString(this.selection.imported_html || '', 'text/html');
      const image = document.createElement('img');
      image.src = item.url;
      image.alt = item.name;
      image.width = Math.min(item.width, 600);
      document.body.append(image);
      this.editImportedHtml('<!doctype html>' + document.documentElement.outerHTML);
    }
    this.standaloneMediaOpen = false;
  }
  aiOpen = false;
  get supportsAi(): boolean { return this.supportsDesigner && this.options().ai_enabled === true; }
  get aiResources(): MarketingOption[] { return this.options().resources.filter(item => item.status === 'published' && item.visibility === 'website'); }
  async acceptAiProposal(proposal: EmailAiProposal): Promise<void> {
    if (!this.supportsAi || this.busy() || !await this.canLeave()) return;
    this.startEmail(true);
    this.selection.subject = proposal.subject;
    this.selection.name = proposal.subject;
    this.updateDesign(proposal.document);
    this.aiOpen = false;
    this.message.set('Review your draft, add a destination for its call to action, and verify every claim before sending.');
  }
  importOpen = false;
  importAsBlock = false;
  readonly importSources = ['html_paste', 'html_upload'];
  readonly importCategories = ['general-outreach'];
  readonly importCommand = (command: object) => this.service.importHtml(command);
  get isStandalone(): boolean { return this.selection.editor_mode === 'CLASSIC' || this.selection.editor_mode === 'HTML'; }
  get standaloneEnabled(): boolean { return this.selection.editor_mode === 'CLASSIC' ? this.supportsClassic : this.supportsHtmlImport; }
  emailFormat(mode?: string): string {
    return this.formatOptions.find(option => option.id === (mode || 'LEGACY_CONTENT'))?.name || 'Existing content';
  }
  get supportsClassic(): boolean { return this.options().classic_email_enabled === true; }
  get supportsHtmlImport(): boolean { return this.options().html_import_enabled === true; }
  startClassic(): void {
    if (!this.supportsClassic || this.busy() || this.designerSaving()) return;
    this.startEmail(false);
    this.selection.editor_mode = 'CLASSIC';
    this.selection.email_style = '';
    this.selection.subject = '';
    this.selection.edited_html = blankClassicEmailDocument();
    this.initializeDesignerAutosave();
    this.invalidate();
  }
  openHtmlImport(asBlock = false): void {
    if (!this.supportsHtmlImport || this.busy()) return;
    this.startingPointOpen.set(false);
    this.importAsBlock = asBlock;
    this.importOpen = true;
  }
  async acceptHtmlImport(imported: AcceptedEmailImport): Promise<void> {
    if (!this.supportsHtmlImport || this.busy()) return;
    const document = imported.document || { ...blankEmail(), blocks: [{ ...newEmailBlock('custom-html'), text: imported.html, padding: 0 }] };
    if (this.importAsBlock) {
      if (!this.designedEditor?.insertDocument(document)) { this.error.set('Imported content exceeds the current email limits.'); return; }
    } else {
      if (!await this.canLeave()) return;
      this.startEmail(!!imported.document);
      this.selection.name = imported.name;
      this.selection.subject = '';
      if (imported.document) this.updateDesign(imported.document);
      else {
        this.selection.editor_mode = 'HTML';
        this.selection.email_style = '';
        this.selection.imported_html = imported.html;
        this.initializeDesignerAutosave();
        this.invalidate();
      }
    }
    this.importOpen = false;
    this.changes?.markForCheck();
  }
  editImportedHtml(html: string): void {
    if (this.selection.editor_mode !== 'HTML' || !this.supportsHtmlImport) return;
    this.selection.imported_html = html;
    this.invalidate();
  }
  libraryOpen = false;
  libraryKind: MarketingLibraryKind = 'template';
  libraryDocument?: EmailDocument;
  contentKind = '';
  contentSearch = '';
  contentItems: MarketingDesignContentItem[] = [];
  contentCursor = '';
  contentLoading = false;
  contentError = '';
  private contentRequest = 0;
  get supportsDesignLibrary(): boolean { return this.supportsDesigner && this.options().design_library_enabled === true; }
  get designExtensions(): { type: string; label: string }[] {
    return [
      ...(this.options().design_content_enabled ? [{ type: 'platform-resource', label: 'Resource' }, { type: 'platform-promotion', label: 'Promotion' }, { type: 'platform-spotlight', label: 'Nonprofit spotlight' }, { type: 'platform-plan', label: 'Subscription plan' }] : []),
      ...(this.supportsDesignLibrary ? [{ type: 'saved-block', label: 'Saved block' }] : []),
      ...(this.supportsHtmlImport ? [{ type: 'html-import', label: 'Import HTML block' }] : []),
    ];
  }
  openDesignLibrary(kind: MarketingLibraryKind = 'template', document?: EmailDocument): void {
    if (!this.supportsDesignLibrary || this.busy()) return;
    this.startingPointOpen.set(false);
    this.libraryKind = kind;
    this.libraryDocument = document ? structuredClone(document) : undefined;
    this.libraryOpen = true;
  }
  async useLibraryItem(item: MarketingLibraryItem): Promise<void> {
    if (!this.supportsDesignLibrary || this.busy()) return;
    if (item.kind === 'block') {
      if (!this.designedEditor?.insertDocument(item.document)) { this.message.set('This block cannot fit in the current email. Check the content limits.'); return; }
    } else {
      if (!await this.canLeave()) return;
      this.startEmail(true);
      this.selection.subject = item.subject;
      this.updateDesign(independentMarketingDesign(item.document));
    }
    this.libraryOpen = false;
    this.changes?.markForCheck();
  }
  openDesignContent(kind: string): void {
    if (kind === 'html-import') { this.openHtmlImport(true); return; }
    if (kind === 'saved-block') { this.openDesignLibrary('block'); return; }
    if (!this.supportsDesigner || !this.options().design_content_enabled || !['platform-resource', 'platform-promotion', 'platform-spotlight', 'platform-plan'].includes(kind)) return;
    this.contentKind = kind;
    this.contentSearch = '';
    this.contentItems = [];
    this.contentCursor = '';
    void this.loadDesignContent();
  }
  async loadDesignContent(more = false): Promise<void> {
    const kind = this.contentKind;
    if (!kind) return;
    const request = ++this.contentRequest;
    this.contentLoading = true;
    this.contentError = '';
    try {
      const result = await this.service.designContent(kind, more ? this.contentCursor : '', this.contentSearch);
      if (request !== this.contentRequest || kind !== this.contentKind) return;
      this.contentItems = more ? [...this.contentItems, ...result.items] : result.items;
      this.contentCursor = result.next_cursor || '';
    } catch { if (request === this.contentRequest) this.contentError = 'Unable to load approved content. Retry to continue.'; }
    finally { if (request === this.contentRequest) { this.contentLoading = false; this.changes?.markForCheck(); } }
  }
  insertDesignContent(item: MarketingDesignContentItem): void {
    if (this.contentLoading || !this.contentItems.includes(item)) return;
    if (!this.designedEditor?.insertDocument(marketingContentSection(item))) {
      this.contentError = 'This section cannot fit in the email. Check the content limits.';
      return;
    }
    this.contentKind = '';
  }
  readonly designerConfig = MARKETING_EMAIL_CONTEXT;
  readonly startingPointOpen = signal(false);
  get isDesigned(): boolean { return this.selection.editor_mode === 'DESIGNED'; }
  get supportsDesigner(): boolean { return this.options().designed_email_enabled === true; }
  chooseStartingPoint(): void {
    if (this.supportsDesigner || this.supportsClassic || this.supportsHtmlImport) this.startingPointOpen.set(true);
    else this.create();
  }
  startEmail(designed: boolean): void {
    if (designed && !this.supportsDesigner) return;
    this.startingPointOpen.set(false);
    this.create();
    if (designed) {
      this.selection.email_style = '';
      this.selection.editor_mode = 'DESIGNED';
      this.selection.design_document = blankEmail();
      this.selection.subject = '';
      this.selection.name = '';
      this.initializeDesignerAutosave();
      this.invalidate();
    }
  }
  updateDesign(document: EmailDocument): void {
    if (!this.isDesigned || !this.supportsDesigner) return;
    this.selection.design_document = structuredClone(document);
    this.selection.preview_text = document.previewText;
    this.editorValid.set(!validateEmail(document));
    this.invalidate();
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
    if (this.isDesigned || this.isStandalone) return;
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
    { id: 'canceled', name: 'Canceled' },
  ];
  selection = this.emptySelection();
  search = '';
  emailSearch = '';
  formatFilter = 'all';
  readonly formatOptions = [{ id: 'all', name: 'All formats' }, { id: 'DESIGNED', name: 'Designed' }, { id: 'CLASSIC', name: 'Classic' }, { id: 'HTML', name: 'Imported HTML' }, { id: 'LEGACY_CONTENT', name: 'Existing content' }];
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
      this.designerAutosave?.dispose();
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
  countEmails(filter: string): number {
    return this.campaignRows.filter(email => this.matchesEmailStatus(email, filter)).length;
  }
  private matchesEmailStatus(email: MarketingEmail, filter: string): boolean {
    return filter === 'all' || email.status === filter ||
      (filter === 'draft' && ['preview', 'tested'].includes(email.status)) ||
      (filter === 'queued' && email.status === 'sending') ||
      (filter === 'needs_review' && ['testing', 'test_needs_review'].includes(email.status));
  }
  get filteredEmails(): MarketingEmail[] {
    const query = this.emailSearch.trim().toLowerCase();
    return this.campaignRows.filter(email =>
      this.matchesEmailStatus(email, this.listFilter()) &&
      (this.formatFilter === 'all' || (email.editor_mode || 'LEGACY_CONTENT') === this.formatFilter) &&
      `${email.name} ${email.subject}`.toLowerCase().includes(query));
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
      (this.isDesigned ? this.supportsDesigner && !!this.selection.design_document?.blocks.length && !validateEmail(this.selection.design_document) : this.isStandalone ? (this.selection.editor_mode === 'CLASSIC' ? this.supportsClassic && hasClassicEmailContent(this.selection.edited_html || '') : this.supportsHtmlImport && !!this.selection.imported_html?.trim()) : (this.selectedIds.length > 0 || !!this.selection.template_id)) &&
      this.selectedIds.every((id) => this.options().resources.some((item) => item.id === id))
    );
  }
  reason(value: string): string {
    const labels: Record<string, string> = {
      draft: 'Draft',
      preview: 'Draft preview',
      tested: 'Test sent',
      testing: 'Test in progress',
      queued: 'Scheduled / queued',
      canceled: 'Canceled',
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
    if (this.designerSaving()) return;
    this.designerAutosave?.dispose();
    this.designerAutosave = undefined;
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
    this.designerAutosave?.change(this.selection);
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
    if (!this.editorValid()) return;
    if (this.designerAutosave) {
      await this.run(async () => {
        this.designerAutosave!.change(this.selection);
        await this.designerAutosave!.flush();
        this.message.set('Draft saved.');
      });
      return;
    }
    if (this.emailEditor && !this.emailEditor.disabled && !this.emailEditor.flush()) return;
    if (!this.editorValid() || this.designLoading()) return;
    if (this.isDesigned && !this.supportsDesigner) {
      this.error.set('Designed emails are unavailable. Your saved draft has been preserved.');
      return;
    }
    if (this.isStandalone && !this.standaloneEnabled) {
      this.error.set('This editor is currently unavailable. Your saved draft has been preserved.');
      return;
    }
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
      if (this.designerAutosave && !this.submitted()) {
        this.designerAutosave.change(this.selection);
        await this.designerAutosave.flush();
      }
      if (this.dirty && !this.submitted() && this.view() !== 'detail') {
        const result = await this.service.saveDraft(this.selection, this.draftId, this.revision);
        this.draftId = result.email_id;
        this.revision = result.revision;
        this.dirty = false;
      }
      this.designerAutosave?.dispose();
      this.designerAutosave = undefined;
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
    if (this.designerSaving()) return;
    this.designerAutosave?.dispose();
    this.designerAutosave = undefined;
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
        this.initializeDesignerAutosave();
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
    if (this.designerSaving()) return;
    this.draftId = '';
    this.revision = '';
    this.scheduledAt = null;
    this.selection = {
      ...this.selection,
      campaign_id: crypto.randomUUID(),
      name: `${this.selection.name || this.selection.subject} (copy)`,
    };
    this.initializeDesignerAutosave();
    this.invalidate();
    this.view.set('compose');
  }
  replacementSchedule: Date | null = null;
  async changeSchedule(cancel: boolean): Promise<void> {
    if (this.busy() || this.status()?.status !== 'queued' || !this.detailId || !this.detailSchedule) return;
    if (!cancel && !this.replacementSchedule) { this.error.set('Choose the new delivery time.'); return; }
    if (cancel && !await confirmAction('Cancel this scheduled email? No delivery will start if cancellation succeeds.')) return;
    const date = this.replacementSchedule;
    const pad = (value: number) => String(value).padStart(2, '0');
    const local = date ? `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}` : '';
    await this.run(async () => {
      const result = await this.service.changeSchedule(this.detailId, this.detailSchedule, local, cancel);
      this.status.set(result); this.detailSchedule = result.scheduled_at;
      this.replacementSchedule = null;
      this.message.set(cancel ? 'Scheduled delivery canceled.' : 'Delivery time updated. The approved email content is unchanged.');
    });
  }
  async previewAudience(): Promise<void> {
    if (
      !this.canContinue ||
      (this.selection.audience === 'groups' && !this.selection.group_ids.length)
    )
      return;
    this.invalidate();
    await this.run(async () => {
      if (this.designerAutosave) await this.designerAutosave.flush();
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



