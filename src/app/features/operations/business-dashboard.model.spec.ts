import { describe, it, expect } from 'vitest';
import { businessDashboard } from './business-dashboard.model';
import { Opportunity } from './business-development.model';
const now = Date.parse('2026-10-15T00:00:00Z');
const row = (id: string, changes: Partial<Opportunity> = {}): Opportunity => ({
  record_id: id,
  version: 1,
  name: id,
  organization_name: 'Org',
  kind: 'organization',
  stage: 'new',
  contact_name: 'Contact',
  email: 'test@example.org',
  phone: '',
  source: '',
  owner_id: 'operator',
  next_action: 'Call',
  follow_up_date: '2026-10-16',
  time_zone: 'UTC',
  close_reason: '',
  linked_account_id: '',
  create_date: '2026-10-01T00:00:00Z',
  updated_at: '2026-10-01T00:00:00Z',
  ...changes,
});
describe('Business overview definitions', () => {
  it('excludes won and lost from active opportunities', () => {
    expect(
      businessDashboard([row('a'), row('b', { stage: 'won' }), row('c', { stage: 'lost' })], now)
        .active,
    ).toBe(1);
  });
  it('counts current UTC month and excludes future records', () => {
    expect(
      businessDashboard(
        [
          row('a'),
          row('b', { create_date: '2026-09-30T23:59:59Z' }),
          row('c', { create_date: '2026-10-16T00:00:00Z' }),
        ],
        now,
      ).newThisMonth,
    ).toBe(1);
  });
  it('includes unknown sources in the percentage denominator', () => {
    const data = businessDashboard([row('a'), row('b', { source: 'Referral' })], now);
    expect(data.sources.map((x) => x.percent)).toEqual([0.5, 0.5]);
    expect(data.sources.reduce((n, x) => n + x.count, 0)).toBe(2);
  });
  it('retains overdue follow-ups ahead of upcoming ones', () => {
    expect(
      businessDashboard(
        [row('a'), row('b', { follow_up_date: '2026-10-01' }), row('c', { stage: 'lost' })],
        now,
      ).followUps.map((x) => x.record_id),
    ).toEqual(['b', 'a']);
  });
  it('does not flag closed records for missing next actions', () => {
    expect(
      businessDashboard([row('a', { stage: 'won', next_action: '', owner_id: '' })], now).attention,
    ).toEqual([]);
  });
  it('bounds recent records and preserves the input order', () => {
    const rows = Array.from({ length: 9 }, (_, i) => row(String(i)));
    const before = [...rows];
    expect(businessDashboard(rows, now).recent).toHaveLength(5);
    expect(rows).toEqual(before);
  });
  it('keeps zero-source data empty rather than fabricating chart data', () => {
    const data = businessDashboard([], now);
    expect(data.sources).toEqual([]);
    expect(data.active).toBe(0);
  });
});

describe('Revenue coverage and close timestamps', () => {
  it('weights open estimates only and keeps currencies separate', () => {
    const data = businessDashboard(
      [
        row('a', {
          estimated_annual_revenue: 100,
          revenue_currency: 'USD',
          probability_percent: 25,
        }),
        row('b', {
          estimated_annual_revenue: 200,
          revenue_currency: 'EUR',
          probability_percent: 50,
        }),
        row('c', {
          stage: 'won',
          estimated_annual_revenue: 999,
          revenue_currency: 'USD',
          probability_percent: 100,
        }),
      ],
      now,
    );
    expect(data.revenue.map((x) => [x.currency, x.weighted])).toEqual([
      ['USD', 25],
      ['EUR', 100],
    ]);
  });
  it('does not invent probabilities and respects explicit zero', () => {
    const data = businessDashboard(
      [
        row('a', { estimated_annual_revenue: 100, revenue_currency: 'USD' }),
        row('b', {
          estimated_annual_revenue: 100,
          revenue_currency: 'USD',
          probability_percent: 0,
        }),
      ],
      now,
    );
    expect(data.missingWeights).toBe(1);
    expect(data.revenue[0].weighted).toBe(0);
  });
  it('does not infer close date from updated date', () => {
    const data = businessDashboard(
      [row('a', { stage: 'won' }), row('b', { stage: 'won', closed_at: '2026-10-01T00:00:00Z' })],
      now,
    );
    expect(data.wonThisQuarter).toBe(1);
    expect(data.unknownWonDates).toBe(1);
  });
  it('removes completed followups from upcoming but keeps next-step attention', () => {
    const data = businessDashboard([row('a', { follow_up_status: 'completed' })], now);
    expect(data.followUps).toEqual([]);
    expect(data.attention).toHaveLength(1);
  });
});

it('counts UTC records and wins without suffixes in the current reporting period', () => {
  const data = businessDashboard(
    [
      row('utc', {
        create_date: '2026-11-11T20:18:04',
        stage: 'won',
        closed_at: '2026-11-11T20:18:04',
      }),
    ],
    Date.parse('2026-11-11T22:00:00Z'),
  );
  expect(data.newThisMonth).toBe(1);
  expect(data.wonThisQuarter).toBe(1);
});

describe('Lead Action Board', () => {
  it('deduplicates by opportunity, keeps overlap and excludes terminal stages', () => {
    const rows = [
      row('z', { owner_id: '' }),
      row('b', { follow_up_date: '2026-10-13' }),
      row('a', { follow_up_date: '2026-10-13' }),
      row('c', { follow_up_date: '2026-10-15' }),
      row('d', { follow_up_status: 'cancelled' }),
      row('e', { stage: 'nurture' }),
      row('f', { stage: 'won' }),
      row('g', { stage: 'lost' }),
      row('z', { owner_id: '' }),
    ];
    const d = businessDashboard(rows, now);
    expect(d.active).toBe(6);
    expect(d.queues.all.map((x) => x.row.record_id)).toEqual(['a', 'b', 'c', 'd', 'z', 'e']);
    expect(d.queues.upcoming.length).toBe(2);
    expect(d.queues.unassigned[0].primary).toBe('Assign Owner');
    expect(d.queues.missing[0].primary).toBe('Schedule Follow-up');
    expect(d.queues.today[0].owner).toBe('Owner unavailable');
    expect(d.distribution.reduce((sum, x) => sum + x.count, 0)).toBe(6);
  });
  it('uses seven calendar days across DST and preserves missing timezone warnings', () => {
    const d = businessDashboard(
      [
        row('a', { time_zone: 'America/Los_Angeles', follow_up_date: '2026-11-07' }),
        row('b', { time_zone: 'America/Los_Angeles', follow_up_date: '2026-11-08' }),
        row('c', { time_zone: 'Invalid' }),
      ],
      Date.parse('2026-11-01T04:00:00Z'),
    );
    expect(d.queues.upcoming.map((x) => x.row.record_id)).toEqual(['a']);
    expect(d.queues.all[1].status).toBe('Time zone required');
  });
  it('keeps forecast-only exceptions out of daily actions and resolves names', () => {
    const d = businessDashboard(
      [
        row('a', { follow_up_date: '2026-10-23' }),
        row('b', {
          owner_display_name: 'Pat Jones',
          estimated_annual_revenue: 0,
          revenue_currency: 'USD',
          probability_percent: 80,
        }),
      ],
      now,
    );
    expect(d.queues.all).toHaveLength(1);
    expect(d.queues.all[0].search).toContain('pat jones');
    expect(d.missingWeights).toBe(1);
    expect(d.revenue[0].weighted).toBe(0);
  });
});

it('flags an invalid currency and suppresses zero forecasts for excluded opportunities', () => {
  const data = businessDashboard(
    [row('a', { estimated_annual_revenue: 50, probability_percent: 20, revenue_currency: 'US' })],
    now,
  );
  expect(data.missingWeights).toBe(1);
  expect(data.revenue).toHaveLength(0);
});
