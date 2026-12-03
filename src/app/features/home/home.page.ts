import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { QueryParamPreservationService } from '../../core/query-params/query-param-preservation.service';
import { testimonials } from '../../data/marketing-content.model';
import { pricingPlans } from '../../data/pricing.model';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, ButtonModule],
  templateUrl: './home.page.html',
  styleUrl: './home.page.css',
})
export class HomePage {
  selectedBenefit = 0;
  readonly expandedStages: Record<string, boolean> = {
    'getting-started': false,
    'growing-fundraising': false,
    'scaling-operations': false,
  };

  selectBenefit(index: number): void {
    this.selectedBenefit = (index + 3) % 3;
  }

  readonly testimonials = testimonials;
  readonly steps = [
    {
      title: 'Tell us your goal',
      text: 'Share what you’re raising money for, who you want to reach, and what you hope to accomplish.',
      icon: 'bi bi-bullseye',
    },
    {
      title: 'Review your fundraiser',
      text: 'We help create your campaign, donation page, QR code, and outreach materials. You review and personalize everything.',
      icon: 'bi bi-card-checklist',
    },
    {
      title: 'Launch and grow',
      text: 'Publish, share with your community, track results, and improve what comes next.',
      icon: 'bi bi-rocket-takeoff',
    },
  ];
  readonly outcomeGroups = [
    {
      title: 'Raise money',
      text: 'Create campaigns, donation pages, recurring giving, events, sponsorships, auctions, raffles, classes, workshops, and stores.',
      icon: 'bi bi-heart-fill',
      tone: 'green',
      path: '/solutions',
      fragment: 'raise-money',
    },
    {
      title: 'Reach supporters',
      text: 'Connect through email, social media, SMS, QR codes, campaign updates, and personalized outreach.',
      icon: 'bi bi-megaphone-fill',
      tone: 'purple',
      path: '/solutions',
      fragment: 'reach-supporters',
    },
    {
      title: 'Manage relationships',
      text: 'Keep donors, members, volunteers, sponsors, transactions, receipts, and engagement history connected.',
      icon: 'bi bi-people-fill',
      tone: 'gold',
      path: '/solutions',
      fragment: 'manage-relationships',
    },
    {
      title: 'Learn and improve',
      text: 'See what is working through reporting, fundraising insights, and helpful recommendations.',
      icon: 'bi bi-bar-chart-fill',
      tone: 'pink',
      path: '/solutions',
      fragment: 'learn-improve',
    },
  ];
  readonly connectedGroups = [
    { label: 'Fundraise', icon: 'bi bi-heart-fill' },
    { label: 'Reach supporters', icon: 'bi bi-send-fill' },
    { label: 'Manage relationships', icon: 'bi bi-people-fill' },
    { label: 'Learn and improve', icon: 'bi bi-graph-up-arrow' },
  ];
  readonly plans = pricingPlans.map((plan) => ({
    name: plan.name,
    price: plan.annualMonthlyPrice ?? plan.monthlyPrice,
    note: plan.name === 'Start' ? 'Free forever' : (plan.annualBilling ?? ''),
  }));
  constructor(readonly query: QueryParamPreservationService) {}
}
