import { Component, Input, computed, output, signal } from '@angular/core';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { recordArray } from '../../shared/forms/value-conversion';

type DonorGroup = Record<string, unknown>;

@Component({
  selector: 'app-outreach-donor-selector',
  imports: [ButtonModule, CheckBoxModule, TextBoxModule, DropDownListModule],
  templateUrl: './outreach-donor-selector.component.html',
  styleUrl: './outreach-donor-selector.component.css',
})
export class OutreachDonorSelectorComponent {
  readonly groups = signal<readonly DonorGroup[]>([]);
  @Input() set donorGroups(value: unknown) { this.groups.set(recordArray(value)); }
  @Input() disabled = false;
  @Input() loading = false;
  readonly selectionChange = output<{ groups: readonly DonorGroup[]; checked: boolean }>();
  readonly search = signal('');
  readonly filter = signal('all');
  readonly filters = [
    { text: 'All Groups', value: 'all' },
    { text: 'Selected', value: 'selected' },
    { text: 'Unselected', value: 'unselected' },
  ];
  readonly filterFields = { text: 'text', value: 'value' };
  private readonly selectionRevision = signal(0);
  readonly selected = computed(() => {
    this.selectionRevision();
    return this.groups().filter(group => group['selected'] === true);
  });
  readonly visible = computed(() => {
    this.selectionRevision();
    const query = this.search().trim().toLocaleLowerCase();
    return this.groups().filter(group =>
      this.groupName(group).toLocaleLowerCase().includes(query) &&
      (this.filter() === 'all' ||
        (group['selected'] === true) === (this.filter() === 'selected')));
  });
  readonly allSelected = computed(() => this.groups().length > 0 && this.selected().length === this.groups().length);
  readonly partiallySelected = computed(() => this.selected().length > 0 && !this.allSelected());
  readonly metrics = computed(() => [
    { key: 'contact_count', label: 'Contacts' },
    { key: 'email_eligible_count', label: 'Email Eligible' },
    { key: 'sms_eligible_count', label: 'SMS Eligible' },
  ].filter(metric => this.groups().some(group => metric.key in group)));

  count(group: DonorGroup, key: string): number | null {
    const value = group[key];
    return typeof value === 'number' && Number.isInteger(value) && value >= 0 ? value : null;
  }

  selectedTotal(key: string): number | null {
    const counts = this.selected().map(group => this.count(group, key));
    return counts.some(count => count === null) ? null : counts.reduce<number>((sum, count) => sum + count!, 0);
  }

  readonly hasEstimates = computed(() => this.groups().some(group => this.estimate(group) !== null));
  readonly selectedEstimate = computed(() => {
    const selected = this.selected();
    if (!selected.length || selected.some(group => this.estimate(group) === null)) return null;
    return selected.reduce((total, group) => total + this.estimate(group)!, 0);
  });

  groupName(group: DonorGroup): string {
    return String(group['group_name'] || group['group_id'] || 'Unnamed donor group');
  }

  estimate(group: DonorGroup): number | null {
    const value = group['estimated_recipient_count'];
    return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : null;
  }

  setSearch(value: string | null | undefined): void { this.search.set(value ?? ''); }

  select(groups: readonly DonorGroup[], checked: boolean | undefined): void {
    if (this.disabled || this.loading) return;
    // The owner updates the existing recommendation objects synchronously.
    // This revision refreshes derived views without introducing selection state.
    this.selectionChange.emit({ groups, checked: checked === true });
    this.selectionRevision.update(value => value + 1);
  }
}
