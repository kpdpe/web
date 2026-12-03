import { describe, it, expect } from 'vitest';
import {
  GivingOverview,
  validateGivingOverview,
  validateGivingInventory,
} from './giving-dashboard.model';

const summary: GivingOverview = {
  version: 1,
  kind: 'donation',
  runway: 'dev',
  read_at: '2026-10-14T00:00:00Z',
  total: 2,
  attention: 1,
  unknown_currency: 1,
  collection_matched: 1,
  collection_conflicts: 0,
  currencies: [
    { currency: 'USD', records: 1, recorded: 100, collected: 90, paid: null, outstanding: null },
  ],
  months: [],
  statuses: [
    { label: 'success', count: 1 },
    { label: 'failed', count: 1 },
  ],
  aging: [],
  recent: [],
  attention_items: [],
};
describe('Giving reporting contracts', () => {
  it('retains reported collection amounts separately from recorded amounts', () => {
    const result = validateGivingOverview(summary, 'donation');
    expect(result.currencies[0].collected).toBe(90);
    expect(result.currencies[0].recorded).toBe(100);
    expect(result.unknown_currency).toBe(1);
  });
  it('rejects mismatched status denominators', () =>
    expect(() => validateGivingOverview({ ...summary, total: 3 }, 'donation')).toThrow(
      'incomplete',
    ));
  it('rejects a pledge summary in the donation widget', () =>
    expect(() => validateGivingOverview({ ...summary, kind: 'pledge' }, 'donation')).toThrow());
  it('rejects old or missing reporting contracts', () =>
    expect(() => validateGivingOverview({ ...summary, version: 0 }, 'donation')).toThrow());
  it('rejects oversized pages', () =>
    expect(() =>
      validateGivingInventory(
        {
          version: 1,
          kind: 'donation',
          runway: 'dev',
          total: 100,
          page: 1,
          page_size: 101,
          items: [],
        },
        'donation',
      ),
    ).toThrow());
});
