import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { LoginPage } from './login.page';

describe('Login MFA', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [LoginPage],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
  });
  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
    localStorage.clear();
  });
  it('renders an accessible session timeout message', async () => {
    TestBed.inject(AuthSessionService).sessionTimedOut.set(true);
    const fixture = TestBed.createComponent(LoginPage);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('[role="alert"]').textContent).toContain(
      'Your session has expired. Please log in again.',
    );
  });
  it('reveals each password independently without changing values or submitting', async () => {
    const fixture = TestBed.createComponent(LoginPage);
    fixture.componentInstance.challengeMode = 'new-password';
    fixture.componentInstance.loginForm.patchValue({
      password: 'Original-pass1!',
      newPassword: 'Replacement-pass2!',
      confirmPassword: 'Replacement-pass2!',
    });
    await fixture.whenStable();
    const before = fixture.componentInstance.loginForm.getRawValue();
    const fields = Array.from(fixture.nativeElement.querySelectorAll('app-password-field')) as HTMLElement[];
    expect(fields.length).toBe(3);
    for (const field of fields) {
      const button = field.querySelector('button')!;
      const input = field.querySelector('input')!;
      expect(input.type).toBe('password');
      expect(button.type).toBe('button');
      button.click();
      await fixture.whenStable();
      expect(input.type).toBe('text');
      expect(button.getAttribute('aria-pressed')).toBe('true');
      expect(button.getAttribute('aria-label')).toMatch(/^Hide /);
      for (const other of fields.filter(candidate => candidate !== field)) {
        expect(other.querySelector('input')!.type).toBe('password');
      }
      expect(fixture.componentInstance.loginForm.getRawValue()).toEqual(before);
      expect(fixture.componentInstance.submitted).toBe(false);
      button.click();
      await fixture.whenStable();
      expect(input.type).toBe('password');
      expect(button.getAttribute('aria-pressed')).toBe('false');
    }
  });
  async function challenge(type: string) {
    const f = TestBed.createComponent(LoginPage);
    await f.whenStable();
    f.componentInstance.loginForm.patchValue({ username: 'test-user', password: 'test-password' });
    f.componentInstance.onSubmit();
    TestBed.inject(HttpTestingController)
      .expectOne('https://api.gogiveanywhere.com/dev/login')
      .flush({
        account_id: 'test-org',
        mfa_required_response: { mfa_type: type, session: 'challenge-session' },
      });
    await f.whenStable();
    return f;
  }
  for (const type of ['SMS', 'SOFTWARE_TOKEN_MFA']) {
    it(`renders an asynchronous ${type} challenge without another user click`, async () => {
      const f = await challenge(type);
      expect(f.nativeElement.textContent).toContain('Verify your identity');
      expect(f.nativeElement.textContent).toContain(
        type === 'SMS' ? 'registered phone' : 'authenticator app',
      );
      expect(f.nativeElement.querySelector('[formControlName="otpCode"]')).not.toBeNull();
      expect(localStorage.getItem('currentUser')).toBeNull();
    });
  }
  it('preserves challenge context and leading zeros, then signs in only after verification', async () => {
    const f = await challenge('SMS');
    const router = TestBed.inject(Router);
    vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    f.componentInstance.loginForm.controls.otpCode.setValue('012345');
    f.componentInstance.onSubmit();
    const req = TestBed.inject(HttpTestingController).expectOne(
      'https://api.gogiveanywhere.com/dev/login/mfa/verify/012345',
    );
    expect(req.request.body).toEqual({
      account_id: 'test-org',
      code: '012345',
      username: 'test-user',
      session: 'challenge-session',
      mfa_type: 'SMS',
      access_token: '',
    });
    req.flush({
      token: 'test-token',
      account_type: 'organization',
      user_account_status: 'onboarded',
      account_id: 'test-org',
      expires_in: 3600,
    });
    await f.whenStable();
    expect(localStorage.getItem('currentUser')).not.toBeNull();
    expect(router.navigateByUrl).toHaveBeenCalledWith('/dashboard');
  });
  it('keeps the challenge for retry after an invalid code and can cancel', async () => {
    const f = await challenge('SMS');
    f.componentInstance.loginForm.controls.otpCode.setValue('123456');
    f.componentInstance.onSubmit();
    TestBed.inject(HttpTestingController)
      .expectOne('https://api.gogiveanywhere.com/dev/login/mfa/verify/123456')
      .flush({}, { status: 400, statusText: 'Invalid code' });
    await f.whenStable();
    expect(f.nativeElement.textContent).toContain('We could not verify');
    expect(f.componentInstance.challengeMode).toBe('mfa');
    expect(localStorage.getItem('currentUser')).toBeNull();
    f.componentInstance.restartLogin();
    expect(f.componentInstance.challengeMode).toBe('password');
    expect(f.componentInstance.loginForm.controls.password.value).toBe('');
  });

  for (const status of ['confirmed', 'onboarding']) {
    it('sends a nonprofit with status ' + status + ' to onboarding after login', async () => {
      const fixture = TestBed.createComponent(LoginPage);
      await fixture.whenStable();
      const router = TestBed.inject(Router);
      vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
      fixture.componentInstance.loginForm.patchValue({
        username: 'homeagain',
        password: 'test-password',
      });
      fixture.componentInstance.onSubmit();
      TestBed.inject(HttpTestingController)
        .expectOne('https://api.gogiveanywhere.com/dev/login')
        .flush({
          token: 'test-token',
          account_type: 'organization',
          account_id: 'test-org',
          user_account_status: status,
          expires_in: 3600,
        });
      await fixture.whenStable();
      expect(router.navigateByUrl).toHaveBeenCalledWith('/signup/account-onboarding');
    });
  }
  it('rejects incomplete codes without an API call', async () => {
    const f = await challenge('SMS');
    f.componentInstance.loginForm.controls.otpCode.setValue('123');
    f.componentInstance.onSubmit();
    expect(f.componentInstance.errorMessage).toContain('6-digit');
    TestBed.inject(HttpTestingController).expectNone((r) => r.url.includes('/mfa/verify'));
  });
});
