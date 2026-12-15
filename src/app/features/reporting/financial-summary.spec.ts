import { describe, it, expect } from 'vitest';
import { donationSplit, shortTrend } from './financial-summary';
import { intakeRange } from './campaign-additional-information';
describe('Financial reporting', () => {
  it('uses daily or weekly buckets and includes gaps', () => {
    const rows = [{ transactionDateStr: '1/9/2026', amount: 15 }];
    expect(shortTrend(rows, new Date(2026, 0, 1), 9).map((b) => b.total)).toEqual([
      0, 0, 0, 0, 0, 0, 0, 0, 15,
    ]);
    expect(shortTrend(rows, new Date(2026, 0, 1), 31).map((b) => b.total)).toEqual([
      0, 15, 0, 0, 0,
    ]);
  });
  it('partitions payment types once and omits misleading negative rings', () => {
    const summary = donationSplit([
      { amount: 10, payType: 'Recurring pledge' },
      { amount: 20, payType: 'One time' },
      { amount: 5, payType: 'unknown' },
    ]);
    expect(summary.parts.map((p) => p.value)).toEqual([20, 0, 10, 5]);
    expect(donationSplit([{ amount: -1 }]).ring).toBe('');
  });
  it('computes calendar periods in the organization timezone', () => {
    const dates = intakeRange(
      'Last Year',
      [],
      'America/New_York',
      new Date('2026-01-01T01:00:00Z'),
    );
    expect(dates.map((x) => x.getFullYear())).toEqual([2024, 2025]);
    expect(intakeRange('All Dates', [], 'UTC')).toEqual([]);
  });
});
