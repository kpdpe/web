import { EmailPreviewPipe } from '../ui/email-preview.pipe';
import { createTemplateAction } from '../../features/crm/crm-template-action';
import { CrmTemplateActionFieldsComponent } from '../../features/crm/crm-template-action-fields.component';
import { EmailMediaLibraryComponent } from './email-media-library.component';
import { EmailMediaItem, validEmailMedia } from './email-media.service';
import { EmailAiAssistantComponent, EmailProposalApplication } from './email-ai-assistant.component';
import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, OnDestroy, Output } from '@angular/core';
import { FormsModule, Validators } from '@angular/forms';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { allEmailBlocks, emailBlockLocation, emailContainer, EmailBlock, EmailBlockType, EmailDocument, EmailDocumentHistory, EMAIL_STANDARD_BLOCKS, EMAIL_ACTION_BLOCKS, EMAIL_FUNDRAISING_BLOCKS, EMAIL_RESOURCE_KINDS, EMAIL_FONTS, EmailResourceOption, emailBlockLabel, newEmailBlock, safeEmailUrl, validateEmail } from './email-document';

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-email-builder',
  imports: [EmailPreviewPipe, CrmTemplateActionFieldsComponent, EmailMediaLibraryComponent, EmailAiAssistantComponent, NgTemplateOutlet, FormsModule, ButtonModule, CheckBoxModule, TextBoxModule, NumericTextBoxModule, DropDownListModule],
  templateUrl: './email-builder.component.html',
  styleUrl: './email-builder.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmailBuilderComponent implements OnChanges, OnDestroy {
  @Input() importPreviewAssets: Readonly<Record<string, string>> = {};
  importImagePreview(url: string): string { return this.importPreviewAssets[url] || url; }
  importHtmlPreview(html: string): string {
    for (const [placeholder, dataUrl] of Object.entries(this.importPreviewAssets)) html = html.replaceAll(placeholder, dataUrl);
    return html;
  }
  @Input({ required: true }) document!: EmailDocument;
  @Input() actionOptions: readonly Record<string, unknown>[] = [];
  @Input() actionOptionsError = '';
  @Input() canTrackActions = false;
  readonly actionBlocks = EMAIL_ACTION_BLOCKS;
  readonly actionForm = createTemplateAction();
  get actionModes(): string[] {
    if (!this.selected?.callToAction && allEmailBlocks(this.history.document).filter(block => block.callToAction).length >= 3) return ['Link only'];
    return this.canTrackActions || this.selected?.callToAction?.trackable
      ? ['Link only', 'Call To Action', 'Trackable Action'] : ['Link only', 'Call To Action'];
  }
  private readonly actionChanges = this.actionForm.valueChanges.subscribe(() => {
    if (this.selected?.callToAction && !this.disabled) this.patch({ callToAction: this.actionForm.getRawValue() });
  });
  ngOnDestroy(): void { this.actionChanges.unsubscribe(); }
  actionMode(block: EmailBlock): string {
    return block.callToAction ? block.callToAction.trackable ? 'Trackable Action' : 'Call To Action' : 'Link only';
  }
  setActionMode(mode: string): void {
    const block = this.selected;
    if (!block || this.disabled || !this.actionBlocks.includes(block.type) || !this.actionModes.includes(mode)) return;
    if (mode === 'Trackable Action' && !this.canTrackActions && !block.callToAction?.trackable) return;
    if (mode === 'Link only') this.patch({ callToAction: undefined });
    else {
      if (!block.callToAction && allEmailBlocks(this.history.document).filter(item => item.callToAction).length >= 3) return;
      const trackable = mode === 'Trackable Action';
      if (block.callToAction?.trackable === trackable) return;
      const action = createTemplateAction({
        name: block.callToAction?.name || '', description: block.callToAction?.description || '',
        action_label: block.callToAction?.action_label || block.text,
        action_url: trackable ? '' : block.callToAction?.action_url || block.url,
        action_id: '', trackable,
      }).getRawValue();
      this.patch({ callToAction: action });
    }
    this.syncActionForm();
  }
  private syncActionForm(): void {
    this.actionForm.controls.action_id.setValidators(this.selected?.callToAction?.trackable ? [Validators.required, Validators.pattern(/\S/)] : []);
    this.actionForm.reset(this.selected?.callToAction || createTemplateAction().getRawValue(), { emitEvent: false });
  }
  @Input() subject = '';
  @Input() hideTopBanner = false;
  @Output() subjectChange = new EventEmitter<string>();
  private subjectHistory = new WeakMap<EmailDocument, string>();
  @Input() startWithAi = false;
  private initialAiOpened = false;
  @Input() fullscreen = false;
  @Input() templateName = 'Untitled template';
  @Input() nonprofitSaveFlow = false;
  @Output() templateNameChange = new EventEmitter<string>();
  @Input() saveStatus = 'Unsaved draft';
  @Input() saveError = '';
  @Output() saveRequested = new EventEmitter<void>();
  @Input() saving = false;
  @Output() settingsRequested = new EventEmitter<void>();
  propertyTab: 'Content' | 'Style' | 'Spacing' = 'Content';
  readonly propertyTabs = ['Content', 'Style', 'Spacing'] as const;
  previewOnly = false;
  blockIcon(type: string): string {
    const icons: Record<string, string> = { heading: 'type', text: 'text-left', image: 'image', button: 'cursor', divider: 'dash-lg', spacer: 'arrow-down-up', columns: 'layout-split', logo: 'image', video: 'play-btn', 'social-links': 'share', 'donation-cta': 'heart', 'campaign-progress': 'bar-chart', 'event-registration': 'calendar-event', 'sponsorship-cta': 'star', 'donor-personalization': 'person', 'impact-stats': 'graph-up' };
    return 'bi bi-' + (icons[type] || 'card-text');
  }
  addLayout(count: number): void {
    if (this.disabled || allEmailBlocks(this.history.document).length >= 100 || !this.columnCounts.includes(count)) return;
    const block = newEmailBlock('columns');
    const width = Math.floor(100 / count);
    block.columns = Array.from({ length: count }, (_, index) => ({
      width: index === count - 1 ? 100 - width * (count - 1) : width,
      blocks: [],
    }));
    this.history.change(draft => { draft.blocks.push(block); });
    this.select(block.id);
    this.emit();
  }
  @Input() disabled = false;
  @Input() mediaEnabled = false;
  mediaLibraryOpen = false;
  private mediaTarget = '';
  openMediaLibrary(): void {
    if (this.disabled || !this.mediaEnabled) return;
    this.mediaTarget = this.selected && this.imageTypes.includes(this.selected.type) ? this.selectedId : '';
    this.mediaLibraryOpen = true;
  }
  applyLibraryMedia(item: EmailMediaItem): void {
    if (this.disabled || !this.mediaEnabled || !validEmailMedia(item)) return;
    if (this.mediaTarget) {
      const block = allEmailBlocks(this.history.document).find(value => value.id === this.mediaTarget);
      if (!block || !this.imageTypes.includes(block.type)) return;
      this.selectedId = block.id;
      this.patch({ url: item.url, alt: block.alt || item.name });
    } else if (allEmailBlocks(this.history.document).length < 100) {
      const block = { ...newEmailBlock('image'), url: item.url, alt: item.name };
      this.history.change(draft => { draft.blocks.push(block); }); this.selectedId = block.id; this.emit();
    }
  }

  @Input() resources: readonly EmailResourceOption[] = [];
  @Input() resourcesLoading = false;
  aiOpen = false;
  guidedAi = false;
  proposalError = '';
  applyAiProposal(application: EmailProposalApplication): void {
    if (this.disabled || JSON.stringify(this.history.document) !== application.base || (application.baseSubject !== undefined && application.baseSubject !== this.subject)) { this.proposalError = 'The email changed. Regenerate the proposal before applying.'; return; }
    const proposal = application.proposal;
    if (validateEmail(proposal.document)) { this.proposalError = 'Invalid AI document.'; return; }
    this.subjectHistory.set(this.history.document, this.subject);
    if (proposal.mode === 'subject') {
      this.history.change(() => {}, true);
    } else if ((proposal.mode === 'generate' || proposal.mode === 'refine')) {
      this.history.change(draft => { draft.blocks = structuredClone(proposal.document.blocks); draft.previewText = proposal.document.previewText; }, application.subject !== undefined && application.subject !== this.subject);
    } else {
      const block = allEmailBlocks(this.history.document).find(item => item.id === application.blockId);
      if (!block || !this.textTypes.includes(block.type) && block.type !== 'button' && !block.callToAction) { this.proposalError = 'The selected text block is unavailable.'; return; }
      this.selectedId = block.id;
      this.history.change(draft => { const target = allEmailBlocks(draft).find(item => item.id === block.id)!; if (target.callToAction) target.callToAction.action_label = proposal.text; else target.text = proposal.text; });
    }
    if (application.subject !== undefined) { this.subject = application.subject; this.subjectChange.emit(this.subject); }
    this.subjectHistory.set(this.history.document, this.subject);
    this.proposalError = ''; this.emit();
  }
  @Output() documentChange = new EventEmitter<EmailDocument>();
  @Output() resourceTypeRequested = new EventEmitter<string>();
  readonly history = new EmailDocumentHistory();
  readonly palettes = [{ name: 'Standard blocks', types: EMAIL_STANDARD_BLOCKS }, { name: 'GiveAnywhere blocks', types: EMAIL_FUNDRAISING_BLOCKS }];
  readonly resourceKinds = EMAIL_RESOURCE_KINDS;
  readonly fonts = EMAIL_FONTS;
  readonly weights = [400, 600, 700];
  readonly label = emailBlockLabel;
  readonly textTypes = ['heading', 'text', 'header', 'footer', 'impact-stats', 'organization-mission', 'contact-information', 'donor-personalization'];
  readonly imageTypes = ['image', 'logo', 'video'];
  readonly mediaKinds = ['campaign', 'event', 'raffle', 'auction', 'class'];
  mediaKind = 'campaign';
  get mediaOptions(): EmailResourceOption[] {
    return this.resources.filter(item => item.kind === this.mediaKind && !!safeEmailUrl(item.imageUrl || ''));
  }
  loadMedia(kind: string): void {
    if (this.disabled || !this.mediaKinds.includes(kind)) return;
    this.mediaKind = kind;
    this.resourceTypeRequested.emit(kind);
  }
  chooseMedia(id: string): void {
    if (this.disabled || !this.selected || !this.imageTypes.includes(this.selected.type)) return;
    const image = this.mediaOptions.find(item => item.id === id);
    if (!image?.imageUrl) return;
    this.patch({ url: image.imageUrl, alt: this.selected.alt || image.name });
  }
  removeMedia(): void {
    if (!this.disabled && this.selected && this.imageTypes.includes(this.selected.type)) this.patch({ url: '' });
  }

  readonly mergeFields = ['contact.first_name', 'contact.last_name', 'organization.name', 'campaign.name', 'campaign.goal', 'event.name', 'event.date', 'donor.total_given'];
  insertMergeField(field: string): void {
    if (!this.selected || !this.mergeFields.includes(field)) return;
    this.patch({ text: this.selected.text + '{{' + field + (field === 'contact.first_name' ? ' | default:"Friend"' : '') + '}}' });
  }
  readonly alignments = ['left', 'center', 'right'];
  readonly columnCounts = [1, 2, 3, 4];
  activeContainer = '';
  selectedId = '';
  mobile = false;
  inlineId = '';
  private dragging: { id?: string; type?: EmailBlockType } | null = null;
  private emitted: EmailDocument | null = null;
  private loadedDocument: EmailDocument | null = null;
  readonly safeUrl = safeEmailUrl;

  ngOnChanges(): void {
    if (this.startWithAi && !this.disabled && !this.initialAiOpened) {
      this.aiOpen = true; this.guidedAi = true;
      this.initialAiOpened = true;
    }
    // Parent resource reconciliation can clone an emitted document without
    // changing it. Such echoes must not reset selection or Undo/Redo history.
    const echoedDocument = this.emitted !== null &&
      JSON.stringify(this.document) === JSON.stringify(this.emitted);
    if (this.document !== this.loadedDocument && !echoedDocument) {
      this.history.reset(this.document);
      this.selectedId = '';
      this.activeContainer = '';
    }
    this.loadedDocument = this.document;
    this.syncActionForm();
  }
  get selected(): EmailBlock | undefined { return allEmailBlocks(this.history.document).find(block => block.id === this.selectedId); }
  get error(): string | null { return validateEmail(this.history.document, { allowUnboundResources: this.nonprofitSaveFlow }); }
  needsResource(block: EmailBlock): boolean {
    const kind = this.resourceKinds[block.type];
    return !!kind && !block.callToAction &&
      (block.resourceType !== kind || !/^[a-zA-Z0-9_-]{1,128}$/.test(block.resourceId || ''));
  }
  get resourceIssues(): { block: EmailBlock; position: number }[] {
    return allEmailBlocks(this.history.document)
      .map((block, index) => ({ block, position: index + 1 }))
      .filter(issue => this.needsResource(issue.block));
  }
  editResource(id: string): void {
    this.previewOnly = false;
    this.propertyTab = 'Content';
    this.select(id);
  }
  removeResourceBlock(id: string): void {
    if (this.disabled) return;
    this.select(id);
    this.remove();
  }
  isDonationDestination(block: EmailBlock): boolean {
    return block.type === 'donation-cta' || (block.type === 'button' && block.resourceType === 'general-fund');
  }
  get resourceChoices(): EmailResourceOption[] {
    return this.resources.filter(item => this.selected && this.isDonationDestination(this.selected)
      ? item.kind === 'campaign' || (item.kind === 'general-fund' && !!safeEmailUrl(item.url || ''))
      : item.kind === this.selected?.resourceType);
  }
  resourceKind(block: EmailBlock): string {
    return block.callToAction ? '' : this.isDonationDestination(block) ? 'campaign' : this.resourceKinds[block.type] || '';
  }
  selectResource(id: string): void {
    const block = this.selected;
    if (!block || this.disabled) return;
    const resource = this.resourceChoices.find(item => item.id === id);
    if (!resource) return;
    if (this.isDonationDestination(block)) {
      // General Fund uses the existing link-button contract, as in AI-generated emails.
      this.patch({ type: resource.kind === 'general-fund' ? 'button' : 'donation-cta',
        resourceType: resource.kind, resourceId: resource.id,
        url: resource.kind === 'general-fund' ? resource.url! : '' });
    } else this.patch({ resourceType: resource.kind, resourceId: resource.id });
  }
  resourceName(block: EmailBlock): string { return this.resources.find(item => item.kind === block.resourceType && item.id === block.resourceId)?.name || 'Select a resource'; }
  select(id: string): void {
    this.selectedId = id;
    this.syncActionForm();
    const block = this.selected;
    if (block && this.isDonationDestination(block)) {
      this.resourceTypeRequested.emit('campaign');
      this.resourceTypeRequested.emit('general-fund');
    } else if (block?.resourceType) this.resourceTypeRequested.emit(block.resourceType);
  }
  editInline(id: string): void { if (!this.disabled) { this.select(id); this.inlineId = id; } }
  onBlockKeydown(event: KeyboardEvent, id: string): void {
    if (event.key === 'Escape') { this.inlineId = ''; return; }
    if (event.target !== event.currentTarget) return;
    if (!this.disabled && event.altKey && !event.ctrlKey && !event.metaKey && ['ArrowUp', 'ArrowDown'].includes(event.key)) {
      event.preventDefault();
      event.stopPropagation();
      this.select(id);
      this.move(event.key === 'ArrowUp' ? -1 : 1);
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); this.select(id); }
  }
  onEditorKeydown(event: KeyboardEvent): void {
    if (this.disabled || event.defaultPrevented || event.altKey || !(event.ctrlKey || event.metaKey)) return;
    const target = event.target;
    // Text fields retain native undo; these shortcuts apply to the block canvas and toolbar only.
    if (target instanceof Element && target.closest('input, textarea, select, [contenteditable], [role="textbox"], [role="combobox"], [role="spinbutton"]')) return;
    const key = event.key.toLowerCase();
    if (key === 'z' && !event.shiftKey && this.history.canUndo) {
      event.preventDefault();
      this.undo();
    } else if ((key === 'y' || key === 'z' && event.shiftKey) && this.history.canRedo) {
      event.preventDefault();
      this.redo();
    }
  }

  emit(): void {
    this.subjectHistory.set(this.history.document, this.subject);
    this.emitted = structuredClone(this.history.document);
    this.documentChange.emit(this.emitted);
  }
  add(type: EmailBlockType, index?: number, container = this.activeContainer): void {
    if (this.disabled || allEmailBlocks(this.history.document).length >= 100) return;
    if (type === 'columns') container = '';
    const block = newEmailBlock(type);
    this.history.change(draft => { const list = emailContainer(draft, container) || draft.blocks; list.splice(index ?? list.length, 0, block); });
    this.select(block.id);
    this.emit();
  }
  patch(values: Partial<EmailBlock>): void {
    if (this.disabled) return;
    this.history.change(draft => {
      const block = allEmailBlocks(draft).find(item => item.id === this.selectedId);
      if (block) Object.assign(block, values);
    });
    this.emit();
  }
  previewText(value: string): void {
    if (this.disabled) return;
    this.history.change(draft => { draft.previewText = value; });
    this.emit();
  }
  duplicate(): void {
    if (!this.selected || this.disabled || allEmailBlocks(this.history.document).length >= 100) return;
    const addedActions = [this.selected, ...(this.selected.columns || []).flatMap(column => column.blocks)].filter(block => block.callToAction).length;
    if (allEmailBlocks(this.history.document).filter(block => block.callToAction).length + addedActions > 3) return;
    const block = structuredClone(this.selected);
    block.id = crypto.randomUUID();
    for (const column of block.columns || []) for (const child of column.blocks) child.id = crypto.randomUUID();
    if (allEmailBlocks(this.history.document).length + 1 + (block.columns || []).reduce((sum, c) => sum + c.blocks.length, 0) > 100) return;
    this.history.change(draft => { const location = emailBlockLocation(draft, this.selectedId); if (location) location.blocks.splice(location.index + 1, 0, block); });
    this.selectedId = block.id;
    this.emit();
  }
  remove(): void {
    if (this.disabled) return;
    this.history.change(draft => { const location = emailBlockLocation(draft, this.selectedId); if (location) location.blocks.splice(location.index, 1); });
    this.selectedId = '';
    this.emit();
  }
  move(offset: number): void {
    if (this.disabled) return;
    const location = emailBlockLocation(this.history.document, this.selectedId);
    if (location) this.history.move(this.selectedId, location.index + offset, location.container);
    this.emit();
  }
  setColumns(count: number): void {
    if (this.disabled || this.selected?.type !== 'columns' || !this.columnCounts.includes(count)) return;
    const columns = structuredClone(this.selected.columns || []);
    while (columns.length < count) columns.push({ width: 0, blocks: [] });
    const removed = columns.splice(count);
    columns[count - 1].blocks.push(...removed.flatMap(c => c.blocks));
    columns.forEach((column, index) => column.width = index === count - 1 ? 100 - Math.floor(100 / count) * (count - 1) : Math.floor(100 / count));
    this.patch({ columns });
    this.activeContainer = '';
  }
  setColumnWidth(index: number, width: number): void {
    if (this.disabled || this.selected?.type !== 'columns' || !Number.isInteger(width)) return;
    const columns = structuredClone(this.selected.columns || []);
    if (columns[index]) { columns[index].width = width; this.patch({ columns }); }
  }
  moveToContainer(container: string): void {
    if (this.disabled) return;
    const list = emailContainer(this.history.document, container);
    if (list) { this.history.move(this.selectedId, list.length, container); this.emit(); }
  }
  get containerOptions(): { name: string; id: string }[] {
    return [{ name: 'Email body', id: '' }, ...this.history.document.blocks.flatMap((block, index) =>
      (block.columns || []).map((_, column) => ({ name: 'Layout ' + (index + 1) + ', column ' + (column + 1), id: block.id + ':' + column })))];
  }
  private restoreSubject(): void {
    const subject = this.subjectHistory.get(this.history.document);
    if (subject !== undefined && subject !== this.subject) { this.subject = subject; this.subjectChange.emit(subject); }
  }
  private moveHistory(direction: 'undo' | 'redo'): void {
    if (this.disabled) return;
    const recordedSubject = this.subjectHistory.get(this.history.document);
    if (recordedSubject !== undefined && recordedSubject !== this.subject) {
      // A later manual subject supersedes the older AI subject timeline.
      this.subjectHistory = new WeakMap<EmailDocument, string>();
    }
    this.history[direction]();
    this.restoreSubject();
    this.syncActionForm();
    this.emit();
  }
  undo(): void { this.moveHistory('undo'); }
  redo(): void { this.moveHistory('redo'); }
  drag(event: DragEvent, value: { id?: string; type?: EmailBlockType }): void {
    if (this.disabled) { event.preventDefault(); return; }
    this.dragging = value;
    event.dataTransfer?.setData('text/plain', 'giveanywhere-email-block');
  }
  dragEnd(): void { this.dragging = null; }
  drop(event: DragEvent, index: number, container = ''): void {
    event.preventDefault();
    event.stopPropagation();
    if (this.disabled || !this.dragging) return;
    if (this.dragging.type) this.add(this.dragging.type, index, container);
    else if (this.dragging.id) { this.history.move(this.dragging.id, index, container); this.emit(); }
    this.dragging = null;
  }
}
