import { organizationDate, organizationDateTime, organizationDay } from './organization-date';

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
describe('Nonprofit date display', () => {
  it('reads offsetless UTC and preserves explicit offsets and UTC zones', () => {
    expect(organizationDateTime('2026-12-16T16:00:00', 'America/Chicago')).toBe('Dec 16, 2026, 10:00 AM');
    expect(organizationDateTime('2026-12-16T09:00:00-07:00', 'America/Chicago')).toBe('Dec 16, 2026, 10:00 AM');
    expect(organizationDateTime('2026-12-16T16:00:00Z', 'UTC')).toBe('Dec 16, 2026, 4:00 PM');
  });
  it('uses Pacific standard and daylight time across local midnight', () => {
    expect(organizationDateTime('2026-12-16T03:00:00Z', '')).toBe('Dec 15, 2026, 7:00 PM');
    expect(organizationDateTime('2026-07-16T03:00:00Z', 'invalid')).toBe('Jul 15, 2026, 8:00 PM');
    expect(organizationDay('2026-12-16T03:00:00Z', '')).toBe('2026-12-15');
  });
  it('leaves calendar days alone and suppresses invalid values', () => {
    expect(organizationDateTime('2026-12-16')).toBe('Dec 16, 2026');
    expect(organizationDateTime(null)).toBe('—');
    expect(organizationDateTime('0001-01-01T00:00:00Z')).toBe('—');
  });
});
