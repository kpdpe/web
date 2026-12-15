import { parseDate } from '../../shared/forms/value-conversion';
export interface ClassSchedule {
  readonly frequency?: string;
  readonly interval?: number;
  readonly by_day?: readonly (string | number)[];
  readonly by_month_day?: readonly number[];
  readonly by_position?: number | null;
  readonly recurring_end_datetime?: string | null;
}
export const CLASS_WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];
export function classDayName(day: string | number): string {
  return typeof day === 'number'
    ? (CLASS_WEEKDAYS[day] ?? '')
    : (CLASS_WEEKDAYS.find((name) => name.toLowerCase().startsWith(day.toLowerCase())) ?? '');
}
export function monthlyRepeatOption(schedule: ClassSchedule): string {
  if (schedule.by_month_day?.length)
    return schedule.by_month_day[0] === -1 ? 'repeat_4' : 'repeat_1';
  if (schedule.by_day?.length && schedule.by_position != null)
    return schedule.by_position === -1 ? 'repeat_3' : 'repeat_2';
  return 'repeat_1';
}
/** Calendar dates in this API use midnight UTC as a date-only container. */
export function classCalendarDate(value: Date | null): string | null {
  return value && parseDate(value)
    ? new Date(Date.UTC(value.getFullYear(), value.getMonth(), value.getDate())).toISOString()
    : null;
}
export function buildClassSchedule(
  frequency: string,
  interval: number,
  start: Date | null,
  repeat: string,
  days: readonly string[],
  end: Date | null,
): ClassSchedule {
  const schedule = {
    frequency,
    interval,
    by_day: [] as string[],
    by_month_day: [] as number[],
    by_position: null as number | null,
    recurring_end_datetime: frequency === 'onetime' ? null : classCalendarDate(end),
  };
  if (frequency === 'weekly' || frequency === 'daily')
    schedule.by_day = days.map(classDayName).filter(Boolean);
  if (frequency === 'monthly' && start) {
    if (repeat === 'repeat_4') schedule.by_month_day = [-1];
    else if (repeat === 'repeat_2' || repeat === 'repeat_3') {
      schedule.by_day = [CLASS_WEEKDAYS[start.getDay()]];
      schedule.by_position = repeat === 'repeat_3' ? -1 : Math.ceil(start.getDate() / 7);
    } else schedule.by_month_day = [start.getDate()];
  }
  return schedule;
}

/** Decode date-only API containers without shifting their calendar day to the device zone. */
export function parseClassCalendarDate(value: unknown): Date | null {
  if (!parseDate(value)) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value ?? ''));
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const date = new Date(year, month, day);
  return date.getFullYear() === year && date.getMonth() === month && date.getDate() === day
    ? date
    : null;
}
