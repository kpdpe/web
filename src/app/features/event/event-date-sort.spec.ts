import { describe, expect, it } from 'vitest';
import { eventDateSortValue } from './event-date-sort';

describe('Event Date Time ordering', () => {
  it('orders across years and times with unknown dates last', () => {
    const rows = ['07/25/2025 11:00 AM', '11/14/2026 10:00 AM', '06/11/2027 05:00 PM', '11/14/2026 11:00 AM', '12/31/0 04:07 PM', ''];
    expect(rows.map(event_datetime_str => ({event_datetime_str})).sort((a,b) => eventDateSortValue(b) - eventDateSortValue(a)).map(r => r.event_datetime_str)).toEqual([rows[2], rows[3], rows[1], rows[0], rows[4], rows[5]]);
  });
  it('prefers the API timestamp and falls back for invalid timestamps', () => {
    expect(eventDateSortValue({event_datetime:'2027-06-11T17:00:00Z',event_datetime_str:'01/01/2025'})).toBe(Date.parse('2027-06-11T17:00:00Z'));
    expect(eventDateSortValue({event_datetime:'invalid',event_datetime_str:'11/14/2026 10:00 AM'})).toBe(Date.parse('11/14/2026 10:00 AM'));
  });
});
