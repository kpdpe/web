import { Router, Routes } from '@angular/router';
import { inject } from '@angular/core';
import { AuthSessionService } from './core/auth/auth-session.service';
import { authGuard, individualAuthGuard, organizationAuthGuard } from './core/auth/auth.guard';
import { legacyRedirects } from './data/routes.model';
import { appEnvironment } from './core/config/app-environment';

export const routes: Routes = [
  {
    path: 'onboarding',
    canActivate: [authGuard],
    loadComponent: () => import('./features/auth/onboarding-refresh.component').then(m => m.OnboardingRefreshComponent),
    title: 'Secure Onboarding | GiveAnywhere',
  },
  {
    path: 'growth',
    loadChildren: () => import('./features/platform-growth/growth.routes').then(module => module.routes),
  },
  {
    path: 'billing',
    canActivate: [organizationAuthGuard],
    loadComponent: () => import('./features/my-account/billing.component').then((module) => module.BillingComponent),
    title: 'Subscription Plans | GiveAnywhere',
  },
  {
    path: 'sponsor',
    loadChildren: () => import('./features/sponsor/sponsor.routes').then(module => module.routes),
  },
  {
    path: 'downloads', pathMatch: 'full',
    redirectTo: ({ queryParams, fragment }) => inject(Router).createUrlTree(['/organization-dashboard'], {
      queryParams: { ...queryParams, tab: 'downloads' }, fragment: fragment ?? undefined,
    }),
  },
  {
    path: 'whitelabelrecurringsignup',
    loadChildren: () =>
      import('./features/auth/white-label-signup.routes').then((module) => module.routes),
    data: { givingKind: 'recurring' },
  },
  {
    path: 'whitelabelpledgesignup',
    loadChildren: () =>
      import('./features/auth/white-label-signup.routes').then((module) => module.routes),
    data: { givingKind: 'pledge' },
  },
  {
    path: 'onboarded',
    pathMatch: 'full',
    redirectTo: ({ queryParams }) => {
      const sessions = inject(AuthSessionService);
      const router = inject(Router);
      if (!sessions.isAuthenticated())
        return router.createUrlTree(['/auth/login'], {
          queryParams: {
            returnUrl: router.createUrlTree(['/onboarded'], { queryParams }).toString(),
          },
        });
      const type = sessions.session()?.accountType.toLowerCase();
      return router.createUrlTree(
        [
          type === 'individual' || type === 'user'
            ? '/account/referrals'
            : '/signup/stripe-verification',
        ],
        { queryParams },
      );
    },
  },
  {
    path: 'confirmpayment/:intentid/:intentsecretkey',
    loadComponent: () =>
      import('./features/individual/confirm-payment.component').then(
        (module) => module.ConfirmPaymentComponent,
      ),
    title: 'Confirm Payment | GiveAnywhere',
  },
  {
    path: 'incentives',
    loadChildren: () =>
      import('./features/incentives/incentives.routes').then((module) => module.routes),
  },
  ...(appEnvironment.localResourcePreview
    ? [
        {
          path: 'local/resource-editor',
          loadComponent: () =>
            import('./features/resources/resource-editor.page').then((m) => m.ResourceEditorPage),
          title: 'Local Resource Center preview',
        },
      ]
    : []),
  {
    path: 'unsubscribe',
    loadComponent: () => import('./features/crm/unsubscribe.page').then((m) => m.UnsubscribePage),
    title: 'Email Preferences | GiveAnywhere',
  },
  {
    path: 'event',
    loadChildren: () => import('./features/event/event.routes').then((m) => m.routes),
  },
  {
    path: 'redirect',
    loadComponent: () =>
      import('./features/email-redirect/email-redirect.page').then((m) => m.EmailRedirectPage),
    title: 'Opening your link | GiveAnywhere',
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: ({ queryParams, fragment }) => {
      const sessions = inject(AuthSessionService);
      // The dashboard guard applies the existing account-type and onboarding routing.
      return inject(Router).createUrlTree([sessions.isAuthenticated() ? '/dashboard' : '/home'], {
        queryParams,
        fragment: fragment ?? undefined,
      });
    },
  },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home.page').then((m) => m.HomePage),
    title: 'GiveAnywhere | AI-Native Fundraising Platform',
  },
  {
    path: 'solutions',
    loadChildren: () =>
      import('./features/solutions/solutions.routes').then((module) => module.routes),
    title: 'Platform | GiveAnywhere',
  },

  {
    path: 'feature',
    loadChildren: () => import('./features/feature/feature.routes').then((module) => module.routes),
  },
  {
    path: 'recurringdonation',
    loadComponent: () =>
      import('./features/feature-pages/newui-recurringdonation/newui-recurringdonation.component').then(
        (component) => component.NewuiRecurringdonationComponent,
      ),
  },
  {
    path: 'pricing',
    loadComponent: () => import('./features/pricing/pricing.page').then((m) => m.PricingPage),
    title: 'Pricing | GiveAnywhere',
  },
  {
    path: 'partners',
    loadChildren: () => import('./features/partners/partners.routes').then((module) => module.routes),
  },
  {
    path: 'resources',
    loadComponent: () => import('./features/resources/resources.page').then((m) => m.ResourcesPage),
    title: 'Resources | GiveAnywhere',
  },
  {
    path: 'resources/manage',
    redirectTo: 'operations/resources',
    pathMatch: 'full',
  },
  ...['resources/view', 'resource-center/view'].map((path) => ({
    path,
    loadComponent: () => import('./features/resources/resources.page').then((m) => m.ResourcesPage),
    title: 'Resource | GiveAnywhere',
    data: { marketingLanding: true },
  })),
  {
    path: 'operations',
    loadChildren: () => import('./features/operations/operations.routes').then((m) => m.routes),
  },
  {
    path: 'resources/read/:articleid/:slug',
    loadComponent: () => import('./features/resources/resources.page').then((m) => m.ResourcesPage),
    title: 'Resource | GiveAnywhere',
  },
  ...[
    'articles',
    'guides',
    'newsletters',
    'fundraising-tips',
    'ai-fundraising',
    'product-updates',
    'webinars',
    'case-studies',
    'partner-resources',
    'faqs',
  ].map((collection) => ({
    path: `resources/${collection}`,
    loadComponent: () => import('./features/resources/resources.page').then((m) => m.ResourcesPage),
    title: 'Resources | GiveAnywhere',
  })),
  {
    path: 'resources/:slug',
    loadComponent: () => import('./features/resources/resources.page').then((m) => m.ResourcesPage),
    title: 'Resources | GiveAnywhere',
  },
  {
    path: 'articles',
    loadComponent: () => import('./features/resources/resources.page').then((m) => m.ResourcesPage),
    title: 'Articles | GiveAnywhere',
  },
  {
    path: 'blog',
    loadComponent: () => import('./features/resources/resources.page').then((m) => m.ResourcesPage),
    title: 'Blog | GiveAnywhere',
  },
  {
    path: 'newsletters',
    loadComponent: () => import('./features/resources/resources.page').then((m) => m.ResourcesPage),
    title: 'Newsletters | GiveAnywhere',
  },
  {
    path: 'guides',
    loadComponent: () => import('./features/resources/resources.page').then((m) => m.ResourcesPage),
    title: 'Guides | GiveAnywhere',
  },
  {
    path: 'campaign-spotlight',
    pathMatch: 'full',
    redirectTo: 'nonprofit-spotlight',
  },
  {
    path: 'nonprofit-spotlight',
    loadComponent: () => import('./features/campaign-spotlight/campaign-spotlight.page').then(m => m.CampaignSpotlightPage),
    title: 'Nonprofit Spotlight | GiveAnywhere',
  },
  {
    path: 'testimonials',
    loadComponent: () => import('./features/spotlight/spotlight.page').then(m => m.SpotlightPage),
    title: 'Testimonials | GiveAnywhere',
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about.page').then((m) => m.AboutPage),
    title: 'About | GiveAnywhere',
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact.page').then((m) => m.ContactPage),
    title: 'Contact | GiveAnywhere',
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/signup.page').then((m) => m.SignupPage),
    title: 'Create Account | GiveAnywhere',
  },
  {
    path: 'signup/organizationsignup',
    loadComponent: () => import('./features/auth/signup.page').then((m) => m.SignupPage),
    title: 'Create Nonprofit Account | GiveAnywhere',
  },
  {
    path: 'signup',
    loadChildren: () => import('./features/auth/signup.routes').then((module) => module.routes),
  },
  {
    path: 'signup/individualsignup',
    loadComponent: () => import('./features/auth/signup.page').then((m) => m.SignupPage),
    title: 'Create Individual Account | GiveAnywhere',
  },
  {
    path: 'organizationsignup',
    loadComponent: () => import('./features/auth/signup.page').then((m) => m.SignupPage),
    title: 'Create Nonprofit Account | GiveAnywhere',
  },
  {
    path: 'individualsignup',
    loadComponent: () => import('./features/auth/signup.page').then((m) => m.SignupPage),
    title: 'Create Individual Account | GiveAnywhere',
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login.page').then((m) => m.LoginPage),
    title: 'Login | GiveAnywhere',
  },
  { path: 'auth', loadChildren: () => import('./features/auth/auth.routes').then((m) => m.routes) },
  {
    path: 'addcard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/individual/individual-web-repo.pages').then(
        (m) => m.IndividualWalletCardComponent,
      ),
    title: 'Add Card | GiveAnywhere',
  },
  {
    path: 'addbank',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/individual/individual-web-repo.pages').then(
        (m) => m.IndividualWalletBankComponent,
      ),
    title: 'Add Bank | GiveAnywhere',
  },
  {
    path: 'paymentsources',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/individual/individual-web-repo.pages').then(
        (m) => m.PaymentSourcesComponent,
      ),
    title: 'Payment Sources | GiveAnywhere',
  },
  {
    path: 'verifybankaccount/:paymethodId',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/individual/individual-web-repo.pages').then(
        (m) => m.IndividualVerifyBankComponent,
      ),
    title: 'Verify Bank Account | GiveAnywhere',
  },
  {
    path: 'tickets',
    loadComponent: () => import('./features/tickets/public-tickets.component').then(m => m.PublicTicketsComponent),
    title: 'Your Tickets | GiveAnywhere',
  },
  {
    path: 'ticket',
    loadComponent: () =>
      import('./features/individual/individual-web-repo.pages').then(
        (m) => m.IndividualTicketStatusComponent,
      ),
    title: 'Ticket Status | GiveAnywhere',
  },
  {
    path: 'admission',
    loadComponent: () =>
      import('./features/individual/individual-web-repo.pages').then(
        (m) => m.IndividualClassAdmissionComponent,
      ),
    title: 'Class Admission | GiveAnywhere',
  },
  {
    path: 'schedulepayment',
    loadComponent: () =>
      import('./features/individual/individual-web-repo.pages').then(
        (m) => m.IndividualCancelSchedulePaymentComponent,
      ),
    title: 'Scheduled Payment Cancelled | GiveAnywhere',
  },
  {
    path: 'team/member/invite',
    loadComponent: () =>
      import('./features/individual/individual-web-repo.pages').then(
        (m) => m.IndividualTeamInviteComponent,
      ),
    title: 'Team Invitation | GiveAnywhere',
  },
  {
    path: 'team/captain/:teamid/:campaignid',
    loadComponent: () =>
      import('./features/individual/individual-web-repo.pages').then(
        (m) => m.IndividualTeamCaptainComponent,
      ),
    title: 'Team Fundraising | GiveAnywhere',
  },
  {
    path: 'dashboard',
    canActivate: [organizationAuthGuard],
    loadComponent: () =>
      import('./features/management/management-console.page').then((m) => m.ManagementConsolePage),
    title: 'Management Console | GiveAnywhere',
  },
  {
    path: 'individualdashboard',
    loadChildren: () =>
      import('./features/individual/individualdashboard.routes').then((m) => m.routes),
  },
  {
    path: 'sponsornonprofit',
    canActivate: [individualAuthGuard],
    loadComponent: () =>
      import('./features/individual/individual-web-repo.pages').then(
        (m) => m.IndividualSponsorNonprofitComponent,
      ),
    title: 'Sponsor Nonprofit | GiveAnywhere',
  },
  {
    path: 'individual',
    loadChildren: () => import('./features/individual/individual.routes').then((m) => m.routes),
  },
  {
    path: 'individualpledgedonationhistory',
    canActivate: [individualAuthGuard],
    loadComponent: () =>
      import('./features/individual/individual-web-repo.pages').then(
        (m) => m.NewuiIndividualPledgeDonationComponent,
      ),
    title: 'Pledge Donation History | GiveAnywhere',
  },
  {
    path: 'individualpledgedonationhistory/:organization_id/:donor_contact_id/:donor_pledge_id',
    canActivate: [individualAuthGuard],
    loadComponent: () =>
      import('./features/individual/individual-web-repo.pages').then(
        (m) => m.IndividualPledgeHistoryComponent,
      ),
    title: 'Pledge Donation History | GiveAnywhere',
  },
  {
    path: 'newindividualpledgedonation',
    loadChildren: () => import('./features/individual/legacy-pledge.routes').then(m => m.routes),
  },
  {
    path: 'newuiindividualpledgedonation',
    loadChildren: () => import('./features/individual/legacy-pledge-add.routes').then(m => m.routes),
  },
  {
    path: 'ai-assistant',
    loadChildren: () => import('./features/ai-assistant/ai-assistant.routes').then((m) => m.routes),
  },
  {
    path: 'organization-dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/home-page-configuration/home-page-configuration.page').then(
        (m) => m.HomePageConfigurationPage,
      ),
    title: 'Home Page Configuration | GiveAnywhere',
  },
  {
    path: 'campaign',
    loadChildren: () => import('./features/campaign/campaign.routes').then((m) => m.routes),
  },
  {
    path: 'store',
    loadChildren: () => import('./features/store/store.routes').then((m) => m.routes),
  },
  {
    path: 'raffle',
    loadChildren: () => import('./features/raffle/raffle.routes').then((m) => m.routes),
  },
  {
    path: 'auction',
    loadChildren: () => import('./features/auction/auction.routes').then((m) => m.routes),
  },
  {
    path: 'class',
    loadChildren: () => import('./features/class/class.routes').then((m) => m.routes),
  },
  {
    path: 'reports',
    loadChildren: () => import('./features/reporting/reports.routes').then((m) => m.routes),
  },
  {
    path: 'staffmember',
    loadChildren: () => import('./features/staff-member/staffmember.routes').then((m) => m.routes),
  },
  { path: 'marketing', loadChildren: () => import('./features/marketing/marketing.routes').then(m => m.routes) },
  { path: 'crm', loadChildren: () => import('./features/crm/crm.routes').then((m) => m.routes) },
  {
    path: 'social/connections/callback',
    canActivate: [authGuard],
    loadComponent: () => import('./features/crm/social-callback.component').then((m) => m.SocialCallbackComponent),
    title: 'Social Connection Callback | GiveAnywhere',
    data: { channel: 'social', callback: true },
  },
  {
    path: 'community',
    loadChildren: () => import('./features/community/community.routes').then((m) => m.routes),
  },
  {
    path: 'account',
    loadChildren: () => import('./features/my-account/account.routes').then((m) => m.routes),
  },
  {
    path: 'personalization',
    loadChildren: () =>
      import('./features/personalization/personalization.routes').then((m) => m.routes),
  },
  {
    path: 'workspace',
    pathMatch: 'full',
    redirectTo: 'dashboard',
  },
  {
    path: 'privacy-policy',
    loadComponent: () => import('./features/legal/legal.page').then((m) => m.LegalPage),
    title: 'Privacy Policy | GiveAnywhere',
  },
  {
    path: 'data-deletion-policy',
    loadComponent: () => import('./features/legal/legal.page').then((m) => m.LegalPage),
    title: 'Data Deletion Policy | GiveAnywhere',
  },
  {
    path: 'termsofservice',
    loadComponent: () => import('./features/legal/legal.page').then((m) => m.LegalPage),
    title: 'Terms of Service | GiveAnywhere',
  },
  ...legacyRedirects,
  { path: '**', redirectTo: 'home' },
];
