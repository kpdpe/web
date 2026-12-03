import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { VerifyBankAccountComponent } from './verify-bank-account.component';
import { IndividualService } from './individual.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

const stripe = vi.hoisted(() => ({
  retrieveSetupIntent: vi.fn(),
  verifyMicrodepositsForSetup: vi.fn(),
}));
vi.mock('@stripe/stripe-js', () => ({ loadStripe: vi.fn(async () => stripe) }));
vi.mock('@syncfusion/ej2-angular-buttons', () => ({
  ButtonModule: class {},
  ButtonComponent: class {},
}));
vi.mock('@syncfusion/ej2-angular-inputs', () => ({
  TextBoxModule: class {},
  TextBoxComponent: class {},
  NumericTextBoxModule: class {},
  NumericTextBoxComponent: class {},
}));

function setup(mode = 'descriptor_code', status = 'pending') {
  const service = {
    getWallet: vi.fn(() =>
      of({
        wallet_id: 'wallet',
        account_id: 'payer',
        bank_accounts: [
          {
            payment_method_id: 'method',
            status_state: status,
            micro_deposit_verify_type: mode,
            client_secret: 'test-secret',
            bank_name: 'Test bank',
            last_four: '1234',
            account_type: 'checking',
          },
        ],
      }),
    ),
    addPaymentSource: vi.fn(() => of({ saved: true })),
  };
  const router = { navigate: vi.fn() };
  TestBed.configureTestingModule({
    providers: [
      { provide: IndividualService, useValue: service },
      {
        provide: AuthSessionService,
        useValue: { session: () => ({ accountId: 'payer', accountType: 'individual' }) },
      },
      {
        provide: ActivatedRoute,
        useValue: { snapshot: { paramMap: convertToParamMap({ paymethodId: 'METHOD' }) } },
      },
      { provide: Router, useValue: router },
    ],
  });
  return {
    service,
    router,
    component: TestBed.runInInjectionContext(() => new VerifyBankAccountComponent()),
  };
}

beforeEach(() => {
  vi.clearAllMocks();
  stripe.retrieveSetupIntent.mockResolvedValue({
    setupIntent: { status: 'requires_action', created: Date.now() / 1000 },
  });
  stripe.verifyMicrodepositsForSetup.mockResolvedValue({
    setupIntent: { id: 'intent', status: 'succeeded' },
  });
});

describe('Bank micro-deposit verification', () => {
  it('preserves the source deadline notice and blocks provider calls after an account switch', async () => {
    const { component, service } = setup();
    await component.ngOnInit();
    expect(component.verificationState()).toBe('required');
    expect(component.verificationExpiresAt()?.getTime()).toBeGreaterThan(Date.now());
    vi.spyOn(TestBed.inject(AuthSessionService), 'session').mockReturnValue({
      accountId: 'different',
    } as never);
    component.form.controls.descriptorCode.setValue('SM11AA');
    await component.verify();
    expect(stripe.verifyMicrodepositsForSetup).not.toHaveBeenCalled();
    expect(service.addPaymentSource).not.toHaveBeenCalled();
    expect(component.error()).toContain('account changed');
  });
  it('verifies the selected method and saves the actual succeeded intent', async () => {
    const { component, service, router } = setup();
    await component.ngOnInit();
    component.form.controls.descriptorCode.setValue(' SM11AA ');
    await component.verify();
    expect(stripe.verifyMicrodepositsForSetup).toHaveBeenCalledWith('test-secret', {
      descriptor_code: 'SM11AA',
    });
    expect(service.addPaymentSource).toHaveBeenCalledWith('wallet', {
      wallet_id: 'wallet',
      account_id: 'payer',
      payment_method: 'ach',
      payload: JSON.stringify({ id: 'intent', status: 'succeeded' }),
    });
    expect(router.navigate).toHaveBeenCalledWith(['/individualdashboard/settings']);
  });
  it('validates cents and submits only the required verification mode', async () => {
    const { component } = setup('amounts');
    await component.ngOnInit();
    component.form.patchValue({ amount1: 1.5, amount2: 32 });
    await component.verify();
    expect(stripe.verifyMicrodepositsForSetup).not.toHaveBeenCalled();
    component.form.patchValue({ amount1: 12 });
    await component.verify();
    expect(stripe.verifyMicrodepositsForSetup).toHaveBeenCalledWith('test-secret', {
      amounts: [12, 32],
    });
  });
  it('rejects bank accounts not awaiting verification', async () => {
    const { component, service } = setup('descriptor_code', 'ready');
    await component.ngOnInit();
    await component.verify();
    expect(component.disabled()).toBe(true);
    expect(service.addPaymentSource).not.toHaveBeenCalled();
  });
  it('blocks an expired intent', async () => {
    stripe.retrieveSetupIntent.mockResolvedValue({
      setupIntent: { status: 'requires_action', created: 1 },
    });
    const { component } = setup();
    await component.ngOnInit();
    expect(component.error()).toContain('10-day');
    expect(component.disabled()).toBe(true);
  });
  it('retries a wallet save without verifying an already succeeded intent again', async () => {
    const { component, service } = setup();
    service.addPaymentSource.mockReturnValueOnce(of(null) as never);
    await component.ngOnInit();
    component.form.controls.descriptorCode.setValue('SM11AA');
    await component.verify();
    expect(component.error()).toContain('saving failed');
    await component.verify();
    expect(stripe.verifyMicrodepositsForSetup).toHaveBeenCalledTimes(1);
    expect(service.addPaymentSource).toHaveBeenCalledTimes(2);
  });
  it('does not save after leaving during verification', async () => {
    const { component, service } = setup();
    await component.ngOnInit();
    let finish!: (value: unknown) => void;
    stripe.verifyMicrodepositsForSetup.mockReturnValue(
      new Promise((resolve) => {
        finish = resolve;
      }),
    );
    component.form.controls.descriptorCode.setValue('SM11AA');
    const pending = component.verify();
    component.cancel();
    finish({ setupIntent: { status: 'succeeded' } });
    await pending;
    expect(service.addPaymentSource).not.toHaveBeenCalled();
  });
});
