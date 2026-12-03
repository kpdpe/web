export interface BasicCard {
  readonly title: string;
  readonly text: string;
}

export interface Testimonial {
  readonly name: string;
  readonly role: string;
  readonly image: string;
  readonly quote: string;
  readonly highlight: string;
  readonly detail: string;
}

export interface ResourceItem {
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly date: string;
  readonly author: string;
  readonly summary: string;
  readonly image: string;
  readonly body: string;
}

export interface SpotlightProfile {
  readonly name: string;
  readonly sector: string;
  readonly location: string;
  readonly image: string;
  readonly summary: string;
  readonly exampleNeed: string;
  readonly supporters: number;
  readonly raised: string;
  readonly goal: string;
  readonly progress: number;
}

export const capabilities: readonly string[] = [
  'Campaigns and donation pages',
  'Events and ticketing',
  'Sponsorships',
  'Auctions and raffles',
  'Classes and workshops',
  'Store and merchandise',
  'CRM and supporter management',
  'Email, social, and SMS outreach',
  'Reporting and fundraising insights',
];

export const nonprofitStages: readonly BasicCard[] = [
  {
    title: 'Getting started',
    text: 'Launch without a website, IT resources, or a complicated software stack.',
  },
  {
    title: 'Growing fundraising',
    text: 'Add campaigns, events, sponsorships, auctions, raffles, and outreach while keeping supporters connected.',
  },
  {
    title: 'Scaling operations',
    text: 'Reduce IT overhead, consolidate tools, simplify operations, and give teams one fundraising foundation.',
  },
];

export const testimonials: readonly Testimonial[] = [
  {
    name: 'Regina Lee',
    role: 'Accounting Manager at Newsong Church',
    image: '/assets/testimonials/client-1.png',
    quote:
      'We have been using GiveAnywhere with QR codes for our lunch ministry and coffee ministry. They make it easy to receive payments and donations. GiveAnywhere is attentive and prompt with all our questions and needs.',
    highlight: 'QR giving',
    detail: 'Lunch and coffee ministry donations',
  },
  {
    name: 'Nohealani Casperson',
    role: 'Fundraising Director / Team Leader at Magic House',
    image: '/assets/testimonials/Nohealani.png',
    quote:
      'We raised $25k in 45 days to purchase a van for our ministry using GiveAnywhere. Their platform is very flexible and allowed our sponsor to use tracking codes for volunteer fundraising team captains.',
    highlight: '$25k',
    detail: 'Raised in 45 days',
  },
  {
    name: 'Faith Villanueva',
    role: 'Fundraising Administrator at Journey 60',
    image: '/assets/testimonials/Faith.png',
    quote:
      'We had specific needs for tracking and record keeping. GiveAnywhere helped us see not only who the donor was, but which member the donor was affiliated with.',
    highlight: 'Tracking',
    detail: 'Member-level fundraiser visibility',
  },
];

export const resources: readonly ResourceItem[] = [
  {
    slug: 'fundraising-should-start-with-your-mission-not-your-software',
    title: 'Fundraising Should Start With Your Mission, Not Your Software',
    category: 'AI & Fundraising',
    date: 'May 12, 2026',
    author: 'GiveAnywhere Team',
    summary: 'Why fundraising technology should begin with the goal a nonprofit wants to accomplish.',
    image: '/assets/cover-img.jpeg',
    body:
      'Nonprofit leaders rarely begin with a feature checklist. They begin with a mission, a budget gap, an event, or a community need. GiveAnywhere starts from that intent and helps turn it into a practical fundraising path.',
  },
  {
    slug: 'hidden-cost-of-a-fragmented-fundraising-stack',
    title: 'The Hidden Cost of a Fragmented Fundraising Stack',
    category: 'Guides',
    date: 'May 21, 2026',
    author: 'GiveAnywhere Team',
    summary: 'Why separate campaign, event, email, QR, and reporting tools create overhead for growing nonprofits.',
    image: '/assets/fundraising-frankenstein-ecosystem-v2.png',
    body:
      'Fragmented systems slow down small teams because supporter data, campaign context, and reporting all live in different places. A connected approach helps teams spend less time reconciling tools and more time engaging donors.',
  },
  {
    slug: 'your-first-online-fundraiser',
    title: 'Your First Online Fundraiser',
    category: 'Fundraising Tips',
    date: 'June 4, 2026',
    author: 'GiveAnywhere Team',
    summary: 'A starter guide for new nonprofits that need a campaign, QR code, contact capture, and donor follow-up.',
    image: '/assets/img-111.png',
    body:
      'A first campaign should be simple: define the goal, explain the need, make giving easy, collect supporter information, and send useful updates.',
  },
  {
    slug: 'giveanywhere-monthly',
    title: 'GiveAnywhere Monthly',
    category: 'Newsletters',
    date: 'July 1, 2026',
    author: 'GiveAnywhere Team',
    summary: 'A monthly roundup of fundraising playbooks, nonprofit spotlights, AI-native product thinking, and partner resources.',
    image: '/assets/image-68.png',
    body:
      'GiveAnywhere Monthly is a publishing lane for nonprofit operators, executive directors, board members, and partners who want practical fundraising guidance.',
  },
];

export const spotlightProfiles: readonly SpotlightProfile[] = [
  {
    name: 'Creating Justice LA',
    sector: 'Community Services',
    location: 'Los Angeles, CA',
    image: '/assets/cover-img.jpeg',
    summary: 'Community support programs connecting fundraising campaigns, practical outreach, and donor engagement.',
    exampleNeed: 'Community care campaign',
    supporters: 142,
    raised: '$18,420',
    goal: '$25,000',
    progress: 74,
  },
  {
    name: 'Newsong Church',
    sector: 'Faith & Community',
    location: 'Southern California',
    image: '/assets/testimonials/client-1.png',
    summary: 'QR-code giving experiences that help ministry teams receive support in everyday community settings.',
    exampleNeed: 'QR giving for ministry donations',
    supporters: 91,
    raised: '$9,430',
    goal: '$15,000',
    progress: 63,
  },
  {
    name: 'Magic House',
    sector: 'Youth & Family Support',
    location: 'Hawaii',
    image: '/assets/testimonials/Nohealani.png',
    summary: 'Sponsor-supported fundraising with tracking codes and team captain visibility.',
    exampleNeed: 'Van purchase fundraiser',
    supporters: 218,
    raised: '$31,200',
    goal: '$40,000',
    progress: 78,
  },
  {
    name: 'Journey 60',
    sector: 'Community Fundraising',
    location: 'United States',
    image: '/assets/testimonials/Faith.png',
    summary: 'Member-level tracking to understand donor relationships and fundraising momentum.',
    exampleNeed: 'Member fundraising visibility',
    supporters: 506,
    raised: '$82,750',
    goal: '$100,000',
    progress: 83,
  },
];
