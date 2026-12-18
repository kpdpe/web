import { formatEventTime, organizationTimeZone } from './event-time-zone';

describe('Event organization time-zone presentation', () => {
  it('reads the organization profile contract and rejects unavailable zones', () => {
    expect(organizationTimeZone({ geo_info: { time_zone_name: 'America/Los_Angeles' } })).toBe('America/Los_Angeles');
    expect(organizationTimeZone({})).toBeNull();
    expect(organizationTimeZone({ geo_info: { time_zone_name: 'unknown' } })).toBeNull();
  });
  it('converts UTC independently of browser locale and respects daylight saving', () => {
    expect(formatEventTime('2026-01-15T18:30:00Z', 'America/Los_Angeles')).toContain('10:30 AM PST');
    expect(formatEventTime('2026-07-15T18:30:00', 'America/Los_Angeles')).toContain('11:30 AM PDT');
  });
  it('uses Pacific time for missing or invalid organization zones', () => {
    for (const zone of ['', 'invalid-zone', undefined]) {
      expect(formatEventTime('2026-07-15T18:30:00Z', zone)).toContain('11:30 AM PDT');
    }
  });
  it('does not display invalid or unset dates as real events', () => {
    expect(formatEventTime('0001-01-01T00:00:00', 'UTC')).toBe('—');
    expect(formatEventTime('bad', 'UTC')).toBe('—');
  });
});
