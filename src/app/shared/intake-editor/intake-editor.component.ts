import { RegistrationAdditionalInfoComponent } from '../registration-additional-info/registration-additional-info.component';
import { CheckBoxSelectionService } from '@syncfusion/ej2-angular-dropdowns';
import { Component, Input, Output, EventEmitter, OnChanges, OnDestroy, ElementRef, inject } from '@angular/core';
import { Subscription } from 'rxjs';
import { DonationAmountConfiguration, DonationIntervalConfiguration, intervalErrors, intervalLabels, givingFrequencies } from './donation-intervals';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

import { ButtonModule, CheckBoxModule, RadioButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import {
  ColorPickerModule,
  NumericTextBoxModule,
  TextBoxModule,
} from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule, MultiSelectModule } from '@syncfusion/ej2-angular-dropdowns';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { IntakePreviewComponent } from '../ui/intake-preview.component';
import { IntakeBankAccountComponent, IntakeBankAccount } from '../ui/intake-bank-account.component';
import { IntakeForm, createDonationAmount, intakePreviewSettings } from './intake-form';
@Component({
  providers: [CheckBoxSelectionService],
  selector: 'app-intake-editor',
  imports: [
    ReactiveFormsModule,
    RegistrationAdditionalInfoComponent,
    ButtonModule,
    CheckBoxModule,
    RadioButtonModule,
    SwitchModule,
    ColorPickerModule,
    NumericTextBoxModule,
    TextBoxModule,
    DropDownListModule,
    MultiSelectModule,
    TabModule,
    IntakePreviewComponent,
    IntakeBankAccountComponent,
  ],

  templateUrl: './intake-editor.component.html',
  styleUrl: './intake-editor.component.css',
})
export class IntakeEditorComponent implements OnChanges, OnDestroy {
  private readonly element: ElementRef<HTMLElement> = inject(ElementRef);
  private intervalSubscription?: Subscription;
  private hasUnsavedPreviewChanges = false;
  private wasLoaded = false;
  private lastPreviewLoaded: boolean | null = null;
  private lastPreviewRevision: number | null = null;
  private lastPreviewUnsaved = false;
  private initializedForm?: IntakeForm;
  readonly givingFrequencies = givingFrequencies;
  activeInterval = '';
  intervalNotice = '';
  readonly labels = intervalLabels;
  readonly optionFields = { text: 'text', value: 'value' };

  private cachedIntervalOptions: { value: string; text: string }[] = [];
  private cachedEnabledOptions: { value: string; text: string }[] = [];
  private cachedRecommendationOptions: { value: string; text: string }[] = [];

  // Syncfusion rebinds changed data sources and closes an open popup. Preserve
  // array identity while the contents are unchanged, including during edits.
  private retainOptions(previous: { value: string; text: string }[], next: { value: string; text: string }[]) {
    return previous.length === next.length && previous.every((item, index) =>
      item.value === next[index].value && item.text === next[index].text) ? previous : next;
  }

  get intervalOptions() {
    const options = givingFrequencies.map(item => ({ value: item.value, text: item.label }));
    this.cachedIntervalOptions = this.retainOptions(this.cachedIntervalOptions, options);
    return this.cachedIntervalOptions;
  }
  get unavailableIntervals(): string[] {
    const supported = this.form.controls.supportedIntervals.value;
    return supported ? (this.form.controls.recurringFrequencies.value ?? []).filter(interval => !supported.includes(interval)) : [];
  }
  removeUnsupportedIntervals(): void {
    const enabled = this.enabledOptions.map(item => item.value);
    this.form.controls.recurringFrequencies.setValue(enabled.length ? enabled : [this.intervalOptions[0].value]);
    this.form.controls.recurringFrequencies.markAsDirty();
    this.intervalNotice = 'Unsupported intervals were disabled. Their saved amount configurations are retained.';
  }
  get enabledOptions() {
    const options = this.intervalOptions.filter(item => this.form.controls.recurringFrequencies.value?.includes(item.value));
    this.cachedEnabledOptions = this.retainOptions(this.cachedEnabledOptions, options);
    return this.cachedEnabledOptions;
  }
  get recommendationOptions() {
    const options = [{ text: 'No recommendation', value: '' }, ...this.enabledOptions];
    this.cachedRecommendationOptions = this.retainOptions(this.cachedRecommendationOptions, options);
    return this.cachedRecommendationOptions;
  }
  get enabledRecommendation(): string {
    const saved = this.form.controls.recommendedFrequency.value ?? '';
    return this.enabledOptions.some(option => option.value === saved) ? saved : '';
  }
  changeRecommendedInterval(event: { value: string; isInteracted?: boolean }): void {
    // Ignore Syncfusion rebinding when a disabled saved value disappears.
    if (event.isInteracted) {
      this.form.controls.recommendedFrequency.setValue(event.value ?? '');
      this.form.controls.recommendedFrequency.markAsDirty();
    }
  }
  get configurations() { return this.form.controls.intervalConfigurations.value; }
  private lastPreviewValue: unknown;
  private previewDraft: Record<string, unknown> | null = null;
  get givingPreviewSettings(): Record<string, unknown> | null {
    const unsaved = this.loaded && this.hasUnsavedPreviewChanges;
    if (this.lastPreviewValue !== this.form.value ||
        this.lastPreviewLoaded !== this.loaded ||
        this.lastPreviewUnsaved !== unsaved) {
      this.lastPreviewValue = this.form.value;
      this.lastPreviewLoaded = this.loaded;
      this.lastPreviewUnsaved = unsaved;
      this.previewDraft = intakePreviewSettings(this.form, this.enabledRecommendation, unsaved);
    }
    return this.previewDraft;
  }
  get selectedConfiguration() { return this.configurations?.find(item => item.interval === this.activeInterval); }
  get currency() { return this.form.controls.currencies.value[0] ?? 'USD'; }
  get currencyDecimals() {
    return Math.min(...this.form.controls.currencies.value.map(currency =>
      new Intl.NumberFormat('en', { style: 'currency', currency }).resolvedOptions().maximumFractionDigits ?? 2));
  }
  get configurationErrors() {
    return intervalErrors(this.configurations ?? [], this.form.controls.recurringFrequencies.value ?? [],
      this.form.controls.minimumDonationAmount.value ?? 1, this.form.controls.maximumPredefinedAmounts.value ?? 0, this.currencyDecimals);
  }

  ngOnChanges(): void {
    const savedPreviewChanged = this.loaded &&
      (!this.wasLoaded || this.lastPreviewRevision !== this.previewRevision);
    if (!this.loaded || savedPreviewChanged) this.hasUnsavedPreviewChanges = false;
    this.wasLoaded = this.loaded;
    this.lastPreviewRevision = this.previewRevision;
    this.intervalSubscription?.unsubscribe();
    this.intervalSubscription = this.form.valueChanges.subscribe(() => {
      this.synchronizeIntervals();
      if (this.loaded) this.hasUnsavedPreviewChanges = true;
    });
    if (this.initializedForm !== this.form || savedPreviewChanged) {
      this.activeInterval = this.effectivePreselected;
      this.initializedForm = this.form;
    }
  }
  ngOnDestroy(): void { this.intervalSubscription?.unsubscribe(); }

  private synchronizeIntervals(): void {
    if (this.configurations === null) return;
    const enabled = this.form.controls.recurringFrequencies.value ?? [];
    let configurations = this.configurations;
    for (const interval of enabled) {
      if (configurations.some(item => item.interval === interval)) continue;
      const defaults: Record<string, number[]> = {
        onetime: [25, 50, 100, 250], monthly: [10, 25, 50, 100], weekly: [5, 10, 15, 25],
        quarterly: [25, 75, 150, 300], annually: [100, 250, 500, 1000],
      };
      const minimum = this.form.controls.minimumDonationAmount.value ?? 1;
      const amounts = (this.currency === 'USD' ? defaults[interval] ?? [] : []).filter(amount => amount >= minimum)
        .slice(0, this.form.controls.maximumPredefinedAmounts.value ?? 0)
        .map((amount, index) => ({ id: crypto.randomUUID(), amount, description: '', display_order: index }));
      configurations = [...configurations, { interval, amounts, default_amount_id: amounts[Math.min(1, amounts.length - 1)]?.id ?? null,
        recommended_amount_id: amounts[2]?.id ?? null, allow_custom_amount: true }];
    }
    if (configurations !== this.configurations) this.form.controls.intervalConfigurations.setValue(configurations, { emitEvent: false });
    if (this.activeInterval && !enabled.includes(this.activeInterval)) this.activeInterval = this.effectivePreselected;
  }

  get effectivePreselected(): string {
    const saved = this.form.controls.defaultFrequency.value ?? '';
    return this.enabledOptions.some(option => option.value === saved) ? saved : this.enabledOptions[0]?.value ?? '';
  }

  toggleFrequency(interval: string, checked: boolean, checkbox?: { checked: boolean; dataBind(): void }): void {
    const enabled = this.form.controls.recurringFrequencies.value ?? [];
    if (checked === enabled.includes(interval)) return;
    if (!checked && enabled.length === 1) {
      this.intervalNotice = 'At least one giving frequency must be enabled.';
      setTimeout(() => { if (checkbox) { checkbox.checked = true; checkbox.dataBind(); } });
      // Rebind the checked value after Syncfusion's attempted uncheck.
      this.form.controls.recurringFrequencies.setValue([...enabled], { emitEvent: false });
      return;
    }
    const next = checked ? [...enabled, interval] : enabled.filter(value => value !== interval);
    this.setEnabledFrequencies(next);
    if (checked) this.activeInterval = interval;
  }

  selectAllFrequencies(): void {
    const added = this.intervalOptions.find(option => !this.form.controls.recurringFrequencies.value?.includes(option.value));
    this.setEnabledFrequencies(this.intervalOptions.map(option => option.value));
    if (added) this.activeInterval = added.value;
  }

  private setEnabledFrequencies(enabled: string[]): void {
    const ordered = this.intervalOptions.filter(option => enabled.includes(option.value)).map(option => option.value);
    this.form.controls.recurringFrequencies.setValue(ordered);
    this.form.controls.recurringFrequencies.markAsDirty();
    this.intervalNotice = '';
    if (!ordered.includes(this.form.controls.defaultFrequency.value ?? '')) {
      this.form.controls.defaultFrequency.setValue(ordered[0]);
      this.form.controls.defaultFrequency.markAsDirty();
      this.intervalNotice = `${intervalLabels[ordered[0]]} is now the preselected giving frequency.`;
    }
    if (!ordered.includes(this.form.controls.recommendedFrequency.value ?? '')) {
      this.form.controls.recommendedFrequency.setValue('');
      this.form.controls.recommendedFrequency.markAsDirty();
    }
  }

  toggleAccordion(interval: string): void {
    this.activeInterval = this.activeInterval === interval ? '' : interval;
  }

  configurationFor(interval: string) {
    return this.configurations?.find(configuration => configuration.interval === interval);
  }

  errorsFor(interval: string): string[] {
    const configuration = this.configurationFor(interval);
    return configuration ? intervalErrors([configuration], [interval],
      this.form.controls.minimumDonationAmount.value ?? 1,
      this.form.controls.maximumPredefinedAmounts.value ?? 0, this.currencyDecimals) : [];
  }

  amountError(configuration: DonationIntervalConfiguration, amount: DonationAmountConfiguration): string {
    const minimum = this.form.controls.minimumDonationAmount.value ?? 1;
    if (amount.amount === null || !Number.isFinite(amount.amount) || amount.amount < minimum || amount.amount <= 0)
      return `Enter an amount of at least ${this.formatAmount(minimum)}.`;
    if (Number(amount.amount.toFixed(this.currencyDecimals)) !== amount.amount)
      return `Use at most ${this.currencyDecimals} decimal places.`;
    if (configuration.amounts.some(row => row.id !== amount.id && row.amount === amount.amount))
      return 'Each suggested amount must be unique within this frequency.';
    return '';
  }

  formatAmount(amount: number): string {
    return new Intl.NumberFormat('en', { style: 'currency', currency: this.currency,
      maximumFractionDigits: this.currencyDecimals }).format(amount);
  }

  amountSummary(configuration: DonationIntervalConfiguration): string {
    if (!configuration.amounts.length) return 'No suggested amounts';
    const summary = configuration.amounts.slice(0, 4).map(row => row.amount === null ? 'Amount required' : this.formatAmount(row.amount)).join(' \u00b7 ');
    return summary + (configuration.amounts.length > 4 ? ` · +${configuration.amounts.length - 4} more` : '');
  }

  updateConfiguration(change: Partial<DonationIntervalConfiguration>): void {
    const control = this.form.controls.intervalConfigurations;
    control.setValue((control.value ?? []).map(item => item.interval === this.activeInterval ? { ...item, ...change } : item));
    control.markAsDirty();
  }
  updateAmount(id: string, change: Partial<DonationAmountConfiguration>): void {
    this.updateConfiguration({ amounts: (this.selectedConfiguration?.amounts ?? []).map(item => item.id === id ? { ...item, ...change } : item) });
  }
  addIntervalAmount(): void {
    const selected = this.selectedConfiguration;
    if (!selected || selected.amounts.length >= (this.form.controls.maximumPredefinedAmounts.value ?? 0)) return;
    const id = crypto.randomUUID();
    this.updateConfiguration({ amounts: [...selected.amounts, { id, amount: null, description: '', display_order: selected.amounts.length }],
      default_amount_id: selected.default_amount_id ?? id });
    setTimeout(() => this.element.nativeElement.querySelector<HTMLInputElement>(`#amount-${id}`)?.focus(), 50);
  }
  removeIntervalAmount(id: string): void {
    const selected = this.selectedConfiguration;
    if (!selected) return;
    const amounts = selected.amounts.filter(item => item.id !== id).map((item, index) => ({ ...item, display_order: index }));
    const defaultId = selected.default_amount_id === id ? amounts[0]?.id ?? null : selected.default_amount_id;
    if (selected.default_amount_id === id) this.intervalNotice = amounts.length ? 'The first remaining amount is now the default.' : 'No default amount remains. Enable custom donations to keep this interval usable.';
    this.updateConfiguration({ amounts, default_amount_id: defaultId,
      recommended_amount_id: selected.recommended_amount_id === id ? null : selected.recommended_amount_id });
  }
  moveAmount(index: number, direction: number): void {
    const amounts = [...(this.selectedConfiguration?.amounts ?? [])];
    const target = index + direction;
    if (target < 0 || target >= amounts.length) return;
    [amounts[index], amounts[target]] = [amounts[target], amounts[index]];
    this.updateConfiguration({ amounts: amounts.map((item, order) => ({ ...item, display_order: order })) });
  }
  @Input({ required: true }) form!: IntakeForm;
  @Input({ required: true }) campaignId = '';
  @Input({ required: true }) organizationId = '';
  @Input({ required: true }) intervals: string[] | { name: string; value: string }[] = [];
  @Input() intervalFields = { text: 'text', value: 'value' };
  @Input() recommendedIntervals: { name: string; value: string }[] | null = null;
  @Input() previewRevision = 0;
  @Input() loaded = false;
  @Input() saving = false;
  @Input() context: 'campaign' | 'home' = 'home';
  @Input() givingModel: 'both' | 'one_time' | 'recurring' = 'both';
  @Input() saveStatus = '';

  @Input() bankAccount: IntakeBankAccount | null = null;
  @Output() readonly bankAccountChange = new EventEmitter<IntakeBankAccount | null>();
  @Output() readonly saveRequested = new EventEmitter<void>();
  @Output() readonly resetRequested = new EventEmitter<void>();

  selectedTabIndex = 0;
  get amountIntervals() { return this.enabledOptions; }
  get additionalInformationFrequencies(): string[] {
    const frequencies = this.form.controls.recurringFrequencies.value ?? [];
    if (this.context !== 'campaign') return frequencies;
    if (this.givingModel === 'one_time') return ['onetime'];
    const recurringFrequencies = frequencies.filter(frequency => frequency !== 'onetime');
    const availableRecurringFrequencies = recurringFrequencies.length ? recurringFrequencies : ['monthly'];
    return this.givingModel === 'recurring'
      ? availableRecurringFrequencies
      : ['onetime', ...availableRecurringFrequencies];
  }
  readonly amountIntervalFields = { text: 'text', value: 'value' };


  get fullWidthEditorSelected(): boolean {
    return this.selectedTabIndex === 4;
  }

  submitSettings(): void {
    const invalid = this.enabledOptions.find(option => this.errorsFor(option.value).length);
    if (invalid) {
      this.selectedTabIndex = 2;
      this.activeInterval = invalid.value;
      this.form.markAllAsTouched();
      setTimeout(() => {
        const panel = this.element.nativeElement.querySelector<HTMLElement>(`[data-frequency="${invalid.value}"]`);
        panel?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        (panel?.querySelector<HTMLElement>('[aria-invalid="true"], input, button'))?.focus();
      });
      return;
    }
    this.saveRequested.emit();
  }

  addDonationAmount(): void {
    const frequency = this.amountIntervals[0]?.value;
    if (!frequency) return;
    const amount = createDonationAmount(new FormBuilder());
    amount.controls.frequency.setValue(frequency);
    this.form.controls.predefinedAmounts.push(amount);
  }
  removeDonationAmount(index: number): void {
    this.form.controls.predefinedAmounts.removeAt(index);
  }
}
