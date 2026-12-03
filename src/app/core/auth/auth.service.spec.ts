import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AuthSessionService } from './auth-session.service';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();

    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    localStorage.clear();
  });

  it('posts nonprofit signup using Web origin/develop field names and preserves the account ID response', () => {
    let accountId: string | undefined;
    service
      .registerOrganization({
        username: 'mission-house',
        email: 'hello@example.org',
        password: 'Password123!',
        ein: '12-3456789',
        promoCode: 'ABC123',
        referralCode: 'PartnerX',
      })
      .subscribe(response => { accountId = response.account_id; });

    const request = http.expectOne('https://api.gogiveanywhere.com/dev/organization');

    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      username: 'mission-house',
      password: 'Password123!',
      email: 'hello@example.org',
      account_type: 'organization',
      subscription: 'start',
      billing_frequency: 'annually',
      country_code: 'US',
      currency_code: 'USD',
      ein: '12-3456789',
      ignore_ein: false,
      fail_ein: false,
      promo_code: 'ABC123',
      referral_code: 'PartnerX',
    });

    request.flush({ account_id: 'org-1' });
    expect(accountId).toBe('org-1');
  });

  it('uses the source Individual signup endpoint and retains referral attribution', () => {
    let accountId = '';
    service.registerIndividual({
      username: 'donor-user', email: 'donor@example.com',
      password: 'Password123!', referralProgramCode: ' PARTNER ',
    }).subscribe(response => accountId = response.account_id);
    const request = http.expectOne('https://api.gogiveanywhere.com/dev/user');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      username: 'donor-user', email: 'donor@example.com',
      password: 'Password123!', referral_program_code: 'PARTNER',
    });
    request.flush('acct-1');
    expect(accountId).toBe('acct-1');
    http.expectNone('https://api.gogiveanywhere.com/dev/account');
    http.expectNone('https://api.gogiveanywhere.com/dev/individual');
  });

  it('preserves source invitation and outreach IDs in the organization signup contract', () => {
    service.registerOrganization({ username: 'nonprofit', email: 'test@example.org', password: 'Password123!', ein: '12-3456789', communityId: ' community ', emailId: ' email ', actionId: ' action ' }).subscribe();
    const request = http.expectOne(value => value.url.endsWith('/organization'));
    expect(request.request.body).toMatchObject({ ein: '12-3456789', community_id: 'community', email_id: 'email', action_id: 'action' });
    request.flush({ account_id: 'account' });
  });

  it('stores the login token response as the current user session', () => {
    const sessions = TestBed.inject(AuthSessionService);

    service.login({ username: 'mission-house', password: 'Password123!' }).subscribe((session) => {
      expect(session.token).toBe('id-token');
      expect(sessions.session()?.accountId).toBe('acct-1');
    });

    const request = http.expectOne('https://api.gogiveanywhere.com/dev/login');
    expect(request.request.body).toEqual({
      username: 'mission-house',
      password: 'Password123!',
      new_password: '',
      session: '',
      mfa_type: '',
      otp_code: '',
      country_code: 'US',
    });

    request.flush({
      username: 'mission-house',
      token: 'id-token',
      access_token: 'access-token',
      refresh_token: 'refresh-token',
      account_id: 'acct-1',
      organization_id: 'org-1',
      account_type: 'organization',
      user_account_status: 'confirmed',
      expires_in: 3600,
      time_issue: new Date().toISOString(),
    });
  });

  it('stores wrapped token responses from the login API', () => {
    service.login({ username: 'staff-user', password: 'Password123!' }).subscribe((session) => {
      expect(session.token).toBe('wrapped-token');
      expect(session.organizationId).toBe('org-2');
    });

    const request = http.expectOne('https://api.gogiveanywhere.com/dev/login');
    request.flush({
      token_response: {
        username: 'staff-user',
        token: 'wrapped-token',
        access_token: 'access-token',
        refresh_token: 'refresh-token',
        account_id: 'staff-1',
        organization_id: 'org-2',
        account_type: 'staff',
        user_account_status: 'confirmed',
        expires_in: 3600,
        time_issue: new Date().toISOString(),
      },
    });
  });

  it('preserves top-level account fields when the token response is wrapped', () => {
    service.login({ username: 'mixed-user', password: 'Password123!' }).subscribe((session) => {
      expect(session.token).toBe('wrapped-token');
      expect(session.accountId).toBe('acct-top');
      expect(session.organizationId).toBe('org-top');
      expect(session.accountType).toBe('organization');
    });

    const request = http.expectOne('https://api.gogiveanywhere.com/dev/login');
    request.flush({
      account_id: 'acct-top',
      organization_id: 'org-top',
      account_type: 'organization',
      user_account_status: 'active',
      token_response: {
        username: 'mixed-user',
        token: 'wrapped-token',
        access_token: 'access-token',
        refresh_token: 'refresh-token',
        expires_in: 3600,
        time_issue: new Date().toISOString(),
      },
    });
  });

  it('uses the legacy-compatible account recovery API contracts', () => {
    service.requestPasswordReset({ username: 'mission-house' }).subscribe();
    const forgotPassword = http.expectOne('https://api.gogiveanywhere.com/dev/password/forgot');
    expect(forgotPassword.request.method).toBe('POST');
    expect(forgotPassword.request.body).toEqual({ username: 'mission-house' });
    forgotPassword.flush({});

    service.resetPassword({ username: 'mission-house', password: 'NewPassword123!', code: '123456' }).subscribe();
    const resetPassword = http.expectOne('https://api.gogiveanywhere.com/dev/password/forgot');
    expect(resetPassword.request.method).toBe('PUT');
    expect(resetPassword.request.body).toEqual({ username: 'mission-house', password: 'NewPassword123!', code: '123456' });
    resetPassword.flush({});

    service.requestUsername('hello@example.org').subscribe();
    const forgotUsername = http.expectOne('https://api.gogiveanywhere.com/dev/login/username/forgot');
    expect(forgotUsername.request.method).toBe('POST');
    expect(forgotUsername.request.body).toEqual({ email: 'hello@example.org' });
    forgotUsername.flush({});
  });
});
