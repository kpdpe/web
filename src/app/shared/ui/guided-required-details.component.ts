import { parseDate } from '../forms/value-conversion';
import { Component, Input, OnChanges, SimpleChanges, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { TextBoxModule, NumericTextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule, MultiSelectModule } from '@syncfusion/ej2-angular-dropdowns';
import { DatePickerModule, DateTimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { GuidedDetailField, guidedDetailFields } from './guided-required-details';

@Component({
  selector: 'app-guided-required-details',
  imports: [ReactiveFormsModule, TextBoxModule, NumericTextBoxModule, DropDownListModule, MultiSelectModule, DatePickerModule, DateTimePickerModule, SwitchModule],
  templateUrl: './guided-required-details.component.html',
  styleUrl: './guided-required-details.component.css',
})
export class GuidedRequiredDetailsComponent implements OnChanges {
  @Input({ required: true }) data!: Record<string, unknown>;
  @Input() busy = false;
  readonly form = inject(FormBuilder).record({});
  fields: GuidedDetailField[] = [];
  readonly optionFields = { text: 'label', value: 'value' };
  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['data']) return;
    const previous = this.form.getRawValue();
    for (const name of Object.keys(this.form.controls)) this.form.removeControl(name);
    this.fields = guidedDetailFields(this.data);
    const builder = new FormBuilder();
    for (const field of this.fields) {
      const rules = field.validation || {};
      const validators: ValidatorFn[] = [];
      if (field.required) validators.push(control => {
        const value = control.value;
        return value == null || (typeof value === 'string' && !value.trim()) || (Array.isArray(value) && !value.length) ? { required: true } : null;
      });
      if (rules['min'] != null) validators.push(Validators.min(rules['min']));
      if (rules['max'] != null) validators.push(Validators.max(rules['max']));
      if (rules['min_length'] != null) validators.push(Validators.minLength(rules['min_length']));
      if (rules['max_length'] != null) validators.push(Validators.maxLength(rules['max_length']));
      let value: unknown = field.value ?? previous[field.name] ?? field.default_value ?? '';
      if (['date', 'datetime'].includes(this.kind(field))) {
        // These controls collect wall-clock input; do not shift it through UTC serialization.
        const parts = String(value).match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);
        value = !parseDate(value) ? null : value instanceof Date ? value : parts
          ? new Date(+parts[1], +parts[2] - 1, +parts[3], +(parts[4] || 0), +(parts[5] || 0))
          : null;
      }
      this.form.addControl(field.name, builder.control(value, validators));
    }
  }
  kind(field: GuidedDetailField): string {
    const type = (field.type || 'text').toLowerCase();
    if (['multiselect', 'multi_select'].includes(type)) return 'multiselect';
    if (field.options?.length || ['select', 'dropdown'].includes(type)) return 'select';
    if (['number', 'currency', 'integer'].includes(type)) return 'number';
    if (['datetime', 'datetime-local'].includes(type)) return 'datetime';
    if (['boolean', 'checkbox', 'switch'].includes(type)) return 'boolean';
    return type;
  }
  values(): Record<string, unknown> | null {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.busy) return null;
    const values: Record<string, unknown> = this.form.getRawValue();
    for (const field of this.fields) {
      const value = values[field.name];
      if (value instanceof Date) {
        if (Number.isNaN(value.getTime())) return null;
        const pad = (n: number) => String(n).padStart(2, '0');
        values[field.name] = `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}` +
          (this.kind(field) === 'datetime' ? `T${pad(value.getHours())}:${pad(value.getMinutes())}:00` : '');
      }
    }
    return values;
  }
}
