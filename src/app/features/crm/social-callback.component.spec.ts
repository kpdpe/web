vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { Subject } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CrmOutreachService } from './crm-outreach.service';
import { SocialCallbackComponent } from './social-callback.component';

describe('Source-equivalent social callback states', () => {
  let page: SocialCallbackComponent;
  let response: Subject<unknown>;
  let completeCallback: ReturnType<typeof vi.fn>;
  let navigate: ReturnType<typeof vi.fn>;
  let query: Record<string, string>;
  let organizationId: string;

  beforeEach(() => {
    vi.useFakeTimers();
    query = { code: 'test-code', platform: 'facebook' };
    organizationId = 'authorized-org';
    response = new Subject();
    completeCallback = vi.fn(() => response.asObservable());
    navigate = vi.fn();
    TestBed.configureTestingModule({ providers: [
      { provide: ActivatedRoute, useValue: { snapshot: { get queryParamMap() { return convertToParamMap(query); } } } },
      { provide: Router, useValue: { navigateByUrl: navigate } },
      { provide: AuthSessionService, useValue: { session: () => ({ organizationId, accountId: 'staff-user', accountType: 'staff' }) } },
      { provide: CrmOutreachService, useValue: { completeSocialCallback: completeCallback } },
    ] });
    page = TestBed.runInInjectionContext(() => new SocialCallbackComponent());
  });
  afterEach(() => {
    page.ngOnDestroy();
    sessionStorage.removeItem('connecting_social_platform');
    sessionStorage.removeItem('connecting_social_state');
    vi.useRealTimers();
  });

  it.each(['error_description', 'error', 'error_message'])('shows %s without exchanging a code', (key) => {
    query[key] = 'access_denied';
    page.ngOnInit();
    expect(page.loading()).toBe(false);
    expect(page.errorMessage()).toContain('access_denied');
    expect(completeCallback).not.toHaveBeenCalled();
  });
  it('rejects TikTok callbacks from another browser session', () => {
    query = { code: 'test-code', platform: 'tiktok', state: 'foreign-state' };
    sessionStorage.setItem('connecting_social_state', 'expected-state');
    page.ngOnInit();
    expect(completeCallback).not.toHaveBeenCalled();
    expect(page.errorMessage()).toContain('browser session');
  });
  it('forwards matching TikTok state without trusting tenant data', () => {
    query = { code: 'test-code', platform: 'tiktok', state: 'signed.state' };
    sessionStorage.setItem('connecting_social_state', 'signed.state');
    page.ngOnInit();
    expect(completeCallback).toHaveBeenCalledWith('authorized-org', 'tiktok', 'test-code', window.location.origin + window.location.pathname, 'signed.state');
  });
  it('rejects missing code before calling the service', () => {
    query['code'] = '  ';
    page.ngOnInit();
    expect(page.errorMessage()).toContain('code missing');
    expect(completeCallback).not.toHaveBeenCalled();
  });
  it('does not trust the organization from provider state', () => {
    organizationId = '';
    query['state'] = btoa(JSON.stringify({ organization_id: 'foreign-org', platform: 'instagram' }));
    page.ngOnInit();
    expect(page.errorMessage()).toContain('Organization context');
    expect(completeCallback).not.toHaveBeenCalled();
  });
  it('retains loading until completion, then shows success before returning after 1200ms', () => {
    sessionStorage.setItem('connecting_social_platform', 'facebook');
    query['state'] = btoa(JSON.stringify({ organization_id: 'foreign-org', platform: 'instagram' }));
    page.ngOnInit();
    expect(page.loading()).toBe(true);
    expect(completeCallback).toHaveBeenCalledWith('authorized-org', 'instagram', 'test-code', window.location.origin + window.location.pathname, query['state']);
    response.next({});
    expect(page.loading()).toBe(false);
    expect(page.successMessage()).toBe('Successfully connected your Instagram account!');
    expect(sessionStorage.getItem('connecting_social_platform')).toBeNull();
    vi.advanceTimersByTime(1199);
    expect(navigate).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(navigate).toHaveBeenCalledExactlyOnceWith('/crm/socialplatforms');
  });
  it('shows API failure without scheduling a redirect', () => {
    page.ngOnInit();
    response.error({ error: { message: 'Provider token expired' } });
    expect(page.errorMessage()).toBe('Provider token expired');
    expect(page.loading()).toBe(false);
    vi.runAllTimers();
    expect(navigate).not.toHaveBeenCalled();
  });
  it('cancels pending work and delayed navigation on destruction', () => {
    page.ngOnInit();
    response.next({});
    page.ngOnDestroy();
    vi.runAllTimers();
    expect(navigate).not.toHaveBeenCalled();
    expect(response.observed).toBe(false);
  });
  it('allows an immediate return without a second timed navigation', () => {
    page.ngOnInit();
    response.next({});
    page.goToPlatforms();
    vi.runAllTimers();
    expect(navigate).toHaveBeenCalledExactlyOnceWith('/crm/socialplatforms');
  });
});
