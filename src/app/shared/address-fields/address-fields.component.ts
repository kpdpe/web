import { postalCodeError, updatePostalCode } from './postal-code-validator';
import { Component, DestroyRef, Input, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { ComboBoxModule } from '@syncfusion/ej2-angular-dropdowns';

import { countries, normalizeCountry, normalizeState, usStates } from './address-options';

@Component({
  selector: 'app-address-fields',
  imports: [ReactiveFormsModule, TextBoxModule, ComboBoxModule],
  templateUrl: './address-fields.component.html',
  styleUrl: './address-fields.component.css',
})
export class AddressFieldsComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  ngOnInit(): void {
    this.normalizeSelection();
    this.form.get('postal_code')?.updateValueAndValidity({ emitEvent: false });
    this.form.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.normalizeSelection();
      this.form.get('postal_code')?.updateValueAndValidity({ emitEvent: false });
    });
  }

  private normalizeSelection(): void {
    const country = this.form.get('country_code');
    const countryCode = normalizeCountry(country?.value);
    if (country && country.value !== countryCode) country.setValue(countryCode, { emitEvent: false });
    const state = this.form.get('state');
    if (countryCode === 'US' && state) {
      const stateCode = normalizeState(state.value);
      if (state.value !== stateCode) state.setValue(stateCode, { emitEvent: false });
    }
  }

  onPostalInput(event: { value?: string | null }): void {
    updatePostalCode(this.form.get('postal_code'), event.value);
  }

  get postalError(): string {
    return postalCodeError(this.form.get('postal_code'), this.postalLabel);
  }
  @Input({ required: true }) form!: FormGroup;
  readonly countryFields = { text: 'name', value: 'code' };
  readonly countries = countries;
  get isUnitedStates(): boolean {
    return this.form.get('country_code')?.value === 'US';
  }
  get regionOptions(): { name: string; code: string }[] {
    return this.isUnitedStates ? usStates : [];
  }
  get postalLabel(): string {
    return this.isUnitedStates ? 'ZIP code' : 'Postal code';
  }
}
