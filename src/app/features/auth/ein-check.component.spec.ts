import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { EinCheckComponent } from './ein-check.component';

vi.mock('@syncfusion/ej2-angular-buttons', () => ({
  ButtonModule: class {},
  ButtonComponent: class {},
}));
vi.mock('@syncfusion/ej2-angular-inputs', () => ({
  TextBoxModule: class {},
  TextBoxComponent: class {},
}));

describe('EIN recovery', () => {
  let auth: AuthService;
  let http: HttpTestingController;
  const router = { navigate: vi.fn(async () => true) };
  const queryParams = {
    plandetails: 'encoded-plan',
    referral_code: 'partner',
    communityId: 'community',
  };
  const draft = {
    username: 'test',
    email: 'test@example.org',
    ein: '123456789',
    password: 'do-not-store',
    subscription: 'grow',
    billingFrequency: 'monthly',
    referralCode: 'partner',
    promoCode: 'promotion',
  };
  beforeEach(() => {
    router.navigate.mockClear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthSessionService, useValue: {} },
        { provide: Router, useValue: router },
        { provide: ActivatedRoute, useValue: { snapshot: { queryParams } } },
      ],
    });
    auth = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
    auth.saveOrganizationSignupDraft(draft);
  });
  afterEach(() => {
    http.verify();
    auth.clearPendingEmailVerification();
  });
  const page = () => TestBed.runInInjectionContext(() => new EinCheckComponent());
  const signupRequest = () =>
    http.expectOne((request) => request.method === 'POST' && request.url.endsWith('/organization'));

  it('keeps a defensive in-memory draft without the password', () => {
    const saved = auth.getOrganizationSignupDraft();
    expect(saved).not.toHaveProperty('password');
    expect(saved).toMatchObject({ subscription: 'grow', referralCode: 'partner' });
    expect(sessionStorage.getItem('signUpDataRef')).toBeNull();
  });
  it('returns to the source signup URL with pricing and invitation context', () => {
    page().correctEin();
    expect(router.navigate).toHaveBeenCalledWith(['/signup/organizationsignup'], { queryParams });
    http.expectNone(() => true);
  });
  it('requires re-entered credentials before retrying', () => {
    const component = page();
    component.continueNewOrganization();
    expect(component.form.invalid).toBe(true);
    http.expectNone(() => true);
  });
  it('retries with ignore_ein and preserved plan then continues to verification exactly once', () => {
    const component = page();
    component.form.controls.password.setValue('reentered-password');
    component.continueNewOrganization();
    component.continueNewOrganization();
    const request = signupRequest();
    expect(request.request.body).toMatchObject({
      ignore_ein: true,
      password: 'reentered-password',
      subscription: 'grow',
      billing_frequency: 'monthly',
      referral_code: 'partner',
      promo_code: 'promotion',
    });
    request.flush({ account_id: 'new-account' });
    expect(auth.getOrganizationSignupDraft()).toBeNull();
    expect(auth.pendingEmailVerification()?.accountId).toBe('new-account');
    expect(component.form.controls.password.value).toBe('');
    expect(router.navigate).toHaveBeenCalledWith(['/auth/emailverification'], { queryParams });
    component.continueNewOrganization();
    http.expectNone(() => true);
  });
  it('retains draft after a failed retry and never declares verification success', () => {
    const component = page();
    component.form.controls.password.setValue('reentered-password');
    component.continueNewOrganization();
    signupRequest().flush({}, { status: 503, statusText: 'Unavailable' });
    expect(auth.getOrganizationSignupDraft()).not.toBeNull();
    expect(component.busy()).toBe(false);
    expect(router.navigate).not.toHaveBeenCalled();
  });
  it('does not treat another failed EIN as a created account', () => {
    const component = page();
    component.form.controls.password.setValue('reentered-password');
    component.continueNewOrganization();
    signupRequest().flush({ status: 'failed_ein' });
    expect(component.errorMessage()).toContain('still not accepted');
    expect(router.navigate).not.toHaveBeenCalled();
  });
  it('handles expired drafts without sending a partial signup', () => {
    auth.clearOrganizationSignupDraft();
    const component = page();
    component.form.controls.password.setValue('reentered-password');
    component.continueNewOrganization();
    expect(component.errorMessage()).toContain('expired');
    http.expectNone(() => true);
  });
});
