import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AccordionModule } from '@syncfusion/ej2-angular-navigations';
import { pricingFaqGroups } from './pricing-faqs';
import { QueryParamPreservationService } from '../../core/query-params/query-param-preservation.service';
import { addOns, pricingComparison, pricingPlans, PlanFeature, PlanName } from '../../data/pricing.model';

@Component({
  selector: 'app-pricing-page',
  imports: [RouterLink, ButtonModule, AccordionModule],
  templateUrl: './pricing.page.html',
  styleUrl: './pricing.page.css',
})
export class PricingPage {
  readonly addOns = addOns;
  readonly comparison = pricingComparison;
  readonly plans = pricingPlans;
  readonly planSummaries: Record<PlanName, string> = {
    Start: 'Bring your next fundraising idea to life.',
    Grow: 'Build lasting connections and keep your momentum going.',
    Impact: 'Bring your fundraising, people, and insights together.',
  };
  readonly planSupport: Record<PlanName, string> = {
    Start: '24×7 standard support',
    Grow: '24×7 priority support',
    Impact: 'Dedicated success manager',
  };
  readonly faqGroups = pricingFaqGroups;
  billingCycle: 'monthly' | 'annually' = 'annually';
  comparisonVisible = false;

  selectBillingCycle(cycle: 'monthly' | 'annually'): void {
    this.billingCycle = cycle;
  }

  featureForPlan(feature: PlanFeature, plan: PlanName): string {
    return feature[plan === 'Start' ? 'start' : plan === 'Grow' ? 'grow' : 'impact'];
  }

  planSignupParams(planName: string) {
    return this.query.merge({
      accountType: 'organization',
      subscription: planName.toLowerCase(),
      billing_frequency: this.billingCycle,
      billingCycle: this.billingCycle,
      plan: planName,
      plandetails: btoa(`${this.billingCycle === 'monthly' ? 'Monthly' : 'Annually'}-${planName}`),
    });
  }

  constructor(readonly query: QueryParamPreservationService) {}
}
