import { Component, Input } from '@angular/core';
@Component({
  selector: 'app-crm-feedback',
  templateUrl: './crm-feedback.component.html',
  styleUrl: './crm-feedback.component.css',
})
export class CrmFeedbackComponent {
  @Input() message = '';
  @Input() tone: 'info' | 'error' = 'info';
  @Input() busy = false;
}
