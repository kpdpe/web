import { OperationsHealthComponent } from './operations-health.component';
import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { ActivatedRoute, Router, convertToParamMap, provideRouter } from '@angular/router';
import { Subject } from 'rxjs';
import { CampaignOverviewComponent } from './campaign-overview.component';
import { CampaignOrganizationLookupComponent } from './campaign-organization-lookup.component';
import { ChannelCreationOverviewComponent } from './channel-creation-overview.component';
import { CampaignService } from '../campaign/campaign.service';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { CampaignOverview } from './campaign-overview.model';

const report: CampaignOverview = {
  months: 12, read_at: '2026-10-25T00:00:00Z', runway: 'dev', calendar: ['2026-09'],
  totals: [{ currency: 'USD', donations: 4, previous_donations: 2, amount: 3670000, previous_amount: 0 },
    { currency: 'EUR', donations: 2, previous_donations: 1, amount: 100, previous_amount: 50 }],
  volume: [{ month: '2026-09', record_type: 'campaign', currency: 'USD', donations: 3, amount: 3000000 },
    { month: '2026-09', record_type: 'general_fund', currency: 'USD', donations: 1, amount: 670000 },
    { month: '2026-09', record_type: 'campaign', currency: 'EUR', donations: 2, amount: 100 }],
  sources: [], source_months: [], general_fund_states: [], general_funds_initialized: 0,
  active_campaigns: 5, active_general_funds: 7, ai_assisted_rate: null,
  quality: { organizations_using_utc: 2, organizations_without_timezone: 0, conflicting_transactions: 0, unattributed_transactions: 0, unknown_currency_donations: 0 },
};
function setup(kind: 'campaign' | 'lookup' | 'channel' = 'campaign', query: Record<string, string> = {}) {
  const access = signal({ allowed: true, can_delegate: false, is_platform_operator: true });
  const session = signal<any>({ token: 'operator' });
  const requests: Subject<any>[] = [];
  const request = vi.fn((..._args: unknown[]) => { const result = new Subject<any>(); requests.push(result); return result; });
  const navigate = vi.fn().mockResolvedValue(true);
  TestBed.configureTestingModule({ providers: [
    { provide: CampaignService, useValue: { getPlatformCampaignOverview: request, findPlatformCampaignOrganizations: request } },
    { provide: ApiClientService, useValue: { get: request } },
    { provide: AuthSessionService, useValue: { session } },
    { provide: OperationsAccessService, useValue: { access } },
    { provide: ActivatedRoute, useValue: { snapshot: { queryParamMap: convertToParamMap(query) } } },
    { provide: Router, useValue: { navigate } },
  ] });
  const component = kind === 'campaign' ? CampaignOverviewComponent : kind === 'lookup' ? CampaignOrganizationLookupComponent : ChannelCreationOverviewComponent;
  TestBed.overrideComponent(component, { set: { template: '', imports: [] } });
  const fixture = TestBed.createComponent(component as typeof CampaignOverviewComponent);
  fixture.detectChanges();
  return { fixture, page: fixture.componentInstance, request, requests, access, session, navigate };
}

describe('Operations reporting dashboard behavior', () => {
  it('links support review to the exact organization and channel without inventing a count', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(OperationsHealthComponent);
    fixture.componentRef.setInput('channel', 'event');
    fixture.componentRef.setInput('organizationId', 'org-a');
    fixture.detectChanges();
    const link = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;
    expect(link.getAttribute('href')).toContain('/operations/support-center?');
    expect(link.getAttribute('href')).toContain('channel=event');
    expect(link.getAttribute('href')).toContain('organization=org-a');
    expect(link.getAttribute('href')).toContain('status=active');
    expect(fixture.nativeElement.textContent).toContain('Unavailable');
  });
  it('keeps campaign and fund counts separate and formats precise amount details', () => {
    const { page, requests } = setup(); requests[0].next(report);
    expect(page.cards()[0].value).toContain('3.67');
    expect(page.cards()[0].detail).toContain('3,670,000');
    expect(page.cards()[0].context).toContain('N/A');
    expect(page.cards()[1].value).toBe('6');
    expect(page.cards()[1].context).toBe('+100.0% vs prior period');
    expect(page.cards()[2].value).toBe('5'); expect(page.cards()[3].value).toBe('7');
    expect(page.cards()[2].context).toContain('Current');
  });
  it('preserves currency and period on refresh and rejects duplicate refresh', () => {
    const { page, fixture, request, requests, navigate } = setup(); requests[0].next(report);
    page.selectCurrency('EUR'); page.selectPeriod(6); fixture.detectChanges();
    requests[1].next({ ...report, months: 6 });
    page.retry(); page.retry(); fixture.detectChanges();
    expect(request).toHaveBeenCalledTimes(3); expect(request).toHaveBeenLastCalledWith(6, '');
    expect(page.snapshot()).toBeNull(); requests[2].next({ ...report, months: 6 });
    expect(page.currency()).toBe('EUR'); expect(page.months()).toBe(6);
    expect(navigate).toHaveBeenLastCalledWith([], expect.objectContaining({ queryParams: { months: 6, currency: 'EUR' }, queryParamsHandling: 'merge' }));
  });
  it('cancels old organization requests, removes stale metrics and respects access revocation', () => {
    const { page, fixture, request, requests, access } = setup();
    fixture.componentRef.setInput('organizationId', 'org-b'); fixture.detectChanges();
    expect(request).toHaveBeenLastCalledWith(12, 'org-b');
    requests[0].next(report); expect(page.snapshot()).toBeNull();
    requests[1].next(report); expect(page.snapshot()).toBe(report);
    access.set({ allowed: false, can_delegate: false, is_platform_operator: false }); fixture.detectChanges();
    expect(page.snapshot()).toBeNull(); expect(request).toHaveBeenCalledTimes(2);
  });
  it('keeps donation count all-currency while selecting amount series by currency', () => {
    const { page, requests } = setup(); requests[0].next(report);
    expect(page.trend()[0]).toEqual({ month: '2026-09', campaign: 5, generalFund: 1, combined: 6 });
    page.selectCurrency('EUR'); page.metric.set('amount');
    expect(page.trend()[0].combined).toBe(100); expect(page.cards()[1].value).toBe('6');
    page.selectCurrency('CAD'); expect(page.cards()[0].value).toBe('—');
  });
  it('restores query context and never presents missing periods or request errors as zero', () => {
    const { page, requests, fixture } = setup('campaign', { months: '24', currency: 'EUR' });
    expect(page.months()).toBe(24); expect(page.currency()).toBe('EUR');
    requests[0].next({ ...report, calendar: [] }); expect(page.cards()[0].value).toBe('—'); expect(page.cards()[1].value).toBe('—');
    page.retry(); fixture.detectChanges(); requests[1].error(new Error('offline'));
    expect(page.snapshot()).toBeNull(); expect(page.error()).toContain('Refresh');
  });
  it('searches names and IDs through the existing bounded API with debounce and cancellation', async () => {
    vi.useFakeTimers();
    try {
      const { fixture, request, requests } = setup('lookup');
      const lookup = fixture.componentInstance as unknown as CampaignOrganizationLookupComponent;
      fixture.componentRef.setInput('compact', true);
      fixture.componentRef.setInput('singleOrganization', true);
      const selected = vi.fn(); lookup.selected.subscribe(selected);
      lookup.chooseOrganization({ value: null, isInteracted: false } as any);
      expect(selected).not.toHaveBeenCalled();
      lookup.chooseOrganization({ value: 'org-a', isInteracted: true } as any);
      expect(selected).toHaveBeenCalledWith('org-a');
      lookup.filterOrganizations({ text: 'Helping' } as any); fixture.detectChanges();
      await vi.advanceTimersByTimeAsync(300); expect(request).toHaveBeenLastCalledWith('Helping');
      const updateData = vi.fn();
      lookup.filterOrganizations({ text: 'org-123', updateData } as any); fixture.detectChanges();
      requests[0].next({ items: [{ organization_id: 'old', name: 'Old', status_state: 'active' }] });
      expect(lookup.results()).toEqual([]);
      await vi.advanceTimersByTimeAsync(300); expect(request).toHaveBeenLastCalledWith('org-123');
      requests[1].next({ items: [] }); expect(lookup.searched()).toBe(true);
      expect(updateData).toHaveBeenCalledWith([]);
      lookup.filterOrganizations({ text: '' } as any); fixture.detectChanges();
      await vi.advanceTimersByTimeAsync(300); expect(request).toHaveBeenCalledTimes(2);
    } finally { vi.useRealTimers(); }
  });
  it.each(['event', 'raffle', 'auction', 'store', 'class'])('preserves %s creation metrics and separates transaction currencies', channel => {
    const { fixture, requests, request } = setup('channel');
    const page = fixture.componentInstance as unknown as ChannelCreationOverviewComponent;
    fixture.componentRef.setInput('fixedChannel', channel); fixture.detectChanges();
    requests.at(-1)!.next({ schema_version: 1, months: 12, read_at: '', calendar: ['2026-09'],
      sources: [{ channel, creation_source: 'expert', count: 4, previous_count: 2 }], source_months: [],
      fundraising: ['USD','EUR'].map(currency => ({ channel, creation_source: 'expert', count: 2, previous_count: 1, measure: 'sales', currency, amount: 100, previous_amount: 50 })),
      coverage: { class_available: true, store_provenance_available: true, history_complete: true },
      quality: { organizations_using_utc: 1, conflicting_transactions: 0, unattributed_transactions: 0 } });
    expect(page.cards()[0].value).toBe(4);
    page.selectCurrency('EUR'); expect(page.fundraising()).toHaveLength(1); expect(page.cards()[0].value).toBe(4);
    fixture.componentRef.setInput('embedded', true);
    fixture.componentRef.setInput('amountCurrency', 'USD'); fixture.detectChanges();
    expect(page.fundraising()[0].currency).toBe('USD');
    fixture.componentRef.setInput('embedded', false); fixture.detectChanges();
    page.selectPeriod(6); fixture.detectChanges(); expect(page.snapshot()).toBeNull();
    expect(request.mock.calls.at(-1)?.[0]).toContain('months=6');
  });
});


import { vi } from 'vitest';




vi.mock('@syncfusion/ej2-angular-buttons',async()=>{const {NgModule}=await import('@angular/core');const Stub=class {};NgModule({})(Stub);return new Proxy({}, {has:()=>true,get:(_target,name)=>name==='then'?undefined:Stub});});

vi.mock('@syncfusion/ej2-angular-inputs',async()=>{const {NgModule}=await import('@angular/core');const Stub=class {};NgModule({})(Stub);return new Proxy({}, {has:()=>true,get:(_target,name)=>name==='then'?undefined:Stub});});

vi.mock('@syncfusion/ej2-angular-dropdowns',async()=>{const {NgModule}=await import('@angular/core');const Stub=class {};NgModule({})(Stub);return new Proxy({}, {has:()=>true,get:(_target,name)=>name==='then'?undefined:Stub});});

vi.mock('@syncfusion/ej2-angular-charts',async()=>{const {NgModule}=await import('@angular/core');const Stub=class {};NgModule({})(Stub);return new Proxy({}, {has:()=>true,get:(_target,name)=>name==='then'?undefined:Stub});});

vi.mock('@syncfusion/ej2-angular-calendars',async()=>{const {NgModule}=await import('@angular/core');const Stub=class {};NgModule({})(Stub);return new Proxy({}, {has:()=>true,get:(_target,name)=>name==='then'?undefined:Stub});});

vi.mock('@syncfusion/ej2-angular-grids',async()=>{const {NgModule}=await import('@angular/core');const Stub=class {};NgModule({})(Stub);return new Proxy({}, {has:()=>true,get:(_target,name)=>name==='then'?undefined:Stub});});

vi.mock('@syncfusion/ej2-angular-navigations',async()=>{const {NgModule}=await import('@angular/core');const Stub=class {};NgModule({})(Stub);return new Proxy({}, {has:()=>true,get:(_target,name)=>name==='then'?undefined:Stub});});

vi.mock('@syncfusion/ej2-angular-popups',async()=>{const {NgModule}=await import('@angular/core');const Stub=class {};NgModule({})(Stub);return new Proxy({}, {has:()=>true,get:(_target,name)=>name==='then'?undefined:Stub});});
