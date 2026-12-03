import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QueryParamPreservationService } from '../../core/query-params/query-param-preservation.service';

@Component({
  selector: 'app-about-page',
  imports: [RouterLink],
  templateUrl: './about.page.html',
  styleUrl: './about.page.css',
})
export class AboutPage {
  readonly learningSteps = [
    {
      title: 'Intent',
      text: 'Start with a fundraising need, campaign idea, event, sponsor goal, or donor engagement challenge.',
    },
    {
      title: 'Action',
      text: 'Turn that goal into campaign pages, giving paths, outreach, QR codes, and launch steps.',
    },
    {
      title: 'Outcomes',
      text: 'Review donor response, channel performance, campaign progress, and giving activity.',
    },
    {
      title: 'Learning',
      text: 'Use what happened to make the next recommendation clearer and more relevant.',
    },
  ];

  readonly principles = [
    {
      title: 'Built for nonprofits',
      text: 'Purpose-built for nonprofit fundraising needs, not adapted from a generic payment or marketing tool.',
    },
    {
      title: 'Trusted and transparent',
      text: 'Clear pricing, straightforward communication, and real support so teams can plan with confidence.',
    },
    {
      title: 'Secure and reliable',
      text: 'A dependable foundation for campaigns, donor data, transactions, receipts, and supporter engagement.',
    },
    {
      title: 'One connected platform',
      text: 'Campaigns, events, giving, outreach, CRM, reporting, and supporter context work from the same fundraising foundation.',
    },
    {
      title: 'AI-guided execution',
      text: 'GiveAnywhere helps turn a nonprofit goal into practical next steps that teams can review, approve, launch, and improve.',
    },
    {
      title: 'Built to grow with teams',
      text: 'Start with a simple fundraiser, then add sponsors, auctions, raffles, classes, workshops, store items, and more outreach as needs expand.',
    },
  ];

  constructor(readonly query: QueryParamPreservationService) {}
}
