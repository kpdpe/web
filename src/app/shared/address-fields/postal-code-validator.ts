import { AbstractControl, ValidationErrors } from '@angular/forms';
import { normalizeCountry } from './address-options';

/** Five digits suffice for US addresses; ZIP+4 remains optional. */
export function postalCodeValidator(control: AbstractControl): ValidationErrors | null {
  const country = normalizeCountry(control.parent?.get('country_code')?.value ?? 'US');
  const postal = String(control.value ?? '').trim();
  if (!control.value) return null;
  if (!postal) return { postalCode: true };
  if (country !== 'US') return null;
  return /^\d{5}(-\d{4})?$/.test(postal) ? null : { postalCode: true };
}

/** Keep all address editors in sync with Syncfusion's input event, before blur. */
export function updatePostalCode(control: AbstractControl | null, value: string | null | undefined): void {
  if (!control || control.value === value) return;
  control.setValue(value ?? '', { emitModelToViewChange: false });
  control.markAsDirty();
}

export function postalCodeError(control: AbstractControl | null, label = 'ZIP code'): string {
  if (control?.hasError('required')) return label + ' is required.';
  const country = normalizeCountry(control?.parent?.get('country_code')?.value ?? 'US');
  return country === 'US'
    ? 'Enter a 5-digit ZIP code (92677). The +4 extension is optional (92677-1234).'
    : 'Enter a valid postal code for the selected country.';
}
