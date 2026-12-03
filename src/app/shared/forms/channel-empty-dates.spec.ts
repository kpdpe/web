import { categoryPromoRequest } from '../promo-codes/category-promo-request';
import { FormBuilder } from '@angular/forms';
import { dateValue, parseDate } from './value-conversion';
import { classCalendarDate, parseClassCalendarDate, buildClassSchedule } from '../../features/class/class-schedule';
import { storeDateFromUtc, storeDateToUtc } from '../../features/store/store-date';
import { createPromoCodeForm, promoCodeRequest } from '../promo-codes/promo-code-form';

describe('Unset dates across channels', () => {
  it.each(['0001-01-01T00:00:00Z', '0001-01-01', '1-1-0001', '01/01/0001', null, ''])('does not display minimum date %s', value => {
    expect(dateValue(value)).toBeNull();
    expect(parseDate(value)).toBeNull();
    expect(parseClassCalendarDate(value)).toBeNull();
    expect(storeDateFromUtc(value, 'America/Los_Angeles')).toBeNull();
  });
  it('does not serialize a minimum date from class or store date controls', () => {
    const minimum = new Date('0001-01-01T00:00:00Z');
    expect(classCalendarDate(minimum)).toBeNull();
    expect(storeDateToUtc(minimum, 'America/Los_Angeles')).toBeNull();
    expect(buildClassSchedule('weekly', 1, new Date(2030, 0, 1), 'repeat_1', ['Tuesday'], minimum).recurring_end_datetime).toBeNull();
  });
  it.each(['event','class','raffle'] as const)('preserves null promo end dates for %s', channel => {
    const form = createPromoCodeForm(new FormBuilder());
    form.controls.end_date.setValue(new Date('0001-01-01T00:00:00Z'));
    expect(promoCodeRequest(form.getRawValue(), channel)).toMatchObject({ end_date: null });
  });
  it('preserves valid calendar dates and organization time-zone conversion', () => {
    expect(classCalendarDate(new Date(2030,0,2))).toBe('2030-01-02T00:00:00.000Z');
    expect(parseClassCalendarDate('2030-01-02T00:00:00Z')?.getDate()).toBe(2);
    expect(storeDateToUtc(new Date(2030,0,2),'America/Los_Angeles')).toBe('2030-01-02T08:00:00.000Z');
  });
  it.each(['event','raffle'] as const)('normalizes category promo end dates for %s', channel => {
    const form = createPromoCodeForm(new FormBuilder());
    form.controls.end_date.setValue(new Date('0001-01-01T00:00:00Z'));
    expect(categoryPromoRequest(form.getRawValue(),'account','org','',channel,[]).promo_code.end_date).toBeNull();
  });
});
