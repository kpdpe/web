import { copyInterval, intervalErrors, legacyInterval } from './donation-intervals';

describe('interval amount configuration', () => {
  it('copies relationships with fresh IDs and independent objects', () => {
    const original = legacyInterval({ predefined_amounts: [{ amount: 55, description: 'Existing text' }] }, 'onetime');
    original.recommended_amount_id = original.default_amount_id;
    const copied = copyInterval(original, 'monthly');
    expect(copied.amounts[0].id).not.toBe(original.amounts[0].id);
    expect(copied.default_amount_id).toBe(copied.amounts[0].id);
    expect(copied.recommended_amount_id).toBe(copied.default_amount_id);
    copied.amounts[0].description = 'Edited';
    expect(original.amounts[0].description).toBe('Existing text');
  });
  it('preserves the actual legacy frequency filtering', () => {
    const settings = { predefined_amounts: [{ amount: 55 }, { amount: 25, frequency: 'monthly' }] };
    expect(legacyInterval(settings, 'quarterly').amounts.map(row => row.amount)).toEqual([55]);
    expect(legacyInterval(settings, 'monthly').amounts.map(row => row.amount)).toEqual([25]);
  });
  it('permits explicit custom-only but rejects unusable intervals', () => {
    const configuration = legacyInterval({}, 'monthly');
    expect(intervalErrors([configuration], ['monthly'], 1, 20, 2)).toEqual([]);
    configuration.allow_custom_amount = false;
    expect(intervalErrors([configuration], ['monthly'], 1, 20, 2)).toContain('Monthly requires at least one amount or custom donations.');
  });
  it('rejects duplicate values and excess precision', () => {
    const configuration = legacyInterval({ predefined_amounts: [{ amount: 1.005 }, { amount: 1.005 }] }, 'onetime');
    expect(intervalErrors([configuration], ['onetime'], 1, 20, 2).length).toBeGreaterThan(0);
  });
});
