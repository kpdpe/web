import { pricingComparison, pricingPlans } from './pricing.model';

describe('pricing model', () => {
  it('matches the latest Web SMS add-on contract across all plans', () => {
    const smsRow = pricingComparison.find((row) => row.label === 'Text Messages / Month (500 credits, no rollover)');

    expect(smsRow).toEqual({
      label: 'Text Messages / Month (500 credits, no rollover)',
      start: '$10/mo add-on',
      grow: '$10/mo add-on',
      impact: '$10/mo add-on',
    });
  });

  it('keeps approved subscription plan foundations available to the pricing page', () => {
    expect(pricingPlans.map((plan) => plan.name)).toEqual(['Start', 'Grow', 'Impact']);
    expect(pricingPlans[0].monthlyPrice).toBe(0);
    expect(pricingPlans[1].monthlyPrice).toBe(113.85);
    expect(pricingPlans[1].annualMonthlyPrice).toBe(99);
    expect(pricingPlans[2].monthlyPrice).toBe(343.85);
    expect(pricingPlans[2].annualMonthlyPrice).toBe(299);
  });
});
