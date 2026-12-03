export type PlanName = 'Start' | 'Grow' | 'Impact';

export interface PlanFeature {
  readonly label: string;
  readonly start: string;
  readonly grow: string;
  readonly impact: string;
}

export interface PricingPlan {
  readonly name: PlanName;
  readonly monthlyPrice: number;
  readonly annualMonthlyPrice?: number;
  readonly annualBilling?: string;
  readonly badge: string;
  readonly summary: string;
  readonly cta: string;
  readonly tone: 'green' | 'purple' | 'orange';
  readonly highlights: readonly string[];
}

export interface AddOn {
  readonly name: string;
  readonly price: string;
  readonly start: string;
  readonly grow: string;
  readonly impact: string;
  readonly note: string;
}

export const pricingPlans: readonly PricingPlan[] = [
  {
    name: 'Start',
    monthlyPrice: 0,
    badge: 'Free Forever',
    summary: 'For nonprofits building their fundraising foundation.',
    cta: 'Get Started',
    tone: 'green',
    highlights: ['500 contacts', '500 emails per month', 'SMS: $10/month add-on', 'Core donation and peer-to-peer fundraising'],
  },
  {
    name: 'Grow',
    monthlyPrice: 113.85,
    annualMonthlyPrice: 99,
    annualBilling: 'Billed annually at $1,188',
    badge: 'Most Popular',
    summary: 'For fundraising programs ready to deepen donor engagement.',
    cta: 'Get Started',
    tone: 'purple',
    highlights: ['5,000 contacts', '5,000 emails per month', 'SMS: $10/month add-on', 'Unlimited fundraising channels'],
  },
  {
    name: 'Impact',
    monthlyPrice: 343.85,
    annualMonthlyPrice: 299,
    annualBilling: 'Billed annually at $3,588',
    badge: 'Enterprise Power',
    summary: 'Enterprise-grade fundraising with advanced insights and AI.',
    cta: 'Get Started',
    tone: 'orange',
    highlights: ['50,000+ contacts (expandable)', '50,000+ emails per month (expandable)', 'SMS: $10/month add-on', 'AI Assistant included'],
  },
];

export const pricingComparison: readonly PlanFeature[] = [
  { label: 'CRM Contacts', start: '500', grow: '5000+ (Expandable)', impact: '50,000+ (Expandable)' },
  { label: 'Emails / Month', start: '500', grow: '5000+ (Expandable)', impact: '50,000+ (Expandable)' },
  { label: 'Text Messages / Month (500 credits, no rollover)', start: '$10/mo add-on', grow: '$10/mo add-on', impact: '$10/mo add-on' },
  { label: 'Email Features', start: 'Basic Delivery Metrics', grow: 'Automated, Segmented, Scheduled', impact: 'AI-powered Assist + Advanced Automation' },
  {
    label: 'Fundraising Channels',
    start: 'Standard: Donations and peer-to-peer. Impact: Events, raffles, auctions, classes, shops.',
    grow: 'All Channels',
    impact: 'All Channels + Multichapter/Community Support',
  },
  { label: 'Reporting', start: 'Donation, Campaign, Donor Summaries', grow: 'Start + Donor Retention Reporting', impact: 'Advanced BI Analytics + Offline Export' },
  { label: 'Dashboards', start: 'Financial Overview', grow: 'Start + Operational Dashboards', impact: 'Advanced BI Dashboards' },
  { label: 'AI Features', start: 'Not included', grow: 'Not included', impact: 'AI Monitoring + AI Email Assist' },
  { label: 'White-label Branding', start: 'Not included', grow: 'Not included', impact: 'Included (Custom Domain, No GiveAnywhere Branding)' },
  { label: 'Multi-account Banking Support', start: 'Not included', grow: 'Not included', impact: 'Included (Multiple Bank Accounts Per Org/Campaign)' },
  { label: 'Support', start: '24x7 Standard', grow: '24x7 Priority support', impact: '24x7 Priority + Dedicated Success Manager' },
  {
    label: 'Platform Fee*',
    start: '2% per donation and 5% for other transactions',
    grow: '2% on all transactions',
    impact: '2% on all transactions',
  },
  {
    label: 'Donor Fee Cover*',
    start: 'Enabled optional; donor-covered gifts can cost your nonprofit $0.',
    grow: 'Enabled optional; donor-covered gifts can cost your nonprofit $0.',
    impact: 'Enabled optional; donor-covered gifts can cost your nonprofit $0.',
  },
];

export const addOns: readonly AddOn[] = [
  {
    name: 'Extra contacts',
    price: '$25 per additional 5,000',
    start: 'Available',
    grow: 'Available',
    impact: 'Available',
    note: 'Adds more CRM capacity as your supporter list grows beyond the contacts included in your plan.',
  },
  {
    name: 'Extra emails',
    price: '$15 per additional 5,000',
    start: 'Available',
    grow: 'Available',
    impact: '10,000 per increment',
    note: 'Adds more monthly email volume for campaign updates, donor follow-up, newsletters, and appeals.',
  },
  {
    name: 'Text Messaging',
    price: '$10 per month for 500 credits',
    start: 'Available add-on',
    grow: 'Available add-on',
    impact: 'Available add-on',
    note: 'Includes 500 SMS credits per month with no rollover. One SMS credit is one carrier segment; longer messages use multiple credits per recipient.',
  },
  {
    name: 'AI Assistant',
    price: '$79 per month',
    start: 'Available add-on',
    grow: 'Available add-on',
    impact: 'Included',
    note: 'Helps teams turn fundraising goals into campaign guidance, outreach ideas, and next-step recommendations.',
  },
  {
    name: 'Branding and Personalization',
    price: '$49 per month',
    start: 'Available add-on',
    grow: 'Available add-on',
    impact: 'Included',
    note: 'Adds more control over the giving experience so pages and supporter touchpoints better reflect your organization.',
  },
  {
    name: 'Business Intelligence Support',
    price: '$99 per month',
    start: 'Available add-on',
    grow: 'Available add-on',
    impact: 'Included',
    note: 'Supports deeper reporting needs for teams that want more visibility into campaign, donor, and fundraising performance.',
  },
  {
    name: 'Priority Support',
    price: '$99 per month',
    start: 'Available add-on',
    grow: 'Available add-on',
    impact: 'Included',
    note: 'Provides faster support attention for teams that need more hands-on help during active fundraising periods.',
  },
];

export const unresolvedPricingDecisions = [
  'The legacy Angular page says GiveAnywhere is funded by optional tips, while the approved subscription model uses paid Grow and Impact plans.',
  'The exact Start-plan transaction category rule needs confirmation because prior preview content listed 2% per donation and 5% for other transactions.',
  'The exact number of included Start fundraising channels should be confirmed against current production business rules.',
] as const;
