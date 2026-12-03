import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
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
      { provide: OperationsAccessService, useValue: { access } },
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
    expect(page.accountOptions()).toContainEqual({ label: 'Linked account: existing', value: 'existing' });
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
      expect(page.accountOptions().some(option => option.value === 'stale')).toBe(false);
      await vi.advanceTimersByTimeAsync(250);
      current.next([{ organization_id: 'match', name: 'Matching organization' }]);
      expect(page.accountOptions()).toContainEqual({ label: 'Matching organization', value: 'match' });
      page.cancelEdit();
      current.next([{ organization_id: 'late', name: 'Late' }]);
      expect(page.accountOptions().some(option => option.value === 'late')).toBe(false);
      expect(page.accountsLoading()).toBe(false);
    } finally { vi.useRealTimers(); }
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

vi.mock('@syncfusion/ej2-angular-charts', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
