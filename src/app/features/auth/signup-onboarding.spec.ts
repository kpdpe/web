import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { AuthSession, AuthSessionService } from '../../core/auth/auth-session.service';
import { AccountOnboardingComponent } from './account-onboarding.component';
import { StripeVerificationComponent } from './stripe-verification.component';
import { UploadDeterminationLetterComponent } from './upload-determination-letter.component';

vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);

const organization: AuthSession = {
  accountId: 'actor',
  organizationId: 'tenant',
  accountType: 'organization',
  username: 'test',
  token: 'test-token',
  accessToken: '',
  refreshToken: '',
  statusOfAccount: 'confirmed',
  expiresIn: 3600,
  timeIssue: new Date().toISOString(),
};

describe('Signup onboarding source contracts', () => {
  const session = signal<AuthSession | null>(organization);
  const router = { navigate: vi.fn(async () => true) };
  let http: HttpTestingController;
  const queryParams = { onboarding: 'true', ps: 'true', referral: 'reference' };

  beforeEach(() => {
    session.set({ ...organization });
    router.navigate.mockClear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: AuthSessionService,
          useValue: { session, setSession: (value: AuthSession) => session.set(value) },
        },
        { provide: Router, useValue: router },
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { queryParams, queryParamMap: convertToParamMap(queryParams) } },
        },
      ],
    });
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());
  const request = (path: string) => http.expectOne((value) => value.url.endsWith(path));

  function onboarding(complete: boolean, types: unknown[] = []) {
    const page = TestBed.runInInjectionContext(() => new AccountOnboardingComponent());
    page.ngOnInit();
    TestBed.tick();
    request('/tenant/onboarded').flush(complete);
    request('/organization/tenant/profile').flush({ types });
    return page;
  }
  function verification() {
    const page = TestBed.runInInjectionContext(() => new StripeVerificationComponent());
    page.ngOnInit();
    TestBed.tick();
    return page;
  }
  function upload() {
    const page = TestBed.runInInjectionContext(() => new UploadDeterminationLetterComponent());
    page.ngOnInit();
    TestBed.tick();
    return page;
  }

  it('routes incomplete nonprofit profiles to category/mission with query context', () => {
    const page = onboarding(false);
    page.continue();
    expect(router.navigate).toHaveBeenCalledWith(['/signup/nonprofitinfo'], { queryParams });
    http.expectNone((value) => value.method === 'POST');
  });
  it('gets the provider URL for the actor, not the tenant, and rejects unsafe URLs', () => {
    const page = onboarding(false, [{ category_id: 'education' }]);
    const redirect = vi.spyOn(page, 'redirectToOnboarding').mockImplementation(() => {});
    page.continue();
    request('/actor/onboarding/organization').flush('javascript:alert(1)');
    expect(redirect).not.toHaveBeenCalled();
    expect(page.errorMessage()).toContain('secure onboarding link');
  });
  it('completes a start plan, preserving session metadata without restarting requests', () => {
    const page = onboarding(true);
    page.continue();
    const status = request('/organization/onboarded');
    expect(status.request.method).toBe('POST');
    expect(status.request.body).toEqual({ account_id: 'actor' });
    status.flush({ status: 'onboarded' });
    TestBed.tick();
    request('/organization/tenant/subscription').flush({
      current_subscription_info: { subscription: 'start' },
    });
    TestBed.tick();
    expect(session()?.statusOfAccount).toBe('onboarded');
    expect(router.navigate).toHaveBeenCalledWith(['/dashboard'], { queryParams });
    expect(page.isSubmitting()).toBe(false);
  });
  it('routes required letters before fetching subscription', () => {
    const page = onboarding(true);
    page.continue();
    request('/organization/onboarded').flush({ require_upload_determination_letter: true });
    expect(router.navigate).toHaveBeenCalledWith(['/signup/uploaddeterminationletter'], {
      queryParams: { ...queryParams, flow: 'signup-onboarding' },
    });
  });
  it('does not trust ps=true to bypass verification or treat a failed status request as success', () => {
    const page = verification();
    expect(page.isReady()).toBe(false);
    request('/tenant/onboarding/session').flush({});
    request('/organization/onboarded').flush({}, { status: 503, statusText: 'Unavailable' });
    expect(page.isReady()).toBe(false);
    expect(page.errorMessage()).toContain('Unable');
    page.goToManagementConsole();
    expect(router.navigate).not.toHaveBeenCalled();
  });
  it('enables completion only after subscription payment-source verification', () => {
    const page = verification();
    request('/tenant/onboarding/session').flush({});
    request('/organization/onboarded').flush({
      status: 'onboarded',
      poster_url: 'javascript:alert(1)',
      qrcode_url: 'https://example.com/qr.png',
    });
    TestBed.tick();
    request('/organization/tenant/subscription').flush({
      current_subscription_info: { subscription: 'grow' },
      default_payment_source: { wallet_id: 'wallet' },
    });
    TestBed.tick();
    expect(page.isReady()).toBe(true);
    expect(page.posterUrl()).toBe('');
    expect(page.qrCodeUrl()).toBe('https://example.com/qr.png');
    page.goToHomePage();
    expect(router.navigate).toHaveBeenCalledWith(['/organization-dashboard']);
  });
  it('cancels pending verification when the user logs out', () => {
    const page = verification();
    const pending = request('/tenant/onboarding/session');
    session.set(null);
    TestBed.tick();
    expect(pending.cancelled).toBe(true);
    expect(page.isReady()).toBe(false);
    http.expectNone((value) => value.method === 'POST');
  });
  it('uses the source individual completion contract', () => {
    session.set({ ...organization, accountType: 'individual', organizationId: '' });
    const page = verification();
    request('/actor/onboarding/session').flush({});
    const completion = request('/individual/actor/onboarded');
    expect(completion.request.body).toEqual({ account_id: 'actor', account_type: 'individual' });
    completion.flush({ status: 'onboarded' });
    expect(page.isReady()).toBe(true);
    page.goToManagementConsole();
    expect(router.navigate).toHaveBeenCalledWith(['/individualdashboard']);
  });
  it('requires an image and rejects unsupported file types without HTTP', () => {
    const page = upload();
    page.upload();
    expect(page.errorMessage()).toContain('required');
    page.selectFile(new File(['test'], 'letter.pdf', { type: 'application/pdf' }));
    expect(page.errorMessage()).toContain('JPG or PNG');
    expect(page.preview()).toBe('');
    http.expectNone((value) => value.method === 'POST');
  });
  it('uploads raw base64 to the tenant endpoint and retains query context', async () => {
    const page = upload();
    page.selectFile(new File(['test'], 'letter.png', { type: 'image/png' }));
    await vi.waitFor(() => expect(page.preview()).toContain('base64,dGVzdA=='));
    page.upload();
    const letter = request('/organization/tenant/upload/determination-letter');
    expect(letter.request.method).toBe('POST');
    expect(letter.request.body).toEqual({ image: 'dGVzdA==' });
    letter.flush({});
    expect(page.preview()).toBe('');
    expect(router.navigate).toHaveBeenCalledWith(['/signup/stripe-verification'], { queryParams });
  });
  it('retains a failed upload for retry but clears it on tenant changes', async () => {
    const page = upload();
    page.selectFile(new File(['test'], 'letter.png', { type: 'image/png' }));
    await vi.waitFor(() => expect(page.preview()).not.toBe(''));
    page.upload();
    request('/organization/tenant/upload/determination-letter').flush(
      {},
      { status: 503, statusText: 'Unavailable' },
    );
    expect(page.preview()).not.toBe('');
    expect(page.isUploading()).toBe(false);
    session.set({ ...organization, organizationId: 'other-tenant' });
    TestBed.tick();
    expect(page.preview()).toBe('');
    expect(router.navigate).not.toHaveBeenCalled();
  });
});
