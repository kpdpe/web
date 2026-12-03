import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of, throwError } from 'rxjs';
import { CommunityAcceptPage } from './community-accept.page';
import { CommunityService } from './community.service';

vi.mock('@syncfusion/ej2-angular-buttons', () => ({
  ButtonModule: class {},
  ButtonComponent: class {},
}));
vi.mock('@syncfusion/ej2-angular-navigations', () => ({
  MenuModule: class {},
  MenuComponent: class {},
}));

describe('Community invitation acceptance', () => {
  const saveCommunityMember = vi.fn();

  function createPage(parameters: Record<string, string>) {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { queryParamMap: convertToParamMap(parameters) } },
        },
        { provide: CommunityService, useValue: { saveCommunityMember } },
      ],
    });
    return TestBed.runInInjectionContext(() => new CommunityAcceptPage());
  }

  beforeEach(() => saveCommunityMember.mockReset().mockReturnValue(of({})));

  it('sends the complete source contract with distinct owner and member identities', () => {
    const page = createPage({
      communityid: 'community-1',
      communityownerid: 'owner-1',
      memberid: 'member-2',
    });
    page.ngOnInit();
    expect(saveCommunityMember).toHaveBeenCalledWith('owner-1', 'community-1', {
      account_id: 'owner-1',
      community_id: 'community-1',
      organization_id: 'member-2',
    });
    expect(page.statusMessage()).toBe('Community invitation accepted.');
  });

  it('retains target query aliases', () => {
    const page = createPage({
      communityId: 'community-1',
      ownerid: 'owner-1',
      organizationid: 'member-2',
    });
    page.ngOnInit();
    expect(saveCommunityMember).toHaveBeenCalledWith(
      'owner-1',
      'community-1',
      expect.objectContaining({ organization_id: 'member-2' }),
    );
  });

  it('does not submit an incomplete invitation', () => {
    const page = createPage({ communityid: 'community-1' });
    page.ngOnInit();
    expect(saveCommunityMember).not.toHaveBeenCalled();
    expect(page.statusMessage()).toContain('missing');
  });

  it('does not report acceptance when the request fails', () => {
    saveCommunityMember.mockReturnValue(throwError(() => new Error('Unavailable')));
    const page = createPage({
      communityid: 'community-1',
      communityownerid: 'owner-1',
      memberid: 'member-2',
    });
    page.ngOnInit();
    expect(page.statusMessage()).toBe('Unable to accept this community invitation.');
  });
});
