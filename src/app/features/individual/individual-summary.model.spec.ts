import { givingEntries, givingSummary, monthlyRecurringTotal, recordAmountTotal } from './individual-summary.model';

describe('individual giving summary', () => {
  it('uses donation amounts rather than transaction fees and ignores invalid values', () => {
    const rows = givingEntries([
      {
        giveamount: '25.50',
        applicationfeeamt: '5',
        transactiondate: '2026-09-10',
        campaign: 'Education',
      },
      { giveamount: 'invalid' },
    ]);
    expect(rows.length).toBe(1);
    expect(rows[0].amount).toBe(25.5);
  });
  it('filters dates, counts unique organizations, groups campaigns and sorts recent activity', () => {
    const entries = givingEntries([
      {
        giveamount: 20,
        transactiondate: '2026-08-10',
        campaign: 'Education',
        organizationid: 'one',
      },
      {
        giveamount: 30,
        transactiondate: '2026-09-10',
        campaign: 'Education',
        organizationid: 'one',
      },
      { giveamount: 40, transactiondate: '2026-07-10', campaign: 'Food', organizationid: 'two' },
      { giveamount: 999, transactiondate: '2025-07-10' },
      { giveamount: 999, transactiondate: '2027-07-10' },
      { giveamount: 999, transactiondate: 'invalid' },
    ]);
    const summary = givingSummary(entries, 3, new Date(2026, 8, 17));
    expect(summary.total).toBe(90);
    expect(summary.organizations).toBe(2);
    expect(summary.totals.map((month) => month.amount)).toEqual([40, 20, 30]);
    expect(summary.causes).toEqual([
      { name: 'Education', amount: 50 },
      { name: 'Food', amount: 40 },
    ]);
    expect(summary.recent.map((entry) => entry.amount)).toEqual([30, 20, 40]);
  });
  it('shows an empty summary without sample donations', () => {
    const summary = givingSummary([], 6);
    expect(summary.total).toBe(0);
    expect(summary.recent).toEqual([]);
    expect(summary.causes).toEqual([]);
  });
});

describe('individual monetary totals', () => {
  it('sums monthly amounts without counting annual plans as monthly giving', () => {
    expect(monthlyRecurringTotal([{ frequency: 'Monthly', amount: '150' }, { frequency: 'yearly', amount: 1200 }])).toBe(150);
  });
  it('uses pledge amounts and ignores missing or invalid amounts', () => {
    expect(recordAmountTotal([{ pledge_amount: '500' }, { pledge_amount: 25 }, {}, { pledge_amount: 'invalid' }], 'pledge_amount')).toBe(525);
  });
});


it('includes recent UTC donations without offsets and excludes actual future donations', () => {
  const entries = givingEntries([
    { transactiondate: '2026-11-11T20:18:04', giveamount: 5 },
    { transactiondate: '2026-11-11T23:00:00', giveamount: 100 },
  ]);
  const summary = givingSummary(entries, 3, new Date('2026-11-11T22:00:00Z'));
  expect(summary.total).toBe(5);
  expect(summary.recent[0].date?.toISOString()).toBe('2026-11-11T20:18:04.000Z');
});

