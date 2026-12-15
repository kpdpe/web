import { smsCounts, SmsCounts } from './channel-performance';
import { smsMoneyLabel } from '../crm/sms-insights.model';
import { normalizeSocialPost } from '../crm/social-post.model';

export const pages = [
  ['overview', 'Communication Overview', 'grid', 'CRM Analytics'],
  ['Email', 'Email Performance', 'envelope'],
  ['SMS', 'SMS Performance', 'chat-square'],
  ['Social', 'Social Performance', 'share'],
  ['history', 'Communication History', 'clock-history'],
  ['engagement', 'Donor Engagement', 'heart', 'Engagement'],
  ['revenue', 'Revenue Impact', 'bar-chart', 'Fundraising Impact'],
];
export const channels = ['Email', 'SMS', 'Social'];
export type Row = Record<string, unknown>;
export interface Batch {
  giftKeys?: string[] | null;
  sms?: SmsCounts;
  mail?: import('./email-performance').MailEvidence;
  failed?: number | null;
  key: string;
  id: string;
  schedule: string;
  channel: string;
  name: string;
  type: string;
  campaign: string;
  time: number;
  status: string;
  messages: number | null;
  delivered: number | null;
  clicks: number | null;
  opens: number | null;
  donations: number | null;
  amounts: Record<string, number> | null;
  content: string;
  activity: Row[];
  issues: number | null;
  firstMessage?: string;
  segments?: number | null;
  smsQuery?: import('../crm/sms-insights.model').SmsInsightsQuery;
}
const count = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) && n >= 0 ? n : null);
export function total(values: (number | null)[]) {
  const known = values.filter((n): n is number => n !== null);
  return known.length ? known.reduce((a, b) => a + b, 0) : null;
}
export function money(rows: Batch[]) {
  const amounts: Record<string, number> = Object.create(null);
  if (!rows.some((r) => r.amounts)) return 'Unavailable';
  for (const row of rows)
    for (const [code, n] of Object.entries(row.amounts ?? {}))
      amounts[code] = (amounts[code] ?? 0) + n;
  return smsMoneyLabel(amounts);
}
export function emailBatch(r: Row): Batch {
  const id = String(r['id'] || ''),
    type = String(r['type'] || 'Unknown'),
    subject = String(r['subject'] || '');
  const issues = total([count(r['failed']), count(r['bounced'])]);
  return {
    key: 'Email/' + id,
    id,
    failed: count(r['failed']),
    schedule: ['schedule', 'outreach-schedule'].includes(type) ? String(r['source'] || '') : '',
    channel: 'Email',
    name: subject || 'Email',
    type,
    campaign: '',
    time: Date.parse(String(r['sent'])),
    status: issues ? 'Issues' : 'Sent',
    messages: count(r['messages']),
    delivered: count(r['delivered']),
    opens: count(r['opened']),
    issues,
    clicks: null,
    donations: null,
    amounts: null,
    content: subject,
    activity: [],
  };
}
export function smsBatch(r: Row, from: string, to: string, cutoff: string): Batch {
  const id = String(r['id'] || ''),
    messages = count(r['messages']),
    delivered = count(r['delivered']),
    issues = count(r['issues']);
  return {
    key: 'SMS/' + id,
    id,
    schedule: '',
    channel: 'SMS',
    sms: smsCounts(r),
    name: 'Text message',
    type: r['scheduled'] === true ? 'Scheduled' : 'Unknown',
    segments: count(r['segments']),
    campaign: String(r['campaign'] || ''),
    time: Date.parse(String(r['sent'])),
    status: issues ? 'Issues' : delivered === messages ? 'Delivered' : 'Accepted',
    messages,
    delivered,
    issues,
    opens: null,
    clicks: count(r['clicks']),
    donations: count(r['donations']),
    giftKeys: Array.isArray(r['gift_keys']) ? (r['gift_keys'] as string[]) : null,
    amounts: (r['amounts'] as Record<string, number>) ?? null,
    content: '',
    activity: [],
    firstMessage: String(r['first_message'] || ''),
    smsQuery: r['single']
      ? { message_id: id, outcome_before_utc: cutoff }
      : {
          from_utc: from,
          to_utc: to,
          outcome_before_utc: cutoff,
          batch_id: id,
          view: 'messages',
          limit: 100,
        },
  };
}
export function socialBatch(raw: Row): Batch {
  const r = normalizeSocialPost(raw),
    id = String(r['id'] || ''),
    content = String(r['content'] || ''),
    status = String(r['status']);
  const platforms = (r['platforms'] as string[]).join(', ');
  return {
    key: 'Social/' + id,
    id,
    schedule: '',
    channel: 'Social',
    name: content.slice(0, 65) || platforms || 'Social post',
    campaign: r['resource_type'] === 'campaign' ? String(r['resource_id'] || '') : '',
    time: Date.parse(
      String(
        r['published_date_utc'] || r['scheduled_date_utc'] || r['create_date'] || r['CreateDate'],
      ),
    ),
    type: r['scheduled_date_utc'] ? 'Scheduled' : 'Ad hoc',
    status,
    messages: 1,
    delivered: status === 'published' ? 1 : status === 'failed' ? 0 : null,
    clicks: null,
    opens: null,
    donations: null,
    amounts: null,
    content,
    issues: /fail|partial/.test(status) ? 1 : null,
    activity: (r['platforms'] as string[]).map((platform) => ({ platform, status: 'Unavailable' })),
  };
}
export function csv(rows: Row[]) {
  const fields = [...new Set(rows.flatMap((row) => Object.keys(row)))];
  const cell = (v: unknown) => {
    let s = String(v ?? '');
    if (/^[\s\uFEFF]*[=+@-]|^[\t\r\n]/.test(s)) s = "'" + s;
    return '"' + s.replaceAll('"', '""') + '"';
  };
  return [fields, ...rows.map((row) => fields.map((k) => row[k]))]
    .map((line) => line.map(cell).join(','))
    .join('\r\n');
}
export function samples(now: number): Batch[] {
  return Array.from({ length: 18 }, (_, i) => {
    const channel = channels[i % 3],
      id = 'Example-' + (1028 - i),
      time = now - (i * 1.5 + 0.1) * 86400000;
    const name = [
      'Year-end giving appeal',
      'Giving reminder',
      'Holiday fundraiser',
      'Volunteer thank you',
      'Community update',
      'Support our pantry',
    ][(i + Math.floor(i / 3)) % 6];
    const social = channel === 'Social',
      messages = social ? 3 : 30 + i,
      issues = i % 4 === 2 ? 1 : 0;
    const activity = Array.from({ length: messages }, (_, j) => ({
      id: social ? ['Facebook', 'Instagram', 'Threads'][j] : 'Example ' + (j + 1),
      status: j < issues ? 'Failed' : social ? 'Published' : 'Delivered',
    }));
    return {
      key: channel + '/' + id,
      id,
      schedule: 'SCH-' + (1028 - i),
      name,
      channel,
      time,
      type: i % 2 ? 'Scheduled' : 'Ad hoc',
      status: issues ? (messages > 1 ? 'Partial' : 'Failed') : 'Completed',
      campaign: i % 2 ? 'Winter appeal' : 'Community fund',
      messages,
      delivered: messages - issues,
      issues,
      clicks: 8 + i,
      opens: channel === 'Email' ? 16 + i : null,
      donations: 3,
      amounts: { USD: [2050, 750, 225][i % 3] + i * 2 },
      content: name + ' — Thank you for supporting our community.',
      activity,
    };
  });
}
