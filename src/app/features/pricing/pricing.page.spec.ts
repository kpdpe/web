vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
import { PricingPage } from './pricing.page';
import { QueryParamPreservationService } from '../../core/query-params/query-param-preservation.service';

describe('Pricing source plan selection and responsive content', () => {
  const query = { merge: (extra: object) => ({ communityid: 'community-1', ref: 'referral-1', ...extra }) } as unknown as QueryParamPreservationService;
  it('preserves source encoded plan details alongside target aliases and referral context', () => {
    const page = new PricingPage(query);
    expect(page.planSignupParams('Grow')).toMatchObject({
      communityid: 'community-1', ref: 'referral-1', subscription: 'grow',
      billing_frequency: 'annually', plandetails: btoa('Annually-Grow'),
    });
    page.selectBillingCycle('monthly');
    expect(page.planSignupParams('Impact')).toMatchObject({
      billingCycle: 'monthly', plandetails: btoa('Monthly-Impact'),
    });
  });
  it('uses the same complete comparison data for mobile and desktop', () => {
    const page = new PricingPage(query);
    for (const row of page.comparison) {
      expect(page.featureForPlan(row, 'Start')).toBe(row.start);
      expect(page.featureForPlan(row, 'Grow')).toBe(row.grow);
      expect(page.featureForPlan(row, 'Impact')).toBe(row.impact);
    }
  });
  it('retains all sixteen source questions in five readable groups', () => {
    const page = new PricingPage(query);
    expect(page.faqGroups).toHaveLength(5);
    const questions = page.faqGroups.flatMap(group => group.questions);
    expect(questions).toHaveLength(16);
    expect(new Set(questions.map(item => item.question)).size).toBe(16);
    expect(questions.every(item => typeof item.answer === 'string' && item.answer.length > 30)).toBe(true);
  });
});
