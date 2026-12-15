import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';

@Component({
  selector: 'app-email-workflow-actions',
  imports: [ButtonModule],
  templateUrl: './email-workflow-actions.component.html',
  styleUrl: './email-workflow-actions.component.css',
})
export class EmailWorkflowActionsComponent {
  @Input() disabled = false;
  @Input() saving = false;
  @Input() saveDisabled = false;
  @Input() nextDisabled = false;
  @Input() submitForm = false;
  @Input() nextLabel = 'Continue to review';
  @Input() nextIcon = 'bi bi-arrow-right';
  @Input() describedBy: string | null = null;
  @Output() previous = new EventEmitter<void>();
  @Output() saveDraft = new EventEmitter<void>();
  @Output() advance = new EventEmitter<void>();

  continueWorkflow(): void {
    // Let a containing CRM form handle its native submit event.
    if (!this.submitForm && !this.disabled && !this.saving && !this.nextDisabled) this.advance.emit();
  }
}
