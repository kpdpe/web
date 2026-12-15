import { AbstractControl, ValidationErrors } from '@angular/forms';

/** US ZIP rules stay intact; other countries keep their own postal formats. */
export function postalCodeValidator(control: AbstractControl): ValidationErrors | null {
  const country = control.parent?.get('country_code')?.value ?? 'US';
  if (country !== 'US' || !control.value) return null;
  return /^(\d{5}|\d{5}-\d{4})$/.test(String(control.value)) ? null : { postalCode: true };
}
