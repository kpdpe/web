import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { describe, it, expect } from 'vitest';
import { IndividualActivitySummaryComponent } from './individual-activity-summary.component';
import { IndividualService } from './individual.service';
import { MyAccountService } from '../my-account/my-account.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

function summary(response: unknown, failed = false) {
  TestBed.configureTestingModule({ providers: [
    { provide: IndividualService, useValue: {
      getDonationRows: () => of([]), getRecurringRows: () => of([]), getPledgeRows: () => of([]),
    } },
    { provide: MyAccountService, useValue: {
      getReferralEarnings: () => failed ? throwError(() => new Error('Unavailable')) : of(response),
    } },
    { provide: AuthSessionService, useValue: { session: () => ({ accountId: 'donor' }) } },
  ] });
  const component = TestBed.runInInjectionContext(() => new IndividualActivitySummaryComponent());
  component.ngOnInit();
  return component;
}

describe('Dashboard referral earnings', () => {
  it.each([0, 125.5, '0', '125.50'])('reads nested total_earned %s', value => {
    const component = summary({ earnings_summary: { total_earned: value } });
    expect(component.referrals()).toBe(Number(value));
    expect(component.loading()).toBe(false);
  });
  it('retains zero even when a legacy field contains a different amount', () => {
    expect(summary({ earnings_summary: { total_earned: 0, total_earnings: 99 } }).referrals()).toBe(0);
  });
  it('supports a flat earnings response', () => {
    expect(summary({ total_earned: 25 }).referrals()).toBe(25);
  });
  it.each([{}, { earnings_summary: {} }, { earnings_summary: { total_earned: '' } },
    { earnings_summary: { total_earned: 'invalid' } }])('keeps missing or invalid totals unavailable', response => {
    expect(summary(response).referrals()).toBeNull();
  });
  it('does not show a failed request as zero', () => {
    expect(summary(null, true).referrals()).toBeNull();
  });
});
