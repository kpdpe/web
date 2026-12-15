import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { signal } from '@angular/core';
import { of, Subject, throwError } from 'rxjs';
import { AuthSession, AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { ReportingService, SqlReportResponse } from '../reporting/reporting.service';
import { CrmService } from '../crm/crm.service';
import { MyAccountService } from '../my-account/my-account.service';
import { OrganizationActivitySummaryComponent } from './organization-activity-summary.component';
import { ManagementConsolePage } from './management-console.page';

// These tests exercise context and request lifecycles; browser widget rendering is verified separately.
vi.mock('@syncfusion/ej2-angular-charts', () => ({
  AccumulationChartModule: class {},
  AccumulationTooltipService: class {},
  AreaSeriesService: class {},
  LegendService: class {},
  LineSeriesService: class {},
  StackingColumnSeriesService: class {},
  CategoryService: class {},
  ChartModule: class {},
  PieSeriesService: class {},
  TooltipService: class {},
  ChartComponent: class {},
  SeriesCollectionDirective: class {},
  SeriesDirective: class {},
  AccumulationChartComponent: class {},
  AccumulationSeriesCollectionDirective: class {},
  AccumulationSeriesDirective: class {},
}));
vi.mock('@syncfusion/ej2-angular-buttons', () => ({
  ButtonModule: class {},
  ButtonComponent: class {},
}));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({
  DropDownListModule: class {},
  DropDownListComponent: class {},
}));
vi.mock('@syncfusion/ej2-angular-popups', () => ({ DialogModule: class {}, DialogComponent: class {}, DialogUtility: { alert: vi.fn() } }));
vi.mock('@syncfusion/ej2-angular-navigations', () => ({
  MenuModule: class {},
  MenuComponent: class {},
}));

function organizationSession(
  organizationId: string,
  overrides: Partial<AuthSession> = {},
): AuthSession {
  return {
    username: 'local-test',
    token: 'local-token',
    accessToken: '',
    refreshToken: '',
    accountId: organizationId,
    organizationId,
    accountType: 'organization',
    statusOfAccount: 'active',
    expiresIn: 3600,
    timeIssue: new Date().toISOString(),
    ...overrides,
  };
}

describe('Management console organization context', () => {
  const session = signal<AuthSession | null>(null);
  const runSql = vi.fn();
  const getContacts = vi.fn();
  const getSubscription = vi.fn();
  const operationsAllowed = signal(false);
  const access = signal({ allowed: false, can_delegate: false, is_platform_operator: false, organization_id: '' });
  const navigate = vi.fn().mockResolvedValue(true);

  beforeEach(() => {
    localStorage.removeItem('communityId');
    vi.resetAllMocks();
    session.set(organizationSession('organization-a'));
    operationsAllowed.set(false);
    access.set({ allowed: false, can_delegate: false, is_platform_operator: false, organization_id: '' });
    runSql.mockReturnValue(of({ data_set: [] }));
    getContacts.mockReturnValue(of([]));
    getSubscription.mockReturnValue(of({ subscription_details: {} }));
    TestBed.configureTestingModule({
      providers: [
        { provide: Router, useValue: { navigate } },
        { provide: AuthSessionService, useValue: { session } },
        { provide: ReportingService, useValue: { runSql, getOrganizationProfile: () => of({geo_info:{time_zone_name:'America/Los_Angeles'}}) } },
        { provide: CrmService, useValue: { getContacts } },
        { provide: MyAccountService, useValue: { getSubscription } },
        {
          provide: OperationsAccessService,
          useValue: { allowed: operationsAllowed, refresh: () => of(access()) },
        },
      ],
    });
  });

  afterEach(() => localStorage.removeItem('communityId'));

  it('cancels old platform data while the next account access check is pending', () => {
    access.set({ allowed: true, can_delegate: true, is_platform_operator: false, organization_id: 'organization-a' });
    const oldResponse = new Subject<SqlReportResponse>();
    runSql.mockReturnValue(oldResponse);
    const summary = TestBed.runInInjectionContext(() => new OrganizationActivitySummaryComponent());
    summary.ngOnInit(); TestBed.tick();
    vi.spyOn(TestBed.inject(OperationsAccessService), 'refresh').mockReturnValue(new Promise(() => {}));
    session.set(organizationSession('organization-b')); TestBed.tick();
    oldResponse.next({ data_set: [{ giveamount: 900 }] }); oldResponse.complete();
    expect(summary.rows()).toEqual([]);
    expect(summary.contacts()).toEqual([]);
    expect(summary.platformScope()).toBe(false);
    expect(summary.loading()).toBe(true);
  });

  it('selects the dedicated dashboard for verified platform accounts without organization SQL', () => {
    access.set({ allowed: true, can_delegate: true, is_platform_operator: false, organization_id: 'organization-a' });
    const summary = TestBed.runInInjectionContext(() => new OrganizationActivitySummaryComponent());
    summary.ngOnInit(); TestBed.tick();
    expect(summary.platformScope()).toBe(true);
    expect(runSql).not.toHaveBeenCalled();
    expect(getContacts).not.toHaveBeenCalled();
  });

  it('keeps an ordinary Operations editor scoped to their organization', () => {
    access.set({ allowed: true, can_delegate: false, is_platform_operator: false, organization_id: 'organization-a' });
    const summary = TestBed.runInInjectionContext(() => new OrganizationActivitySummaryComponent());
    summary.ngOnInit(); TestBed.tick();
    expect(summary.platformScope()).toBe(false);
    expect(runSql.mock.calls[0][0]).toContain("organizationid = 'organization-a'");
    expect(getContacts).toHaveBeenCalledWith('organization-a');
  });

  it('restores the source organization invitation handoff without consuming it early', () => {
    localStorage.setItem('communityId', 'invited-community');
    const page = TestBed.runInInjectionContext(() => new ManagementConsolePage());
    page.ngOnInit();
    expect(navigate).toHaveBeenCalledWith(['/organization-dashboard']);
    expect(localStorage.getItem('communityId')).toBe('invited-community');
  });

  it('does not apply an organization invitation to a staff account', () => {
    session.set(organizationSession('organization-a', { accountType: 'staff' }));
    localStorage.setItem('communityId', 'invited-community');
    const page = TestBed.runInInjectionContext(() => new ManagementConsolePage());
    page.ngOnInit();
    expect(navigate).not.toHaveBeenCalled();
  });

  it('clears previous organization activity and ignores its late response after switching', () => {
    const previousReport = new Subject<SqlReportResponse>();
    const previousContacts = new Subject<unknown>();
    runSql.mockReturnValueOnce(previousReport);
    getContacts.mockReturnValueOnce(previousContacts);
    const summary = TestBed.runInInjectionContext(() => new OrganizationActivitySummaryComponent());
    summary.ngOnInit();
    TestBed.tick();
    expect(runSql.mock.calls[0][0]).toContain("organizationid = 'organization-a'");

    session.set(organizationSession('organization-b'));
    TestBed.tick();
    expect(getContacts).toHaveBeenLastCalledWith('organization-b');
    expect(summary.rows()).toEqual([]);
    previousReport.next({ data_set: [{ campaign: 'Previous organization' }] } as SqlReportResponse);
    previousReport.complete();
    previousContacts.next([{ name: 'Previous contact' }]);
    previousContacts.complete();
    expect(summary.rows()).toEqual([]);
    expect(summary.contacts()).toEqual([]);
  });

  it('clears loaded totals on logout and stops requesting organization data', () => {
    runSql.mockReturnValue(of({ data_set: [{ giveamount: 50 }] }));
    const summary = TestBed.runInInjectionContext(() => new OrganizationActivitySummaryComponent());
    summary.ngOnInit();
    TestBed.tick();
    expect(summary.rows()).toHaveLength(1);
    session.set(null);
    TestBed.tick();
    expect(summary.rows()).toEqual([]);
    expect(summary.contacts()).toEqual([]);
    expect(summary.canReport).toBe(false);
    expect(summary.canCrm).toBe(false);
    expect(runSql).toHaveBeenCalledTimes(1);
  });

  it('uses staff privileges and organization identity for summary requests', () => {
    session.set(
      organizationSession('organization-a', {
        accountId: 'staff-member',
        accountType: 'staff',
        privilege: { access_crm: true },
      }),
    );
    const summary = TestBed.runInInjectionContext(() => new OrganizationActivitySummaryComponent());
    summary.ngOnInit();
    TestBed.tick();
    expect(runSql).not.toHaveBeenCalled();
    expect(getContacts).toHaveBeenCalledWith('organization-a');
    expect(summary.canReport).toBe(false);
    expect(summary.canCrm).toBe(true);
  });

  it('keeps failed report data unavailable while allowing successful contacts', () => {
    runSql.mockReturnValue(throwError(() => new Error('Report unavailable')));
    getContacts.mockReturnValue(of([{ name: 'Current contact' }]));
    const summary = TestBed.runInInjectionContext(() => new OrganizationActivitySummaryComponent());
    summary.ngOnInit();
    TestBed.tick();
    expect(summary.reportError()).toBe(true);
    expect(summary.contactError()).toBe(false);
    expect(summary.contacts()).toHaveLength(1);
    expect(summary.loading()).toBe(false);
  });

  it('requests actual fee fields once per transaction and preserves tenant/status restrictions', () => {
    const summary = TestBed.runInInjectionContext(() => new OrganizationActivitySummaryComponent());
    summary.ngOnInit();
    TestBed.tick();
    const query = runSql.mock.calls[0][0];
    expect(query).toContain('SELECT DISTINCT transactionid,');
    expect(query).toContain('platformfees, processingfee, payercoveramount');
    expect(query).toContain("organizationid = 'organization-a'");
    expect(query).toContain("statusstate = 'success'");
    expect(query).not.toContain('ispayercoveringfee');
  });

  it('shows compact fee cards, zero-data state and missing-fee state without changing card count', () => {
    const summary = TestBed.runInInjectionContext(() => new OrganizationActivitySummaryComponent());
    summary.loading.set(false);
    expect(summary.cards()).toHaveLength(6);
    expect(summary.cards()[5]).toMatchObject({label:'Effective Transaction Cost',value:null,noTransactionVolume:true});
    const row = {transactiondate:new Date().toISOString(),giveamount:10000,platformfees:200,processingfee:250,payercoveramount:405};
    summary.rows.set([row]);
    expect(summary.cards()[4]).toMatchObject({value:405,note:'Transaction fees covered by supporters'});
    expect(summary.cards()[5]).toMatchObject({note:'90% of fees covered by supporters',unavailable:false});
    expect(summary.cards()[5].value).toBeCloseTo(0.45);
    expect(summary.cards()[5].help).toContain('actual recorded platform and processing fees');
    summary.rows.set([{...row,platformfees:null,processingfee:null,payercoveramount:null}]);
    expect(summary.cards()[4]).toMatchObject({value:0,unavailable:false});
    expect(summary.cards()[5]).toMatchObject({value:0,unavailable:false});
    summary.rows.set([{...row,platformfees:undefined}]);
    expect(summary.cards()[5]).toMatchObject({value:null,unavailable:true,noTransactionVolume:false});
    summary.reportError.set(true);
    summary.rows.set([]);
    expect(summary.cards()[5].noTransactionVolume).toBe(false);
  });

  it('refreshes branding add-ons without losing existing Operations access behavior', () => {
    getSubscription.mockReturnValue(
      of({
        subscription_details: {
          subscription_addons: [{ name: 'White Label Branding', status_state: 'active' }],
        },
      }),
    );
    const consolePage = TestBed.runInInjectionContext(() => new ManagementConsolePage());
    expect(consolePage.isAllowedPersonalization()).toBe(false);
    consolePage.ngOnInit();
    TestBed.tick();
    expect(consolePage.isAllowedPersonalization()).toBe(true);
    expect(consolePage.isAllowedOperations()).toBe(false);
    operationsAllowed.set(true);
    expect(consolePage.isAllowedOperations()).toBe(true);
  });

  it('does not apply previous organization add-ons after a switch', () => {
    const previousSubscription = new Subject<Record<string, unknown>>();
    getSubscription.mockReturnValueOnce(previousSubscription);
    const consolePage = TestBed.runInInjectionContext(() => new ManagementConsolePage());
    consolePage.ngOnInit();
    TestBed.tick();
    session.set(organizationSession('organization-b'));
    TestBed.tick();
    previousSubscription.next({
      subscription_details: {
        subscription_addons: [{ name: 'White Label Branding', status_state: 'active' }],
      },
    });
    previousSubscription.complete();
    expect(consolePage.isAllowedPersonalization()).toBe(false);
    expect(getSubscription.mock.calls[1][0].organizationId).toBe('organization-b');
  });

  it('shows subscription failures and retains staff access restrictions', () => {
    session.set(
      organizationSession('organization-a', {
        accountId: 'staff-member',
        accountType: 'staff',
        privilege: { access_personalization: true },
      }),
    );
    getSubscription.mockReturnValue(throwError(() => new Error('Subscription unavailable')));
    const consolePage = TestBed.runInInjectionContext(() => new ManagementConsolePage());
    consolePage.ngOnInit();
    TestBed.tick();
    expect(consolePage.subscriptionError()).toContain('could not be refreshed');
    expect(consolePage.isAllowedPersonalization()).toBe(true);
    expect(consolePage.isAllowedCampaignManagement()).toBe(false);
  });
});

