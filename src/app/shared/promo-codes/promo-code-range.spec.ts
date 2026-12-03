import { TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { provideRouter } from '@angular/router';
import { By } from '@angular/platform-browser';
import { NumericTextBoxComponent } from '@syncfusion/ej2-angular-inputs';
import { PromoCodeEditorComponent } from './promo-code-editor.component';
import { createPromoCodeForm } from './promo-code-form';

describe('promo Range round trip', () => {
  it.each([25, 250, 12.5])('retains a loaded $ Off value of %s after blur', async (amount) => {
    await TestBed.configureTestingModule({
      imports: [PromoCodeEditorComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(PromoCodeEditorComponent);
    const form = createPromoCodeForm(new FormBuilder());
    for (const [key, value] of Object.entries({
      form,
      items: [],
      itemFields: { text: 'name', value: 'id' },
      itemsLabel: 'Store',
      selectPlaceholder: 'Select',
      searchPlaceholder: 'Search',
      cancelLink: '/store/promocodes',
    }))
      fixture.componentRef.setInput(key, value);
    fixture.detectChanges();
    await fixture.whenStable();
    form.patchValue({ type: '$ Off', type_value: amount });
    fixture.detectChanges();
    await fixture.whenStable();
    const control = fixture.debugElement.query(By.directive(NumericTextBoxComponent))
      .componentInstance as NumericTextBoxComponent;
    control.dataBind();
    expect(control.value).toBe(amount);
    expect(form.controls.type_value.value).toBe(amount);
    const input = fixture.nativeElement.querySelector('input.e-numerictextbox') as HTMLInputElement;
    input.dispatchEvent(new FocusEvent('focus'));
    input.dispatchEvent(new FocusEvent('blur'));
    await fixture.whenStable();
    expect(control.value).toBe(amount);
    expect(form.controls.type_value.value).toBe(amount);
    input.dispatchEvent(new FocusEvent('focus'));
    input.value = String(amount + 1);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new FocusEvent('blur'));
    await fixture.whenStable();
    const save = vi.fn(() => form.getRawValue());
    fixture.componentInstance.saveRequested.subscribe(save);
    fixture.nativeElement
      .querySelector('form')
      .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    expect(save).toHaveReturnedWith(
      expect.objectContaining({ type: '$ Off', type_value: amount + 1 }),
    );
    form.controls.type.setValue('% Discount');
    fixture.detectChanges();
    await fixture.whenStable();
    control.dataBind();
    expect(control.max).toBe(100);
    fixture.destroy();
  });
});
