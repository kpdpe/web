import { SocialAttributionService } from '../../core/query-params/social-attribution.service';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap, provideRouter, UrlTree } from '@angular/router';
import { of } from 'rxjs';
import { AuthService } from '../../core/auth/auth.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { individualAuthGuard } from '../../core/auth/auth.guard';
import { WhiteLabelSignupComponent } from './white-label-signup.component';

vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);

describe('White-label giving entry', () => {
  const getWhiteLabelCampaignInfo = vi.fn(() => of({ organization: 'Source Nonprofit' }));
  const session = { session: () => null, isAuthenticated: () => false, clearSession: vi.fn() };
  function create(
    kind = 'recurring',
    query: Record<string, string> = {
      campaignId: 'campaign',
      ownerId: 'organization',
      emailid: 'email',
      actionid: 'action',
    },
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              data: { givingKind: kind },
              queryParams: query,
              queryParamMap: convertToParamMap(query),
              paramMap: convertToParamMap({}),
            },
          },
        },
        { provide: AuthService, useValue: { getWhiteLabelCampaignInfo } },
        { provide: AuthSessionService, useValue: session },
      ],
    });
    const page = TestBed.runInInjectionContext(() => new WhiteLabelSignupComponent());
    page.ngOnInit();
    return page;
  }
  beforeEach(() => {
    getWhiteLabelCampaignInfo.mockClear();
    localStorage.removeItem('whitelabelrecurringdata');
    localStorage.removeItem('whitelabelpledgedata');
  });
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.removeItem('whitelabelrecurringdata');
    localStorage.removeItem('whitelabelpledgedata');
  });

  it('preserves campaign, organization and outreach context through login/signup', () => {
    const page = create();
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    expect(page.organizationName()).toBe('Source Nonprofit');
    const destination = router.parseUrl(page.returnUrl);
    expect(destination.root.children['primary'].segments.map((segment) => segment.path)).toEqual([
      'individual',
      'recuringsetup',
      'campaign',
    ]);
    expect(destination.queryParams).toMatchObject({
      ownerId: 'organization',
      iswhitelabel: 'true',
      emailid: 'email',
      actionid: 'action',
    });
    page.continueGiving();
    expect(navigate).toHaveBeenCalledWith(['/auth/login'], {
      queryParams: page.continuationParams,
    });
    expect(page.continuationParams['accountType']).toBe('individual');
  });
  it('retains social attribution when returning to the external campaign site', () => {
    const page = create();
    const postId = '11111111-2222-4333-8444-555555555555';
    TestBed.inject(SocialAttributionService).capture(postId, 'campaign');
    const redirect = vi.spyOn(page, 'redirectToGiving').mockImplementation(() => {});
    page.cancel();
    expect(new URL(redirect.mock.calls[0][0]).searchParams.get('socialpostid')).toBe(postId);
    sessionStorage.clear();
  });
  it('uses the pledge route instead of recurring', () => {
    expect(create('pledge').returnUrl).toContain('/individual/pledgedonation/campaign');
  });
  it('recovers legacy noncredential context without assuming navigation state exists', () => {
    localStorage.setItem(
      'whitelabelrecurringdata',
      JSON.stringify({ campaignId: 'legacy', organizationId: 'organization' }),
    );
    expect(create('recurring', {}).returnUrl).toContain('/individual/recuringsetup/legacy');
  });
  it('rejects missing or malformed context without API requests', () => {
    localStorage.setItem('whitelabelrecurringdata', '{');
    const page = create('recurring', {});
    expect(page.ready()).toBe(false);
    expect(page.errorMessage()).toContain('missing');
    expect(getWhiteLabelCampaignInfo).not.toHaveBeenCalled();
  });
  it('cancels to configured giving site with source organization/QR/outreach query fields', () => {
    const page = create();
    const redirect = vi.spyOn(page, 'redirectToGiving').mockImplementation(() => {});
    page.cancel();
    const url = new URL(redirect.mock.calls[0][0]);
    expect(url.searchParams.get('organizationid')).toBe('organization');
    expect(url.searchParams.get('qrcode_id')).toBe('campaign');
    expect(url.searchParams.get('emailid')).toBe('email');
    expect(url.searchParams.get('actionid')).toBe('action');
  });
  it('routes unauthenticated white-label deep links to the correct entry screen', () => {
    create();
    const router = TestBed.inject(Router);
    const result = TestBed.runInInjectionContext(() =>
      individualAuthGuard(
        {
          routeConfig: { path: 'pledgedonation/:campaignId' },
          params: { campaignId: 'campaign' },
          queryParams: { iswhitelabel: 'true', ownerId: 'organization', emailid: 'email' },
        } as never,
        { url: '/individual/pledgedonation/campaign' } as never,
      ),
    ) as UrlTree;
    expect(router.serializeUrl(result)).toContain('/whitelabelpledgesignup?');
    expect(result.queryParams).toMatchObject({
      campaignId: 'campaign',
      ownerId: 'organization',
      emailid: 'email',
    });
  });
});
