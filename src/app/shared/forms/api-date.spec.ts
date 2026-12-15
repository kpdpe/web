import { apiDate, apiTimestamp } from './api-date';

describe('backend timestamps and calendar-only dates', () => {
  it.each(['2026-11-11T20:18:04', '2026-11-11 20:18:04', '2026-11-11T20:18:04Z', '2026-11-11T12:18:04-08:00', '2026-11-12T05:18:04+09:00'])('reads %s as the same instant', value => {
    expect(apiDate(value).toISOString()).toBe('2026-11-11T20:18:04.000Z');
  });
  it('preserves date-only calendar labels without a timezone shift', () => {
    const date = apiDate('2026-01-01');
    expect([date.getFullYear(), date.getMonth(), date.getDate()]).toEqual([2026, 0, 1]);
    expect(date.getHours()).toBe(0);
  });
  it('accepts Date inputs and preserves milliseconds', () => {
    const date = new Date('2026-11-01T09:30:00.123Z');
    expect(apiTimestamp(date)).toBe(date.getTime());
    expect(apiDate('2026-11-01T09:30:00.123').toISOString()).toBe(date.toISOString());
  });
  it.each([null, undefined, '', 'bad', '2026-02-30T12:00:00', '2026-13-01', '2026-11-11T25:00:00'])('rejects invalid date %s', value => {
    expect(Number.isNaN(apiTimestamp(value))).toBe(true);
  });

  it.each(['0001-01-01T00:00:00Z', '1-1-0001', '01/01/0001'])('does not display the minimum placeholder %s as a real date', value => {
    expect(Number.isNaN(apiDate(value).getTime())).toBe(true);
  });
});
