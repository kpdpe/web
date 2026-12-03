/** Common form conversions. Trimming and Date identity remain explicit policies. */
export function stringValue(value) {
    return typeof value === 'string' ? value : value == null ? '' : String(value);
}
export function trimmedStringValue(value) {
    return stringValue(value).trim();
}
export function numberValue(value) {
    const parsed = Number(value ?? 0);
    return Number.isFinite(parsed) ? parsed : 0;
}
export function dateValue(value) {
    if (!value)
        return null;
    const date = new Date(String(value));
    return Number.isNaN(date.getTime()) ? null : date;
}
export function parseDate(value) {
    if (!value)
        return null;
    const date = value instanceof Date ? value : new Date(String(value));
    return Number.isNaN(date.getTime()) ? null : date;
}
export function recordValue(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value)
        ? value
        : null;
}
export function recordArray(value) {
    return Array.isArray(value)
        ? value.filter((item) => recordValue(item) !== null)
        : [];
}
/** Calendar dates stay local; prefix mode intentionally treats a timestamp as its calendar day. */
export function calendarDate(value, allowTimeSuffix = false) {
    const text = String(value);
    const pattern = allowTimeSuffix ? /^(\d{4})-(\d{2})-(\d{2})/ : /^(\d{4})-(\d{2})-(\d{2})$/;
    const parts = pattern.exec(text);
    return parts
        ? new Date(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3]))
        : new Date(text);
}
/** Legacy profile/session readers distinguish an absent record (undefined) from null. */
export function recordValueOrUndefined(value) {
    return recordValue(value) ?? undefined;
}
