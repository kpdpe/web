export function comparisonLabel(value: number | null): string {
  return value === null
    ? 'No previous-period data'
    : `${value >= 0 ? '▲' : '▼'} ${Math.abs(value)}% vs. previous period`;
}

export const REPORTING_PERIODS = [30, 60, 90].map((value) => ({
  text: `Last ${value} Days`,
  value,
}));

export function setReportingPeriod(value: unknown, days: { set(value: number): void }): void {
  const period = Number(value);
  if (REPORTING_PERIODS.some((option) => option.value === period)) days.set(period);
}
