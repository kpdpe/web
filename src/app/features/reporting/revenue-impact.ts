import { Batch, Row, channels, samples } from './communication.model';
import { organizationDay } from '../../shared/ui/organization-date';
import { storeDateToUtc } from '../store/store-date';
import { dateAt } from './supporter-engagement';
import { currency } from './communication-overview';
import { change, pct, rateLabel, numberLabel } from './email-performance';

export interface Donation {
  key: string;
  day: string;
  campaign: string;
  name: string;
  code: string;
  cents: number;
  batch?: Batch;
  conflict?: boolean;
}
export const colors = ['#7643bb', '#00a8a0', '#f5a52b', '#d6d1e7'];
export const display = (cents: number | null, code: string) =>
  cents === null ? '—' : currency(cents / 100, code);
export function previousStart(start: string, days: number) {
  return dateAt(start, -days);
}
export function revenueQuery(org: string, start: string, end: string, zone: string) {
  if (!org || !start || !end) throw Error('Incomplete scope');
  const from = storeDateToUtc(new Date(start + 'T00:00:00'), zone),
    to = storeDateToUtc(new Date(end + 'T00:00:00'), zone);
  if (!from || !to) throw Error('Missing date bounds');
  const id = org.replaceAll("'", "''");
  // The transaction report owns gift amounts. Never add email action totals to its denominator.
  return `WITH ranked AS (
 SELECT t.transactionid, t.transactiondate, t.campaignid,t.campaign,t.giveamount,t.statusstate,
 coalesce(nullif(trim(to_jsonb(t)->>'currency'),''),nullif(trim(to_jsonb(t)->>'currencycode'),''),to_jsonb(t)->>'currency_code') as currency,
 row_number() over(partition by t.transactionid order by coalesce(to_jsonb(t)->>'lastupdate',t.transactiondate::text) desc,t.transactiondate desc, (t.statusstate='success') asc) as rn
 FROM transactionreport t WHERE t.organizationid='${id}' AND t.transactiondate>='${from}' AND t.transactiondate<'${to}')
 SELECT upper(encode(sha256(convert_to('${id}|'||trim(transactionid::text),'UTF8')),'hex')) as giftkey,
 transactiondate as donated,campaignid,campaign,currency,round(giveamount::numeric*100)::bigint as cents
 FROM ranked WHERE rn=1 AND statusstate='success' AND giveamount>0`;
}
// Match the financial reports' USD convention only for unambiguous legacy ledgers.
export function financialRows(rows: readonly Row[]) {
  const codes = rows.map((r) =>
    String(r['currency'] ?? '')
      .trim()
      .toUpperCase(),
  );
  const usd = codes.every((code) => !code || code === 'USD');
  let assumed = 0,
    excluded = 0;
  const records: Row[] = [];
  rows.forEach((row, i) => {
    const code = codes[i];
    if (!code && usd) {
      assumed++;
      records.push({ ...row, currency: 'USD' });
    } else if (/^[A-Z]{3}$/.test(code)) records.push(row);
    else excluded++;
  });
  const notice = assumed
    ? 'Using the financial report default of USD for ' +
      assumed +
      ' donation records without a currency across both periods.'
    : excluded
      ? 'Partial totals. Excluded ' +
        excluded +
        ' records with unresolved currency across both periods.'
      : '';
  return { records, notice, excluded };
}

export function reconcile(rows: readonly Row[], batches: Batch[], zone: string) {
  const links = new Map<string, Batch | null>();
  for (const b of batches) {
    const keys = b.mail?.gifts?.map((g) => g.key) ?? b.giftKeys;
    for (const key of keys ?? [])
      links.set(key, links.has(key) && links.get(key)?.key !== b.key ? null : b);
  }
  const seen = new Map<string, Donation>();
  for (const r of rows) {
    const key = String(r['giftkey'] ?? '').trim(),
      code = String(r['currency'] ?? '')
        .trim()
        .toUpperCase();
    const cents = Number(r['cents']);
    if (
      !key ||
      !Number.isSafeInteger(cents) ||
      cents <= 0 ||
      !Number.isFinite(Date.parse(String(r['donated'])))
    )
      throw Error('Incomplete financial record');
    if (!/^[A-Z]{3}$/.test(code))
      throw Error('Donation currency is unavailable in the financial report.');
    const batch = links.get(key);
    const day = organizationDay(String(r['donated']), zone);
    const gift = {
      key,
      day,
      campaign: String(r['campaignid'] ?? ''),
      name: String(r['campaign'] || 'Unassigned'),
      code,
      cents,
      batch: batch ?? undefined,
      conflict: batch === null,
    };
    const old = seen.get(key);
    if (
      old &&
      (old.cents !== cents ||
        old.code !== code ||
        old.campaign !== gift.campaign ||
        old.day !== day)
    )
      throw Error('Conflicting financial records');
    seen.set(key, gift);
  }
  return [...seen.values()];
}
export function sampleSends(start: string, days: number, zone: string) {
  const rows = samples(Date.now());
  const count = Math.min(18, Math.max(3, Math.ceil(days / 7) * 3));
  return rows.slice(0, count).map((b, i) => {
    const day = dateAt(start, Math.floor(((count - 1 - i) * days) / count));
    const time = Date.parse(storeDateToUtc(new Date(day + 'T00:00:00'), zone)!);
    return { ...b, time };
  });
}
export function sampleLedger(batches: Batch[], start: string, days: number, zone: string) {
  const gifts: Donation[] = [];
  const make = (prior: boolean) => {
    const base = prior ? previousStart(start, days) : start;
    const ratio = Math.min(1, days / 120);
    const sets = [
      [124, 1235000],
      [46, 460000],
      [16, 150000],
      [460, 6697000],
    ];
    sets.forEach(([n, amount], i) => {
      const list = batches.filter((b) => b.channel === channels[i]);
      const count = Math.max(1, Math.round(n * ratio * (prior ? 0.85 : 1)));
      const sum = Math.round(amount * ratio * (prior ? (i === 3 ? 0.87 : 1 / 1.32) : 1));
      for (let k = 0; k < count; k++) {
        const b = list.length ? list[k % 3 === 0 ? 0 : k % list.length] : undefined;
        const min =
          b && !prior
            ? Math.max(
                0,
                (Date.parse(organizationDay(new Date(b.time).toISOString(), zone)) -
                  Date.parse(base)) /
                  86400000,
              )
            : 0;
        const day = dateAt(base, min + ((k * 37 + i * 7) % Math.max(1, days - min)));
        const name = b?.campaign || (k % 2 ? 'Winter appeal' : 'Community fund');
        gifts.push({
          key: 'Illustration-' + gifts.length,
          day,
          campaign: name,
          name,
          code: 'USD',
          cents: Math.floor(sum / count) + (k < sum % count ? 1 : 0),
          batch: b,
        });
      }
    });
  };
  make(false);
  make(true);
  return gifts;
}
export function aggregate(gifts: Donation[], channel: string) {
  const attributed = gifts.filter((g) => g.batch && (!channel || g.batch.channel === channel));
  const sum = (list: Donation[]) =>
    list.reduce((n, g) => {
      const value = n + g.cents;
      if (!Number.isSafeInteger(value)) throw Error('Financial total too large');
      return value;
    }, 0);
  const total = sum(gifts),
    amount = sum(attributed),
    count = attributed.length,
    share = pct(amount, total);
  const average = count ? Math.round(amount / count) : null;
  if (new Set(gifts.map((g) => g.code)).size > 1) throw Error('Select a single currency');
  return { total, amount, share, count, average, other: total - amount, attributed };
}
export function indicators(
  now: ReturnType<typeof aggregate>,
  before: ReturnType<typeof aggregate>,
  channel: string,
  code: string,
  verified: boolean,
  compare: boolean,
) {
  const card = (
    label: string,
    icon: string,
    value: string,
    n: number | null,
    p: number | null,
    points = false,
  ) => ({ label, icon, value, delta: compare ? change(n, p, points) : null });
  const growth = compare && verified ? change(now.amount, before.amount) : null;
  return [
    card('Total Donations', 'cash-stack', display(now.total, code), now.total, before.total),
    card(
      'Attributed Donations',
      'bullseye',
      verified ? display(now.amount, code) : '—',
      verified ? now.amount : null,
      before.amount,
    ),
    card(
      (channel || 'CRM') + ' Contribution',
      'pie-chart',
      verified ? rateLabel(now.share) : '—',
      verified ? now.share : null,
      before.share,
      true,
    ),
    card(
      'Attributed Gifts',
      'gift',
      verified ? numberLabel(now.count) : '—',
      verified ? now.count : null,
      before.count,
    ),
    card(
      'Average Attributed Gift',
      'person-heart',
      verified ? display(now.average, code) : '—',
      verified ? now.average : null,
      before.average,
    ),
    card('Attributed Revenue Growth', 'graph-up-arrow', growth?.label ?? '—', null, null),
  ];
}
export function buckets(gifts: Donation[], start: string, days: number, channel: string) {
  const groups = new Map<string, Donation[]>();
  const bucket = (day: string) =>
    days > 90
      ? day.slice(0, 7) + '-01'
      : days <= 14
        ? day
        : dateAt(start, 7 * Math.floor((Date.parse(day) - Date.parse(start)) / (7 * 86400000)));
  for (let i = 0; i < days; i++) groups.set(bucket(dateAt(start, i)), []);
  for (const g of gifts) groups.get(bucket(g.day))?.push(g);
  return [...groups].map(([day, list]) => {
    const s = aggregate(list, channel);
    const split = channels.map((ch) => aggregate(list, ch).amount);
    return {
      label: new Date(day).toLocaleDateString('en-US', {
        timeZone: 'UTC',
        month: 'short',
        ...(days > 90 ? { year: '2-digit' } : { day: 'numeric' }),
      }),
      Email: split[0] / 100,
      SMS: split[1] / 100,
      Social: split[2] / 100,
      Other: (s.total - split.reduce((a, b) => a + b, 0)) / 100,
      Total: s.total / 100,
      share: s.share,
      Amount: s.amount / 100,
    };
  });
}
