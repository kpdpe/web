import { TestBed } from '@angular/core/testing';
import { CrmFeedbackComponent } from './crm-feedback.component';
describe('CRM feedback semantics', () => {
  it('exposes progress and errors with text and accessible state', async () => {
    await TestBed.configureTestingModule({ imports: [CrmFeedbackComponent] }).compileComponents();
    const fixture = TestBed.createComponent(CrmFeedbackComponent);
    fixture.componentRef.setInput('busy', true);
    fixture.componentRef.setInput('message', 'Loading saved contacts…');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role="status"]').getAttribute('aria-busy')).toBe('true');
    fixture.componentRef.setInput('busy', false);
    fixture.componentRef.setInput('tone', 'error');
    fixture.componentRef.setInput('message', 'Contacts could not be loaded.');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role="alert"]').textContent).toContain('could not be loaded');
  });
});
