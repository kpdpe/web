import { copyInterval, intervalConfigurationsMatch, intervalErrors, legacyInterval } from './donation-intervals';

describe('interval amount configuration', () => {
  it('compares intervals and amounts by identity while preserving display order values', () => {
    const first = legacyInterval({ predefined_amounts: [{ amount: 2 }, { amount: 5 }] }, 'onetime');
    const second = copyInterval(first, 'weekly');
    const returned = structuredClone([second, first]);
    returned.forEach(configuration => configuration.amounts.reverse());
    expect(intervalConfigurationsMatch([first, second], returned)).toBe(true);
    returned[0].amounts[0].display_order = 9;
    expect(intervalConfigurationsMatch([first, second], returned)).toBe(false);
    expect(intervalConfigurationsMatch([first, second], [first])).toBe(false);
    expect(intervalConfigurationsMatch([first], null)).toBe(false);
  });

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
