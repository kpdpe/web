import { Component, ElementRef, ViewChild, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
export const EMAIL_WORKFLOW_STEPS = [
  { key: 'setup', label: 'Get started' },
  { key: 'customize', label: 'Create your message' },
  { key: 'review', label: 'Review & send' },
] as const;
@Component({
  selector: 'app-email-workflow-progress',
  imports: [ButtonModule],
  templateUrl: './email-workflow-progress.component.html',
  styleUrl: './email-workflow-progress.component.css',
})
export class EmailWorkflowProgressComponent {
  @ViewChild('heading') private heading?: ElementRef<HTMLElement>;
  @Input() status = '';
  @Input() recipientsStep = false;
  @Input() showProgress = true;
  @Input() setupTitle = 'Create an email';
  focusHeading(): void { this.heading?.nativeElement.focus(); }
  readonly steps = EMAIL_WORKFLOW_STEPS;
  @Input() currentIndex = 0;
  @Input() disabled = false;
  @Input() activation = false;
  @Output() stepSelected = new EventEmitter<'setup' | 'customize' | 'review'>();
  selectStep(index: number): void {
    if (!this.disabled && index >= 0 && index <= this.currentIndex && this.steps[index])
      this.stepSelected.emit(this.steps[index].key);
  }
}
