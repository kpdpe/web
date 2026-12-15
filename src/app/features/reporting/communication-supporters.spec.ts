import { describe, it, expect } from 'vitest';
import {
  activity,
  sampleAudience,
  segment,
  totals,
  participation,
  supporterKey,
} from './supporter-engagement';
import { samples } from './communication.model';
describe('Supporter engagement', () => {
  it('counts each supporter once across channels and repeated activity', () => {
    const sample = sampleAudience('2026-11-13', 30, '', '');
    sample.contacts[0].events.push(sample.contacts[0].events[0]);
    const rows = segment(sample);
    expect(totals(rows, true, true)).toEqual([1842, 486, 124, 215]);
    expect(rows.filter((r) => !r.active)).toHaveLength(1158);
    expect(participation(rows, '2026-11-13', 30, 'Weekly').at(-1)).toMatchObject({
      unique: 1842,
      multi: 486,
    });
  });
  it('filters events before counting and never infers subscriptions for live data', () => {
    const rows = segment(sampleAudience('2026-11-13', 30, 'SMS', ''));
    expect(totals(rows, true, false)).toEqual([680, 0, null, null]);
    expect(totals(rows, false, false)).toEqual([null, null, null, null]);
  });
  it('uses the local calendar and excludes unmatched dates', () => {
    const row = { opened: '2026-11-14T01:00:00Z', clicked: '2026-11-15T18:00:00Z' };
    const events = activity(
      samples(Date.now())[0],
      row,
      'America/Los_Angeles',
      '2026-11-13',
      '2026-11-13',
    );
    expect(events.map((e) => e.action)).toEqual(['Opened email']);
  });
  it('separates contact links across tenants', async () => {
    expect(await supporterKey('one', 'abc')).not.toBe(await supporterKey('two', 'abc'));
  });
});
