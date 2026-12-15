import { donorQuery } from './donor-summary';
import { kind, campaignTrend, Interval, types, validMoney } from './campaign-summary';
import { OperationalReportCriteria } from './reporting-operational-queries';
import { storeDateToUtc } from '../store/store-date';
export type RecordRow = Record<string, unknown>;
export const bands = [
  'Micro · ≤ $20',
  'Extra Small · > $20 – $100',
  'Small · > $100 – $250',
  'Mid Size · > $250 – $500',
  'Large · > $500 – $1,000',
  'Extra Large · > $1,000',
];
export function baseline(c: OperationalReportCriteria) {
  const day = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  const first = new Date(c.startDate),
    last = new Date(c.startDate);
  first.setDate(first.getDate() - 1 - (day(c.endDate) - day(c.startDate)) / 86400000);
  last.setDate(last.getDate() - 1);
  return [first, last];
}
// The history response contains aggregate counts and first dates for selected donors only.
export function historyQuery(c: OperationalReportCriteria, zone: string) {
  const boundary = (date: Date) => storeDateToUtc(date, zone);
  const end = new Date(c.endDate);
  end.setDate(end.getDate() + 1);
  const start = boundary(c.startDate);
  const filter = c.campaignIds.length
    ? 'campaignid IN (' +
      c.campaignIds.map((id) => "'" + id.replaceAll("'", "''") + "'").join(',') +
      ')'
    : 'true';
  const gifts = donorQuery(
    c.organizationId,
    'true',
    `transactiondate < '${boundary(end)}' AND statusstate='success'`,
    false,
  );
  return `WITH history AS (
 SELECT donorkey,transactiondate,giveamount,campaignid FROM (${gifts}) raw WHERE donorkey IS NOT NULL
 ), active AS (SELECT DISTINCT donorkey FROM history WHERE transactiondate >= '${start}' AND ${filter}),
 baseline AS (
 SELECT DISTINCT donorkey,case when giveamount<=20 then 0 when giveamount<=100 then 1 when giveamount<=250 then 2 when giveamount<=500 then 3 when giveamount<=1000 then 4 when giveamount>1000 then 5 end as band
 FROM history WHERE transactiondate >= '${boundary(baseline(c)[0])}' AND transactiondate < '${start}' AND ${filter}
 )
 SELECT NULL::text AS donorkey,NULL AS firstdate,COALESCE(b.band,-1) AS segment,
 count(distinct b.donorkey) AS eligible,count(distinct a.donorkey) AS retained
 FROM baseline b LEFT JOIN active a USING(donorkey)
 GROUP BY GROUPING SETS ((b.band),()) HAVING grouping(b.band)=1 OR b.band IS NOT NULL
 UNION ALL SELECT a.donorkey,min(h.transactiondate),NULL,NULL,NULL FROM active a JOIN history h USING(donorkey) GROUP BY a.donorkey`;
}
export function retention(rows: readonly RecordRow[], segment: number) {
  const row = rows.find((r) => String(r['segment']) === String(segment));
  if (!row || !/^\d+$/.test(String(row['retained'])) || !/^\d+$/.test(String(row['eligible'])))
    return null;
  const eligible = Number(row['eligible']),
    retained = Number(row['retained']);
  return eligible && retained <= eligible
    ? { eligible, retained, rate: retained / eligible }
    : null;
}
export function participation(rows: readonly RecordRow[]) {
  const donors = new Set<string>(),
    recurring = new Set<string>();
  const groups = new Map<
    string,
    { id: string; name: string; people: Set<string>; cents: number; gifts: number }
  >();
  let missing = 0;
  for (const r of rows) {
    const key = String(r['donorKey'] || ''),
      name = String(r['campaignName'] || 'Unassigned'),
      id = String(r['campaignId'] || name);
    const group = groups.get(id) ?? { id, name, people: new Set<string>(), cents: 0, gifts: 0 };
    group.gifts++;
    group.cents += validMoney(r['amount']) ? Math.round(Number(r['amount']) * 100) : NaN;
    if (key) {
      donors.add(key);
      group.people.add(key);
      if (r['payType'] === 'Recurring') recurring.add(key);
    } else missing++;
    groups.set(id, group);
  }
  return {
    donors: donors.size,
    recurring: recurring.size,
    missing,
    // Rank by donation amount. Distinct donor counts can overlap across campaigns.
    groups: [...groups.values()].sort(
      (a, b) => (b.cents || 0) - (a.cents || 0) || a.name.localeCompare(b.name),
    ),
  };
}
export function activity(
  rows: readonly RecordRow[],
  range: Date[],
  mode: Interval,
  first: Map<string, string>,
) {
  const trend = campaignTrend([], range, mode);
  if (!trend) return null;
  const days = new Map<string, number>();
  const bars = trend.bars.map((b) => ({
    label: b.label,
    people: new Set<string>(),
    values: [0, 0],
    money: [0, 0, 0, 0],
  }));
  const start = Date.UTC(range[0].getFullYear(), range[0].getMonth(), range[0].getDate());
  const index = (day: string) => {
    const date = new Date(day);
    return trend.unit === 'Monthly'
      ? (date.getUTCFullYear() - range[0].getFullYear()) * 12 +
          date.getUTCMonth() -
          range[0].getMonth()
      : Math.floor((date.getTime() - start) / 86400000 / (trend.unit === 'Weekly' ? 7 : 1));
  };
  let classified = true,
    money = true;
  const counts = [0, 0, 0, 0];
  for (const r of rows) {
    const day = String(r['giftDay']),
      i = index(day),
      b = bars[i];
    if (!b) return null;
    const key = String(r['donorKey'] || ''),
      type = types.indexOf(String(r['payType']));
    if (type < 0 || !validMoney(r['amount'])) money = false;
    else {
      b.money[type] += Math.round(Number(r['amount']) * 100);
      counts[type]++;
    }
    if (!key || b.people.has(key)) continue;
    b.people.add(key);
    if (!days.has(key)) days.set(key, index(first.get(key) || ''));
    const acquired = days.get(key)!;
    if (!Number.isFinite(acquired) || acquired > i) classified = false;
    b.values[acquired === i ? 1 : 0]++;
  }
  return { bars, classified, money, unit: trend.unit, counts };
}
export function projection(data: readonly RecordRow[], start: Date, n: number) {
  const bars = Array.from({ length: n }, (_, i) => ({
    label: new Date(start.getFullYear(), start.getMonth() + i, 1).toLocaleDateString('en-US', {
      month: 'short',
      year: '2-digit',
    }),
    values: [0, 0],
  }));
  for (const r of data) {
    const i =
      (Number(r['transactionyear']) - start.getFullYear()) * 12 +
      Number(r['transactionmonth']) -
      1 -
      start.getMonth();
    const type = ['recurring', 'pledge'].indexOf(String(r['donationtype']));
    if (!bars[i] || type < 0 || !validMoney(r['totaldonation'])) return null;
    bars[i].values[type] += Math.round(Number(r['totaldonation']) * 100);
  }
  return bars;
}

// A campaign view can repeat a transaction. Keep a single paid record per campaign and receipt.
export function received(rows: readonly RecordRow[]) {
  const seen = new Set<string>();
  const records: RecordRow[] = [];
  for (const row of rows) {
    const id = String(row['receipt'] ?? '').trim();
    const key = JSON.stringify([row['campaignId'], id]);
    if (!id || seen.has(key)) continue;
    seen.add(key);
    records.push({ ...row, payType: kind(row['payType']) });
  }
  return records;
}
