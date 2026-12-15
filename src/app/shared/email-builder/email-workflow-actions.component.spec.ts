import { NO_ERRORS_SCHEMA } from '@angular/core';
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ ButtonModule: class {}, ButtonComponent: class {} }));
import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { EmailWorkflowActionsComponent } from './email-workflow-actions.component';

describe('Shared email workflow actions', () => {
  for (const submitForm of [true, false]) {
    it(submitForm ? 'submits the nonprofit form once' : 'advances Marketing without submitting a form', () => {
      TestBed.overrideComponent(EmailWorkflowActionsComponent, { set: { imports: [], schemas: [NO_ERRORS_SCHEMA] } });
      const fixture = TestBed.createComponent(EmailWorkflowActionsComponent);
      const controls = fixture.componentInstance;
      const next = vi.fn();
      controls.advance.subscribe(next);
      fixture.componentRef.setInput('submitForm', submitForm);
      const form = document.createElement('form');
      const submit = vi.fn((event: Event) => event.preventDefault());
      form.addEventListener('submit', submit);
      document.body.appendChild(form);
      form.appendChild(fixture.nativeElement);
      try {
        fixture.detectChanges();
        const buttons = form.querySelectorAll('button');
        buttons[2].click();
        expect(submit).toHaveBeenCalledTimes(submitForm ? 1 : 0);
        expect(next).toHaveBeenCalledTimes(submitForm ? 0 : 1);
        fixture.componentRef.setInput('saving', true);
        fixture.detectChanges();
        expect(Array.from(buttons).every(button => button.disabled)).toBe(true);
      } finally {
        fixture.destroy();
        form.remove();
      }
    });
  }
});
