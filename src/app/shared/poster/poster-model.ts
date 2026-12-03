import { FundraisingDetails, posterIdentity, posterPlainText, campaignFinances } from './fundraising-poster';
import type { GeneralFundIdentity } from './general-fund-poster';
import { classDayName } from '../../features/class/class-schedule';
import { channelShareLink } from '../channel-share-link';
import { defaultChannelImage, recommendationImageUrl } from '../image-field/recommendation-image-policy';
import { formatEventTime, organizationTimeZone } from '../../features/event/event-time-zone';

export type PosterChannel = 'campaign' | 'event' | 'store' | 'raffle' | 'auction' | 'workshop';
export type PosterStyle = 'photo' | 'minimal' | 'color';
export type PosterFormat = 'letter' | 'a4' | 'portrait' | 'square' | 'story';
export const POSTER_FORMATS = {
  letter: { label: 'US Letter PDF', width: 1700, height: 2200, mm: [215.9, 279.4] },
  a4: { label: 'A4 PDF', width: 1654, height: 2339, mm: [210, 297] },
  portrait: { label: 'Instagram Portrait PNG', width: 1080, height: 1350, mm: null },
  square: { label: 'Square Social PNG', width: 1080, height: 1080, mm: null },
  story: { label: 'Story PNG', width: 1080, height: 1920, mm: null },
} as const;
export interface PosterDocument {
  generalFund?: GeneralFundIdentity;
  fundraising?: FundraisingDetails;
  channel: PosterChannel;
  id: string;
  organizationId: string;
  organization: string;
  logo: string;
  color: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  image: string;
  defaultImage: string;
  url: string;
  published: boolean;
  cta: string;
}
export interface PosterSettings {
  showOrganizationLogo?: boolean;
  showWebsite?: boolean;
  style: PosterStyle;
  format: PosterFormat;
  showImage: boolean;
  grayscale: boolean;
  inkSaver: boolean;
  showQr: boolean;
  showBranding: boolean;
}
export const DEFAULT_POSTER_SETTINGS: PosterSettings = {
  style: 'photo', format: 'letter', showImage: true, grayscale: false,
  inkSaver: true, showQr: true, showBranding: true,
};
export const POSTER_CTA: Record<PosterChannel, string> = {
  campaign: 'Scan to donate', event: 'Scan for tickets and registration', store: 'Scan to shop',
  raffle: 'Scan to enter', auction: 'Scan to bid', workshop: 'Scan to register',
};
type Values = Record<string, any>;
function text(...values: unknown[]): string {
  return String(values.find(value => typeof value === 'string' && value.trim()) || '').trim();
}
export function posterAsset(value: unknown): string {
  const url = String(value || '').trim();
  if (/^\/assets\//.test(url)) return url;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && !parsed.username && !parsed.password ? parsed.href : '';
  } catch { return ''; }
}
/** Accept only existing short-link records; never derive a destination from a channel ID. */
export function createPoster(channel: PosterChannel, id: string, organizationId: string,
  record: Values, profile: Values, draft = false): PosterDocument {
  const owner = text(record['organization_id'], record['owner_account_id'], record['account_id'], record['owner_id']);
  if (owner && owner !== organizationId) throw new Error('This channel belongs to another organization.');
  const url = channelShareLink({ ...record, tiny_url_code: record['tiny_url_code'] || record['tiny_url_short_code'] });
  const state = text(record['status_state'], record['publication_status']).toLowerCase();
  const published = record['open'] !== false && record['display'] !== false && record['is_published'] !== false && record['published'] !== false && !draft && !['draft', 'unpublished'].includes(state) && !!url;
  const zone = organizationTimeZone(profile) || text(record['organization_time_zone'], record['time_zone'], record['schedule']?.time_zone);
  const details: string[] = [];
  const add = (label: string, value: unknown) => {
    if (value !== undefined && value !== null && String(value).trim()) details.push(`${label}: ${String(value).trim()}`);
  };
  const date = (label: string, value: unknown) => {
    if (!value) return;
    try {
      if (!zone) throw new Error();
      new Intl.DateTimeFormat('en-US', { timeZone: zone });
      const formatted = formatEventTime(value, zone);
      if (formatted !== '—') add(label, formatted.replace(', ', ' / ').replace(/ ([^ ]+)$/, ' ($1)'));
    } catch { add(label, 'Organization time zone unavailable'); }
  };
  if (channel === 'event') date('When', record['event_datetime'] || record['start_date'] || record['event_date']);
  if (channel === 'auction') {
    date('Bidding opens', record['start_date']); date('Bidding closes', record['end_date']);
    add('Featured item', record['featured_item']?.name || record['item_name']);
  }
  if (channel === 'raffle') {
    date('Drawing', record['drawing_date']);
    add('Featured prize', record['featured_prize']?.name || record['prize_name']);
  }
  if (channel === 'workshop') {
    date('First Session', record['start_date'] || record['workshop_date']);
    // Preserve the existing scheduler's description; do not invent a second RRULE interpreter.
    add('Schedule', record['schedule_summary'] || describePosterSchedule(record['schedule'], zone));
    add('Sessions', record['session_count']);
    add('Capacity', record['capacity'] ?? record['max_capacity']);
  }
  if (['event', 'workshop', 'store'].includes(channel)) {
    const location = record['location'];
    add('Location', typeof location === 'string' ? location : location?.name || record['location_name']);
  }
  const price = record['price_per_session'] ?? record['registration_price'] ?? record['ticket_price'] ?? (channel === 'workshop' ? record['price'] : undefined);
  if (price !== undefined && price !== null && Number.isFinite(Number(price))) {
    const currency = text(record['currency']) || 'USD';
    try { add(channel === 'workshop' ? 'Per session' : 'Price', new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(Number(price))); }
    catch { /* Invalid currency data must not be presented as a different currency. */ }
  }
  const defaultImage = defaultChannelImage(channel);
  return {
    channel, id, organizationId, published, url,
    ...(channel === 'campaign' ? { fundraising: {
      identity: posterIdentity(profile), ...campaignFinances(record),
      deadline: record['has_target_timeframe'] !== false && record['end_date']
        ? (/^\d{1,2}\/\d{1,2}\/\d{4}$|^\d{4}-\d{2}-\d{2}$/.test(record['end_date']) ? record['end_date'] : zone ? formatEventTime(record['end_date'], zone) : '') : '',
    } } : {}),
    organization: text(profile['display_name'], profile['organization_name'], profile['name']),
    logo: posterAsset(profile['logo_image_url'] || profile['logo_url'] || profile['organization_logo']),
    color: /^#[a-f0-9]{6}$/i.test(profile['primary_color'] || '') ? profile['primary_color'] : '#542488',
    title: text(record['name'], record['title'], record[channel + '_name'], record['class_name'], record['campaign']),
    subtitle: text(record['tagline'], record['headline']),
    description: channel === 'campaign' ? posterPlainText(text(record['description'])) : text(record['description'], record['mission'], record['recommendation']),
    details, defaultImage,
    image: posterAsset(record['image_url'] || record['imageurl']) || posterAsset(recommendationImageUrl(record)) || defaultImage,
    cta: POSTER_CTA[channel],
  };
}

/** Describe the persisted iCalendar rule; occurrence expansion remains backend-owned. */
export function describePosterSchedule(schedule: Values | undefined, timeZone = ''): string {
  if (!schedule) return '';
  const rule: Record<string, string> = Object.fromEntries(String(schedule['recurrence_rule'] || '').replace(/^RRULE:/i, '').split(';').filter(Boolean).map(part => part.split('=')));
  const frequency = String(rule['FREQ'] || schedule['frequency'] || '').toLowerCase();
  if (frequency === 'onetime') return 'One-time class';
  const unit: Record<string, string> = { daily: 'day', weekly: 'week', monthly: 'month', yearly: 'year' };
  if (!unit[frequency]) return '';
  const interval = Number(rule['INTERVAL'] || schedule['interval'] || 1);
  if (!Number.isInteger(interval) || interval < 1) return '';
  let description = 'Every ' + (interval === 1 ? '' : interval + ' ') + unit[frequency] + (interval === 1 ? '' : 's');
  const weekdays: Record<string, string> = { MO: 'Monday', TU: 'Tuesday', WE: 'Wednesday', TH: 'Thursday', FR: 'Friday', SA: 'Saturday', SU: 'Sunday' };
  const days: string[] = rule['BYDAY'] ? rule['BYDAY'].split(',').map(value => {
    const match = /^(-?\d+)?(MO|TU|WE|TH|FR|SA|SU)$/.exec(value);
    if (!match) return '';
    const ordinal: Record<string, string> = { '1': 'first', '2': 'second', '3': 'third', '4': 'fourth', '5': 'fifth', '-1': 'last' };
    return (match[1] ? (ordinal[match[1]] || match[1]) + ' ' : '') + weekdays[match[2]];
  }) : (schedule['by_day'] || []).map(classDayName);
  if (days.filter(Boolean).length) description += ' on ' + days.filter(Boolean).join(', ');
  const monthDays = rule['BYMONTHDAY'] || (schedule['by_month_day'] || []).join(',');
  if (monthDays) description += ' on ' + String(monthDays).split(',').map(day => day === '-1' ? 'the last day' : 'day ' + day).join(', ');
  const position = rule['BYSETPOS'] || schedule['by_position'];
  if (position) description += ' (' + (String(position) === '-1' ? 'last occurrence' : 'occurrence ' + position) + ')';
  const count = Number(rule['COUNT'] || (!rule['FREQ'] ? schedule['count'] : undefined));
  if (Number.isInteger(count) && count > 0) description += ' · ' + count + ' sessions';
  if (rule['UNTIL']) {
    const match = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/.exec(rule['UNTIL']);
    const zone = timeZone || schedule['time_zone'];
    if (match && zone) {
      const iso = match[1] + '-' + match[2] + '-' + match[3] + 'T' + match[4] + ':' + match[5] + ':' + match[6] + 'Z';
      description += ' · until ' + formatEventTime(iso, zone);
    }
  }
  return description;
}
