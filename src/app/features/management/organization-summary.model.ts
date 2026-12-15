import { organizationDay } from '../../shared/ui/organization-date';
import { apiDate } from '../../shared/forms/api-date';
import type { ContactActivitySummary } from '../crm/crm-contact-activity';
export type SummaryRow = Record<string, unknown>;
export const revenueChannels = ['event', 'store', 'raffle', 'auction', 'class'];
const palette = ['#087cff', '#36ce82', '#ffbc3c', '#f047c8', '#9850ed'];
export function organizationSummary(rows: readonly SummaryRow[], contacts: readonly SummaryRow[], days: number, now = new Date(), zone = 'UTC', contactSummary?: ContactActivitySummary | null) {
  const end = now.getTime();
  const today = organizationDay(now.toISOString(), zone);
  const startDate = new Date(today + 'T00:00:00Z');
  startDate.setUTCDate(startDate.getUTCDate() - days + 1);
  const start = startDate.toISOString().slice(0, 10);
  const previousDate = new Date(startDate);
  previousDate.setUTCDate(previousDate.getUTCDate() - days);
  const previousStart = previousDate.toISOString().slice(0, 10);
  const inCurrent = (date: Date, day: string) => Number.isFinite(+date) && day >= start && day <= today && +date <= end;
  const inPrevious = (date: Date, day: string) => Number.isFinite(+date) && day >= previousStart && day < start;
  const transactions = rows.flatMap(row => {
    const date = apiDate(row['transactiondate']);
    const amount = Number(row['giveamount']);
    if (!Number.isFinite(date.getTime()) || !Number.isFinite(amount) || amount <= 0) return [];
    const channel = String(row['channel'] ?? '').trim().toLowerCase();
    return [{ date, day: organizationDay(String(row['transactiondate']), zone), amount, channel, donor: String(row['giveremail'] ?? '').trim().toLowerCase(),
      name: String(row['givername'] || 'Anonymous donor'), campaign: String(row['campaign'] || ''),
      isChannel: revenueChannels.includes(channel), raw: row }];
  });
  const current = transactions.filter(t => inCurrent(t.date, t.day));
  const previous = transactions.filter(t => inPrevious(t.date, t.day));
  const validContacts = (contactSummary?.recent ?? contacts).flatMap(c => {
    const date = apiDate(c['create_date']);
    return Number.isFinite(+date) ? [{date, day: organizationDay(String(c['create_date']), zone), name: String(c['name'] || [c['first_name'], c['last_name']].filter(Boolean).join(' ') || c['email'] || 'New contact')}] : [];
  });
  const metrics = (entries: typeof current) => ({
    donations: entries.filter(t => !t.isChannel).reduce((s,t) => s+t.amount,0),
    donors: new Set(entries.filter(t => !t.isChannel && t.donor).map(t => t.donor)).size,
    revenue: entries.filter(t => t.isChannel).reduce((s,t) => s+t.amount,0),
  });
  const countContacts = (from: string, to: string) => contactSummary
    ? contactSummary.daily_counts.filter(row => row.day >= from && row.day <= to).reduce((sum, row) => sum + row.count, 0)
    : validContacts.filter(c => c.day >= from && c.day <= to && +c.date <= end).length;
  const values = {...metrics(current), contacts: countContacts(start, today)};
  // Use the report's actual fee amounts across every channel, not reference rates
  // or the coverage flag. Signed adjustments are retained when present in this report.
  const feeRows = rows.filter(row => {
    return inCurrent(apiDate(row['transactiondate']), organizationDay(String(row['transactiondate']), zone));
  });
  const amountOrNull = (value: unknown): number | null => {
    if (typeof value !== 'number' && typeof value !== 'string') return null;
    if (typeof value === 'string' && !value.trim()) return null;
    const amount = Number(value);
    return Number.isFinite(amount) ? amount : null;
  };
  // Empty optional fee cells represent no recorded fee. Missing columns and
  // malformed values remain unavailable so report failures are not shown as zero.
  const feeAmountOrNull = (value: unknown): number | null => {
    if (value === null || (typeof value === 'string' && !value.trim())) return 0;
    return amountOrNull(value);
  };
  const total = (field: string): number | null => {
    let sum = 0;
    for (const row of feeRows) {
      const amount = field === 'giveamount' ? amountOrNull(row[field]) : feeAmountOrNull(row[field]);
      if (amount === null) return null;
      sum += amount;
    }
    return Number.isFinite(sum) ? sum : null;
  };
  const originalVolume = total('giveamount');
  const platformFees = total('platformfees');
  const processingFees = total('processingfee');
  // Platform and processing fees are costs the nonprofit would otherwise bear.
  // Donor-funded markup supports platform sustainability without reducing nonprofit proceeds;
  // it is neither a nonprofit expense nor a nonprofit saving. Exclude it from Fees Saved
  // and Effective Transaction Cost. Cap coverage per payment so markup from one payment
  // cannot offset nonprofit fees on another payment.
  let feesSaved: number | null = 0;
  for (const row of feeRows) {
    const covered = feeAmountOrNull(row['payercoveramount']);
    const platform = feeAmountOrNull(row['platformfees']);
    const processing = feeAmountOrNull(row['processingfee']);
    if (covered === null || platform === null || processing === null) {
      feesSaved = null;
      break;
    }
    const saved = covered > 0
      ? Math.min(covered, Math.max(0, platform + processing))
      : covered;
    feesSaved += saved;
  }
  if (feesSaved !== null && !Number.isFinite(feesSaved)) feesSaved = null;
  const grossFees = platformFees !== null && processingFees !== null ? platformFees + processingFees : null;
  const feesAvailable = grossFees !== null && Number.isFinite(grossFees) && feesSaved !== null;
  const netFees = feesAvailable ? Math.max(0, grossFees! - feesSaved!) : null;
  const hasNoTransactionVolume = originalVolume !== null && originalVolume <= 0;
  const effectiveCost = feesAvailable && originalVolume !== null && originalVolume > 0
    ? netFees! / originalVolume * 100 : null;
  const feeCoveragePercent = feesAvailable && !hasNoTransactionVolume
    ? grossFees! > 0 ? Math.min(100, Math.max(0, feesSaved! / grossFees! * 100)) : 0
    : null;
  const previousEnd = new Date(startDate); previousEnd.setUTCDate(previousEnd.getUTCDate() - 1);
  const before = {...metrics(previous), contacts: countContacts(previousStart, previousEnd.toISOString().slice(0, 10))};
  const comparison = (key: keyof typeof values) => before[key] > 0 ? Math.round((values[key]-before[key])*100/before[key]) : null;
  const channels = revenueChannels.map((channel, index) => ({ name: channel === 'event' ? 'Events' : channel[0].toUpperCase()+channel.slice(1),
    amount: current.filter(t => t.channel === channel).reduce((s,t) => s+t.amount,0), color: palette[index] }))
    .map(channel => ({...channel, percent: values.revenue ? channel.amount * 100 / values.revenue : 0}));
  const trend = Array.from({length: days}, (_,i) => {
    const date = new Date(startDate); date.setUTCDate(date.getUTCDate()+i);
    const day = date.toISOString().slice(0,10);
    return {label: date.toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric'}), amount: current.filter(t => t.day === day).reduce((s,t)=>s+t.amount,0)};
  });
  const recent = [
    ...current.map(t => ({date:t.date, title:t.isChannel ? `${t.channel[0].toUpperCase()+t.channel.slice(1)} payment received` : 'New donation received', detail:`$${t.amount.toFixed(2)} from ${t.name}`, icon:t.isChannel ? '▱' : '♥'})),
    ...validContacts.filter(c => inCurrent(c.date, c.day)).map(c => ({date:c.date,title:'New contact added',detail:c.name,icon:'♟'})),
  ].sort((a,b)=>+b.date-+a.date).slice(0,5);
  return {feesSaved, effectiveCost, feeCoveragePercent, originalVolume, grossFees, netFees, hasNoTransactionVolume, values, comparison, channels, trend, recent, hasRevenue: current.length>0,
    contactDatesAvailable: contactSummary ? contactSummary.invalid_date_count === 0 && contactSummary.time_zone === zone : !contacts.length || validContacts.length === contacts.length};
}
