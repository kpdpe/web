import { apiTimestamp } from '../forms/api-date';
interface DateSortGrid {
  sortSettings: { columns?: { field?: string; direction?: string }[] };
}

type GridReference = DateSortGrid | (() => DateSortGrid | undefined);
type DateComparer = (first: unknown, second: unknown) => number;
const gridComparers = new WeakMap<GridReference, Map<string, DateComparer>>();

/** Syncfusion reverses descending inputs and calls comparers without a `this` context. */
export function compareGridDates(grid: GridReference, field: string): DateComparer {
  let columns = gridComparers.get(grid);
  if (!columns) {
    columns = new Map<string, DateComparer>();
    gridComparers.set(grid, columns);
  }
  let comparer = columns.get(field);
  if (!comparer) {
    comparer = (first, second) => {
      const currentGrid = typeof grid === "function" ? grid() : grid;
      const descending = currentGrid?.sortSettings.columns?.some(
        (column) => column.field === field && column.direction === "Descending",
      ) ?? false;
      const firstTime = gridDateTimestamp(first);
      const secondTime = gridDateTimestamp(second);
      // Compensate only missing values for Syncfusion's reversed arguments.
      // Valid timestamps must not be reversed a second time.
      if (firstTime === null) return secondTime === null ? 0 : descending ? -1 : 1;
      if (secondTime === null) return descending ? 1 : -1;
      return firstTime - secondTime;
    };
    columns.set(field, comparer);
  }
  return comparer;
}

export function gridDateTimestamp(value: unknown): number | null {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (value instanceof Date)
    return Number.isFinite(value.getTime()) ? value.getTime() : null;
  if (typeof value !== "string" || !value.trim() || value === "-") return null;
  // Existing API display values use US dates. ISO timestamps retain their timezone offsets.
  const text = value.trim();
  if (
    !/^\d{4}-\d{2}-\d{2}(?:T|\s|$)/.test(text) &&
    !/^\d{1,2}\/\d{1,2}\/\d{4}(?:\s|$)/.test(text)
  )
    return null;
  const isoDay = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
  const usDay = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  const year = Number(isoDay ? isoDay[1] : usDay![3]);
  const month = Number(isoDay ? isoDay[2] : usDay![1]);
  const day = Number(isoDay ? isoDay[3] : usDay![2]);
  const calendarDay = new Date(Date.UTC(year, month - 1, day));
  if (calendarDay.getUTCFullYear() !== year || calendarDay.getUTCMonth() !== month - 1 || calendarDay.getUTCDate() !== day) return null;
  const timestamp = apiTimestamp(text);
  return Number.isFinite(timestamp) ? timestamp : null;
}
