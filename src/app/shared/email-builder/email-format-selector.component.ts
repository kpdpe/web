import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule, RadioButtonModule } from '@syncfusion/ej2-angular-buttons';

export type EmailEditorFormat = 'classic' | 'designed';

@Component({
  selector: 'app-email-format-selector',
  imports: [ButtonModule, RadioButtonModule],
  templateUrl: './email-format-selector.component.html',
  styleUrl: './email-format-selector.component.css',
})
export class EmailFormatSelectorComponent {
  readonly formats = ['classic', 'designed'] as const;
  @Input() canImport = false;
  @Input() canChangeTemplate = false;
  @Input() busy = false;
  @Input() saving = false;
  @Output() importHtml = new EventEmitter<void>();
  @Output() previewEmail = new EventEmitter<void>();
  @Output() changeTemplate = new EventEmitter<void>();
  @Input() designed = false;
  @Input() imported = false;
  @Input() classicEnabled = false;
  @Input() designedEnabled = false;
  @Input() showNote = false;
  @Output() formatSelected = new EventEmitter<EmailEditorFormat>();

  get current(): EmailEditorFormat { return this.designed || this.imported ? 'designed' : 'classic'; }

  available(format: EmailEditorFormat): boolean {
    return !this.imported && (format === 'classic' ? this.classicEnabled : this.designedEnabled);
  }

  select(format: EmailEditorFormat): void {
    if (this.current !== format && this.available(format)) this.formatSelected.emit(format);
  }
}
