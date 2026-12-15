import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { provideRouter, RouterLink } from '@angular/router';
import { ManagementBannerComponent } from '../../shared/layout/management-banner.component';
import { describe, expect, it, vi } from 'vitest';
import { Subject, firstValueFrom, of, throwError } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { authGuard } from '../../core/auth/auth.guard';
import { platformGrowthGuard } from '../platform-growth/platform-growth.guard';
import { OperationsService } from './operations.service';
import { BusinessDevelopmentPage } from './business-development.page';
import {
  Opportunity,
  OpportunitySave,
  calendarDate,
  followUpState,
  opportunityAttention,
} from './business-development.model';
import { routes } from './operations.routes';

const row: Opportunity = {
  record_id: '11111111-1111-1111-1111-111111111111',
  version: 1,
  name: 'Organization onboarding',
  organization_name: 'Prospect Org',
  kind: 'organization',
  stage: 'qualified',
  contact_name: 'Jane',
  email: 'jane@example.org',
  phone: '',
  source: 'Conference',
  owner_id: 'actor',
  next_action: 'Schedule discovery',
  follow_up_date: '2026-10-12',
  time_zone: 'America/Los_Angeles',
  close_reason: '',
  linked_account_id: '',
  create_date: '2026-10-12T01:00:00Z',
  updated_at: '2026-10-12T01:00:00Z',
  activity: [],
  more_activity: false,
};
const response = { items: [row], next_cursor: '', runway: 'gany_dev' };
function service(get: ReturnType<typeof vi.fn>, post = vi.fn()) {
  TestBed.configureTestingModule({
    providers: [{ provide: ApiClientService, useValue: { get, post } }],
  });
  return new OperationsService(TestBed.inject(ApiClientService));
}
async function setup() {
  const session = signal({ accountId: 'actor', token: 'one' });
  const access = signal({ allowed: true, can_delegate: true, is_platform_operator: false });
  const api = {
    getBusinessOpportunities: vi.fn().mockReturnValue(of([row])),
    getOpportunityOwners: vi.fn().mockReturnValue(of([
      { account_id: 'actor', display_name: 'Alex Example' },
      { account_id: 'other', display_name: 'Pat Example' },
    ])),
    getBusinessOpportunity: vi.fn().mockReturnValue(of(row)),
    getPlatformAccounts: vi.fn().mockReturnValue(of([])),
    findPlatformOrganizations: vi.fn().mockReturnValue(of([])),
    saveBusinessOpportunity: vi
      .fn()
      .mockImplementation((body: OpportunitySave) =>
        of({ ...row, ...body, version: body.version + 1 }),
      ),
  };
  TestBed.configureTestingModule({
    providers: [
      { provide: OperationsService, useValue: api },
      { provide: AuthSessionService, useValue: { session } },
      { provide: OperationsAccessService, useValue: { access, hasModuleAccess: () => access().can_delegate } },
    ],
  });
  const page = TestBed.runInInjectionContext(() => new BusinessDevelopmentPage());
  TestBed.tick();
  await Promise.resolve();
  return { page, api, session, access };
}
describe('Business Development dates and boundaries', () => {
  it('uses platform authorization on the direct route', () => {
    expect(routes.find((route) => route.path === 'business-development')?.canActivate).toEqual([
      authGuard,
      platformGrowthGuard,
    ]);
  });
  it('uses the prospective organization day for follow-ups', () => {
    expect(followUpState(row, Date.parse('2026-10-13T02:00:00Z'))).toBe('Due today');
    expect(followUpState(row, Date.parse('2026-10-13T07:01:00Z'))).toBe('Overdue');
  });
  it('does not queue closed opportunities', () => {
    expect(opportunityAttention({ ...row, stage: 'won', owner_id: '' }, Date.now())).toEqual([]);
    expect(followUpState({ ...row, stage: 'lost' }, Date.now())).toBe('Closed');
  });
  it('preserves the date-picker calendar day without a UTC conversion', () => {
    expect(calendarDate(new Date(2026, 9, 12))).toBe('2026-10-12');
    expect(calendarDate(null)).toBe('');
  });
  it('loads every page and deduplicates opportunities', async () => {
    const get = vi
      .fn()
      .mockReturnValueOnce(of({ ...response, next_cursor: 'next' }))
      .mockReturnValueOnce(of(response));
    expect(await firstValueFrom(service(get).getBusinessOpportunities())).toEqual([row]);
  });
  it('withholds partial pipeline results on a page failure', async () => {
    const get = vi
      .fn()
      .mockReturnValueOnce(of({ ...response, next_cursor: 'next' }))
      .mockReturnValueOnce(throwError(() => new Error('denied')));
    await expect(firstValueFrom(service(get).getBusinessOpportunities())).rejects.toThrow('denied');
  });
  it('rejects details without an audit response', async () => {
    await expect(
      firstValueFrom(
        service(
          vi.fn().mockReturnValue(of({ ...row, activity: undefined })),
        ).getBusinessOpportunity(row.record_id),
      ),
    ).rejects.toThrow('incomplete');
  });
  it('rejects a save acknowledgement for another record', async () => {
    const body = { ...row, assignment: 'keep', note: '' };
    const post = vi.fn().mockReturnValue(of({ ...row, record_id: 'foreign', version: 2 }));
    await expect(
      firstValueFrom(service(vi.fn(), post).saveBusinessOpportunity(body)),
    ).rejects.toThrow('did not match');
  });
});
describe('Business Development editor and views', () => {
  it('keeps one shared Business Development banner across all five tabs', () => {
    TestBed.configureTestingModule({
      imports: [BusinessDevelopmentPage],
      providers: [
        provideRouter([]),
        { provide: OperationsService, useValue: { getBusinessOpportunities: () => of([]) } },
        { provide: AuthSessionService, useValue: { session: signal({ accountId: 'actor', token: 'one' }) } },
        { provide: OperationsAccessService, useValue: {
          access: signal({ allowed: true, can_delegate: true }), hasModuleAccess: () => true,
        } },
      ],
    }).overrideComponent(BusinessDevelopmentPage, {
      set: { imports: [CommonModule, RouterLink, ManagementBannerComponent], schemas: [NO_ERRORS_SCHEMA] },
    });
    const fixture = TestBed.createComponent(BusinessDevelopmentPage);
    const main: HTMLElement = fixture.nativeElement;
    for (const view of [0, 4, 1, 2, 3, 0]) {
      fixture.componentInstance.state.selectView(view);
      fixture.detectChanges();
      expect(main.querySelectorAll('app-management-banner')).toHaveLength(1);
      expect(main.querySelector('h1.banner-title')?.textContent?.trim()).toBe('Business Development');
      expect(main.querySelector('app-management-banner img')?.getAttribute('src'))
        .toBe('/assets/management-console/business-development-sprout.png');
    }
  });
  it('filters stages, types, ownership, and resets the pipeline', async () => {
    const { page } = await setup();
    page.selectStage('won');
    expect(page.gridRows()).toEqual([]);
    page.reset();
    expect(page.gridRows()).toEqual([row]);
    page.owner.set('unassigned');
    expect(page.gridRows()).toEqual([]);
    page.reset();
    page.kind.set('partnership');
    expect(page.gridRows()).toEqual([]);
  });
  it('opens full details without losing the selected record', async () => {
    const { page } = await setup();
    await page.state.open(row);
    page.state.selectView(4);
    expect(page.state.drawer()).toBe(false);
    expect(page.state.selected()).toEqual(row);
  });
  it('validates a won organization handoff before sending', async () => {
    const { page, api } = await setup();
    await page.edit(row);
    page.form.controls.stage.setValue('won');
    await page.save();
    expect(api.saveBusinessOpportunity).not.toHaveBeenCalled();
    expect(page.editing()).toBe(true);
  });
  it('validates a lost reason and scheduled next action', async () => {
    const { page, api } = await setup();
    await page.edit(row);
    page.form.controls.stage.setValue('lost');
    await page.save();
    expect(api.saveBusinessOpportunity).not.toHaveBeenCalled();
    page.form.controls.stage.setValue('qualified');
    page.form.controls.next_action.setValue('');
    await page.save();
    expect(api.saveBusinessOpportunity).not.toHaveBeenCalled();
  });
  it('saves the version, calendar date and internal note without outreach', async () => {
    const { page, api } = await setup();
    await page.edit(row);
    page.form.controls.note.setValue('Discovery completed');
    await page.save();
    expect(api.saveBusinessOpportunity).toHaveBeenCalledWith(
      expect.objectContaining({
        record_id: row.record_id,
        version: 1,
        follow_up_date: '2026-10-12',
        note: 'Discovery completed',
        assignment: 'keep',
      }),
    );
    expect(page.editing()).toBe(false);
    expect(page.notice()).toBe('Opportunity saved.');
  });
  it('retains entered values on version conflict', async () => {
    const { page, api } = await setup();
    api.saveBusinessOpportunity.mockReturnValue(throwError(() => ({ status: 409 })));
    await page.edit(row);
    page.form.controls.note.setValue('Retain this');
    await page.save();
    expect(page.editing()).toBe(true);
    expect(page.form.controls.note.value).toBe('Retain this');
    expect(page.saveError()).toContain('record changed');
    expect(page.form.enabled).toBe(true);
  });
  it('does not allow double submission and suppresses completion after account switch', async () => {
    const { page, api, session } = await setup();
    const reply = new Subject<Opportunity>();
    api.saveBusinessOpportunity.mockReturnValue(reply);
    await page.edit(row);
    const pending = page.save();
    await page.save();
    expect(api.saveBusinessOpportunity).toHaveBeenCalledTimes(1);
    expect(page.form.disabled).toBe(true);
    session.set({ accountId: 'other', token: 'two' });
    TestBed.tick();
    reply.next({ ...row, version: 2 });
    await pending;
    expect(page.notice()).toBe('');
    expect(page.editing()).toBe(false);
  });
  it('can edit a prospect when account lookup is unavailable', async () => {
    const { page, api } = await setup();
    api.findPlatformOrganizations.mockReturnValue(throwError(() => new Error('offline')));
    await page.edit(row);
    vi.useFakeTimers();
    page.searchAccounts('Prospect');
    await vi.advanceTimersByTimeAsync(250);
    vi.useRealTimers();
    expect(page.accountError()).toContain('unavailable');
    await page.save();
    expect(api.saveBusinessOpportunity).toHaveBeenCalledTimes(1);
  });
  it('opens without loading the directory and preserves an existing handoff', async () => {
    const { page, api } = await setup();
    await page.edit({ ...row, linked_account_id: 'existing' });
    expect(api.getPlatformAccounts).not.toHaveBeenCalled();
    expect(api.findPlatformOrganizations).not.toHaveBeenCalled();
    expect(page.accountOptions()).toContainEqual({
      label: 'Linked account: existing',
      value: 'existing',
    });
  });
  it('debounces searches and cancels stale results and closed editors', async () => {
    const { page, api } = await setup();
    await page.edit(row);
    const old = new Subject<{ organization_id: string; name: string }[]>();
    api.findPlatformOrganizations.mockReturnValue(old);
    vi.useFakeTimers();
    try {
      page.searchAccounts('P');
      await vi.advanceTimersByTimeAsync(300);
      expect(api.findPlatformOrganizations).not.toHaveBeenCalled();
      page.searchAccounts('Pr');
      page.searchAccounts('Prospect');
      await vi.advanceTimersByTimeAsync(250);
      expect(api.findPlatformOrganizations).toHaveBeenCalledExactlyOnceWith('Prospect');
      const current = new Subject<{ organization_id: string; name: string }[]>();
      api.findPlatformOrganizations.mockReturnValue(current);
      page.searchAccounts('Another');
      old.next([{ organization_id: 'stale', name: 'Stale' }]);
      expect(page.accountOptions().some((option) => option.value === 'stale')).toBe(false);
      await vi.advanceTimersByTimeAsync(250);
      current.next([{ organization_id: 'match', name: 'Matching organization' }]);
      expect(page.accountOptions()).toContainEqual({
        label: 'Matching organization',
        value: 'match',
      });
      page.cancelEdit();
      current.next([{ organization_id: 'late', name: 'Late' }]);
      expect(page.accountOptions().some((option) => option.value === 'late')).toBe(false);
      expect(page.accountsLoading()).toBe(false);
    } finally {
      vi.useRealTimers();
    }
  });
  it('prevents editing when platform permission is revoked', async () => {
    const { page, access } = await setup();
    access.set({ allowed: false, can_delegate: false, is_platform_operator: false });
    TestBed.tick();
    await page.edit(row);
    expect(page.editing()).toBe(false);
  });
});
const mockSyncfusion = vi.hoisted(
  () => () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);
vi.mock('@syncfusion/ej2-angular-buttons', mockSyncfusion);
vi.mock('@syncfusion/ej2-angular-inputs', mockSyncfusion);
vi.mock('@syncfusion/ej2-angular-dropdowns', mockSyncfusion);
vi.mock('@syncfusion/ej2-angular-grids', mockSyncfusion);
vi.mock('@syncfusion/ej2-angular-navigations', mockSyncfusion);
vi.mock('@syncfusion/ej2-angular-popups', mockSyncfusion);
vi.mock('@syncfusion/ej2-angular-calendars', mockSyncfusion);

vi.mock(
  '@syncfusion/ej2-angular-charts',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);

describe('Board edits', () => {
  it('submits completion and the next action in one versioned save', async () => {
    const { page, api } = await setup();
    await page.manage({ row, action: 'Complete Follow-up' });
    page.changeStep('schedule');
    await page.save();
    expect(api.saveBusinessOpportunity).not.toHaveBeenCalled();
    page.form.patchValue({
      next_action: 'Send summary',
      follow_up_date: new Date(2026, 10, 1),
      note: 'Discussed scope',
    });
    await page.save();
    expect(api.saveBusinessOpportunity).toHaveBeenCalledWith(
      expect.objectContaining({
        complete_and_schedule: true,
        follow_up_status: 'scheduled',
        next_action: 'Send summary',
        version: 1,
        follow_up_date: '2026-11-01',
      }),
    );
    expect(page.state.view()).toBe(0);
    expect(api.getBusinessOpportunities).toHaveBeenCalledTimes(2);
  });
  it.each(['Complete Follow-up', 'Cancel Follow-up', 'Reschedule Follow-up', 'Schedule Follow-up'])(
    'persists %s through the editor',
    async (action) => {
      const { page, api } = await setup();
      await page.manage({ row, action });
      if (action.includes('chedule'))
        page.form.patchValue({ follow_up_date: new Date(2026, 11, 3) });
      await page.save();
      expect(api.saveBusinessOpportunity).toHaveBeenCalledWith(
        expect.objectContaining({
          follow_up_status: action.startsWith('Complete')
            ? 'completed'
            : action.startsWith('Cancel')
              ? 'cancelled'
              : 'scheduled',
        }),
      );
    },
  );
});

import { BusinessOverviewComponent } from './business-overview.component';
describe('Board controls', () => {
  it('synchronizes paging, filter, owner search and active navigation', () => {
    const fixture = TestBed.createComponent(BusinessOverviewComponent);
    const board = fixture.componentInstance;
    fixture.componentRef.setInput('now', Date.parse('2026-10-15T12:00:00Z'));
    fixture.componentRef.setInput(
      'rows',
      Array.from({ length: 12 }, (_, i) => ({
        ...row,
        record_id: String(i),
        owner_display_name: i === 3 ? 'River Fox' : 'Alex',
        follow_up_date: i === 0 ? '2026-10-16' : row.follow_up_date,
      })),
    );
    expect(board.visible()).toHaveLength(10);
    board.page.set(2);
    expect(board.visible()).toHaveLength(2);
    board.choose('overdue');
    expect(board.current()).toBe(1);
    board.find('river');
    expect(board.matches().map((i) => i.row.record_id)).toEqual(['3']);
    board.choose('upcoming');
    expect(board.matches()).toHaveLength(0);
    const navigate = vi.fn();
    board.browse.subscribe(navigate);
    board.choose('active');
    expect(navigate).toHaveBeenCalledWith({ view: 1, active: true });
    board.stageClick({ point: { index: 0 } }, true);
    expect(navigate).toHaveBeenCalledWith({ view: 1, stage: 'qualified', active: true });
  });
});

describe('Ownership from the schedule shortcut', () => {
  it.each(['completed', 'cancelled', 'scheduled'] as const)(
    'keeps the %s follow-up when only ownership changes',
    async (status) => {
      const { page, api } = await setup();
      const original = {
        ...row,
        owner_id: '',
        follow_up_status: status,
        follow_up_date: status === 'scheduled' ? '' : row.follow_up_date,
      };
      await page.manage({ row: original, action: 'Schedule Follow-up' });
      page.form.controls.assignment.setValue('me');
      await page.save();
      expect(api.saveBusinessOpportunity).toHaveBeenCalledWith(
        expect.objectContaining({
          assignment: 'me',
          follow_up_status: status,
          follow_up_date: original.follow_up_date,
          next_action: row.next_action,
        }),
      );
    },
  );
  it('keeps the original owner when editing without a schedule', async () => {
    const { page, api } = await setup();
    await page.manage({
      row: { ...row, owner_display_name: 'Pat Green', follow_up_date: '' },
      action: 'Schedule Follow-up',
    });
    expect(page.currentOwnerName()).toBe('Pat Green');
    page.editWithoutScheduling();
    page.form.controls.note.setValue('Updated contact');
    await page.save();
    expect(api.saveBusinessOpportunity).toHaveBeenCalledWith(
      expect.objectContaining({ assignment: 'keep', follow_up_date: '' }),
    );
  });
  it('blocks a partial follow-up instead of discarding the new action', async () => {
    const { page, api } = await setup();
    await page.manage({ row: { ...row, follow_up_date: '' }, action: 'Schedule Follow-up' });
    page.form.controls.assignment.setValue('me');
    page.form.controls.next_action.setValue('Call Pat');
    page.form.controls.next_action.markAsDirty();
    await page.save();
    expect(api.saveBusinessOpportunity).not.toHaveBeenCalled();
    expect(page.saveError()).toContain('date');
  });
});

import { weightedAnnualRevenue } from './business-dashboard.model';
describe('Full-page opportunity editor', () => {
  it('keeps unknown or invalid estimates separate from zero', () => {
    expect(weightedAnnualRevenue(null, 50)).toBeNull();
    expect(weightedAnnualRevenue(23, null)).toBeNull();
    expect(weightedAnnualRevenue(23, NaN)).toBeNull();
    expect(weightedAnnualRevenue(23, 101)).toBeNull();
    expect(weightedAnnualRevenue(-1, 100)).toBeNull();
    expect(weightedAnnualRevenue(0, 50)).toBe(0);
    expect(weightedAnnualRevenue(200, 0)).toBe(0);
    expect(weightedAnnualRevenue(123.5, 25)).toBe(30.875);
  });
  it('creates an unscheduled prospect with nullable estimates and no calculated fields', async () => {
    const { page, api } = await setup();
    await page.edit();
    page.form.patchValue({
      name: 'Grant',
      organization_name: 'Prospect',
      time_zone: 'Pacific/Apia',
    });
    expect(page.editorOwner()).toBe('Alex Example');
    await page.save();
    const body = api.saveBusinessOpportunity.mock.calls[0][0];
    expect(body).toMatchObject({
      assignment: 'me',
      version: 0,
      follow_up_status: 'scheduled',
      follow_up_date: '',
      estimated_annual_revenue: null,
      probability_percent: null,
    });
    expect(body).not.toHaveProperty('weightedAnnualRevenue');
  });
  it('preserves agreement values across type changes and accepts a won partnership without an account', async () => {
    const { page, api } = await setup();
    await page.edit(row);
    page.form.patchValue({
      kind: 'partnership',
      partner_type: 'referral',
      agreement_reference: 'REF-8',
      renewal_date: new Date(2027, 3, 4),
      partner_status: 'paused',
      stage: 'won',
    });
    await page.save();
    expect(api.saveBusinessOpportunity).not.toHaveBeenCalled();
    page.form.controls.kind.setValue('organization');
    page.form.patchValue({
      kind: 'partnership',
      partner_reason: 'Seasonal',
      estimated_annual_revenue: 25,
      revenue_currency: 'CAD',
      probability_percent: 0,
    });
    await page.save();
    expect(api.saveBusinessOpportunity).toHaveBeenCalledWith(
      expect.objectContaining({
        assignment: 'keep',
        stage: 'won',
        linked_account_id: '',
        agreement_reference: 'REF-8',
        renewal_date: '2027-04-04',
        estimated_annual_revenue: 25,
        probability_percent: 0,
      }),
    );
  });
  it('keeps established relationships intact and cancels without writing', async () => {
    const { page, api } = await setup();
    await page.edit({ ...row, kind: 'partnership', agreement_reference: 'Ref' });
    page.form.controls.kind.setValue('organization');
    await page.save();
    expect(page.saveError()).toContain('established partnership');
    page.cancelEdit();
    expect(page.editing()).toBe(false);
    expect(api.saveBusinessOpportunity).not.toHaveBeenCalled();
  });
  it('allows selection of returned organizations and preserves an existing link on failed lookup', async () => {
    const { page, api } = await setup();
    await page.edit({ ...row, linked_account_id: 'linked' });
    page.chooseAccount('unknown');
    expect(page.form.controls.linked_account_id.value).toBe('linked');
    page.accountOptions.set([{ value: 'org', label: 'North Harbor' }]);
    page.chooseAccount('org');
    page.form.controls.stage.setValue('won');
    await page.save();
    expect(api.saveBusinessOpportunity).toHaveBeenCalledWith(
      expect.objectContaining({ linked_account_id: 'org', assignment: 'keep' }),
    );
  });
});
import { opportunityOverview, activityTime } from './opportunity-overview.model';
describe('Opportunity Overview', () => {
  const now = Date.parse('2026-10-15T12:00:00Z');
  const overview = (fields: Partial<Opportunity> = {}) =>
    opportunityOverview({ ...row, ...fields }, now, 'operator');
  it('shows distinct next steps and removes resolved recommendations', () => {
    expect(
      overview({ next_action: '', follow_up_date: '', owner_id: '' }).steps.map((s) => s.action),
    ).toEqual(['Assign Owner', 'Set Next Action', 'Schedule Follow-up']);
    expect(overview().steps.map((s) => s.action)).toEqual(['Manage Follow-up']);
    expect(overview({ follow_up_date: '2026-10-16' }).steps).toEqual([]);
  });
  it.each(['completed', 'cancelled'] as const)(
    'does not mark a %s follow-up as overdue',
    (status) => {
      const data = overview({ follow_up_status: status });
      expect(data.pending).toBe(false);
      expect(data.steps.some((s) => s.action === 'Manage Follow-up')).toBe(false);
    },
  );
  it.each(['won', 'lost'])('excludes %s opportunities from active recommendations', (stage) => {
    expect(overview({ stage, owner_id: '', next_action: '' }).steps).toEqual([]);
  });
  it('applies the existing partner renewal rule and excludes inactive relationships', () => {
    const partner = {
      kind: 'partnership' as const,
      partner_type: 'referral',
      renewal_date: '2026-11-14',
    };
    expect(overview(partner).steps.some((s) => s.action === 'Manage Agreement')).toBe(true);
    expect(overview({ ...partner, renewal_date: '2026-11-15' }).renewalDue).toBe(false);
    for (const partner_status of ['paused', 'ended'])
      expect(overview({ ...partner, partner_status }).steps).toEqual([]);
  });
  it('retains nulls and explicit zeros and formats contact info safely', () => {
    expect(overview().weighted).toBeNull();
    const d = overview({
      estimated_annual_revenue: 0,
      probability_percent: 0,
      revenue_currency: 'CAD',
      contact_name: 'Kay A James',
      phone: '+1 555 010 2323',
    });
    expect(d.weighted).toBe(0);
    expect(d.initials).toBe('KJ');
    expect(d.phone).toBe('tel:+15550102323');
    expect(overview({ phone: 'invalid' }).phone).toBe('');
  });
  it('orders activity by timestamp without mutating records and retains audit ids', () => {
    const event = {
      version: 1,
      actor_id: 'actor',
      create_date: '2026-10-10T03:00:00Z',
      action: 'Created opportunity',
      changed_fields: [],
      stage: 'new',
      note: '',
    };
    const activity = [
      event,
      {
        ...event,
        version: 2,
        create_date: '2026-10-11T03:00:00Z',
        action: 'Updated opportunity',
        changed_fields: ['owner_id'],
        note: 'Discussed scope',
      },
    ];
    const d = overview({ activity, owner_display_name: 'Pat Jones' });
    expect(d.events.map((x) => x.title)).toEqual([
      'Opportunity owner updated',
      'Opportunity created',
    ]);
    expect(d.events[0].actor).toBe('Pat Jones');
    expect(d.events[0].event.actor_id).toBe('actor');
    expect(activity[0].version).toBe(1);
    expect(activityTime('', row.time_zone)).toBe('Time not recorded');
  });
  it('edits the selected record and refreshes its activity only after confirmation', async () => {
    const { page, api } = await setup();
    await page.openOverview(row);
    expect(page.state.view()).toBe(4);
    await page.overviewEdit(row, 'Add Note');
    page.form.controls.note.setValue('Verified');
    await page.save();
    expect(api.saveBusinessOpportunity).toHaveBeenCalledWith(
      expect.objectContaining({
        record_id: row.record_id,
        assignment: 'keep',
        version: row.version,
        note: 'Verified',
      }),
    );
    expect(api.getBusinessOpportunity).toHaveBeenCalledTimes(2);
    expect(page.state.view()).toBe(4);
  });
  it('does not edit a different or restricted opportunity', async () => {
    const { page, access } = await setup();
    await page.openOverview(row);
    await page.overviewEdit({ ...row, record_id: 'other' }, 'Assign Owner');
    expect(page.editing()).toBe(false);
    access.set({ allowed: false, can_delegate: false, is_platform_operator: false });
    await page.overviewEdit(row, 'Add Note');
    expect(page.editing()).toBe(false);
  });
});

describe('Eligible opportunity owners', () => {
  it('shows a single Unassigned choice and preserves keep semantics across edits', async () => {
    const { page } = await setup();
    for (const owner_id of ['', 'legacy', '   ']) {
      await page.edit({ ...row, owner_id });
      const choices = page.editorAssignments();
      expect(choices.filter(o => o.label.startsWith('Unassigned')).map(o => o.value))
        .toEqual([owner_id.trim() ? 'unassigned' : 'keep']);
      expect(page.form.controls.assignment.value).toBe('keep');
    }
  });
  it('shows staff by name and sends the selected owner without requiring a follow-up', async () => {
    const { page, api } = await setup();
    await page.edit({ ...row, owner_id: 'legacy', owner_display_name: 'GiveAnywhere Inc.', next_action: '', follow_up_date: '' });
    expect(page.editorAssignments().map(o => o.label)).toEqual([
      'GiveAnywhere Inc. (keep current)', 'Alex Example (me)', 'Pat Example', 'Unassigned',
    ]);
    page.form.controls.assignment.setValue('other');
    expect(page.editorOwner()).toBe('Pat Example');
    await page.save();
    expect(api.saveBusinessOpportunity).toHaveBeenCalledWith(expect.objectContaining({
      assignment: 'staff', assigned_owner_id: 'other', follow_up_date: '', version: 1,
    }));
  });
  it('allows keeping a legacy owner during a directory outage and excludes unauthorized self', async () => {
    const { page, api } = await setup();
    api.getOpportunityOwners.mockReturnValueOnce(throwError(() => new Error('unavailable')));
    await page.edit(row);
    expect(page.ownersFailed()).toBe(true);
    expect(page.form.controls.assignment.value).toBe('keep');
    api.getOpportunityOwners.mockReturnValueOnce(of([]));
    await page.edit();
    expect(page.editorAssignments().map(o => o.value)).toEqual(['unassigned']);
    page.form.controls.assignment.setValue('me');
    await page.save();
    expect(api.saveBusinessOpportunity).not.toHaveBeenCalled();
  });
  it('rejects an old opportunity list returned instead of a staff directory', async () => {
    const api = service(vi.fn().mockReturnValue(of(response)));
    await expect(firstValueFrom(api.getOpportunityOwners())).rejects.toThrow(/directory/);
  });
});
