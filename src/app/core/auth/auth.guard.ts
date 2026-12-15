import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthSessionService, requiresOrganizationOnboarding } from './auth-session.service';

export const authGuard: CanActivateFn = (_route, state) => {
  const sessions = inject(AuthSessionService);
  const router = inject(Router);

  if (sessions.isAuthenticated()) {
    if (requiresOrganizationOnboarding(sessions.session()) && !isOnboardingUrl(state.url)) {
      return router.createUrlTree(['/signup/account-onboarding']);
    }
    const accountType = sessions.session()?.accountType.toLowerCase() ?? '';
    const firstSegment = router.parseUrl(state.url).root.children['primary']?.segments[0]?.path;

    // Staff accounts do not own wallets, including when opening a saved deep link.
    if (
      accountType === 'staff' &&
      ['paymentsources', 'addcard', 'addbank', 'verifybankaccount'].includes(firstSegment ?? '')
    ) {
      return router.createUrlTree(['/dashboard']);
    }

    if (
      isOrganizationOnlyUrl(state.url) &&
      accountType !== 'organization' &&
      accountType !== 'staff'
    ) {
      return router.createUrlTree(['/individualdashboard']);
    }

    return true;
  }

  return router.createUrlTree(['/login'], {
    queryParams: {
      returnUrl: state.url,
    },
  });
};

const organizationOnlyPrefixes = [
  '/ai-assistant',
  '/campaign',
  '/store',
  '/event',
  '/raffle',
  '/auction',
  '/class',
  '/reports',
  '/staffmember',
  '/crm',
  '/community',
  '/personalization',
  '/operations',
];

function isOrganizationOnlyUrl(url: string): boolean {
  const path = url.split(/[?#]/, 1)[0].toLowerCase();

  return (
    path === '/organization-dashboard' ||
    path === '/account/organizationprofile' ||
    path === '/account/subscription' ||
    path === '/account/socialplatforms' ||
    path.startsWith('/account/socialplatforms/') ||
    organizationOnlyPrefixes.some((prefix) => path === prefix || path.startsWith(`${prefix}/`))
  );
}

export const organizationAuthGuard: CanActivateFn = (_route, state) => {
  const sessions = inject(AuthSessionService);
  const router = inject(Router);
  const session = sessions.session();

  if (!sessions.isAuthenticated() || !session) {
    sessions.clearSession();
    return router.createUrlTree(['/login'], {
      queryParams: {
        returnUrl: state.url,
      },
    });
  }

  if (requiresOrganizationOnboarding(session) && !isOnboardingUrl(state.url)) {
    return router.createUrlTree(['/signup/account-onboarding']);
  }
  const accountType = session.accountType.toLowerCase();

  if (accountType === 'organization' || accountType === 'staff') {
    return true;
  }

  return router.createUrlTree(['/individualdashboard']);
};

export const individualAuthGuard: CanActivateFn = (route, state) => {
  const sessions = inject(AuthSessionService);
  const router = inject(Router);
  const session = sessions.session();

  if (!sessions.isAuthenticated() || !session) {
    sessions.clearSession();
    const setupPath = route.routeConfig?.path;
    if (
      route.queryParams?.['iswhitelabel'] === 'true' &&
      route.params?.['campaignId'] &&
      route.queryParams?.['ownerId'] &&
      (setupPath === 'recuringsetup/:campaignId' || setupPath === 'pledgedonation/:campaignId')
    ) {
      return router.createUrlTree(
        [
          setupPath.startsWith('recuring')
            ? '/whitelabelrecurringsignup'
            : '/whitelabelpledgesignup',
        ],
        {
          queryParams: { ...route.queryParams, campaignId: route.params['campaignId'] },
        },
      );
    }
    return router.createUrlTree(['/login'], {
      queryParams: {
        returnUrl: state.url,
      },
    });
  }

  if (
    session.accountType.toLowerCase() === 'user' ||
    session.accountType.toLowerCase() === 'individual'
  ) {
    return true;
  }

  return router.createUrlTree(['/dashboard']);
};

/** Keep setup and Stripe callback routes reachable without opening workspace routes. */
function isOnboardingUrl(url: string): boolean {
  const path = url.split(/[?#]/, 1)[0].toLowerCase().replace(/\/$/, '');
  return [
    '/signup/account-onboarding',
    '/signup/nonprofitinfo',
    '/signup/uploaddeterminationletter',
    '/signup/stripe-verification',
    '/onboarding',
    '/addbank',
    '/addcard',
  ].includes(path);
}
