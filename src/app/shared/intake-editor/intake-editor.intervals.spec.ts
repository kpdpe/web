import { ElementRef, Injector, runInInjectionContext } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { IntakeEditorComponent } from './intake-editor.component';
import { createIntakeForm, patchIntakeForm, intakePayload } from './intake-form';

// These tests exercise editor state. The real Syncfusion renderer is covered by browser verification.
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ ButtonModule: class {}, CheckBoxModule: class {}, RadioButtonModule: class {}, SwitchModule: class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => ({ ColorPickerModule: class {}, NumericTextBoxModule: class {}, TextBoxModule: class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ CheckBoxSelectionService: class {}, DropDownListModule: class {}, MultiSelectModule: class {} }));
vi.mock('@syncfusion/ej2-angular-navigations', () => ({ TabModule: class {} }));
vi.mock('./donation-policy-review.component', () => ({ DonationPolicyReviewComponent: class {} }));
vi.mock('../registration-additional-info/registration-additional-info.component', () => ({ RegistrationAdditionalInfoComponent: class {} }));
vi.mock('../ui/intake-preview.component', () => ({ IntakePreviewComponent: class {} }));
vi.mock('../ui/intake-bank-account.component', () => ({ IntakeBankAccountComponent: class {} }));
vi.mock('../ui/confirm-action', () => ({ confirmAction: vi.fn(async () => true) }));

describe('Giving Options interval editor', () => {
  let editor: IntakeEditorComponent;
  beforeEach(() => {
    const injector = Injector.create({ providers: [{ provide: ElementRef, useValue: new ElementRef(document.createElement('div')) }] });
    editor = runInInjectionContext(injector, () => new IntakeEditorComponent());
    editor.form = createIntakeForm(new FormBuilder(), 'campaign');
    editor.intervals = ['onetime', 'monthly', 'quarterly'];
    patchIntakeForm(editor.form, new FormBuilder(), {
      maximum_predefined_amounts: 20, recurring_frequencies: ['onetime', 'monthly'],
      default_frequency: 'onetime', recommended_frequency: 'monthly', allow_custom_donation: true,
      predefined_amounts: [{ amount: 55, description: 'Existing impact', frequency: 'onetime' },
        { amount: 25, description: '', frequency: 'monthly' }],
    }, 'campaign');
    editor.ngOnChanges();
  });
  afterEach(() => editor.ngOnDestroy());
  it('keeps dropdown sources stable until available or enabled intervals change', () => {
    const available = editor.intervalOptions;
    const enabled = editor.enabledOptions;
    const recommended = editor.recommendationOptions;
    editor.form.controls.minimumDonationAmount.setValue(2);
    expect(editor.intervalOptions).toBe(available);
    expect(editor.enabledOptions).toBe(enabled);
    expect(editor.recommendationOptions).toBe(recommended);
    editor.form.controls.recurringFrequencies.setValue(['onetime']);
    expect(editor.intervalOptions).toBe(available);
    expect(editor.enabledOptions.map(option => option.value)).toEqual(['onetime']);
    expect(editor.enabledOptions).not.toBe(enabled);
    expect(editor.recommendationOptions.map(option => option.value)).toEqual(['', 'onetime']);
    editor.form.controls.supportedIntervals.setValue(['onetime']);
    expect(editor.intervalOptions).toBe(available);
    expect(editor.intervalOptions).toHaveLength(6);
  });
  it('limits legacy amount choices and new rows to enabled intervals without deleting disabled amounts', () => {
    editor.form.controls.intervalConfigurations.setValue(null);
    const saved = editor.form.controls.predefinedAmounts.getRawValue();
    editor.form.controls.recurringFrequencies.setValue(['onetime']);
    expect(editor.amountIntervals.map(option => option.value)).toEqual(['onetime']);
    editor.form.controls.recurringFrequencies.setValue(['monthly']);
    expect(editor.amountIntervals.map(option => option.value)).toEqual(['monthly']);
    expect(editor.form.controls.predefinedAmounts.getRawValue()).toEqual(saved);
    editor.addDonationAmount();
    expect(editor.form.controls.predefinedAmounts.at(-1).controls.frequency.value).toBe('monthly');
    editor.form.controls.recurringFrequencies.setValue([]);
    const count = editor.form.controls.predefinedAmounts.length;
    editor.addDonationAmount();
    expect(editor.form.controls.predefinedAmounts.length).toBe(count);
    editor.form.controls.recurringFrequencies.setValue(['onetime', 'monthly']);
    expect(editor.amountIntervals.map(option => option.value)).toEqual(['onetime', 'monthly']);
    expect(editor.form.controls.predefinedAmounts.getRawValue().slice(0, saved.length)).toEqual(saved);
  });
  it('changes custom amounts only for the containing frequency', () => {
    const original = structuredClone(editor.configurationFor('onetime'));
    editor.activeInterval = 'monthly';
    editor.updateConfiguration({ allow_custom_amount: false });
    expect(editor.configurationFor('monthly')?.allow_custom_amount).toBe(false);
    expect(editor.configurationFor('onetime')).toEqual(original);
    const payload = intakePayload(editor.form, null, 'campaign');
    const reloaded = createIntakeForm(new FormBuilder(), 'campaign');
    patchIntakeForm(reloaded, new FormBuilder(), { ...payload, maximum_predefined_amounts: 20 }, 'campaign');
    expect(reloaded.controls.intervalConfigurations.value?.find(item => item.interval === 'monthly')?.allow_custom_amount).toBe(false);
  });
  it('adds and removes only within the active interval and repairs references', () => {
    const monthly = structuredClone(editor.configurations![1]);
    editor.addIntervalAmount();
    expect(editor.selectedConfiguration!.amounts[1].amount).toBeNull();
    expect(editor.configurations![1]).toEqual(monthly);
    const removed = editor.selectedConfiguration!.amounts[0].id;
    editor.updateConfiguration({ recommended_amount_id: removed });
    editor.removeIntervalAmount(removed);
    expect(editor.selectedConfiguration!.default_amount_id).toBe(editor.selectedConfiguration!.amounts[0].id);
    expect(editor.selectedConfiguration!.recommended_amount_id).toBeNull();
    expect(editor.intervalNotice).toContain('first remaining');
  });
  it('keeps editing tabs independent of the donor default and retains unsaved values', () => {
    const id = editor.selectedConfiguration!.amounts[0].id;
    editor.updateAmount(id, { amount: 75 });
    editor.activeInterval = 'monthly';
    expect(editor.form.controls.defaultFrequency.value).toBe('onetime');
    expect(editor.selectedConfiguration!.amounts[0].amount).toBe(25);
    editor.activeInterval = 'onetime';
    expect(editor.selectedConfiguration!.amounts[0].amount).toBe(75);
  });
  it('restores disabled configurations without restoring a cleared recommendation', () => {
    const monthly = structuredClone(editor.configurations![1]);
    editor.toggleFrequency('monthly', false);
    expect(editor.form.controls.recommendedFrequency.value).toBe('');
    const payload = intakePayload(editor.form, null, 'campaign');
    patchIntakeForm(editor.form, new FormBuilder(), { ...payload, maximum_predefined_amounts: 20 }, 'campaign');
    editor.ngOnChanges();
    editor.toggleFrequency('monthly', true);
    expect(editor.configurationFor('monthly')).toEqual(monthly);
    expect(editor.enabledRecommendation).toBe('');
  });
  it('marks recommendation edits dirty without changing the preselected frequency', () => {
    editor.changeRecommendedInterval({ value: '', isInteracted: true });
    expect(editor.enabledRecommendation).toBe('');
    expect(editor.form.dirty).toBe(true);
    expect(editor.form.controls.defaultFrequency.value).toBe('onetime');
  });
  it('protects the last frequency and selects a valid replacement in supported order', () => {
    editor.toggleFrequency('onetime', false);
    expect(editor.form.controls.defaultFrequency.value).toBe('monthly');
    editor.toggleFrequency('monthly', false);
    expect(editor.form.controls.recurringFrequencies.value).toEqual(['monthly']);
    expect(editor.intervalNotice).toContain('At least one');
    editor.selectAllFrequencies();
    expect(editor.form.controls.recurringFrequencies.value).toEqual(['onetime', 'weekly', 'bi-weekly', '1st and 16th', 'monthly', 'annually']);
  });
  it('starts with the preselected accordion, allows collapse, and keeps UI state pristine', () => {
    editor.form.controls.defaultFrequency.setValue('monthly');
    editor.loaded = true;
    editor.ngOnChanges();
    expect(editor.activeInterval).toBe('monthly');
    editor.toggleAccordion('monthly');
    expect(editor.activeInterval).toBe('');
    expect(editor.form.pristine).toBe(true);
    editor.toggleAccordion('onetime');
    expect(editor.form.pristine).toBe(true);
    editor.toggleFrequency('bi-weekly', true);
    expect(editor.activeInterval).toBe('bi-weekly');
    expect(editor.selectedConfiguration?.amounts).toEqual([]);
    expect(editor.selectedConfiguration?.allow_custom_amount).toBe(true);
  });
  it('blocks save and opens the first invalid frequency', () => {
    const emit = vi.spyOn(editor.saveRequested, 'emit');
    editor.toggleAccordion('monthly');
    editor.updateConfiguration({ amounts: [], default_amount_id: null, recommended_amount_id: null, allow_custom_amount: false });
    editor.toggleAccordion('onetime');
    editor.submitSettings();
    expect(emit).not.toHaveBeenCalled();
    expect(editor.activeInterval).toBe('monthly');
    expect(editor.selectedTabIndex).toBe(2);
  });
  it('preserves identifiers when reordering and saves all intervals together', () => {
    editor.addIntervalAmount();
    const id = editor.selectedConfiguration!.amounts[1].id;
    editor.updateAmount(id, { amount: 100 });
    editor.moveAmount(1, -1);
    expect(editor.selectedConfiguration!.amounts[0].id).toBe(id);
    const payload = intakePayload(editor.form, null, 'campaign');
    expect(payload['interval_configurations']).toEqual(editor.configurations);
    const reloaded = createIntakeForm(new FormBuilder(), 'campaign');
    patchIntakeForm(reloaded, new FormBuilder(), { ...payload, maximum_predefined_amounts: 20 }, 'campaign');
    expect(reloaded.controls.intervalConfigurations.value).toEqual(editor.configurations);
  });
  it('keeps intentionally empty custom-only configurations empty on reload', () => {
    editor.removeIntervalAmount(editor.selectedConfiguration!.amounts[0].id);
    const payload = intakePayload(editor.form, null, 'campaign');
    patchIntakeForm(editor.form, new FormBuilder(), { ...payload, maximum_predefined_amounts: 20 }, 'campaign');
    expect(editor.selectedConfiguration!.amounts).toEqual([]);
    expect(editor.configurationErrors).toEqual([]);
  });
});
