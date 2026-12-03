import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QueryParamPreservationService } from '../../core/query-params/query-param-preservation.service';

@Component({
  selector: 'app-partners-page',
  host: { class: 'partner-brand-page' },
  imports: [RouterLink],
  templateUrl: './partners.page.html',
  styleUrl: './partners.page.css',
})
export class PartnersPage {
  readonly partnerPromise = [
    {
      kicker: 'One Platform',
      title: 'One connected fundraising foundation',
      text: 'Campaigns, events, sponsorships, auctions, raffles, CRM, outreach, and insights work together.',
    },
    {
      kicker: 'One Login',
      title: 'Less software for nonprofit teams to learn',
      text: 'A simpler platform experience reduces friction for the organizations partners support.',
    },
    {
      kicker: 'One Trusted Partner',
      title: 'Real support behind the relationship',
      text: 'GiveAnywhere helps with onboarding, education, product questions, and practical next steps.',
    },
  ];

  readonly partnerSteps = [
    { title: 'Apply', text: 'Tell us about your organization and the nonprofits you serve.' },
    {
      title: 'Review fit',
      text: 'GiveAnywhere recommends the right partner path and confirms commercial details.',
    },
    {
      title: 'Launch together',
      text: 'Use onboarding, resources, and support to introduce GiveAnywhere confidently.',
    },
  ];

  constructor(readonly query: QueryParamPreservationService) {}
}
