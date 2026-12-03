import { parseClassCalendarDate } from './class-schedule';

export interface ClassDateTimeFields {
  readonly start_date?: string;
  readonly end_date?: string;
  readonly class_end_date?: string;
  readonly class_start_time?: string;
  readonly class_end_time?: string;
}

/**
 * Class dates and times are persisted as separate calendar and wall-clock values.
 * Join them for the management grid without converting them through the browser's
 * time zone, which could otherwise change the date or time that staff configured.
 */
export function classDateTimeText(dateValue: unknown, timeValue: unknown): string {
  const date = parseClassCalendarDate(dateValue);
  const time = parseClassTime(timeValue);
  if (!date || !time) return '—';

  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const year = date.getFullYear();
  const hour = time.hour % 12 || 12;
  const suffix = time.hour >= 12 ? 'PM' : 'AM';

  return `${month}/${day}/${year} ${hour}:${String(time.minute).padStart(2, '0')} ${suffix}`;
}

export function classStartDateTimeText(row: ClassDateTimeFields): string {
  return classDateTimeText(row.start_date, row.class_start_time);
}

export function classEndDateTimeText(row: ClassDateTimeFields): string {
  return classDateTimeText(row.end_date ?? row.class_end_date, row.class_end_time);
}

function parseClassTime(value: unknown): { hour: number; minute: number } | null {
  const match = String(value ?? '').match(/(?:T|^)(\d{2}):(\d{2})(?::\d{2})?/);
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  return hour >= 0 && hour < 24 && minute >= 0 && minute < 60 ? { hour, minute } : null;
}
