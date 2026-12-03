/** Common form conversions. Trimming and Date identity remain explicit policies. */
export function stringValue(value: unknown): string {
  return typeof value === 'string' ? value : value == null ? '' : String(value);
}

export function trimmedStringValue(value: unknown): string {
  return stringValue(value).trim();
}

export function numberValue(value: unknown): number {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function dateValue(value: unknown): Date | null {
  const date = parseDate(value);
  return date ? new Date(date.getTime()) : null;
}

export function parseDate(value: unknown): Date | null {
  if (!value || /^(?:000[01]-|0?1[-/]0?1[-/]000[01](?:$|[T\s]))/.test(String(value).trim())) return null;
  const date = value instanceof Date ? value : new Date(utcTimestampText(String(value)));
  // Legacy APIs use DateTime.MinValue for an unset date. Never put it in a date picker.
  return Number.isNaN(date.getTime()) || date.getUTCFullYear() <= 1 ? null : date;
}

export function utcTimestampText(value: string): string {
  const text = value.trim();
  const legacyUtcDateTime = /^(\d{4}-\d{2}-\d{2})[T\s](\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?)$/.exec(text);
  return legacyUtcDateTime ? `${legacyUtcDateTime[1]}T${legacyUtcDateTime[2]}Z` : text;
}

export function recordValue(value: unknown): Record<string, unknown> | null {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

export function recordArray(value: unknown): readonly Record<string, unknown>[] {
  return Array.isArray(value)
    ? value.filter((item): item is Record<string, unknown> => recordValue(item) !== null)
    : [];
}

/** Calendar dates stay local; prefix mode intentionally treats a timestamp as its calendar day. */
export function calendarDate(value: unknown, allowTimeSuffix = false): Date {
  const text = String(value);
  const pattern = allowTimeSuffix ? /^(\d{4})-(\d{2})-(\d{2})/ : /^(\d{4})-(\d{2})-(\d{2})$/;
  const parts = pattern.exec(text);
  return parts
    ? new Date(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3]))
    : new Date(text);
}

/** Legacy profile/session readers distinguish an absent record (undefined) from null. */
export function recordValueOrUndefined(value: unknown): Record<string, unknown> | undefined {
  return recordValue(value) ?? undefined;
}
