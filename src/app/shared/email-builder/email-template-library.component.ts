import { EmailCreationDialogComponent, EmailCreationMode } from './email-creation-dialog.component';
import { EmailPreviewPipe } from '../ui/email-preview.pipe';
import { emailActionHistoryPreview } from './email-document';
import { Component, ChangeDetectorRef, EventEmitter, Input, Output, OnChanges, OnDestroy, inject } from '@angular/core';
import { organizationDateTime } from '../ui/organization-date';
import { organizationDisplayZone } from '../ui/organization-display-zone';
import { signal } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { firstValueFrom, timeout } from 'rxjs';
import { CrmService, crmId, objectFromApi } from '../../features/crm/crm.service';
import { sanitizeTemplateBody } from '../../features/crm/crm-template-body';
import { confirmAction } from '../ui/confirm-action';
import { assertApiSuccess } from '../../core/api/api-response';
import { topLevelErrorMessage } from '../../core/api/api-error';

type TemplateRow = Record<string, unknown>;
@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-email-template-library',
  imports: [EmailCreationDialogComponent, EmailPreviewPipe, ButtonModule, NumericTextBoxModule, TextBoxModule, DropDownListModule, DialogModule, TabModule],
  templateUrl: './email-template-library.component.html',
  styleUrl: './email-template-library.component.css',
})
export class EmailTemplateLibraryComponent implements OnChanges, OnDestroy {
  @Input() context: 'NONPROFIT_CRM' | 'PLATFORM_MARKETING' = 'NONPROFIT_CRM';
  @Input() previewProvider?: (row: TemplateRow) => Promise<string>;
  @Output() manageRequested = new EventEmitter<TemplateRow>();
  @Input() initialTab = '';
  @Input() unifiedLibrary = true;
  @Input() selectionMode = false;
  @Input() canImportHtml = false;
  @Output() importHtml = new EventEmitter<void>();

  get showHtmlImport(): boolean {
    return this.selectionMode && this.canImportHtml && this.templateTab === 'Designed Templates';
  }

  @Input() selectedTemplateId = '';
  @Output() templateSelected = new EventEmitter<TemplateRow>();
  category = '';
  pageSize = 4;
  private searchTimer?: ReturnType<typeof setTimeout>;
  previewRow: TemplateRow | null = null;
  get categories(): string[] {
    return [...new Set(this.templates.filter(row => this.available(row)).map(row => String(row['editor_category'] || 'general-outreach')))].sort();
  }
  get displayed(): TemplateRow[] { return this.selectionMode ? this.visible.slice(0, this.pageSize) : this.visible; }
  private available(row: TemplateRow): boolean {
    if (this.context === 'PLATFORM_MARKETING') return row['context'] === this.context && row['is_deleted'] !== true;
    return !!this.organizationId && (this.owned(row) || row['organization_id'] === '00000000-0000-0000-0000-000000000000')
      && row['is_deleted'] !== true && this.status(row) !== 'archived';
  }
  selectForEmail(row: TemplateRow): void {
    if (this.busy || this.loading || !this.selectionMode || !this.available(row)
      || !this.templates.some(item => this.id(item) === this.id(row))) return;
    this.previewVisible = false;
    this.templateSelected.emit(row);
  }
  searchTemplates(value: string): void {
    clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => {
      this.search = value; this.pageSize = 4; this.changes?.markForCheck();
    }, 200);
  }
  changeCategory(value: string): void { this.category = value || ''; this.pageSize = 4; }
  browseMore(): void { this.pageSize += 12; }

  removeRow: TemplateRow | null = null;
  success = "";
  thumbnails: Record<string, string> = {};
  private readonly profileId = signal('');
  private readonly displayZone = organizationDisplayZone(this.profileId);
  updatedLabel(value: unknown): string {
    return organizationDateTime(value, this.displayZone(), true);
  }
  private previewCache = new Map<string, Promise<string>>();
  private previewGeneration = 0;
  private destroyed = false;
  private thumbnailContext = "";
  private readonly removedIds = new Set<string>();
  @Input() templates: readonly TemplateRow[] = [];
  @Input({ required: true }) organizationId = '';
  @Input() canManage = true;
  @Input() canCreateCommunication = false;
  createCommunication(row: TemplateRow): void {
    if (this.context === 'PLATFORM_MARKETING') return;
    if (!this.canCreateCommunication || this.busy || this.loading || !this.available(row)) return;
    void this.router.navigate([this.path('/crm/email/create')], { queryParams: { template: this.id(row) } });
  }
  @Input() canRemove = true;
  @Input() loading = false;
  @Input() creationOpen = false;
  @Output() creationClosed = new EventEmitter<void>();
  @Output() creationSelected = new EventEmitter<'visual' | 'classic' | 'ai' | 'gallery' | 'import'>();
  readonly formats = ['All formats', 'Visual', 'Classic'];
  formatFilter = 'All formats';
  format(row: TemplateRow): 'Visual' | 'Classic' | 'HTML' {
    // Format is independent of ownership and campaign category. Converted imports
    // keep their import metadata, but their working document uses the visual editor.
    if (row['editor_json'] || row['editing_format'] === 'visual') return 'Visual';
    if (row['import_source'] || row['html_document_key'] || row['editing_format'] === 'html') return 'HTML';
    return 'Classic';
  }
  formatLabel(row: TemplateRow): string {
    const format = this.format(row);
    return format === 'Visual' ? 'Designed Template' : format === 'HTML' ? 'Imported HTML' : 'Classic Template';
  }
  chooseCreation(mode: EmailCreationMode): void {
    if (!this.canManage || this.busy || this.loading || mode === 'content') return;
    this.creationSelected.emit(mode);
  }
  @Input() path = (value: string): string => value;
  @Output() changed = new EventEmitter<void>();
  @Output() create = new EventEmitter<void>();
  private readonly crm = inject(CrmService);
  private readonly changes = inject(ChangeDetectorRef, { optional: true });
  private readonly router = inject(Router);
  readonly filters = ['All Templates', 'My Templates', 'GiveAnywhere Templates', 'AI Generated', 'Drafts', 'Archived'];
  filter = 'My Templates';
  get templateTabs(): string[] { return this.context === 'PLATFORM_MARKETING' ? ['Default Templates', 'My Templates', 'Shared Platform Templates'] : ['Classic Templates', 'Designed Templates', 'My Templates']; }
  get tabHeaders() { return this.templateTabs.map(text => ({ text, iconCss: text === 'My Templates' ? 'bi bi-folder' : 'bi bi-layout-text-window' })); }
  templateTab = 'My Templates';
  search = '';
  busy = false;
  error = '';
  previewHtml = '';
  previewVisible = false;
  previewDevice: 'desktop' | 'mobile' = 'desktop';
  listView = false;
  historyRow: TemplateRow | null = null;
  historyVersion = 1;
  historyMaximum = 1;
  historySnapshot: TemplateRow | null = null;
  historyHtml = '';
  openHistory(row: TemplateRow): void {
    if (this.context === 'PLATFORM_MARKETING') return;
    this.historyRow = row;
    this.historyMaximum = Number(row['editor_published_version'] || 1);
    this.historyVersion = this.historyMaximum;
    this.historySnapshot = null;
    this.historyHtml = '';
    void this.loadHistory();
  }
  async loadHistory(): Promise<void> {
    if (this.context === 'PLATFORM_MARKETING') return;
    if (this.busy || !this.historyRow || !Number.isSafeInteger(this.historyVersion) || this.historyVersion < 1 || this.historyVersion > this.historyMaximum) return;
    const row = this.historyRow;
    const organization = this.organizationId;
    const version = this.historyVersion;
    this.busy = true; this.error = ''; this.historySnapshot = null; this.historyHtml = '';
    try {
      const snapshot = objectFromApi<TemplateRow>(await firstValueFrom(this.crm.getEmailTemplate(organization, 'email-version:' + this.id(row) + ':' + version)), 'email_template', 'template');
      if (organization !== this.organizationId || row !== this.historyRow || version !== this.historyVersion) return;
      this.historySnapshot = snapshot;
      this.historyHtml = sanitizeTemplateBody(emailActionHistoryPreview(String(snapshot['message'] || ''), snapshot['action_section']));
    } catch (error) { this.error = topLevelErrorMessage(error, 'Unable to load this published version.'); }
    finally { this.busy = false; this.changes?.markForCheck(); }
  }
  async restoreHistory(): Promise<void> {
    if (!this.historyRow || !this.historySnapshot || Number(this.historySnapshot['editor_published_version']) !== this.historyVersion) return;
    await this.lifecycle(this.historyRow, 'restore', this.historyVersion);
    if (!this.error) this.historyRow = null;
  }
  get visible(): TemplateRow[] {
    const search = this.search.toLowerCase().trim();
    return this.templates.filter(row => {
      if (this.context === 'PLATFORM_MARKETING') {
        const visibility = this.templateTab === 'Default Templates' ? 'system' : this.templateTab === 'Shared Platform Templates' ? 'platform' : 'private';
        return this.available(row) && row['visibility'] === visibility
          && (!this.category || row['editor_category'] === this.category)
          && (!search || [row['name'], row['description'], row['editor_category']].join(' ').toLowerCase().includes(search));
      }
      if (this.selectionMode && (!this.available(row) || this.category && String(row['editor_category'] || 'general-outreach') !== this.category)) return false;
      const owned = this.owned(row);
      const status = this.status(row);
      const matches = this.filter === 'All Templates' ? status !== 'archived' : this.filter === 'My Templates' ? owned && status !== 'archived'
        : this.filter === 'GiveAnywhere Templates' ? !owned
        : this.filter === 'AI Generated' ? row['editor_source'] === 'ai' && status !== 'archived'
        : this.filter === 'Drafts' ? owned && status === 'draft'
        : owned && status === 'archived';
      if (this.unifiedLibrary && (row['is_deleted'] === true || this.removedIds.has(this.id(row)) || status === 'archived' || (!owned && row['organization_id'] !== '00000000-0000-0000-0000-000000000000'))) return false;
      const kind = String(row['template_kind'] || (row['editor_json'] ? 'composed' : 'content'));
      const inTab = this.templateTab === 'My Templates' ? owned : this.templateTab === 'Classic Templates' ? kind === 'content' && row['organization_id'] === '00000000-0000-0000-0000-000000000000' : kind !== 'content' && row['organization_id'] === '00000000-0000-0000-0000-000000000000';
      return inTab && (this.unifiedLibrary || matches && (this.formatFilter === 'All formats' || (this.format(row) === this.formatFilter || this.formatFilter === 'Classic' && this.format(row) === 'HTML'))) && (!search || [row['name'], row['description'], row['editor_category']].join(' ').toLowerCase().includes(search));
    }).sort((left, right) => this.timestamp(right) - this.timestamp(left));
  }
  private timestamp(row: TemplateRow): number {
    const value = Date.parse(String(row['last_update'] || ''));
    return Number.isFinite(value) ? value : 0;
  }
  owned(row: TemplateRow): boolean { return row['organization_id'] === this.organizationId; }
  status(row: TemplateRow): string { return String(row['editor_status'] || (row['editor_json'] ? 'draft' : 'published')); }
  id(row: TemplateRow): string { return crmId(row, 'email_template_id', 'emailtemplateid', 'id'); }
  edit(row: TemplateRow): void {
    if (this.context === 'PLATFORM_MARKETING') return;
    if (!this.canManage || !this.owned(row) || this.status(row) === 'archived') return;
    void this.router.navigate([this.path('/crm/email-templates/edit'), this.id(row)]);
  }
  visualCopy(row: TemplateRow): void {
    if (this.context === 'PLATFORM_MARKETING') return;
    if (!this.canManage || this.busy) return;
    void this.router.navigate([this.path('/crm/email-templates/add')], { queryParams: { visual_from_id: this.id(row) } });
  }
  sharedStarter(row: TemplateRow): boolean {
    return !this.owned(row) && row['organization_id'] === '00000000-0000-0000-0000-000000000000'
      && ['design', 'content'].includes(String(row['template_kind'] || (row['editor_json'] ? 'composed' : 'content')));
  }
  async useTemplate(row: TemplateRow): Promise<void> {
    if (!this.sharedStarter(row)) return;
    await this.duplicate(row, true);
  }
  async duplicate(row: TemplateRow, openCopy = false): Promise<void> {
    if (this.context === 'PLATFORM_MARKETING') return;
    if (this.busy || !this.canManage) return;
    const names = new Set(this.templates.map(item => String(item['name']).toLowerCase()));
    const base = String(row['name'] || 'Email template').slice(0, 170);
    let name = base + ' (copy)';
    for (let index = 2; names.has(name.toLowerCase()); index++) name = `${base} (copy ${index})`;
    this.busy = true;
    this.error = '';
    try {
      const organization = this.organizationId;
      const response = await firstValueFrom(this.crm.saveEmailTemplate(organization, { name, duplicate_from_id: this.id(row) }));
      assertApiSuccess(response);
      if (organization !== this.organizationId || this.destroyed) return;
      this.changed.emit();
      if (openCopy) {
        const record = objectFromApi<TemplateRow>(response);
        const id = typeof response === 'string' ? response : String(record['email_template_id'] || record['id'] || record['data'] || '');
        if (!/^[a-zA-Z0-9_-]+$/.test(id)) throw new Error('The copy was created but no template ID was returned. Reload My Templates.');
        await this.router.navigate([this.path('/crm/email-templates/edit'), id]);
      }
    } catch (error) { this.error = topLevelErrorMessage(error, 'Unable to duplicate this template.'); }
    finally { this.busy = false; this.changes?.markForCheck(); }
  }
  async lifecycle(row: TemplateRow, operation: 'publish' | 'archive' | 'unarchive' | 'restore', version = 0): Promise<void> {
    if (this.context === 'PLATFORM_MARKETING') return;
    if (operation === 'archive' && !this.canRemove) return;
    if (this.busy || !this.canManage || !this.owned(row) || !row['editor_json']) return;
    if (!await confirmAction(`${operation === 'restore' ? 'Restore version ' + version + ' into a new draft of' : operation} “${row['name']}”?`, { cssClass: 'platform-dialog-accent-header' })) return;
    this.busy = true;
    this.error = '';
    try {
      await firstValueFrom(this.crm.updateEmailTemplate(this.organizationId, this.id(row), {
        editor_operation: operation, editor_revision: Number(row['editor_revision'] || 0), editor_restore_version: version,
      }));
      this.changed.emit();
    } catch (error) { this.error = topLevelErrorMessage(error, 'Unable to update this template. Reload if another editor saved changes.'); }
    finally { this.busy = false; this.changes?.markForCheck(); }
  }
  async preview(row: TemplateRow): Promise<void> {
    if (this.busy) return;
    const organization = this.organizationId;
    this.busy = true;
    this.error = '';
    try {
      const html = await this.previewContent(row, organization);
      if (organization !== this.organizationId || this.destroyed) return;
      this.previewRow = row;
      this.previewHtml = html;
      this.previewDevice = 'desktop';
      this.previewVisible = true;
    } catch (error) { this.error = topLevelErrorMessage(error, 'Unable to preview this template.'); }
    finally { this.busy = false; this.changes?.markForCheck(); }
  }

  selectTab(tab: string): void {
    this.templateTab = tab;
    this.pageSize = 4;
    this.filter = 'All Templates';
    // Search is deliberately preserved across tabs; no list request is needed.
  }

  setListView(list: boolean): void {
    this.listView = list;
    if (this.unifiedLibrary) {
      try { localStorage.setItem('operations-email-template-view', list ? 'list' : 'grid'); } catch { /* Preference is optional. */ }
    }
  }

  canPreview(row: TemplateRow): boolean {
    return !String(row['resource_id'] || '').trim() && row['template_type'] !== 'flyer';
  }

  requestRemove(row: TemplateRow): void {
    if (!this.unifiedLibrary || !this.canManage || !this.canRemove || this.busy || !this.owned(row) || row['organization_id'] === '00000000-0000-0000-0000-000000000000') return;
    this.error = '';
    this.removeRow = row;
  }

  async remove(): Promise<void> {
    if (this.context === 'PLATFORM_MARKETING') return;
    const row = this.removeRow;
    const organization = this.organizationId;
    if (!row || !this.unifiedLibrary || !this.canManage || !this.canRemove || !this.owned(row) || this.busy) return;
    this.busy = true;
    this.error = '';
    this.success = '';
    try {
      assertApiSuccess(await firstValueFrom(this.crm.updateEmailTemplate(organization, this.id(row), {
        editor_operation: 'remove_from_library', editor_revision: Number(row['editor_revision'] || 0),
      }).pipe(timeout(45_000))));
      if (organization !== this.organizationId || this.destroyed) return;
      this.removedIds.add(this.id(row));
      this.removeRow = null;
      this.success = `“${String(row['name'] || 'Email template')}” was removed from the library.`;
    this.profileId.set(this.organizationId);
      this.changed.emit();
    } catch (error) {
      if (organization === this.organizationId && !this.destroyed) this.error = topLevelErrorMessage(error, 'Unable to remove this template. Please try again.');
    } finally { this.busy = false; this.changes?.markForCheck(); }
  }

  ngOnChanges(): void {
    if (!this.unifiedLibrary) return;
    const organization = this.organizationId;
    const libraryContext = this.context + ':' + organization;
    if (this.thumbnailContext !== libraryContext) {
      this.thumbnailContext = libraryContext;
      if (this.selectionMode) { this.templateTab = this.templateTabs.includes(this.initialTab) ? this.initialTab : this.context === 'PLATFORM_MARKETING' ? 'Default Templates' : 'Designed Templates'; this.listView = false; }
      this.previewRow = null;
      this.previewCache.clear();
      this.thumbnails = {};
      this.removedIds.clear();
      this.removeRow = null;
      this.previewVisible = false;
      this.previewHtml = '';
      this.error = '';
      this.success = '';
      try { if (!this.selectionMode) this.listView = localStorage.getItem('operations-email-template-view') === 'list'; } catch { /* Use grid by default. */ }
    }
    // The send picker loads full documents only on Preview or Select.
    // Existing management thumbnail behavior is retained.
    if (this.selectionMode) return;
    const generation = ++this.previewGeneration;
    const pending = this.templates.filter(row => this.canPreview(row) && (this.owned(row) || row['organization_id'] === '00000000-0000-0000-0000-000000000000'));
    const renderNext = async (): Promise<void> => {
      while (pending.length && generation === this.previewGeneration && !this.destroyed) {
        const row = pending.shift()!;
        try {
          const html = await this.previewContent(row, organization);
          if (generation === this.previewGeneration && organization === this.organizationId && !this.destroyed) {
            this.thumbnails = { ...this.thumbnails, [this.id(row)]: html };
            this.changes?.markForCheck();
          }
        } catch { /* Keep the placeholder; Preview can retry a failed thumbnail. */ }
      }
    };
    void Promise.all([renderNext(), renderNext(), renderNext()]);
  }

  ngOnDestroy(): void { clearTimeout(this.searchTimer); this.destroyed = true; ++this.previewGeneration; }

  private previewContent(row: TemplateRow, organization: string): Promise<string> {
    const key = JSON.stringify([this.context, organization, this.id(row), row['editor_revision'], row['last_update']]);
    const cached = this.unifiedLibrary ? this.previewCache.get(key) : undefined;
    if (cached) return cached;
    const pending = this.loadPreviewContent(row, organization).then(html => {
      if (!html.trim()) throw new Error('The saved template has no preview content. Reload the template and try again.');
      return html;
    }).catch(error => {
      this.previewCache.delete(key);
      throw error;
    });
    if (this.unifiedLibrary) this.previewCache.set(key, pending);
    return pending;
  }

  private async loadPreviewContent(row: TemplateRow, organization: string): Promise<string> {
    if (this.context === 'PLATFORM_MARKETING') {
      if (!this.available(row) || !this.previewProvider) throw new Error('Marketing preview is unavailable.');
      return this.previewProvider(row);
    }
    let template = row;
    // Library responses may omit HTML stored in an artifact. Read the saved detail
    // before choosing the imported/classic renderer, including older summary rows.
    if (!row['editor_json'] && row['editor_source'] !== 'system-design' && !String(row['message'] || '').trim()) {
      const response = await firstValueFrom(this.crm.getEmailTemplate(organization, this.id(row)));
      const saved = objectFromApi<TemplateRow>(assertApiSuccess(response), 'email_template', 'template');
      template = { ...row, ...saved };
    }
    if (template['editor_source'] !== 'system-design'
      && (String(template['import_source'] || '').trim() || String(template['html_document_key'] || '').trim())
      && !String(template['editor_json'] || '').trim()) {
      return String(template['message'] || '');
    }
    const response = await firstValueFrom(this.crm.previewEmailTemplateHtml(organization, {
      hide_top_banner: template['hide_top_banner'] === true,
      action_section: template['action_section'],
      ...(template['editor_source'] === 'system-design' ? { design_preview_id: this.id(template), owner_account_id: organization }
        : template['editor_json'] ? { editor_json: template['editor_json'] } : {}),
    }));
    const result = objectFromApi<TemplateRow>(assertApiSuccess(response));
    return sanitizeTemplateBody(String(result['template_html'] || '')
      .replaceAll('[SIGNATURE]', '')
      .replaceAll('[MESSAGE]', String(template['message'] || ''))
      .replaceAll('[ACTIONS]', String(result['action_html'] || '')));
  }

  restoreLatest(row: TemplateRow): void {
    const version = Number(row['editor_published_version'] || 0);
    if (version > 0) void this.lifecycle(row, 'restore', version);
  }
}
