import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { Subject, of, throwError } from 'rxjs';
import { HomePageConfigurationPage } from './home-page-configuration.page';
import { HomePageConfigurationService } from './home-page-configuration.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);

// The embedded captain imports DialogModule; mock its vendor package as well.
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);

describe('Home migration persistence regressions', () => {
  let page: HomePageConfigurationPage;
  const service = {
    getCampaignTeamDetails: vi.fn(),
    saveCampaignTeam: vi.fn(),
    updateCampaignTeam: vi.fn(),
    getCampaignTeams: vi.fn(),
    saveCampaignUpdate: vi.fn(),
    getCampaignUpdates: vi.fn(),
    resetIntakeSettings: vi.fn(),
  };
  beforeEach(() => {
    vi.resetAllMocks();
    service.getCampaignTeams.mockReturnValue(of([]));
    service.getCampaignUpdates.mockReturnValue(of([]));
    TestBed.configureTestingModule({
      providers: [
        {
          provide: AuthSessionService,
          useValue: {
            session: signal({
              accountId: 'staff',
              organizationId: 'organization',
              accountType: 'staff',
            }),
          },
        },
        { provide: HomePageConfigurationService, useValue: service },
        { provide: AssetDownloadService, useValue: {} },
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { queryParamMap: convertToParamMap({}) } },
        },
      ],
    });
    vi.spyOn(
      HomePageConfigurationPage.prototype as unknown as { load(): void },
      'load',
    ).mockImplementation(() => {});
    page = TestBed.runInInjectionContext(() => new HomePageConfigurationPage());
    page.qrcodeId.set('campaign');
    TestBed.tick();
  });
  afterEach(() => vi.restoreAllMocks());
  const team = {
    name: 'Team',
    captain_name: 'Captain',
    captain_email: 'captain@example.org',
    tagline: 'Together',
    message: 'Help our community',
    has_target_goal: true,
    goal_amount: 500,
  };
  it('disables and clears goal when target goal is off, and requires a positive amount when on', () => {
    expect(page.teamForm.controls.goal_amount.disabled).toBe(true);
    page.teamForm.controls.has_target_goal.setValue(true);
    expect(page.teamForm.controls.goal_amount.enabled).toBe(true);
    expect(page.teamForm.controls.goal_amount.invalid).toBe(true);
    page.teamForm.controls.goal_amount.setValue(100);
    page.teamForm.controls.has_target_goal.setValue(false);
    expect(page.teamForm.controls.goal_amount.disabled).toBe(true);
    expect(page.teamForm.getRawValue().goal_amount).toBe(0);
  });
  it('creates once with distinct staff actor and organization owner, preserving input on failure', () => {
    const result = new Subject<unknown>();
    service.saveCampaignTeam.mockReturnValue(result);
    page.teamForm.patchValue({ ...team, has_target_goal: false });
    page.saveTeam();
    page.saveTeam();
    expect(service.saveCampaignTeam).toHaveBeenCalledTimes(1);
    expect(service.saveCampaignTeam).toHaveBeenCalledWith('campaign', {
      account_id: 'staff',
      owner_account_id: 'organization',
      team: { ...team, has_target_goal: false, goal_amount: 0 },
    });
    result.error(new Error('Failed'));
    expect(page.teamForm.controls.name.value).toBe('Team');
    expect(page.isSaving()).toBe(false);
    expect(page.statusKind()).toBe('error');
  });
  it('loads full detail instead of saving a partial grid row, and retains the edit ID', () => {
    service.getCampaignTeamDetails.mockReturnValue(of(team));
    service.updateCampaignTeam.mockReturnValue(of({}));
    page.editTeam({ team_id: 'team-id', name: 'Partial row' });
    expect(service.getCampaignTeamDetails).toHaveBeenCalledWith('campaign', 'team-id');
    expect(page.teamForm.controls.captain_email.value).toBe(team.captain_email);
    page.saveTeam();
    expect(service.updateCampaignTeam).toHaveBeenCalledWith('campaign', 'team-id', { team });
    expect(page.statusMessage()).toBe('Team updated successfully.');
    expect(service.getCampaignTeams).toHaveBeenCalledWith('campaign');
  });
  it('cannot save after detail failure and ignores a cancelled detail request', () => {
    service.getCampaignTeamDetails.mockReturnValue(throwError(() => new Error('Failed')));
    page.editTeam({ team_id: 'team-id' });
    page.teamForm.patchValue(team);
    page.saveTeam();
    expect(service.updateCampaignTeam).not.toHaveBeenCalled();
    const detail = new Subject<typeof team>();
    service.getCampaignTeamDetails.mockReturnValue(detail);
    page.editTeam({ team_id: 'team-id' });
    page.cancelTeamEdit();
    detail.next(team);
    expect(page.teamForm.controls.name.value).toBe('');
    expect(page.editingTeamId()).toBe('');
  });
  it('shows update busy state, blocks duplicate requests, and confirms successful creation', () => {
    const response = new Subject<unknown>();
    service.saveCampaignUpdate.mockReturnValue(response);
    page.updateForm.patchValue({ name: 'News', description: 'Our latest news' });
    page.saveUpdate();
    page.saveUpdate();
    expect(page.isSaving()).toBe(true);
    expect(service.saveCampaignUpdate).toHaveBeenCalledTimes(1);
    response.next({});
    response.complete();
    expect(page.isSaving()).toBe(false);
    expect(page.statusMessage()).toBe('Organization update created successfully.');
  });

  it('preserves amount descriptions and selected bank data through intake edits', () => {
    const access = page as unknown as {
      patchIntakeSettings(settings: Record<string, unknown>): void;
      intakePayload(): Record<string, unknown>;
    };
    const amounts = [
      { amount: 25, description: 'A meal' },
      { amount: 50, description: 'A night' },
    ];
    const bank = { id: 'bank', bank_name: 'Example', last4: '1234' };
    access.patchIntakeSettings({ predefined_amounts: amounts, campaign_bank_account: bank });
    page.intakeForm.controls.backgroundColor.setValue('#ffffff');
    expect(access.intakePayload()['predefined_amounts']).toEqual(amounts);
    expect(access.intakePayload()['campaign_bank_account']).toEqual(bank);
    page.removeDonationAmount(0);
    expect(access.intakePayload()['predefined_amounts']).toEqual([amounts[1]]);
  });

  it('blocks saving fallback defaults when saved intake settings have not loaded', () => {
    page.saveIntake();
    expect(page.statusKind()).toBe('error');
    expect(page.statusMessage()).toContain('Load the saved intake settings');
    expect(page.isSaving()).toBe(false);
  });
});
