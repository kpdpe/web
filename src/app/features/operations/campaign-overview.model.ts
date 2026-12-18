export interface CampaignOverview {
  months: number;
  read_at: string;
  runway: string;
  calendar: string[];
  totals: { currency: string; donations: number; previous_donations: number; amount: number | null; previous_amount: number | null }[];
  volume: { month: string; record_type: string; currency: string; donations: number; amount: number | null }[];
  sources: { creation_source: string; count: number }[];
  source_months: { month: string; creation_source: string; count: number }[];
  general_fund_states: { status_state: string; count: number }[];
  general_funds_initialized: number;
  active_campaigns: number | null;
  active_general_funds: number;
  ai_assisted_rate: number | null;
  quality: { organizations_using_pacific_fallback?: number; organizations_using_utc?: number; organizations_without_timezone: number; conflicting_transactions: number; unattributed_transactions: number; unknown_currency_donations: number };
}

export const creationSources = [
  { key: 'expert', label: 'Expert', color: '#542488' },
  { key: 'ai_guided', label: 'AI Guided', color: '#1682f8' },
  { key: 'ai_assistant_journey', label: 'AI Assistant Journey', color: '#009b69' },
  { key: 'legacy_unknown', label: 'Legacy / Unknown', color: '#9b9eaa' },
];

export class CampaignOverviewResponseError extends Error {}

export function campaignOverviewErrorMessage(error: unknown): string {
  if (error instanceof CampaignOverviewResponseError) {
    return "The reporting service returned an unsupported or incomplete summary. An administrator needs to check the reporting service version. Refreshing alone may not resolve this.";
  }
  return "The reporting request failed. Refresh to try again.";
}

export function validateOverview(value: CampaignOverview, months: number): CampaignOverview {
  if (!value || value.months !== months || !value.runway || !value.read_at ||
      !Array.isArray(value.calendar) || !Array.isArray(value.totals) || !Array.isArray(value.volume) ||
      !Array.isArray(value.sources) || !Array.isArray(value.source_months) || !Array.isArray(value.general_fund_states) ||
      !value.quality || (value.active_campaigns !== null && !Number.isFinite(value.active_campaigns)) || !Number.isFinite(value.active_general_funds)) {
    throw new CampaignOverviewResponseError('Campaign reporting returned an incomplete response.');
  }
  return value;
}

export function periodChange(current: number, previous: number): string {
  if (!Number.isFinite(current) || !Number.isFinite(previous) || previous <= 0) return 'Prior-period comparison: N/A';
  const change = (current - previous) * 100 / previous;
  return (change >= 0 ? '+' : '') + change.toFixed(1) + '% vs prior period';
}
