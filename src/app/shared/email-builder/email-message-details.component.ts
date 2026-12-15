import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';

@Component({
  selector: 'app-email-message-details',
  imports: [ButtonModule],
  templateUrl: './email-message-details.component.html',
  styleUrl: './email-message-details.component.css',
})
export class EmailMessageDetailsComponent {
  @Input() expanded = true;
  @Input() sender = '';
  @Input() subject: string | null | undefined = '';
  @Input() fieldsId = 'send-detail-fields';
  @Output() expandedChange = new EventEmitter<boolean>();
}
