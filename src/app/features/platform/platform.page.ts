import { Component } from '@angular/core';
import { capabilities } from '../../data/marketing-content.model';

@Component({
  selector: 'app-platform-page',
  templateUrl: './platform.page.html',
  styleUrl: './platform.page.css',
})
export class PlatformPage {
  readonly capabilities = capabilities;
  readonly capabilitySections = [
    {
      id: 'reach-supporters',
      title: 'Reach supporters',
      description: 'Connect with your community through coordinated outreach and campaign updates.',
      details: [
        'Share your fundraiser through email, social media, SMS, and QR codes.',
        'Keep supporters informed with campaign updates and personalized outreach.',
      ],
    },
    {
      id: 'manage-relationships',
      title: 'Manage relationships',
      description: 'Keep your supporter relationships and engagement history connected.',
      details: [
        'Organize donors, members, volunteers, and sponsors in one place.',
        'Keep transactions, receipts, and engagement history connected to your supporters.',
      ],
    },
    {
      id: 'learn-improve',
      title: 'Learn and improve',
      description: 'Understand what worked and use the results to improve your next fundraiser.',
      details: [
        'Review giving, engagement, and supporter response through reporting and fundraising insights.',
        'Use helpful recommendations to plan what comes next.',
      ],
    },
  ];
  readonly loopSteps = [
    { title: 'Set Your Goal', text: 'Tell GiveAnywhere what you want to accomplish.' },
    {
      title: 'Share the Details',
      text: 'Add your audience, timing, fundraising needs, and other important details.',
    },
    {
      title: 'Get Recommendations',
      text: 'Suggest the campaign, giving path, channels, and next steps.',
    },
    {
      title: 'Review and Approve',
      text: 'Prepare the campaign, QR code, content, and outreach for your approval.',
    },
    { title: 'Measure Results', text: 'Review giving, engagement, and supporter response.' },
    { title: 'Improve What Comes Next', text: 'Use outcomes to improve the next recommendation.' },
  ];

  readonly examples = [
    {
      intent: '“We need to raise $25,000 for our youth program.”',
      recommendation: 'Start with a campaign and QR giving path.',
      output:
        'Campaign page, donation tiers, donor message, outreach checklist, and progress tracking.',
    },
    {
      intent: '“We need sponsors for our annual gala.”',
      recommendation: 'Create a sponsor-focused fundraising path.',
      output: 'Sponsorship levels, sponsor links, event giving, and follow-up workflow.',
    },
    {
      intent: '“We want to reconnect with donors who have not given this year.”',
      recommendation: 'Launch a donor re-engagement sequence.',
      output: 'Segmented outreach, giving links, campaign updates, and outcome reporting.',
    },
  ];
}
