import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of, Subject, throwError } from 'rxjs';
import { OnboardingRefreshComponent } from './onboarding-refresh.component';
import { MyAccountService } from '../my-account/my-account.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_, n) => n === 'then' ? undefined : class {} }));

describe('Stripe onboarding refresh', () => {
  const session = signal<any>(null);
  const api = { getOnboardingUrl: vi.fn() };
  let route: { snapshot: { queryParamMap: ReturnType<typeof convertToParamMap> } };
  let page: OnboardingRefreshComponent;
  beforeEach(() => {
    vi.resetAllMocks();
    session.set({ accountId: 'actor', accountType: 'organization' });
    route = { snapshot: { queryParamMap: convertToParamMap({ accountId: 'actor' }) } };
    TestBed.configureTestingModule({ providers: [
      { provide: AuthSessionService, useValue: { session } },
      { provide: MyAccountService, useValue: api },
      { provide: ActivatedRoute, useValue: route },
    ] });
    page = TestBed.runInInjectionContext(() => new OnboardingRefreshComponent());
  });
  it('renews using the signed-in account', () => {
    api.getOnboardingUrl.mockReturnValue(of('https://connect.stripe.com/setup/test'));
    const redirect = vi.spyOn(page, 'redirect').mockImplementation(() => {});
    page.ngOnInit();
    expect(api.getOnboardingUrl).toHaveBeenCalledWith(session());
    expect(redirect).toHaveBeenCalledWith('https://connect.stripe.com/setup/test');
  });
  it('rejects a callback naming another account', () => {
    route.snapshot.queryParamMap = convertToParamMap({ accountId: 'other' });
    page.ngOnInit();
    expect(api.getOnboardingUrl).not.toHaveBeenCalled();
    expect(page.error()).toContain('account that started');
  });
  it('ignores late responses after the signed-in account changes', () => {
    const pending = new Subject<string>();
    api.getOnboardingUrl.mockReturnValue(pending);
    const redirect = vi.spyOn(page, 'redirect').mockImplementation(() => {});
    page.ngOnInit();
    session.set(null);
    pending.next('https://connect.stripe.com/setup/test');
    expect(redirect).not.toHaveBeenCalled();
  });
  it('allows retry after a failed renewal', () => {
    api.getOnboardingUrl.mockReturnValue(throwError(() => new Error('failed')));
    page.ngOnInit();
    expect(page.busy()).toBe(false);
    expect(page.error()).toContain('retry');
    page.retry();
    expect(api.getOnboardingUrl).toHaveBeenCalledTimes(2);
  });
});
