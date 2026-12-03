import { createPoster, DEFAULT_POSTER_SETTINGS, describePosterSchedule, posterAsset, PosterChannel, POSTER_CTA } from './poster-model';
const profile = { display_name: 'Organization One', logo_image_url: 'https://assets.example/one.png', geo_info: { time_zone_name: 'America/Los_Angeles' } };
const channelData = { organization_id: 'one', name: 'Community <script>alert(1)</script>', description: 'Help our neighbors.', tiny_url_short_code: 'saved-link', start_date: '2026-10-25T17:00:00Z', schedule: { recurrence_rule: 'FREQ=WEEKLY;INTERVAL=2;BYDAY=SU;COUNT=6' }, max_capacity: 30, price: 20 };
describe('Universal poster adapters', () => {
  for (const channel of ['campaign', 'event', 'store', 'raffle', 'auction', 'workshop'] as PosterChannel[]) {
    it(`${channel} preserves the persisted destination, branding and source record`, () => {
      const source = structuredClone(channelData);
      const poster = createPoster(channel, 'saved-id', 'one', source, profile);
      expect(poster.url).toBe('https://tinyurl.gogiveanywhere.com/saved-link');
      expect(poster.cta).toBe(POSTER_CTA[channel]);
      expect(poster.organization).toBe('Organization One');
      expect(poster.logo).toBe(profile.logo_image_url);
      poster.title = 'Poster-only change'; poster.details.push('Poster-only detail');
      expect(source).toEqual(channelData);
    });
    it(`${channel} cannot select another tenant`, () => {
      expect(() => createPoster(channel, 'id', 'two', channelData, profile)).toThrow(/another organization/);
    });
  }
  it('uses printer-friendly defaults', () => {
    expect(DEFAULT_POSTER_SETTINGS).toMatchObject({ style: 'photo', format: 'letter', inkSaver: true, showQr: true });
  });
  it('selects the published image before recommendation artwork', () => {
    const poster = createPoster('campaign', 'id', 'one', { ...channelData, image_url: 'https://assets.example/published.png', recommended_values: { image_url: 'https://assets.example/ai.png' } }, profile);
    expect(poster.image).toBe('https://assets.example/published.png');
  });
  for (const status of ['pending', 'processing', 'failed', 'not_requested']) {
    it(`keeps poster creation available with ${status} artwork`, () => {
      const poster = createPoster('workshop', 'id', 'one', { ...channelData, image_status: status }, profile);
      expect(poster.published).toBe(true); expect(poster.image).toBe(poster.defaultImage);
    });
  }
  it('uses recommendation artwork only when no published image exists', () => {
    expect(createPoster('event', 'id', 'one', { ...channelData, recommended_values: { image_url: 'https://assets.example/ai.png' } }, profile).image).toBe('https://assets.example/ai.png');
  });
  it('shows no fabricated URL on drafts or records without a saved link', () => {
    expect(createPoster('event', 'id', 'one', { name: 'Draft', url: 'javascript:alert(1)' }, profile).url).toBe('');
    expect(createPoster('event', 'id', 'one', channelData, profile, true).published).toBe(false);
    expect(createPoster('event', 'id', 'one', { ...channelData, open: false }, profile).published).toBe(false);
  });
  it('handles PST/PDT at the actual session date and ignores browser time zone', () => {
    for (const [date, expected] of [['2026-10-25T17:00:00Z', '10/25/2026 / 10:00 AM (PDT)'], ['2026-11-15T17:00:00Z', '11/15/2026 / 9:00 AM (PST)']]) {
      const poster = createPoster('workshop', 'id', 'one', { ...channelData, start_date: date }, profile);
      expect(poster.details).toContain('First Session: ' + expected);
      expect(poster.details).toContain('Schedule: Every 2 weeks on Sunday · 6 sessions');
      expect(poster.details).toContain('Capacity: 30'); expect(poster.details).toContain('Per session: $20.00');
    }
  });
  it('does not guess an organization time zone', () => {
    expect(createPoster('workshop', 'id', 'one', channelData, {}).details).toContain('First Session: Organization time zone unavailable');
  });
  it('retains monthly ordinal recurrence descriptions', () => {
    expect(describePosterSchedule({ recurrence_rule: 'FREQ=MONTHLY;BYDAY=-1FR;COUNT=4' })).toBe('Every month on last Friday · 4 sessions');
  });
  it('rejects unsafe image URLs and never exposes S3 object identifiers', () => {
    for (const url of ['javascript:alert(1)', 'http://insecure.example/image', 's3://private/image', 'https://user:password@example.org/image', 'data:image/svg+xml,<svg/>']) expect(posterAsset(url)).toBe('');
  });
  it('keeps branding isolated across two organizations', () => {
    const second = createPoster('campaign', 'id', 'two', { ...channelData, organization_id: 'two' }, { display_name: 'Organization Two', logo_image_url: 'https://assets.example/two.png' });
    expect(second.organization).toBe('Organization Two'); expect(second.logo).toContain('/two.png');
  });
});
