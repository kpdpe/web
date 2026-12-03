import { ElementRef, Injector, runInInjectionContext } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { IntakeEditorComponent } from './intake-editor.component';
import { createIntakeForm, patchIntakeForm, intakePayload } from './intake-form';
import { confirmAction } from '../ui/confirm-action';

// These tests exercise editor state. The real Syncfusion renderer is covered by browser verification.
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ ButtonModule: class {}, RadioButtonModule: class {}, SwitchModule: class {} }));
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
    expect(editor.intervalOptions.map(option => option.value)).toEqual(['onetime']);
    expect(editor.intervalOptions).not.toBe(available);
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
  it('moves a table row between enabled intervals and preserves independent settings on reload', () => {
    const originalMonthly = structuredClone(editor.configurations![1]);
    const moved = editor.configurations![0].amounts[0];
    editor.changeAmountInterval('onetime', moved.id, 'monthly');
    expect(editor.configurations![0].amounts).toEqual([]);
    expect(editor.configurations![0].default_amount_id).toBeNull();
    expect(editor.configurations![1].amounts[0]).toEqual(originalMonthly.amounts[0]);
    expect(editor.configurations![1].default_amount_id).toBe(originalMonthly.default_amount_id);
    expect(editor.configurations![1].amounts[1].id).toBe(moved.id);
    const savedMonthly = structuredClone(editor.configurations![1]);
    editor.form.controls.recurringFrequencies.setValue(['onetime']);
    const payload = intakePayload(editor.form, null, 'campaign');
    patchIntakeForm(editor.form, new FormBuilder(), { ...payload, maximum_predefined_amounts: 20 }, 'campaign');
    editor.form.controls.recurringFrequencies.setValue(['onetime', 'monthly']);
    expect(editor.configurations![1]).toEqual(savedMonthly);
  });
  it('does not move table rows to disabled or full intervals', () => {
    const before = structuredClone(editor.configurations);
    const id = editor.configurations![0].amounts[0].id;
    editor.changeAmountInterval('onetime', id, 'quarterly');
    expect(editor.configurations).toEqual(before);
    editor.form.controls.maximumPredefinedAmounts.setValue(1);
    editor.changeAmountInterval('onetime', id, 'monthly');
    expect(editor.configurations).toEqual(before);
  });
  it('applies shared settings only to enabled intervals and leaves amounts independent', () => {
    editor.activeInterval = 'monthly';
    editor.updateConfiguration({ allow_custom_amount: false });
    expect(editor.customAmountSettingsMixed).toBe(true);
    const monthly = structuredClone(editor.configurations![1]);
    const amounts = structuredClone(editor.configurations![0].amounts);
    editor.form.controls.recurringFrequencies.setValue(['onetime']);
    editor.updateEnabledConfigurations({ allow_custom_amount: false, recommended_amount_id: null });
    expect(editor.configurations![1]).toEqual(monthly);
    expect(editor.configurations![0].amounts).toEqual(amounts);
    editor.form.controls.recurringFrequencies.setValue(['onetime', 'monthly']);
    editor.updateEnabledConfigurations({ allow_custom_amount: true });
    expect(editor.allEnabledAllowCustomAmount).toBe(true);
    expect(editor.customAmountSettingsMixed).toBe(false);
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
  it('restores disabled configurations and recommendation after reload', () => {
    const monthly = structuredClone(editor.configurations![1]);
    editor.form.controls.recurringFrequencies.setValue(['onetime']);
    expect(editor.enabledOptions.map(option => option.value)).toEqual(['onetime']);
    expect(editor.form.controls.recommendedFrequency.value).toBe('monthly');
    expect(editor.enabledRecommendation).toBe('');
    const payload = intakePayload(editor.form, null, 'campaign');
    patchIntakeForm(editor.form, new FormBuilder(), { ...payload, maximum_predefined_amounts: 20 }, 'campaign');
    editor.ngOnChanges();
    expect(editor.enabledRecommendation).toBe('');
    editor.form.controls.recurringFrequencies.setValue(['onetime', 'monthly']);
    expect(editor.configurations![1]).toEqual(monthly);
    expect(editor.enabledRecommendation).toBe('monthly');
  });
  it('respects explicit recommendation changes', () => {
    editor.form.controls.recurringFrequencies.setValue(['onetime']);
    editor.changeRecommendedInterval({ value: '', isInteracted: false });
    expect(editor.form.controls.recommendedFrequency.value).toBe('monthly');
    editor.changeRecommendedInterval({ value: 'onetime', isInteracted: true });
    editor.form.controls.recurringFrequencies.setValue(['onetime', 'monthly']);
    expect(editor.enabledRecommendation).toBe('onetime');
    editor.changeRecommendedInterval({ value: '', isInteracted: true });
    expect(editor.enabledRecommendation).toBe('');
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
  it('requires confirmation before replacing existing destination amounts', async () => {
    editor.activeInterval = 'monthly';
    editor.copySource = 'onetime';
    const original = structuredClone(editor.selectedConfiguration);
    vi.mocked(confirmAction).mockResolvedValueOnce(false);
    await editor.copyAmounts();
    expect(editor.selectedConfiguration).toEqual(original);
    vi.mocked(confirmAction).mockResolvedValueOnce(true);
    await editor.copyAmounts();
    expect(editor.selectedConfiguration!.amounts[0].amount).toBe(55);
    expect(editor.selectedConfiguration!.amounts[0].id).not.toBe(editor.configurations![0].amounts[0].id);
  });
});
