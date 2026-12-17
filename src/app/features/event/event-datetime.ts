import { organizationDateTimeToUtc } from './event-time-zone';

export function eventDateTime(date: Date | null, time: Date | null, timeZone?: string): string | null {
  if (!date || !time || !Number.isFinite(date.getTime()) || !Number.isFinite(time.getTime())) return null;
  const combined = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    time.getHours(),
    time.getMinutes(),
    0,
    0,
  );
  const zone = timeZone?.trim();
  return (zone ? organizationDateTimeToUtc(combined, zone) : combined).toISOString();
}
