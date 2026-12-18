export interface CreationCount {
  channel: string;
  creation_source: string;
  count: number;
  previous_count: number;
  defaulted_count?: number;
  previous_defaulted_count?: number;
}
export interface ChannelCreationOverview {
  schema_version: number;
  months: number;
  read_at: string;
  calendar: string[];
  sources: CreationCount[];
  source_months: { channel: string; month: string; creation_source: string; count: number }[];
  fundraising: (CreationCount & { measure: string; currency: string; amount: number | null; previous_amount: number | null })[];
  coverage: { class_available: boolean; store_provenance_available: boolean; history_complete: boolean };
  quality: { organizations_using_pacific_fallback?: number; organizations_using_utc: number; conflicting_transactions: number; unattributed_transactions: number };
}

export function creationMetrics(rows: CreationCount[], previous = false) {
  const count = (row: CreationCount) => previous ? row.previous_count : row.count;
  const total = rows.reduce((sum, row) => sum + count(row), 0);
  const known = rows.filter(row => ['expert', 'ai_guided', 'ai_assistant_journey', 'legacy_unknown'].includes(row.creation_source))
    .reduce((sum, row) => sum + count(row), 0);
  const assisted = rows.filter(row => ['ai_guided', 'ai_assistant_journey'].includes(row.creation_source))
    .reduce((sum, row) => sum + count(row), 0);
  const defaulted = rows.reduce((sum, row) => sum + (row.creation_source === 'legacy_unknown'
    ? count(row) : (previous ? row.previous_defaulted_count : row.defaulted_count) ?? 0), 0);
  return { total, known, assisted, rate: known > defaulted ? assisted * 100 / known : null, coverage: total ? (known - defaulted) * 100 / total : null };
}

export function validateCreationOverview(value: ChannelCreationOverview): ChannelCreationOverview {
  if (value?.schema_version !== 1 || !Array.isArray(value.calendar) || !Array.isArray(value.sources) || !Array.isArray(value.source_months) ||
      !Array.isArray(value.fundraising) || typeof value.coverage?.class_available !== 'boolean' ||
      typeof value.coverage?.store_provenance_available !== 'boolean' || !value.quality ||
      value.sources.some(row => !Number.isFinite(row.count) || row.count < 0 || !Number.isFinite(row.previous_count) || row.previous_count < 0)) {
    throw new Error('The reporting service does not support channel creation metrics yet.');
  }
  return {
    ...value,
    sources: defaultExpertSources(value.sources, row => row.channel, ['count', 'previous_count', 'defaulted_count', 'previous_defaulted_count']),
    source_months: defaultExpertSources(value.source_months, row => `${row.channel}/${row.month}`, ['count']),
    fundraising: defaultExpertSources(value.fundraising, row => `${row.channel}/${row.measure}/${row.currency}`, ['count', 'previous_count', 'amount', 'previous_amount']),
  };
}

// Compatibility with deployed reports that still return historical sources as legacy_unknown.
export function defaultExpertSources<T extends { creation_source: string; count: number }>(
  rows: T[], group: (row: T) => string, sums: string[],
): T[] {
  const result = new Map<string, T>();
  for (const original of rows) {
    const row = { ...original };
    if (row.creation_source === 'legacy_unknown') {
      row.creation_source = 'expert';
      Object.assign(row, { defaulted_count: row.count, previous_defaulted_count: (row as unknown as CreationCount).previous_count ?? 0 });
    }
    const key = `${group(row)}/${row.creation_source}`;
    const existing = result.get(key);
    if (!existing) result.set(key, row);
    else {
      for (const field of sums) {
        const left = (existing as Record<string, unknown>)[field];
        const right = (row as Record<string, unknown>)[field];
        if (typeof left === 'number' || typeof right === 'number') {
          Object.assign(existing, { [field]: (typeof left === 'number' ? left : 0) + (typeof right === 'number' ? right : 0) });
        }
      }
    }
  }
  return [...result.values()];
}
