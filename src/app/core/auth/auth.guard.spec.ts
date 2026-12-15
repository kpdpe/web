import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, UrlTree } from '@angular/router';
import { AuthSessionService } from './auth-session.service';
import { authGuard } from './auth.guard';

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

    expect(TestBed.inject(Router).serializeUrl(result)).toBe('/login?returnUrl=%2Fdashboard%3Fpromocode%3DABC123');
  });

  it('allows authenticated users through', () => {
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
      timeIssue: new Date().toISOString(),
    });

    const result = TestBed.runInInjectionContext(() => authGuard({} as never, { url: '/dashboard' } as never));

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
