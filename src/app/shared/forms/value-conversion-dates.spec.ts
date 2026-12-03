import { dateValue, parseDate } from './value-conversion';

describe('Unset API dates', () => {
  it.each([null, undefined, '', '0001-01-01', '0001-01-01T00:00:00', '0001-01-01T00:00:00.0000000Z', '0000-01-01T00:00:00Z', new Date('0001-01-01T00:00:00Z'), 'invalid'])('returns null for %s', value => {
    expect(dateValue(value)).toBeNull();
    expect(parseDate(value)).toBeNull();
  });
  it('preserves valid dates and the existing Date identity policies', () => {
    const date = new Date('2030-05-15T12:00:00Z');
    expect(parseDate(date)).toBe(date);
    expect(dateValue(date)).toEqual(date);
    expect(dateValue(date)).not.toBe(date);
    expect(dateValue(date.toISOString())).toEqual(date);
  });
});
