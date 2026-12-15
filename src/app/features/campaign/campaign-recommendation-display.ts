import { tierInterval } from './campaign-giving-policy';
import { recordArray, recordValue } from '../../shared/forms/value-conversion';
export type CampaignRecommendationValues = Record<string, unknown>;
export const CAMPAIGN_DRAWING = '/assets/management-console/campaign.webp';
export function campaignDrawing(campaign: CampaignRecommendationValues): string {
  return (
    [
      campaign['recommendation_drawing_url'],
      campaign['drawing_url'],
      recordValue(campaign['recommendation_drawing'])?.['image_url'],
    ]
      .map((value) => String(value ?? '').trim())
      .find(Boolean) || CAMPAIGN_DRAWING
  );
}
export function campaignTiers(
  campaign: CampaignRecommendationValues,
  frequency: string,
): readonly CampaignRecommendationValues[] {
  return recordArray(campaign['donation_tiers']).filter(tier => tierInterval(tier) === frequency);
}
export function campaignHasRecurring(campaign: CampaignRecommendationValues): boolean {
  return recordArray(campaign['donation_tiers']).some(tier => tierInterval(tier) !== 'onetime');
}
export function campaignGivingLabel(campaign: CampaignRecommendationValues): string {
  const once = campaignTiers(campaign, 'onetime').length > 0;
  if (!campaignHasRecurring(campaign)) return once ? 'One-Time Giving' : 'Choose Giving Options';
  const monthlyOnly = recordArray(campaign['donation_tiers']).every(tier =>
    ['monthly', 'onetime'].includes(tierInterval(tier)));
  return (once ? 'One-Time + ' : '') + (monthlyOnly ? 'Monthly Giving' : 'Recurring Giving');
}
export function campaignReasons(campaign: CampaignRecommendationValues): string[] {
  const reasons = campaign['recommendation_reasons'] ?? campaign['strategy_reasons'];
  return Array.isArray(reasons)
    ? reasons
        .map((reason) =>
          typeof reason === 'string'
            ? reason
            : String(recordValue(reason)?.['description'] || recordValue(reason)?.['reason'] || ''),
        )
        .filter(Boolean)
    : [];
}
