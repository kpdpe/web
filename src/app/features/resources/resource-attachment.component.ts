import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnChanges,
  SimpleChanges,
  signal,
} from '@angular/core';
import { UploaderModule } from '@syncfusion/ej2-angular-inputs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import type { SelectedEventArgs } from '@syncfusion/ej2-inputs';

export type AttachmentKind = 'html' | 'pdf' | 'cover' | 'video';

@Component({
  selector: 'app-resource-attachment',
  imports: [UploaderModule, ButtonModule],
  templateUrl: './resource-attachment.component.html',
  styleUrl: './resource-attachment.component.css',
})
export class ResourceAttachmentComponent implements OnChanges {
  @Input() kind: AttachmentKind = 'html';
  @Input() title = '';
  @Input() help = '';
  @Input() extensions = '';
  @Input() buttonLabel = 'Upload file';
  @Input() maxBytes = 3 * 1024 * 1024;
  @Input() url = '';
  @Input() filename = '';
  @Input() size?: number;
  @Input() disabled = false;
  @Input() progress = '';
  @Input() error = '';
  @Input() resourceKey = '';
  @Output() selectedFile = new EventEmitter<File>();
  @Output() removed = new EventEmitter<void>();
  readonly validationError = signal('');
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['url'] || changes['resourceKey']) this.validationError.set('');
  }
  select(event: SelectedEventArgs): void {
    // Our authenticated JSON API owns the upload; do not submit a second multipart request.
    event.cancel = true;
    if (this.disabled) return;
    this.validationError.set('');
    const selected = event.filesData[0];
    if (!selected) return;
    const extension = '.' + selected.name.split('.').pop()?.toLowerCase();
    if (!this.extensions.split(',').includes(extension)) {
      this.validationError.set('Choose a supported file type: ' + this.extensions);
      return;
    }
    if (selected.size < 1 || selected.size > this.maxBytes) {
      this.validationError.set(
        `Choose a file between 1 byte and ${this.maxBytes / 1024 / 1024} MiB.`,
      );
      return;
    }
    if (!(selected.rawFile instanceof Blob)) {
      this.validationError.set('The file could not be read. Please select it again.');
      return;
    }
    this.selectedFile.emit(
      new File([selected.rawFile], selected.name, { type: selected.rawFile.type }),
    );
  }
  storedName(): string {
    try {
      return decodeURIComponent(new URL(this.url).pathname.split('/').pop() || '') || this.title;
    } catch {
      return this.title;
    }
  }
  fileSize(): string {
    return this.size! < 1024 * 1024
      ? `${Math.max(1, Math.round(this.size! / 1024))} KB`
      : `${(this.size! / 1024 / 1024).toFixed(1)} MiB`;
  }
}
