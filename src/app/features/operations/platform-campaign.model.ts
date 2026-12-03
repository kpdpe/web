import { Campaign, CampaignTeam } from '../campaign/campaign.service';
import { gridDateTimestamp } from '../../shared/ui/grid-date-sort';

/** Adds platform context to the existing campaign contract; no duplicate editor model. */
export interface PlatformCampaign extends Campaign {
  readonly campaign_id: string;
  readonly organization_id: string;
  readonly organization_name: string;
  readonly time_zone: string;
  readonly currency: string;
  readonly received_amount: number;
  readonly percent_goal: number;
  readonly gifts: number;
  readonly updated_at?: string;
  readonly give_now_url?: string;
  readonly teams?: CampaignTeam[];
}

export interface PlatformCampaignPage {
  readonly items: PlatformCampaign[];
  readonly next_cursor: string;
  readonly runway: string;
}

export function validateCampaignPage(page: PlatformCampaignPage): PlatformCampaignPage {
  if (!page || !Array.isArray(page.items) || typeof page.next_cursor !== 'string' || !page.runway) {
    throw new Error('The campaign service returned an incomplete response.');
  }
  for (const row of page.items) {
    if (
      !row.campaign_id ||
      !row.organization_id ||
      !row.currency ||
      !Number.isFinite(row.received_amount) ||
      !Number.isFinite(row.percent_goal) ||
      !Number.isFinite(row.gifts)
    ) {
      throw new Error('Campaign financial or organization details are incomplete.');
    }
  }
  return page;
}

/** Operational checks only. Stored lifecycle status and financial totals are never recalculated. */
export function campaignAttention(row: PlatformCampaign, now: number): string[] {
  const issues: string[] = [];
  if (!row.name?.trim() || !row.description?.trim()) issues.push('Missing campaign information');
  if (!row.time_zone) issues.push('Organization time zone missing');
  if (row.has_target_goal && !(Number(row.goal_amount) > 0)) issues.push('Target goal missing');
  if (row.has_target_timeframe && (!row.start_date || !row.end_date))
    issues.push('Campaign dates missing');
  const created = gridDateTimestamp(row.create_date);
  if (row.status_state === 'created' && created !== null && now - created >= 30 * 86400000) {
    issues.push('Created more than 30 days ago');
  }
  return issues;
}

export { organizationDate, organizationDay } from '../../shared/ui/organization-date';
