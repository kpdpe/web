import { Component, ElementRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, NgControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { CrmFieldErrorDirective } from './crm-field-error.directive';

@Component({
  imports: [ReactiveFormsModule, CrmFieldErrorDirective],
  template: '<form [formGroup]="form"><input appCrmFieldError formControlName="name"></form>',
})
class FieldHarness {
  readonly form = new FormGroup({ name: new FormControl('', Validators.required) });
}

describe('CRM validation directive integration', () => {
  it('reads the actual Angular form control and updates its inline message after rendering', () => {
    TestBed.configureTestingModule({ imports: [FieldHarness] });
    const fixture = TestBed.createComponent(FieldHarness);
    fixture.detectChanges();
    fixture.componentInstance.form.markAllAsTouched();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role="alert"]')?.textContent).toBe('This field is required.');
    fixture.componentInstance.form.controls.name.setValue('Campaign update');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role="alert"]')).toBeNull();
  });
});

describe('CRM inline validation', () => {
  let control: FormControl<string | null>;
  let host: HTMLElement;
  let directive: CrmFieldErrorDirective;
  beforeEach(() => {
    document.body.innerHTML = '<div><ejs-textbox><input aria-describedby="help"></ejs-textbox><span id="help">Required name</span></div>';
    host = document.querySelector('ejs-textbox')!;
    control = new FormControl('', Validators.required);
    TestBed.configureTestingModule({ providers: [
      { provide: ElementRef, useValue: new ElementRef(host) },
      { provide: NgControl, useValue: { control } },
    ] });
    directive = TestBed.runInInjectionContext(() => new CrmFieldErrorDirective());
  });
  afterEach(() => { directive.ngOnDestroy(); document.body.innerHTML = ''; });
  it('shows a linked inline error only after interaction and removes it when corrected', () => {
    (directive as any).update(); expect(document.querySelector('[role="alert"]')).toBeNull();
    control.markAsTouched(); (directive as any).update();
    const error = document.querySelector('[role="alert"]')!;
    expect(error.textContent).toBe('This field is required.');
    expect(host.querySelector('input')?.getAttribute('aria-describedby')).toBe(`help ${error.id}`);
    control.setValue('My template'); (directive as any).update();
    expect(document.querySelector('[role="alert"]')).toBeNull();
    expect(host.querySelector('input')?.getAttribute('aria-describedby')).toBe('help');
  });
  it('preserves existing field-specific validation messages', () => {
    host.insertAdjacentHTML('afterend', '<small role="alert">Enter a unique template name.</small>');
    control.markAsTouched(); (directive as any).update();
    expect(document.querySelectorAll('[role="alert"]')).toHaveLength(1);
    expect(document.querySelector('[role="alert"]')?.textContent).toBe('Enter a unique template name.');
  });
});
