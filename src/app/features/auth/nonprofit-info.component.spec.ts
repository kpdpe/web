import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  AuthSession,
  AuthSessionService,
  normalizeAuthSession,
} from '../../core/auth/auth-session.service';
import { NonprofitInfoComponent, isSecureOnboardingUrl } from './nonprofit-info.component';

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
  accountId: 'account-a',
  organizationId: 'organization-a',
  accountType: 'organization',
  username: 'test-organization',
  token: 'test-token',
  accessToken: '',
  refreshToken: '',
  statusOfAccount: 'confirmed',
  expiresIn: 3600,
  timeIssue: new Date().toISOString(),
};
const mission = 'We provide educational opportunities and community support to families in need.';

describe('Nonprofit onboarding source workflow', () => {
  const session = signal<AuthSession | null>(organization);
  let page: NonprofitInfoComponent;
  let http: HttpTestingController;

  beforeEach(() => {
    session.set({ ...organization });
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: AuthSessionService,
          useValue: { session, setSession: (value: AuthSession) => session.set(value) },
        },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    page = TestBed.runInInjectionContext(() => new NonprofitInfoComponent());
    vi.spyOn(page, 'redirectToOnboarding').mockImplementation(() => {});
    page.ngOnInit();
    TestBed.tick();
    http
      .expectOne((request) =>
        request.url.endsWith('/organization/organization-a/categories/available'),
      )
      .flush([{ category_id: 'education', name: 'Education' }]);
    page.form.setValue({ organizationType: 'education', causeStatement: mission });
  });
  afterEach(() => http.verify());

  function recommendationRequest() {
    return http.expectOne((request) =>
      request.url.endsWith('/organization/organization-a/generative/ai'),
    );
  }
  function profileRequest() {
    return http.expectOne((request) =>
      request.url.endsWith('/organization/organization-a/profile'),
    );
  }
  function onboardingRequest() {
    return http.expectOne((request) => request.url.endsWith('/account-a/onboarding/organization'));
  }

  it('generates, saves, and starts onboarding using the source contracts and distinct actor/tenant IDs', () => {
    page.submit();
    const recommendation = recommendationRequest();
    expect(recommendation.request.method).toBe('POST');
    expect(recommendation.request.body).toEqual({
      account_id: 'organization-a',
      channel: 'organization',
      cause_statement: mission,
      requested_fields: [
        'organization_name',
        'tagline',
        'short_description',
        'organization_description',
        'mission_statement',
        'focus_areas',
        'beneficiaries',
        'keywords',
        'call_to_action',
      ],
      existing_values: { organization_type: 'education' },
      generate_images: true,
    });
    http.expectNone((request) => request.method === 'PUT');
    recommendation.flush({ recommendation_id: 'recommendation-1' });
    const profile = profileRequest();
    expect(profile.request.method).toBe('PUT');
    expect(profile.request.body).toEqual({
      organization_id: 'organization-a',
      organization_profile: {
        types: [{ category_id: 'education', category_name: 'Education' }],
        ai_recommendation_id: 'recommendation-1',
      },
    });
    profile.flush({});
    expect(session()?.causeStatement).toBe(mission);
    const onboarding = onboardingRequest();
    expect(onboarding.request.method).toBe('GET');
    onboarding.flush('https://connect.stripe.com/setup/example');
    expect(page.redirectToOnboarding).toHaveBeenCalledWith(
      'https://connect.stripe.com/setup/example',
    );
    expect(page.isSubmitting()).toBe(false);
  });

  it('enforces source mission length boundaries and category membership', () => {
    for (const causeStatement of ['x'.repeat(29), ' '.repeat(30), 'x'.repeat(501)]) {
      page.form.patchValue({ causeStatement });
      page.submit();
      expect(page.form.invalid).toBe(true);
    }
    page.form.setValue({ organizationType: 'unavailable-category', causeStatement: mission });
    page.submit();
    expect(page.errorMessage()).toContain('available organization type');
    http.expectNone((request) => request.method === 'POST');
  });

  it('blocks duplicate submits and malformed recommendation responses', () => {
    page.submit();
    page.submit();
    recommendationRequest().flush({});
    http.expectNone((request) => request.method === 'PUT');
    expect(page.isSubmitting()).toBe(false);
    expect(page.errorMessage()).toContain('Unable');
    expect(page.form.controls.causeStatement.value).toBe(mission);
  });

  it('does not start onboarding after a failed profile update', () => {
    page.submit();
    recommendationRequest().flush({ recommendation_id: 'recommendation-1' });
    profileRequest().flush({}, { status: 503, statusText: 'Unavailable' });
    http.expectNone((request) => request.url.includes('/onboarding/'));
    expect(session()?.causeStatement).toBeUndefined();
    expect(page.isSubmitting()).toBe(false);
  });

  it('rejects unsafe provider links without losing form input', () => {
    page.submit();
    recommendationRequest().flush({ recommendation_id: 'recommendation-1' });
    profileRequest().flush({});
    onboardingRequest().flush('javascript:alert(1)');
    expect(page.redirectToOnboarding).not.toHaveBeenCalled();
    expect(page.errorMessage()).toContain('secure onboarding link');
    expect(page.form.controls.causeStatement.value).toBe(mission);
  });

  it('cancels the previous organization request and clears draft fields on account changes', () => {
    page.submit();
    const previousRequest = recommendationRequest();
    session.set({ ...organization, accountId: 'account-b', organizationId: 'organization-b' });
    TestBed.tick();
    expect(previousRequest.cancelled).toBe(true);
    http
      .expectOne((request) =>
        request.url.endsWith('/organization/organization-b/categories/available'),
      )
      .flush([]);
    expect(page.form.controls.causeStatement.value).toBe('');
    expect(page.isSubmitting()).toBe(false);
    http.expectNone((request) => request.method === 'PUT');
  });

  it('does not advance an old response if the session changed before the signal effect ran', () => {
    page.submit();
    const previousRequest = recommendationRequest();
    session.set(null);
    previousRequest.flush({ recommendation_id: 'old-recommendation' });
    http.expectNone((request) => request.method === 'PUT');
    expect(page.redirectToOnboarding).not.toHaveBeenCalled();
  });

  it('does not submit organization onboarding for staff', () => {
    session.set({ ...organization, accountType: 'staff' });
    TestBed.tick();
    page.submit();
    expect(page.errorMessage()).toContain('Sign in as the nonprofit organization');
    http.expectNone((request) => request.method === 'POST');
  });

  it('preserves source onboarding defaults during session normalization', () => {
    const normalized = normalizeAuthSession({
      ...organization,
      organization_type: 'education',
      cause_statement: mission,
    });
    expect(normalized?.organizationType).toBe('education');
    expect(normalized?.causeStatement).toBe(mission);
    expect(normalizeAuthSession(normalized as unknown as Record<string, unknown>)).toEqual(
      normalized,
    );
  });

  it('only accepts absolute HTTPS links without embedded credentials', () => {
    expect(isSecureOnboardingUrl('https://connect.stripe.com/example')).toBe(true);
    for (const value of [
      null,
      {},
      '/relative',
      'http://example.com',
      'https://user:password@example.com',
      'javascript:alert(1)',
    ]) {
      expect(isSecureOnboardingUrl(value)).toBe(false);
    }
  });
});
