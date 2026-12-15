import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DialogModule } from '@syncfusion/ej2-angular-popups';

export type EmailCreationMode = 'visual' | 'classic' | 'ai' | 'gallery' | 'import' | 'content';

@Component({
  selector: 'app-email-creation-dialog',
  imports: [ButtonModule, DialogModule],
  templateUrl: './email-creation-dialog.component.html',
  styleUrl: './email-creation-dialog.component.css',
})
export class EmailCreationDialogComponent {
  @Input() open = false;
  @Input() title = 'Create Email Template';
  @Input() disabled = false;
  @Input() modes: readonly EmailCreationMode[] = ['ai', 'gallery', 'visual', 'import', 'classic'];
  @Input() allowExistingContent = false;
  @Input() importDescription = 'Bring your own design using pasted HTML, a file, ZIP or URL.';
  @Output() selected = new EventEmitter<EmailCreationMode>();
  @Output() closed = new EventEmitter<void>();

  available(mode: EmailCreationMode): boolean {
    return mode === 'content' ? this.allowExistingContent : this.modes.includes(mode);
  }

  chooseCreation(mode: EmailCreationMode): void {
    if (!this.open || this.disabled || !this.available(mode)) return;
    this.closed.emit();
    this.selected.emit(mode);
  }
}
