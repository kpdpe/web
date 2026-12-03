import { individualAuthGuard } from '../../core/auth/auth.guard';
// Module-owned routes; public URL prefix is mounted in app.routes.ts.
export const routes = [
    {
        path: '',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./individual-web-repo.pages').then((m) => m.IndividualDashboardComponent),
        title: 'Individual Console | GiveAnywhere',
    },
    {
        path: 'individualdonor',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./individual-web-repo.pages').then((m) => m.IndividualDonateComponent),
        title: 'Find & Give | GiveAnywhere',
    },
    {
        path: 'individualtrackdonation',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./individual-web-repo.pages').then((m) => m.NewuiIndividualTrackDonationComponent),
        title: 'Track Donations | GiveAnywhere',
    },
    {
        path: 'recurringdonations',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./individual-web-repo.pages').then((m) => m.NewuiIndividualRecurringDonationsComponent),
        title: 'Recurring Donations | GiveAnywhere',
    },
    {
        path: 'pledgedonation',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./individual-web-repo.pages').then((m) => m.NewuiIndividualPledgeDonationComponent),
        title: 'Pledge Donations | GiveAnywhere',
    },
    {
        path: 'pledgedonation/:campaignId',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./individual-web-repo.pages').then((m) => m.NewuiIndividualPledgeDonationComponent),
        title: 'Pledge Donation | GiveAnywhere',
    },
    {
        path: 'pledgedonation/:campaignId/:schedulePaymentId',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./individual-web-repo.pages').then((m) => m.NewuiIndividualPledgeDonationComponent),
        title: 'Pledge Donation | GiveAnywhere',
    },
    {
        path: 'settings',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./individual-web-repo.pages').then((m) => m.PaymentSourcesComponent),
        title: 'Donation Wallet | GiveAnywhere',
    },
    {
        path: 'sponsortracking',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./individual-web-repo.pages').then((m) => m.NewuiIndividualSponsorTrackingComponent),
        title: 'Sponsorship Tracking | GiveAnywhere',
    },
    {
        path: 'rewardeligibility',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./individual-web-repo.pages').then((m) => m.RewardEligibilityComponent),
        title: 'Rewards Eligibility | GiveAnywhere',
    },
    {
        path: 'referrals',
        canActivate: [individualAuthGuard],
        loadComponent: () => import('./individual-web-repo.pages').then((m) => m.IndividualReferralsComponent),
        title: 'Referral Program | GiveAnywhere',
    },
];
