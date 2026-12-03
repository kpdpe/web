import { describe, it, expect, vi } from 'vitest';
import { firstValueFrom, of, throwError } from 'rxjs';
import { IndividualService } from './individual.service';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSession } from '../../core/auth/auth-session.service';
import { MyAccountService } from '../my-account/my-account.service';
import { ReportingService } from '../reporting/reporting.service';

const session = { accountId: 'individual' } as AuthSession;
function setup(response: unknown) {
  const api = { get: vi.fn(() => of(response)), delete: vi.fn(() => of({})) };
  return { api, service: new IndividualService(api as unknown as ApiClientService, {} as MyAccountService, {} as ReportingService) };
}
describe('Individual pledge contract', () => {
  it('reports backend failures instead of showing an empty pledge list', async () => {
    const { service } = setup({ errorType: 'AmazonSecretsManagerException', errorMessage: 'Denied' });
    await expect(firstValueFrom(service.getPledgeRows(session))).rejects.toThrow('could not complete');
  });
  it('preserves actual amounts, identifiers, and parses the API due date', async () => {
    const { service } = setup([{ campaign: 'General Fund', organization: 'Nonprofit', pledge_amount: 125, balance_amount: 0, due_date: '2026-11-01', donor_pledge_id: 'pledge' }]);
    const [row] = await firstValueFrom(service.getPledgeRows(session));
    expect(row['pledge_amount']).toBe(125);
    expect(row['balance_amount']).toBe(0);
    expect(row['due_date']).toBeInstanceOf(Date);
    expect(row['donor_pledge_id']).toBe('pledge');
  });
  it('keeps empty results empty and propagates failures', async () => {
    const { api, service } = setup([]);
    expect(await firstValueFrom(service.getPledgeRows(session))).toEqual([]);
    api.get.mockReturnValue(throwError(() => new Error('Network failure')));
    await expect(firstValueFrom(service.getPledgeRows(session))).rejects.toThrow('Network failure');
  });
  it('deletes the selected pledge through the Web API contract', async () => {
    const { api, service } = setup([]);
    await firstValueFrom(service.deletePledge(session, 'pledge-id'));
    expect(api.delete).toHaveBeenCalledWith('individual/individual/give/pledge/pledge-id');
  });
});

describe('Donation report contract', () => {
  it('maps Web report columns without losing zero amounts or receipt links', async () => {
    const reporting = { runSql: vi.fn(() => of({ data_set: [{
      transactiondate: '2026-09-01', campaign: 'General Fund', giveamount: '0.00',
      givemethod: 'USD', organizationname: 'Nonprofit', accounttype: 'organization',
      donation_type: 'pledge', statusstate: 'completed', tax_receipt_url: ' https://example.com/receipt ', transactionid: 'transaction',
    }] })) };
    const service = new IndividualService({} as ApiClientService, {} as MyAccountService, reporting as unknown as ReportingService);
    const [row] = await firstValueFrom(service.getDonationRows(session));
    expect(row['transactionDate']).toBeInstanceOf(Date);
    expect(row['campaignName']).toBe('General Fund');
    expect(row['amount']).toBe(0);
    expect(row['statusstate']).toBe('completed');
    expect(row['giveMethod']).toBe('USD');
    expect(row['donationtype']).toBe('pledge');
    expect(row['taxReceiptURL']).toBe('https://example.com/receipt');
    expect(reporting.runSql).toHaveBeenCalledWith(expect.stringContaining('FROM transactionallstatus'));
    expect(reporting.runSql).toHaveBeenCalledWith(expect.stringContaining("payerAccountId = 'individual'"));
  });
  it('does not disguise a report error as an empty successful result', async () => {
    const reporting = { runSql: () => throwError(() => new Error('Report failed')) };
    const service = new IndividualService({} as ApiClientService, {} as MyAccountService, reporting as unknown as ReportingService);
    await expect(firstValueFrom(service.getDonationRows(session))).rejects.toThrow('Report failed');
  });
});


describe('Giving email attribution contract', () => {
  it('uses the source endpoint, encoded email identifier and giving action fields', async () => {
    const api = { put: vi.fn(() => of({})) };
    const service = new IndividualService(api as unknown as ApiClientService, {} as MyAccountService, {} as ReportingService);
    await firstValueFrom(service.recordGivingEmailAction(session, 'email/id', 'action', 'campaign', 'recurring', 50));
    expect(api.put).toHaveBeenCalledWith('organization/tracking/email/email%2Fid/status', {
      account_id: 'individual', email_id: 'email/id', action_id: 'action',
      action_tracking: { action_id: 'action', action_name: 'Recurring Giving', action_page: true,
        action_amount: 50, action_outcome: '', campaign_id: 'campaign' },
    });
  });
});

describe('Pledge history response contract', () => {
  it('does not present a backend error as successful empty history', async () => {
    const { service } = setup({ errorType: 'Forbidden', errorMessage: 'Denied' });
    expect(await firstValueFrom(service.getPledgeHistory('org','donor','pledge'))).toBeNull();
  });
  it('retains history totals and payments', async () => {
    const response = { due_date:'2026-11-01', balance:29, ytd:5, pledge_payments:[{pledge_amount:5}] };
    const { service } = setup(response);
    expect(await firstValueFrom(service.getPledgeHistory('org','donor','pledge'))).toEqual(response);
  });
});