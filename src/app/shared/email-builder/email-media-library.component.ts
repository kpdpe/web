import { CrmFieldErrorDirective } from '../forms/crm-field-error.directive';
import { Component, ChangeDetectorRef, DestroyRef, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { appEnvironment } from '../../core/config/app-environment';
import { ImageFieldComponent } from '../image-field/image-field.component';
import { confirmAction } from '../ui/confirm-action';
import { EmailMediaAdapter, EmailMediaItem, EmailMediaService, validEmailMedia, validateMediaFile } from './email-media.service';

@Component({
  host: { 'data-crm-error-scope': '' }, selector: 'app-email-media-library', imports: [CrmFieldErrorDirective, FormsModule, ButtonModule, TextBoxModule, DialogModule, ImageFieldComponent],
  templateUrl: './email-media-library.component.html', styleUrl: './email-media-library.component.css' })
export class EmailMediaLibraryComponent implements OnInit {
  @Input() disabled = false;
  @Input() context: 'NONPROFIT_CRM' | 'PLATFORM_MARKETING' = 'NONPROFIT_CRM';
  @Input() adapter?: EmailMediaAdapter;
  @Input() contextEnabled = false;
  @Output() selected = new EventEmitter<EmailMediaItem>();
  @Output() closed = new EventEmitter<void>();
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly sessions = inject(AuthSessionService);
  private readonly service = inject(EmailMediaService);
  private readonly destroy = inject(DestroyRef);
  private actor = '';
  private organization = '';
  private reader?: FileReader;
  private base64 = '';
  private contentType = '';
  items: EmailMediaItem[] = []; cursor = ''; filter = ''; loading = false; uploading = false; archiving = '';
  error = ''; uploadError = ''; preview = ''; name = '';
  get allowed(): boolean {
    const session = this.sessions.session();
    if (this.context === 'PLATFORM_MARKETING') return !this.disabled && this.contextEnabled && !!this.adapter && !!session && session.accountId === this.actor;
    return !this.disabled && !!session && session.accountId === this.actor && organizationIdFor(session) === this.organization
      && appEnvironment.emailMediaOrganizations?.includes(this.organization) === true;
  }
  get visibleItems(): EmailMediaItem[] { return this.items.filter(item => item.name.toLowerCase().includes(this.filter.toLowerCase())); }
  ngOnInit(): void {
    const session = this.sessions.session();
    this.actor = session?.accountId || ''; this.organization = session ? organizationIdFor(session) : '';
    this.destroy.onDestroy(() => this.reader?.abort());
    if (this.allowed) this.load(); else this.error = this.context === 'PLATFORM_MARKETING' ? 'The marketing media library is unavailable.' : 'The media library is not enabled for this organization.';
  }
  load(next = false): void {
    if (!this.allowed || this.loading || this.uploading || this.archiving) return;
    const cursor = next ? this.cursor : '';
    this.loading = true; this.error = '';
    (this.context === 'PLATFORM_MARKETING' ? this.adapter!.list(cursor) : this.service.list(this.organization, cursor)).pipe(takeUntilDestroyed(this.destroy)).subscribe({
      next: page => { this.changeDetector.markForCheck();
        if (!this.allowed) { this.items = []; this.loading = false; return; }
        this.items = (page.items || []).filter(validEmailMedia); this.cursor = page.cursor || ''; this.loading = false;
      }, error: () => { this.changeDetector.markForCheck(); this.loading = false; this.error = 'Images could not be loaded. Please retry.'; },
    });
  }
  chooseFile(file: File): void {
    if (!this.allowed || this.uploading) return;
    this.reader?.abort(); this.base64 = ''; this.preview = '';
    const error = validateMediaFile(file);
    if (error) { this.uploadError = error; return; }
    this.uploadError = '';
    this.reader = new FileReader();
    this.reader.onerror = () => { this.changeDetector.markForCheck(); this.uploadError = 'The selected file could not be read.'; };
    this.reader.onload = () => { this.changeDetector.markForCheck();
      if (!this.allowed) return;
      this.preview = String(this.reader?.result || ''); this.base64 = this.preview.split(',')[1] || '';
      this.name = file.name; this.contentType = file.type;
    };
    this.reader.readAsDataURL(file);
  }
  clearFile(): void {
    if (this.uploading) return;
    this.reader?.abort(); this.preview = ''; this.base64 = ''; this.name = ''; this.uploadError = '';
  }
  upload(): void {
    if (!this.allowed || this.uploading || !this.base64 || !this.name.trim()) return;
    this.uploading = true; this.uploadError = '';
    (this.context === 'PLATFORM_MARKETING' ? this.adapter!.upload(this.name.trim(), this.contentType, this.base64) : this.service.upload(this.organization, this.name.trim(), this.contentType, this.base64)).pipe(takeUntilDestroyed(this.destroy)).subscribe({
      next: item => { this.changeDetector.markForCheck();
        this.uploading = false;
        if (!this.allowed) return;
        if (!validEmailMedia(item)) { this.uploadError = 'The server returned invalid media metadata. Reload the library.'; return; }
        this.items = [item, ...this.items.filter(existing => existing.id !== item.id)]; this.clearFile();
      }, error: () => { this.changeDetector.markForCheck(); this.uploading = false; this.uploadError = 'Upload failed. The selected file is retained for retry. PNG/JPEG only, up to 3 MiB and 12 megapixels.'; },
    });
  }
  choose(item: EmailMediaItem): void { if (this.allowed && validEmailMedia(item)) { this.selected.emit(item); this.closed.emit(); } }
  async archive(item: EmailMediaItem): Promise<void> {
    if (!this.allowed || this.archiving || this.uploading || !validEmailMedia(item)) return;
    if (!await confirmAction('Archive ' + item.name + '? It will be hidden from this library. Existing emails keep their image.', { cssClass: 'platform-dialog-accent-header' })) return;
    if (!this.allowed || this.archiving) return;
    this.archiving = item.id; this.error = '';
    (this.context === 'PLATFORM_MARKETING' ? this.adapter!.archive(item) : this.service.archive(this.organization, item)).pipe(takeUntilDestroyed(this.destroy)).subscribe({
      next: () => { this.changeDetector.markForCheck(); this.archiving = ''; if (this.allowed) this.items = this.items.filter(existing => existing.id !== item.id); },
      error: () => { this.changeDetector.markForCheck(); this.archiving = ''; this.error = 'The image changed or could not be archived. Reload and retry.'; },
    });
  }
}
