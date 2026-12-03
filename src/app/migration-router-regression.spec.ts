import { Component, inject } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  provideRouter,
  Router,
  Routes,
  UrlTree,
  RedirectFunction,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { authGuard, individualAuthGuard, organizationAuthGuard } from './core/auth/auth.guard';
import { staffManagementGuard } from './core/auth/staff-management.guard';
import { operationsAccessGuard } from './core/auth/operations-access.guard';
import { AuthSessionService } from './core/auth/auth-session.service';
import { beforeMigration } from './migration-route-baseline.fixture';

@Component({ template: '' })
class RouteProbe {
  readonly route = inject(ActivatedRoute);
}

const names = new Map<unknown, string>([
  [authGuard, 'authGuard'],
  [individualAuthGuard, 'individualAuthGuard'],
  [organizationAuthGuard, 'organizationAuthGuard'],
  [staffManagementGuard, 'staffManagementGuard'],
  [operationsAccessGuard, 'operationsAccessGuard'],
]);

async function contracts(list: Routes, prefix = ''): Promise<unknown[]> {
  const found: unknown[] = [];
  for (const r of list) {
    const path = [prefix, r.path].filter(Boolean).join('/');
    if (r.loadChildren)
      found.push(...(await contracts(await (r.loadChildren as () => Promise<Routes>)(), path)));
    else {
      const redirect =
        typeof r.redirectTo === 'function'
          ? TestBed.runInInjectionContext(() =>
              (r.redirectTo as RedirectFunction)({ queryParams: {}, fragment: null } as never),
            )
          : r.redirectTo;
      found.push({
        path,
        guards: (r.canActivate || []).map((g) => names.get(g)),
        redirectTo:
          redirect instanceof UrlTree
            ? redirect.toString()
            : typeof redirect === 'string'
              ? '/' + redirect.replace(/^\//, '')
              : undefined,
        pathMatch: r.pathMatch,
        data: r.data,
        title: r.title,
      });
    }
  }
  return found;
}

// Use real route definitions and lazy module loaders with inert page components.
// This checks Angular recognition/history without triggering application APIs.
function probes(list: Routes, guards = false): Routes {
  return list.map((r) => {
    const next = { ...r, canActivate: guards ? r.canActivate : undefined };
    if (r.loadChildren)
      next.loadChildren = async () =>
        probes(await (r.loadChildren as () => Promise<Routes>)(), guards);
    if (r.loadComponent) {
      delete next.loadComponent;
      next.component = RouteProbe;
    }
    return next;
  });
}

describe('Module router migration', () => {
  const legacyLinks = [
    '/auction/auctionitem',
    '/newindividualpledgedonation/individual/recuringsetup/newindividualpledgedonation/campaign-1/scheduled-1',
    '/newindividualpledgedonation/individual/recuringsetup/newindividualpledgedonation/campaign-1/scheduled-1/edit',
    '/newindividualpledgedonation/newindividualaddnewpledgedonation',
    '/newuiindividualpledgedonation/add',
  ];
  for (const path of legacyLinks) {
    it(`recognizes the legacy recovery link ${path} without changing its identifiers`, async () => {
      TestBed.configureTestingModule({ providers: [provideRouter(probes(routes))] });
      const harness = await RouterTestingHarness.create();
      const url = `${path}?ref=email&organizationid=org-1#details`;
      const page = await harness.navigateByUrl(url, RouteProbe);
      expect(TestBed.inject(Router).url).toBe(url);
      expect(page.route.snapshot.title).toBe(path.startsWith('/auction')
        ? 'Choose an Auction | GiveAnywhere' : 'Choose Your Pledge | GiveAnywhere');
      expect(page.route.snapshot.paramMap.get('donor_pledge_id')).toBeNull();
      if (path.includes('scheduled-1')) {
        expect(page.route.snapshot.paramMap.get('schedulePaymentId')).toBe('scheduled-1');
      }
    });
    it(`retains the original access restriction for ${path}`, async () => {
      TestBed.configureTestingModule({ providers: [
        provideRouter(probes(routes, true)),
        { provide: AuthSessionService, useValue: {
          isAuthenticated: () => false, session: () => null, clearSession: () => {},
        } },
      ] });
      const harness = await RouterTestingHarness.create();
      await harness.navigateByUrl(`${path}?ref=email`);
      const router = TestBed.inject(Router);
      expect(router.url.startsWith('/login?')).toBe(true);
      expect(router.parseUrl(router.url).queryParams['returnUrl']).toBe(`${path}?ref=email`);
    });
  }
  it('delegates standalone downloads to the organization context and retains link context', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(probes(routes))] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/downloads?organizationid=org-1&ref=email#assets');
    expect(TestBed.inject(Router).url).toBe(
      '/organization-dashboard?organizationid=org-1&ref=email&tab=downloads#assets',
    );
  });

  for (const accountType of ['individual', 'organization']) {
    it(`continues the source onboarded callback for ${accountType}`, async () => {
      TestBed.configureTestingModule({
        providers: [
          provideRouter(probes(routes)),
          { provide: AuthSessionService, useValue: {
            isAuthenticated: () => true, session: () => ({ accountType }),
          } },
        ],
      });
      const harness = await RouterTestingHarness.create();
      await harness.navigateByUrl('/onboarded?ref=email');
      expect(TestBed.inject(Router).url).toBe(
        accountType === 'individual'
          ? '/account/referrals?ref=email'
          : '/signup/stripe-verification?ref=email',
      );
    });
  }

  it('requires login before continuing an unauthenticated onboarded callback', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(probes(routes)),
        { provide: AuthSessionService, useValue: {
          isAuthenticated: () => false, session: () => null,
        } },
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/onboarded?ref=email');
    const router = TestBed.inject(Router);
    expect(router.url.startsWith('/auth/login?')).toBe(true);
    expect(router.parseUrl(router.url).queryParams['returnUrl']).toBe('/onboarded?ref=email');
  });

  it('preserves every existing URL, guard, redirect, title and route data contract', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const sort = (items: unknown[]) =>
      items.sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
    const originalPaths = new Set(beforeMigration.map((route) => route.path));
    const existingContracts = (await contracts(routes)).filter((contract) =>
      originalPaths.has((contract as { path: string }).path),
    );
    expect(sort(existingContracts)).toEqual(sort(beforeMigration));
  });

  it('recognizes every existing concrete deep link with original parameters and query strings', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(probes(routes))] });
    const harness = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);
    for (const r of beforeMigration) {
      if (r.redirectTo || r.path === '**') continue;
      const url =
        '/' +
        r.path.replace(/:([^/]+)/g, 'value-$1') +
        '?organizationid=org-1&campaignid=campaign-1&eventid=event-1&qrcode_id=qr-1&promo=offer&referral=partner&ref=email';
      const page = await harness.navigateByUrl(url, RouteProbe);
      expect(router.url, r.path).toBe(url);
      expect(page.route.snapshot.title, r.path).toBe(r.title);
      expect(page.route.snapshot.queryParamMap.get('qrcode_id'), r.path).toBe('qr-1');
      for (const p of r.path.matchAll(/:([^/]+)/g))
        expect(page.route.snapshot.paramMap.get(p[1]), r.path).toBe('value-' + p[1]);
    }
  });

  it('resolves account redirects at the application root and preserves query strings', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(probes(routes))] });
    const harness = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);
    await harness.navigateByUrl('/account?ref=email#profile');
    expect(router.url).toBe('/account/profile?ref=email#profile');
    await harness.navigateByUrl('/account/socialplatforms?organizationid=org-1');
    expect(router.url).toBe('/crm/socialplatforms?organizationid=org-1');
  });

  it('restores source Incentives URLs and preserves their query parameters', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(probes(routes))] });
    const harness = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);
    await harness.navigateByUrl('/incentives?ref=email');
    expect(router.url).toBe('/incentives/referrals?ref=email');
    await harness.navigateByUrl('/incentives/rewardeligibility?ref=email');
    expect(router.url).toBe('/incentives/rewards?ref=email');
    const restored = (await contracts(routes)) as { path: string; guards: string[] }[];
    expect(restored.find((route) => route.path === 'incentives/referrals')?.guards).toEqual([
      'authGuard',
    ]);
    expect(restored.find((route) => route.path === 'incentives/rewards')?.guards).toEqual([
      'authGuard',
    ]);
  });

  it('keeps unauthenticated module deep links behind the real guards', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(probes(routes, true)),
        {
          provide: AuthSessionService,
          useValue: { isAuthenticated: () => false, session: () => null, clearSession: () => {} },
        },
      ],
    });
    const harness = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);
    const url = '/event/sponsorshippackages/edit/package-1?eventid=event-1';
    await harness.navigateByUrl(url);
    expect(router.parseUrl(router.url).queryParams['returnUrl']).toBe(url);
    expect(router.url.startsWith('/login?')).toBe(true);
  });
});
