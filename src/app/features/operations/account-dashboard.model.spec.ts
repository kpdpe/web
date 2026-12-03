import { describe, expect, it } from 'vitest';
import { validateAccountInventory, validateAccountOverview, AccountOverview } from './account-dashboard.model';

const overview: AccountOverview = {
  version: 1, runway: 'dev', as_of: '2026-10-14T12:00:00Z', total: 2, active: 1, onboarding: 1, attention: 1,
  plans: [{ label: 'grow', value: 1 }, { label: 'unknown', value: 1 }],
  stages: [{ label: 'In progress', value: 1 }, { label: 'Not recorded', value: 1 }],
  trends: [{ label: '2026-10', value: 2 }], attention_accounts: [], statuses: ['activated', 'onboarding'],
};
describe('Account reporting contracts', () => {
  it('accepts unknown plans without losing the denominator', () => expect(validateAccountOverview(overview)).toEqual(overview));
  it('rejects a missing aggregate instead of treating it as zero', () => expect(() => validateAccountOverview({ ...overview, active: undefined! })).toThrow('incomplete'));
  it('rejects unreconciled chart counts', () => expect(() => validateAccountOverview({ ...overview, plans: [{ label: 'grow', value: 1 }] })).toThrow('incomplete'));
  it('rejects negative and excess distinct counts', () => {
    expect(() => validateAccountOverview({ ...overview, attention: -1 })).toThrow();
    expect(() => validateAccountOverview({ ...overview, attention: 3 })).toThrow();
  });
  it('rejects the old directory response for the new bounded API', () => expect(() => validateAccountInventory({ items: [], next_cursor: '' } as never)).toThrow('version'));
  it('validates empty bounded pages', () => expect(validateAccountInventory({ version: 1, runway: 'dev', items: [], total: 0, page: 1, page_size: 20 }).total).toBe(0));
  it('rejects a cross-account identity in a page', () => expect(() => validateAccountInventory({ version: 1, runway: 'dev', items: [{ record_id: 'a', organization_id: 'b', profile_available: true }], total: 1, page: 1, page_size: 20 })).toThrow('context'));
});
