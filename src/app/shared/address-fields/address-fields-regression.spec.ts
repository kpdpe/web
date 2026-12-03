import { readFileSync } from 'node:fs';
import { ɵresolveComponentResources as resolveComponentResources } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormBuilder, Validators } from '@angular/forms';
import { AddressFieldsComponent } from './address-fields.component';
import { postalCodeValidator } from './postal-code-validator';

const template = readFileSync('src/app/shared/address-fields/address-fields.component.html', 'utf8');

async function render(country = 'US', state = 'CA', postal = '123456') {
  await resolveComponentResources(url => Promise.resolve(url.endsWith('.html') ? template : ''));
  TestBed.configureTestingModule({ imports: [AddressFieldsComponent] });
  TestBed.overrideComponent(AddressFieldsComponent, { set: { template, templateUrl: undefined, styleUrl: undefined } });
  await TestBed.compileComponents();
  const fixture = TestBed.createComponent(AddressFieldsComponent);
  const form = new FormBuilder().nonNullable.group({
    street_1: ['123 Anywhere St'], street_2: [''], city: ['AnyCity'],
    country_code: [country, Validators.required], state: [state, Validators.required],
    postal_code: [postal, [Validators.required, postalCodeValidator]],
  });
  fixture.componentRef.setInput('form', form);
  form.controls.postal_code.markAsTouched();
  fixture.detectChanges();
  await fixture.whenStable();
  return { fixture, form };
}

describe('Address field selection and ZIP correction', () => {
  it('shows an invalid ZIP on first input without requiring blur', async () => {
    const { fixture, form } = await render('US', 'CA', '');
    form.controls.postal_code.markAsUntouched();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role="alert"]')).toBeNull();
    const input = fixture.nativeElement.querySelector('ejs-textbox[formControlName="postal_code"] input');
    input.value = '123456';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
    expect(form.controls.postal_code.invalid).toBe(true);
    expect(fixture.nativeElement.textContent).toContain('Enter a 5-digit ZIP code');
    input.value = '92677';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role="alert"]')).toBeNull();
  });
  it.each(['US', 'us', 'USA', 'United States', 'United States of America'])('displays selected country and state for %s', async country => {
    const { fixture, form } = await render(country, 'CA', '92677');
    expect(form.controls.country_code.value).toBe('US');
    expect(fixture.nativeElement.querySelector('ejs-combobox[formControlName="country_code"] input').value).toBe('United States');
    expect(fixture.nativeElement.querySelector('ejs-combobox[formControlName="state"] input').value).toBe('California');
    expect(form.controls.postal_code.valid).toBe(true);
  });
  it('clears the error when six digits are corrected to five without blurring', async () => {
    const { fixture, form } = await render();
    expect(fixture.nativeElement.textContent).toContain('The +4 extension is optional');
    const input = fixture.nativeElement.querySelector('ejs-textbox[formControlName="postal_code"] input');
    input.value = '92677';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
    expect(form.controls.postal_code.value).toBe('92677');
    expect(form.controls.postal_code.valid).toBe(true);
    expect(fixture.nativeElement.querySelector('[role="alert"]')).toBeNull();
  });
  it('handles later loaded values and country changes', async () => {
    const { fixture, form } = await render();
    form.patchValue({ country_code: 'United States', state: 'California', postal_code: ' 92677 ' });
    fixture.detectChanges();
    await fixture.whenStable();
    expect(form.controls.state.value).toBe('CA');
    expect(form.controls.postal_code.valid).toBe(true);
    form.patchValue({ country_code: 'CA', state: 'Ontario', postal_code: 'M5V 2T6' });
    fixture.detectChanges();
    expect(form.controls.postal_code.valid).toBe(true);
    expect(form.controls.state.value).toBe('Ontario');
    form.controls.country_code.setValue('US');
    expect(form.controls.postal_code.invalid).toBe(true);
  });
  it.each([['92677', true], ['02108', true], ['92677-1234', true], ['9267', false], ['926777', false], ['92677-123', false]])('validates %s without requiring ZIP+4', async (postal, valid) => {
    const { form } = await render('US', 'CA', String(postal));
    expect(form.controls.postal_code.valid).toBe(valid);
  });
});


