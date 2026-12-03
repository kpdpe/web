import {
  stringValue,
  trimmedStringValue,
  numberValue,
  dateValue,
  parseDate,
  recordArray,
  recordValue,
} from './value-conversion';

describe('shared post-login value conversions', () => {
  it('keeps ordinary text intact and trims only when explicitly requested', () => {
    expect(stringValue('  name  ')).toBe('  name  ');
    expect(trimmedStringValue('  name  ')).toBe('name');
    expect(stringValue(null)).toBe('');
    expect(stringValue(0)).toBe('0');
  });
  it('keeps finite amounts and rejects invalid or infinite amounts', () => {
    expect(numberValue('12.50')).toBe(12.5);
    expect(numberValue(-4)).toBe(-4);
    expect(numberValue(Infinity)).toBe(0);
    expect(numberValue('invalid')).toBe(0);
  });
  it('preserves the existing Date identity policy and invalid-date behavior', () => {
    const date = new Date('2026-01-02T03:04:05.678Z');
    expect(parseDate(date)).toBe(date);
    expect(dateValue(date)).not.toBe(date);
    expect(dateValue('invalid')).toBeNull();
    expect(parseDate(null)).toBeNull();
  });
  it('accepts records and filters malformed rows without cloning the records', () => {
    const record = { id: '1' };
    expect(recordValue(record)).toBe(record);
    expect(recordValue([])).toBeNull();
    expect(recordArray([null, [], 4, record])).toEqual([record]);
    expect(recordArray(null)).toEqual([]);
  });
});
