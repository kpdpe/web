import { vi } from 'vitest';
// These are component-state tests, not widget rendering tests. Match the existing
// suite's isolation of Syncfusion's CommonJS modules; real widgets are browser-tested.
const widgetStubs = vi.hoisted(() => () => new Proxy({}, {
  has: () => true,
  get: (_target, name) => name === 'then' ? undefined : class {},
}));
vi.mock('@syncfusion/ej2-angular-dropdowns', widgetStubs);
vi.mock('@syncfusion/ej2-angular-buttons', widgetStubs);
vi.mock('@syncfusion/ej2-angular-calendars', widgetStubs);
vi.mock('@syncfusion/ej2-angular-inputs', widgetStubs);
vi.mock('@syncfusion/ej2-angular-grids', widgetStubs);
vi.mock('@syncfusion/ej2-angular-navigations', widgetStubs);
vi.mock('@syncfusion/ej2-navigations', widgetStubs);
vi.mock('@syncfusion/ej2-angular-popups', widgetStubs);
vi.mock('@syncfusion/ej2-angular-charts', widgetStubs);
import { TestBed } from '@angular/core/testing';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CrmManagementPage } from './crm-management.page';
import { CrmService } from './crm.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { of, Subject, throwError } from 'rxjs';
vi.mock('@syncfusion/ej2-popups', () => ({ DialogUtility: { confirm: (options: any) => {
  queueMicrotask(() => options.okButton.click());
  return { hide: () => {}, destroy: () => {} };
} } }));

describe('CRM shared UI settings', () => {
  function createPage() {
    TestBed.configureTestingModule({ providers: [
      { provide: ActivatedRoute, useValue: { snapshot: { data: {} } } },
      { provide: Router, useValue: { url: '/crm/email-marketing' } },
      { provide: CrmService, useValue: {} },
      { provide: AuthSessionService, useValue: { session: () => null } },
    ] });
    return TestBed.runInInjectionContext(() => new CrmManagementPage());
  }

  it('orders the Sent catalog by delivery and keeps date-only schedules on their stated day', () => {
    const page = createPage();
    page.activeTab.set('emailMarketing');
    page.catalogMode.set(true);
    page.emailMarketingView.set('sent');
    expect(page.defaultDateSort().columns).toEqual([{ field: 'delivery_at', direction: 'Descending' }]);
    expect(page['communicationQuery']()['sort']).toBe('delivery_at');
    page.communicationTimeZone.set('America/Chicago');
    expect(page.communicationDateValue('delivery_at', { delivery_at: '2026-12-16T16:00:00' }))
      .toBe('Dec 16, 2026, 10:00 AM');
    expect(page.communicationDateValue('delivery_at', {
      delivery_at: new Date('2026-12-16T00:00:00Z'), deliveryDateOnly: true,
    })).toBe('Dec 16, 2026');
  });

  it('uses each email view’s relevant date and preserves settings on a data refresh', () => {
    const page = createPage();
    page.activeTab.set('emailMarketing');
    expect(page.defaultDateSort().columns).toEqual([{ field: 'notify_date', direction: 'Descending' }]);
    page.emailMarketingView.set('sent');
    expect(page.defaultDateSort().columns).toEqual([{ field: 'sent_timestamp', direction: 'Descending' }]);
    expect(page.columns()[0].header).toBe('Sent Date');
    const settings = page.defaultDateSort();
    page.rows.set([]);
    expect(page.defaultDateSort()).toBe(settings);
  });

  it('identifies numeric counts while retaining phone numbers as text', () => {
    const page = createPage();
    page.activeTab.set('groups');
    expect(page.columns().find(column => column.field === 'contact_count')?.type).toBe('number');
    page.activeTab.set('contacts');
    expect(page.columns().find(column => column.field === 'phone')?.type).toBeUndefined();
  });
});

describe('CRM sidebar URL regression', () => {
  it.each(['/crm/email-marketing', '/crm/contact-groups'])(
    'keeps the browser URL aligned through repeated sidebar visits starting at %s', (initialUrl: string) => {
      let browserPath = initialUrl;
      const location = {
        path: () => browserPath,
        go: vi.fn((path: string) => { browserPath = path; }),
      };
      TestBed.configureTestingModule({ providers: [
        { provide: ActivatedRoute, useValue: { snapshot: { data: {} } } },
        { provide: Router, useValue: { url: initialUrl } },
        { provide: Location, useValue: location },
        { provide: CrmService, useValue: {} },
        { provide: AuthSessionService, useValue: { session: () => null } },
      ] });
      const page = TestBed.runInInjectionContext(() => new CrmManagementPage());
      vi.spyOn(page as any, 'load').mockImplementation(() => {});
      for (let visit = 0; visit < 2; visit++) {
        page.setTab('groups');
        expect(browserPath).toBe('/crm/contact-groups');
        page.setTab('emailMarketing');
        expect(browserPath).toBe('/crm/email-marketing');
        expect(page.activeTab()).toBe('emailMarketing');
      }
      location.go.mockClear();
      page.setTab('emailMarketing');
      expect(location.go).not.toHaveBeenCalled(); // No duplicate history entry.
      page.ngOnDestroy();
    },
  );
});

describe('Email history grid regression', () => {
  function page() {
    TestBed.configureTestingModule({ providers: [
      { provide: ActivatedRoute, useValue: { snapshot: { data: {} } } },
      { provide: Router, useValue: { url: '/crm/email-marketing' } },
      { provide: CrmService, useValue: {} },
      { provide: AuthSessionService, useValue: { session: () => null } },
    ] });
    return TestBed.runInInjectionContext(() => new CrmManagementPage());
  }
  it('retains column identity across data updates and changes schema between views', () => {
    const view = page(); view.activeTab.set('emailMarketing'); view.emailMarketingView.set('sent');
    const columns = view.columns(); view.rows.set([{subject: 'New email'}]);
    expect(view.columns()).toBe(columns);
    view.emailMarketingView.set('scheduled');
    expect(view.columns()[0].field).toBe('notify_date');
    expect(view.columns()).not.toBe(columns);
  });
  it('maps sent API fields without losing zero counts or schedule values', () => {
    const view = page();
    const rows = (view as any).rowsFor('emailMarketing', [
      {group_names: ['Group A', 'Group B'], sent_emails: 1, sent_email_id: 'sent'},
      {contact_group_names: 'Scheduled group', recipient_count: 0, sent_emails: 4, notify_date: '2026-11-14'},
    ]);
    expect(rows[0]).toMatchObject({contact_group_names: 'Group A, Group B', recipient_count: 1, sent_email_id: 'sent'});
    expect(view.communicationDateValue('notify_date', rows[1])).toBe('Nov 14, 2026');
    expect(rows[1]).toMatchObject({contact_group_names: 'Scheduled group', recipient_count: 0, notify_date: new Date(2026, 10, 14)});
  });
});

describe('Queued email Sent refresh', () => {
  let view: CrmManagementPage;
  let service: { getSentEmails: ReturnType<typeof vi.fn> };
  beforeEach(() => {
    vi.useFakeTimers();
    service = { getSentEmails: vi.fn().mockReturnValue(of([])) };
    Object.assign(service, { sendEmail: vi.fn().mockReturnValue(of({ draft_capabilities: [] })) });
    TestBed.configureTestingModule({ providers: [
      { provide: ActivatedRoute, useValue: { snapshot: { data: {} } } },
      { provide: Router, useValue: { url: '/crm/email-marketing' } },
      { provide: CrmService, useValue: service },
      { provide: AuthSessionService, useValue: { session: () => null } },
    ] });
    view = TestBed.runInInjectionContext(() => new CrmManagementPage());
    vi.spyOn(view as any, 'organizationId').mockReturnValue('org');
    view.activeTab.set('emailMarketing');
    view.emailMarketingView.set('sent');
    Object.assign(view, { pendingSentEmailId: 'new-send', sentRefreshDeadline: Date.now() + 120_000 });
  });
  afterEach(() => { view.ngOnDestroy(); vi.useRealTimers(); });

  it('opens Sent when returning from an accepted queued send', () => {
    const route = TestBed.inject(ActivatedRoute);
    Object.assign(route.snapshot, { queryParamMap: { get: () => 'new-send' } });
    view.emailMarketingView.set('scheduled');
    view.ngOnInit();
    expect(view.emailMarketingView()).toBe('sent');
    expect(service.getSentEmails).toHaveBeenCalledWith('org');
    expect(view.statusMessage()).toContain('queued');
  });

  it('recovers from a stalled read without overlapping requests', () => {
    const stalled = new Subject<unknown>();
    service.getSentEmails.mockReturnValueOnce(stalled);
    (view as any).load();
    vi.advanceTimersByTime(15_000);
    expect(stalled.observed).toBe(false);
    expect(service.getSentEmails).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(2_000);
    expect(service.getSentEmails).toHaveBeenCalledTimes(2);
  });

  it('updates All Emails in place after a delayed processing row and stops at sent', () => {
    const send = (service as any).sendEmail;
    const row = { sent_email_id: 'new-send', status_state: 'processing' };
    send.mockReturnValueOnce(of({ draft_capabilities: ['communications-list'] }))
      .mockReturnValueOnce(of({ communications: [] }))
      .mockReturnValueOnce(of({ communications: [row] }))
      .mockReturnValueOnce(of({ communications: [{ ...row, status_state: 'sent', sent_count: 1 }] }));
    view.setEmailMarketingView('all');
    vi.advanceTimersByTime(3000);
    expect(view.rows()[0]['status_label']).toBe('processing');
    vi.advanceTimersByTime(3000);
    expect(view.rows()[0]).toMatchObject({ status_label: 'sent', sent_count: 1 });
    vi.advanceTimersByTime(60000);
    expect(send).toHaveBeenCalledTimes(4);
    expect(send.mock.calls[3]).toEqual(send.mock.calls[1]);
  });

  it('refreshes processing rows without a pending URL and cancels on tab change', () => {
    Object.assign(view, { pendingSentEmailId: '' });
    const send = (service as any).sendEmail;
    send.mockImplementation((_: string, request: any) => request.compose.action === 'context'
      ? of({ draft_capabilities: ['communications-list'] })
      : of({ communications: [{ status_state: 'processing' }] }));
    view.setEmailMarketingView('all');
    vi.advanceTimersByTime(15000);
    expect(send).toHaveBeenCalledTimes(3);
    view.setEmailMarketingView('sent');
    vi.advanceTimersByTime(60000);
    expect(send).toHaveBeenCalledTimes(5);
  });

  it('preserves queued-send tracking when the Email channel tab initializes', () => {
    const router = TestBed.inject(Router);
    const navigateByUrl = vi.fn();
    Object.assign(router, { url: '/crm/email-marketing?pending_sent_email=new-send', navigateByUrl });
    view.selectChannel({ selectedIndex: 0 } as any);
    expect(navigateByUrl).not.toHaveBeenCalled();
  });

  it('refreshes until the accepted ID appears, without treating an older send as completion', () => {
    service.getSentEmails.mockReturnValueOnce(of([{ sent_email_id: 'older' }]))
      .mockReturnValueOnce(of([{ sent_email_id: 'new-send' }, { sent_email_id: 'older' }]));
    (view as any).load();
    expect(view.statusMessage()).toContain('queued');
    vi.advanceTimersByTime(2_000);
    expect(view.rows()).toHaveLength(2);
    expect(view.statusMessage()).toContain('now listed');
    vi.advanceTimersByTime(10_000);
    expect(service.getSentEmails).toHaveBeenCalledTimes(2);
  });

  it('retries a failed read without suggesting that the accepted send failed', () => {
    service.getSentEmails.mockReturnValueOnce(throwError(() => new Error('network')));
    (view as any).load();
    expect(view.statusMessage()).toContain('do not need to send');
    vi.advanceTimersByTime(2_000);
    expect(service.getSentEmails).toHaveBeenCalledTimes(2);
  });

  it('bounds polling and keeps the accepted-send warning after timeout', () => {
    (view as any).load();
    vi.advanceTimersByTime(120_000);
    const count = service.getSentEmails.mock.calls.length;
    expect(view.statusMessage()).toContain('do not send it again');
    vi.advanceTimersByTime(20_000);
    expect(service.getSentEmails).toHaveBeenCalledTimes(count);
  });

  it('cancels an in-flight read on destruction', () => {
    const response = new Subject<unknown>();
    service.getSentEmails.mockReturnValue(response);
    (view as any).load();
    view.ngOnDestroy();
    expect(response.observed).toBe(false);
    response.next([{ sent_email_id: 'new-send' }]);
    expect(view.rows()).toEqual([]);
  });

  it('does not refresh for a different organization', () => {
    (view as any).load();
    vi.mocked((view as any).organizationId).mockReturnValue('another-org');
    vi.advanceTimersByTime(2_000);
    expect(service.getSentEmails).toHaveBeenCalledTimes(1);
  });

  it('does not poll ordinary Sent visits', () => {
    (view as any).pendingSentEmailId = '';
    (view as any).load();
    vi.advanceTimersByTime(10_000);
    expect(service.getSentEmails).toHaveBeenCalledTimes(1);
  });
});

describe('Communication draft management', () => {
  function create() {
    const crm = { sendEmail: vi.fn().mockReturnValue(of({ draft_capabilities: [] })), getEmailSchedules: vi.fn().mockReturnValue(of([])), getEmailTriggers: vi.fn().mockReturnValue(of({})), updateEmailTriggers: vi.fn().mockReturnValue(of({})) };
    const navigate = vi.fn();
    TestBed.configureTestingModule({ providers: [
      { provide: ActivatedRoute, useValue: { snapshot: { data: {} } } },
      { provide: Router, useValue: { url: '/crm/email-marketing', navigate } },
      { provide: CrmService, useValue: crm },
      { provide: AuthSessionService, useValue: { session: () => null } },
    ] });
    const page = TestBed.runInInjectionContext(() => new CrmManagementPage());
    vi.spyOn(page as any, 'organizationId').mockReturnValue('org');
    page.activeTab.set('emailMarketing');
    return { page, crm, navigate };
  }
  it('keeps date-only deliveries on their calendar day and converts precise timestamps', () => {
    const { page } = create();
    page.catalogMode.set(true);
    page.communicationTimeZone.set('America/New_York');
    const rows = (page as any).rowsFor('emailMarketing', { communications: [
      { delivery_at: '2026-12-16' }, { delivery_at: '2026-12-16T15:00:00Z' },
    ] });
    expect(page.communicationDateValue('delivery_at', rows[0])).toBe('Dec 16, 2026');
    expect(page.communicationDateValue('delivery_at', rows[1])).toContain('10:00 AM');
  });
  it('uses the same scheduled catalog before and after Drafts, Automatic, and sidebar navigation', () => {
    const { page, crm } = create();
    crm.sendEmail.mockImplementation((_org: string, request: any) => of(
      request.compose.action === 'context'
        ? { draft_capabilities: ['communications-list', 'duplicate-draft'] }
        : { communications: [{ communication_id: 'scheduled-1', name: 'Scheduled email' }],
            counts: { scheduled: 1 }, counts_complete: true, next_cursor: 'more' },
    ));
    for (const visit of ['scheduled', 'drafts', 'scheduled', 'automatic', 'scheduled'] as const) {
      page.setEmailMarketingView(visit);
      if (visit === 'scheduled') {
        expect(page.catalogMode()).toBe(true);
        expect(page.rows()[0]['communication_id']).toBe('scheduled-1');
        expect(page.columns()[0].field).toBe('updated_at');
        expect(crm.sendEmail).toHaveBeenLastCalledWith('org', {
          compose: expect.objectContaining({ status: 'scheduled,paused,needs_attention' }),
        });
      }
    }
    page.communicationPage(true);
    page.activeTab.set('groups');
    page.catalogMode.set(false);
    page.setTab('emailMarketing');
    expect(page.catalogMode()).toBe(true);
    expect(page.communicationPreviousCursors()).toEqual([]);
    expect(crm.sendEmail).toHaveBeenLastCalledWith('org', {
      compose: expect.objectContaining({ cursor: undefined }),
    });
    expect(crm.getEmailSchedules).toHaveBeenCalledTimes(1); // Automatic only.
    page.ngOnDestroy();
  });

  it('cancels delayed capability and list responses when the selected tab changes', () => {
    const { page, crm } = create();
    const oldContext = new Subject<unknown>();
    const oldList = new Subject<unknown>();
    crm.sendEmail.mockReturnValueOnce(oldContext);
    page.setEmailMarketingView('scheduled');
    crm.sendEmail.mockImplementation((_org: string, request: any) => {
      if (request.compose.action === 'context') return of({ draft_capabilities: ['communications-list'] });
      return request.compose.status === 'draft' ? oldList : of({
        communications: [{ communication_id: 'current' }], counts_complete: true,
      });
    });
    page.setEmailMarketingView('drafts');
    expect(oldContext.observed).toBe(false);
    page.setEmailMarketingView('sent');
    expect(oldList.observed).toBe(false);
    oldContext.next({ draft_capabilities: [] });
    oldList.next({ communications: [{ communication_id: 'stale' }] });
    expect(page.rows()[0]['communication_id']).toBe('current');
    expect(page.catalogMode()).toBe(true);
    page.ngOnDestroy();
  });

  it('reports a failed context request instead of silently loading a different dataset', () => {
    const { page, crm } = create();
    crm.sendEmail.mockReturnValue(throwError(() => new Error('Context unavailable')));
    page.setEmailMarketingView('scheduled');
    expect(page.statusType()).toBe('error');
    expect(page.loadingRecords()).toBe(false);
    expect(crm.getEmailSchedules).not.toHaveBeenCalled();
    page.ngOnDestroy();
  });

  it('duplicates a catalog draft from All Emails using the advertised capability', async () => {
    const { page, crm, navigate } = create();
    const draft = { draft_id: 'draft-1', status_state: 'draft' };
    crm.sendEmail.mockImplementation((_org: string, request: any) => of(
      request.compose.action === 'context'
        ? { draft_capabilities: ['communications-list', 'duplicate-draft'] }
        : request.compose.action === 'duplicate-draft'
          ? { draft_id: 'draft-copy' }
          : { communications: [draft], counts_complete: true },
    ));
    page.setEmailMarketingView('all');
    await page.duplicateEmailDraft(page.rows()[0]);
    expect(navigate).toHaveBeenCalledWith(['/crm/email/create'], { queryParams: { draftOrg: 'org', draft: 'draft-copy' } });
    page.ngOnDestroy();
  });

  it('indexes drafts automatically and reloads the list after completion', async () => {
    const { page, crm } = create();
    const sync = new Subject<any>();
    let complete = false;
    crm.sendEmail.mockImplementation((_org: string, request: any) => {
      if (request.compose.action === 'context') return of({ draft_capabilities: ['communications-list'] });
      if (request.compose.action === 'communications-sync') return sync;
      return of({ communications: complete ? [{ draft_id: 'restored', status_state: 'draft' }] : [], counts_complete: complete });
    });
    page.setEmailMarketingView('drafts');
    expect(page.communicationHistoryLoading()).toBe(true);
    expect(page.communicationIndexIncomplete()).toBe(true);
    expect(page.statusMessage()).not.toContain('No records');
    complete = true;
    sync.next({ complete: true });
    await Promise.resolve(); await Promise.resolve();
    expect(page.communicationHistoryLoading()).toBe(false);
    expect(page.communicationIndexIncomplete()).toBe(false);
    expect(page.rows()[0]['draft_id']).toBe('restored');
    page.ngOnDestroy();
  });
  it('clears indexing after failure and allows retry without claiming no drafts', async () => {
    const { page, crm } = create();
    page.catalogEnabled.set(true); page.catalogMode.set(true);
    crm.sendEmail.mockReturnValue(throwError(() => new Error('Unavailable')));
    await page.syncCommunicationHistory();
    expect(page.communicationHistoryLoading()).toBe(false);
    expect(page.communicationIndexIncomplete()).toBe(true);
    expect(page.statusType()).toBe('error');
    page.ngOnDestroy();
  });
  it('ignores indexing completion after the organization changes', async () => {
    const { page, crm } = create();
    const sync = new Subject<any>();
    page.catalogEnabled.set(true); page.catalogMode.set(true);
    crm.sendEmail.mockReturnValue(sync);
    const pending = page.syncCommunicationHistory();
    vi.mocked((page as any).organizationId).mockReturnValue('another-org');
    sync.next({ complete: true });
    await pending;
    expect(page.communicationCountsComplete()).toBe(false);
    expect(crm.sendEmail).toHaveBeenCalledTimes(1);
    page.ngOnDestroy();
  });
  it('loads bounded draft pages and resumes the selected draft', () => {
    const { page, crm, navigate } = create();
    crm.sendEmail.mockReturnValueOnce(of({ draft_capabilities: ['list-page'] }))
      .mockReturnValueOnce(of({ drafts: [{ draft_id: 'draft-1', name: 'Newsletter' }], next_cursor: 'more' }));
    page.setEmailMarketingView('drafts');
    expect(crm.sendEmail).toHaveBeenLastCalledWith('org', { compose: { action: 'list-page' } });
    expect(page.draftNextCursor()).toBe('more');
    page.editRecord(page.rows()[0]);
    expect(navigate).toHaveBeenCalledWith(['/crm/email/create'], { queryParams: { draftOrg: 'org', draft: 'draft-1' } });
    expect(page.defaultDateSort().columns[0].field).toBe('updated_at');
  });
  it('keeps the older backend draft-list contract working', () => {
    const { page, crm } = create();
    crm.sendEmail.mockReturnValueOnce(of({})).mockReturnValueOnce(of({ drafts: [] }));
    page.setEmailMarketingView('drafts');
    expect(crm.sendEmail).toHaveBeenLastCalledWith('org', { compose: { action: 'list' } });
  });
  it('keeps automatic records out of scheduled one-time emails without modifying activation', () => {
    const { page, crm } = create();
    const records = [{ email_type: 'trigger', notification_id: 'automatic' }, { email_type: 'schedule', notification_id: 'scheduled' }];
    crm.getEmailSchedules.mockReturnValue(of(records));
    page.setEmailMarketingView('scheduled');
    expect(page.rows().map(row => row['notification_id'])).toEqual(['scheduled']);
    page.setEmailMarketingView('automatic');
    expect(page.rows().map(row => row['notification_id'])).toEqual(['automatic']);
    expect(page.canEditRecord(page.rows()[0])).toBe(true);
    expect(crm.sendEmail.mock.calls.every(call => call[1].compose.action === 'context')).toBe(true);
  });
  it('shows configured automatic emails and pauses only the selected event', async () => {
    const { page, crm } = create();
    page.catalogEnabled.set(true);
    crm.sendEmail.mockReturnValue(of({ draft_capabilities: ['communications-list'] }));
    crm.getEmailTriggers.mockReturnValue(of({ birthday: true, anniversary: false, donation_lapsed: false }));
    page.setEmailMarketingView('automatic');
    const birthday = page.rows().find(row => row['automatic_event'] === 'birthday')!;
    expect(birthday['status_state']).toBe('active');
    expect(page.canEditRecord(birthday)).toBe(false);
    expect(page.canDeleteRecord(birthday)).toBe(false);
    const confirmation = vi.spyOn(page as any, 'confirmAutomaticChange').mockResolvedValue(true);
    await page.changeAutomatic(birthday);
    confirmation.mockRestore();
    expect(crm.updateEmailTriggers).toHaveBeenCalledWith('org', { account_id: 'org', owner_account_id: 'org',
      email_triggers: { _change_event: 'birthday', _enabled: false } });
  });
  it('blocks editing and cancellation after delivery starts or cancellation completes', () => {
    const { page } = create();
    page.emailMarketingView.set('scheduled');
    for (const status_state of ['processing', 'sent', 'needs_review', 'cancelled']) {
      const row = { email_type: 'schedule', status_state };
      expect(page.canEditRecord(row)).toBe(false);
      expect(page.canDeleteRecord(row)).toBe(false);
    }
    expect(page.canEditRecord({ email_type: 'schedule', status_state: 'paused' })).toBe(true);
  });
  it('shows lifecycle actions only when the backend advertises them', () => {
    const { page } = create();
    expect(page.scheduleActionAllowed({ email_type: 'schedule' }, 'pause')).toBe(false);
    expect(page.scheduleActionAllowed({ lifecycle_actions: ['pause', 'send-now'] }, 'pause')).toBe(true);
    expect(page.scheduleActionAllowed({ lifecycle_actions: ['pause'] }, 'resume')).toBe(false);
  });
  it('preserves cancellation history and displays its actual status', () => {
    const { page, crm } = create();
    crm.getEmailSchedules.mockReturnValue(of([{ email_type: 'schedule', notification_id: 'cancelled', status_state: 'cancelled' }]));
    page.setEmailMarketingView('scheduled');
    expect(page.rows()[0]['status_label']).toBe('cancelled');
    // The compact schedule grid omits a status column; retain the lifecycle
    // value on the record for details and action permissions.
    expect(page.canEditRecord(page.rows()[0])).toBe(false);
    expect(page.canDeleteRecord(page.rows()[0])).toBe(false);
  });  it('uses the organization catalog for All Emails and keeps partial counts explicit', () => {
    const { page, crm } = create();
    crm.sendEmail.mockImplementation((_org: string, request: any) => of(request.compose.action === 'context'
      ? { draft_capabilities: ['communications-list'], time_zone: 'America/Los_Angeles' }
      : { communications: [{ communication_id: 'd', draft_id: 'd', name: 'Shared draft', status_state: 'draft', updated_at: '2026-11-29T18:00:00Z' }],
        counts: { draft: 1 }, counts_complete: false, next_cursor: 'page-2' }));
    page.setEmailMarketingView('all');
    expect(page.catalogMode()).toBe(true);
    expect(page.rows()[0]['name']).toBe('Shared draft');
    expect(page.canEditRecord(page.rows()[0])).toBe(true);
    expect(page.communicationCountsComplete()).toBe(false);
    expect(page.defaultDateSort().columns[0].field).toBe('updated_at');
    page.communicationPage(true);
    expect(crm.sendEmail).toHaveBeenLastCalledWith('org', { compose: expect.objectContaining({ action: 'communications-list', cursor: 'page-2' }) });
    page.communicationPage(false);
    expect(crm.sendEmail).toHaveBeenLastCalledWith('org', { compose: expect.objectContaining({ cursor: undefined }) });
  });
  it('sends catalog sorting and filters to the server instead of sorting one loaded page', () => {
    const { page, crm } = create();
    crm.sendEmail.mockImplementation((_org: string, request: any) => of(request.compose.action === 'context'
      ? { draft_capabilities: ['communications-list'], time_zone: 'UTC' }
      : { communications: [], counts_complete: true, counts: {} }));
    page.setEmailMarketingView('all');
    const event = { requestType: 'sorting', columnName: 'recipient_count', direction: 'Ascending', cancel: false };
    page.communicationGridAction(event);
    expect(event.cancel).toBe(true);
    expect(crm.sendEmail).toHaveBeenLastCalledWith('org', { compose: expect.objectContaining({ sort: 'recipient_count', direction: 'ascending' }) });
    page.communicationStatus = 'cancelled';
    page.communicationFrom = new Date(2026, 10, 29);
    page.filterCommunications();
    expect(crm.sendEmail).toHaveBeenLastCalledWith('org', { compose: expect.objectContaining({ status: 'cancelled', date_from: '2026-11-29' }) });
  });
  it('shows provider acceptance separately and hides delivery details when organization changes', async () => {
    const { page, crm } = create();
    crm.sendEmail.mockReturnValue(of({ communication_id: 'sent', status_state: 'sent', recipient_count: 10,
      accepted_count: 8, processed_count: 10, excluded_count: 2, delivery_confirmed_count: null }));
    await page.viewCommunication({ communication_id: 'sent' });
    expect(page.communicationDetailOpen()).toBe(true);
    expect(page.visibleCommunicationDetail()?.['accepted_count']).toBe(8);
    expect(page.visibleCommunicationDetail()?.['delivery_confirmed_count']).toBeNull();
    vi.mocked((page as any).organizationId).mockReturnValue('another-org');
    expect(page.visibleCommunicationDetail()).toBeNull();
    page.closeCommunicationDetail();
    expect(page.communicationDetail()).toBeNull();
    expect(page.communicationDetailOpen()).toBe(false);
  });
  it('falls back to the existing schedule view when the backend does not support All Emails', () => {
    const { page, crm } = create();
    crm.sendEmail.mockReturnValue(of({ draft_capabilities: [] }));
    page.setEmailMarketingView('all');
    expect(page.emailMarketingView()).toBe('scheduled');
    expect(page.catalogMode()).toBe(false);
    expect(crm.getEmailSchedules).toHaveBeenCalledWith('org');
  });});
