import { describe, expect, it, vi } from 'vitest';
import { ReadMoreComponent } from './read-more.component';
vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);

describe('Source Read More behavior', () => {
  it('toggles complete-word text without mutating its input', () => {
    const component = new ReadMoreComponent();
    component.content = 'Support our local community today';
    component.limit = 14;
    component.ngOnChanges();
    expect(component.displayedContent()).toBe('Support our...');
    component.toggleContent();
    expect(component.displayedContent()).toBe(component.content);
    component.toggleContent();
    expect(component.displayedContent()).toBe('Support our...');
    expect(component.content).toBe('Support our local community today');
  });
  it('resets expansion for a new campaign and safely handles absent descriptions', () => {
    const component = new ReadMoreComponent();
    component.content = 'a'.repeat(150);
    component.ngOnChanges();
    expect(component.displayedContent()).toBe('a'.repeat(120) + '...');
    component.toggleContent();
    component.content = null;
    component.ngOnChanges();
    expect(component.expanded()).toBe(false);
    expect(component.canExpand()).toBe(false);
    expect(component.displayedContent()).toBe('');
  });
  it('supports exact-length and character-based limits', () => {
    const component = new ReadMoreComponent();
    component.content = 'hello world';
    component.limit = 11;
    component.ngOnChanges();
    expect(component.canExpand()).toBe(false);
    component.limit = 8;
    component.completeWords = false;
    component.ngOnChanges();
    expect(component.displayedContent()).toBe('hello wo...');
  });
});
