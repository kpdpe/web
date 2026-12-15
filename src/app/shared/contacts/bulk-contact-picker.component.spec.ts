import { describe, it, expect, vi } from 'vitest';
import { FormControl } from '@angular/forms';
const widgets = vi.hoisted(() => () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', widgets);
vi.mock('@syncfusion/ej2-angular-inputs', widgets);
vi.mock('@syncfusion/ej2-angular-dropdowns', widgets);
vi.mock('@syncfusion/ej2-angular-popups', widgets);
import { BulkContactPickerComponent } from './bulk-contact-picker.component';

function picker(count = 50) {
  const component = new BulkContactPickerComponent();
  component.groupMode = true;
  component.control = new FormControl<string[] | null>(['group-49']);
  component.groups = Array.from({ length: count }, (_, index) => ({ id: 'group-' + index, name: 'Group ' + index, description: index % 2 ? 'Donors' : 'Volunteers', outreach_summary: { total_count: index } }));
  component.begin();
  return component;
}

describe('Shared picker contact group mode', () => {
  it('keeps pending changes separate and cancels without changing the committed audience', () => {
    const component = picker();
    component.toggle(['group-1'], true);
    component.clear();
    component.close();
    expect(component.control.value).toEqual(['group-49']);
    expect(component.control.pristine).toBe(true);
    component.begin();
    expect([...component.selection()]).toEqual(['group-49']);
  });
  it('applies selection once, marks the form dirty, and permits an empty audience', () => {
    const component = picker();
    const emit = vi.spyOn(component.selectionApplied, 'emit');
    component.clear(); component.apply();
    expect(component.control.value).toEqual([]);
    expect(component.control.dirty).toBe(true);
    expect(emit).toHaveBeenCalledExactlyOnceWith([]);
    expect(component.open()).toBe(false);
  });
  it('selects all matching groups across pages while preserving selections outside the search', () => {
    const component = picker(200);
    component.search('volunteers');
    component.selectMatchingGroups(true);
    expect(component.selection().size).toBe(101);
    expect(component.selection().has('group-49')).toBe(true);
    expect(component.allMatchesSelected()).toBe(true);
    component.toggle(['group-0'], false);
    expect(component.matchesPartial()).toBe(true);
    component.sortGroups('count-desc');
    component.page.set(2);
    expect(component.selection().size).toBe(100);
    component.search('missing');
    expect(component.matches()).toHaveLength(0);
    expect(component.selection().size).toBe(100);
    component.search(''); component.showGroups(true);
    expect(component.matches()).toHaveLength(100);
  });
  it('shows at most three names and never invents membership counts', () => {
    const component = picker();
    component.control.setValue(['group-1', 'group-2', 'group-3', 'group-4']);
    expect(component.selectedGroupNames).toBe('Group 1, Group 2, Group 3 +1 more');
    component.groups = [{ id: 'empty', name: 'Empty', outreach_summary: { total_count: 0 } }, { id: 'unknown', name: 'Unknown' }];
    expect(component.groupMetadata().get('empty')?.count).toBe(0);
    expect(component.groupMetadata().get('unknown')?.count).toBeNull();
  });
  it('deselects only search matches and sorts unknown counts last', () => {
    const component = picker();
    component.search('volunteers');
    component.selectMatchingGroups(true);
    component.selectMatchingGroups(false);
    expect([...component.selection()]).toEqual(['group-49']);
    component.groups = [{ id: 'unknown', name: 'A' }, { id: 'two', name: 'B', outreach_summary: { total_count: 2 } }, { id: 'zero', name: 'C', outreach_summary: { total_count: 0 } }];
    component.search('');
    component.sortGroups('count-asc');
    expect(component.matches().map(row => row.id)).toEqual(['zero', 'two', 'unknown']);
    component.sortGroups('count-desc');
    expect(component.matches().map(row => row.id)).toEqual(['two', 'zero', 'unknown']);
    expect(component.unavailableCount()).toBe(1);
  });
  it.each([5, 50, 200, 1000, 5000])('bounds rendered rows for %i groups and applies bulk selection to the complete list', count => {
    const component = picker(count);
    component.clear(); component.selectMatchingGroups(true);
    expect(component.selection().size).toBe(count);
    expect(component.pageRows().length).toBeLessThanOrEqual(25);
    component.page.set(component.pageCount() - 1);
    expect(component.pageRows().every(row => component.selection().has(row.id))).toBe(true);
  });
  it('restores focus to the group selector after closing the dialog', async () => {
    const component = picker();
    const focus = vi.fn();
    component.groupTrigger = { nativeElement: { focus } } as any;
    component.close();
    await Promise.resolve();
    expect(focus).toHaveBeenCalledOnce();
  });
  it('closes pending changes on organization or audience context changes', () => {
    const component = picker();
    component.selectionContext = 'another-organization';
    expect(component.open()).toBe(false);
    expect(component.selection().size).toBe(0);
    expect(component.control.value).toEqual(['group-49']);
  });
});
