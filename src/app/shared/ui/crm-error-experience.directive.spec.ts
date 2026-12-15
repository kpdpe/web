import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CrmErrorExperienceDirective, revealCrmError } from './crm-error-experience.directive';

describe('CRM error visibility', () => {
  let directive: CrmErrorExperienceDirective;
  let scope: HTMLElement;
  let button: HTMLButtonElement;
  const rect = (top: number, height = 40) => ({ top, bottom: top + height, left: 0, right: 500, width: 500, height, x: 0, y: top, toJSON() {} });
  const update = () => (directive as any).update();
  const click = () => (directive as any).onAction({ type: 'click', target: button });
  function error(text = 'Save failed. Your changes are kept.', background = false): HTMLElement {
    const element = document.createElement('p');
    element.setAttribute('role', 'alert');
    if (background) element.setAttribute('data-crm-background-error', '');
    element.textContent = text;
    scope.prepend(element);
    return element;
  }

  beforeEach(() => {
    document.body.innerHTML = '<section data-crm-error-scope><button type="button">Save</button></section>';
    scope = document.querySelector('section')!;
    button = document.querySelector('button')!;
    vi.spyOn(HTMLElement.prototype, 'getClientRects').mockImplementation(function(this: HTMLElement) {
      return [this.getBoundingClientRect()] as unknown as DOMRectList;
    });
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function(this: HTMLElement) {
      return rect(Number(this.dataset['top'] || (this.classList.contains('crm-action-error') ? 900 : 100))) as DOMRect;
    });
    vi.spyOn(window, 'scrollBy').mockImplementation(() => {});
    vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(1);
    directive = TestBed.runInInjectionContext(() => new CrmErrorExperienceDirective());
  });
  afterEach(() => { directive.ngOnDestroy(); vi.restoreAllMocks(); document.body.innerHTML = ''; });

  it('keeps visible errors and keyboard focus in place', () => {
    button.focus(); click(); error(); update();
    expect(window.scrollBy).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(button);
  });
  it('shows a distant action error beside its button without moving the original alert', () => {
    button.dataset['top'] = '900'; click(); const original = error(); update();
    expect(original.parentElement).toBe(scope);
    expect(button.nextElementSibling?.textContent).toBe(original.textContent);
    expect(button.nextElementSibling?.getAttribute('aria-hidden')).toBe('true');
    expect(button.getAttribute('aria-describedby')).toBe(original.id);
    expect(window.scrollBy).toHaveBeenCalledOnce();
    original.remove(); update();
    expect(document.querySelector('.crm-action-error')).toBeNull();
    expect(button.hasAttribute('aria-describedby')).toBe(false);
  });
  it('reveals an unchanged error again when a retry completes with the same failure', () => {
    button.dataset['top'] = '900'; error(); click();
    button.disabled = true; update();
    expect(window.scrollBy).not.toHaveBeenCalled();
    button.disabled = false; update();
    expect(window.scrollBy).toHaveBeenCalledOnce();
    expect(document.querySelectorAll('.crm-action-error')).toHaveLength(1);
  });
  it('does not jump for initial loads, background failures, or errors after a completed action', () => {
    error(); update(); expect(window.scrollBy).not.toHaveBeenCalled();
    click(); error('Background refresh failed', true); update(); expect(window.scrollBy).not.toHaveBeenCalled();
    button.disabled = true; update(); button.disabled = false; update();
    const later = error('Later refresh failed'); later.dataset['top'] = '1100'; update();
    expect(window.scrollBy).not.toHaveBeenCalled();
  });
  it('does not interrupt a user who has started scrolling while the request runs', () => {
    button.dataset['top'] = '900'; click();
    (directive as any).onUserMove(new Event('wheel'));
    error(); update();
    expect(document.querySelector('.crm-action-error')).not.toBeNull();
    expect(window.scrollBy).not.toHaveBeenCalled();
  });
  it('ignores errors in other CRM scopes', () => {
    click(); const other = document.createElement('section'); other.setAttribute('data-crm-error-scope', '');
    other.innerHTML = '<p role="alert" data-top="900">Other request failed</p>'; document.body.append(other); update();
    expect(window.scrollBy).not.toHaveBeenCalled();
  });
  it('scrolls only the popup content when a popup error is clipped', () => {
    scope.innerHTML = '<div class="e-dialog platform-dialog-accent-header"><div class="e-dlg-content" style="overflow-y:auto"><p role="alert" data-top="900">Retry this request</p></div></div>';
    const content = scope.querySelector<HTMLElement>('.e-dlg-content')!;
    Object.defineProperty(content, 'scrollHeight', { value: 1200 });
    Object.defineProperty(content, 'clientHeight', { value: 300 });
    const scroll = vi.fn(); content.scrollBy = scroll;
    revealCrmError(scope.querySelector('p')!);
    expect(scroll).toHaveBeenCalledOnce();
    expect(window.scrollBy).not.toHaveBeenCalled();
  });
  it('focuses the first invalid field after submission without clearing entered values', () => {
    scope.innerHTML = '<form><input value="kept" class="ng-invalid ng-touched" data-top="900"><button type="submit">Save</button></form>';
    button = scope.querySelector('button')!;
    click(); update();
    const field = scope.querySelector('input')!;
    expect(document.activeElement).toBe(field);
    expect(field.value).toBe('kept');
    expect(window.scrollBy).toHaveBeenCalledOnce();
  });
});
