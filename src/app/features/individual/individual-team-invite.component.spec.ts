import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { IndividualTeamInviteComponent } from './individual-team-invite.component';
import { TeamsGeneralInformationComponent } from './teams-general-information.component';

vi.mock('@syncfusion/ej2-angular-popups', () => ({
  DialogModule: class {},
  DialogComponent: class {},
}));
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

describe('Team invitation and external general information contracts', () => {
  let http: HttpTestingController;
  let params: BehaviorSubject<ReturnType<typeof convertToParamMap>>;
  const team = {
    team_id: 'team/id',
    campaign_id: 'campaign/id',
    account_id: 'organization',
    name: 'Team',
    captain_name: 'Captain',
    captain_email: 'captain@example.org',
    tagline: 'Together',
    message: 'Help us',
    has_target_goal: true,
    goal_amount: 1500,
  };
  beforeEach(() => {
    params = new BehaviorSubject(
      convertToParamMap({
        campaignid: 'campaign/id',
        teamid: 'team/id',
        email: ' member@example.org ',
      }),
    );
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { queryParamMap: params } },
      ],
    });
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => {
    http.verify();
    vi.restoreAllMocks();
  });

  function invitation() {
    const page = TestBed.runInInjectionContext(() => new IndividualTeamInviteComponent());
    vi.spyOn(page, 'navigateToTeam').mockImplementation(() => {});
    page.ngOnInit();
    return page;
  }
  function dashboard() {
    return http.expectOne((request) =>
      request.url.endsWith('/campaign/campaign%2Fid/teams/team%2Fid/dashboard/info'),
    );
  }

  it('rejects malformed links without making an HTTP request', () => {
    params.next(convertToParamMap({ teamid: 'team/id', email: 'bad' }));
    const page = invitation();
    page.accept();
    expect(page.error()).toContain('missing');
    http.expectNone(() => true);
  });

  it('requires a matching dashboard, a name and a message before accepting', () => {
    const page = invitation();
    page.accept();
    dashboard().flush({ team });
    page.form.patchValue({ name: '  ', message: '   ' });
    page.accept();
    expect(page.form.invalid).toBe(true);
    http.expectNone((request) => request.method === 'POST');
  });

  it('posts trimmed source fields once and navigates with all four encoded IDs', () => {
    const page = invitation();
    dashboard().flush({ team });
    page.form.patchValue({
      name: ' Member ',
      message: ' My message ',
      profile_image: 'JPEGBASE64',
    });
    page.accept();
    page.accept();
    const request = http.expectOne((request) => request.method === 'POST');
    expect(request.request.url).toContain('/campaign/campaign%2Fid/teams/team%2Fid/members');
    expect(request.request.body).toEqual({
      email: 'member@example.org',
      name: 'Member',
      message: 'My message',
      profile_image: 'JPEGBASE64',
    });
    request.flush({ team_member_id: 'member/id' });
    const url = new URL(page.joinedUrl());
    expect(url.pathname).toBe('/team');
    expect(Object.fromEntries(url.searchParams)).toEqual({
      teamid: 'team/id',
      qrcode_id: 'campaign/id',
      organizationid: 'organization',
      memberid: 'member/id',
    });
    expect(page.navigateToTeam).toHaveBeenCalledWith(url.href);
    page.accept();
    http.expectNone(() => true);
  });

  it('retains entries on acceptance failure and allows retry', () => {
    const page = invitation();
    dashboard().flush({ team });
    page.form.patchValue({ name: 'Member', message: 'Message' });
    page.accept();
    http
      .expectOne((request) => request.method === 'POST')
      .flush({}, { status: 500, statusText: 'Failed' });
    expect(page.form.controls.name.value).toBe('Member');
    expect(page.busy()).toBe(false);
    expect(page.error()).toContain('retry');
    page.accept();
    http.expectOne((request) => request.method === 'POST').flush({});
    expect(page.joinedUrl()).toBe('');
    expect(page.error()).toContain('confirm');
  });

  it('cancels stale acceptance and resets profile and entries on a new invitation', () => {
    const page = invitation();
    dashboard().flush({ team });
    page.form.patchValue({
      name: 'Member',
      message: 'Message',
      profile_image: 'OLD',
    });
    page.accept();
    const pending = http.expectOne((request) => request.method === 'POST');
    params.next(
      convertToParamMap({
        campaignid: 'next',
        teamid: 'next',
        email: 'next@example.org',
      }),
    );
    expect(pending.cancelled).toBe(true);
    http
      .expectOne((request) => request.url.endsWith('/campaign/next/teams/next/dashboard/info'))
      .flush({ team: { ...team, team_id: 'next', campaign_id: 'next' } });
    expect(page.form.controls.name.value).toBe('');
    expect(page.form.controls.profile_image.value).toBe('');
    expect(page.busy()).toBe(false);
    expect(page.navigateToTeam).not.toHaveBeenCalled();
  });

  it('handles load failure and refuses mismatched dashboard context', () => {
    const page = invitation();
    dashboard().flush({}, { status: 503, statusText: 'Unavailable' });
    expect(page.loading()).toBe(false);
    page.retry();
    dashboard().flush({ team: { ...team, team_id: 'other' } });
    expect(page.teamInfo()).toBeNull();
    page.accept();
    http.expectNone(() => true);
  });

  it('stores only cropped base64 and removes it without submitting', () => {
    const page = invitation();
    dashboard().flush({ team });
    page.cropping.set(true);
    page.cropPreview.set('data:image/jpeg;base64,CROPPED');
    page.confirmCrop();
    expect(page.preview()).toBe('data:image/jpeg;base64,CROPPED');
    expect(page.form.controls.profile_image.value).toBe('CROPPED');
    expect(page.cropping()).toBe(false);
    page.removeImage();
    expect(page.preview()).toBe('');
    expect(page.form.controls.profile_image.value).toBe('');
    page.selectImage(new File(['not image'], 'bad.txt'));
    expect(page.error()).toContain('JPG');
    http.expectNone(() => true);
  });

  it('preserves captain identity and goal while validating editable source fields', () => {
    const page = TestBed.runInInjectionContext(() => new TeamsGeneralInformationComponent());
    page.campaignId = 'campaign/id';
    page.teamId = 'team/id';
    page.ngOnChanges();
    http.expectOne((request) => request.method === 'GET').flush(team);
    page.form.patchValue({ tagline: 'x'.repeat(21) });
    page.save();
    http.expectNone((request) => request.method === 'PUT');
    page.form.patchValue({ tagline: ' Updated ', message: ' New message ' });
    page.save();
    page.save();
    const update = http.expectOne((request) => request.method === 'PUT');
    expect(update.request.url).toContain('/campaign/campaign%2Fid/teams/team%2Fid');
    expect(update.request.body).toEqual({
      team: {
        name: 'Team',
        captain_name: 'Captain',
        captain_email: 'captain@example.org',
        has_target_goal: true,
        goal_amount: 1500,
        tagline: 'Updated',
        message: 'New message',
      },
    });
    update.flush({});
    expect(page.message()).toContain('successfully');
  });

  it('cancels stale general-info updates when team context changes', () => {
    const page = TestBed.runInInjectionContext(() => new TeamsGeneralInformationComponent());
    page.campaignId = 'campaign/id';
    page.teamId = 'team/id';
    page.ngOnChanges();
    http.expectOne((request) => request.method === 'GET').flush(team);
    page.save();
    const update = http.expectOne((request) => request.method === 'PUT');
    page.teamId = 'other';
    page.ngOnChanges();
    expect(update.cancelled).toBe(true);
    http.expectOne((request) => request.method === 'GET').flush({ ...team, team_id: 'other' });
    expect(page.busy()).toBe(false);
    expect(page.message()).toBe('');
  });
});
