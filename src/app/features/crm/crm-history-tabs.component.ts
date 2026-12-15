import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-crm-history-tabs',
  imports: [ButtonModule],
  templateUrl: './crm-history-tabs.component.html',
  styleUrl: './crm-history-tabs.component.css',
})
export class CrmHistoryTabsComponent {
  @Input() activeView = 'scheduled';
  @Input() label = 'Message history';
  @Output() viewChange = new EventEmitter<'scheduled' | 'sent'>();
}
