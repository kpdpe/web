import { describe, it, expect } from 'vitest';
import { activityBuckets, overviewCards, revenueSplit } from './communication-overview';
import { samples } from './communication.model';

describe('Communication Overview', () => {
  const rows = samples(Date.parse('2026-12-12T12:00:00Z'));
  it('uses the same selected batches for the cards and channel shares', () => {
    const cards = overviewCards(rows, rows.slice(0, 15), 30, true);
    expect(cards.map((c) => c.change)).toEqual([20, 25, 32, 20]);
    expect(cards[3].label).toBe(revenueSplit(rows).label);
    expect(revenueSplit(rows).parts.map((p) => p.share)).toEqual(['67.1%', '24.9%', '7.9%']);
  });
  it('does not turn missing, mixed-currency or zero baselines into growth claims', () => {
    const partial = [{ ...rows[0], clicks: null, amounts: null }];
    expect(overviewCards(rows, partial, 30, true)[2].change).toBeNull();
    expect(overviewCards(rows, [], 30, true).every((c) => c.change === null)).toBe(true);
    expect(overviewCards(rows, rows, 30, false).every((c) => c.change === null)).toBe(true);
    const mixed = revenueSplit([rows[0], { ...rows[1], amounts: { EUR: 23 } }]);
    expect(mixed.gradient).toBe('');
    expect(mixed.label).toContain('€23');
    expect(mixed.parts.every((p) => p.share === '')).toBe(true);
  });
  it('uses organization calendar days and retains quiet dates', () => {
    const buckets = activityBuckets(
      [{ ...rows[0], time: Date.parse('2026-12-12T03:00:00Z') }],
      '2026-12-10',
      3,
      'America/Los_Angeles',
    );
    expect(buckets.map((b) => b.Email)).toEqual([0, 1, 0]);
    const monthly = activityBuckets(rows, '2026-11-13', 30, 'UTC');
    expect(monthly.reduce((sum, b) => sum + b.Email + b.SMS + b.Social, 0)).toBe(rows.length);
  });
});
