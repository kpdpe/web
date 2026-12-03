import { Router } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { AuthSession, AuthSessionService } from './auth-session.service';

describe('AuthSessionService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  afterEach(() => localStorage.clear());

  it('expires an idle session and redirects with a timeout reason', () => {
    vi.useFakeTimers();
    const navigate = vi.fn().mockResolvedValue(true);
    TestBed.configureTestingModule({
      providers: [{ provide: Router, useValue: { url: '/dashboard', navigate } }],
    });
    const service = TestBed.inject(AuthSessionService);
    try {
      service.setSession(testSession({ expiresIn: 120 }));
      expect(service.isAuthenticated()).toBe(true);
      vi.advanceTimersByTime(60_000);
      expect(service.isAuthenticated()).toBe(false);
      expect(service.session()).toBeNull();
      expect(localStorage.getItem('currentUser')).toBeNull();
      expect(service.sessionTimedOut()).toBe(true);
      expect(navigate).toHaveBeenCalledWith(['/login'], {
        queryParams: { reason: 'session-timeout', returnUrl: '/dashboard' },
        replaceUrl: true,
      });
    } finally {
      vi.useRealTimers();
    }
  });

  it('does not expire a replacement session for an old request', () => {
    const service = TestBed.inject(AuthSessionService);
    service.setSession(testSession({ token: 'new-token' }));
    service.expireSession('old-token');
    expect(service.token).toBe('new-token');
    expect(service.sessionTimedOut()).toBe(false);
  });

  it('cancels the expiry timer on manual logout', () => {
    vi.useFakeTimers();
    const service = TestBed.inject(AuthSessionService);
    try {
      service.setSession(testSession({ expiresIn: 120 }));
      service.clearSession();
      vi.advanceTimersByTime(120_000);
      expect(service.sessionTimedOut()).toBe(false);
    } finally {
      vi.useRealTimers();
    }
  });

  it('authenticates active sessions', () => {
    const service = TestBed.inject(AuthSessionService);

    service.setSession(testSession({ timeIssue: new Date().toISOString(), expiresIn: 3600 }));

    expect(service.isAuthenticated()).toBe(true);
    expect(service.token).toBe('id-token');
  });

  it('rejects expired sessions when setting and reading tokens', () => {
    const service = TestBed.inject(AuthSessionService);

    service.setSession(testSession({ timeIssue: '2020-01-01T00:00:00Z', expiresIn: 3600 }));

    expect(service.isAuthenticated()).toBe(false);
    expect(service.token).toBe('');
    expect(localStorage.getItem('currentUser')).toBeNull();
  });

  it('removes expired sessions restored from local storage', () => {
    localStorage.setItem(
      'currentUser',
      JSON.stringify(testSession({ timeIssue: '2020-01-01T00:00:00Z', expiresIn: 3600 })),
    );

    const service = TestBed.inject(AuthSessionService);

    expect(service.isAuthenticated()).toBe(false);
    expect(service.session()).toBeNull();
    expect(localStorage.getItem('currentUser')).toBeNull();
  });

  it('shows publishing navigation for exact Cognito group membership only', () => {
    const service = TestBed.inject(AuthSessionService);
    const token = `header.${btoa(JSON.stringify({ 'cognito:groups': ['resource-center-editors'] }))}.signature`;
    service.setSession(testSession({ token }));
    expect(service.hasGroup('resource-center-editors')).toBe(true);
    expect(service.hasGroup('editors')).toBe(false);
    service.setSession(testSession());
    expect(service.hasGroup('resource-center-editors')).toBe(false);
  });
});

function testSession(overrides: Partial<AuthSession> = {}): AuthSession {
  return {
    username: 'mission-house',
    token: 'id-token',
    accessToken: 'access-token',
    refreshToken: 'refresh-token',
    accountId: 'acct-1',
    organizationId: 'org-1',
    accountType: 'organization',
    statusOfAccount: 'confirmed',
    expiresIn: 3600,
    timeIssue: new Date().toISOString(),
    ...overrides,
  };
}
