// Controller tests isolate vendor rendering while retaining the real forms and router behavior.
vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);

import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter, Router } from '@angular/router';
import { of, Subject } from 'rxjs';
import { AuthService } from '../../core/auth/auth.service';
import { SignupPage } from './signup.page';

describe('SignupPage attribution', () => {
  const auth = {
    getOrganizationSignupDraft: vi.fn(() => null),
    saveOrganizationSignupDraft: vi.fn(),
    clearOrganizationSignupDraft: vi.fn(),
    prepareEmailVerification: vi.fn(),
    registerOrganization: vi.fn(() => of({})),
    registerIndividual: vi.fn(() => of({})),
  };

  beforeEach(() => {
    localStorage.removeItem('communityId');
    auth.saveOrganizationSignupDraft.mockClear();
    auth.clearOrganizationSignupDraft.mockClear();
    auth.prepareEmailVerification.mockClear();
    auth.registerOrganization.mockReset().mockReturnValue(of({}));
    auth.registerIndividual.mockReset().mockReturnValue(of({}));
    TestBed.overrideComponent(SignupPage, {
      set: { imports: [], template: '' },
    });
    TestBed.configureTestingModule({
      imports: [SignupPage],
      providers: [
        provideRouter([
          { path: 'signup/organizationsignup', component: SignupPage },
          { path: 'signup/individualsignup', component: SignupPage },
        ]),
        { provide: AuthService, useValue: auth },
      ],
    });
  });

  afterEach(() => localStorage.removeItem('communityId'));

  it('requires exactly nine ASCII digits for an organization EIN', async () => {
    await TestBed.inject(Router).navigateByUrl('/signup/organizationsignup');
    const fixture = TestBed.createComponent(SignupPage);
    fixture.detectChanges();
    const page = fixture.componentInstance;
    page.signupForm.patchValue({ username: 'nonprofit', email: 'test@example.org', password: 'Password123!' });
    for (const ein of ['', '12345678', '1234567890', '12-3456789', '12345678a', '１２３４５６７８９']) {
      page.signupForm.controls.ein.setValue(ein);
      expect(page.signupForm.controls.ein.invalid).toBe(true);
      page.onSubmit();
      expect(auth.registerOrganization).not.toHaveBeenCalled();
    }
    page.signupForm.controls.ein.setValue('012345678');
    expect(page.signupForm.controls.ein.valid).toBe(true);
    expect(page.signupForm.controls.ein.value).toBe('012345678');
  });

  it('hands a successful signup to email verification and removes the password', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/signup/organizationsignup?ref=partner');
    const fixture = TestBed.createComponent(SignupPage);
    fixture.detectChanges();
    const navigation = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    auth.registerOrganization.mockReturnValueOnce(of({ account_id: 'created-account' }));
    fixture.componentInstance.signupForm.patchValue({
      username: 'nonprofit',
      email: 'test@example.org',
      ein: '123456789',
      password: 'Password123!',
    });
    fixture.componentInstance.onSubmit();
    expect(auth.prepareEmailVerification).toHaveBeenCalledWith('created-account', 'organization');
    expect(navigation).toHaveBeenCalledWith(['/auth/emailverification'], expect.any(Object));
    expect(fixture.componentInstance.signupForm.controls.password.value).toBe('');
  });

  it('does not treat a failed EIN response as a created account', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/signup/organizationsignup');
    const navigation = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    const fixture = TestBed.createComponent(SignupPage);
    fixture.detectChanges();
    auth.registerOrganization.mockReturnValueOnce(of({ status: 'failed_ein' }));
    fixture.componentInstance.signupForm.patchValue({
      username: 'nonprofit',
      email: 'test@example.org',
      ein: '123456789',
      password: 'Password123!',
    });
    fixture.componentInstance.onSubmit();
    expect(auth.prepareEmailVerification).not.toHaveBeenCalled();
    expect(fixture.componentInstance.errorMessage).toContain('EIN');
    expect(navigation).toHaveBeenCalledWith(['/auth/eincheck'], expect.any(Object));
  });

  it('hydrates plan, billing, promo, and referral aliases from the URL', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl(
      '/signup/organizationsignup?plan=Grow&billingCycle=monthly&promoCode=SAVE&referralCode=PARTNER',
    );
    const fixture = TestBed.createComponent(SignupPage);
    fixture.detectChanges();

    expect(fixture.componentInstance.signupForm.getRawValue()).toEqual(
      expect.objectContaining({
        subscription: 'grow',
        billingFrequency: 'monthly',
        promoCode: 'SAVE',
        referralCode: 'PARTNER',
      }),
    );
  });

  it('submits preserved attribution with the organization account payload', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl(
      '/signup/organizationsignup?subscription=impact&billing_frequency=annually&promo_code=PROMO&ref=REFERRER',
    );
    const fixture = TestBed.createComponent(SignupPage);
    fixture.detectChanges();
    fixture.componentInstance.signupForm.patchValue({
      email: 'team@example.org',
      ein: '123456789',
      username: 'example-team',
      password: 'Password123!',
    });

    fixture.componentInstance.onSubmit();

    expect(auth.registerOrganization).toHaveBeenCalledWith({
      username: 'example-team',
      email: 'team@example.org',
      password: 'Password123!',
      ein: '123456789',
      subscription: 'impact',
      billingFrequency: 'annually',
      promoCode: 'PROMO',
      referralCode: 'REFERRER',
    });
  });

  it('rejects usernames with spaces and enforces the organization username limit', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/signup/organizationsignup');
    const page = TestBed.createComponent(SignupPage).componentInstance;
    page.signupForm.controls.username.setValue('two words');
    expect(page.signupForm.controls.username.invalid).toBe(true);
    page.signupForm.controls.username.setValue('x'.repeat(25));
    expect(page.signupForm.controls.username.hasError('maxlength')).toBe(true);
    page.signupForm.controls.username.setValue('valid-name');
    expect(page.signupForm.controls.username.valid).toBe(true);
  });

  it.each(['short1!', 'password123!', 'PASSWORD123!', 'Password!!!', 'Password123'])(
    'rejects a password missing a source requirement: %s',
    async (password) => {
      const router = TestBed.inject(Router);
      await router.navigateByUrl('/signup/organizationsignup');
      const page = TestBed.createComponent(SignupPage).componentInstance;
      page.signupForm.patchValue({
        username: 'valid',
        email: 'test@example.org',
        ein: '123456789',
        password,
      });
      page.onSubmit();
      expect(page.signupForm.controls.password.invalid).toBe(true);
      expect(auth.registerOrganization).not.toHaveBeenCalled();
    },
  );

  it('hydrates REFPROG and passes it only to individual registration without requiring EIN', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/signup/individualsignup?REFPROG=SUPPORT');
    const page = TestBed.createComponent(SignupPage).componentInstance;
    page.signupForm.patchValue({
      username: 'supporter',
      email: 'test@example.org',
      password: 'Password123!',
    });
    page.onSubmit();
    expect(auth.registerIndividual).toHaveBeenCalledWith({
      username: 'supporter',
      email: 'test@example.org',
      password: 'Password123!',
      referralProgramCode: 'SUPPORT',
    });
    expect(auth.registerOrganization).not.toHaveBeenCalled();
  });

  it('applies referral codes in uppercase and respects removal of a query promo code', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/signup/organizationsignup?promocode=REMOVE');
    const page = TestBed.createComponent(SignupPage).componentInstance;
    page.openCodeDialog('referralCode');
    page.codeForm.controls.code.setValue(' partner ');
    page.applyCode();
    expect(page.signupForm.controls.referralCode.value).toBe('PARTNER');
    expect(page.codeDialog).toBeNull();
    page.signupForm.patchValue({
      username: 'valid',
      email: 'test@example.org',
      ein: '123456789',
      password: 'Password123!',
      promoCode: '',
    });
    page.onSubmit();
    expect(auth.registerOrganization).toHaveBeenCalledWith(
      expect.objectContaining({ promoCode: '', referralCode: 'PARTNER' }),
    );
  });

  it('preserves invitation fields in the draft and request and saves only a navigation hint on success', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl(
      '/signup/organizationsignup?communityid=community-1&emailid=email-1&actionid=action-1',
    );
    const page = TestBed.createComponent(SignupPage).componentInstance;
    vi.spyOn(router, 'navigate').mockResolvedValue(true);
    auth.registerOrganization.mockReturnValueOnce(of({ account_id: 'created' }));
    page.signupForm.patchValue({
      username: 'valid',
      email: 'test@example.org',
      ein: '123456789',
      password: 'Password123!',
    });
    page.onSubmit();
    const invitation = { communityId: 'community-1', emailId: 'email-1', actionId: 'action-1' };
    expect(auth.saveOrganizationSignupDraft).toHaveBeenCalledWith(
      expect.objectContaining(invitation),
    );
    expect(auth.registerOrganization).toHaveBeenCalledWith(expect.objectContaining(invitation));
    expect(localStorage.getItem('communityId')).toBe('community-1');
  });

  it('does not store a community hint after a failed EIN response', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/signup/organizationsignup?communityid=community-1');
    const page = TestBed.createComponent(SignupPage).componentInstance;
    vi.spyOn(router, 'navigate').mockResolvedValue(true);
    auth.registerOrganization.mockReturnValueOnce(of({ status: 'failed_ein' }));
    page.signupForm.patchValue({
      username: 'valid',
      email: 'test@example.org',
      ein: '123456789',
      password: 'Password123!',
    });
    page.onSubmit();
    expect(localStorage.getItem('communityId')).toBeNull();
    expect(auth.prepareEmailVerification).not.toHaveBeenCalled();
  });

  it.each([
    '/signup/individualsignup?REFPROG=NEW',
    '/signup/organizationsignup?accountType=individual',
    '/signup/organizationsignup?communityid=new-community',
  ])('ignores a pending signup after navigating to %s', async (url) => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/signup/organizationsignup?communityid=old-community');
    const page = TestBed.createComponent(SignupPage).componentInstance;
    const pending = new Subject<Record<string, unknown>>();
    auth.registerOrganization.mockReturnValueOnce(pending);
    page.signupForm.patchValue({
      username: 'valid',
      email: 'test@example.org',
      ein: '123456789',
      password: 'Password123!',
    });
    page.onSubmit();
    expect(page.isSubmitting).toBe(true);

    await router.navigateByUrl(url);
    expect(pending.observed).toBe(false);
    expect(page.isSubmitting).toBe(false);
    const navigation = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    pending.next({ account_id: 'stale-account' });
    pending.next({ status: 'failed_ein' });
    pending.complete();

    expect(navigation).not.toHaveBeenCalled();
    expect(auth.prepareEmailVerification).not.toHaveBeenCalled();
    expect(auth.clearOrganizationSignupDraft).not.toHaveBeenCalled();
    expect(localStorage.getItem('communityId')).toBeNull();
    expect(page.signupForm.controls.password.value).toBe('Password123!');
    expect(page.successMessage).toBe('');
    expect(page.errorMessage).toBe('');
  });

  it('does not let an old error or finalization affect a newer pending submission', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/signup/organizationsignup');
    const page = TestBed.createComponent(SignupPage).componentInstance;
    const oldRequest = new Subject<Record<string, unknown>>();
    const newRequest = new Subject<Record<string, unknown>>();
    auth.registerOrganization.mockReturnValueOnce(oldRequest);
    auth.registerIndividual.mockReturnValueOnce(newRequest);
    page.signupForm.patchValue({
      username: 'valid',
      email: 'test@example.org',
      ein: '123456789',
      password: 'Password123!',
    });
    page.onSubmit();
    await router.navigateByUrl('/signup/individualsignup?REFPROG=NEW');
    page.onSubmit();
    expect(newRequest.observed).toBe(true);
    oldRequest.error(new Error('Late failure'));
    expect(page.isSubmitting).toBe(true);
    expect(page.errorMessage).toBe('');
    newRequest.complete();
    expect(page.isSubmitting).toBe(false);
  });

  it.each([
    { response: { account_id: 'created-account' }, destination: '/auth/emailverification' },
    { response: { status: 'failed_ein' }, destination: '/auth/eincheck' },
  ])('uses the submitted query snapshot for $destination', async ({ response, destination }) => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl(
      '/signup/organizationsignup?ref=original&communityid=original-community',
    );
    const route = TestBed.inject(ActivatedRoute);
    const page = TestBed.createComponent(SignupPage).componentInstance;
    const pending = new Subject<Record<string, unknown>>();
    auth.registerOrganization.mockReturnValueOnce(pending);
    page.signupForm.patchValue({
      username: 'valid',
      email: 'test@example.org',
      ein: '123456789',
      password: 'Password123!',
    });
    page.onSubmit();
    // Isolate the snapshot guarantee from the navigation cancellation behavior above.
    route.snapshot.queryParams = { ref: 'later', communityid: 'later-community' };
    const navigation = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    pending.next(response);
    pending.complete();
    expect(navigation).toHaveBeenCalledWith([destination], {
      queryParams: { ref: 'original', communityid: 'original-community' },
    });
  });
});
