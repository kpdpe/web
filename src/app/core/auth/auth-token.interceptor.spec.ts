import { appEnvironment } from '../config/app-environment';
import { Router } from '@angular/router';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ApiClientService } from '../api/api-client.service';
import { AuthSessionService } from './auth-session.service';
import { authTokenInterceptor } from './auth-token.interceptor';

describe('authTokenInterceptor', () => {
  let api: ApiClientService;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        { provide: Router, useValue: { url: '/dashboard', navigate: vi.fn().mockResolvedValue(true) } },
        provideHttpClient(withInterceptors([authTokenInterceptor])),
        provideHttpClientTesting(),
      ],
    });

    TestBed.inject(AuthSessionService).setSession({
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
    });

    api = TestBed.inject(ApiClientService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    localStorage.clear();
  });

  it('clears the current session after an authenticated API 401', () => {
    api.get('/organization/profile').subscribe({ error: () => {} });
    http
      .expectOne(appEnvironment.apiBaseUrl + '/organization/profile')
      .flush({}, { status: 401, statusText: 'Unauthorized' });
    const sessions = TestBed.inject(AuthSessionService);
    expect(sessions.session()).toBeNull();
    expect(sessions.sessionTimedOut()).toBe(true);
  });

  for (const status of [403, 500]) {
    it(`preserves the session for HTTP ${status}`, () => {
      api.get('/organization/profile').subscribe({ error: () => {} });
      http
        .expectOne(appEnvironment.apiBaseUrl + '/organization/profile')
        .flush({}, { status, statusText: 'Request failed' });
      expect(TestBed.inject(AuthSessionService).isAuthenticated()).toBe(true);
    });
  }

  it('does not treat invalid login credentials as session expiry', () => {
    api.post('/login', {}).subscribe({ error: () => {} });
    http
      .expectOne(appEnvironment.apiBaseUrl + '/login')
      .flush({}, { status: 401, statusText: 'Unauthorized' });
    expect(TestBed.inject(AuthSessionService).sessionTimedOut()).toBe(false);
  });

  it('preserves the session for an incorrect current password', () => {
    api.put('/password', {}).subscribe({ error: () => {} });
    http.expectOne(appEnvironment.apiBaseUrl + '/password')
      .flush({ Message: 'Incorrect current password.' }, { status: 401, statusText: 'Unauthorized' });
    expect(TestBed.inject(AuthSessionService).isAuthenticated()).toBe(true);
    expect(TestBed.inject(AuthSessionService).sessionTimedOut()).toBe(false);
  });

  it('still expires a session for a genuine password endpoint authorization failure', () => {
    api.put('/password', {}).subscribe({ error: () => {} });
    http.expectOne(appEnvironment.apiBaseUrl + '/password')
      .flush({ message: 'Unauthorized' }, { status: 401, statusText: 'Unauthorized' });
    expect(TestBed.inject(AuthSessionService).sessionTimedOut()).toBe(true);
  });

  it('does not send the session token to external URLs or expire on their 401', () => {
    TestBed.inject(HttpClient)
      .get('https://example.com/file')
      .subscribe({ error: () => {} });
    const request = http.expectOne('https://example.com/file');
    expect(request.request.headers.has('Authorization')).toBe(false);
    request.flush({}, { status: 401, statusText: 'Unauthorized' });
    expect(TestBed.inject(AuthSessionService).isAuthenticated()).toBe(true);
  });

  it('ignores a delayed 401 after a new login', () => {
    const sessions = TestBed.inject(AuthSessionService);
    api.get('/organization/profile').subscribe({ error: () => {} });
    const request = http.expectOne(appEnvironment.apiBaseUrl + '/organization/profile');
    sessions.setSession({ ...sessions.session()!, token: 'replacement-token' });
    request.flush({}, { status: 401, statusText: 'Unauthorized' });
    expect(sessions.token).toBe('replacement-token');
  });

  it('adds the current session token to API requests', () => {
    api.post('/organization/profile', { organization_id: 'org-1' }).subscribe();

    const request = http.expectOne(appEnvironment.apiBaseUrl + '/organization/profile');
    expect(request.request.headers.get('Authorization')).toBe('Bearer id-token');
    expect(request.request.headers.get('X-Authorization-SP')).toBe('id-token');
    request.flush({});
  });

  it('does not overwrite an existing authorization header', () => {
    TestBed.inject(HttpClient)
      .post(
        appEnvironment.apiBaseUrl + '/organization/profile',
        {},
        {
          headers: { Authorization: 'Bearer supplied-token' },
        },
      )
      .subscribe();

    const request = http.expectOne(appEnvironment.apiBaseUrl + '/organization/profile');
    expect(request.request.headers.get('Authorization')).toBe('Bearer supplied-token');
    request.flush({});
  });
});

