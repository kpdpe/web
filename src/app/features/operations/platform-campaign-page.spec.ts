import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { Subject, of } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { authGuard } from '../../core/auth/auth.guard';
import { platformGrowthGuard } from '../platform-growth/platform-growth.guard';
import { CampaignService } from '../campaign/campaign.service';
import { PlatformCampaignPage } from './platform-campaign.page';
import { PlatformCampaign } from './platform-campaign.model';
import { OperationsService } from './operations.service';
import { ActivatedRoute } from '@angular/router';
import { Channel, PlatformChannelRecord } from './platform-channel.model';
import { campaignRecord } from './platform-channel.model';
import { routes } from './operations.routes';

const row: PlatformCampaign = {
  campaign_id: 'one',
  organization_id: 'org-a',
  organization_name: 'Org A',
  currency: 'USD',
  time_zone: 'America/Los_Angeles',
  name: 'One',
  description: 'Description',
  received_amount: 10,
  gifts: 1,
  percent_goal: 10,
  status_state: 'running',
  create_date: '2026-10-12T01:00:00Z',
};
async function setup(channel: Channel = 'campaign') {
  const access = signal({ allowed: true, can_delegate: true, is_platform_operator: false });
  const session = signal({ token: 'first' });
  const service = {
    getPlatformCampaigns: vi.fn().mockReturnValue(
      of([
        row,
        {
          ...row,
          campaign_id: 'two',
          organization_id: 'org-b',
          organization_name: 'Org B',
          currency: 'EUR',
          received_amount: 40,
        },
      ]),
    ),
    getPlatformCampaign: vi.fn().mockReturnValue(of({ ...row, teams: [] })),
  };
  const channelRow: PlatformChannelRecord = { ...campaignRecord(row), channel };
  const operations = {
    getPlatformChannel: vi.fn().mockReturnValue(of([channelRow])),
    getPlatformChannelRecord: vi.fn().mockReturnValue(of(channelRow)),
  };
  TestBed.configureTestingModule({
    providers: [
      { provide: CampaignService, useValue: service },
      { provide: OperationsService, useValue: operations },
      { provide: ActivatedRoute, useValue: { snapshot: { data: { channel } } } },
      { provide: AuthSessionService, useValue: { session } },
      { provide: OperationsAccessService, useValue: { access } },
    ],
  });
  const page = TestBed.runInInjectionContext(() => new PlatformCampaignPage());
  TestBed.tick();
  await Promise.resolve();
  return { page, service, session, access, operations, channelRow };
}
describe('Platform campaign view state and tenant boundaries', () => {
  it.each(['event', 'store', 'raffle', 'auction', 'class'] as const)('uses shared state and detail actions for %s', async channel => {
    const { page, service, operations, channelRow } = await setup(channel);
    expect(operations.getPlatformChannel).toHaveBeenCalledWith(channel);
    expect(service.getPlatformCampaigns).not.toHaveBeenCalled();
    expect(page.records()).toEqual([channelRow]);
    await page.open(channelRow);
    expect(page.selected()?.channel).toBe(channel);
    expect(page.detailTabs.map(tab => tab.id)).toEqual(['overview', 'setup', 'activity', 'notes', 'support', 'audit']);
    page.reset();
    expect(page.selected()).toBeNull();
  });
  it('protects direct navigation with login and platform designation', () => {
    expect(routes.find((route) => route.path === 'campaigns')?.canActivate).toEqual([
      authGuard,
      platformGrowthGuard,
    ]);
  });
  it('keeps currency totals separate and filters organization locally', async () => {
    const { page } = await setup();
    expect(page.filtered()).toHaveLength(2);
    expect(page.amounts()).toEqual([
      { currency: 'USD', amount: 10 },
      { currency: 'EUR', amount: 40 },
    ]);
    page.organization.set('org-a');
    expect(page.filtered()).toHaveLength(1);
  });
  it('uses organization-local calendar boundaries for created-date filtering', async () => {
    const { page } = await setup();
    page.organization.set('org-a');
    page.dateRange.set([new Date(2026, 9, 11), new Date(2026, 9, 11)]);
    expect(page.filtered()).toHaveLength(1);
    page.dateRange.set([new Date(2026, 9, 12), new Date(2026, 9, 12)]);
    expect(page.filtered()).toHaveLength(0);
  });
  it('shows only actionable checks in the Needs Attention view', async () => {
    const { page } = await setup();
    page.view.set(2);
    expect(page.gridRows()).toHaveLength(0);
    page.records.set([campaignRecord({ ...row, description: '' })]);
    expect(page.gridRows()).toHaveLength(1);
  });
  it('opens a verified record in Campaign Details', async () => {
    const { page } = await setup();
    await page.open(campaignRecord(row));
    page.selectView(3);
    expect(page.selected()?.campaign_id).toBe('one');
    expect(page.drawer()).toBe(false);
  });
  it('rejects detail responses belonging to a different organization', async () => {
    const { page, service } = await setup();
    service.getPlatformCampaign.mockReturnValue(
      of({ ...row, organization_id: 'foreign', teams: [] }),
    );
    await page.open(campaignRecord(row));
    expect(page.selected()).toBeNull();
    expect(page.detailError()).toContain('context changed');
  });
  it('discards stale details after closing or changing organization context', async () => {
    const { page, service } = await setup();
    const response = new Subject<PlatformCampaign>();
    service.getPlatformCampaign.mockReturnValue(response);
    const pending = page.open(campaignRecord(row));
    page.closeDetails();
    response.next(row);
    await pending;
    expect(page.selected()).toBeNull();
  });
  it('clears loaded data when platform permission is revoked', async () => {
    const { page, access } = await setup();
    access.set({ allowed: false, can_delegate: false, is_platform_operator: false });
    TestBed.tick();
    expect(page.records()).toHaveLength(0);
    expect(page.ready()).toBe(false);
  });
});

// State tests isolate vendor rendering, as in the existing campaign regression suite.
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
