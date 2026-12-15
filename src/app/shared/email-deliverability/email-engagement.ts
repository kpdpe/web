export const pct = (n: number | null, d: number | null) =>
  n === null || !d ? null : (100 * n) / d;
export const numberLabel = (n: number | null) => (n == null ? '—' : n.toLocaleString('en-US'));
export const rateLabel = (value: number | null) =>
  value === null ? '—' : value > 0 && value < 0.1 ? '<0.1%' : value.toFixed(1) + '%';

export function emailTotal<T>(rows: T[], read: (b: T) => number | null | undefined) {
  const values = rows.map(read);
  return !values.length || values.some((n) => n == null)
    ? null
    : values.reduce<number>((a, n) => a + (n ?? 0), 0);
}

export function engagementRates(
  delivered: number | null,
  opens: number | null,
  clicks: number | null,
  unknownOpens: number | null = 0,
  unknownClicks: number | null = 0,
) {
  return {
    openRate: unknownOpens === 0 ? pct(opens, delivered) : null,
    clickRate: unknownClicks === 0 ? pct(clicks, delivered) : null,
  };
}
