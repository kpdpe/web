import { DecimalPipe } from '@angular/common';
import { Component, ElementRef, Input, Output, EventEmitter, ViewChild, computed, signal } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { ContactChoice, contactChoices, matchingContacts, updateContactSelection } from './contact-selection';

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-bulk-contact-picker',
  imports: [DecimalPipe, ButtonModule, CheckBoxModule, TextBoxModule, DropDownListModule, DialogModule],
  templateUrl: './bulk-contact-picker.component.html',
  styleUrl: './bulk-contact-picker.component.css',
})
export class BulkContactPickerComponent {
  @ViewChild('groupTrigger', { read: ElementRef }) groupTrigger?: ElementRef<HTMLButtonElement>;
  @Input() groupMode = false;
  private currentContext = '';
  @Input() set selectionContext(value: string) {
    if (value !== this.currentContext) { this.close(); this.selection.set(new Set()); this.currentContext = value; }
  }
  readonly groupMetadata = signal(new Map<string, { description: string; count: number | null }>());
  @Input() set groups(value: readonly Record<string, unknown>[]) {
    const records: Record<string, unknown>[] = value.map(row => ({ ...row, id: row['id'] || row['contact_group_id'] }));
    this.rows.set(contactChoices(records));
    this.groupMetadata.set(new Map(records.map(row => {
      const summary = row['outreach_summary'] as Record<string, unknown> | undefined;
      const count = summary?.['total_count'];
      return [String(row['id']), { description: String(row['description'] || ''), count: typeof count === 'number' && Number.isFinite(count) && count >= 0 ? count : null }];
    })));
  }
  readonly sort = signal('name-asc');
  readonly sortOptions = [
    { id: 'name-asc', name: 'Name A–Z' }, { id: 'name-desc', name: 'Name Z–A' },
    { id: 'count-desc', name: 'Most contacts' }, { id: 'count-asc', name: 'Fewest contacts' },
  ];
  get selectedGroupNames(): string {
    const names = new Map(this.rows().map(row => [row.id, row.name]));
    const selected = [...new Set(this.control.value ?? [])];
    return selected.slice(0, 3).map(id => names.get(id) || 'Unavailable group').join(', ') + (selected.length > 3 ? ' +' + (selected.length - 3) + ' more' : '');
  }
  readonly matchesPartial = computed(() => !this.allMatchesSelected() && this.matches().some(row => this.selection().has(row.id)));
  selectMatchingGroups(checked: boolean): void { this.toggle(this.matches().map(row => row.id), checked); }
  showGroups(selected: boolean): void { this.selectedOnly.set(selected); this.page.set(0); }
  sortGroups(value: string): void { this.sort.set(value); this.page.set(0); }
  clearCommittedGroups(): void {
    if (this.disabled || this.loading || this.loadError || this.control.disabled) return;
    this.control.setValue([]); this.control.markAsDirty(); this.control.markAsTouched(); this.selectionApplied.emit([]);
  }
  @Input() disabled = false;
  @Input() loading = false;
  @Input() loadError = '';
  @Input() selectionHint = 'Selections apply to this form. Save or submit the form to keep them.';
  @Output() readonly selectionApplied = new EventEmitter<string[]>();
  @Input({ required: true }) control!: FormControl<string[] | null>;
  readonly rows = signal<ContactChoice[]>([]);
  @Input() set contacts(value: readonly Record<string, unknown>[]) { this.rows.set(contactChoices(value)); }
  readonly open = signal(false);
  readonly query = signal('');
  readonly letter = signal('All');
  readonly selectedOnly = signal(false);
  readonly selection = signal(new Set<string>());
  readonly page = signal(0);
  readonly pageSize = 25;
  readonly letters = ['All', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ', '#'];
  readonly mobileLetters = computed(() => this.letters.filter(value => value === 'All' || matchingContacts(this.rows(), this.query(), value).length > 0));
  readonly matches = computed(() => {
    if (!this.groupMode) return matchingContacts(this.rows(), this.query(), this.letter(), this.selectedOnly() ? this.selection() : undefined);
    const query = this.query().trim().toLocaleLowerCase();
    const metadata = this.groupMetadata();
    return this.rows().filter(row => (!this.selectedOnly() || this.selection().has(row.id))
      && (!query || (row.name + ' ' + (metadata.get(row.id)?.description || '')).toLocaleLowerCase().includes(query)))
      .sort((a, b) => {
        const name = a.name.localeCompare(b.name, undefined, { sensitivity: 'base', numeric: true }) || a.id.localeCompare(b.id);
        if (this.sort() === 'name-desc') return -name;
        if (this.sort().startsWith('count')) {
          const left = metadata.get(a.id)?.count; const right = metadata.get(b.id)?.count;
          if (left == null || right == null) return left == null && right == null ? name : left == null ? 1 : -1;
          return (this.sort() === 'count-desc' ? right - left : left - right) || name;
        }
        return name;
      });
  });
  readonly pageCount = computed(() => Math.max(1, Math.ceil(this.matches().length / this.pageSize)));
  readonly currentPage = computed(() => Math.min(this.page(), this.pageCount() - 1));
  readonly pageRows = computed(() => this.matches().slice(this.currentPage() * this.pageSize, (this.currentPage() + 1) * this.pageSize));
  readonly pageSelected = computed(() => this.pageRows().length > 0 && this.pageRows().every(row => this.selection().has(row.id)));
  readonly pagePartial = computed(() => !this.pageSelected() && this.pageRows().some(row => this.selection().has(row.id)));
  readonly allMatchesSelected = computed(() => this.matches().length > 0 && this.matches().every(row => this.selection().has(row.id)));
  readonly unavailableCount = computed(() => {
    const available = new Set(this.rows().map(row => row.id));
    return [...this.selection()].filter(id => !available.has(id)).length;
  });
  get selectedCount(): number { return new Set(this.control.value ?? []).size; }
  begin(): void {
    if (this.loading || this.loadError || this.disabled || this.control.disabled) return;
    this.selection.set(new Set(this.control.value ?? [])); this.query.set(''); this.letter.set('All'); this.selectedOnly.set(false); this.sort.set('name-asc'); this.page.set(0); this.open.set(true);
  }
  close(): void {
    const wasOpen = this.open();
    this.open.set(false);
    if (wasOpen) queueMicrotask(() => this.groupTrigger?.nativeElement.focus());
  }
  apply(): void {
    if (this.loading || this.loadError || this.disabled || this.control.disabled) return;
    this.control.setValue([...this.selection()]); this.control.markAsDirty(); this.control.markAsTouched(); this.selectionApplied.emit([...this.selection()]); this.close();
  }
  search(value: string): void { this.query.set(value); this.page.set(0); }
  chooseLetter(value: string): void { this.letter.set(value); this.page.set(0); }
  toggleSelected(): void { this.selectedOnly.update(value => !value); this.page.set(0); }
  letterAvailable(value: string): boolean { return value === 'All' || matchingContacts(this.rows(), this.query(), value).length > 0; }
  toggle(ids: string[], checked: boolean): void { this.selection.update(current => updateContactSelection(current, ids, checked)); }
  selectPage(checked: boolean): void { this.toggle(this.pageRows().map(row => row.id), checked); }
  selectMatches(): void { this.toggle(this.matches().map(row => row.id), true); }
  clear(): void { this.selection.set(new Set()); this.page.set(0); }
}
