import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, UrlTree } from '@angular/router';
import { AuthSessionService } from './auth-session.service';
import { authGuard, organizationAuthGuard } from './auth.guard';

describe('authGuard', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([])],
    });
  });

  afterEach(() => localStorage.clear());

  it('redirects unauthenticated users to login with the requested URL', () => {
    const result = TestBed.runInInjectionContext(() =>
      authGuard({} as never, { url: '/dashboard?promocode=ABC123' } as never),
    ) as UrlTree;

    expect(TestBed.inject(Router).serializeUrl(result)).toBe(
      '/login?returnUrl=%2Fdashboard%3Fpromocode%3DABC123',
    );
  });

  it('allows onboarded organization users through', () => {
    TestBed.inject(AuthSessionService).setSession({
      username: 'mission-house',
      token: 'id-token',
      accessToken: '',
      refreshToken: '',
      accountId: 'acct-1',
      organizationId: 'org-1',
      accountType: 'organization',
      statusOfAccount: 'onboarded',
      expiresIn: 3600,
      timeIssue: new Date().toISOString(),
    });

    const result = TestBed.runInInjectionContext(() =>
      authGuard({} as never, { url: '/dashboard' } as never),
    );

    expect(result).toBe(true);
  });

  it('redirects individual users away from organization-only modules', () => {
    TestBed.inject(AuthSessionService).setSession({
      username: 'individual-donor',
      token: 'id-token',
      accessToken: '',
      refreshToken: '',
      accountId: 'acct-2',
      organizationId: '',
      accountType: 'individual',
      statusOfAccount: 'confirmed',
      expiresIn: 3600,
      timeIssue: new Date().toISOString(),
    });

    const result = TestBed.runInInjectionContext(() =>
      authGuard({} as never, { url: '/crm/contacts' } as never),
    ) as UrlTree;

    expect(TestBed.inject(Router).serializeUrl(result)).toBe('/individualdashboard');
  });

  it('allows individual users to access shared authenticated routes', () => {
    TestBed.inject(AuthSessionService).setSession({
      username: 'individual-donor',
      token: 'id-token',
      accessToken: '',
      refreshToken: '',
      accountId: 'acct-2',
      organizationId: '',
      accountType: 'individual',
      statusOfAccount: 'confirmed',
      expiresIn: 3600,
      timeIssue: new Date().toISOString(),
    });

    const result = TestBed.runInInjectionContext(() =>
      authGuard({} as never, { url: '/account/profile' } as never),
    );

    expect(result).toBe(true);
  });

  it('redirects expired sessions to login and clears the stored session', () => {
    TestBed.inject(AuthSessionService).setSession({
      username: 'mission-house',
      token: 'id-token',
      accessToken: '',
      refreshToken: '',
      accountId: 'acct-1',
      organizationId: 'org-1',
      accountType: 'organization',
      statusOfAccount: 'confirmed',
      expiresIn: 3600,
      timeIssue: '2020-01-01T00:00:00Z',
    });

    const result = TestBed.runInInjectionContext(() =>
      authGuard({} as never, { url: '/dashboard' } as never),
    ) as UrlTree;

    expect(TestBed.inject(Router).serializeUrl(result)).toBe('/login?returnUrl=%2Fdashboard');
    expect(localStorage.getItem('currentUser')).toBeNull();
  });
});

describe('nonprofit onboarding enforcement', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });
  afterEach(() => localStorage.clear());

  function signIn(status: string, accountType = 'organization'): void {
    TestBed.inject(AuthSessionService).setSession({
      username: 'homeagain',
      token: 'test-token',
      accessToken: '',
      refreshToken: '',
      accountId: 'acct-1',
      organizationId: 'org-1',
      accountType,
      statusOfAccount: status,
      expiresIn: 3600,
      timeIssue: new Date().toISOString(),
    });
  }

  for (const guard of [authGuard, organizationAuthGuard]) {
    for (const status of ['confirmed', 'onboarding', '', 'CONFIRMED']) {
      for (const url of [
        '/dashboard',
        '/organization-dashboard?tab=payments',
        '/campaign/create',
        '/account/profile',
      ]) {
        it('blocks ' + status + ' nonprofit workspace access to ' + url, () => {
          signIn(status);
          const result = TestBed.runInInjectionContext(() =>
            guard({} as never, { url } as never),
          ) as UrlTree;
          expect(TestBed.inject(Router).serializeUrl(result)).toBe('/signup/account-onboarding');
        });
      }
    }
    for (const url of [
      '/signup/account-onboarding',
      '/signup/nonprofitinfo',
      '/signup/uploaddeterminationletter?flow=signup-onboarding',
      '/signup/stripe-verification',
      '/onboarding',
      '/addbank?onboarding=true',
    ]) {
      it('keeps setup reachable at ' + url, () => {
        signIn('confirmed');
        expect(TestBed.runInInjectionContext(() => guard({} as never, { url } as never))).toBe(
          true,
        );
      });
    }
    for (const accountType of ['staff', 'organization']) {
      it('allows completed organizations and existing staff access: ' + accountType, () => {
        signIn(accountType === 'staff' ? 'confirmed' : 'onboarded', accountType);
        expect(
          TestBed.runInInjectionContext(() => guard({} as never, { url: '/dashboard' } as never)),
        ).toBe(true);
      });
    }
  }
});
