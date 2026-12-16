import { CrmFieldErrorDirective } from '../../shared/forms/crm-field-error.directive';
import { Component, Input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { createTemplateAction, selectTemplateAction } from './crm-template-action';

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-crm-template-action-fields',
  imports: [CrmFieldErrorDirective, ReactiveFormsModule, TextBoxModule, DropDownListModule],
  templateUrl: './crm-template-action-fields.component.html',
  styleUrl: './crm-template-action-fields.component.css',
})
export class CrmTemplateActionFieldsComponent {
  @Input({ required: true }) action!: ReturnType<typeof createTemplateAction>;
  @Input() options: readonly Record<string, unknown>[] = [];
  @Input() flyer = false;
  @Input() disabled = false;
  readonly actionFields = { text: 'name', value: 'action_id' };

  get urlReadOnly(): boolean {
    if (this.disabled) return true;
    const controls = this.action.controls;
    if (!controls.trackable.value) return false;
    const option = this.options.find(item => item['action_id'] === controls.action_id.value);
    return option?.['name'] !== 'Custom';
  }

  select(id: unknown): void {
    if (!this.disabled) selectTemplateAction(this.action, this.options, id);
  }
}
