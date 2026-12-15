import { DecimalPipe } from '@angular/common';
import { Component, Input, Output, EventEmitter, computed, signal } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { ContactChoice, contactChoices, matchingContacts, updateContactSelection } from './contact-selection';

@Component({
  selector: 'app-bulk-contact-picker',
  imports: [DecimalPipe, ButtonModule, CheckBoxModule, TextBoxModule, DropDownListModule, DialogModule],
  templateUrl: './bulk-contact-picker.component.html',
  styleUrl: './bulk-contact-picker.component.css',
})
export class BulkContactPickerComponent {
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
  readonly matches = computed(() => matchingContacts(this.rows(), this.query(), this.letter(), this.selectedOnly() ? this.selection() : undefined));
  readonly pageCount = computed(() => Math.max(1, Math.ceil(this.matches().length / this.pageSize)));
  readonly currentPage = computed(() => Math.min(this.page(), this.pageCount() - 1));
  readonly pageRows = computed(() => this.matches().slice(this.currentPage() * this.pageSize, (this.currentPage() + 1) * this.pageSize));
  readonly pageSelected = computed(() => this.pageRows().length > 0 && this.pageRows().every(row => this.selection().has(row.id)));
  readonly pagePartial = computed(() => !this.pageSelected() && this.pageRows().some(row => this.selection().has(row.id)));
  readonly allMatchesSelected = computed(() => this.matches().length > 0 && this.matches().every(row => this.selection().has(row.id)));
  readonly unavailableCount = computed(() => [...this.selection()].filter(id => !this.rows().some(row => row.id === id)).length);
  get selectedCount(): number { return new Set(this.control.value ?? []).size; }
  begin(): void {
    if (this.loading || this.loadError || this.disabled || this.control.disabled) return;
    this.selection.set(new Set(this.control.value ?? [])); this.query.set(''); this.letter.set('All'); this.selectedOnly.set(false); this.page.set(0); this.open.set(true);
  }
  close(): void { this.open.set(false); }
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