vi.mock('@syncfusion/ej2-angular-richtexteditor', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-charts', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-calendars', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
import { CampaignService } from '../campaign/campaign.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { signal } from '@angular/core';
import { routes } from './operations.routes';
import { CampaignManagementPage } from './campaign-management.page';
import { CAMPAIGN_MANAGEMENT_TABS } from './campaign-management-navigation';
import { platformGrowthGuard } from '../platform-growth/platform-growth.guard';
import { authGuard } from '../../core/auth/auth.guard';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { RouterTestingHarness } from '@angular/router/testing';

describe('Campaign Management routing', () => {
  it('exposes exactly the three requested tabs', () => {
    expect(CAMPAIGN_MANAGEMENT_TABS.map(tab => tab.text)).toEqual([
      'Overview', 'All Campaigns', 'Admin Support',
    ]);
  });

  it('guards every campaign entry point and preserves other channel destinations', () => {
    for (const route of routes.filter(route => route.path?.startsWith('campaigns'))) {
      expect(route.canActivate).toEqual([authGuard, platformGrowthGuard]);
    }
    expect(routes.filter(route => route.path === 'campaigns')).toHaveLength(1);
    for (const path of ['events', 'stores', 'raffles', 'auctions', 'classes']) {
      const route = routes.find(route => route.path === path);
      expect(route?.canActivate).toEqual([authGuard, platformGrowthGuard]);
      expect(route?.data?.['eventView']).toBe('overview');
      if (path !== 'events') expect(route?.data?.['channel']).toBeTruthy();
    }
  });

  it('restores each tab from a direct URL and retains organization query parameters', async () => {
    // Keep the real page, routing and platform guard; avoid vendor rendering in this router test.
    TestBed.overrideComponent(CampaignManagementPage, { set: { template: '', imports: [] } });
    const access = signal({ allowed: true, can_delegate: true, is_platform_operator: false });
    TestBed.configureTestingModule({ providers: [
      { provide: CampaignService, useValue: {} },
      { provide: AuthSessionService, useValue: { session: signal(null) } },
      provideRouter([{ path: 'operations', children: routes
        .filter(route => route.path?.startsWith('campaigns'))
        .map(route => ({ ...route, canActivate: [platformGrowthGuard] })) }]),
      { provide: OperationsAccessService, useValue: { access, refresh: async () => undefined } },
    ] });
    const harness = await RouterTestingHarness.create();
    for (const [index, tab] of CAMPAIGN_MANAGEMENT_TABS.entries()) {
      const page = await harness.navigateByUrl('/operations/campaigns/' + tab.path + '?organization=org-a', CampaignManagementPage);
      expect(page.view()).toBe(index);
    }
    const page = await harness.navigateByUrl('/operations/campaigns?organization=org-a', CampaignManagementPage);
    expect(page.view()).toBe(0);
    page.selectView(1);
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(TestBed.inject(Router).url).toBe('/operations/campaigns/all?organization=org-a');
  });
});
