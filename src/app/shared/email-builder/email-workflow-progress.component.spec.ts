import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { EmailWorkflowProgressComponent } from './email-workflow-progress.component';

vi.mock('@syncfusion/ej2-angular-buttons', () => ({ ButtonModule: class {}, ButtonComponent: class {} }));

describe('Shared email workflow heading', () => {
  for (const setupTitle of ['Create an email', 'Create Marketing Email']) {
    it('keeps a single review heading after revisiting review from ' + setupTitle, () => {
      TestBed.overrideComponent(EmailWorkflowProgressComponent, { set: { imports: [] } });
      const fixture = TestBed.createComponent(EmailWorkflowProgressComponent);
      fixture.componentRef.setInput('setupTitle', setupTitle);
      const root: HTMLElement = fixture.nativeElement;
      for (const step of [0, 1, 2, 1, 2]) {
        fixture.componentRef.setInput('currentIndex', step);
        fixture.detectChanges();
        expect(root.querySelectorAll('h2')).toHaveLength(1);
        expect(root.querySelector('h2')?.textContent).toBe([setupTitle, 'Create your message', 'Review & send'][step]);
        if (step === 2) {
          expect(root.textContent?.match(/Review your message before sending it to your audience\./g)).toHaveLength(1);
          expect(root.querySelector('nav [aria-current="step"]')?.textContent).toContain('Review & send');
        }
      }
      fixture.destroy();
    });
  }
});
