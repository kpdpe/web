import { it, expect, describe } from 'vitest';
import {
  financialRows,
  reconcile,
  aggregate,
  sampleSends,
  sampleLedger,
  buckets,
  revenueQuery,
  indicators,
} from './revenue-impact';
describe('Revenue impact', () => {
  const start = '2026-07-01',
    zone = 'UTC',
    days = 165;
  const batches = sampleSends(start, days, zone);
  const gifts = sampleLedger(batches, start, days, zone).filter((g) => g.day >= start);
  const transaction = {
    giftkey: 'abc',
    currency: 'USD',
    donated: '2026-07-01T00:05:00Z',
    cents: '101',
  };
  const email = { ...batches[0], giftKeys: ['abc', 'abc'] };
  it('reconciles by channel without changing total donations', () => {
    expect(aggregate(gifts, '')).toMatchObject({
      total: 8542000,
      amount: 1845000,
      count: 186,
      average: 9919,
      other: 6697000,
    });
    expect(aggregate(gifts, 'SMS')).toMatchObject({ total: 8542000, amount: 460000, count: 46 });
    const bars = buckets(gifts, start, days, 'SMS');
    expect(bars.length).toBe(6);
    expect(bars.reduce((sum, b) => sum + b.Email + b.SMS + b.Social + b.Other, 0)).toBeCloseTo(
      85420,
    );
  });
  it('counts repeated payments once with the organization date', () => {
    const rows = reconcile([transaction, transaction], [email], 'America/New_York');
    expect(rows).toHaveLength(1);
    expect(rows[0].day).toBe('2026-06-30');
    expect(aggregate(rows, '').amount).toBe(101);
  });
  it('withholds conflicting cross-channel credit', () => {
    const rows = reconcile(
      [transaction],
      [email, { ...batches[1], giftKeys: ['abc'] }, email],
      zone,
    );
    expect(rows[0].conflict).toBe(true);
    expect(aggregate(rows, '')).toMatchObject({ amount: 0, total: 101 });
  });
  it('uses USD for legacy financial rows without mixing currencies', () => {
    const blank = { ...transaction, currency: ' ' };
    const legacy = financialRows([blank, { ...transaction, giftkey: 'b', currency: null }]);
    expect(legacy.notice).toContain('USD');
    expect(reconcile(legacy.records, [], zone).map((g) => g.code)).toEqual(['USD', 'USD']);
    const mixed = financialRows([
      blank,
      { ...transaction, currency: 'EUR' },
      { ...transaction, currency: '?' },
    ]);
    expect(mixed.excluded).toBe(2);
    expect(reconcile(mixed.records, [], zone)[0].code).toBe('EUR');
  });
  it('rejects ambiguous amounts and currencies', () => {
    expect(() => reconcile([transaction, { ...transaction, cents: 201 }], [], zone)).toThrow();
    expect(() => reconcile([{ ...transaction, currency: null }], [], zone)).toThrow();
    expect(() => aggregate([gifts[0], { ...gifts[1], code: 'EUR' }], '')).toThrow();
  });
  it('does not infer growth or contribution from a zero base', () => {
    const zero = aggregate([], '');
    expect(zero.share).toBeNull();
    expect(indicators(aggregate(gifts, ''), zero, '', 'USD', true, true)[5].value).toBe('—');
  });
  it('scopes successful donations to one organization and a half-open interval', () => {
    const sql = revenueQuery("a'b", start, '2026-08-01', zone);
    expect(sql).toContain("organizationid='a''b'");
    expect(sql).toContain("statusstate='success'");
    expect(sql).toContain('transactiondate<');
    expect(sql).not.toContain('crmemaildelivery');
  });
});
