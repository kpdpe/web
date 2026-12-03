import { gridDateTimestamp } from './grid-date-sort';
export function organizationDate(value, zone) {
    const timestamp = gridDateTimestamp(value);
    if (timestamp === null)
        return '—';
    if (!zone)
        return 'Time zone required';
    try {
        return new Intl.DateTimeFormat('en-US', { timeZone: zone, dateStyle: 'medium' }).format(timestamp);
    }
    catch {
        return 'Invalid organization time zone';
    }
}
export function organizationDay(value, zone) {
    const timestamp = gridDateTimestamp(value);
    if (timestamp === null || !zone)
        return '';
    try {
        const parts = new Intl.DateTimeFormat('en-US', {
            timeZone: zone,
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
        }).formatToParts(timestamp);
        const part = (name) => parts.find((item) => item.type === name)?.value ?? '';
        return `${part('year')}-${part('month')}-${part('day')}`;
    }
    catch {
        return '';
    }
}
export function matchesCreatedRange(value, zone, range) {
    const [start, end] = range ?? [];
    if (!start || !end)
        return true;
    const day = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    const created = organizationDay(value, zone ?? '');
    return !!created && created >= day(start) && created <= day(end);
}
