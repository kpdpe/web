import { describe, expect, it } from 'vitest';
import { smsInsightsQuery, smsRateLabel, smsMoneyLabel, smsMessagesCsv, readSmsInsights, SmsInsightMessage } from './sms-insights.model';

describe('SMS insight reporting contract', () => {
  it('distinguishes absent denominators and untracked outcomes from measured zero', () => {
    expect(smsRateLabel({numerator:0, denominator:0, percentage:null})).toBe('Not available');
    expect(smsRateLabel({numerator:0, denominator:20, percentage:0})).toBe('0%');
    expect(smsMoneyLabel(null)).toBe('Not tracked');
    expect(smsMoneyLabel({})).toBe('No donations');
    expect(smsMoneyLabel({USD:20, CAD:30})).toBe('CAD 30.00 · USD 20.00');
  });
  it('fixes the cohort contract and rejects invalid date and detail combinations', () => {
    const query = {from_utc:'2026-10-01T00:00:00Z',to_utc:'2026-10-02T00:00:00Z'};
    expect(new URLSearchParams(smsInsightsQuery(query)).get('contract')).toBe('cohort_v1');
    const unsafe = {...query, account_id:'another-account', contract:'legacy'};
    const safe = new URLSearchParams(smsInsightsQuery(unsafe));
    expect(safe.has('account_id')).toBe(false);
    expect(safe.get('contract')).toBe('cohort_v1');
    expect(() => smsInsightsQuery({...query,to_utc:'2027-10-02T00:00:00Z'})).toThrow();
    expect(() => smsInsightsQuery({...query,message_id:'id'})).toThrow();
    expect(() => smsInsightsQuery({...query,from_utc:'2026-01-01T00:00:00Z'})).toThrow();
  });
  it('exports untracked and zero separately and neutralizes spreadsheet formulas', () => {
    const row = {message_id:'=HYPERLINK("evil")',tracking_status:'untracked',clicked:null,converted:null,
      donations:null,landing_events:null,amount_raised_by_currency:null} as SmsInsightMessage;
    const csv = smsMessagesCsv([row]);
    expect(csv).toContain("'=HYPERLINK");
    expect(csv).toContain('Not tracked');
    expect(csv).not.toContain('Phone');
  });
  it('rejects legacy or incomplete analytics instead of inventing zero rates', () => {
    expect(() => readSmsInsights({analytics:{}})).toThrow();
  });
});
