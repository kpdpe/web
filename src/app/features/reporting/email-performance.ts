import { emailTotal, engagementRates, pct } from '../../shared/email-deliverability/email-engagement';
import type { Batch, Row } from './communication.model';
import { organizationDay } from '../../shared/ui/organization-date';
import { currency } from './communication-overview';

export interface Gift {
  key: string;
  recipient: string | null;
  currency: string;
  amount: number;
  date: string;
}
export interface MailEvidence {
  observed: number;
  delivered: number;
  opened: number;
  clicked: number;
  open_unknown: number;
  click_unknown: number;
  bounced: number;
  rejected: number;
  complaints: number;
  unsubscribed: number | null;
  campaign: string | null;
  gifts: Gift[] | null;
}
export const trackingNote =
  'Email opens are estimated using tracking technology. Privacy settings and image blocking may affect accuracy.';
export { pct, numberLabel, rateLabel } from '../../shared/email-deliverability/email-engagement';
export function describeType(type: string) {
  switch (type.toLowerCase()) {
    case 'ad-hoc':
    case 'ad hoc':
      return 'Ad Hoc';
    case 'schedule':
    case 'outreach-schedule':
      return 'Scheduled';
    case 'trigger':
      return 'Automatic';
    default:
      return type;
  }
}
export function giftTotals(rows: Batch[]) {
  const gifts = [
    ...new Map(rows.flatMap((r) => r.mail?.gifts ?? []).map((g) => [g.key, g])).values(),
  ];
  const available = rows.some((b) => Array.isArray(b.mail?.gifts));
  const amounts: Record<string, number> = Object.create(null);
  for (const g of gifts) amounts[g.currency] = (amounts[g.currency] ?? 0) + g.amount;
  const codes = Object.keys(amounts);
  const count = available ? gifts.length : null;
  const amount = codes.length === 1 ? amounts[codes[0]] : null;
  const converted = new Set(gifts.map((g) => g.recipient).filter(Boolean)).size;
  return {
    available,
    amounts,
    count,
    amount,
    converted,
    code: codes[0],
    label: !available
      ? 'Not available'
      : !gifts.length
        ? 'No qualifying gifts'
        : codes.map((c) => currency(amounts[c], c)).join(' · '),
    average: amount !== null && count ? currency(amount / count, codes[0]) : '—',
  };
}
export function measured(b: Batch, mail: MailEvidence): Batch {
  if (
    !mail ||
    [
      mail.observed,
      mail.delivered,
      mail.bounced,
      mail.rejected,
      mail.opened,
      mail.clicked,
      mail.open_unknown,
      mail.click_unknown,
      mail.complaints,
    ].some((n) => !Number.isSafeInteger(n) || n < 0) ||
    mail.observed !== b.messages ||
    mail.delivered + mail.bounced + mail.rejected > mail.observed ||
    mail.opened + mail.open_unknown > mail.delivered ||
    mail.clicked + mail.click_unknown > mail.delivered
  )
    return b;
  const gifts = giftTotals([{ ...b, mail }]);
  const issues = mail.bounced + mail.rejected + (b.failed ?? 0);
  return {
    ...b,
    mail,
    campaign: mail.campaign || b.campaign,
    issues,
    delivered: mail.delivered,
    opens: mail.delivered && mail.open_unknown === mail.delivered ? null : mail.opened,
    clicks: mail.delivered && mail.click_unknown === mail.delivered ? null : mail.clicked,
    donations: gifts.count,
    amounts: gifts.available ? gifts.amounts : null,
    status:
      issues || mail.complaints ? 'Issues' : mail.delivered === b.messages ? 'Delivered' : b.status,
  };
}

export function mailStats(rows: Batch[]) {
  const sum = (read: (b: Batch) => number | null | undefined) => emailTotal(rows, read);
  const sent = sum((b) => b.messages),
    delivered = sum((b) => b.delivered),
    bounced = sum((b) => b.mail?.bounced),
    failed = sum((b) => (b.mail && b.failed != null ? b.failed + b.mail.rejected : null)),
    complaints = sum((b) => b.mail?.complaints),
    unsubscribed = sum((b) => b.mail?.unsubscribed),
    unknown = sum((b) => b.mail?.open_unknown),
    clickUnknown = sum((b) => b.mail?.click_unknown);
  const opens = delivered && unknown === delivered ? null : sum((b) => b.mail?.opened);
  const clicks = delivered && clickUnknown === delivered ? null : sum((b) => b.mail?.clicked);
  const other =
    sent !== null && delivered !== null && bounced !== null ? sent - delivered - bounced : null;
  const unopened =
    delivered !== null && unknown !== null ? delivered - unknown - (opens ?? 0) : null;
  const donations = giftTotals(rows);
  const conversion =
    rows.every((b) => b.mail?.gifts != null) && donations.count !== null
      ? pct(donations.converted, delivered)
      : null;
  return {
    partialGifts: rows.some((b) => b.mail?.gifts == null),
    sent,
    delivered,
    bounced,
    failed,
    complaints,
    unsubscribed,
    unknown,
    clickUnknown,
    opens,
    clicks,
    other,
    unopened,
    donations,
    conversion,
    deliveryRate: pct(delivered, sent),
    ...engagementRates(delivered, opens, clicks, unknown, clickUnknown),
  };
}

export function change(n: number | null, prior: number | null, points = false) {
  if (n === null || prior === null || (!points && !prior)) return null;
  const delta = points ? Number((n - prior).toFixed(1)) : Math.round((100 * (n - prior)) / prior);
  return {
    value: delta,
    label: (delta > 0 ? '+' : '') + (points ? delta.toFixed(1) + ' pp' : delta + '%'),
  };
}

export function emailTrends(rows: Batch[], start: string, days: number, zone: string) {
  if (!start || !days) return [];
  const groups = new Map<string, Batch[]>(),
    first = Date.parse(start);
  const bucket = (day: string) =>
    days > 90
      ? day.slice(0, 7) + '-01'
      : days <= 14
        ? day
        : new Date(first + Math.floor((Date.parse(day) - first) / (7 * 86400000)) * 7 * 86400000)
            .toISOString()
            .slice(0, 10);
  for (let i = 0; i < days; i++)
    groups.set(bucket(new Date(first + i * 86400000).toISOString().slice(0, 10)), []);
  for (const row of rows)
    groups.get(bucket(organizationDay(new Date(row.time).toISOString(), zone)))?.push(row);
  return [...groups].map(([key, list]) => {
    const s = mailStats(list);
    const label = new Date(key).toLocaleDateString('en-US', {
      timeZone: 'UTC',
      month: 'short',
      ...(days > 90 ? { year: '2-digit' } : { day: 'numeric' }),
    });
    return {
      label,
      openRate: s.openRate,
      clickRate: s.clickRate,
      sent: s.sent,
      opens: s.opens,
      clicks: s.clicks,
    };
  });
}

export function sampleEmail(b: Batch, index: number): Batch {
  const sent = b.messages!,
    delivered = b.delivered!,
    opened = b.opens!,
    clicked = b.clicks!,
    amount = b.amounts?.['USD'] ?? 0;
  const at = (offset: number) => new Date(b.time + offset * 60000).toISOString();
  const gifts = Array.from({ length: b.donations ?? 0 }, (_, i) => ({
    key: b.key + '-' + i,
    recipient: b.key + '-' + i,
    currency: 'USD',
    amount: Math.floor(amount / 3) + (i === 0 ? amount % 3 : 0),
    date: at(60 + i),
  }));
  const bounced = index % 2 ? 0 : sent - delivered;
  const detail: MailEvidence = {
    observed: sent,
    delivered,
    opened,
    clicked,
    open_unknown: 0,
    click_unknown: 0,
    bounced,
    rejected: sent - delivered - bounced,
    complaints: index === 1 ? 1 : 0,
    unsubscribed: index === 2 ? 1 : 0,
    campaign: b.campaign,
    gifts,
  };
  const activity: Row[] = Array.from({ length: sent }, (_, i) => ({
    open_tracking: true,
    delivery_id: 'Message ' + (i + 1),
    status: i < delivered ? 'Delivered' : bounced ? 'Bounce' : 'Reject',
    sent: at(0),
    delivered: i < delivered ? at(1) : null,
    opened: i < opened ? at(5 + i) : null,
    clicked: i < clicked ? at(10 + i) : null,
    bounced: i >= delivered && bounced ? at(2) : null,
    rejected: i >= delivered && !bounced ? at(2) : null,
    complained: i === 0 && detail.complaints ? at(30) : null,
    unsubscribed: i === 1 && detail.unsubscribed ? at(35) : null,
  }));
  return {
    ...b,
    mail: detail,
    activity,
    failed: 0,
    type: ['Scheduled', 'Ad Hoc', 'Automatic'][index % 3],
    status: b.issues || detail.complaints ? 'Issues' : 'Completed',
  };
}
