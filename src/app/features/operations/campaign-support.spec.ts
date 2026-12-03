import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { of, Subject } from 'rxjs';
import { CampaignService } from '../campaign/campaign.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CampaignManagementPage } from './campaign-management.page';
import { CampaignSupportContext, validateSupportContext } from './campaign-support.model';

const context: CampaignSupportContext = {
  operator_id: 'operator', runway: 'dev',
  organization: { organization_id: 'org-a', name: 'Organization A', status_state: 'verified', time_zone: 'America/Los_Angeles', currency: 'USD' },
  record: null,
};
function setup() {
  const session = signal({ accountId: 'operator' });
  const access = signal({ allowed: true, can_delegate: false, is_platform_operator: true });
  const campaigns = { getPlatformSupportContext: vi.fn().mockReturnValue(of(context)) };
  TestBed.configureTestingModule({ providers: [
    { provide: CampaignService, useValue: campaigns },
    { provide: AuthSessionService, useValue: { session } },
    { provide: OperationsAccessService, useValue: { access } },
    { provide: ActivatedRoute, useValue: { data: of({ campaignView: 'support' }), queryParamMap: of(convertToParamMap({})) } },
    { provide: Router, useValue: { navigate: vi.fn().mockResolvedValue(true) } },
  ] });
  const page = TestBed.runInInjectionContext(() => new CampaignManagementPage());
  TestBed.tick();
  return { page, campaigns, session, access };
}
describe('Platform support context', () => {
  it('rejects a mismatched organization or record before rendering', () => {
    expect(() => validateSupportContext(context, 'org-b')).toThrow('context changed');
    expect(() => validateSupportContext(context, 'org-a', 'record', 'campaign')).toThrow('context changed');
    expect(validateSupportContext(context, 'org-a')).toBe(context);
  });
  it('retains the real actor and never rewrites the session', () => {
    const { page, session, campaigns } = setup();
    page.organizationInput = 'org-a'; page.selectOrganization(); TestBed.tick();
    expect(campaigns.getPlatformSupportContext).toHaveBeenCalledWith('org-a');
    expect(page.support()?.operator_id).toBe('operator');
    expect(session()).toEqual({ accountId: 'operator' });
  });
  it('cancels old requests and clears details immediately when changing organization', () => {
    const { page, campaigns } = setup();
    const old = new Subject<CampaignSupportContext>();
    campaigns.getPlatformSupportContext.mockReturnValue(old);
    page.organizationInput = 'org-a'; page.selectOrganization(); TestBed.tick();
    const next = new Subject<CampaignSupportContext>();
    campaigns.getPlatformSupportContext.mockReturnValue(next);
    page.organizationInput = 'org-b'; page.selectOrganization(); TestBed.tick();
    expect(page.support()).toBeNull(); expect(old.observed).toBe(false);
    old.next(context);
    expect(page.support()).toBeNull();
    next.next({ ...context, organization: { ...context.organization, organization_id: 'org-b' } });
    expect(page.support()?.organization.organization_id).toBe('org-b');
  });
  it('clears support data when operator permission is revoked', () => {
    const { page, access } = setup();
    page.organizationInput = 'org-a'; page.selectOrganization(); TestBed.tick();
    access.set({ allowed: false, can_delegate: false, is_platform_operator: false }); TestBed.tick();
    expect(page.support()).toBeNull(); expect(page.supportLoading()).toBe(false);
  });
  it('rejects responses attributed to another operator', () => {
    const { page, campaigns } = setup();
    campaigns.getPlatformSupportContext.mockReturnValue(of({ ...context, operator_id: 'owner' }));
    page.organizationInput = 'org-a'; page.selectOrganization(); TestBed.tick();
    expect(page.support()).toBeNull(); expect(page.supportError()).toContain('Operator identity changed');
  });
});
