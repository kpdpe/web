import { showControlError } from '../forms/control-state';
import { CheckBoxSelectionService } from '@syncfusion/ej2-angular-dropdowns';
import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DatePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule, MultiSelectModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { PromoCodeForm } from './promo-code-form';

/** Shared Web promo editor. The owning module supplies data and persists its form. */
@Component({
  providers: [CheckBoxSelectionService],
  selector: 'app-promo-code-editor',
  imports: [
    NgClass,
    ReactiveFormsModule,
    RouterLink,
    ButtonModule,
    SwitchModule,
    DatePickerModule,
    DropDownListModule,
    MultiSelectModule,
    NumericTextBoxModule,
    TextBoxModule,
  ],
  templateUrl: './promo-code-editor.component.html',
  styleUrl: './promo-code-editor.component.css',
})
export class PromoCodeEditorComponent {
  @Input({ required: true }) form!: PromoCodeForm;
  @Input({ required: true }) items: readonly object[] = [];
  @Input({ required: true }) itemFields!: { text: string; value: string };
  @Input({ required: true }) itemsLabel = '';
  @Input({ required: true }) selectPlaceholder = '';
  @Input({ required: true }) searchPlaceholder = '';
  @Input({ required: true }) cancelLink = '';
  @Input() saving = false;
  @Input() ready = true;
  @Output() readonly saveRequested = new EventEmitter<void>();
  readonly maximumAmount = Number.MAX_VALUE;
  readonly types = ['$ Off', '% Discount'];

  showFieldError(field: 'applicableItems' | 'start_date' | 'description' | 'promocode' | 'type' | 'type_value'): boolean {
    return showControlError(this.form.controls[field]);
  }
}
