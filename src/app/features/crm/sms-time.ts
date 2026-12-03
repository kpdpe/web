import {
  formatEventTime,
  organizationTimeZone,
} from "../event/event-time-zone";

export { organizationTimeZone };

/** DateTimePicker fields are wall-clock values in the organization's zone. */
export function smsWallClockUtc(
  value: Date | null,
  zone: string | null,
): string {
  if (!zone)
    throw new Error("Set the organization time zone before scheduling SMS.");
  if (!value || !Number.isFinite(value.getTime()))
    throw new Error("Select a valid delivery date and time.");
  const wallTime = Date.UTC(
    value.getFullYear(),
    value.getMonth(),
    value.getDate(),
    value.getHours(),
    value.getMinutes(),
  );
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: zone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  const localTime = (instant: number): number => {
    const parts = Object.fromEntries(
      formatter
        .formatToParts(new Date(instant))
        .map((part) => [part.type, part.value]),
    );
    return Date.UTC(
      +parts["year"],
      +parts["month"] - 1,
      +parts["day"],
      +parts["hour"],
      +parts["minute"],
      +parts["second"],
    );
  };
  // Sample offsets on both sides of daylight-saving transitions. Reject nonexistent
  // and repeated wall-clock times rather than silently scheduling another instant.
  const candidates = new Set<number>();
  for (const hours of [-48, -24, 0, 24, 48]) {
    const sample = wallTime + hours * 3_600_000;
    const candidate = wallTime - (localTime(sample) - sample);
    if (localTime(candidate) === wallTime) candidates.add(candidate);
  }
  if (candidates.size !== 1)
    throw new Error(
      "This time is skipped or repeated by a clock change. Choose another delivery time.",
    );
  const instant = [...candidates][0];

  return new Date(instant).toISOString();
}

export function smsDisplayTime(value: unknown, zone: string | null): string {
  if (!value) return "—";
  if (!zone) return "Organization time zone is missing; configure it before scheduling";
  return formatEventTime(
    value instanceof Date ? value.toISOString() : value,
    zone,
  );
}

export function smsPickerTime(
  value: Date | null,
  zone: string | null,
): Date | null {
  if (!value || !zone) return null;
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: zone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(value)
      .map((part) => [part.type, part.value]),
  );
  return new Date(
    +parts["year"],
    +parts["month"] - 1,
    +parts["day"],
    +parts["hour"],
    +parts["minute"],
  );
}

export function smsScheduledUtc(value: Date | null, zone: string | null): string {
  const instant = smsWallClockUtc(value, zone);
  if (Date.parse(instant) <= Date.now()) throw new Error('Select a future delivery date and time.');
  return instant;
}
