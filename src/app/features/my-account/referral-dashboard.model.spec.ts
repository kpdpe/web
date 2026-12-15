import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { describe, it, expect, vi } from 'vitest';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { MyAccountService } from './my-account.service';
import { ReferralDashboardModel, referralRows } from './referral-dashboard.model';

function setup(accountType = 'individual') {
  const api = { get: vi.fn((path: string) => of<unknown>(path.endsWith('/onboarded') ? true : { referral_credits: [] })), post: vi.fn(() => of<Record<string, unknown>>({ status: 'success' })) };
  const accounts = {
    getReferralLink: vi.fn(() => of('https://example.com/pricing?referral_code=code')),
    getReferralInfo: vi.fn(() => of({ program_code: 'PROGRAM', program_id: 'program', referral_code: 'code' })),
    getReferrals: vi.fn(() => of([{ referee_id: 'org', referee_name: 'Nonprofit', subscription: 'monthly', program_name: 'Program', create_date: '2026-04-20T03:48:47Z' }])),
    getReferralEarnings: vi.fn(() => of({ earnings_summary: { total_earned: 125, paid_out: 50, next_payout_amount: 75 } })),
    getReferralPayouts: vi.fn(() => of({ payout_history_item: [{ amount: '50', paid_date: '2026-04-21' }] })),
    getReferralCredit: vi.fn(() => of({ credit_balance: 10, referral_credits: [{ amount: '10' }] })),
    getReferralCommissions: vi.fn(() => of({ can_collect: true, available_amount: 75, commissions: [{ commission_amount: '75', status: 'available' }] })),
    updateReferralProgramCode: vi.fn(() => of<Record<string, unknown>>({ referral_program: { program_name: 'New Program' } })),
  };
  TestBed.configureTestingModule({ providers: [
    { provide: ApiClientService, useValue: api }, { provide: MyAccountService, useValue: accounts },
    { provide: AuthSessionService, useValue: { session: () => ({ accountId: 'individual', accountType }) } },
  ] });
  const model = TestBed.runInInjectionContext(() => new ReferralDashboardModel());
  return { model, api, accounts };
}
describe('Referral dashboard', () => {
  for (const accountType of ['individual', 'user', 'organization']) {
    it('updates the signed-in ' + accountType + ' and reloads referral info', () => {
      const { model, accounts } = setup(accountType);
      model.programCode.setValue('  New-Code  ');
      model.updateProgram();
      expect(accounts.updateReferralProgramCode).toHaveBeenCalledWith(
        expect.objectContaining({ accountId: 'individual', accountType }), 'New-Code');
      expect(accounts.getReferralInfo).toHaveBeenCalled();
      expect(model.message()).toBe('Referral program updated successfully.');
    });
  }
  it('keeps the existing account endpoint and encodes the selected program', () => {
    const api = { put: vi.fn(() => of({})) };
    const client = new MyAccountService(api as unknown as ApiClientService);
    client.updateReferralProgramCode({accountId:'north'} as Parameters<MyAccountService['updateReferralProgramCode']>[0], 'A+B').subscribe();
    expect(api.put).toHaveBeenCalledWith('/north/referral/program/A%2BB', {account_id:'north',program_code:'A+B'});
  });
  for (const accountType of ['individual', 'user', ' User ', 'organization']) {
    it(`uses the correct referral sharing identity for ${accountType}`, () => {
      const { model } = setup(accountType);
      model.reload();
      const url = new URL(model.shareUrl());
      const individual = accountType !== 'organization';
      expect(url.pathname).toBe('/referral');
      expect(url.searchParams.get(individual ? 'individualid' : 'organizationid')).toBe('individual');
      expect(url.searchParams.has(individual ? 'organizationid' : 'individualid')).toBe(false);
      expect(url.searchParams.get('referral_code')).toBe('code');
      expect(url.searchParams.get('programid')).toBe('program');
    });
  }
  it('uses the Web response fields and displays all fetched datasets', () => {
    const { model } = setup(); model.ngOnInit();
    expect(model.earnings()['total_earned']).toBe(125);
    expect(model.referrals()[0]['referee_name']).toBe('Nonprofit');
    expect(model.referrals()[0]['create_date']).toBeInstanceOf(Date);
    expect(model.payouts()[0]['amount']).toBe(50);
    expect(model.commissions()[0]['commission_amount']).toBe(75);
    expect(model.balance()).toBe(10); expect(model.credits()).toHaveLength(1);
    expect(model.pending()).toBe(0);
  });
  it('keeps successful sections when one endpoint fails', () => {
    const { model, accounts } = setup(); accounts.getReferralPayouts.mockReturnValue(throwError(() => new Error('offline')));
    model.reload(); expect(model.errors()['payout history']).toContain('Unable to load');
    expect(model.referrals()).toHaveLength(1); expect(model.earnings()['total_earned']).toBe(125);
  });
  it('validates program codes and does not report a nonexistent program as successful', () => {
    const { model, accounts } = setup(); model.programCode.setValue('  '); model.updateProgram();
    expect(accounts.updateReferralProgramCode).not.toHaveBeenCalled();
    accounts.updateReferralProgramCode.mockReturnValue(of({})); model.programCode.setValue(' MISSING '); model.updateProgram();
    expect(accounts.updateReferralProgramCode).toHaveBeenCalledWith(expect.anything(), 'MISSING');
    expect(model.message()).toBe('Referral program does not exist.');
  });
  it('sends the available commission amount and blocks collection before onboarding', () => {
    const { model, api } = setup(); model.collect(); expect(api.post).not.toHaveBeenCalled();
    model.reload(); model.collect();
    expect(api.post).toHaveBeenCalledWith('/individual/referral/commissions/collect', { amount: 75 });
  });
  it('opens verification when redeem requires a connected account', () => {
    const { model, api } = setup(); model.reload(); api.post.mockReturnValue(of({ status: 'require-connected-token', message: 'Verify first' })); model.redeem();
    expect(model.verificationOpen()).toBe(true); expect(model.message()).toBe('Verify first');
  });
  it('uses commission status and redemption date filters', () => {
    const { model, api, accounts } = setup(); model.status.setValue('paid'); model.loadCommissions();
    expect(accounts.getReferralCommissions).toHaveBeenCalledWith(expect.anything(), 'paid');
    model.year.setValue(new Date(2025, 0)); model.month.setValue(null); model.loadRedemptions();
    expect(api.get).toHaveBeenCalledWith('/individual/referral/redeem/history/2025');
  });
  it('handles bad dates and rejects unsafe navigation URLs', () => {
    expect(referralRows([{ create_date: 'invalid', amount: '0' }], 'items')[0]).toEqual({ create_date: null, amount: 0 });
    const { model } = setup(); expect(model.safeUrl('javascript:alert(1)')).toBe('');
  });
  for (const accountType of ['individual', 'user']) {
    it(`uses Individual Stripe verification for ${accountType}`, () => {
      const { model, api } = setup(accountType);
      api.post.mockReturnValue(of({ onboarding_url: '' }));
      model.verify();
      expect(api.post).toHaveBeenCalledWith('/individual/individual/verify', { account_id: 'individual', account_type: 'individual' });
      expect(model.message()).toContain('Verification link is unavailable');
    });
  }

});


it('keeps UTC referral instants and calendar payout dates distinct', () => {
  const rows = referralRows({ referrals: [{ create_date: '2026-11-11T20:18:04', paid_date: '2026-11-11' }] }, 'referrals');
  expect((rows[0]['create_date'] as Date).toISOString()).toBe('2026-11-11T20:18:04.000Z');
  const calendar = rows[0]['paid_date'] as Date;
  expect([calendar.getFullYear(), calendar.getMonth(), calendar.getDate()]).toEqual([2026, 10, 11]);
});

