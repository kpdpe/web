import { describe, it, expect } from 'vitest';
import { PromoTransaction, promoTotals, validatePromoPage } from './promo-dashboard.model';
const row: PromoTransaction = {
  id: 'tx',
  organization_id: 'org',
  organization: 'Test',
  date: '2026-01-01T00:00:00Z',
  channel: 'donate',
  status: 'success',
  currency: 'USD',
  original_fee: 20,
  discount_amount: 10,
  final_fee: 10,
  evidence: 'recorded',
  promo_id: 'promo',
  promo_code: 'HALF',
  benefit_start: null,
  benefit_end: null,
};
describe('Platform promo discount accounting', () => {
  it('totals recorded fee discounts, excluding refunds, pending and unknown history', () => {
    const totals = promoTotals([
      row,
      { ...row, id: 'refund', status: 'refunded' },
      { ...row, id: 'pending', status: 'pending' },
      { ...row, id: 'missing', original_fee: null, discount_amount: null, final_fee: null },
    ]);
    expect(totals).toEqual({
      original: 20,
      discount: 10,
      final: 10,
      transactions: 1,
      organizations: 1,
      unavailable: 1,
    });
  });
  it('rejects malformed or incomplete API results', () => {
    const page = {
      transactions: [row],
      benefits: [],
      as_of: '2026-10-12T00:00:00Z',
      time_zone: 'UTC',
      next_cursor: '',
      lookback_days: 365,
    };
    expect(validatePromoPage(page)).toBe(page);
    expect(() =>
      validatePromoPage({ ...page, transactions: [{ ...row, discount_amount: NaN }] }),
    ).toThrow();
    expect(() => validatePromoPage({ ...page, lookback_days: 30 })).toThrow();
  });
});
