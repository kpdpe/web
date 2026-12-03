import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import type { IndividualTeamCaptainComponent } from './individual-team-captain.component';
import { signal } from '@angular/core';

const confirmation = vi.hoisted(() => ({ accept: () => {}, cancel: () => {} }));
vi.mock('@syncfusion/ej2-popups', () => ({
  DialogUtility: {
    confirm: (options: any) => {
      confirmation.accept = options.okButton.click;
      confirmation.cancel = options.cancelButton.click;
      return { hide: vi.fn(), destroy: vi.fn() };
    },
  },
}));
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

describe('Team captain API-backed members', () => {
  let page: IndividualTeamCaptainComponent;
  let http: HttpTestingController;
  let params: BehaviorSubject<ReturnType<typeof convertToParamMap>>;
  const signedIn = signal(false);
  beforeEach(async () => {
    // Load this suite's confirmation factory and its matching injection token
    // together; Angular can otherwise reuse a helper from another test chunk.
    vi.resetModules();
    const { IndividualTeamCaptainComponent } = await import('./individual-team-captain.component');
    const { AuthSessionService } = await import('../../core/auth/auth-session.service');
    signedIn.set(false);
    params = new BehaviorSubject(convertToParamMap({ campaignid: 'campaign', teamid: 'team' }));
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { paramMap: params } },
        {
          provide: AuthSessionService,
          useValue: { session: signal(null), isAuthenticated: signedIn },
        },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    page = TestBed.runInInjectionContext(() => new IndividualTeamCaptainComponent());
    page.ngOnInit();
    TestBed.tick();
  });
  afterEach(() => http.verify());
  const request = () =>
    http.expectOne((value) => value.url.endsWith('/campaign/campaign/teams/team/members'));

  it('loads only actual members from the source endpoint and field names', () => {
    expect(page.loading()).toBe(true);
    expect(page.rows()).toEqual([]);
    const response = request();
    expect(response.request.method).toBe('GET');
    response.flush([
      {
        team_member_id: 'member',
        name: 'Actual member',
        member_email: 'actual@example.org',
      },
    ]);
    expect(page.rows()).toEqual([
      {
        team_member_id: 'member',
        name: 'Actual member',
        member_email: 'actual@example.org',
      },
    ]);
    expect(page.loading()).toBe(false);
  });
  it('keeps an empty API response empty rather than showing a fabricated member', () => {
    request().flush([]);
    expect(page.rows()).toEqual([]);
    expect(page.errorMessage()).toBe('');
  });
  it('distinguishes HTTP failure from empty and supports retry', () => {
    request().flush({}, { status: 503, statusText: 'Unavailable' });
    expect(page.errorMessage()).toContain('Unable');
    page.retry();
    TestBed.tick();
    request().flush([]);
    expect(page.errorMessage()).toBe('');
  });
  it('cancels the old route request when the selected team changes', () => {
    const previous = request();
    params.next(convertToParamMap({ campaignid: 'other/campaign', teamid: 'other/team' }));
    expect(previous.cancelled).toBe(true);
    http
      .expectOne((value) =>
        value.url.endsWith('/campaign/other%2Fcampaign/teams/other%2Fteam/members'),
      )
      .flush([]);
    expect(page.rows()).toEqual([]);
  });
  it('rejects malformed member responses', () => {
    request().flush({ members: 'invalid' });
    expect(page.rows()).toEqual([]);
    expect(page.errorMessage()).toContain('invalid');
  });
  it('does not request an endpoint with missing route IDs', () => {
    request().flush([]);
    params.next(convertToParamMap({}));
    expect(page.errorMessage()).toContain('missing');
    http.expectNone(() => true);
  });

  it('validates email lists and sends the source invitation body once', () => {
    request().flush([]);
    page.inviteForm.setValue({ emails: '; ;' });
    page.sendInvitations();
    http.expectNone((value) => value.method === 'POST');
    page.inviteForm.setValue({ emails: 'invalid; good@example.org' });
    page.sendInvitations();
    http.expectNone((value) => value.method === 'POST');
    page.inviteForm.setValue({
      emails: ' first@example.org; second@example.org; ',
    });
    page.sendInvitations();
    page.sendInvitations();
    const invitation = http.expectOne((value) =>
      value.url.endsWith('/campaign/campaign/teams/team/invite'),
    );
    expect(invitation.request.method).toBe('POST');
    expect(invitation.request.body).toEqual({
      emails: ['first@example.org', 'second@example.org'],
    });
    invitation.flush({});
    expect(page.inviteForm.controls.emails.value).toBe('');
    expect(page.actionMessage()).toContain('sent');
  });

  it('retains invitation input after failure and cancels requests on route change', () => {
    request().flush([]);
    page.inviteForm.setValue({ emails: 'member@example.org' });
    page.sendInvitations();
    http
      .expectOne((value) => value.method === 'POST')
      .flush({}, { status: 500, statusText: 'Failed' });
    expect(page.inviteForm.controls.emails.value).toBe('member@example.org');
    expect(page.actionError()).toContain('retry');
    page.sendInvitations();
    const pending = http.expectOne((value) => value.method === 'POST');
    params.next(convertToParamMap({ campaignid: 'campaign', teamid: 'other' }));
    expect(pending.cancelled).toBe(true);
    http.expectOne((value) => value.url.endsWith('/teams/other/members')).flush([]);
    expect(page.inviteForm.controls.emails.value).toBe('');
    expect(page.actionMessage()).toBe('');
  });

  it('requires sign-in and nonblank fields before updating, then reloads members', () => {
    const member = {
      team_member_id: 'member/id',
      team_id: 'team',
      name: 'Name',
      message: 'Message',
    };
    request().flush([member]);
    page.editMember(page.rows()[0]);
    expect(page.editing()).toBe(false);
    signedIn.set(true);
    page.editMember(page.rows()[0]);
    page.memberForm.controls.name.setValue('  ');
    page.updateMember();
    http.expectNone((value) => value.method === 'PUT');
    page.memberForm.patchValue({ name: ' Updated ', message: ' New message ' });
    page.updateMember();
    const update = http.expectOne((value) => value.method === 'PUT');
    expect(update.request.url).toContain('/teams/team/members/member%2Fid');
    expect(update.request.body).toEqual({
      team_member: { name: 'Updated', message: 'New message' },
    });
    update.flush({});
    TestBed.tick();
    request().flush([{ ...member, name: 'Updated' }]);
    expect(page.editing()).toBe(false);
    expect(page.rows()[0]['name']).toBe('Updated');
  });

  it('deletes only after confirmation and reloads the API list', async () => {
    request().flush([{ team_member_id: 'member', team_id: 'team' }]);
    const pending = page.deleteMember({ ...page.rows()[0] });
    http.expectNone((value) => value.method === 'DELETE');
    confirmation.accept();
    await pending;
    const deletion = http.expectOne((value) => value.method === 'DELETE');
    expect(deletion.request.url).toContain('/teams/team/members/member');
    deletion.flush({});
    TestBed.tick();
    request().flush([]);
    expect(page.rows()).toEqual([]);
  });

  it('does not delete after cancellation or navigation while confirmation is open', async () => {
    request().flush([{ team_member_id: 'member', team_id: 'team' }]);
    const cancelled = page.deleteMember(page.rows()[0]);
    confirmation.cancel();
    await cancelled;
    http.expectNone((value) => value.method === 'DELETE');
    const stale = page.deleteMember(page.rows()[0]);
    params.next(convertToParamMap({ campaignid: 'campaign', teamid: 'other' }));
    http.expectOne((value) => value.url.endsWith('/teams/other/members')).flush([]);
    confirmation.accept();
    await stale;
    http.expectNone((value) => value.method === 'DELETE');
  });

  it('rejects member actions on data belonging to another team', async () => {
    request().flush([{ team_member_id: 'member', team_id: 'other' }]);
    signedIn.set(true);
    page.editMember(page.rows()[0]);
    await page.deleteMember(page.rows()[0]);
    expect(page.editing()).toBe(false);
    expect(page.busy()).toBe(false);
    http.expectNone((value) => value.method !== 'GET');
  });

  it('accepts a Syncfusion row copy but rejects identifiers outside the loaded team', () => {
    request().flush([{ team_member_id: 'member', team_id: 'team', name: 'Member', message: 'Hello' }]);
    signedIn.set(true);
    page.editMember({ ...page.rows()[0] });
    expect(page.editing()).toBe(true);
    expect(page.memberForm.controls.memberId.value).toBe('member');
    page.cancelEdit();
    page.editMember({ team_member_id: 'unknown', team_id: 'team' });
    expect(page.editing()).toBe(false);
    http.expectNone(value => value.method !== 'GET');
  });

  it('uses saved host IDs and cancels stale actions when the embedded team changes', () => {
    request().flush([]);
    page.embedded = true;
    page.memberCampaignId = 'host/campaign';
    page.memberTeamId = 'host/team';
    page.ngOnChanges();
    http
      .expectOne((value) =>
        value.url.endsWith('/campaign/host%2Fcampaign/teams/host%2Fteam/members'),
      )
      .flush([]);
    page.inviteForm.setValue({ emails: 'member@example.org' });
    page.sendInvitations();
    const invitation = http.expectOne((value) => value.method === 'POST');
    expect(invitation.request.url).toContain('/campaign/host%2Fcampaign/teams/host%2Fteam/invite');
    page.memberTeamId = '';
    page.ngOnChanges();
    expect(invitation.cancelled).toBe(true);
    expect(page.errorMessage()).toContain('missing');
    page.sendInvitations();
    http.expectNone(() => true);
  });
});
