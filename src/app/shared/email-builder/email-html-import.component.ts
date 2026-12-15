import { ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, OnDestroy, Output, inject } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule, UploaderModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { SelectedEventArgs } from '@syncfusion/ej2-inputs';
import { firstValueFrom, timeout } from 'rxjs';
import { CrmService, objectFromApi } from '../../features/crm/crm.service';
import { topLevelErrorMessage } from '../../core/api/api-error';
import { EmailPreviewPipe } from '../ui/email-preview.pipe';
import { EmailDocument, validateEmail } from './email-document';

export interface AcceptedEmailImport {
  name: string;
  category: string;
  source: string;
  sessionId: string;
  html: string;
  document: EmailDocument | null;
  previewAssets: Record<string, string>;
}

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-email-html-import',
  imports: [ButtonModule, TextBoxModule, UploaderModule, DropDownListModule, DialogModule, EmailPreviewPipe],
  templateUrl: './email-html-import.component.html',
  styleUrl: './email-html-import.component.css',
})
export class EmailHtmlImportComponent implements OnChanges, OnDestroy {
  @Input() context: 'NONPROFIT_CRM' | 'PLATFORM_MARKETING' = 'NONPROFIT_CRM';
  @Input() invocation: 'template' | 'draft' = 'template';
  @Input() acceptHandler?: (value: AcceptedEmailImport) => Promise<boolean>;
  @Input() commandProvider?: (command: object) => Promise<Record<string, unknown>>;
  @Input() allowedSources: readonly string[] = ['html_paste', 'html_upload', 'zip_upload', 'url_import'];
  @Input() maximumFileBytes = 2 * 1024 * 1024;
  @Input({ required: true }) organizationId = '';
  @Input() categories: string[] = [];
  @Input() canConvert = false;
  @Output() accepted = new EventEmitter<AcceptedEmailImport>();
  @Output() closed = new EventEmitter<void>();
  private readonly crm = inject(CrmService);
  private readonly changes = inject(ChangeDetectorRef, { optional: true });
  private readonly allMethods = [
    { id: 'html_paste', title: 'Paste HTML', icon: 'bi bi-code-slash', description: 'Paste your existing HTML source code.' },
    { id: 'html_upload', title: 'Upload HTML', icon: 'bi bi-upload', description: 'Upload an .html or .htm file.' },
    { id: 'zip_upload', title: 'Import ZIP', icon: 'bi bi-file-earmark-zip', description: 'Upload HTML and supporting images.' },
    { id: 'url_import', title: 'Import from URL', icon: 'bi bi-link-45deg', description: 'Import a publicly hosted HTTPS email.' },
  ];
  get methods() { return this.allMethods.filter(method => this.allowedSources.includes(method.id)); }
  source = 'html_paste';
  get sourceLabel(): string { return this.methods.find(method => method.id === this.source)?.title || 'HTML'; }
  name = '';
  category = 'general-outreach';
  html = '';
  url = '';
  filename = '';
  fileBytes = 0;
  fileBase64 = '';
  entryPath = '';
  candidates: string[] = [];
  preview = '';
  originalPreview = '';
  warnings: string[] = [];
  error = '';
  progress = '';
  assetCount = 0;
  jobId = '';
  private requestId = '';
  private requestFingerprint = '';
  busy = false;
  mobile = false;
  showSource = false;
  converted: EmailDocument | null = null;
  private sessionId = '';
  private sessionOrganization = '';
  private generation = 0;
  private destroyed = false;

  ngOnChanges(): void { this.generation++; void this.discardSession(); }
  ngOnDestroy(): void { this.destroyed = true; this.generation++; void this.discardSession(); }
  choose(source: string): void {
    if (this.busy || !this.allowedSources.includes(source)) return;
    this.source = source;
    this.fileBase64 = ''; this.filename = ''; this.fileBytes = 0;
    this.candidates = []; this.entryPath = ''; this.error = '';
  }
  async fileSelected(event: SelectedEventArgs): Promise<void> {
    event.cancel = true;
    const file = event.filesData[0]?.rawFile;
    if (!(file instanceof File)) return;
    const maximum = this.source === 'zip_upload' ? 4 * 1024 * 1024 : this.maximumFileBytes;
    if (file.size > maximum) { this.error = `Choose a file of at most ${maximum < 1024 * 1024 ? Math.floor(maximum / 1000) + ' KB' : maximum / 1024 / 1024 + ' MB'}.`; return; }
    const generation = this.generation;
    this.busy = true; this.error = '';
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      let binary = '';
      for (let offset = 0; offset < bytes.length; offset += 8192)
        binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
      if (generation !== this.generation || this.destroyed) return;
      this.fileBase64 = btoa(binary); this.filename = file.name; this.fileBytes = file.size;
      this.candidates = []; this.entryPath = '';
      if (!this.name) this.name = file.name.replace(/\.(html?|zip)$/i, '');
    } catch { this.error = 'The selected file could not be read.'; }
    finally { this.busy = false; if (!this.destroyed) this.changes?.markForCheck(); }
  }
  removeFile(): void { this.fileBase64 = ''; this.filename = ''; this.fileBytes = 0; this.candidates = []; this.entryPath = ''; }
  private async command(value: object, organization = this.organizationId): Promise<Record<string, unknown>> {
    if (this.context === 'PLATFORM_MARKETING') {
      if (!this.commandProvider) throw new Error('Marketing import is unavailable.');
      return this.commandProvider(value);
    }
    const response = await firstValueFrom(this.crm.previewEmailTemplateHtml(organization, { import: value }).pipe(timeout(25000)));
    return objectFromApi<Record<string, unknown>>(response);
  }
  async importPreview(): Promise<void> {
    if (this.busy || !this.organizationId || !this.allowedSources.includes(this.source)) return;
    if (this.invocation === 'template' && (!this.name.trim() || !this.categories.includes(this.category))) { this.error = 'Enter a template name and select an existing category.'; return; }
    this.busy = true; this.error = '';
    const generation = this.generation;
    const organization = this.organizationId;
    try {
      this.progress = 'Uploading and validating your design…';
      const input = { source: this.source,
        ...(this.source === 'html_paste' ? { html: this.html } : {}),
        ...(this.source === 'url_import' ? { url: this.url } : {}),
        ...(['html_upload', 'zip_upload'].includes(this.source) ? {
          filename: this.filename, file_base64: this.fileBase64, entry_path: this.entryPath,
        } : {}),
      };
      const fingerprint = JSON.stringify({ organization, input });
      if (fingerprint !== this.requestFingerprint || this.sessionId) {
        await this.discardSession();
        this.requestId = crypto.randomUUID().replaceAll('-', '');
        this.requestFingerprint = fingerprint;
      }
      let result = await this.command({ action: 'preview', request_id: this.requestId, input }, organization);
      this.jobId = String(result['job_id'] || '');
      this.sessionOrganization = organization;
      const deadline = Date.now() + 240000;
      while (result['job_id'] && !result['session_id'] && !Array.isArray(result['candidates'])) {
        if (generation !== this.generation || this.destroyed) {
          await this.command({ action: 'cancel-job', job_id: this.jobId }, organization);
          this.jobId = '';
          return;
        }
        const state = String(result['status'] || 'Processing');
        const stages: Record<string, string> = {
          PendingUpload: 'Preparing your upload…', Uploaded: 'Upload saved. Waiting for processing…',
          Validating: 'Validating the uploaded file…', Processing: 'Processing HTML and associated assets…',
          ValidatingDelivery: 'Saving your artifacts and verifying secure delivery…',
        };
        this.progress = stages[state] || 'Preparing your email editor…';
        this.changes?.markForCheck();
        if (state === 'Failed') throw new Error('Import failed during ' + String(result['failed_stage'] || 'processing') + '. Your source is retained. You can retry.');
        if (state === 'Cancelled') return;
        if (Date.now() >= deadline) throw new Error('Processing is taking longer than expected. Retry to resume this import without creating a duplicate.');
        await new Promise(resolve => setTimeout(resolve, 2000));
        if (generation !== this.generation || this.destroyed) return;
        result = await this.command({ action: 'status', job_id: this.jobId }, organization);
      }
      this.jobId = '';
      this.assetCount = Array.isArray(result['assets']) ? result['assets'].length : 0;
      this.progress = this.context === 'PLATFORM_MARKETING' ? 'HTML checked. Review the sanitized preview before continuing.' : 'Import complete. Your artifacts and delivery have been verified.';
      const session = String(result['session_id'] || '');
      if (generation !== this.generation || this.destroyed) {
        if (session) await this.command({ action: 'cancel', session_id: session }, organization);
        return;
      }
      if (Array.isArray(result['candidates'])) { this.candidates = result['candidates'].map(String); return; }
      if (!session || !result['html']) throw new Error('The import did not return a validated preview.');
      this.sessionId = session; this.sessionOrganization = organization;
      this.html = String(result['html']); this.preview = String(result['template_html']); this.originalPreview = this.preview;
      this.warnings = Array.isArray(result['warnings']) ? result['warnings'].map(String) : [];
      this.converted = null;
    } catch (error) { this.error = topLevelErrorMessage(error, 'We could not import this design. Check the file or public HTTPS URL.'); }
    finally { this.busy = false; if (!this.destroyed) this.changes?.markForCheck(); }
  }
  async convert(): Promise<void> {
    if (this.busy || !this.canConvert || !this.sessionId) return;
    this.busy = true; this.error = '';
    const generation = this.generation;
    try {
      const result = await this.command({ action: 'convert', session_id: this.sessionId, html: this.html });
      if (generation !== this.generation || this.destroyed) return;
      const document = JSON.parse(String(result['editor_json'])) as EmailDocument;
      const error = validateEmail(document);
      if (error) throw new Error(error);
      this.converted = document; this.preview = String(result['template_html']);
      this.warnings = Array.isArray(result['warnings']) ? result['warnings'].map(String) : [];
    } catch (error) { this.error = topLevelErrorMessage(error, 'This design could not be converted. Keep Original HTML to preserve it.'); }
    finally { this.busy = false; if (!this.destroyed) this.changes?.markForCheck(); }
  }
  keepOriginal(): void { this.converted = null; this.preview = this.originalPreview; }
  async accept(): Promise<void> {
    if (this.busy || !this.sessionId) return;
    const sessionId = this.sessionId;
    const generation = this.generation;
    const originalImages = Array.from(new DOMParser().parseFromString(this.html, 'text/html').querySelectorAll('img[src]'));
    const previewImages = Array.from(new DOMParser().parseFromString(this.originalPreview, 'text/html').querySelectorAll('img[src]'));
    const previewAssets: Record<string, string> = {};
    originalImages.forEach((image, index) => {
      const placeholder = image.getAttribute('src') || '';
      const dataUrl = previewImages[index]?.getAttribute('src') || '';
      if (/^https:\/\/email-import\.invalid\/[a-f0-9]{64}\.png$/.test(placeholder) && /^data:image\/png;base64,[a-zA-Z0-9+/=]+$/.test(dataUrl))
        previewAssets[placeholder] = dataUrl;
    });
    const value = { name: this.name.trim(), category: this.category, source: this.source,
      sessionId, html: this.html, document: this.converted, previewAssets };
    this.busy = true; this.error = '';
    try {
      if (this.acceptHandler && !await this.acceptHandler(value)) return;
      if (this.destroyed || generation !== this.generation) return;
      this.sessionId = '';
      this.accepted.emit(value);
    } catch (error) { this.error = topLevelErrorMessage(error, 'Unable to apply this import. Your existing content is preserved. Retry or cancel.'); }
    finally { this.busy = false; if (!this.destroyed) this.changes?.markForCheck(); }
  }
  back(): void { if (!this.busy) { this.preview = ''; this.converted = null; void this.discardSession(); } }
  async cancel(): Promise<void> {
    if (this.busy && !this.jobId) return;
    this.generation++;
    await this.discardSession();
    this.closed.emit();
  }
  private async discardSession(): Promise<void> {
    this.requestFingerprint = '';
    if (this.jobId) {
      const job = this.jobId;
      this.jobId = '';
      try { await this.command({ action: 'cancel-job', job_id: job }, this.sessionOrganization); }
      catch { /* Retained job status remains available for recovery. */ }
    }
    const session = this.sessionId, organization = this.sessionOrganization;
    this.sessionId = '';
    if (session) {
      try { await this.command({ action: 'cancel', session_id: session }, organization); }
      catch { /* Server expiry and S3 lifecycle handle interrupted cancellation. */ }
    }
  }
}
