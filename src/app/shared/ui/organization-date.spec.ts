import { organizationDate, organizationDay } from './organization-date';

describe('organization report dates', () => {
  it('uses the configured zone after reading an unzoned UTC instant', () => {
    expect(organizationDay('2026-11-01T06:30:00', 'America/Los_Angeles')).toBe('2026-10-31');
    expect(organizationDate('2026-11-01T06:30:00', 'America/Los_Angeles')).toBe('Oct 31, 2026');
  });
  it('preserves calendar dates and rejects invalid API dates', () => {
    expect(organizationDay('2026-01-01', 'America/Los_Angeles')).toBe('2026-01-01');
    expect(organizationDate('2026-01-01', 'America/Los_Angeles')).toBe('Jan 1, 2026');
    expect(organizationDay('2026-02-30', 'America/Los_Angeles')).toBe('');
  });
});