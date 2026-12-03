import { describe, expect, it } from 'vitest';
import {
  CommissionFilters,
  SAMPLE_AS_OF,
  commissionCsv,
  commissionPartners,
  commissionTotal,
  filterCommissions,
  sampleCommissions,
} from './commission-dashboard.model';

const filters: CommissionFilters = {
  days: 30,
  program: '',
  referrerType: '',
  status: '',
  search: '',
  attention: null,
};

describe('Platform commission dashboard', () => {
  it('reconciles lifecycle balances and partner totals to earned amounts', () => {
    const rows = filterCommissions(sampleCommissions(), filters, SAMPLE_AS_OF);
    expect(commissionTotal(rows)).toBe(76.8);
    expect(
      ['Pending', 'Available', 'Payable', 'Paid'].map((status) =>
        commissionTotal(rows, status as 'Pending'),
      ),
    ).toEqual([18, 34.8, 12, 12]);
    expect(new Set(rows.map((row) => row.referrerId)).size).toBe(8);
    expect(
      commissionPartners(rows).reduce((total, row) => total + Math.round(row.earned * 100), 0),
    ).toBe(7680);
  });

  it('combines search, program, referrer type, status and attention filters', () => {
    const rows = filterCommissions(
      sampleCommissions(),
      {
        ...filters,
        search: 'green earth',
        program: 'Subscription Partners',
        referrerType: 'Individual',
        status: 'Payable',
        attention: 'failed',
      },
      SAMPLE_AS_OF,
    );
    expect(rows.map((row) => row.referrer)).toEqual(['Alex Johnson']);
    expect(
      filterCommissions(sampleCommissions(), { ...filters, search: 'no match' }, SAMPLE_AS_OF),
    ).toEqual([]);
  });

  it('keeps previous and current periods disjoint and sorts release dates descending', () => {
    const source = sampleCommissions();
    const rows = filterCommissions(source, filters, SAMPLE_AS_OF);
    const previous = filterCommissions(source, filters, SAMPLE_AS_OF, true);
    expect(rows.some((row) => previous.some((old) => old.id === row.id))).toBe(false);
    expect(previous).toHaveLength(3);
    expect(rows.map((row) => row.releaseAt!.getTime())).toEqual(
      rows.map((row) => row.releaseAt!.getTime()).sort((a, b) => b - a),
    );
    const boundary = { ...source[0], earnedAt: new Date(SAMPLE_AS_OF.getTime() - 30 * 86400000) };
    expect(filterCommissions([boundary], filters, SAMPLE_AS_OF)).toHaveLength(0);
    expect(filterCommissions([boundary], filters, SAMPLE_AS_OF, true)).toHaveLength(1);
  });

  it('counts distinct organizations for each partner', () => {
    const row = sampleCommissions()[0];
    expect(commissionPartners([row, { ...row, id: 'another' }])[0].organizations).toBe(1);
  });

  it('exports only supplied rows with safe CSV quoting and formula protection', () => {
    const row = {
      ...sampleCommissions()[0],
      referrer: '=HYPERLINK("bad")',
      organization: 'Hope, "Together"',
    };
    const csv = commissionCsv([row]);
    expect(csv).toContain('"\'=HYPERLINK(""bad"")"');
    expect(csv).toContain('"Hope, ""Together"""');
    expect(csv.split('\r\n')).toHaveLength(2);
    expect(csv).toContain('Sample commission ID');
  });
});
