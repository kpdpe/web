import { FormBuilder } from '@angular/forms';
import { postalCodeValidator } from './postal-code-validator';
import { channelEditorValues, channelLocationRequest } from '../forms/channel-editor';

describe('Shared address contracts', () => {
  it('preserves country, separate lines, and postal text through loading and saving', () => {
    const location = {
      street_1: '123 Main, Building A',
      street_2: 'Suite 2',
      city: 'Boston',
      state: 'MA',
      postal_code: '02108',
      country_code: 'US',
    };
    const values = channelEditorValues({ location });
    expect(channelLocationRequest(values)).toEqual(location);
  });
  it('uses the existing US country default for legacy records', () => {
    expect(channelEditorValues({ location: { city: 'Boston' } }).country_code).toBe('US');
  });
  it.each([
    ['US', '02108', true],
    ['US', '02108-1234', true],
    ['US', '2108', false],
    ['CA', 'M5V 2T6', true],
    ['GB', 'SW1A 1AA', true],
  ])('preserves postal validation for %s and %s', (country, postal, valid) => {
    const form = new FormBuilder().nonNullable.group({
      country_code: country,
      postal_code: [postal, postalCodeValidator],
    });
    form.controls.postal_code.updateValueAndValidity();
    expect(form.controls.postal_code.valid).toBe(valid);
  });
});
