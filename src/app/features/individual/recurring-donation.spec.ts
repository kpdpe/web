import { describe, expect, it, vi } from 'vitest';
import { firstValueFrom, of, throwError } from 'rxjs';
import { IndividualService } from './individual.service';
import { RecurringDonation, nextRecurringDonationDate } from './recurring-donation.model';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSession } from '../../core/auth/auth-session.service';
import { MyAccountService } from '../my-account/my-account.service';
import { ReportingService } from '../reporting/reporting.service';

const session = { accountId: 'payer', organizationId: 'not-the-payer' } as AuthSession;
const payment = {
  schedule_payment_id: 'schedule-1',
  schedule_type: 'donate',
  payee_account_id: 'nonprofit',
  target_source_id: 'campaign',
  frequency: 'Monthly',
  start_date: '2026-01-01T00:00:00',
  amount: 20,
} as RecurringDonation;

function setup(response: unknown) {
  const api = { get: vi.fn(() => of(response)), delete: vi.fn(() => of({})) };
  const reporting = {
    runSql: vi.fn(() =>
      of({
        data_set: [
          { organizationid: 'nonprofit', campaignid: 'campaign', paid_date: '2026-09-01' },
        ],
      }),
    ),
  };
  const service = new IndividualService(
    api as unknown as ApiClientService,
    {} as MyAccountService,
    reporting as unknown as ReportingService,
  );
  return { api, reporting, service };
}

describe('Recurring donations source contract', () => {
  it('reads schedule_payments, filters other schedule types and enriches payment dates', async () => {
    const { service, api, reporting } = setup({
      schedule_payments: [payment, { ...payment, schedule_type: 'other' }],
    });
    const rows = await firstValueFrom(service.getRecurringRows(session));
    expect(rows).toHaveLength(1);
    expect(rows[0].schedule_payment_id).toBe('schedule-1');
    expect(rows[0].paid_date).toEqual(new Date('2026-09-01'));
    expect(api.get).toHaveBeenCalledWith('payer/give/recurring');
    expect(reporting.runSql).toHaveBeenCalledWith(
      expect.stringContaining("payeraccountid = 'payer'"),
    );
  });

  it('preserves an empty response and does not issue an unnecessary report', async () => {
    const { service, reporting } = setup({ schedule_payments: [] });
    expect(await firstValueFrom(service.getRecurringRows(session))).toEqual([]);
    expect(reporting.runSql).not.toHaveBeenCalled();
  });

  it('propagates API failures instead of returning sample donations', async () => {
    const { service, api } = setup([]);
    api.get.mockReturnValue(throwError(() => new Error('Unavailable')));
    await expect(firstValueFrom(service.getRecurringRows(session))).rejects.toThrow('Unavailable');
  });

  it('uses the payer account and selected schedule for deletion', async () => {
    const { service, api } = setup([]);
    await firstValueFrom(service.deleteRecurringDonation(session, 'schedule/1'));
    expect(api.delete).toHaveBeenCalledWith('payer/give/recurring/schedule%2F1');
  });

  it('does not use organization context when the payer account is missing', async () => {
    const { service, api } = setup([]);
    expect(
      await firstValueFrom(
        service.getRecurringRows({ organizationId: 'organization' } as AuthSession),
      ),
    ).toEqual([]);
    expect(api.get).not.toHaveBeenCalled();
  });
});

describe('Recurring due dates', () => {
  it('advances twice monthly from the end of January to February 1 without skipping February', () => {
    expect(
      nextRecurringDonationDate(
        { ...payment, frequency: '1st and 16th', start_date: '2026-01-31T00:00:00' },
        new Date('2026-02-01T00:00:00'),
      ),
    ).toBe('2/1/2026');
  });
  it('honors an expired end date', () => {
    expect(
      nextRecurringDonationDate(
        { ...payment, end_date: '2026-02-01T00:00:00' },
        new Date('2026-03-01T00:00:00'),
      ),
    ).toBe('End Date Passed');
  });
  it('handles invalid dates and unknown frequencies without looping', () => {
    expect(nextRecurringDonationDate({ ...payment, start_date: 'invalid' })).toBe('Invalid Date');
    expect(
      nextRecurringDonationDate({ ...payment, frequency: 'unknown' }, new Date('2026-02-01')),
    ).toBe('Invalid Frequency');
  });
});
