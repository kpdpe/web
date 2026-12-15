import { describe, it, expect } from 'vitest';
import {
  acquiredCount,
  acquisitionQuery,
  donorDisplay,
  donorMetrics,
  donorQuery,
} from './donor-summary';
import { matchesGift, safeGiftExport } from './campaign-summary';
const gift = (donorKey: string, amount: number, payType = 'Onetime', campaignId = 'A') => ({
  donorKey,
  amount,
  payType,
  campaignId,
  paymentState: 'success',
});
describe('Donor Summary', () => {
  it('distinguishes three payments from a single recurring donor', () => {
    const rows = [gift('A', 100), gift('A', 50, 'Recurring'), gift('A', 50, 'Recurring')];
    expect(donorMetrics(rows)).toMatchObject({ donors: 1, amount: 200, gifts: 3, recurring: 1 });
  });
  it('deduplicates the same donor across campaigns', () => {
    expect(donorMetrics([gift('A', 100), gift('A', 200, 'Onetime', 'B')])).toMatchObject({
      donors: 1,
      gifts: 2,
      amount: 300,
    });
  });
  it('allows a new recurring donor to overlap and excludes prior supporters from acquisition', () => {
    const result = donorMetrics([gift('A', 25, 'Recurring')]);
    expect(result.recurring).toBe(1);
    expect(acquiredCount({ resolved: 1, acquired: 1 }, result.donors)).toBe(1);
    expect(acquiredCount({ resolved: 1, acquired: 0 }, result.donors)).toBe(0);
    expect(acquiredCount({ resolved: 2, acquired: 1 }, result.donors)).toBeNull();
    expect(acquiredCount(undefined, result.donors)).toBeNull();
  });
  it('preserves eight exported payments for three people and excludes private keys', () => {
    const rows = Array.from({ length: 8 }, (_, i) => gift(String(i % 3), 1.01));
    expect(donorMetrics(rows)).toMatchObject({ donors: 3, amount: 8.08, gifts: 8 });
    const x = rows.map((r) =>
      safeGiftExport({ ...r, donorName: '=formula', email: 'a@example.test' }, true),
    );
    expect(x).toHaveLength(8);
    expect(x[0]['donorKey']).toBeUndefined();
    expect(x[0]['donorName']).toBe("'=formula");
  });
  it('keeps unidentified successful gifts and excludes failed transactions from KPIs', () => {
    const rows = [gift('', 8), { ...gift('B', 25), paymentState: 'failed' }];
    expect(donorMetrics(rows)).toMatchObject({ donors: null, gifts: 1, unresolved: 1, amount: 8 });
    expect(donorMetrics([{ ...gift('A', 5), amount: null }]).amount).toBeNull();
  });
  it('masks anonymous details and searches authorized emails without creating names', () => {
    const row = { giveremail: 'a@example.test', donorkey: 'a' };
    expect(donorDisplay({ ...row, is_anonymous: true })).toMatchObject({
      email: '',
      donorName: 'Anonymous',
      donorKey: '',
    });
    expect(donorDisplay(row).donorName).toBe('');
    expect(matchesGift(donorDisplay(row), '', 'EXAMPLE', true)).toBe(true);
  });
  it('scopes both queries to the organization, with prior donations across all campaigns', () => {
    const query = acquisitionQuery(
      "org'b",
      "campaignid in ('B')",
      "transactiondate >= '2026-01-01'",
      '2026-01-01',
    );
    expect(query.match(/organizationid = 'org''b'/g)).toHaveLength(2);
    expect(query.split('prior AS')[1]).not.toContain('campaignid');
    expect(query).toContain("transactiondate < '2026-01-01'");
    expect(donorQuery('org', 'true', 'true')).toContain('LOWER(TRIM(t.giveremail))');
  });
});
