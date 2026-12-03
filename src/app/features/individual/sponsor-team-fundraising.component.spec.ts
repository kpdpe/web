import { DialogUtility } from '@syncfusion/ej2-popups';
import { signal } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AuthSession, AuthSessionService } from '../../core/auth/auth-session.service';
import { SponsorTeamFundraisingComponent } from './sponsor-team-fundraising.component';

const confirmation = vi.hoisted(() => ({ accept: () => {}, cancel: () => {} }));
// Keep local components real; isolate vendor rendering for these controller tests.
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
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

describe('Sponsored teams shared member host', () => {
  let page: SponsorTeamFundraisingComponent;
  let http: HttpTestingController;
  const session = signal<AuthSession | null>(null);
  const signedIn = signal(true);
  const team = {
    team_id: 'team/id',
    campaign_id: 'campaign',
    account_id: 'organization',
    name: 'Team',
    tagline: '',
    message: '',
    has_target_goal: false,
  };
  beforeEach(() => {
    vi.spyOn(DialogUtility, 'confirm').mockImplementation((options: any) => {
      confirmation.accept = options.okButton.click;
      confirmation.cancel = options.cancelButton.click;
      return { hide: vi.fn(), destroy: vi.fn() } as any;
    });
    session.set({ accountId: 'individual/id' } as AuthSession);
    signedIn.set(true);
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: AuthSessionService,
          useValue: { session, isAuthenticated: signedIn },
        },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    page = TestBed.runInInjectionContext(() => new SponsorTeamFundraisingComponent());
    page.campaignId = 'campaign';
    TestBed.tick();
  });
  afterEach(() => { http.verify(); vi.restoreAllMocks(); });
  const list = () =>
    http.expectOne((request) =>
      request.url.endsWith('/individual/individual%2Fid/sponsorship/teams'),
    );

  it('filters real API teams to the selected campaign and uses organization IDs for public links', () => {
    list().flush({
      teams: [team, { ...team, team_id: 'other', campaign_id: 'other' }],
    });
    expect(page.rows()).toEqual([team]);
    const url = new URL(page.teamUrl(page.rows()[0]));
    expect(url.searchParams.get('organizationid')).toBe('organization');
    expect(url.searchParams.get('teamid')).toBe('team/id');
    expect(page.teamUrl({ team_id: 'team/id', campaign_id: 'campaign' })).toBe('');
  });

  it('edits cloned grid rows and wrapped team details', () => {
    list().flush([team]);
    page.edit({ ...page.rows()[0] });
    http
      .expectOne((request) => request.url.endsWith('/sponsorship/teams/team%2Fid'))
      .flush({ data: { team } });
    expect(page.form.controls.name.value).toBe('Team');
    expect(page.detailsReady()).toBe(true);
  });

  it('loads saved details before enabling the shared member view', () => {
    list().flush([team]);
    page.edit(page.rows()[0], true);
    expect(page.detailsReady()).toBe(false);
    expect(page.busy()).toBe(true);
    http.expectOne((request) => request.url.endsWith('/sponsorship/teams/team%2Fid')).flush(team);
    expect(page.editingTeamId()).toBe('team/id');
    expect(page.activeTab()).toBe(1);
    expect(page.detailsReady()).toBe(true);
  });

  it('requires a name and a positive enabled goal, and posts the exact source body', () => {
    list().flush([]);
    page.add();
    expect(page.editingTeamId()).toBe('');
    page.form.patchValue({ name: '  ', has_target_goal: true, goal_amount: 0 });
    page.save();
    http.expectNone((request) => request.method === 'POST');
    page.form.patchValue({
      name: ' New team ',
      tagline: '',
      message: '',
      goal_amount: 50,
    });
    page.save();
    page.save();
    const request = list();
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      campaign_id: 'campaign',
      team: {
        name: 'New team',
        tagline: '',
        message: '',
        has_target_goal: true,
        goal_amount: 50,
      },
    });
    request.flush({ team_id: 'created' });
    list().flush([{ ...team, team_id: 'created' }]);
    expect(page.editing()).toBe(false);
    expect(page.rows()[0]['team_id']).toBe('created');
  });

  it('retains edits on update failure and zeroes a disabled goal in the source request', () => {
    list().flush([team]);
    page.edit(page.rows()[0]);
    http.expectOne((request) => request.url.endsWith('/sponsorship/teams/team%2Fid')).flush(team);
    page.form.patchValue({ name: 'Updated', goal_amount: 999 });
    page.save();
    const update = http.expectOne((request) => request.method === 'PUT');
    expect(update.request.body.team.goal_amount).toBe(0);
    update.flush({}, { status: 500, statusText: 'Failed' });
    expect(page.form.controls.name.value).toBe('Updated');
    expect(page.editing()).toBe(true);
    expect(page.error()).toContain('retained');
  });

  it('cancels detail requests and clears the saved selection on campaign change', () => {
    list().flush([team]);
    page.edit(page.rows()[0]);
    const details = http.expectOne((request) =>
      request.url.endsWith('/sponsorship/teams/team%2Fid'),
    );
    page.campaignId = 'next';
    page.ngOnChanges();
    expect(details.cancelled).toBe(true);
    list().flush([]);
    expect(page.editingTeamId()).toBe('');
    expect(page.rows()).toEqual([]);
  });

  it('confirms deletion and rejects a stale confirmation after sign-out', async () => {
    list().flush([team]);
    const deletion = page.delete(page.rows()[0]);
    confirmation.accept();
    await deletion;
    http.expectOne((request) => request.method === 'DELETE').flush({});
    list().flush([team]);
    const stale = page.delete(page.rows()[0]);
    session.set(null);
    signedIn.set(false);
    TestBed.tick();
    confirmation.accept();
    await stale;
    http.expectNone(() => true);
    expect(page.rows()).toEqual([]);
  });

  it('keeps load failures distinct from empty results and supports retry', () => {
    list().flush({}, { status: 503, statusText: 'Unavailable' });
    expect(page.error()).toContain('Unable');
    page.load();
    list().flush([]);
    expect(page.error()).toBe('');
    expect(page.rows()).toEqual([]);
  });
});
