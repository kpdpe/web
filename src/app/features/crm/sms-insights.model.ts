import { assertApiSuccess, objectFromApi } from '../../core/api/api-response';

export interface SmsRate { numerator: number; denominator: number; percentage: number | null; }
export interface SmsInsightMessage {
  message_id: string;
  text_message_campaign_id: string;
  batch_id: string;
  resource_id: string;
  delivery_status: string;
  sent_at_utc: string | null;
  tracking_status: 'tracked' | 'untracked';
  tracking_reason?: string;
  last_click_utc?: string | null;
  landing_events: number | null;
  unique_browser_visitors: number | null;
  clicked: boolean | null;
  converted: boolean | null;
  donations: number | null;
  amount_raised_by_currency: Record<string, number> | null;
}
export interface SmsInsightSummary {
  provider_accepted: number;
  delivered: number;
  tracked_accepted: number;
  untracked_accepted: number;
  landing_events: number;
  unique_browser_visitors: number;
  messages_with_landing: number;
  messages_with_donation: number;
  donations: number;
  amount_raised_by_currency: Record<string, number>;
  click_through_rate: SmsRate;
  message_conversion_rate: SmsRate;
  click_to_conversion_rate: SmsRate;
  tracking_coverage: SmsRate;
  messages?: SmsInsightMessage[];
}
export interface SmsInsightsResponse {
  contract: 'cohort_v1';
  as_of_utc: string;
  outcome_before_utc: string;
  next_token: string;
  analytics: SmsInsightSummary | null;
  messages: SmsInsightMessage[] | null;
  consistency: string;
  revenue_basis: string;
}
export interface SmsInsightsQuery {
  from_utc?: string;
  to_utc?: string;
  outcome_before_utc?: string;
  batch_id?: string;
  text_message_campaign_id?: string;
  message_id?: string;
  view?: 'summary' | 'messages' | 'batches';
  limit?: number;
  next_token?: string;
}

export function smsInsightsQuery(query: SmsInsightsQuery, now = Date.now()): string {
  if (query.message_id) {
    if (query.from_utc || query.to_utc || query.batch_id || query.text_message_campaign_id || query.next_token) {
      throw new Error('Message details cannot be combined with send-period filters.');
    }
  } else {
    const from = Date.parse(query.from_utc || '');
    const to = Date.parse(query.to_utc || '');
    const maxDays = query.view==='batches'||(query.view==='messages'&&query.batch_id?.trim())?366:90;
    if (!Number.isFinite(from) || !Number.isFinite(to) || from >= to || to > now || to - from > maxDays * 86400000) {
      throw new Error('Choose a send period of up to '+maxDays+' days, ending no later than now.');
    }
  }
  const values = new URLSearchParams({ contract: 'cohort_v1' });
  const keys: (keyof SmsInsightsQuery)[] = ['from_utc','to_utc','outcome_before_utc','batch_id',
    'text_message_campaign_id','message_id','view','limit','next_token'];
  for (const key of keys) {
    const value = query[key];
    if (value !== undefined && value !== '') values.set(key, String(value));
  }
  return values.toString();
}

export function readSmsInsights(response: unknown): SmsInsightsResponse {
  assertApiSuccess(response);
  const record = objectFromApi<Record<string, unknown>>(response);
  if (record['contract'] !== 'cohort_v1' || !record['outcome_before_utc'] ||
      (!record['analytics'] && !Array.isArray(record['messages']))) {
    throw new Error('SMS insights are unavailable. Refresh or contact support.');
  }
  return record as unknown as SmsInsightsResponse;
}

export function smsRateLabel(rate: SmsRate | null | undefined): string {
  return !rate || rate.denominator === 0 || rate.percentage === null
    ? 'Not available' : `${rate.percentage.toLocaleString(undefined, { maximumFractionDigits: 2 })}%`;
}

export function smsMoneyLabel(amounts: Record<string, number> | null | undefined): string {
  if (!amounts) return 'Not tracked';
  const values = Object.entries(amounts).sort(([a], [b]) => a.localeCompare(b));
  if (!values.length) return 'No donations';
  return values.map(([currency, amount]) => `${currency.toUpperCase()} ${amount.toLocaleString(undefined, {
    minimumFractionDigits: 2, maximumFractionDigits: 2,
  })}`).join(' · ');
}

export function smsEngagementLabel(value: boolean | null): string {
  return value === null ? 'Not tracked' : value ? 'Yes' : 'No';
}

/** Never turn spreadsheet formulas into executable CSV cells. */
function csvCell(value: unknown): string {
  let text = value == null ? '' : String(value);
  if (/^[\s]*[=+@-]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}
export function smsMessagesCsv(messages: readonly SmsInsightMessage[]): string {
  const header = ['Message ID', 'SMS campaign ID', 'Batch ID', 'Sent at (UTC)', 'Delivery', 'Tracking',
    'Landing events', 'Browser visitors', 'Clicked', 'Converted', 'Donations', 'Revenue by currency'];
  const rows = messages.map(row => [row.message_id, row.text_message_campaign_id, row.batch_id,
    row.sent_at_utc, row.delivery_status, row.tracking_status, row.landing_events,
    row.unique_browser_visitors, smsEngagementLabel(row.clicked), smsEngagementLabel(row.converted),
    row.donations, smsMoneyLabel(row.amount_raised_by_currency)]);
  return '\uFEFF' + [header, ...rows].map(row => row.map(csvCell).join(',')).join('\r\n');
}
