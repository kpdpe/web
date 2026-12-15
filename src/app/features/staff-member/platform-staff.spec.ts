import { CampaignService } from '../campaign/campaign.service';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { BehaviorSubject, of, Subject, throwError } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { StaffMemberService } from './staff-member.service';
import { StaffMemberManagementPage } from './staff-member-management.page';
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);

vi.mock(
  '@syncfusion/ej2-angular-popups',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);

describe('Platform staff scope', () => {
  let page: StaffMemberManagementPage;
  let query: BehaviorSubject<ReturnType<typeof convertToParamMap>>;
  let api: any;
  let router: any;
  let access: any;
  let campaigns: any;
  beforeEach(() => {
    query = new BehaviorSubject(convertToParamMap({ organization: '' }));
    campaigns = {
      findPlatformCampaignOrganizations: vi.fn().mockReturnValue(
        of({
          items: [
            {
              organization_id: 'resolved-org',
              name: 'giveanywhere',
              status_state: 'activated',
            },
          ],
        }),
      ),
    };
    api = {
      platformDirectory: vi.fn().mockReturnValue(
        of({
          items: [{ organization_id: 'org-a', organization_staff_id: 'staff-a' }],
          next_cursor: 'next',
        }),
      ),
      getOrganizationStaffMembers: vi.fn().mockReturnValue(of([])),
    };
    router = { navigate: vi.fn().mockResolvedValue(true) };
    access = { allowed: true, can_delegate: true, is_platform_operator: false };
    TestBed.configureTestingModule({
      providers: [
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { data: { platformStaff: true } }, queryParamMap: query },
        },
        { provide: Router, useValue: router },
        { provide: CampaignService, useValue: campaigns },
        { provide: StaffMemberService, useValue: api },
        {
          provide: AuthSessionService,
          useValue: { session: () => ({ accountId: 'operator', accountType: 'organization' }) },
        },
        { provide: OperationsAccessService, useValue: { access: () => access } },
      ],
    });
    page = TestBed.runInInjectionContext(() => new StaffMemberManagementPage());
    page.ngOnInit();
  });
  it('resolves the default name to its organization ID without calling the directory', () => {
    api.platformDirectory.mockClear();
    query.next(convertToParamMap({}));
    expect(campaigns.findPlatformCampaignOrganizations).toHaveBeenCalledWith('giveanywhere');
    expect(page.selectedOrganization()).toBe('resolved-org');
    expect(page.selectedOrganizationName()).toBe('giveanywhere');
    expect(api.getOrganizationStaffMembers).toHaveBeenLastCalledWith('resolved-org');
    expect(api.platformDirectory).not.toHaveBeenCalled();
  });
  it('does not silently fall back to the directory when the default is absent', () => {
    campaigns.findPlatformCampaignOrganizations.mockReturnValue(of({ items: [] }));
    api.platformDirectory.mockClear();
    query.next(convertToParamMap({}));
    expect(page.statusType()).toBe('error');
    expect(page.loaded()).toBe(false);
    expect(page.loading()).toBe(false);
    expect(api.platformDirectory).not.toHaveBeenCalled();
  });
  it('cancels a pending default lookup when an explicit organization is selected', () => {
    const pending = new Subject();
    campaigns.findPlatformCampaignOrganizations.mockReturnValue(pending);
    query.next(convertToParamMap({}));
    query.next(convertToParamMap({ organization: 'explicit-org' }));
    pending.next({ items: [{ organization_id: 'resolved-org', name: 'giveanywhere' }] });
    expect(page.selectedOrganization()).toBe('explicit-org');
    expect(api.getOrganizationStaffMembers).toHaveBeenLastCalledWith('explicit-org');
  });
  it('displays the organization name for an explicit organization selection', () => {
    campaigns.findPlatformCampaignOrganizations.mockReturnValue(
      of({ items: [{ organization_id: 'org-named', name: 'Named Organization' }] }),
    );
    query.next(convertToParamMap({ organization: 'org-named' }));
    expect(page.selectedOrganizationName()).toBe('Named Organization');
  });
  it('shows the backend access explanation instead of the HTTP transport message', () => {
    api.getOrganizationStaffMembers.mockReturnValue(
      throwError(() => ({
        message: 'Http failure response for /staffs: 400',
        error: { Message: 'Manage Staff Members access is required for this organization.' },
      })),
    );
    query.next(convertToParamMap({ organization: 'org-b' }));
    expect(page.statusMessage()).toBe(
      'Manage Staff Members access is required for this organization.',
    );
    expect(page.staffMembers()).toEqual([]);
  });
  it('loads a bounded platform directory and opens the row organization', () => {
    expect(api.platformDirectory).toHaveBeenCalledWith('');
    page.editStaffMember('staff-a');
    expect(router.navigate).toHaveBeenCalledWith(['/operations/staff', 'org-a', 'edit', 'staff-a']);
  });
  it('requires an organization before adding staff', () => {
    page.addStaffMember();
    expect(router.navigate).not.toHaveBeenCalled();
    query.next(convertToParamMap({ organization: 'org-b' }));
    page.addStaffMember();
    expect(router.navigate).toHaveBeenCalledWith(['/operations/staff', 'org-b', 'add']);
  });
  it('cancels stale organization responses when scope changes', () => {
    const old = new Subject();
    api.getOrganizationStaffMembers.mockReturnValueOnce(old);
    query.next(convertToParamMap({ organization: 'org-a' }));
    api.getOrganizationStaffMembers.mockReturnValueOnce(of([{ organization_staff_id: 'new' }]));
    query.next(convertToParamMap({ organization: 'org-b' }));
    old.next([{ organization_staff_id: 'stale' }]);
    expect(page.staffMembers()[0]['organization_staff_id']).toBe('new');
    expect(page.staffMembers()[0]['organization_id']).toBe('org-b');
  });
  it('denies self-management and revoked platform access', () => {
    expect(page.canManageRow({ organization_id: 'org-a', organization_staff_id: 'operator' })).toBe(
      false,
    );
    access.allowed = false;
    expect(page.canManageRow({ organization_id: 'org-a', organization_staff_id: 'staff-a' })).toBe(
      false,
    );
  });
  it('does not show old rows on a failed organization load', () => {
    api.getOrganizationStaffMembers.mockReturnValue(throwError(() => new Error('offline')));
    query.next(convertToParamMap({ organization: 'org-b' }));
    expect(page.staffMembers()).toEqual([]);
    expect(page.statusType()).toBe('error');
    expect(page.loading()).toBe(false);
  });
  it('resets cursor history when changing organization', () => {
    page.nextPage();
    expect(api.platformDirectory).toHaveBeenLastCalledWith('next');
    query.next(convertToParamMap({ organization: 'org-b' }));
    expect(page.canPrevious()).toBe(false);
  });
});
