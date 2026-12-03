import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, UrlTree } from '@angular/router';
import { routes } from '../../app.routes';
import { AuthSessionService } from './auth-session.service';
import { authGuard } from './auth.guard';

const walletPaths = ['paymentsources', 'addcard', 'addbank', 'verifybankaccount/test-method'];

describe('staff wallet access', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });
  afterEach(() => localStorage.clear());

  function signIn(accountType: string): void {
    TestBed.inject(AuthSessionService).setSession({
      username: 'wallet-access-test', token: 'test-token', accessToken: '', refreshToken: '',
      accountId: 'test-account', organizationId: 'test-organization', accountType,
      statusOfAccount: 'onboarded', expiresIn: 3600, timeIssue: new Date().toISOString(),
    });
  }

  for (const path of walletPaths) {
    it(`protects the actual ${path} route with authGuard`, () => {
      const routePath = path.startsWith('verifybankaccount/') ? 'verifybankaccount/:paymethodId' : path;
      expect(routes.find(route => route.path === routePath)?.canActivate).toContain(authGuard);
    });

    for (const suffix of ['', '?returnToSubscription=true', ';source=wallet', '#saved']) {
      it(`redirects staff away from /${path}${suffix}`, () => {
        signIn('staff');
        const result = TestBed.runInInjectionContext(() =>
          authGuard({} as never, { url: `/${path}${suffix}` } as never),
        ) as UrlTree;
        expect(TestBed.inject(Router).serializeUrl(result)).toBe('/dashboard');
      });
    }

    for (const accountType of ['organization', 'individual', 'user']) {
      it(`preserves ${accountType} access to /${path}`, () => {
        signIn(accountType);
        expect(TestBed.runInInjectionContext(() =>
          authGuard({} as never, { url: `/${path}` } as never),
        )).toBe(true);
      });
    }

    it(`keeps login required for /${path}`, () => {
      const result = TestBed.runInInjectionContext(() =>
        authGuard({} as never, { url: `/${path}` } as never),
      ) as UrlTree;
      expect(TestBed.inject(Router).serializeUrl(result)).toBe(`/login?returnUrl=${encodeURIComponent('/' + path)}`);
    });
  }

  it('keeps the staff dashboard accessible without a redirect loop', () => {
    signIn('staff');
    expect(TestBed.runInInjectionContext(() =>
      authGuard({} as never, { url: '/dashboard' } as never),
    )).toBe(true);
  });
});