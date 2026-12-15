export const givingFrequencies = [
  { value: 'onetime', label: 'One-time', description: 'A single donation' },
  { value: 'weekly', label: 'Weekly', description: 'Every week' },
  { value: 'bi-weekly', label: 'Every two weeks', description: 'Every 14 days' },
  { value: '1st and 16th', label: '1st and 16th', description: 'Twice a month' },
  { value: 'monthly', label: 'Monthly', description: 'Every month' },
  { value: 'annually', label: 'Annually', description: 'Every year' },
];

export interface DonationAmountConfiguration {
  id: string;
  amount: number | null;
  description: string;
  display_order: number;
}

export interface DonationIntervalConfiguration {
  interval: string;
  amounts: DonationAmountConfiguration[];
  default_amount_id: string | null;
  recommended_amount_id: string | null;
  allow_custom_amount: boolean;
}

export const intervalLabels: Record<string, string> = {
  onetime: 'One-time', monthly: 'Monthly', weekly: 'Weekly', 'bi-weekly': 'Every two weeks',
  '1st and 16th': '1st and 16th', annually: 'Annually', daily: 'Daily', quarterly: 'Quarterly',
};

/** Compare persisted values, independent of JSON property and collection order. */
export function intervalConfigurationsMatch(expected: unknown, actual: unknown): boolean {
  const canonical = (value: unknown): string | null => {
    if (!Array.isArray(value)) return null;
    const configurations = [];
    for (const configuration of value) {
      if (!configuration || typeof configuration.interval !== 'string' || !Array.isArray(configuration.amounts)) return null;
      if (configuration.amounts.some((amount: unknown) => !amount || typeof amount !== 'object')) return null;
      configurations.push({
        interval: configuration.interval,
        allow_custom_amount: configuration.allow_custom_amount ?? true,
        default_amount_id: configuration.default_amount_id ?? null,
        recommended_amount_id: configuration.recommended_amount_id ?? null,
        amounts: configuration.amounts.map((amount: DonationAmountConfiguration) => ({
          id: amount.id, amount: amount.amount, description: amount.description ?? '', display_order: amount.display_order,
        })).sort((left: DonationAmountConfiguration, right: DonationAmountConfiguration) => String(left.id).localeCompare(String(right.id))),
      });
    }
    return JSON.stringify(configurations.sort((left, right) => left.interval.localeCompare(right.interval)));
  };
  const submitted = canonical(expected);
  return submitted !== null && submitted === canonical(actual);
}

export function copyInterval(source: DonationIntervalConfiguration, interval: string): DonationIntervalConfiguration {
  const ids = new Map(source.amounts.map(amount => [amount.id, crypto.randomUUID()]));
  return {
    interval,
    amounts: source.amounts.map(amount => ({ ...amount, id: ids.get(amount.id)! })),
    default_amount_id: ids.get(source.default_amount_id ?? '') ?? null,
    recommended_amount_id: ids.get(source.recommended_amount_id ?? '') ?? null,
    allow_custom_amount: source.allow_custom_amount,
  };
}

/** Keep legacy amounts in the same frequency groups as Donation Intake and checkout. */
export function legacyAmountsForInterval(settings: Record<string, unknown>, interval: string): Record<string, unknown>[] {
  const amounts = Array.isArray(settings['predefined_amounts']) ? settings['predefined_amounts'] : [];
  return amounts.filter(item => {
    if (!item || typeof item !== 'object') return false;
    const monthly = String(item.frequency ?? '').trim() === 'monthly';
    return interval === 'monthly' ? monthly : !monthly;
  });
}

/** Mirrors the existing public monthly/non-monthly fallback without changing legacy gifts. */
export function legacyInterval(settings: Record<string, unknown>, interval: string): DonationIntervalConfiguration {
  const amounts: DonationAmountConfiguration[] = legacyAmountsForInterval(settings, interval)
    .map((item, index) => ({ id: crypto.randomUUID(), amount: Number(item['amount']),
      description: String(item['description'] ?? ''), display_order: index }));
  return { interval, amounts, default_amount_id: amounts[0]?.id ?? null, recommended_amount_id: null,
    allow_custom_amount: settings['allow_custom_donation'] !== false };
}

export function intervalErrors(configurations: DonationIntervalConfiguration[], enabled: string[], minimum: number,
  maximum: number, decimals: number): string[] {
  const errors: string[] = [];
  const frequencies = new Set<string>();
  for (const configuration of configurations) {
    const label = intervalLabels[configuration.interval] ?? configuration.interval;
    if (!intervalLabels[configuration.interval] || frequencies.has(configuration.interval)) errors.push('Intervals must be supported and unique.');
    frequencies.add(configuration.interval);
    if (configuration.amounts.length > maximum) errors.push(`${label} supports at most ${maximum} amounts.`);
    if (enabled.includes(configuration.interval) && !configuration.amounts.length && !configuration.allow_custom_amount)
      errors.push(`${label} requires at least one amount or custom donations.`);
    const ids = new Set<string>();
    const values = new Set<number>();
    const orders = new Set<number>();
    for (const row of configuration.amounts) {
      if (!row.id || ids.has(row.id)) errors.push(`${label} amount identifiers must be unique.`);
      ids.add(row.id);
      if (row.amount === null || !Number.isFinite(row.amount) || row.amount <= 0 || row.amount < minimum ||
          Number(row.amount.toFixed(decimals)) !== row.amount) errors.push(`${label} amounts must meet the minimum and currency precision.`);
      if (row.amount !== null && values.has(row.amount)) errors.push(`${label} amounts must be unique.`);
      if (row.amount !== null) values.add(row.amount);
      if (!Number.isInteger(row.display_order) || row.display_order < 0 || orders.has(row.display_order)) errors.push(`${label} amount order is invalid.`);
      orders.add(row.display_order);
      if (row.description.length > 1000) errors.push(`${label} descriptions support at most 1000 characters.`);
    }
    if (enabled.includes(configuration.interval) && configuration.amounts.length && !ids.has(configuration.default_amount_id ?? '')) errors.push(`${label} requires a default amount.`);
    if (configuration.recommended_amount_id && !ids.has(configuration.recommended_amount_id)) errors.push(`${label} recommended amount is invalid.`);
  }
  return errors;
}
