import { contactBirthDate, contactBirthDatePayload } from './contact-birth-date';

describe('contact birthday calendar values', () => {
  it.each([null, '', '0001-01-01T00:00:00', '0000-12-31T18:06:32.000Z', 'not-a-date', '2025-02-29'])(
    'keeps an unset or invalid birthday empty: %s', value => {
      expect(contactBirthDate(value)).toBeNull();
      expect(contactBirthDatePayload(value)).toBeNull();
    },
  );
  it('preserves a valid calendar day rather than sending a timezone-shifted instant', () => {
    const date = contactBirthDate('1988-02-29T00:00:00Z');
    expect(date?.getFullYear()).toBe(1988);
    expect(date?.getMonth()).toBe(1);
    expect(date?.getDate()).toBe(29);
    expect(contactBirthDatePayload(date)).toBe('1988-02-29');
  });
  it('rejects a sentinel or invalid Date supplied by the date picker', () => {
    expect(contactBirthDatePayload(new Date('0001-01-01T00:00:00Z'))).toBeNull();
    expect(contactBirthDatePayload(new Date(NaN))).toBeNull();
  });
});
