import { describe, it, expect } from 'vitest';
import {
  campaignTotals,
  campaignTrend,
  giftDay,
  intervals,
  matchesGift,
  safeGiftExport,
  validMoney,
} from './campaign-summary';
describe('Campaign Summary', () => {
  const rows = [
    { giftDay: '2026-01-01', amount: 0.1, payType: 'Onetime' },
    { giftDay: '2026-02-01', amount: 0.2, payType: 'Recurring' },
    { giftDay: '2026-12-31', amount: 20.11, payType: 'Recurring pledge' },
    { giftDay: '2026-02-02', amount: 2, payType: 'Other' },
  ];
  const range = [new Date(2026, 0, 1), new Date(2026, 11, 31)];
  it('keeps the inclusive range and reconciles every grouping in cents', () => {
    for (const unit of intervals) {
      const trend = campaignTrend(rows, range, unit)!;
      expect(trend.bars.reduce((sum, b) => sum + Math.round(b.total * 100), 0)).toBe(2241);
      expect(trend.bars.length).toBe(unit === 'Weekly' ? 53 : unit === 'Daily' ? 365 : 12);
      expect(trend.bars.at(-1)?.total).toBe(20.11);
    }
  });
  it('switches on day 31 and day 91 and fills empty intervals', () => {
    for (const [days, unit] of [
      [30, 'Daily'],
      [31, 'Weekly'],
      [90, 'Weekly'],
      [91, 'Monthly'],
    ] as const) {
      const t = campaignTrend([], [range[0], new Date(2026, 0, days)], 'Auto')!;
      expect(t.unit).toBe(unit);
      expect(t.bars.every((b) => b.total === 0)).toBe(true);
    }
  });
  it('counts each payment once, including a received pledge and other types', () => {
    const s = campaignTotals(rows);
    expect(s.all.value).toBe(22.41);
    expect(s.average).toBe(22.41 / 4);
    expect(s.segments.map((p) => p.cents)).toEqual([10, 20, 2011, 200]);
    expect(s.segments.reduce((n, p) => n + p.share!, 0)).toBeCloseTo(1);
    expect(campaignTotals([]).average).toBeNull();
    expect(campaignTotals([{ amount: 0 }]).ring).toBe('');
  });
  it('respects local date boundaries and withholds invalid trends', () => {
    expect(giftDay('2026-01-01T04:30:00Z', 'America/New_York')).toBe('2025-12-31');
    expect(giftDay('2026-01-01', 'America/New_York')).toBe('2026-01-01');
    expect(campaignTrend([{ giftDay: '', amount: 1 }], range, 'Daily')).toBeNull();
  });
  it('keeps search and types local to transactions', () => {
    expect(rows.filter((r) => matchesGift(r, 'Pledge', '20.11'))).toEqual([rows[2]]);
    expect(rows.filter((r) => matchesGift(r, '', 'one-time'))).toEqual([rows[0]]);
    expect(campaignTotals(rows).all.count).toBe(4);
  });
  it('exports only report columns, preserving numeric zero fees and escaping formula text', () => {
    const x = safeGiftExport({
      campaignName: ' =1+1',
      applicationfeeamt: 0,
      amount: 8,
      email: 'private',
    });
    expect(x['campaignName']).toBe("' =1+1");
    expect(x['applicationfeeamt']).toBe(0);
    expect(x['amount']).toBe(8);
    expect(x['email']).toBeUndefined();
    expect(validMoney(0)).toBe(true);
    expect(validMoney(null)).toBe(false);
    expect(validMoney('')).toBe(false);
  });
});
