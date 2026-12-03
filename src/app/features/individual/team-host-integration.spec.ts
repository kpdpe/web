import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of, Subject } from 'rxjs';
import { CampaignEditPage } from '../campaign/campaign-edit.page';
import { CampaignService } from '../campaign/campaign.service';
import { HomePageConfigurationPage } from '../home-page-configuration/home-page-configuration.page';
import { HomePageConfigurationService } from '../home-page-configuration/home-page-configuration.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';

// Local components stay real; dependencies are supplied by TestBed below.
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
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
vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-calendars',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);

describe.each(['campaign', 'home'] as const)('%s team host source contract', (host) => {
  let page: CampaignEditPage | HomePageConfigurationPage;
  const response = () => new Subject<unknown>();
  let pending: Subject<unknown>;
  let api: {
    saveCampaignTeam: ReturnType<typeof vi.fn>;
    updateCampaignTeam: ReturnType<typeof vi.fn>;
    getCampaignTeams: ReturnType<typeof vi.fn>;
  };
  const session = signal({
    accountId: 'staff',
    organizationId: 'organization',
    accountType: 'staff',
  });
  beforeEach(() => {
    pending = response();
    api = {
      saveCampaignTeam: vi.fn(() => pending),
      updateCampaignTeam: vi.fn(() => pending),
      getCampaignTeams: vi.fn(() => of([])),
    };
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: AuthSessionService, useValue: { session } },
        { provide: CampaignService, useValue: api },
        { provide: HomePageConfigurationService, useValue: api },
        { provide: AssetDownloadService, useValue: {} },
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { queryParamMap: convertToParamMap({}), paramMap: convertToParamMap({}), data: {} } },
        },
      ],
    });
    vi.spyOn(
      HomePageConfigurationPage.prototype as unknown as { load(): void },
      'load',
    ).mockImplementation(() => {});
    page = TestBed.runInInjectionContext(() =>
      host === 'campaign' ? new CampaignEditPage() : new HomePageConfigurationPage(),
    );
    if (page instanceof CampaignEditPage) page.campaignId.set('campaign');
    else page.qrcodeId.set('campaign');
    page.teamForm.setValue({
      name: ' Team ',
      captain_name: ' Captain ',
      captain_email: 'captain@example.org',
      has_target_goal: false,
      goal_amount: 100,
      tagline: ' Together ',
      message: ' Help ',
    });
  });
  afterEach(() => {
    pending.complete();
    vi.restoreAllMocks();
  });

  it('creates once using the source envelope and distinct staff/organization IDs', () => {
    page.saveTeam();
    page.saveTeam();
    expect(api.saveCampaignTeam).toHaveBeenCalledTimes(1);
    expect(api.saveCampaignTeam).toHaveBeenCalledWith('campaign', {
      account_id: 'staff',
      owner_account_id: 'organization',
      team: {
        name: 'Team',
        captain_name: 'Captain',
        captain_email: 'captain@example.org',
        has_target_goal: false,
        goal_amount: 0,
        tagline: 'Together',
        message: 'Help',
      },
    });
  });

  it('updates saved teams without adding create-only account fields', () => {
    page.editingTeamId.set('team');
    page.saveTeam();
    expect(api.updateCampaignTeam).toHaveBeenCalledWith(
      'campaign',
      'team',
      expect.objectContaining({ team: expect.objectContaining({ name: 'Team' }) }),
    );
    expect(api.updateCampaignTeam.mock.calls[0][2]).not.toHaveProperty('account_id');
  });

  it('rejects whitespace, oversized source fields and nonpositive enabled goals', () => {
    page.teamForm.controls.name.setValue(' ');
    page.saveTeam();
    page.teamForm.patchValue({ name: 'Team', tagline: 'x'.repeat(21) });
    page.saveTeam();
    page.teamForm.patchValue({ tagline: 'Together', has_target_goal: true, goal_amount: 0 });
    page.saveTeam();
    expect(api.saveCampaignTeam).not.toHaveBeenCalled();
  });

  it('clears the member selection when leaving the saved-team editor', () => {
    page.editingTeamId.set('team');
    page.teamEditorTab.set(1);
    page.cancelTeamEdit();
    expect(page.editingTeamId()).toBe('');
    expect(page.teamEditorTab()).toBe(0);
  });
});
