import { AddressFieldsComponent } from '../address-fields/address-fields.component';
import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
@Component({
  selector: 'app-location-fields',
  imports: [ReactiveFormsModule, TextBoxModule, AddressFieldsComponent],

  templateUrl: './location-fields.component.html',
  styleUrl: './location-fields.component.css',
})
export class LocationFieldsComponent {
  @Input({ required: true }) form!: FormGroup;
  @Input() cityFirst = false;
}
