import { displayZone, organizationDateTime } from '../../shared/ui/organization-date';
import { parseDate } from '../../shared/forms/value-conversion';

/** The organization profile exposes its configured zone through geo_info. */
export function organizationTimeZone(profile: Record<string, unknown>): string | null {
  const geography = profile['geo_info'] as Record<string, unknown> | undefined;
  const zone = String(geography?.['time_zone_name'] || '').trim();
  if (!zone) return null;
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: zone });
    return zone;
  } catch {
    return null;
  }
}

/** Backend event timestamps are UTC, including legacy values without a suffix. */
export function formatEventTime(value: unknown, zone?: string | null): string {
  const timeZone = displayZone(zone);
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return organizationDateTime(value, timeZone);
  const text = String(value || '').trim();
  if (!text || /^000[01]-/.test(text)) return '—';
  const utcText = /^\d{4}-\d{2}-\d{2}T/.test(text) && !/(Z|[+-]\d{2}:?\d{2})$/i.test(text)
    ? `${text}Z` : text;
  const date = parseDate(utcText);
  if (!date) return '\u2014';
  if (!Number.isFinite(date.getTime())) return '—';
  return new Intl.DateTimeFormat('en-US', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
  }).format(date);
}

/** Converts a stored UTC instant into the wall-clock value expected by a date picker. */
export function organizationDateTimeForPicker(value: unknown, timeZone: string): Date | null {
  const instant = parseDate(value);
  if (!instant) return null;
  const parts = organizationDateTimeParts(instant, timeZone);
  return new Date(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
}

/** Converts a date picker wall-clock value in the organization zone to its UTC instant. */
export function organizationDateTimeToUtc(value: Date, timeZone: string): Date {
  const wallClockMilliseconds = Date.UTC(
    value.getFullYear(), value.getMonth(), value.getDate(), value.getHours(), value.getMinutes(), value.getSeconds(), value.getMilliseconds(),
  );
  // Recalculate once because the zone offset can change at a daylight-saving boundary.
  let instant = wallClockMilliseconds - organizationOffset(wallClockMilliseconds, timeZone);
  instant = wallClockMilliseconds - organizationOffset(instant, timeZone);
  return new Date(instant);
}

interface OrganizationDateTimeParts {
  readonly year: number;
  readonly month: number;
  readonly day: number;
  readonly hour: number;
  readonly minute: number;
  readonly second: number;
}

function organizationOffset(instant: number, timeZone: string): number {
  const parts = organizationDateTimeParts(new Date(instant), timeZone);
  return Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second) - instant;
}

function organizationDateTimeParts(date: Date, timeZone: string): OrganizationDateTimeParts {
  const values = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const value = (type: Intl.DateTimeFormatPartTypes) => Number(values.find(part => part.type === type)?.value);
  return { year: value('year'), month: value('month'), day: value('day'), hour: value('hour'), minute: value('minute'), second: value('second') };
}
