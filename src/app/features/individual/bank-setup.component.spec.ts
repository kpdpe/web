import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';
import { beforeEach, describe, it, expect, vi } from 'vitest';
import { BankSetupComponent } from './bank-setup.component';
import { IndividualService } from './individual.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

const stripe = vi.hoisted(() => ({
  collectBankAccountForSetup: vi.fn(),
  confirmUsBankAccountSetup: vi.fn(),
}));
vi.mock('@stripe/stripe-js', () => ({ loadStripe: vi.fn(async () => stripe) }));
vi.mock('@syncfusion/ej2-angular-buttons', () => ({
  ButtonModule: class {},
  ButtonComponent: class {},
}));
vi.mock('@syncfusion/ej2-angular-inputs', () => ({
  TextBoxModule: class {},
  TextBoxComponent: class {},
}));

function setup(accountType = 'individual', queryParams: Record<string, string> = {}) {
  const individual = {
    getWallet: vi.fn(() => of({ wallet_id: 'wallet', account_id: 'account' })),
    getWalletSetup: vi.fn(() =>
      of({ payload: JSON.stringify({ bank_client_secret: 'setup-secret' }) }),
    ),
    addPaymentSource: vi.fn(() =>
      of({
        payment_method: 'ach',
        payload: JSON.stringify({
          bank_id: 'bank',
          payment_method_id: 'method',
          status_state: 'verified',
        }),
      }),
    ),
    updateDefaultPaymentSource: vi.fn(() => of({})),
  };
  const router = { navigate: vi.fn(async () => true) };
  const sessions = { session: vi.fn(() => ({ accountId: 'account', accountType })) };
  TestBed.configureTestingModule({
    providers: [
      { provide: IndividualService, useValue: individual },
      { provide: Router, useValue: router },
      {
        provide: ActivatedRoute,
        useValue: { snapshot: { queryParams, queryParamMap: convertToParamMap(queryParams) } },
      },
      {
        provide: AuthSessionService,
        useValue: sessions,
      },
    ],
  });
  const component = TestBed.runInInjectionContext(() => new BankSetupComponent());
  component.form.setValue({ name: 'Test Donor', email: 'donor@example.com' });
  return { component, individual, router, sessions };
}
beforeEach(() => {
  vi.clearAllMocks();
  localStorage.removeItem('whitelabelrecurringdata');
});
describe('Bank setup', () => {
  it('returns to the original pledge edit after wallet setup', () => {
    const { component, router } = setup('individual', { givingKind: 'pledge', qrcode_id: 'campaign', schedulePaymentId: 'pledge', emailid: 'email', actionid: 'action' });
    component.cancel();
    expect(router.navigate).toHaveBeenCalledWith(['/individual/pledgedonation', 'campaign', 'pledge'], { queryParams: { emailid: 'email', actionid: 'action' } });
  });

  it('does not save a provider result against a different signed-in account', async () => {
    const { component, individual, sessions, router } = setup('organization');
    await component.ngOnInit();
    let finish!: (value: unknown) => void;
    stripe.collectBankAccountForSetup.mockReturnValue(
      new Promise((resolve) => {
        finish = resolve;
      }),
    );
    const collecting = component.continue();
    sessions.session.mockReturnValue({ accountId: 'other-account', accountType: 'organization' });
    finish({ setupIntent: { status: 'succeeded' } });
    await collecting;
    expect(individual.addPaymentSource).not.toHaveBeenCalled();
    expect(individual.updateDefaultPaymentSource).not.toHaveBeenCalled();
    expect(router.navigate).not.toHaveBeenCalled();
    expect(component.error()).toContain('account changed');
  });
  it('returns a saved onboarding bank to verification with signup context', async () => {
    const { component, individual, router } = setup('organization', {
      onboarding: 'true',
      issignup: 'true',
      referral: 'reference',
    });
    stripe.collectBankAccountForSetup.mockResolvedValue({ setupIntent: { status: 'succeeded' } });
    await component.ngOnInit();
    await component.continue();
    expect(individual.addPaymentSource).toHaveBeenCalledWith(
      'wallet',
      expect.objectContaining({ signup: true }),
    );
    expect(router.navigate).toHaveBeenCalledWith(['/signup/stripe-verification'], {
      queryParams: { onboarding: 'true', issignup: 'true', referral: 'reference', ps: 'true' },
    });
  });
  it('returns onboarding cancellation to a server status check, not completion', () => {
    const { component, individual, router } = setup('organization', { onboarding: 'true' });
    component.cancel();
    expect(individual.addPaymentSource).not.toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/signup/account-onboarding'], {
      queryParams: { onboarding: 'true' },
    });
  });
  it('collects through Stripe, then confirms and saves the actual SetupIntent', async () => {
    const { component, individual, router } = setup();
    stripe.collectBankAccountForSetup.mockResolvedValue({
      setupIntent: {
        status: 'requires_confirmation',
        payment_method: { us_bank_account: { bank_name: 'Test Bank', last4: '1234' } },
      },
    });
    const intent = { id: 'seti_test', status: 'succeeded', payment_method: 'method' };
    stripe.confirmUsBankAccountSetup.mockResolvedValue({ setupIntent: intent });
    await component.ngOnInit();
    await component.continue();
    expect(stripe.collectBankAccountForSetup).toHaveBeenCalledWith(
      expect.objectContaining({ clientSecret: 'setup-secret' }),
    );
    expect(component.step()).toBe(2);
    expect(individual.addPaymentSource).not.toHaveBeenCalled();
    await component.continue();
    expect(stripe.confirmUsBankAccountSetup).toHaveBeenCalledWith('setup-secret');
    expect(individual.addPaymentSource).toHaveBeenCalledWith(
      'wallet',
      expect.objectContaining({ payment_method: 'ach', payload: JSON.stringify(intent) }),
    );
    expect(individual.updateDefaultPaymentSource).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/individualdashboard/settings']);
  });
  it('blocks invalid input and reports Stripe cancellation without saving', async () => {
    const { component, individual } = setup();
    await component.ngOnInit();
    component.form.controls.email.setValue('invalid');
    await component.continue();
    expect(stripe.collectBankAccountForSetup).not.toHaveBeenCalled();
    component.form.controls.email.setValue('donor@example.com');
    stripe.collectBankAccountForSetup.mockResolvedValue({
      setupIntent: { status: 'requires_payment_method' },
    });
    await component.continue();
    expect(component.error()).toContain('canceled');
    expect(individual.addPaymentSource).not.toHaveBeenCalled();
  });
  it('cancels to organization payment sources instead of a guarded individual page', () => {
    const { component, router } = setup('organization');
    component.cancel();
    expect(router.navigate).toHaveBeenCalledWith(['/paymentsources']);
  });
  it('does not save if the user leaves during bank collection', async () => {
    const { component, individual } = setup();
    await component.ngOnInit();
    let finish!: (value: unknown) => void;
    stripe.collectBankAccountForSetup.mockReturnValue(
      new Promise((resolve) => {
        finish = resolve;
      }),
    );
    const collecting = component.continue();
    component.cancel();
    finish({ setupIntent: { status: 'succeeded' } });
    await collecting;
    expect(individual.addPaymentSource).not.toHaveBeenCalled();
  });
  it('saves pending microdeposit verification as in Web', async () => {
    const { component, individual } = setup();
    await component.ngOnInit();
    const intent = {
      status: 'requires_action',
      next_action: { type: 'verify_with_microdeposits' },
    };
    stripe.collectBankAccountForSetup.mockResolvedValue({ setupIntent: intent });
    await component.continue();
    expect(individual.addPaymentSource).toHaveBeenCalledWith(
      'wallet',
      expect.objectContaining({ payload: JSON.stringify(intent) }),
    );
  });
});
