import { RegistrationAdditionalInfoComponent } from '../registration-additional-info/registration-additional-info.component';
import { CheckBoxSelectionService } from '@syncfusion/ej2-angular-dropdowns';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

import { ButtonModule, RadioButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import {
  ColorPickerModule,
  NumericTextBoxModule,
  TextBoxModule,
} from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule, MultiSelectModule } from '@syncfusion/ej2-angular-dropdowns';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { IntakePreviewComponent } from '../ui/intake-preview.component';
import { IntakeBankAccountComponent, IntakeBankAccount } from '../ui/intake-bank-account.component';
import { IntakeForm, createDonationAmount } from './intake-form';
@Component({
  providers: [CheckBoxSelectionService],
  selector: 'app-intake-editor',
  imports: [
    ReactiveFormsModule,
    RegistrationAdditionalInfoComponent,
    ButtonModule,
    RadioButtonModule,
    SwitchModule,
    ColorPickerModule,
    NumericTextBoxModule,
    TextBoxModule,
    DropDownListModule,
    MultiSelectModule,
    TabModule,
    IntakePreviewComponent,
    IntakeBankAccountComponent,
  ],

  templateUrl: './intake-editor.component.html',
  styleUrl: './intake-editor.component.css',
})
export class IntakeEditorComponent {
  @Input({ required: true }) form!: IntakeForm;
  @Input({ required: true }) campaignId = '';
  @Input({ required: true }) organizationId = '';
  @Input({ required: true }) intervals: string[] | { name: string; value: string }[] = [];
  @Input() intervalFields = { text: 'text', value: 'value' };
  @Input() recommendedIntervals: { name: string; value: string }[] | null = null;
  @Input() previewRevision = 0;
  @Input() saving = false;
  @Input() saveStatus = '';

  @Input() bankAccount: IntakeBankAccount | null = null;
  @Output() readonly bankAccountChange = new EventEmitter<IntakeBankAccount | null>();
  @Output() readonly saveRequested = new EventEmitter<void>();
  @Output() readonly resetRequested = new EventEmitter<void>();

  selectedTabIndex = 0;

  get additionalInformationSelected(): boolean {
    return this.selectedTabIndex === 4;
  }

  addDonationAmount(): void {
    this.form.controls.predefinedAmounts.push(createDonationAmount(new FormBuilder()));
  }
  removeDonationAmount(index: number): void {
    this.form.controls.predefinedAmounts.removeAt(index);
  }
}
