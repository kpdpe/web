import type { EventRecord } from './event.service';

/** Sort by the event instant, never the month-first display string. */
export function eventDateSortValue(event: EventRecord): number {
  for (const value of [event.event_datetime, event.event_datetime_str]) {
    if (!value?.trim()) continue;
    // Legacy year-zero placeholders must not be interpreted as year 2000.
    if (/^\d{1,2}\/\d{1,2}\/0(?:\s|$)/.test(value)) continue;
    const timestamp = Date.parse(value);
    if (Number.isFinite(timestamp)) return timestamp;
  }
  return -8640000000000000;
}
