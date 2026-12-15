import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';

@Component({
  selector: 'app-email-review-summary',
  imports: [ButtonModule],
  templateUrl: './email-review-summary.component.html',
  styleUrl: './email-review-summary.component.css',
})
export class EmailReviewSummaryComponent {
  @Input() format = '';
  @Input() sender = '';
  @Input() address = '';
  @Input() subject: string | null | undefined = '';
  @Input() name: string | null | undefined = '';
  @Input() audience = '';
  @Input() disabled = false;
  @Input() editable = true;
  @Output() editEmail = new EventEmitter<void>();
  @Output() editRecipients = new EventEmitter<void>();
}
