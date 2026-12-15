import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { EmailPreviewPipe } from '../ui/email-preview.pipe';

@Component({
  selector: 'app-email-content-preview',
  imports: [DialogModule, EmailPreviewPipe],
  templateUrl: './email-content-preview.component.html',
  styleUrl: './email-content-preview.component.css',
})
export class EmailContentPreviewComponent {
  @Input() html = '';
  @Input() loading = false;
  @Input() error = '';
  @Input() imported = false;
  @Output() closed = new EventEmitter<void>();
}
