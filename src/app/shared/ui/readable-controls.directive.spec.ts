import { ElementRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ReadableControlsDirective } from './readable-controls.directive';

describe('Post-login control value readability', () => {
  let host: HTMLElement;
  let directive: ReadableControlsDirective;
  beforeEach(() => {
    host = document.createElement('main');
    host.id = 'main-content';
    host.className = 'platform-page';
    document.body.append(host);
    TestBed.configureTestingModule({ providers: [{ provide: ElementRef, useValue: new ElementRef(host) }] });
    directive = TestBed.runInInjectionContext(() => new ReadableControlsDirective());
  });
  afterEach(() => {
    directive.ngOnDestroy();
    host.remove();
    document.querySelectorAll('.test-value-dialog').forEach(element => element.remove());
  });
  function input(value: string, width = 80, parent = host): HTMLInputElement {
    const element = document.createElement('input');
    element.value = value;
    let availableWidth = width;
    Object.defineProperty(element, 'clientWidth', { get: () => availableWidth, configurable: true });
    Object.defineProperty(element, 'scrollWidth', { get: () => Math.max(availableWidth, element.value.length * 9) });
    element.getClientRects = () => [{ width: availableWidth }] as unknown as DOMRectList;
    parent.append(element);
    return element;
  }
  function refresh(): void { directive['updateValues'](); }
  it('shows the entire clipped currency value without changing the control', () => {
    const amount = input('$200,000,000.00');
    refresh();
    expect(host.querySelector('.platform-control-full-value')?.textContent).toBe('$200,000,000.00');
    expect(amount.value).toBe('$200,000,000.00');
    expect(amount.disabled).toBe(false);
  });
  it('does not add a duplicate for a value that fits', () => {
    input('$20.00', 300);
    refresh();
    expect(host.querySelector('.platform-control-full-value')).toBeNull();
  });
  it('updates programmatically changed values and removes a note when it fits', () => {
    const field = input('A long selected organization name');
    refresh();
    field.value = 'Another long selected organization';
    refresh();
    expect(host.querySelector('.platform-control-full-value')?.textContent).toBe(field.value);
    field.value = 'Short';
    refresh();
    expect(host.querySelector('.platform-control-full-value')).toBeNull();
  });
  it('removes notes when a responsive layout gives the input more room', () => {
    const field = input('January 25, 2026 10:30 AM');
    refresh();
    Object.defineProperty(field, 'clientWidth', { value: 500 });
    refresh();
    expect(host.querySelector('.platform-control-full-value')).toBeNull();
  });
  it('never echoes passwords, hidden fields, or payment credentials', () => {
    input('a-private-password').type = 'password';
    input('a-hidden-value').type = 'hidden';
    input('4111111111111111').autocomplete = 'cc-number';
    input('a-long-one-time-code').autocomplete = 'one-time-code';
    refresh();
    expect(host.querySelector('.platform-control-full-value')).toBeNull();
  });
  it('shows content as text rather than markup', () => {
    const field = input('<img src=x onerror=alert(1)>');
    refresh();
    const note = host.querySelector('.platform-control-full-value');
    expect(note?.textContent).toBe(field.value);
    expect(note?.querySelector('img')).toBeNull();
  });
  it('covers workspace dialogs and removes all notes on public pages', () => {
    const dialog = document.createElement('div');
    dialog.className = 'e-dialog test-value-dialog';
    document.body.append(dialog);
    input('A long dialog selection value', 80, dialog);
    refresh();
    expect(dialog.querySelector('.platform-control-full-value')).not.toBeNull();
    host.classList.remove('platform-page');
    refresh();
    expect(document.querySelector('.platform-control-full-value')).toBeNull();
  });
  it('cleans up values when controls are removed', () => {
    const field = input('A long selected item value');
    refresh();
    field.remove();
    refresh();
    expect(host.querySelector('.platform-control-full-value')).toBeNull();
  });
});
