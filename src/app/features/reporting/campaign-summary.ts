import { apiDate } from '../../shared/forms/api-date';
import { organizationDay } from '../../shared/ui/organization-date';

type Row = Record<string, unknown>;
export const intervals = ['Auto', 'Daily', 'Weekly', 'Monthly'] as const;
export type Interval = (typeof intervals)[number];
export const types = ['One-Time', 'Recurring', 'Pledge', 'Other'];
export function kind(type: unknown) {
  const text = String(type ?? '')
    .toLowerCase()
    .replace(/[ -]/g, '');
  return types[
    text.includes('pledge') ? 2 : text.includes('recurring') ? 1 : text.includes('onetime') ? 0 : 3
  ];
}
export function matchesGift(row: Row, type: string, query: string, donor = false) {
  if (type && type !== kind(row['payType'])) return false;
  const q = query.trim().toLowerCase();
  return (
    !q ||
    [
      'transactionDateStr',
      'campaignName',
      ...(donor ? ['donorName', 'email'] : []),
      'payType',
      'amount',
      'applicationfeeamt',
      'totalAmount',
    ].some((field) =>
      String(row[field] ?? '')
        .toLowerCase()
        .includes(q),
    ) ||
    kind(row['payType']).toLowerCase().includes(q)
  );
}
export function safeGiftExport(row: Row, donor = false) {
  const copy: Row = {};
  for (const key of [
    'transactionDateStr',
    'campaignName',
    ...(donor ? ['donorName', 'email'] : []),
    'payType',
    'amount',
    'applicationfeeamt',
    'totalAmount',
  ]) {
    const v = row[key];
    copy[key] = typeof v === 'string' && /^[\s\u0000-\u001f]*[=+@-]/.test(v) ? "'" + v : v;
  }
  return copy;
}
export function giftDay(value: unknown, zone: string) {
  const date = apiDate(value);
  return Number.isFinite(date.getTime())
    ? /^\d{4}-\d\d-\d\d$/.test(String(value))
      ? String(value)
      : organizationDay(date.toISOString(), zone)
    : '';
}
export function validMoney(v: unknown) {
  return (
    (typeof v === 'number' || (typeof v === 'string' && v.trim() !== '')) &&
    Number.isFinite(Number(v)) &&
    Number.isSafeInteger(Math.round(Number(v) * 100))
  );
}
export function campaignTotals(rows: readonly Row[]) {
  const parts = types.map((label, i) => ({
    label,
    color: ['#8244be', '#00a7ad', '#f99d3c', '#73798c'][i],
    icon: ['gift', 'arrow-repeat', 'person-hearts', 'collection'][i],
    count: 0,
    cents: 0,
  }));
  let total = 0;
  for (const row of rows) {
    const part = parts[types.indexOf(kind(row['payType']))];
    const cents = Math.round(Number(row['amount']) * 100);
    total += cents;
    part.cents += cents;
    part.count++;
  }
  let start = 0;
  const shareable = total > 0 && parts.every((p) => p.cents >= 0);
  const segments = parts.map((p) => {
    const share = shareable ? p.cents / total : null;
    const from = start;
    start += 100 * (share ?? 0);
    return { ...p, value: p.cents / 100, share, stop: p.color + ' ' + from + '% ' + start + '%' };
  });
  const all = {
    label: 'Donations Received',
    icon: 'cash-stack',
    color: '#7336ad',
    count: rows.length,
    value: total / 100,
    share: null,
  };
  return {
    all,
    cards: [all, ...segments.slice(0, 3).map((p) => ({ ...p, label: p.label + ' Donations' }))],
    segments: segments.filter((p) => p.count || p.label !== 'Other'),
    average: rows.length ? total / 100 / rows.length : null,
    ring: shareable ? 'conic-gradient(' + segments.map((s) => s.stop).join(',') + ')' : '',
  };
}
const dayMs = 86400000;
const calendar = (date: Date) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
export function campaignTrend(rows: readonly Row[], range: readonly Date[], mode: Interval) {
  if (range.length !== 2) return null;
  const start = calendar(range[0]),
    end = calendar(range[1]),
    days = (end - start) / dayMs + 1;
  if (!Number.isFinite(days) || days < 1) return null;
  const unit = mode === 'Auto' ? (days <= 30 ? 'Daily' : days <= 90 ? 'Weekly' : 'Monthly') : mode;
  const step = unit === 'Weekly' ? 7 : 1;
  const buckets = new Map<number, number>();
  const month = (d: Date) => Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1);
  const key = (t: number) =>
    unit === 'Monthly'
      ? month(new Date(t))
      : start + Math.floor((t - start) / (dayMs * step)) * step * dayMs;
  for (let t = start; t <= end;) {
    buckets.set(key(t), 0);
    const d = new Date(t);
    t =
      unit === 'Monthly' ? Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1) : t + step * dayMs;
  }
  for (const row of rows) {
    const t = Date.parse(String(row['giftDay']));
    if (!Number.isFinite(t) || t < start || t > end) return null;
    const k = key(t);
    buckets.set(k, buckets.get(k)! + Math.round(Number(row['amount']) * 100));
  }
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    month: 'short',
    day: unit === 'Monthly' ? undefined : 'numeric',
    year:
      unit === 'Monthly' || new Date(start).getUTCFullYear() !== new Date(end).getUTCFullYear()
        ? '2-digit'
        : undefined,
  });
  return {
    unit,
    bars: [...buckets].map(([t, cents]) => ({ label: fmt.format(t), total: cents / 100 })),
  };
}
