import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { describe, expect, it, vi } from 'vitest';
import { firstValueFrom, of, throwError } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { authGuard } from '../../core/auth/auth.guard';
import { platformGrowthGuard } from '../platform-growth/platform-growth.guard';
import { OperationsService } from './operations.service';
import { PlatformGivingPage } from './platform-giving.page';
import {
  GivingRecord,
  givingAttention,
  givingStatus,
  validateGivingRecord,
} from './platform-giving.model';
import { routes } from './operations.routes';

const pledge: GivingRecord = {
  kind: 'pledge',
  record_id: 'pledge-a',
  organization_id: 'org-a',
  contact_id: 'contact-a',
  amount: 100,
  paid_amount: 25,
  balance_amount: 75,
  currency: 'USD',
  time_zone: 'America/Los_Angeles',
  due_date: '2026-10-12T17:00:00Z',
  create_date: '2026-10-12T01:00:00Z',
  payments: [],
};
const donation: GivingRecord = {
  ...pledge,
  kind: 'donation',
  record_id: 'donation-a',
  status_state: 'paid',
  balance_amount: undefined,
};
const now = Date.parse('2026-10-13T02:00:00Z');
function service(get: ReturnType<typeof vi.fn>) {
  TestBed.configureTestingModule({ providers: [{ provide: ApiClientService, useValue: { get } }] });
  return TestBed.runInInjectionContext(
    () => new OperationsService(TestBed.inject(ApiClientService)),
  );
}
async function setup() {
  const session = signal({
    accountType: 'organization',
    accountId: 'org-a',
    organizationId: 'org-a',
    privilege: {} as Record<string, unknown>,
  });
  const access = signal({ allowed: true, can_delegate: true, is_platform_operator: false });
  const api = {
    getPlatformGiving: vi.fn().mockReturnValue(of([pledge, donation])),
    getGivingInventory: vi.fn((kind: string) =>
      of({ items: kind === 'pledge' ? [pledge] : [donation], total: 1 }),
    ),
    getGivingOverview: vi.fn((kind: string) =>
      of({
        kind,
        total: 1,
        attention: 0,
        currencies: [],
        months: [],
        statuses: [],
        aging: [],
        recent: [],
        attention_items: [],
      }),
    ),
    getPlatformGivingRecord: vi.fn().mockReturnValue(of(pledge)),
  };
  TestBed.configureTestingModule({
    providers: [
      { provide: OperationsService, useValue: api },
      { provide: AuthSessionService, useValue: { session } },
      { provide: OperationsAccessService, useValue: { access } },
      {
        provide: ActivatedRoute,
        useValue: {
          queryParamMap: of(convertToParamMap({})),
          snapshot: { queryParamMap: convertToParamMap({}) },
        },
      },
      { provide: Router, useValue: { navigate: vi.fn().mockResolvedValue(true) } },
    ],
  });
  const page = TestBed.runInInjectionContext(() => new PlatformGivingPage());
  TestBed.tick();
  await Promise.resolve();
  return { page, session, access, api };
}
describe('Giving records and authorization', () => {
  it('requires platform authorization for direct navigation', () => {
    expect(routes.find((route) => route.path === 'donations-pledges')?.canActivate).toEqual([
      authGuard,
      platformGrowthGuard,
    ]);
  });
  it('keeps the stored pledge balance even when it differs from a subtraction', () => {
    const row = { ...pledge, balance_amount: 60 };
    expect(validateGivingRecord(row, 'pledge').balance_amount).toBe(60);
    expect(givingStatus(row)).toBe('Partially paid');
  });
  it('does not mark a pledge overdue before its organization-local day ends', () => {
    expect(givingAttention(pledge, now)).not.toContain('Pledge overdue');
    expect(givingAttention(pledge, Date.parse('2026-10-13T07:01:00Z'))).toContain('Pledge overdue');
  });
  it('does not flag zero-balance pledges overdue', () => {
    expect(givingAttention({ ...pledge, balance_amount: 0 }, now + 86400000)).not.toContain(
      'Pledge overdue',
    );
  });
  it('uses Pacific pledge aging and flags missing configuration', () => {
    expect(givingAttention({ ...pledge, time_zone: '', currency: '' }, now + 86400000)).toEqual([
      'Currency not recorded',
      'Organization time zone missing',
      'Pledge overdue',
    ]);
  });
  it('does not infer payment success from a donation amount', () => {
    expect(givingStatus({ ...donation, status_state: '' })).toBe('Not recorded');
    expect(givingAttention({ ...donation, status_state: '' }, now)).toContain(
      'Payment status not recorded',
    );
  });
  it('rejects non-numeric financial data', () => {
    expect(() => validateGivingRecord({ ...pledge, amount: NaN }, 'pledge')).toThrow('incomplete');
  });
  it('keeps donations and pledges with equal IDs as distinct records', async () => {
    const get = vi.fn((url: string) => {
      const kind = url.includes('kind=donation') ? 'donation' : 'pledge';
      return of({
        kind,
        items: [{ ...(kind === 'donation' ? donation : pledge), record_id: 'same' }],
        next_cursor: '',
        runway: 'gany_dev',
      });
    });
    expect(await firstValueFrom(service(get).getPlatformGiving())).toHaveLength(2);
  });
  it('withholds both datasets if either fails', async () => {
    const get = vi.fn((url: string) =>
      url.includes('kind=pledge')
        ? throwError(() => new Error('denied'))
        : of({ kind: 'donation', items: [donation], next_cursor: '', runway: 'gany_dev' }),
    );
    await expect(firstValueFrom(service(get).getPlatformGiving())).rejects.toThrow('denied');
  });
  it('requires complete payment history for pledge details', async () => {
    const get = vi.fn().mockReturnValue(of({ ...pledge, payments: undefined }));
    await expect(
      firstValueFrom(service(get).getPlatformGivingRecord('pledge', pledge.record_id)),
    ).rejects.toThrow('incomplete');
  });
  it('rejects a donation returned for a pledge detail request', async () => {
    const get = vi.fn().mockReturnValue(of(donation));
    await expect(
      firstValueFrom(service(get).getPlatformGivingRecord('pledge', pledge.record_id)),
    ).rejects.toThrow('incomplete');
  });
});
describe('Giving UX state', () => {
  it('preserves pledge summary when donation summary fails', async () => {
    const { page, api } = await setup();
    api.getGivingOverview.mockImplementation((kind: string) =>
      kind === 'donation'
        ? throwError(() => new Error('donation timeout'))
        : of({ kind, total: 1, attention: 0, currencies: [], months: [], statuses: [], aging: [], recent: [], attention_items: [] }),
    );
    await Promise.all([page.loadOverview('donation'), page.loadOverview('pledge')]);
    expect(page.donationError()).toContain('donation timeout');
    expect(page.donationOverview()).toBeNull();
    expect(page.pledgeOverview()?.total).toBe(1);
  });

  it('separates donation and pledge views and preserves the selected record in full details', async () => {
    const { page } = await setup();
    page.state.selectView(1);
    await page.state.load();
    expect(page.gridRows()).toEqual([donation]);
    page.state.selectView(2);
    await page.state.load();
    expect(page.gridRows()).toEqual([pledge]);
    await page.state.open(pledge);
    page.state.selectView(4);
    expect(page.state.drawer()).toBe(false);
    expect(page.state.selected()).toEqual(pledge);
  });
  it('sends UTC calendar bounds and resets list controls', async () => {
    const { page } = await setup();
    page.state.dateRange.set([new Date(2026, 9, 12), new Date(2026, 9, 12)]);
    expect(page.inventoryFilters()['created_from']).toBe('2026-10-12');
    expect(page.inventoryFilters()['created_to']).toBe('2026-10-12');
    page.organization.set('other');
    page.state.search.set('missing');
    page.reset();
    expect(page.organization()).toBe('');
    expect(page.state.search()).toBe('');
    expect(page.state.dateRange()).toBeNull();
  });
  it('only offers CRM actions for a verified matching organization context', async () => {
    const { page, session } = await setup();
    await page.state.open(pledge);
    expect(page.canManagePledge()).toBe(true);
    session.set({
      accountType: 'organization',
      accountId: 'other',
      organizationId: 'other',
      privilege: {},
    });
    expect(page.canManagePledge()).toBe(false);
    session.set({
      accountType: 'staff',
      accountId: 'staff',
      organizationId: 'org-a',
      privilege: {},
    });
    expect(page.canManagePledge()).toBe(false);
    session.set({
      accountType: 'staff',
      accountId: 'staff',
      organizationId: 'org-a',
      privilege: { access_crm: true },
    });
    expect(page.canManagePledge()).toBe(true);
  });
  it('rejects another organization in a detail response', async () => {
    const { page, api } = await setup();
    api.getPlatformGivingRecord.mockReturnValue(of({ ...pledge, organization_id: 'foreign' }));
    await page.state.open(pledge);
    expect(page.state.selected()).toBeNull();
    expect(page.canManagePledge()).toBe(false);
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

vi.mock('@syncfusion/ej2-angular-charts', mockSyncfusion);


describe('Shared giving organization filter', () => {
  it.each([1, 2, 3])('applies the selected organization to list view %s and resets paging', async (view) => {
    const { page, api } = await setup();
    page.state.selectView(view);
    page.page.set(4);
    page.state.status.set('Outstanding');
    api.getGivingInventory.mockClear();
    page.selectOrganization('selected-org');
    await Promise.resolve();
    expect(page.page()).toBe(1);
    expect(page.inventoryFilters()['organization_id']).toBe('selected-org');
    expect(api.getGivingInventory).toHaveBeenLastCalledWith(page.listKind(), expect.objectContaining({ organization_id: 'selected-org', page: '1', status: 'Outstanding' }));
    expect(TestBed.inject(Router).navigate).toHaveBeenLastCalledWith([], expect.objectContaining({ queryParams: expect.objectContaining({ organization: 'selected-org', page: 1 }) }));
  });

  it('refreshes both overview summaries for the selected organization', async () => {
    const { page, api } = await setup();
    page.state.selectView(0);
    api.getGivingOverview.mockClear();
    page.selectOrganization('selected-org');
    await Promise.resolve();
    expect(api.getGivingOverview).toHaveBeenCalledWith('donation', 'selected-org', expect.any(Object));
    expect(api.getGivingOverview).toHaveBeenCalledWith('pledge', 'selected-org', expect.any(Object));
  });

  it('clears the organization scope to all authorized organizations', async () => {
    const { page, api } = await setup();
    page.state.selectView(2);
    page.organization.set('selected-org');
    page.selectOrganization('');
    await Promise.resolve();
    expect(page.organization()).toBe('');
    expect(api.getGivingInventory).toHaveBeenLastCalledWith('pledge', expect.objectContaining({ organization_id: '', page: '1' }));
    expect(TestBed.inject(Router).navigate).toHaveBeenLastCalledWith([], expect.objectContaining({ queryParams: expect.objectContaining({ organization: null }) }));
  });

  it('does not change organization scope without platform access', async () => {
    const { page, access } = await setup();
    access.set({ allowed: false, can_delegate: false, is_platform_operator: false });
    page.selectOrganization('other-org');
    expect(page.organization()).toBe('');
  });
});


describe('Giving table date display', () => {
  it('uses Pacific time for missing or blank time zones and retains configured organization dates', async () => {
    const { page } = await setup();
    const instant = '2026-10-12T01:00:00Z';
    expect(page.date(instant, undefined)).toBe('Oct 11, 2026');
    expect(page.date(instant, '  ')).toBe('Oct 11, 2026');
    expect(page.date(instant, 'America/Los_Angeles')).toBe('Oct 11, 2026');
    expect(page.date(instant, 'invalid-zone')).toBe('Oct 11, 2026');
    expect(page.date(instant, 'UTC')).toBe('Oct 12, 2026');
  });
  it('shows zero only for absent pledge due dates and retains actual due dates', async () => {
    const { page } = await setup();
    expect(page.pledgeDue(undefined, undefined)).toBe('0');
    expect(page.pledgeDue('', 'UTC')).toBe('0');
    expect(page.pledgeDue('  ', 'UTC')).toBe('0');
    expect(page.pledgeDue('2026-10-12T01:00:00Z', undefined)).toBe('Oct 11, 2026');
  });
});
