import { AbstractControl } from '@angular/forms';

export function showControlError(control: AbstractControl): boolean {
  return control.invalid && (control.touched || control.dirty);
}
