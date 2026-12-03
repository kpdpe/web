import { parseDate } from './value-conversion';
/** Read backend UTC instants without interpreting a missing offset as browser time.
 * Date-only values are calendar labels, not UTC instants, and stay on their stated day.
 * Keep form/schedule wall-clock input on the separate calendarDate conversion path.
 */
export function apiDate(value: unknown): Date {
  if (!parseDate(value)) return new Date(NaN);
  if (value instanceof Date) return new Date(value.getTime());
  if (typeof value !== 'string' || !value.trim()) return new Date(NaN);
  const text = value.trim();
  const day = /^(\d{4})-(\d{2})-(\d{2})/.exec(text);
  if (day) {
    const [year, month, date] = day.slice(1).map(Number);
    const check = new Date(Date.UTC(year, month - 1, date));
    if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== date) return new Date(NaN);
    if (text.length === 10) return new Date(year, month - 1, date);
  }
  const withoutZone = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/;
  return new Date(withoutZone.test(text) ? `${text.replace(' ', 'T')}Z` : text);
}

export function apiTimestamp(value: unknown): number {
  return apiDate(value).getTime();
}
