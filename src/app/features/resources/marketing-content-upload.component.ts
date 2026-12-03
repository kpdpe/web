import { EmailPreviewPipe } from '../../shared/ui/email-preview.pipe';
import { Component, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { ResourceAttachmentComponent } from './resource-attachment.component';
import {
  blankResource,
  EditableResource,
  ResourcePublishingService,
} from '../../core/resource-center/resource-publishing.service';

@Component({
  selector: 'app-marketing-content-upload',
  imports: [EmailPreviewPipe,FormsModule, ButtonModule, TextBoxModule, DialogModule, ResourceAttachmentComponent],
  templateUrl: './marketing-content-upload.component.html',
  styleUrl: './marketing-content-upload.component.css',
})
export class MarketingContentUploadComponent {
  private readonly publishing = inject(ResourcePublishingService);
  readonly landingPage = input(false);
  readonly saved = output<EditableResource>();
  readonly cancelled = output<void>();
  readonly busy = signal(false);
  readonly error = signal('');
  readonly progress = signal('');
  readonly html = signal('');
  draft = { ...blankResource(), type: 'marketing', visibility: 'marketing_email' as const };
  filename = '';
  size = 0;

  async upload(file: File): Promise<void> {
    if (this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    try {
      const asset = await this.publishing.uploadNewsletter(
        file,
        (message) => this.progress.set(message),
        'marketing',
      );
      this.draft.html_document_id = asset.document_id;
      this.draft.html_url = asset.url;
      this.filename = file.name;
      this.size = file.size;
      if (!this.draft.title.trim())
        this.draft.title = file.name
          .replace(/\.[^.]+$/, '')
          .replace(/[-_]+/g, ' ')
          .slice(0, 200);
      this.html.set(await file.text());
    } catch (error: any) {
      this.error.set(error?.error?.Message || error?.error?.message || error?.message || 'We could not upload this file. Please try again.');
    } finally {
      this.busy.set(false);
      this.progress.set('');
    }
  }
  remove(): void {
    if (this.busy()) return;
    this.draft.html_document_id = '';
    this.draft.html_url = '';
    this.filename = '';
    this.size = 0;
    this.html.set('');
  }
  async save(): Promise<void> {
    if (this.busy() || !this.draft.title.trim() || !this.draft.html_document_id) return;
    this.busy.set(true);
    this.error.set('');
    try {
      // Retain the ID if a later read fails, so retry updates instead of creating a duplicate.
      this.draft.content_id = await this.publishing.save(this.draft);
      const content = await this.publishing.get(this.draft.content_id);
      this.saved.emit(content);
    } catch (error: any) {
      this.error.set(
        error?.error?.Message ||
          error?.message ||
          'We could not save your email design. Please try again.',
      );
    } finally {
      this.busy.set(false);
    }
  }
}

