import { indicators, externalPost, storedPublication } from './channel-performance';
import { it, describe, expect } from 'vitest';
import { samples, smsBatch, socialBatch } from './communication.model';
import { deduplicateMail, platformSlice, publication, stats, trend } from './channel-performance';
import { sampleEmail } from './email-performance';
import { smsInsightsQuery } from '../crm/sms-insights.model';
describe('Shared reporting', () => {
  const all = samples(Date.parse('2026-12-10T10:00:00Z'));
  it('keeps tracked zero clicks distinct from missing click data', () => {
    const row = smsBatch(
      { id: 'test', messages: 9, delivered: 9, eligible_delivered: 9, clicked_delivered: 0 },
      '',
      '',
      '',
    );
    const current = stats([row], false);
    const missing = stats([{ ...row, sms: undefined }], false);
    expect(
      indicators(current, missing, false)
        .slice(3)
        .map((c) => c.value),
    ).toEqual(['0', '0.0%', '9']);
    expect(indicators(missing, current, false)[4]).toMatchObject({
      value: 'Unavailable',
      delta: null,
    });
    expect(indicators(missing, current, true)[3].value).toBe('Unavailable');
  });
  it('counts eligible messages separately from tracked visits', () => {
    const sms = smsBatch(
      {
        id: 'one',
        messages: 10,
        delivered: 8,
        issues: 1,
        blocked: 1,
        clicks: 9,
        unique_clicks: 3,
        eligible_delivered: 4,
        clicked_delivered: 2,
        converted_delivered: 1,
      },
      'a',
      'b',
      'c',
    );
    const s = stats([sms], false);
    expect([s.success, s.unique, s.clickRate, s.conversion, s.other, s.failed]).toEqual([
      80, 3, 50, 25, 1, 1,
    ]);
    expect(stats([{ ...sms, sms: undefined }], false).clickRate).toBeNull();
  });
  it('counts each platform once and suppresses shared revenue on filtered posts', () => {
    const b = socialBatch({
      SocialPostID: 'one',
      Platforms: ['facebook', 'instagram'],
      Status: 'partially_published',
    });
    const result = publication(
      b,
      [
        { platform: 'Facebook', status: 'Published' },
        { platform: 'facebook', status: 'published' },
        { platform: 'instagram', status: 'failed' },
      ],
      {
        clicks: 14,
        clicks_by_platform: { facebook: 14 },
        donations: 1,
        amount_raised_by_currency: { USD: 9 },
      },
    );
    expect(result.status).toBe('Partial');
    expect(stats([result], true).success).toBe(50);
    const facebook = platformSlice([result], 'Facebook');
    expect(facebook[0].amounts).toBeNull();
    expect(facebook[0].clicks).toBe(14);
    expect(stats(facebook, true).impressions).toBeNull();
    expect(stats([publication(b, [])], true).success).toBeNull();
  });
  it('keeps gaps in local-day cohorts', () => {
    const series = trend([all[1]], '2026-12-08', 3, 'UTC', false);
    expect(series[0].sent).toBe(all[1].messages);
    expect(series[2].success).toBeNull();
  });
  it('counts the same explicit email transaction in a single execution', () => {
    const b = sampleEmail(all[0], 0);
    const rows = deduplicateMail([b, { ...b, id: 'two' }]);
    expect(rows[1].donations).toBe(0);
    expect(stats(rows, false).gifts).toBe(b.donations);
  });
  it('retains the default SMS limit and allows annual execution reporting', () => {
    const dates = { from_utc: '2024-01-01T00:00:00Z', to_utc: '2025-01-01T00:00:00Z' };
    expect(() => smsInsightsQuery(dates)).toThrow();
    expect(smsInsightsQuery({ ...dates, view: 'batches' })).toContain('view=batches');
  });
});

it('shows mixed saved outcomes without guessing which destination failed', () => {
  const b = socialBatch({
    SocialPostID: 'one',
    Platforms: ['facebook', 'instagram'],
    Status: 'partially_published',
  });
  const r = storedPublication(b, { summary: { total_deliveries: 2, published: 1, failed: 1 } });
  expect(r.delivered).toBe(1);
  expect(r.status).toBe('Partial');
  expect(platformSlice([r], 'Facebook')[0].delivered).toBeNull();
  expect(externalPost('https://www.instagram.com/p/test')).toContain('/p/test');
  expect(externalPost('https://facebook.com.example.org')).toBe('');
  expect(externalPost('javascript:alert(1)')).toBe('');
});
