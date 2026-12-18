import { apiTimestamp } from '../forms/api-date';

export const PACIFIC_ZONE = 'America/Los_Angeles';
const zones = new Map<string, string>();
export function displayZone(value?: string | null): string {
  const id = String(value ?? '').trim();
  if (!id) return PACIFIC_ZONE;
  if (!zones.has(id)) {
    try { zones.set(id, new Intl.DateTimeFormat('en-US', { timeZone: id }).resolvedOptions().timeZone); }
    catch { zones.set(id, PACIFIC_ZONE); }
  }
  return zones.get(id)!;
}

const formats = new Map<string, Intl.DateTimeFormat>();
export function organizationDateTime(value: unknown, zone?: string | null, dateOnly = false): string {
  const calendar = typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
  const timestamp = typeof value === 'number' ? value : apiTimestamp(calendar ? value + 'T00:00:00Z' : value);
  if (!Number.isFinite(timestamp)) return '—';
  const timeZone = calendar ? 'UTC' : displayZone(zone);
  const showTime = !calendar && !dateOnly;
  const key = timeZone + String(showTime);
  if (!formats.has(key)) formats.set(key, new Intl.DateTimeFormat('en-US', {
    timeZone, dateStyle: 'medium', timeStyle: showTime ? 'short' : undefined,
  }));
  return formats.get(key)!.format(timestamp);
}

export function organizationDate(value: string | undefined, zone: string): string {
  return organizationDateTime(value, zone, true);
}

export function organizationDay(value: string | undefined, zone: string): string {
  const timestamp = apiTimestamp(value);
  if (!Number.isFinite(timestamp)) return '';
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: displayZone(zone), year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(timestamp);
  const part = (name: string) => parts.find(item => item.type === name)?.value ?? '';
  return [part('year'), part('month'), part('day')].join('-');
}

export function matchesCreatedRange(
  value: string | undefined,
  zone: string | undefined,
  range: Date[] | null,
): boolean {
  const [start, end] = range ?? [];
  if (!start || !end) return true;
  const day = (date: Date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const created = organizationDay(value, zone ?? '');
  return !!created && created >= day(start) && created <= day(end);
}
