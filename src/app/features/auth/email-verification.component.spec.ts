import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { EmailVerificationComponent } from './email-verification.component';

vi.mock('@syncfusion/ej2-angular-buttons', () => ({
  ButtonModule: class {},
  ButtonComponent: class {},
}));
vi.mock('@syncfusion/ej2-angular-inputs', () => ({
  TextBoxModule: class {},
  TextBoxComponent: class {},
}));

describe('Email verification source contracts', () => {
  let page: EmailVerificationComponent;
  let auth: AuthService;
  let http: HttpTestingController;
  const router = {
    navigate: vi.fn(async () => true),
    createUrlTree: vi.fn(() => '/signup/account-onboarding?ref=source'),
  };
  let queryParams: Record<string, string>;
  beforeEach(() => {
    sessionStorage.removeItem('pending-email-verification');
    router.navigate.mockClear();
    queryParams = { ref: 'source' };
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthSessionService, useValue: { session: signal(null) } },
        { provide: Router, useValue: router },
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { queryParams, queryParamMap: convertToParamMap(queryParams) } },
        },
      ],
    });
    auth = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
    page = TestBed.runInInjectionContext(() => new EmailVerificationComponent());
  });
  afterEach(() => {
    http.verify();
    sessionStorage.removeItem('pending-email-verification');
  });
  const request = (path: string) => http.expectOne((value) => value.url.endsWith(path));

  it('persists only account identity, not credentials or codes', () => {
    auth.prepareEmailVerification('account', 'organization');
    expect(JSON.parse(sessionStorage.getItem('pending-email-verification')!)).toEqual({
      accountId: 'account',
      accountType: 'organization',
    });
  });
  it('verifies through the source contract and requires login rather than fabricating authentication', () => {
    auth.prepareEmailVerification('account', 'organization');
    page.form.controls.code.setValue('123456');
    page.verify();
    page.verify();
    const verification = request('/account/email/verify');
    expect(verification.request.method).toBe('POST');
    expect(verification.request.body).toEqual({ account_id: 'account', code: '123456' });
    verification.flush({});
    expect(auth.pendingEmailVerification()).toBeNull();
    expect(page.form.controls.code.value).toBe('');
    expect(router.createUrlTree).toHaveBeenCalledWith(['/signup/account-onboarding'], {
      queryParams,
    });
    expect(router.navigate).toHaveBeenCalledWith(['/auth/login'], {
      queryParams: { returnUrl: '/signup/account-onboarding?ref=source' },
    });
  });
  it('retains context and permits retry after an invalid code', () => {
    auth.prepareEmailVerification('account', 'individual');
    page.form.controls.code.setValue('wrong');
    page.verify();
    request('/account/email/verify').flush({}, { status: 400, statusText: 'Invalid code' });
    expect(auth.pendingEmailVerification()?.accountId).toBe('account');
    expect(page.busy()).toBe(false);
    expect(router.navigate).not.toHaveBeenCalled();
  });
  it('preserves white-label return destination through verification and login', () => {
    const returnUrl = '/individual/pledgedonation/campaign?ownerId=organization&iswhitelabel=true';
    Object.defineProperty(TestBed.inject(ActivatedRoute).snapshot, 'queryParamMap', { value: convertToParamMap({ returnUrl }) });
    auth.prepareEmailVerification('account', 'individual');
    page.form.controls.code.setValue('123456');
    page.verify();
    request('/account/email/verify').flush({});
    expect(router.navigate).toHaveBeenCalledWith(['/auth/login'], { queryParams: { returnUrl } });
  });
  it('does not accept a protocol-relative external verification return URL', () => {
    Object.defineProperty(TestBed.inject(ActivatedRoute).snapshot, 'queryParamMap', { value: convertToParamMap({ returnUrl: '//example.org' }) });
    auth.prepareEmailVerification('account', 'individual');
    page.form.controls.code.setValue('123456');
    page.verify();
    request('/account/email/verify').flush({});
    expect(router.createUrlTree).toHaveBeenCalledWith(['/individualdashboard'], { queryParams });
  });
  it('blocks missing context and whitespace codes without issuing requests', () => {
    page.form.controls.code.setValue(' ');
    page.verify();
    expect(page.form.invalid).toBe(true);
    page.form.controls.code.setValue('123456');
    page.verify();
    expect(page.errorMessage()).toContain('context is missing');
    http.expectNone(() => true);
  });
  it('resends once using the source account endpoint and blocks duplicate clicks', () => {
    auth.prepareEmailVerification('account', 'organization');
    page.resend();
    page.resend();
    request('/account/email/sendcode').flush({});
    expect(page.busy()).toBe(false);
    expect(page.statusMessage()).toContain('requested');
  });
  it('does not navigate when a different signup replaces the pending account', () => {
    auth.prepareEmailVerification('account', 'organization');
    page.form.controls.code.setValue('123456');
    page.verify();
    auth.prepareEmailVerification('other', 'individual');
    request('/account/email/verify').flush({});
    expect(router.navigate).not.toHaveBeenCalled();
    expect(auth.pendingEmailVerification()?.accountId).toBe('other');
  });
  it('encodes username-based resend and never makes automatic outreach on page load', () => {
    http.expectNone(() => true);
    auth.sendPendingEmailVerification('a/b').subscribe();
    request('/login/sendcode/a%2Fb').flush({});
  });
  it('handles malformed saved context without clearing unrelated browser data', () => {
    sessionStorage.setItem('pending-email-verification', '{');
    sessionStorage.setItem('verification-test-unrelated', 'keep');
    expect(auth.pendingEmailVerification()).toBeNull();
    auth.clearPendingEmailVerification();
    expect(sessionStorage.getItem('verification-test-unrelated')).toBe('keep');
    sessionStorage.removeItem('verification-test-unrelated');
  });
});
