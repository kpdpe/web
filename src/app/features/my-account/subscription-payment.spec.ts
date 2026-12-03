import { subscriptionPaymentLabel } from './subscription-payment';
describe('Subscription payment details', () => {
  it('resolves the subscription method rather than a different wallet default', () => {
    expect(subscriptionPaymentLabel({ payment_method_id: 'pm_saved' }, [
      { payment_method_id: 'pm_other', fundType: 'Mastercard', last_four: '9999', isDefault: true },
      { payment_method_id: 'pm_saved', fundType: 'Visa', last_four: '4242' },
    ])).toBe('Visa •••• 4242');
  });
  it('uses the saved source name when wallet details are unavailable', () => {
    expect(subscriptionPaymentLabel({ payment_source_name: 'Visa - 4242' }, [])).toBe('Visa - 4242');
  });
  it('never substitutes the raw processor ID for card details', () => {
    expect(subscriptionPaymentLabel({ payment_method_id: 'pm_secret' }, [])).toBe('Saved payment method (details unavailable)');
    expect(subscriptionPaymentLabel(undefined, [])).toBe('Not configured');
  });
});
