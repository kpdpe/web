import { TestBed } from '@angular/core/testing';
import { expect, it, vi } from 'vitest';
vi.mock('@syncfusion/ej2-angular-buttons', async () => ({ ButtonComponent: (await import('@angular/common')).NgClass, ButtonModule: (await import('@angular/common')).CommonModule }));
import { ImportedEmailEditorComponent } from './imported-email-editor.component';

it('starts with a sandboxed preview, toggles source and switches widths without resetting HTML', () => {
  const fixture = TestBed.createComponent(ImportedEmailEditorComponent);
  fixture.componentRef.setInput('html', '<main>Newsletter</main>');
  fixture.detectChanges();
  const host = fixture.nativeElement as HTMLElement;
  const source = host.querySelector<HTMLElement>('.imported-email-source')!;
  const frame = host.querySelector('iframe')!;
  const click = (text: string) => {
    Array.from(host.querySelectorAll('button')).find(b => b.textContent?.includes(text))!.click();
    fixture.detectChanges();
  };
  expect(source.hidden).toBe(true);
  expect(frame.getAttribute('sandbox')).toBe('');
  click('View HTML');
  expect(source.hidden).toBe(false);
  fixture.componentRef.setInput('html', '<main>Edited</main>');
  click('Hide HTML');
  expect(source.hidden).toBe(true);
  expect(frame.srcdoc).toContain('Edited');
  click('Mobile');
  expect(frame.classList.contains('email-import-mobile')).toBe(true);
  click('Desktop');
  expect(frame.classList.contains('email-import-mobile')).toBe(false);
});
