import { describe, expect, it } from 'vitest';
import { CrmOverview, validateCrmOverview } from './crm-platform.model';

function report(): CrmOverview {
  return {
    version: 1, metrics_version: 1, total_contacts: 2, organizations: 1,
    types: [{ label: 'Donor', value: 2 }], top_organizations: [], read_at: '2026-10-25T12:00:00Z',
    donations: { count: 2, unmatched: 1, currencies: [{ currency: 'USD', amount: 10, count: 1 }, { currency: 'Unknown', amount: 20, count: 1 }] },
    active_donors: 1,
    email: { messages: 4, delivered: 3, engaged: 1, clicked: 0, failed: 1, rate: 33.33 },
    history: Array.from({ length: 12 }, (_, index) => ({ month: `2026-${String(index + 1).padStart(2, '0')}`, new_contacts: 0, donations: 0, donors: 0, delivered: 0, engaged: 0, currencies: [] })),
    coverage: { organizations_without_zone: 0, utc_fallback_organizations: 1, contacts_without_date: 0, donations_without_date: 0, emails_without_date: 0 },
  };
}

describe('CRM metrics response integrity', () => {
  it('keeps amounts with unknown currency separate and accepts a rounded engagement rate', () => {
    expect(validateCrmOverview(report()).donations?.currencies).toHaveLength(2);
  });
  it('uses null rather than zero percent when no messages were delivered', () => {
    const value = report();
    value.email = { messages: 1, delivered: 0, engaged: 0, clicked: 0, failed: 1, rate: null };
    expect(validateCrmOverview(value).email?.rate).toBeNull();
    value.email.rate = 0;
    expect(() => validateCrmOverview(value)).toThrow();
  });
  it('rejects impossible donors, email denominators and fabricated percentages', () => {
    const donors = report(); donors.active_donors = 3;
    const email = report(); email.email!.engaged = 4;
    const rate = report(); rate.email!.rate = 99;
    for (const value of [donors, email, rate]) expect(() => validateCrmOverview(value)).toThrow();
  });
  it('rejects missing currencies, duplicated currencies and nonfinite amounts', () => {
    const missing = report(); missing.donations!.currencies.pop();
    const duplicate = report(); duplicate.donations!.currencies[1].currency = 'USD';
    const invalid = report(); invalid.donations!.currencies[0].amount = Infinity;
    for (const value of [missing, duplicate, invalid]) expect(() => validateCrmOverview(value)).toThrow();
  });
  it('rejects unordered months and mismatched monthly donation totals', () => {
    const order = report(); order.history![1].month = order.history![0].month;
    const totals = report(); totals.history![0].donations = 1;
    for (const value of [order, totals]) expect(() => validateCrmOverview(value)).toThrow();
  });
  it('fails closed on a partially deployed metrics response', () => {
    const value = report(); delete value.coverage;
    expect(() => validateCrmOverview(value)).toThrow();
  });
});
