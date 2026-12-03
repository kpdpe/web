import { describe, expect, it } from "vitest";
import { DataManager, Query } from "@syncfusion/ej2-data";
import { Column } from "@syncfusion/ej2-grids";
import { compareGridDates, gridDateTimestamp } from "./grid-date-sort";

describe("platform date ordering through Syncfusion columns", () => {
  const rows = [
    { id: "missing", date: "" },
    { id: "old", date: "12/31/2025" },
    { id: "new-a", date: "01/02/2026" },
    { id: "new-b", date: "01/02/2026" },
    { id: "invalid", date: "unknown" },
  ];

  it("uses the actual column wrapper, keeps missing values last, and follows user direction changes", () => {
    const sort = { field: "date", direction: "Descending" };
    const grid = { sortSettings: { columns: [sort] } };
    const comparer = compareGridDates(grid, "date");
    const column = new Column({ field: "date", sortComparer: comparer });
    const execute = (direction: string, page?: number) => {
      sort.direction = direction;
      column.setSortDirection(direction);
      const query = new Query().sortBy("date", column.sortComparer as (a: unknown, b: unknown) => number);
      if (page) query.page(page, 2);
      return (new DataManager(rows).executeLocal(query) as typeof rows).map(row => row.id);
    };
    expect(execute("Descending")).toEqual(["new-a", "new-b", "old", "missing", "invalid"]);
    expect(execute("Ascending")).toEqual(["old", "new-a", "new-b", "missing", "invalid"]);
    expect(execute("Descending", 1)).toEqual(["new-a", "new-b"]);
    expect(execute("Descending", 2)).toEqual(["old", "missing"]);
    expect(compareGridDates(grid, "date")).toBe(comparer);
    expect(rows[0].id).toBe("missing");
  });

  it("supports late reporting grid initialization and independent grids", () => {
    let grid: { sortSettings: { columns: { field: string; direction: string }[] } } | undefined;
    const compare = compareGridDates(() => grid, "date");
    expect(compare("12/31/2025", "01/02/2026")).toBeLessThan(0);
    grid = { sortSettings: { columns: [{ field: "date", direction: "Descending" }] } };
    const column = new Column({ field: "date", sortComparer: compare });
    column.setSortDirection("Descending");
    expect((column.sortComparer as Function)(null, "01/02/2026")).toBeGreaterThan(0);
    const other = compareGridDates({ sortSettings: { columns: [{ field: "date", direction: "Ascending" }] } }, "date");
    expect(other(null, "01/02/2026")).toBeGreaterThan(0);
    expect(other("bad", "")).toBe(0);
  });

  it("rejects impossible dates and retains valid numeric timestamps", () => {
    expect(gridDateTimestamp("02/30/2026")).toBeNull();
    expect(gridDateTimestamp("2026-02-29")).toBeNull();
    expect(gridDateTimestamp("2024-02-29")).not.toBeNull();
    expect(gridDateTimestamp(1700000000000)).toBe(1700000000000);
    expect(gridDateTimestamp(-Infinity)).toBeNull();
  });

  it("preserves timestamp offsets and accepts Date objects", () => {
    expect(gridDateTimestamp("2026-01-02T04:00:00-08:00")).toBe(gridDateTimestamp("2026-01-02T12:00:00Z"));
    expect(gridDateTimestamp(new Date("2026-01-02T12:00:00Z"))).toBe(gridDateTimestamp("2026-01-02T12:00:00Z"));
    expect(gridDateTimestamp(new Date("invalid"))).toBeNull();
  });
});

it('sorts backend UTC dates with and without offsets identically', () => {
  expect(gridDateTimestamp('2026-11-11T20:18:04')).toBe(gridDateTimestamp('2026-11-11T20:18:04Z'));
  const compare = compareGridDates({ sortSettings: { columns: [{ field: 'date', direction: 'Ascending' }] } }, 'date');
  expect(compare('2026-11-11T20:18:04', '2026-11-11T20:18:05Z')).toBeLessThan(0);
});