
/** Validate organization wall time without interpreting it in the browser zone.
 * The backend remains authoritative and independently performs this conversion.
 */
export function organizationScheduleError(date: Date | null, time: string, zone: string, now = Date.now()): string {
  if (!(date instanceof Date) || !Number.isFinite(date.getTime())) return 'Choose a valid send date.';
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return 'Choose a valid send time.';
  if (!zone) return 'Configure your organization time zone before scheduling.';
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    const partsAt = (instant: number): number => {
      const parts = Object.fromEntries(formatter.formatToParts(new Date(instant)).map(part => [part.type, part.value]));
      return Date.UTC(+parts['year'], +parts['month'] - 1, +parts['day'], +parts['hour'], +parts['minute']);
    };
    const [hour, minute] = time.split(':').map(Number);
    const wall = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), hour, minute);
    // Sample both sides of a transition to consider each possible offset.
    const offsets = new Set([-36, -12, 0, 12, 36].map(hours => {
      const instant = wall + hours * 3600000;
      return partsAt(instant) - instant;
    }));
    const matches = [...offsets].map(offset => wall - offset).filter(instant => partsAt(instant) === wall);
    if (matches.length !== 1) return 'That time overlaps a daylight-saving change. Choose a different time.';
    if (matches[0] <= now) return 'Choose a future date and time in your organization’s time zone.';
    return '';
  } catch { return 'Configure a valid organization time zone before scheduling.'; }
}
