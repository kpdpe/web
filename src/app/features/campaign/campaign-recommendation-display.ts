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
  return recordArray(campaign['donation_tiers']).filter((tier) => {
    const value = String(tier['frequency'] ?? 'onetime')
      .toLowerCase()
      .replace(/[_-]/g, '');
    return frequency === 'monthly' ? value === 'monthly' : value === 'onetime';
  });
}
export function campaignGivingLabel(campaign: CampaignRecommendationValues): string {
  const monthly = campaignTiers(campaign, 'monthly').length > 0;
  const once = campaignTiers(campaign, 'onetime').length > 0;
  return monthly && once
    ? 'One-Time + Monthly Giving'
    : monthly
      ? 'Monthly Giving'
      : once
        ? 'One-Time Giving'
        : 'Choose Giving Options';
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
