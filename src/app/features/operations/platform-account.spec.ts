import { provideRouter, Router } from '@angular/router';
import { SearchComponent } from '../../shared/search/search.component';
import { OperationsFilterBarComponent } from './operations-filter-bar.component';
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
import { PlatformAccountPage } from './platform-account.page';
import {
  PlatformAccount,
  accountAttention,
  onboardingLabel,
  validateAccount,
} from './platform-account.model';
import { routes } from './operations.routes';

const account: PlatformAccount = {
  record_id: 'org-a',
  organization_id: 'org-a',
  name: 'Org A',
  profile_available: true,
  status_state: 'activated',
  email: 'contact@example.org',
  currency: 'USD',
  time_zone: 'America/Los_Angeles',
  plan: 'grow',
  create_date: '2026-10-12T01:00:00Z',
};
const response = { items: [account], next_cursor: '', runway: 'gany_dev' };
function api(get: ReturnType<typeof vi.fn>) {
  TestBed.configureTestingModule({ providers: [{ provide: ApiClientService, useValue: { get } }, { provide: OperationsService, useFactory: () => new OperationsService({ get } as unknown as ApiClientService) }] });
  return TestBed.inject(OperationsService);
}
async function setup() {
  const access = signal({ allowed: true, can_delegate: true, is_platform_operator: false });
  const session = signal({
    token: 'first',
    accountType: 'organization',
    accountId: 'platform',
    organizationId: 'platform',
  });
  const service = {
    getAccountInventory: vi.fn().mockReturnValue(of({ version: 1, runway: 'dev', items: [account], total: 1, page: 1, page_size: 20 })),
    getAccountOverview: vi.fn().mockReturnValue(of({ version: 1, runway: 'dev', as_of: '2026-10-14T00:00:00Z', total: 1, active: 1, onboarding: 0, attention: 0,
      plans: [{ label: 'grow', value: 1 }], stages: [{ label: 'Not recorded', value: 1 }], trends: [], attention_accounts: [], statuses: ['activated'] })),
    getPlatformAccount: vi.fn().mockReturnValue(of({ ...account, staff: [] })),
  };
  TestBed.configureTestingModule({
    providers: [
      provideRouter([]),
      { provide: OperationsService, useValue: service },
      { provide: AuthSessionService, useValue: { session } },
      { provide: OperationsAccessService, useValue: { access } },
    ],
  });
  const page = TestBed.runInInjectionContext(() => new PlatformAccountPage());
  TestBed.tick();
  await Promise.resolve();
  return { page, service, access, session };
}

describe('Platform account directory boundary', () => {
  it('guards direct navigation with platform authorization', () => {
    expect(routes.find((route) => route.path === 'accounts')?.canActivate).toEqual([
      authGuard,
      platformGrowthGuard,
    ]);
  });
  it('follows empty cursor pages and deduplicates organizations', async () => {
    const get = vi
      .fn()
      .mockReturnValueOnce(of({ ...response, items: [], next_cursor: 'a' }))
      .mockReturnValueOnce(of({ ...response, next_cursor: 'b' }))
      .mockReturnValueOnce(of(response));
    expect(await firstValueFrom(api(get).getPlatformAccounts())).toEqual([account]);
    expect(get).toHaveBeenNthCalledWith(2, '/operations/accounts?cursor=a');
  });
  it('rejects partial results after a later-page failure', async () => {
    const get = vi
      .fn()
      .mockReturnValueOnce(of({ ...response, next_cursor: 'a' }))
      .mockReturnValueOnce(throwError(() => new Error('denied')));
    await expect(firstValueFrom(api(get).getPlatformAccounts())).rejects.toThrow('denied');
  });
  it('rejects another environment during pagination', async () => {
    const get = vi
      .fn()
      .mockReturnValueOnce(of({ ...response, next_cursor: 'a' }))
      .mockReturnValueOnce(of({ ...response, runway: 'gany_prod' }));
    await expect(firstValueFrom(api(get).getPlatformAccounts())).rejects.toThrow('environment');
  });
  it('rejects mismatched account identity', () => {
    expect(() => validateAccount({ ...account, organization_id: 'foreign' })).toThrow('context');
  });
  it('rejects missing staff detail data instead of reporting no staff', async () => {
    await expect(
      firstValueFrom(api(vi.fn().mockReturnValue(of(account))).getPlatformAccount('org-a')),
    ).rejects.toThrow('incomplete');
  });
  it('does not infer payment verification from activated status', () => {
    expect(onboardingLabel(account)).toBe('Not recorded');
    expect(accountAttention(account)).toEqual([]);
  });
  it('reports actual missing setup and persisted requirements', () => {
    expect(
      accountAttention({
        ...account,
        profile_available: false,
        require_action: 'review',
        organization_require_action: 'review',
        tax_verification_failed: true,
      }),
    ).toEqual([
      'Organization profile incomplete',
      'Tax-exempt verification needs review',
      'Required action: review',
    ]);
  });
});

describe('Account UX state', () => {
  it('sends plan and attention filters to the server rather than filtering one page', async () => {
    const { page, service } = await setup();
    page.state.selectView(2); page.plan.set('grow');
    await page.state.load();
    expect(service.getAccountInventory).toHaveBeenLastCalledWith(expect.objectContaining({ plan: 'grow', attention: 'true', page_size: '20' }));
  });
  it('sends calendar-day bounds without converting them to device UTC instants', async () => {
    const { page, service } = await setup();
    page.state.dateRange.set([new Date(2026, 9, 11), new Date(2026, 9, 12)]);
    await page.state.load();
    expect(service.getAccountInventory).toHaveBeenLastCalledWith(expect.objectContaining({ created_from: '2026-10-11', created_to: '2026-10-12' }));
  });
  it('keeps overview totals independent of directory filters', async () => {
    const { page } = await setup();
    page.plan.set('unknown'); page.state.records.set([]);
    expect(page.cards()[0].value).toBe(1);
  });
  it('retains selection when opening the full account workspace', async () => {
    const { page } = await setup();
    await page.state.open(account);
    page.state.selectView(3);
    page.closeDrawer();
    expect(page.state.selected()?.record_id).toBe('org-a');
    expect(page.state.drawer()).toBe(false);
  });
  it('does not offer another organization as the current workspace', async () => {
    const { page } = await setup();
    await page.state.open(account);
    expect(page.canOpenWorkspace()).toBe(false);
  });
  it('discards a detail response after the drawer is closed', async () => {
    const { page, service } = await setup();
    const reply = new Subject<PlatformAccount>();
    service.getPlatformAccount.mockReturnValue(reply);
    const pending = page.state.open(account);
    page.closeDrawer();
    reply.next({ ...account, staff: [] });
    await pending;
    expect(page.state.selected()).toBeNull();
  });
  it('clears records and prevents an old list response after permission revocation', async () => {
    const { page, service, access } = await setup();
    const reply = new Subject<any>();
    service.getAccountInventory.mockReturnValue(reply);
    const pending = page.state.load();
    access.set({ allowed: false, can_delegate: false, is_platform_operator: false });
    TestBed.tick();
    reply.next({ version: 1, runway: 'dev', items: [account], total: 1, page: 1, page_size: 20 });
    await pending;
    expect(page.state.records()).toEqual([]);
    expect(page.state.ready()).toBe(false);
  });
  it('rejects a detail response for another organization', async () => {
    const { page, service } = await setup();
    service.getPlatformAccount.mockReturnValue(
      of({ ...account, record_id: 'foreign', organization_id: 'foreign', staff: [] }),
    );
    await page.state.open(account);
    expect(page.state.selected()).toBeNull();
    expect(page.state.detailError()).toContain('context changed');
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


it('opens the active lifecycle filter and clears unrelated filters', async () => {
  const { page } = await setup();
  const apply = vi.spyOn(page, 'apply').mockImplementation(() => {});
  page.state.search.set('unrelated');
  page.plan.set('grow');
  page.onboarding.set('In progress');
  page.issue.set('Contact email missing');
  page.metric('active');
  expect(page.state.status()).toBe('active');
  expect(page.state.view()).toBe(1);
  expect(page.state.search()).toBe('');
  expect(page.plan()).toBe('');
  expect(page.onboarding()).toBe('');
  expect(page.issue()).toBe('');
  expect(page.statuses()).toContainEqual({ label: 'Active (activated or onboarded)', value: 'active' });
  expect(apply).toHaveBeenCalled();
});


it('submits account search with the other filters and resets pagination', async () => {
  const { page } = await setup();
  const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
  const search = new SearchComponent();
  const filters = new OperationsFilterBarComponent();
  search.searchModelChange.subscribe(value => filters.searchChange.emit(value));
  search.searchSubmitted.subscribe(() => filters.searchSubmitted.emit());
  filters.searchChange.subscribe(value => page.state.search.set(value));
  filters.searchSubmitted.subscribe(() => page.apply());
  page.state.selectView(1);
  page.page.set(4);
  page.state.status.set('active');
  page.plan.set('grow');
  search.searchModel = 'joe-orgtest';
  search.submitSearch();
  expect(navigate).toHaveBeenLastCalledWith([], expect.objectContaining({ queryParams: expect.objectContaining({ q: 'joe-orgtest', status: 'active', plan: 'grow', page: 1 }) }));
});
