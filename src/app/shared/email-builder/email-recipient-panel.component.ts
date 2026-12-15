import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule, RadioButtonModule } from '@syncfusion/ej2-angular-buttons';

@Component({
  selector: 'app-email-recipient-panel',
  imports: [ReactiveFormsModule, ButtonModule, RadioButtonModule],
  templateUrl: './email-recipient-panel.component.html',
  styleUrl: './email-recipient-panel.component.css',
})
export class EmailRecipientPanelComponent {
  @Input({ required: true }) control!: FormControl;
  @Input() modes: readonly Record<string, unknown>[] = [];
  @Input() summary = 'No recipients selected · Choose recipients before delivery';
  @Input() expanded = true;
  @Input() disabled = false;
  @Input() showModes = true;
  @Input() panelId = 'email-recipient-fields';
  @Output() expandedChange = new EventEmitter<boolean>();
  @Output() modeSelected = new EventEmitter<string>();
  description(mode: Record<string, unknown>): string {
    return String(
      mode['description'] ||
        (mode['id'] === 'all'
          ? 'Reach everyone eligible to receive emails, including contacts without a group.'
          : mode['id'] === 'individual' || mode['id'] === 'contacts'
            ? 'Choose specific people from your CRM.'
            : 'Choose one or more contact groups.'),
    );
  }
  select(value: unknown): void {
    if (!this.disabled && this.modes.some((mode) => mode['id'] === value))
      this.modeSelected.emit(String(value));
  }
}
