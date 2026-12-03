import { Component } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule, RadioButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DatePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule } from '@syncfusion/ej2-angular-grids';
import { NumericTextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { GivingSetupForm } from './giving-setup.form';
import { IndividualFeatureShellComponent } from './individual-feature-shell.component';

@Component({
  selector: 'app-individual-pledge-give-setup',
  imports: [CurrencyPipe, DecimalPipe, ReactiveFormsModule, RouterLink, ButtonModule,
    RadioButtonModule, DatePickerModule, DropDownListModule, GridModule,
    NumericTextBoxModule, IndividualFeatureShellComponent],
  templateUrl: './individual-pledge-give-setup.component.html',
  styleUrl: './individual-pledge-give-setup.component.css',
})
export class IndividualPledgeGiveSetupComponent extends GivingSetupForm {
  remaining(): number {
    const campaign = this.campaignDetails();
    return Math.max(0, Number(campaign?.['goal_amount'] || 0) - Number(campaign?.['received_amount'] || 0));
  }
}
