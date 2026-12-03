export interface PolicyReviewBaseline {
  organizationId: string;
  campaignId: string;
  defaultFrequency: unknown;
  recurringFrequencies: unknown;
  allowCustomDonation: unknown;
  minimumDonationAmount: unknown;
  predefinedAmounts: unknown;
}

export function preparePolicyDraft(baseline: PolicyReviewBaseline, mode: string, variantText: string, holdoutPercent: number) {
  const reject = (): never => { throw new Error('Use one-time giving with custom amounts, an explicit minimum, and one to five ascending amounts without descriptions.'); };
  const minor = (value: unknown): number => {
    if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0 ||
        Math.abs(value * 100 - Math.round(value * 100)) > 0.000001) return reject();
    const result = Math.round(value * 100);
    if (!Number.isSafeInteger(result) || result > 100000000) return reject();
    return result;
  };
  if (![baseline.organizationId, baseline.campaignId].every(value => /^[A-Za-z0-9_-]{1,128}$/.test(value)) ||
      baseline.defaultFrequency !== 'onetime' || !Array.isArray(baseline.recurringFrequencies) ||
      baseline.recurringFrequencies.length !== 1 || baseline.recurringFrequencies[0] !== 'onetime' ||
      baseline.allowCustomDonation !== true || !Array.isArray(baseline.predefinedAmounts) ||
      !['AA', 'RandomizedExperiment'].includes(mode)) reject();
  const minimum = minor(baseline.minimumDonationAmount);
  const amounts = (baseline.predefinedAmounts as Array<{ amount: unknown; description?: unknown }>).map(item => {
    if (!item || (item.description != null && (typeof item.description !== 'string' || item.description.trim()))) reject();
    return minor(item.amount);
  });
  const validAmounts = (values: number[]) => values.length >= 1 && values.length <= 5 &&
    values.every((value, index) => value >= minimum && (index === 0 || value > values[index - 1]));
  if (!validAmounts(amounts)) reject();
  let variant = [...amounts];
  if (mode === 'RandomizedExperiment') {
    const parts = variantText.split(',').map(value => value.trim());
    if (parts.some(value => !/^\d+(\.\d{1,2})?$/.test(value))) reject();
    variant = parts.map(value => minor(Number(value)));
    if (!validAmounts(variant)) reject();
  }
  const holdout = Math.round(holdoutPercent * 100);
  if (!Number.isFinite(holdoutPercent) || Math.abs(holdoutPercent * 100 - holdout) > 0.000001 || holdout < 100 || holdout > 5000) {
    throw new Error('Choose a holdout between 1% and 50%, with at most two decimal places.');
  }
  return {
    mode: 'donation_policy_draft', schema_version: 1,
    organization_id: baseline.organizationId, campaign_id: baseline.campaignId,
    proposed_mode: mode, currency_proposal: 'usd', minimum_minor: minimum, allow_custom_amount: true,
    baseline_source: 'current_editor_values', settings_fingerprint: null,
    approved: false, saved_to_server: false, serving_authorized: false, training_authorized: false,
    actions: [
      { id: 'control', presets_minor: amounts, probability_basis_points: holdout, holdout: true },
      { id: 'variant', presets_minor: variant, probability_basis_points: 10000 - holdout, holdout: false },
    ],
  };
}
