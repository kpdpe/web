import { Component, Input, Output, EventEmitter } from '@angular/core';

import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule, NumericTextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';

@Component({
  selector: 'app-add-outside-contribution',
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    TextBoxModule,
    NumericTextBoxModule,
    DropDownListModule,
  ],
  templateUrl: './outside-contribution.component.html',
  styleUrl: './outside-contribution.component.css',
})
export class OutsideContributionComponent {
  @Input() form!: FormGroup;
  @Input() sources: object[] = [];
  @Input() fields: { text: string; value: string } = { text: 'text', value: 'value' };
  @Input() ready: boolean = false;
  @Input() saving: boolean = false;
  @Output() readonly saveRequested = new EventEmitter<void>();
}
