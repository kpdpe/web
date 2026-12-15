import { apiTimestamp } from '../forms/api-date';

export function organizationDate(value: string | undefined, zone: string): string {
  const calendarOnly = typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
  const timestamp = apiTimestamp(calendarOnly ? value + 'T00:00:00Z' : value);
  if (!Number.isFinite(timestamp)) return '—';
  if (!zone) return 'Time zone required';
  try {
    return new Intl.DateTimeFormat('en-US', { timeZone: calendarOnly ? 'UTC' : zone, dateStyle: 'medium' }).format(
      timestamp,
    );
  } catch {
    return 'Invalid organization time zone';
  }
}

export function organizationDay(value: string | undefined, zone: string): string {
  const timestamp = apiTimestamp(value);
  if (!Number.isFinite(timestamp) || !zone) return '';
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: zone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(timestamp);
    const part = (name: string) => parts.find((item) => item.type === name)?.value ?? '';
    return `${part('year')}-${part('month')}-${part('day')}`;
  } catch {
    return '';
  }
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
