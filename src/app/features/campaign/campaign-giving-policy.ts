import { intervalLabels } from '../../shared/intake-editor/donation-intervals';
import type { GivingModel } from './campaign-giving.component';

// Use the intake labels for existing tiers, including legacy daily and quarterly records.
export const campaignIntervals = Object.keys(intervalLabels);
const normalize = (value: string) => value.trim().toLowerCase().replace(/[_ -]/g, '');
const intervals = new Map(campaignIntervals.map(value => [normalize(value), value]));

export function tierInterval(tier: unknown): string {
  const raw = tier && typeof tier === 'object' ? (tier as Record<string, unknown>)['frequency'] : null;
  const value = String(raw ?? '').trim();
  return intervals.get(normalize(value)) ?? (value || 'onetime');
}

export function includesTier(model: GivingModel, tier: unknown): boolean {
  return model === 'both' || (model === 'one_time') === (tierInterval(tier) === 'onetime');
}

// Use explicit religious context, not generic words such as hope, mission, or giving.
export function isReligiousGivingContext(values: readonly unknown[]): boolean {
  return values.some(value => typeof value === 'string' &&
    /\b(religious|religion|faith[- ]based|church|churches|mosque|synagogue|parish|worship|ministry|ministries|tithes?|tithing|buddhist|hindu|sikh|christian|islamic|jewish)\b/i.test(value));
}
