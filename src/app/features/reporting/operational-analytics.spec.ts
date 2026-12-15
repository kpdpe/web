import { recurringCount } from './operational-analytics';
import { describe, it, expect } from 'vitest';
import {
  ledger,
  fees,
  knownFees,
  benefits,
  query,
  segmentation,
  ring,
  sum,
  percent,
} from './operational-analytics';
import { participation } from './donor-insights';
const criteria = {
  organizationId: "tenant'1",
  campaignIds: ["fund'1"],
  startDate: new Date(2026, 0, 1),
  endDate: new Date(2026, 0, 31),
  channels: [],
};
const tx = {
  transactionid: 't',
  channel: 'event',
  giveamount: 20,
  transactiondate: '2026-01-02',
  donorkey: 'A',
  givername: 'Alex',
  firstdate: '2026-01-02',
  lifetime: 21,
};
describe('Operational Analytics', () => {
  it('deduplicates associated campaigns and isolates conflicting channels', () => {
    const d = ledger(
      [
        tx,
        { ...tx, campaign: 'parent' },
        { ...tx, channel: 'store' },
        { ...tx, transactionid: null },
      ],
      'UTC',
    );
    expect(d.items).toHaveLength(1);
    expect(d.items[0]).toMatchObject({ channel: 'Multiple channels', value: 2000 });
    expect(d.omitted).toBe(1);
  });
  it('uses verified receipts, withholds mismatched and foreign values', () => {
    expect(
      ledger(
        [
          { receipt: '1', amount: 25 },
          { receipt: '1', amount: 24 },
        ],
        'UTC',
        true,
      ).items[0].value,
    ).toBeNull();
    expect(ledger([{ ...tx, currencycode: 'CAD' }], 'UTC').items[0].value).toBeNull();
    expect(sum([null, 200])).toBeNull();
    expect(percent(1, 0)).toBeNull();
    expect(ring([1, -2])).toBe('');
  });
  it('caps fee savings per transaction and keeps zero separate from missing', () => {
    const row = { platformfees: 2, processingfee: 3 };
    expect(fees({ ...row, payercoveramount: 7 })).toMatchObject({ total: 500, donor: 500, org: 0 });
    expect(fees({ ...row, payercoveramount: 1 })).toMatchObject({ payer: 'Split', org: 400 });
    expect(fees({ ...row, payercoveramount: 0 }).org).toBe(500);
    expect(fees(row).org).toBeNull();
  });
  it('uses recorded benefits only and never treats volume as discount', () => {
    expect(benefits({ ...tx, promocode: 'SAVE' })[0].discount).toBeNull();
    const a = { promo_code: 'A', discount_amount: 2.02 };
    expect(
      benefits({ benefits: [a, a, { ...a, promo_code: 'B' }] }).map((b) => b.discount),
    ).toEqual([202, 202]);
    expect(benefits({ promocodeid: 'private' })[0].code).toBe('Unnamed code');
  });
  it('counts a donor once in the lifecycle and allows overlapping gift bands', () => {
    const s = segmentation(
      ledger(
        [
          tx,
          { ...tx, transactionid: '2', giveamount: 21 },
          { ...tx, transactionid: '3', donorkey: 'B', firstdate: '2025-12-10' },
        ],
        'UTC',
      ).items,
      '2026-01-01',
      'UTC',
    );
    expect(s.donors.map((d) => d.segment)).toEqual(['New', 'Returning']);
    expect(s.levels.map((l) => l.count)).toEqual([2, 1, 0, 0, 0, 0]);
  });
  it('ranks campaigns by cents even when a different campaign has more people', () => {
    expect(
      participation([
        { campaignId: 'A', amount: 20, donorKey: '1' },
        { campaignId: 'A', amount: 1, donorKey: '2' },
        { campaignId: 'B', amount: 200, donorKey: '1' },
      ]).groups[0].id,
    ).toBe('B');
  });
  it.each(['platformfees', 'promocodes', 'segmentation'])(
    'restricts %s data to scoped successful transactions',
    (report) => {
      const sql = query(report, criteria, 'UTC');
      expect(sql).toContain("tenant''1");
      expect(sql).toContain("statusstate='success'");
      expect(sql).toContain('2026-02-01');
      if (report !== 'promocodes') expect(sql).toContain("fund''1");
      if (report !== 'segmentation') expect(sql).not.toContain('giveremail');
    },
  );
});

it('retrieves recurring classification and distinguishes missing from zero', () => {
  expect(query('segmentation', criteria, 'UTC')).toContain('recurring,donation_type');
  expect(recurringCount(ledger([tx], 'UTC').items)).toBeNull();
  expect(
    recurringCount(
      ledger(
        [
          { ...tx, donation_type: 'Recurring' },
          { ...tx, transactionid: 'b', recurring: 'true' },
        ],
        'UTC',
      ).items,
    ),
  ).toBe(1);
  expect(
    recurringCount(ledger([{ ...tx, donation_type: 'Pledge', recurring: true }], 'UTC').items),
  ).toBe(0);
});

it('keeps promotional reports within requested channels', () => {
  const q = query('promocodes', { ...criteria, channels: ['event', 'class'] }, 'UTC');
  expect(q).toContain("channel IN ('event','class')");
});
it('preserves multiple promotional benefits without duplicating receipt volume', () => {
  const rows = ['A', 'B', 'A'].map((promo_code) => ({
    ...tx,
    benefits: [{ promo_code, discount_amount: 1.5 }],
  }));
  const report = ledger(rows, 'UTC');
  expect(report.items).toHaveLength(1);
  expect(benefits(report.items[0].row)).toHaveLength(2);
  expect(report.items[0].value).toBe(2000);
});

it('preserves recorded fees without treating missing amounts as zero', () => {
  const rows = [
    fees({ platformfees: 2, processingfee: 3, payercoveramount: 1 }),
    fees({ platformfees: null, processingfee: 4, payercoveramount: 2 }),
  ];
  expect(knownFees(rows.map((r) => r.platform))).toEqual({ value: 200, missing: 1 });
  expect(knownFees(rows.map((r) => r.processing))).toEqual({ value: 700, missing: 0 });
  expect(knownFees(rows.map((r) => r.donor))).toEqual({ value: 100, missing: 1 });
  expect(knownFees(rows.map((r) => r.org))).toEqual({ value: 400, missing: 1 });
  expect(knownFees([null, null]).value).toBeNull();
  expect(knownFees([null, 0]).value).toBe(0);
});
