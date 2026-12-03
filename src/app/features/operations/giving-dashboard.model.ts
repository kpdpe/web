import { GivingRecord, validateGivingRecord, GivingKind } from './platform-giving.model';

export interface GivingOverview {
  version: number;
  kind: GivingKind;
  runway: string;
  read_at: string;
  total: number;
  attention: number;
  unknown_currency: number;
  collection_matched: number;
  collection_conflicts: number;
  currencies: {
    currency: string;
    records: number;
    recorded: number | null;
    collected: number | null;
    outstanding: number | null;
    paid: number | null;
  }[];
  months: { month: string; currency: string; recorded: number; collected: number | null }[];
  statuses: { label: string; count: number }[];
  aging: { currency: string | null; label: string; amount: number; count: number }[];
  recent: GivingRecord[];
  attention_items: GivingRecord[];
}
export interface GivingInventory {
  version: number;
  kind: GivingKind;
  runway: string;
  total: number;
  page: number;
  page_size: number;
  items: GivingRecord[];
}
export function validateGivingInventory(value: GivingInventory, kind: GivingKind): GivingInventory {
  if (
    value?.version !== 1 ||
    value.kind !== kind ||
    !value.runway ||
    !Number.isSafeInteger(value.total) ||
    value.total < 0 ||
    !Number.isInteger(value.page) ||
    value.page < 1 ||
    !Number.isInteger(value.page_size) ||
    value.page_size < 1 ||
    value.page_size > 100 ||
    !Array.isArray(value.items) ||
    value.items.length > value.page_size
  )
    throw new Error(
      'Giving reporting is unavailable or incomplete. Check the reporting deployment and retry.',
    );
  value.items.forEach((row) => validateGivingRecord(row, kind));
  return value;
}
export function validateGivingOverview(value: GivingOverview, kind: GivingKind): GivingOverview {
  if (
    value?.version !== 1 ||
    value.kind !== kind ||
    !value.runway ||
    !Number.isFinite(Date.parse(value.read_at)) ||
    ![value.total, value.attention, value.unknown_currency].every(
      (n) => Number.isSafeInteger(n) && n >= 0,
    ) ||
    ![
      value.currencies,
      value.months,
      value.statuses,
      value.aging,
      value.recent,
      value.attention_items,
    ].every(Array.isArray) ||
    value.statuses.some((s) => !Number.isSafeInteger(s.count) || s.count < 0) ||
    value.statuses.reduce((sum, s) => sum + s.count, 0) !== value.total
  )
    throw new Error(
      'Giving summary is unavailable or incomplete. Retry after checking the reporting service.',
    );
  const money = (amount: number | null) => amount === null || Number.isFinite(amount);
  if (
    value.attention > value.total ||
    value.unknown_currency > value.total ||
    value.currencies.some(
      (row) =>
        !/^[A-Z]{3}$/.test(row.currency) ||
        ![row.recorded, row.collected, row.outstanding, row.paid].every(money),
    ) ||
    value.months.some((row) => !money(row.recorded) || !money(row.collected)) ||
    value.aging.some((row) => !money(row.amount) || row.amount < 0)
  ) {
    throw new Error('Giving monetary summary is incomplete.');
  }
  value.recent.forEach((row) => validateGivingRecord(row, kind));
  value.attention_items.forEach((row) => validateGivingRecord(row, kind));
  return value;
}
