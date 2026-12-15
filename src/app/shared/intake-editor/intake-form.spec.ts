import { FormBuilder } from '@angular/forms';
import {
  createIntakeForm,
  createDonationAmount,
  patchIntakeForm,
  intakePayload,
  hasInvalidIntakeOptions,
} from './intake-form';

describe('shared intake contracts', () => {
  const builder = new FormBuilder();
  it.each(['campaign', 'home'] as const)('round trips all settings for %s', (context) => {
    const form = createIntakeForm(builder, context);
    const bank = { id: 'bank-1', bank_name: 'Example', last4: '1234' };
    const settings = {
      background_color: '#111111',
      primary_color: '#222222',
      button_color: '#333333',
      button_text_color: '#ffffff',
      display_image: true,
      call_to_action: 'Give now',
      button_label: 'give',
      default_frequency: 'monthly',
      recommended_frequency: 'monthly',
      recurring_frequencies: ['onetime', 'monthly'],
      predefined_amounts: [{ amount: 35, description: 'Meals', frequency: 'monthly' }],
      minimum_donation_amount: 2,
      allow_custom_donation: true,
      payer_cover_fee: false,
      allow_tracking_code: true,
      tracking_code: { label: 'Source', codes: 'A,B', code_list: ['A', 'B'] },
      allow_swift_payments: true,
      allow_ach_payment: true,
      allow_crypto_payment: true,
      allow_venmo_payment: true,
      allow_paypal_payment: true,
      allow_paypal_commerce_paypal_payment: true,
      allow_paypal_commerce_venmo_payment: true,
      campaign_bank_account: bank,
      additional_information: {
        enabled: true,
        version: 'questions-v2',
        fields: [{ datafield_id: 'question-1', label: 'Comments', type: 'LongText', required: false, display_order: 1 }],
      },
    };
    patchIntakeForm(form, builder, settings, context);
    expect(intakePayload(form, bank, context)).toEqual({ ...settings, use_organization_branding: false, ...(context === 'campaign' ? { optimization: false } : {}) });
    form.controls.predefinedAmounts.push(createDonationAmount(builder, 70, 'Shelter'));
    form.controls.predefinedAmounts.removeAt(0);
    expect(intakePayload(form, bank, context)['predefined_amounts']).toEqual([
      { amount: 70, description: 'Shelter', frequency: 'onetime' },
    ]);
    form.controls.allowTrackingCode.setValue(false);
    expect(intakePayload(form, bank, context)['tracking_code']).toBeUndefined();
  });
  it('keeps measurement campaign-only and requires an explicit true value', () => {
    const campaign = createIntakeForm(builder, 'campaign');
    const home = createIntakeForm(builder, 'home');
    for (const value of [undefined, null, false, 'true', 1]) {
      patchIntakeForm(campaign, builder, { optimization: value }, 'campaign');
      expect(intakePayload(campaign, null, 'campaign')['optimization']).toBe(false);
    }
    patchIntakeForm(campaign, builder, { optimization: true }, 'campaign');
    expect(intakePayload(campaign, null, 'campaign')['optimization']).toBe(true);
    patchIntakeForm(home, builder, { optimization: true }, 'home');
    home.controls.optimization.setValue(true);
    expect(intakePayload(home, null, 'home')).not.toHaveProperty('optimization');
  });
  it('retains module defaults and legacy flag interpretation', () => {
    const campaign = createIntakeForm(builder, 'campaign');
    const home = createIntakeForm(builder, 'home');
    patchIntakeForm(campaign, builder, { display_image: 1 }, 'campaign');
    patchIntakeForm(home, builder, { display_image: 1 }, 'home');
    expect(campaign.controls.callToAction.value).toBe('Enter Donation Amount');
    expect(home.controls.callToAction.value).toBe('');
    expect(campaign.controls.displayImage.value).toBe(true);
    expect(home.controls.displayImage.value).toBe(false);
    expect(campaign.controls.allowCustomDonation.value).toBe(true);
    expect(home.controls.allowCustomDonation.value).toBe(false);
    campaign.controls.buttonLabel.setValue('');
    home.controls.buttonLabel.setValue('');
    expect(campaign.controls.buttonLabel.valid).toBe(true);
    expect(home.controls.buttonLabel.valid).toBe(false);
  });
  it('rejects unavailable intervals and missing donation choices', () => {
    const form = createIntakeForm(builder, 'campaign');
    expect(hasInvalidIntakeOptions(form)).toBe(false);
    form.controls.recommendedFrequency.setValue('monthly');
    expect(hasInvalidIntakeOptions(form)).toBe(true);
    form.patchValue({ recurringFrequencies: ['onetime', 'monthly'], defaultFrequency: 'monthly' });
    expect(hasInvalidIntakeOptions(form)).toBe(false);
    form.controls.predefinedAmounts.clear();
    form.controls.allowCustomDonation.setValue(false);
    expect(hasInvalidIntakeOptions(form)).toBe(true);
  });
});

describe('interval-specific donation amounts', () => {
  const builder = new FormBuilder();
  it.each(['campaign', 'home'] as const)('preserves separate presets and custom giving for %s', context => {
    const amounts = [
      ...[50, 100, 250, 500].map(amount => ({ amount, frequency: 'onetime', description: `One-time ${amount}` })),
      ...[10, 25, 50, 100].map(amount => ({ amount, frequency: 'monthly', description: `Monthly ${amount}` })),
    ];
    const form = createIntakeForm(builder, context);
    patchIntakeForm(form, builder, {
      recurring_frequencies: ['onetime', 'monthly'],
      predefined_amounts: amounts,
      allow_custom_donation: true,
    }, context);
    const saved = intakePayload(form, null, context);
    const reloaded = createIntakeForm(builder, context);
    patchIntakeForm(reloaded, builder, saved, context);
    expect(reloaded.controls.predefinedAmounts.getRawValue()).toEqual(amounts);
    expect(reloaded.controls.allowCustomDonation.value).toBe(true);
    expect(hasInvalidIntakeOptions(reloaded)).toBe(false);
    reloaded.controls.predefinedAmounts.at(0).controls.frequency.setValue('monthly');
    expect((intakePayload(reloaded, null, context)['predefined_amounts'] as typeof amounts)[0].frequency).toBe('monthly');
  });
  it('keeps legacy amounts one-time and normalizes padded intervals', () => {
    const form = createIntakeForm(builder, 'campaign');
    patchIntakeForm(form, builder, { predefined_amounts: [
      { amount: 50 }, { amount: 25, frequency: ' monthly ' }, { amount: 100, frequency: null },
    ] }, 'campaign');
    expect(form.controls.predefinedAmounts.getRawValue().map(item => item.frequency)).toEqual(['onetime', 'monthly', 'onetime']);
  });
});
