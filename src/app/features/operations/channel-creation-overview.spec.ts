import { creationMetrics, validateCreationOverview, defaultExpertSources } from './channel-creation-overview.model';

describe('Channel creation metrics', () => {
  it('defaults historical sources to Expert while keeping actual tracking coverage separate', () => {
    const rows = [
      { channel: 'campaign', creation_source: 'ai_guided', count: 20, previous_count: 5 },
      { channel: 'event', creation_source: 'ai_assistant_journey', count: 10, previous_count: 5 },
      { channel: 'store', creation_source: 'expert', count: 30, previous_count: 10 },
      { channel: 'class', creation_source: 'legacy_unknown', count: 40, previous_count: 80 },
    ];
    expect(creationMetrics(rows)).toEqual({ total: 100, known: 100, assisted: 30, rate: 30, coverage: 60 });
    expect(creationMetrics(rows, true)).toEqual({ total: 100, known: 100, assisted: 10, rate: 10, coverage: 20 });
  });
  it('keeps the AI rate unavailable when no creation sources were recorded', () => {
    expect(creationMetrics([]).rate).toBeNull();
    expect(creationMetrics([{ channel: 'campaign', creation_source: 'legacy_unknown', count: 7, previous_count: 0 }]).rate).toBeNull();
    expect(creationMetrics([{ channel: 'store', creation_source: 'expert', count: 88, previous_count: 45, defaulted_count: 88, previous_defaulted_count: 45 }]).rate).toBeNull();
    expect(creationMetrics([{ channel: 'store', creation_source: 'expert', count: 88, previous_count: 45, defaulted_count: 88, previous_defaulted_count: 45 }], true).rate).toBeNull();
    expect(creationMetrics([{ channel: 'store', creation_source: 'expert', count: 2, previous_count: 0, defaulted_count: 0 }]).rate).toBe(0);
  });
  it('rejects old, incomplete, and invalid API summaries', () => {
    expect(() => validateCreationOverview({ items: [] } as any)).toThrow();
    expect(() => validateCreationOverview({ schema_version: 1, sources: [], source_months: [], fundraising: [] } as any)).toThrow();
  });
});

it('merges defaulted Expert rows without losing explicit AI sources or tracking coverage', () => {
  const rows = defaultExpertSources([
    { channel: 'campaign', creation_source: 'expert', count: 2, previous_count: 1 },
    { channel: 'campaign', creation_source: 'legacy_unknown', count: 5, previous_count: 4 },
    { channel: 'campaign', creation_source: 'ai_guided', count: 3, previous_count: 0 },
  ], row => row.channel, ['count', 'previous_count', 'defaulted_count', 'previous_defaulted_count']);
  expect(rows.length).toBe(2);
  expect(rows.find(row => row.creation_source === 'expert')?.count).toBe(7);
  expect(creationMetrics(rows)).toEqual({ total: 10, known: 10, assisted: 3, rate: 30, coverage: 50 });
});