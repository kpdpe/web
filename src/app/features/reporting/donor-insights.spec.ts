import { received } from './donor-insights';
import { describe, it, expect } from 'vitest';
import {
  participation,
  activity,
  baseline,
  retention,
  projection,
  historyQuery,
} from './donor-insights';
const range = [new Date(2026, 0, 1), new Date(2026, 1, 28)];
const criteria = {
  organizationId: "O'Neil",
  campaignIds: ["A'1"],
  channels: [],
  startDate: range[0],
  endDate: range[1],
};
const gift = {
  donorKey: 'a',
  giftDay: '2026-01-12',
  campaignId: 'A',
  amount: 10.01,
  payType: 'Recurring',
};
const rows = [
  gift,
  gift,
  { ...gift, campaignId: 'B', giftDay: '2026-02-01', payType: 'Pledge' },
  { ...gift, donorKey: 'b', payType: 'One-Time' },
  { ...gift, donorKey: '' },
];
describe('Donor Insights', () => {
  it('deduplicates recurring donors across campaigns and excludes unnamed identities', () => {
    const s = participation(rows);
    expect(s).toMatchObject({ donors: 2, recurring: 1, missing: 1 });
    expect(s.groups.map((g) => g.people.size)).toEqual([2, 1]);
    expect(s.groups[0].cents).toBe(4004);
  });
  it('counts repeated donors once per month and sums every received gift in cents', () => {
    const t = activity(
      rows,
      range,
      'Monthly',
      new Map([
        ['a', '2026-01-12'],
        ['b', '2024-02-04'],
      ]),
    )!;
    expect(t.bars.map((b) => b.values)).toEqual([
      [1, 1],
      [1, 0],
    ]);
    expect(t.bars.map((b) => b.money)).toEqual([
      [1001, 3003, 0, 0],
      [0, 0, 1001, 0],
    ]);
  });
  it('withholds unknown history and incomplete amounts', () => {
    expect(activity([{ ...gift, amount: null }], range, 'Auto', new Map())).toMatchObject({
      classified: false,
      money: false,
    });
  });
  it('uses a non-overlapping prior window and scoped tenant', () => {
    expect(baseline(criteria)).toEqual([new Date(2025, 10, 3), new Date(2025, 11, 31)]);
    const q = historyQuery(criteria, 'UTC');
    expect(q).toContain("O''Neil");
    expect(q).toContain("A''1");
    expect(q).toContain("statusstate='success'");
  });
  it('uses distinct baseline counts and distinguishes unknown from zero', () => {
    const rate = (eligible: number, retained: number) =>
      retention([{ segment: -1, eligible, retained }], -1)?.rate;
    expect(rate(100, 86)).toBe(0.86);
    expect(rate(0, 0)).toBeUndefined();
    expect(rate(5, 0)).toBe(0);
    expect(rate(5, 6)).toBeUndefined();
  });
  it('reconciles projections across year boundaries and rejects invalid amounts', () => {
    const payment = {
      transactionyear: 2027,
      transactionmonth: 1,
      donationtype: 'recurring',
      totaldonation: 1.01,
    };
    const start = new Date(2026, 11, 1);
    expect(
      projection([payment, payment, { ...payment, donationtype: 'pledge' }], start, 3)?.map(
        (b) => b.values,
      ),
    ).toEqual([
      [0, 0],
      [202, 101],
      [0, 0],
    ]);
    expect(projection([{ ...payment, totaldonation: null }], start, 3)).toBeNull();
  });
});

it('excludes unverified pledges and repeated receipt rows from historical donations', () => {
  const paid = { ...gift, receipt: 'id' };
  expect(received([paid, paid, { ...gift, payType: 'Pledge' }])).toHaveLength(1);
});
