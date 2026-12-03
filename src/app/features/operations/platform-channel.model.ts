import type { PlatformCampaign } from './platform-campaign.model';
import { campaignAttention } from './platform-campaign.model';
import { gridDateTimestamp } from '../../shared/ui/grid-date-sort';

export type Channel = 'campaign' | 'event' | 'store' | 'raffle' | 'auction' | 'class';

/** Common Operations read model; domain editors and financial calculations retain ownership. */
export interface PlatformChannelRecord extends Partial<PlatformCampaign> {
  readonly creation_source?: string;
  readonly record_id: string;
  readonly channel: Channel;
  readonly organization_id: string;
  readonly organization_name: string;
  readonly time_zone: string;
  readonly currency: string;
  readonly is_visible?: boolean;
  readonly location_name?: string;
  readonly requires_location?: boolean;
  readonly max_capacity?: number;
  readonly price?: number;
  readonly instructor?: string;
  readonly drawing_level?: string;
}

export interface PlatformChannelPage {
  readonly items: PlatformChannelRecord[];
  readonly next_cursor: string;
  readonly runway: string;
  readonly channel: Channel;
}

export const CHANNELS = {
  campaign: {
    path: 'campaigns',
    singular: 'Campaign',
    plural: 'Campaigns',
    icon: 'bi bi-megaphone',
    intent: 'Oversee campaigns and help organizations launch and maintain successful fundraising.',
    focus: 'Goals, donations, recurring giving, and teams',
    deadline: 'End Date',
  },
  event: {
    path: 'events',
    singular: 'Event',
    plural: 'Events',
    icon: 'bi bi-calendar-event',
    intent:
      'Help organizations prepare events, review schedules, and resolve registration support issues.',
    focus: 'Ticket setup, registration, capacity, and attendance',
    deadline: 'Event End',
  },
  store: {
    path: 'stores',
    singular: 'Store',
    plural: 'Stores',
    icon: 'bi bi-shop',
    intent:
      'Help organizations maintain their stores and coordinate product, inventory, and order support.',
    focus: 'Products, inventory, orders, and fulfillment',
    deadline: 'End Date',
  },
  raffle: {
    path: 'raffles',
    singular: 'Raffle',
    plural: 'Raffles',
    icon: 'bi bi-ticket-perforated',
    intent:
      'Review raffle readiness and drawing schedules, and help resolve ticket and prize support issues.',
    focus: 'Ticket setup, prizes, drawings, and winners',
    deadline: 'Drawing Date',
  },
  auction: {
    path: 'auctions',
    singular: 'Auction',
    plural: 'Auctions',
    icon: 'bi bi-hammer',
    intent:
      'Review auction readiness and coordinate support for items, bidding, winners, and settlement.',
    focus: 'Items, bidding, closing, and winner settlement',
    deadline: 'Event End',
  },
  class: {
    path: 'classes',
    singular: 'Class / Workshop',
    plural: 'Classes / Workshops',
    icon: 'bi bi-easel',
    intent:
      'Review class schedules and readiness, and help organizations resolve enrollment and session issues.',
    focus: 'Schedules, instructors, enrollment, and attendance',
    deadline: 'Schedule End',
  },
} as const;

export function campaignRecord(row: PlatformCampaign): PlatformChannelRecord {
  return { ...row, record_id: row.campaign_id, channel: 'campaign', is_visible: row.show_campaign };
}

export function validateChannelPage(
  page: PlatformChannelPage,
  channel: Channel,
): PlatformChannelPage {
  if (
    !page ||
    page.channel !== channel ||
    !Array.isArray(page.items) ||
    typeof page.next_cursor !== 'string' ||
    !page.runway
  ) {
    throw new Error('The channel service returned an incomplete response.');
  }
  for (const row of page.items) {
    if (
      !row.record_id ||
      !row.organization_id ||
      row.channel !== channel ||
      typeof row.currency !== 'string'
    ) {
      throw new Error('Channel or organization context is incomplete.');
    }
  }
  return page;
}

export function channelAttention(row: PlatformChannelRecord, now: number): string[] {
  if (row.channel === 'campaign') return campaignAttention(row as PlatformCampaign, now);
  const issues: string[] = [];
  if (!row.name?.trim() || !row.description?.trim()) issues.push('Missing channel information');
  if (!row.time_zone) issues.push('Organization time zone missing');
  if (!row.currency) issues.push('Organization currency missing');
  if (row.channel !== 'store' && gridDateTimestamp(row.start_date) === null)
    issues.push('Start date missing');
  if (
    row.channel === 'raffle' &&
    row.drawing_level !== 'prize' &&
    gridDateTimestamp(row.end_date) === null
  )
    issues.push('Drawing date missing');
  if (row.channel === 'class' && !row.instructor?.trim()) issues.push('Instructor missing');
  if (row.requires_location && !row.location_name?.trim())
    issues.push('Location details need review');
  const start = gridDateTimestamp(row.start_date);
  const end = gridDateTimestamp(row.end_date);
  if (start !== null && end !== null && end < start) issues.push('End date precedes start date');
  const created = gridDateTimestamp(row.create_date);
  if (row.status_state === 'created' && created !== null && now - created >= 30 * 86400000)
    issues.push('Created more than 30 days ago');
  return issues;
}
