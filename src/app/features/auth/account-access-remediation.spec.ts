import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, Router } from '@angular/router';
import { AccountRecoveryPage } from './account-recovery.page';
import { LoginPage } from './login.page';
import { SignupPage } from './signup.page';

describe('Spreadsheet account-access regressions', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AccountRecoveryPage, LoginPage, SignupPage],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting(), {
        provide: ActivatedRoute,
        useValue: { snapshot: { data: { recoveryMode: 'password' }, queryParams: {}, queryParamMap: convertToParamMap({}) } },
      }],
    });
  });
  afterEach(() => TestBed.inject(HttpTestingController).verify());

  it('requests password recovery using only the username and restores asynchronous state', async () => {
    const fixture = TestBed.createComponent(AccountRecoveryPage);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('[formControlName="email"]')).toBeNull();
    fixture.componentInstance.form.controls.username.setValue('nonprofit');
    fixture.componentInstance.submit();
    const request = TestBed.inject(HttpTestingController).expectOne(r => r.url.endsWith('/password/forgot'));
    expect(request.request.body).toEqual({ username: 'nonprofit' });
    request.flush({}, { status: 500, statusText: 'Unavailable' });
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('We could not complete');
    expect(fixture.nativeElement.querySelector('button[type="submit"]').disabled).toBe(false);
  });

  it('redirects to Update Password after the backend confirms code delivery', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    const fixture = TestBed.createComponent(AccountRecoveryPage);
    await fixture.whenStable();
    fixture.componentInstance.form.controls.username.setValue(' joe-demo-org999 ');
    fixture.componentInstance.submit();
    const request = TestBed.inject(HttpTestingController).expectOne(r => r.url.endsWith('/password/forgot'));
    request.flush({ status: 'RESET_REQUIRED', code_sent: true, success: false, message: ' ' });
    await fixture.whenStable();
    expect(navigate).toHaveBeenCalledWith(['/auth/updatepassword'], {
      queryParams: { username: 'joe-demo-org999' },
    });
  });

  it('does not redirect when the backend explicitly reports no code was sent', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    const fixture = TestBed.createComponent(AccountRecoveryPage);
    await fixture.whenStable();
    fixture.componentInstance.form.controls.username.setValue('joe-demo-org999');
    fixture.componentInstance.submit();
    TestBed.inject(HttpTestingController).expectOne(r => r.url.endsWith('/password/forgot'))
      .flush({ status: 'CONFIRMED', code_sent: false });
    await fixture.whenStable();
    expect(navigate).not.toHaveBeenCalled();
    expect(fixture.componentInstance.errorMessage).toContain('verification code');
  });
  it('toggles the actual Syncfusion password input without submitting login', async () => {
    const fixture = TestBed.createComponent(LoginPage);
    await fixture.whenStable();
    const password = () => fixture.nativeElement.querySelector('input[aria-label="Password"]');
    expect(password().type).toBe('password');
    fixture.nativeElement.querySelector('button[aria-label="Show password"]').click();
    await fixture.whenStable();
    expect(password().type).toBe('text');
    fixture.nativeElement.querySelector('button[aria-label="Hide password"]').click();
    await fixture.whenStable();
    expect(password().type).toBe('password');
    TestBed.inject(HttpTestingController).expectNone(r => r.url.endsWith('/login'));
  });

  for (const success of [true, false]) {
    it(`recovers the organization signup button after asynchronous ${success ? 'success' : 'failure'}`, async () => {
      vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
      const fixture = TestBed.createComponent(SignupPage);
      await fixture.whenStable();
      fixture.componentInstance.signupForm.patchValue({ username: 'test-nonprofit', email: 'test@example.org', ein: '123456789', password: 'Password123!' });
      fixture.componentInstance.onSubmit();
      const request = TestBed.inject(HttpTestingController).expectOne(r => r.method === 'POST');
      if (success) request.flush({ account_id: 'test-created-account' });
      else request.flush({}, { status: 400, statusText: 'Invalid account' });
      await fixture.whenStable();
      expect(fixture.nativeElement.querySelector('button[type="submit"]').disabled).toBe(false);
      expect(fixture.nativeElement.textContent).not.toContain('Creating Account');
      expect(fixture.nativeElement.textContent).toContain(success ? 'Your account was created' : 'We could not create the account');
    });
  }
});
