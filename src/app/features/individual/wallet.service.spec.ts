import { describe, expect, it, vi } from 'vitest';
import { firstValueFrom, of, throwError } from 'rxjs';
import { IndividualService } from './individual.service';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSession } from '../../core/auth/auth-session.service';
import { MyAccountService } from '../my-account/my-account.service';
import { ReportingService } from '../reporting/reporting.service';

function setup(response: unknown) {
  const api = { post: vi.fn(() => of(response)), put: vi.fn(() => of({})) };
  return {
    api,
    service: new IndividualService(
      api as unknown as ApiClientService,
      {} as MyAccountService,
      {} as ReportingService,
    ),
  };
}
describe('Wallet source parity', () => {
  it('preserves verification IDs, wallet IDs and default status while showing every supported source', async () => {
    const { service } = setup({
      wallet_id: 'wallet',
      default_payment_source: { payment_source_type: 'ach', payment_source_id: 'bank' },
      charge_cards: [
        { card_id: 'card', brand_of_card: 'Visa', last_four: '1234', status_state: 'ready' },
      ],
      bank_accounts: [
        {
          bank_id: 'bank',
          payment_method_id: 'method',
          status_state: 'pending',
          bank_name: 'Bank',
        },
      ],
      paypal_commerce_paypal_accounts: [
        { payment_source_id: 'paypal', email: 'donor@example.com' },
      ],
      paypal_commerce_venmo_accounts: [{ payment_source_id: 'venmo', username: 'donor' }],
    });
    const rows = await firstValueFrom(
      service.getPaymentRows({ accountId: 'payer' } as AuthSession),
    );
    expect(rows).toHaveLength(4);
    expect(rows[1]).toMatchObject({
      payment_method_id: 'method',
      wallet_id: 'wallet',
      isDefault: true,
      status: 'pending',
    });
    expect(rows[2]).toMatchObject({ fundType: 'PayPal', account: 'donor@example.com' });
    expect(rows[3]).toMatchObject({ fundType: 'Venmo', account: 'donor' });
  });
  it('leaves empty wallets empty and surfaces request failures', async () => {
    const { api, service } = setup({});
    const session = { accountId: 'payer' } as AuthSession;
    expect(await firstValueFrom(service.getPaymentRows(session))).toEqual([]);
    api.post.mockReturnValue(throwError(() => new Error('Unavailable')));
    await expect(firstValueFrom(service.getPaymentRows(session))).rejects.toThrow('Unavailable');
  });
  it('uses source organization context for organization defaults', async () => {
    const { api, service } = setup({});
    await firstValueFrom(
      service.updateDefaultPaymentSource(
        {
          accountType: 'organization',
          accountId: 'actor',
          organizationId: 'organization',
        } as AuthSession,
        'wallet',
        { default_payment_source: {} },
      ),
    );
    expect(api.put).toHaveBeenCalledWith('organization/wallet/wallet/paymentsource/default', {
      default_payment_source: {},
    });
  });
  it('sends the payment-confirmation contract unchanged', async () => {
    const { api, service } = setup({ status: 'succeeded' });
    await firstValueFrom(service.confirmPayment('transaction', 'intent'));
    expect(api.post).toHaveBeenCalledWith('give/confirm/payment', {
      transaction_id: 'transaction',
      payment_intent_id: 'intent',
    });
  });
});
