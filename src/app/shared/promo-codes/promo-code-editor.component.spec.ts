import { TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { provideRouter } from '@angular/router';
import { PromoCodeEditorComponent } from './promo-code-editor.component';
import { createPromoCodeForm } from './promo-code-form';

describe('shared promo code editor', () => {
  it.each(['event', 'class', 'raffle', 'store'])(
    'binds the owning %s form and return route',
    async (category) => {
      await TestBed.configureTestingModule({
        imports: [PromoCodeEditorComponent],
        providers: [provideRouter([])],
      }).compileComponents();
      const fixture = TestBed.createComponent(PromoCodeEditorComponent);
      const form = createPromoCodeForm(new FormBuilder(), category === 'store' || category === 'raffle');
      for (const [key, value] of Object.entries({
        form,
        items: [{ id: 'item-1', name: 'Example' }],
        itemFields: { text: 'name', value: 'id' },
        itemsLabel: category,
        selectPlaceholder: 'Select',
        searchPlaceholder: 'Search',
        cancelLink: `/${category}/promocodes`,
      }))
        fixture.componentRef.setInput(key, value);
      fixture.detectChanges();
      await fixture.whenStable();
      expect(fixture.nativeElement.querySelectorAll('form').length).toBe(1);
      expect(fixture.nativeElement.textContent).toContain(category);
      const save = vi.fn();
      fixture.componentInstance.saveRequested.subscribe(save);
      fixture.nativeElement
        .querySelector('form')
        .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      expect(save).toHaveBeenCalledOnce();
      fixture.componentRef.setInput('ready', false);
      fixture.detectChanges();
      await fixture.whenStable();
      await vi.waitFor(() => expect(fixture.nativeElement.querySelector('button.greenBtn').disabled).toBe(true));
      form.markAllAsTouched();
      fixture.detectChanges();
      await fixture.whenStable();
      expect(fixture.nativeElement.textContent).toContain('Description is required');
      if (category === 'store' || category === 'raffle') {
        expect(fixture.nativeElement.textContent).toContain(category + ' is required');
        expect(fixture.nativeElement.textContent).toContain('Start Date is required');
      }
      expect(fixture.componentInstance.form).toBe(form);
      fixture.destroy();
    },
  );
});
