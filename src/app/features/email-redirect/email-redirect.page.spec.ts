import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { EmailRedirectPage, emailRedirectTarget } from './email-redirect.page';
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));

describe('Email CTA redirect', () => {
  afterEach(() => { TestBed.inject(HttpTestingController).verify(); vi.restoreAllMocks(); });
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting(),
    { provide: ActivatedRoute, useValue: { snapshot: { queryParamMap: convertToParamMap({ targetUrl: 'https://example.org/give?a=1&b=2#donate', emailid: 'e1', actionid: 'a1' }) } } },
  ] }));
  it('preserves destination query and fragment, and rejects unsafe schemes', () => {
    expect(emailRedirectTarget('https://example.org/give?a=1&b=2#donate')).toBe('https://example.org/give?a=1&b=2#donate');
    expect(emailRedirectTarget('javascript:alert(1)')).toBe('');
    expect(emailRedirectTarget(null)).toBe('');
  });
  for (const fails of [false, true]) it(`continues when tracking ${fails ? 'fails' : 'succeeds'}`, () => {
    const navigate = vi.spyOn(EmailRedirectPage.prototype, 'continue').mockImplementation(() => {});
    TestBed.runInInjectionContext(() => new EmailRedirectPage());
    const request = TestBed.inject(HttpTestingController).expectOne(r => r.url.endsWith('/organization/tracking/email/e1/status'));
    expect(request.request.body.action_tracking.action_id).toBe('a1');
    if (fails) request.flush({}, { status: 500, statusText: 'Error' }); else request.flush({});
    expect(navigate).toHaveBeenCalledTimes(1);
  });
});
