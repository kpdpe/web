import { parseDate } from '../../shared/forms/value-conversion';
/** DatePicker values represent calendar days in the organization's zone. */
export function storeDateToUtc(date: Date | null, zone: string): string | null {
  if (!date || !parseDate(date)) return null;
  const target = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  let instant = target;
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: zone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  });
  for (let attempt = 0; attempt < 4; attempt++) {
    const parts = Object.fromEntries(
      formatter.formatToParts(new Date(instant)).map((part) => [part.type, part.value]),
    );
    const local = Date.UTC(
      +parts['year'],
      +parts['month'] - 1,
      +parts['day'],
      +parts['hour'],
      +parts['minute'],
      +parts['second'],
    );
    if (local === target) return new Date(instant).toISOString();
    instant += target - local;
  }
  throw new Error('This date has no midnight in the organization time zone. Choose another date.');
}
export function storeDateFromUtc(value: string | null | undefined, zone: string): Date | null {
  const date = parseDate(value);
  if (!date) return null;
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: zone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
      .formatToParts(date)
      .map((part) => [part.type, part.value]),
  );
  return new Date(+parts['year'], +parts['month'] - 1, +parts['day']);
}
