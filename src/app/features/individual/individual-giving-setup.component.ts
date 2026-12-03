import { IndividualFeatureShellComponent } from './individual-feature-shell.component';

import { GivingSetupForm } from './giving-setup.form';

import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GridModule } from '@syncfusion/ej2-angular-grids';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { ButtonModule, RadioButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { DatePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';

import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';

@Component({
  selector: 'app-individual-giving-setup',
  imports: [
    ButtonModule,
    CurrencyPipe,
    DecimalPipe,
    RouterLink,
    GridModule,
    DatePickerModule,
    DropDownListModule,
    IndividualFeatureShellComponent,
    NumericTextBoxModule,
    RadioButtonModule,
    CheckBoxModule,
    ReactiveFormsModule,
    TextBoxModule,
  ],
  templateUrl: './individual-giving-setup.component.html',
  styleUrl: './individual-giving-setup.component.css',
})
export class IndividualGivingSetupComponent extends GivingSetupForm {}
