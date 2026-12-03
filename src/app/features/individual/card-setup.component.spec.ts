import { FormBuilder } from '@angular/forms';
import { of } from 'rxjs';
import { signal } from '@angular/core';
import { CardSetupComponent } from './card-setup.component';
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
function setup() {
  const page = Object.create(CardSetupComponent.prototype) as any;
  Object.assign(page, {
    busy: signal(false),
    ready: signal(true),
    error: signal(''),
    active: true,
    form: new FormBuilder().nonNullable.group({ name: 'Joe' }),
    complete: { number: true, expiry: true, cvc: true },
    card: {},
    secret: 'secret',
    wallet: { wallet_id: 'wallet', account_id: 'user' },
    sessions: { session: () => ({ accountId: 'user', accountType: 'individual' }) },
    route: { snapshot: { queryParamMap: { get: () => null } } },
    router: { navigateByUrl: vi.fn(), navigate: vi.fn() },
    stripe: {
      confirmCardSetup: vi.fn(async () => ({
        setupIntent: { id: 'seti_1', status: 'succeeded', payment_method: 'pm_test' },
      })),
    },
    individual: {
      addPaymentSource: vi.fn(() => of({ saved: true })),
      getWallet: vi.fn(() => of({ wallet_id: 'wallet', account_id: 'user', charge_cards: [] })),
    },
  });
  localStorage.clear();
  return page;
}
describe('Card setup', () => {
  it('reconciles a saved card after a lost response without adding it twice', async () => {
    const page = setup();
    page.individual.addPaymentSource.mockReturnValueOnce(of(null));
    await page.save();
    page.individual.getWallet.mockReturnValue(
      of({
        wallet_id: 'wallet',
        account_id: 'user',
        charge_cards: [{ payment_method_id: 'pm_test' }],
      }),
    );
    await page.save();
    expect(page.individual.addPaymentSource).toHaveBeenCalledTimes(1);
    expect(page.stripe.confirmCardSetup).toHaveBeenCalledTimes(1);
    expect(page.router.navigateByUrl).toHaveBeenCalledWith('/individualdashboard/settings');
  });
  it('blocks a persistence retry when wallet reconciliation fails', async () => {
    const page = setup();
    page.individual.addPaymentSource.mockReturnValueOnce(of(null));
    await page.save();
    page.individual.getWallet.mockReturnValue(of(null));
    await page.save();
    expect(page.individual.addPaymentSource).toHaveBeenCalledTimes(1);
    expect(page.error()).toContain('Unable to verify');
  });
  it('does not send an intent without a tokenized payment method to the backend', async () => {
    const page = setup();
    page.stripe.confirmCardSetup.mockResolvedValue({
      setupIntent: { id: 'seti_1', status: 'succeeded' },
    });
    await page.save();
    expect(page.individual.addPaymentSource).not.toHaveBeenCalled();
    expect(page.error()).toContain('payment method');
    expect(page.busy()).toBe(false);
  });
  it('does not interpret a backend status error as a saved card', async () => {
    const page = setup();
    page.individual.addPaymentSource.mockReturnValue(
      of({ Status: 400, Message: 'Invalid payment method' }),
    );
    await page.save();
    expect(page.router.navigateByUrl).not.toHaveBeenCalled();
    expect(page.busy()).toBe(false);
    expect(page.error()).toContain('Unable to save');
  });
  it('keeps the verified card available for retry after an API error response', async () => {
    const page = setup();
    page.individual.addPaymentSource.mockReturnValueOnce(
      of({ success: false, errorMessage: 'Unavailable' }),
    );
    await page.save();
    expect(page.router.navigateByUrl).not.toHaveBeenCalled();
    expect(page.busy()).toBe(false);
    expect(page.error()).toContain('Unable to save');
    await page.save();
    expect(page.stripe.confirmCardSetup).toHaveBeenCalledTimes(1);
    expect(page.router.navigateByUrl).toHaveBeenCalledWith('/individualdashboard/settings');
  });
  it('confirms Stripe before saving its SetupIntent payload', async () => {
    const page = setup();
    await page.save();
    expect(page.individual.addPaymentSource).toHaveBeenCalledWith(
      'wallet',
      expect.objectContaining({
        account_id: 'user',
        wallet_id: 'wallet',
        processor: 'stripe',
        payment_method: 'charge_card',
        signup: false,
        payload: JSON.stringify({ id: 'seti_1', status: 'succeeded', payment_method: 'pm_test' }),
      }),
    );
    expect(page.router.navigateByUrl).toHaveBeenCalledWith('/individualdashboard/settings');
  });
  it('does not save a declined card', async () => {
    const page = setup();
    page.stripe.confirmCardSetup.mockResolvedValue({ error: { message: 'Declined' } });
    await page.save();
    expect(page.error()).toBe('Declined');
    expect(page.individual.addPaymentSource).not.toHaveBeenCalled();
  });
  it('retries wallet persistence without confirming Stripe twice', async () => {
    const page = setup();
    page.individual.addPaymentSource.mockReturnValueOnce(of(null));
    await page.save();
    expect(page.router.navigateByUrl).not.toHaveBeenCalled();
    await page.save();
    expect(page.stripe.confirmCardSetup).toHaveBeenCalledTimes(1);
    expect(page.individual.addPaymentSource).toHaveBeenCalledTimes(2);
  });
  it('cancel returns without calling payment APIs', () => {
    const page = setup();
    page.cancel();
    expect(page.router.navigateByUrl).toHaveBeenCalledWith('/individualdashboard/settings');
    expect(page.individual.addPaymentSource).not.toHaveBeenCalled();
  });
  it('preserves the signup flag sent by Web', async () => {
    const page = setup();
    page.route.snapshot.queryParamMap.get = (key: string) => (key === 'issignup' ? 'true' : null);
    await page.save();
    expect(page.individual.addPaymentSource).toHaveBeenCalledWith(
      'wallet',
      expect.objectContaining({ signup: true }),
    );
  });
  it('returns to recurring donation setup with its original context', () => {
    const page = setup();
    localStorage.setItem('whitelabelrecurringdata', JSON.stringify({ campaignId: 'campaign-1' }));
    page.route.snapshot.queryParamMap.get = (key: string) =>
      ({ emailid: 'email-1', actionid: 'action-1' })[key] || null;
    page.cancel();
    expect(page.router.navigate).toHaveBeenCalledWith(['/individual/recuringsetup', 'campaign-1'], {
      queryParams: { emailid: 'email-1', actionid: 'action-1' },
    });
    localStorage.clear();
  });
  it('preserves Web organization return-to-previous-page behavior', () => {
    const page = setup();
    page.sessions.session = () => ({ accountType: 'organization' });
    page.location = { back: vi.fn() };
    page.cancel();
    expect(page.location.back).toHaveBeenCalledOnce();
  });
});

it('returns card setup to the original pledge instead of stale recurring context', () => {
  const page = setup();
  const query: Record<string, string> = {
    givingKind: 'pledge',
    qrcode_id: 'campaign',
    schedulePaymentId: 'pledge',
  };
  page.route = { snapshot: { queryParamMap: { get: (key: string) => query[key] || null } } };
  page.router.navigate = vi.fn();
  page.cancel();
  expect(page.router.navigate).toHaveBeenCalledWith(
    ['/individual/pledgedonation', 'campaign', 'pledge'],
    { queryParams: { emailid: null, actionid: null } },
  );
});
