import { kind } from './campaign-summary';
import { donorQuery } from './donor-summary';
import { giftDay, validMoney } from './campaign-summary';
import { bands, RecordRow } from './donor-insights';
import { OperationalReportCriteria } from './reporting-operational-queries';
import { storeDateToUtc } from '../store/store-date';

export const colors = ['#7836ae', '#00a29d', '#efa73c', '#538dee', '#e85690', '#9484b4', '#507882'];
export const channelNames: Record<string, string> = {
  campaign: 'Campaigns',
  donate: 'Campaigns',
  offering: 'Campaigns',
  event: 'Events',
  auction: 'Auctions',
  raffle: 'Raffles',
  store: 'Stores',
  class: 'Class',
  workshop: 'Class',
  sponsorship_package: 'Sponsorship Packages',
  pledge: 'Pledges',
  ticket: 'Events',
};
export const nameOf = (v: unknown) => {
  const key = String(v ?? '')
    .trim()
    .toLowerCase();
  // Unknown/internal channel codes (e.g. test data like 'oc1') are grouped
  // under 'Other' instead of showing the raw code (GIVE-3026).
  return Object.hasOwn(channelNames, key) ? channelNames[key] : key ? 'Other' : 'Unassigned';
};
export const cents = (v: unknown) => (validMoney(v) ? Math.round(Number(v) * 100) : null);
export type Amount = number | null;
export const dollars = (v: Amount) => (v === null ? null : v / 100);
export const money = (v: Amount) =>
  v === null
    ? 'Unavailable'
    : (v / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
export const percent = (a: Amount, b: Amount) =>
  a === null || b === null || b <= 0 ? null : a / b;
export const pct = (n: Amount) => (n === null ? '—' : (100 * n).toFixed(1) + '%');
export const sum = (a: Amount[]): Amount =>
  a.reduce<Amount>((x, y) => (x === null || y === null ? null : x + y), 0);
export function group<T>(rows: readonly T[], key: (r: T) => string) {
  const groups = new Map<string, T[]>();
  for (const r of rows) {
    const k = key(r);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k)!.push(r);
  }
  return [...groups].map(([name, items]) => ({ name, items }));
}
export function query(report: string, c: OperationalReportCriteria, zone: string) {
  const end = new Date(c.endDate);
  end.setDate(end.getDate() + 1);
  const from = storeDateToUtc(c.startDate, zone),
    until = storeDateToUtc(end, zone);
  const quote = (s: string) => "'" + s.replaceAll("'", "''") + "'";
  const scope = c.campaignIds.length
    ? 'campaignid IN (' + c.campaignIds.map(quote).join(',') + ')'
    : 'true';
  if (report === 'segmentation') {
    const src = donorQuery(
      c.organizationId,
      'true',
      `transactiondate<'${until}' AND statusstate='success'`,
      false,
    );
    return `WITH ledger AS (SELECT DISTINCT ON(transactionid) * FROM (${src}) s WHERE transactionid IS NOT NULL AND donorkey IS NOT NULL ORDER BY transactionid,transactiondate DESC),
 history AS (SELECT donorkey,min(transactiondate) AS firstdate,case when bool_and(coalesce(upper(currencycode),'USD')='USD' and giveamount is not null) then sum(giveamount) end AS lifetime FROM ledger GROUP BY donorkey)
 SELECT transactionid,donorkey,givername,transactiondate,firstdate,lifetime,giveamount,currencycode,recurring,donation_type
 FROM ledger JOIN history USING(donorkey) WHERE transactiondate>='${from}' AND ${scope}`;
  }
  const promoScope = c.channels.length
    ? 'channel IN (' + c.channels.map(quote).join(',') + ')'
    : 'true';
  const fields =
    report === 'platformfees'
      ? 'platformfees,processingfee,payercoveramount,ispayercoveringfee'
      : "promocode,promocodeid,coalesce(to_jsonb(t)->'appliedpromocodes',to_jsonb(t)->'applied_promo_codes') as benefits";
  return `SELECT transactionid,transactiondate,channel,campaign,giveamount,${fields},
 coalesce(to_jsonb(t)->>'currency',to_jsonb(t)->>'currencycode') AS currencycode
 FROM transactionreport t WHERE organizationid=${quote(c.organizationId)} AND statusstate='success'
 AND transactiondate>='${from}' AND transactiondate<'${until}' AND ${report === 'platformfees' ? scope : promoScope}`;
}
export function ledger(rows: readonly RecordRow[], zone: string, channelPage = false) {
  const map = new Map<string, { row: RecordRow; channel: string; day: string; value: Amount }>();
  let omitted = 0,
    conflicts = 0;
  for (const row of rows) {
    const id = String((channelPage ? row['receipt'] : row['transactionid']) ?? '').trim();
    if (!id) {
      omitted++;
      continue;
    }
    const day = channelPage ? String(row['giftDay'] || '') : giftDay(row['transactiondate'], zone);
    const channel = nameOf(row['channel']);
    const value =
      String(row['currencycode'] || row['currency'] || 'USD')
        .trim()
        .toUpperCase() === 'USD'
        ? cents(channelPage ? row['amount'] : row['giveamount'])
        : null;
    const old = map.get(id);
    if (old) {
      if (old.channel !== channel) {
        old.channel = 'Multiple channels';
        conflicts++;
      }
      if (old.value !== value) old.value = null;
      if (old.day !== day) old.day = '';
      if (!channelPage) {
        // Preserve separate codes on a shared receipt without multiplying the receipt volume.
        const combined = [...benefits(old.row), ...benefits(row)];
        const merged = group(combined, (b) => b.id).map(({ items }) => ({
          promo_code_id: items[0].id,
          promo_code: items[0].code,
          discount_amount: items.every((b) => b.discount === items[0].discount)
            ? dollars(items[0].discount)
            : null,
        }));
        const before = old.row;
        old.row = { ...before, benefits: merged };
        for (const field of ['platformfees', 'processingfee', 'payercoveramount']) {
          if (cents(before[field]) !== cents(row[field])) old.row[field] = null;
        }
      }
      continue;
    }
    map.set(id, { row, channel, day, value });
  }
  return {
    items: [...map.values()].sort((a, b) => b.day.localeCompare(a.day)),
    omitted,
    conflicts,
  };
}
export type Entry = ReturnType<typeof ledger>['items'][number];

export function knownFees(values: Amount[]) {
  const known = values.filter((value): value is number => value !== null);
  const missing = values.length - known.length;
  return { value: missing && !known.length ? null : sum(known), missing };
}

export function fees(r: RecordRow) {
  const platform = cents(r['platformfees']),
    processing = cents(r['processingfee']),
    raw = cents(r['payercoveramount']);
  const total = sum([platform, processing]);
  const donor =
    total === null || raw === null ? null : raw > 0 ? Math.min(raw, Math.max(0, total)) : raw;
  const org = total === null || donor === null ? null : total - donor;
  const payer =
    org === null || donor === null
      ? 'Unavailable'
      : total === 0
        ? 'No fee'
        : donor === 0
          ? 'Organization-paid'
          : org === 0
            ? 'Donor-covered'
            : 'Split';
  return { platform, processing, donor, org, total, payer };
}
export function benefits(row: RecordRow) {
  let data = row['benefits'];
  if (typeof data === 'string') {
    try {
      data = JSON.parse(data);
    } catch {
      data = null;
    }
  }
  const list: Array<{ code: string; discount: Amount; id: string }> = [];
  const seen = new Set<string>();
  for (const b of Array.isArray(data) && data.length
    ? data
    : [{ promo_code: row['promocode'], promo_code_id: row['promocodeid'] }]) {
    if (!b || typeof b !== 'object') continue;
    const code = String(b.promo_code ?? '').trim(),
      id = String(b.promo_code_id ?? '').trim() || code;
    if (!id) continue;
    const token = JSON.stringify([id, b.category, b.discount_amount]);
    if (seen.has(token)) continue;
    seen.add(token);
    list.push({ code: code || 'Unnamed code', discount: cents(b.discount_amount), id });
  }
  return group(list, (b) => b.id).map((g) => ({
    id: g.name,
    code: g.items[0].code,
    discount: sum(g.items.map((b) => b.discount)),
  }));
}
export function segmentation(items: Entry[], start: string, zone: string) {
  const donors = group(
    items.filter((i) => i.row['donorkey']),
    (i) => String(i.row['donorkey']),
  ).map(({ items: g }) => {
    const last = g[0].row,
      first = giftDay(last['firstdate'], zone);
    return {
      donor: String(last['givername'] || 'Name unavailable'),
      segment: !first ? 'Unknown' : first < start ? 'Returning' : 'New',
      lifetime: dollars(cents(last['lifetime'])),
      last: g[0].day,
      amount: dollars(sum(g.map((r) => r.value))),
      gifts: g.length,
    };
  });
  const levels = bands.map((name, i) => {
    const gifts = items.filter(
      (r) =>
        r.value !== null &&
        [2000, 10000, 25000, 50000, 100000, Infinity].findIndex((v) => r.value! <= v) === i,
    );
    return {
      name,
      count: new Set(gifts.map((g) => g.row['donorkey'])).size,
      value: sum(gifts.map((g) => g.value)),
    };
  });
  return { donors, levels };
}
export function ring(values: Amount[]) {
  const total = sum(values);
  if (!total || total < 0 || values.some((n) => n === null || n < 0)) return '';
  let pos = 0;
  return (
    'conic-gradient(' +
    values
      .map((v, i) => {
        const start = pos;
        pos += (100 * v!) / total;
        return colors[i % colors.length] + ' ' + start + '% ' + pos + '%';
      })
      .join(',') +
    ')'
  );
}

export function recurringCount(items: Entry[]) {
  const distinct = new Set<string>();
  for (const i of items) {
    const r = i.row;
    const type = String(r['donation_type'] ?? '').trim();
    if (!type && r['recurring'] == null) return null;
    if (
      r['donorkey'] &&
      kind(type || (/true/i.test(String(r['recurring'])) ? 'Recurring' : 'Onetime')) === 'Recurring'
    )
      distinct.add(String(r['donorkey']));
  }
  return distinct.size;
}
