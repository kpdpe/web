import { DOCUMENT } from '@angular/common';
import { afterNextRender, Directive, inject, NgZone, OnDestroy } from '@angular/core';

const scopeSelector = '[data-crm-error-scope],.e-dialog.platform-dialog-accent-header';
const errorSelector = '[role="alert"],.crm-feedback-error,.home-config-status.error';
const actionRowSelector = '.platform-dialog-actions,.platform-composer-actions,.crm-form-actions,.crm-send-email-actions,[data-crm-action-row]';
let nextActionErrorId = 0;

export function isErrorVisible(element: HTMLElement): boolean {
  return element.isConnected && !element.closest('[hidden],[aria-hidden="true"]') && element.getClientRects().length > 0 &&
    element.ownerDocument.defaultView?.getComputedStyle(element).visibility !== 'hidden';
}

/** Scroll scrollable popup ancestors only; never move the page behind a modal. */
export function revealCrmError(element: HTMLElement): void {
  const view = element.ownerDocument.defaultView;
  if (!view || !isErrorVisible(element)) return;
  const dialog = element.closest<HTMLElement>('.e-dialog');
  for (let parent = element.parentElement; parent; parent = parent.parentElement) {
    if (!dialog && (parent === element.ownerDocument.body || parent === element.ownerDocument.documentElement)) break;
    const style = view.getComputedStyle(parent);
    if (/(auto|scroll)/.test(style.overflowY) && parent.scrollHeight > parent.clientHeight) {
      const bounds = parent.getBoundingClientRect(), target = element.getBoundingClientRect();
      const top = bounds.top + 16, bottom = bounds.bottom - 16;
      if (target.top < top || target.top >= bottom || (target.bottom > bottom && target.height <= bottom - top)) {
        parent.scrollBy({ top: target.top - top, behavior: 'instant' });
      }
    }
    if (parent === dialog) return;
  }
  if (dialog) return;
  const target = element.getBoundingClientRect();
  const top = 96, bottom = view.innerHeight - 24;
  if (target.top < top || target.top >= bottom || (target.bottom > bottom && target.height <= bottom - top)) {
    view.scrollBy({ top: target.top - top, behavior: 'instant' });
  }
}

interface PendingAction {
  source: HTMLElement;
  scope: HTMLElement;
  form: HTMLFormElement | null;
  submit: boolean;
  scroll: boolean;
  previous: Map<HTMLElement, string>;
  busy: boolean;
  statuses: Set<string>;
}

/** CRM-only interaction feedback, including dialogs portalled outside the app root. */
@Directive({ selector: '[appCrmErrorExperience]' })
export class CrmErrorExperienceDirective implements OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly zone = inject(NgZone);
  private observer?: MutationObserver;
  private pending?: PendingAction;
  private frame = 0;
  private readonly mirrors = new Map<HTMLElement, { node: HTMLElement; text: string; action: HTMLElement }>();

  constructor() {
    afterNextRender(() => this.zone.runOutsideAngular(() => {
      this.document.addEventListener('click', this.onAction, true);
      this.document.addEventListener('submit', this.onAction, true);
      for (const event of ['input', 'wheel', 'touchmove', 'keydown']) this.document.addEventListener(event, this.onUserMove, true);
      this.observer = new MutationObserver(() => this.schedule());
      this.observer.observe(this.document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['role', 'class', 'hidden', 'aria-hidden', 'aria-invalid', 'aria-busy', 'disabled'] });
    }));
  }

  private errors(scope: HTMLElement): HTMLElement[] {
    return Array.from(scope.querySelectorAll<HTMLElement>(errorSelector)).filter(error =>
      error.closest(scopeSelector) === scope && !error.closest('[data-crm-background-error]') &&
      !!error.textContent?.trim() && isErrorVisible(error));
  }

  private readonly onAction = (event: Event): void => {
    const target = event.target instanceof Element ? event.target : null;
    const source = event.type === 'submit' ? (event as SubmitEvent).submitter || target
      : target?.closest('button,input[type="submit"],[role="button"]');
    if (!(source instanceof HTMLElement)) { if (this.pending) this.pending.scroll = false; return; }
    const scope = source.closest<HTMLElement>(scopeSelector);
    if (!scope) { this.pending = undefined; return; }
    // A utility confirmation belongs to the original action, not its temporary dialog.
    if (scope.matches('.e-confirm-dialog')) {
      if (source.matches('.platform-action-stop,.platform-action-back,.e-dlg-closeicon-btn')) this.pending = undefined;
      return;
    }
    const label = (source.getAttribute('aria-label') || source.textContent || '').trim();
    if (source.matches('[disabled],[aria-disabled="true"],.platform-action-back,.e-dlg-closeicon-btn') || /^(cancel|close|go back|back)$/i.test(label) || source.closest('nav,[role="tablist"]')) {
      this.pending = undefined;
      return;
    }
    this.pending = {
      source, scope, form: source.closest('form'),
      submit: event.type === 'submit' || source.getAttribute('type') === 'submit', scroll: true,
      previous: new Map(this.errors(scope).map(error => [error, error.textContent!.trim()])),
      busy: false,
      statuses: new Set(Array.from(scope.querySelectorAll('[role="status"]')).map(status => status.textContent?.trim() || '')),
    };
    this.schedule();
  };

  private readonly onUserMove = (event: Event): void => {
    if (event instanceof KeyboardEvent && !['Tab', 'PageDown', 'PageUp', 'Home', 'End', 'ArrowDown', 'ArrowUp'].includes(event.key)) return;
    if (this.pending) this.pending.scroll = false;
  };

  private schedule(): void {
    if (this.frame) return;
    this.frame = this.document.defaultView?.requestAnimationFrame(() => {
      this.frame = 0;
      this.update();
    }) || 0;
  }

  private update(): void {
    for (const [source, mirror] of this.mirrors) {
      if (!isErrorVisible(source) || !mirror.node.isConnected || source.textContent?.trim() !== mirror.text) {
        this.unlinkDescription(mirror.action, source.id);
        mirror.node.remove();
        this.mirrors.delete(source);
      }
    }
    const action = this.pending;
    if (!action?.scope.isConnected || !action.source.isConnected) { this.pending = undefined; return; }
    const busy = action.source.matches('[disabled],[aria-disabled="true"]') || !!action.scope.querySelector('[aria-busy="true"]');
    if (busy) action.busy = true;
    if (action.submit && action.form) {
      const invalid = Array.from(action.form.querySelectorAll<HTMLElement>('.ng-invalid.ng-touched,[aria-invalid="true"]'))
        .map(host => host.matches('input,textarea,select,[contenteditable="true"]') ? host : host.querySelector<HTMLElement>('input:not([type="hidden"]),textarea,select,[role="combobox"],[contenteditable="true"]'))
        .find((field): field is HTMLElement => !!field && !field.matches('[disabled],[type="hidden"]') && isErrorVisible(field));
      if (invalid) {
        if (action.scroll) { invalid.focus({ preventScroll: true }); revealCrmError(invalid); }
        this.pending = undefined;
        return;
      }
    }
    const errors = this.errors(action.scope);
    const error = errors.find(candidate => action.previous.get(candidate) !== candidate.textContent!.trim())
      || (!busy && (action.submit || action.busy) ? errors[0] : undefined);
    if (!error) {
      const completed = Array.from(action.scope.querySelectorAll<HTMLElement>('[role="status"]')).some(status => {
        const text = status.textContent?.trim() || '';
        return isErrorVisible(status) && text && !action.statuses.has(text) && !status.closest('[aria-busy="true"]') &&
          !/loading|saving|processing|checking|uploading|sending|generating|please wait|…/i.test(text);
      });
      if ((!busy && action.busy) || completed) this.pending = undefined;
      return;
    }
    this.pending = undefined;
    const anchor = action.source.closest<HTMLElement>(actionRowSelector) || action.source.closest<HTMLElement>('.e-grid') || action.source;
    const errorBounds = error.getBoundingClientRect(), actionBounds = anchor.getBoundingClientRect();
    let target = error;
    // Retain the original accessible alert and add a visual copy beside distant controls.
    // Do not reparent Angular-managed nodes or duplicate interactive Retry controls.
    if (Math.abs(errorBounds.top - actionBounds.top) > 180 && !error.querySelector('button,a,input')) {
      const previous = this.mirrors.get(error);
      if (previous) { previous.node.remove(); this.unlinkDescription(previous.action, error.id); }
      const node = this.document.createElement('div');
      node.className = 'crm-action-error';
      node.setAttribute('aria-hidden', 'true');
      const text = error.textContent!.trim();
      node.textContent = text;
      anchor.after(node);
      if (!error.id) error.id = `crm-action-error-${++nextActionErrorId}`;
      const descriptions = new Set((action.source.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean));
      descriptions.add(error.id);
      action.source.setAttribute('aria-describedby', [...descriptions].join(' '));
      this.mirrors.set(error, { node, text, action: action.source });
      target = node;
    }
    if (action.scroll) {
      // Visual copies are hidden from screen readers to avoid announcing the same error twice.
      if (target !== error) target.removeAttribute('aria-hidden');
      revealCrmError(target);
      if (target !== error) target.setAttribute('aria-hidden', 'true');
    }
  }

  private unlinkDescription(action: HTMLElement, id: string): void {
    const ids = (action.getAttribute('aria-describedby') || '').split(/\s+/).filter(value => value && value !== id);
    if (ids.length) action.setAttribute('aria-describedby', ids.join(' '));
    else action.removeAttribute('aria-describedby');
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.document.defaultView?.cancelAnimationFrame(this.frame);
    this.document.removeEventListener('click', this.onAction, true);
    this.document.removeEventListener('submit', this.onAction, true);
    for (const event of ['input', 'wheel', 'touchmove', 'keydown']) this.document.removeEventListener(event, this.onUserMove, true);
    for (const [source, mirror] of this.mirrors) { this.unlinkDescription(mirror.action, source.id); mirror.node.remove(); }
  }
}
