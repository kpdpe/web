export const creationSources = [
    { key: 'expert', label: 'Expert', color: '#542488' },
    { key: 'ai_guided', label: 'AI Guided', color: '#1682f8' },
    { key: 'ai_assistant_journey', label: 'AI Assistant Journey', color: '#009b69' },
    { key: 'legacy_unknown', label: 'Legacy / Unknown', color: '#9b9eaa' },
];
export class CampaignOverviewResponseError extends Error {
}
export function campaignOverviewErrorMessage(error) {
    if (error instanceof CampaignOverviewResponseError) {
        return "The reporting service returned an unsupported or incomplete summary. An administrator needs to check the reporting service version. Refreshing alone may not resolve this.";
    }
    return "The reporting request failed. Refresh to try again.";
}
export function validateOverview(value, months) {
    if (!value || value.months !== months || !value.runway || !value.read_at ||
        !Array.isArray(value.calendar) || !Array.isArray(value.totals) || !Array.isArray(value.volume) ||
        !Array.isArray(value.sources) || !Array.isArray(value.source_months) || !Array.isArray(value.general_fund_states) ||
        !value.quality || (value.active_campaigns !== null && !Number.isFinite(value.active_campaigns)) || !Number.isFinite(value.active_general_funds)) {
        throw new CampaignOverviewResponseError('Campaign reporting returned an incomplete response.');
    }
    return value;
}
export function periodChange(current, previous) {
    if (!Number.isFinite(current) || !Number.isFinite(previous) || previous <= 0)
        return 'Prior-period comparison: N/A';
    const change = (current - previous) * 100 / previous;
    return (change >= 0 ? '+' : '') + change.toFixed(1) + '% vs prior period';
}
