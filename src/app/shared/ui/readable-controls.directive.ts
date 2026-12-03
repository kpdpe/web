import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { afterEveryRender, Directive, ElementRef, inject, NgZone, OnDestroy, PLATFORM_ID } from '@angular/core';

/** Keeps clipped single-line values readable without changing the underlying control. */
@Directive({ selector: '[appReadableControls]' })
export class ReadableControlsDirective implements OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly document = inject(DOCUMENT);
  private readonly zone = inject(NgZone);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly notes = new Map<HTMLInputElement, HTMLElement>();
  private readonly observed = new Set<HTMLInputElement>();
  private mutations?: MutationObserver;
  private sizes?: ResizeObserver;
  private frame = 0;
  private destroyed = false;
  private readonly refresh = () => this.schedule();

  constructor() {
    afterEveryRender(() => {
      if (!this.browser || this.destroyed) return;
      this.zone.runOutsideAngular(() => {
        if (!this.mutations) {
          this.mutations = new MutationObserver(this.refresh);
          this.mutations.observe(this.document.body, {
            childList: true, subtree: true, attributes: true,
            attributeFilter: ['class', 'style', 'value', 'hidden', 'aria-hidden'],
          });
          this.sizes = new ResizeObserver(this.refresh);
          for (const event of ['input', 'change', 'focusout']) {
            this.document.addEventListener(event, this.refresh, true);
          }
          this.document.defaultView?.addEventListener('resize', this.refresh);
        }
        this.schedule();
      });
    });
  }

  private schedule(): void {
    if (this.frame || this.destroyed) return;
    this.zone.runOutsideAngular(() => {
      this.frame = this.document.defaultView?.requestAnimationFrame(() => {
        this.frame = 0;
        this.updateValues();
      }) ?? 0;
    });
  }

  private updateValues(): void {
    const active = this.host.classList.contains('platform-page');
    const inputs = active
      ? Array.from(this.document.querySelectorAll<HTMLInputElement>(
          '#main-content.platform-page input, .e-dialog input',
        ))
      : [];
    const current = new Set<HTMLInputElement>();
    for (const input of inputs) {
      // Never echo passwords, hidden fields, payment credentials, or one-time codes.
      if (!['text', 'email', 'tel', 'url', 'number', 'search', 'date', 'time', 'datetime-local'].includes(input.type) ||
          /(^|\s)(cc-|one-time-code|\S*password)/i.test(input.autocomplete) ||
          input.closest('[hidden], [aria-hidden="true"], .e-numeric-hidden') ||
          input.clientWidth === 0 || input.getClientRects().length === 0) continue;
      current.add(input);
      if (!this.observed.has(input)) {
        this.sizes?.observe(input);
        this.observed.add(input);
      }
      const value = input.value;
      if (!value || input.scrollWidth <= input.clientWidth + 1) {
        this.removeNote(input);
        continue;
      }
      let note = this.notes.get(input);
      if (!note?.isConnected) {
        note = this.document.createElement('span');
        note.className = 'platform-control-full-value';
        // The input already exposes the full value to assistive technology.
        note.setAttribute('aria-hidden', 'true');
        const control = input.closest(
          'ejs-textbox, ejs-numerictextbox, ejs-datepicker, ejs-datetimepicker, ejs-daterangepicker, ejs-timepicker, ejs-dropdownlist, ejs-combobox, ejs-autocomplete, ejs-maskedtextbox',
        ) ?? input.closest('.e-input-group, .e-float-input') ?? input;
        control.after(note);
        this.notes.set(input, note);
      }
      if (note.textContent !== value) note.textContent = value;
    }
    for (const input of this.observed) {
      if (!current.has(input)) {
        this.sizes?.unobserve(input);
        this.observed.delete(input);
        this.removeNote(input);
      }
    }
  }

  private removeNote(input: HTMLInputElement): void {
    this.notes.get(input)?.remove();
    this.notes.delete(input);
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.mutations?.disconnect();
    this.sizes?.disconnect();
    this.document.defaultView?.cancelAnimationFrame(this.frame);
    this.document.defaultView?.removeEventListener('resize', this.refresh);
    for (const event of ['input', 'change', 'focusout']) {
      this.document.removeEventListener(event, this.refresh, true);
    }
    for (const input of this.notes.keys()) this.removeNote(input);
  }
}
