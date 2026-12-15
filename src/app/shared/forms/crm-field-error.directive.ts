import { afterEveryRender, Directive, ElementRef, inject, OnDestroy } from '@angular/core';
import { NgControl } from '@angular/forms';

let nextErrorId = 0;

/** Fill validation gaps without replacing field-specific messages already in templates. */
@Directive({ selector: '[appCrmFieldError]' })
export class CrmFieldErrorDirective implements OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly field = inject(NgControl, { self: true, optional: true });
  private message?: HTMLElement;
  private input?: HTMLElement;

  constructor() {
    afterEveryRender(() => this.update());
  }

  private update(): void {
    const control = this.field?.control;
    if (!control?.invalid || !control.touched || control.disabled) {
      this.clear();
      return;
    }
    const input = this.host.matches('input,textarea,select') ? this.host
      : this.host.querySelector<HTMLElement>('input:not([type="hidden"]),textarea,select,[role="combobox"],[contenteditable="true"]');
    if (!input) return;
    const existing = this.host.parentElement?.querySelector<HTMLElement>('[role="alert"]:not([data-crm-field-error])');
    if (existing?.textContent?.trim()) {
      this.clear();
      return;
    }
    if (!this.message) {
      this.message = this.host.ownerDocument.createElement('small');
      this.message.id = `crm-field-error-${++nextErrorId}`;
      this.message.className = 'crm-field-error';
      this.message.setAttribute('role', 'alert');
      this.message.setAttribute('data-crm-field-error', '');
      this.host.after(this.message);
      this.input = input;
      const ids = new Set((input.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean));
      ids.add(this.message.id);
      input.setAttribute('aria-describedby', [...ids].join(' '));
    }
    const errors = control.errors || {};
    const text = errors['required'] ? 'This field is required.'
      : errors['email'] ? 'Enter a valid email address.'
      : errors['minlength'] ? `Enter at least ${errors['minlength'].requiredLength} characters.`
      : errors['maxlength'] ? `Use no more than ${errors['maxlength'].requiredLength} characters.`
      : errors['min'] ? `Enter a value of at least ${errors['min'].min}.`
      : errors['max'] ? `Enter a value no greater than ${errors['max'].max}.`
      : 'Check this field and enter a valid value.';
    if (this.message.textContent !== text) this.message.textContent = text;
  }

  private clear(): void {
    if (!this.message) return;
    if (this.input) {
      const ids = (this.input.getAttribute('aria-describedby') || '').split(/\s+/).filter(id => id && id !== this.message!.id);
      if (ids.length) this.input.setAttribute('aria-describedby', ids.join(' '));
      else this.input.removeAttribute('aria-describedby');
    }
    this.message.remove();
    this.message = undefined;
  }

  ngOnDestroy(): void { this.clear(); }
}
