import { TestBed } from "@angular/core/testing";
import { ActivatedRoute, Router, convertToParamMap } from "@angular/router";
import { Observable, Subject, of, throwError } from "rxjs";
import { describe, expect, it, vi } from "vitest";
import { ReportingPage } from "./reporting.page";
import { ReportingService, SqlReportResponse } from "./reporting.service";
import { AuthSessionService } from "../../core/auth/auth-session.service";
import { appEnvironment } from "../../core/config/app-environment";

vi.mock(
  "@syncfusion/ej2-angular-popups",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);

vi.mock(
  "@syncfusion/ej2-angular-charts",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);

vi.mock(
  "@syncfusion/ej2-angular-buttons",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-inputs",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-grids",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-dropdowns",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-calendars",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-navigations",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);

function setup(
  subscription = "grow",
  navigationState?: Record<string, unknown>,
  organization?: string,
) {
  const reporting = {
    runSqlPaged(query: string, sample: boolean): Observable<SqlReportResponse> {
      return this.runSql(query, sample);
    },
    getOrganizationProfile: vi.fn(() => of({geo_info:{time_zone_name:"UTC"}})),
    getCampaigns: vi.fn(() =>
      of([{ qrcode_id: "campaign-one", campaign: "Campaign One" }]),
    ),
    runSql: vi.fn(
      (_query: string, _sampleData: boolean): Observable<SqlReportResponse> =>
        of({
          data_set: [
            {
              givername: "One-time donor",
              donation_type: " ",
              recurring: false,
              giveamount: 10,
              applicationfeeamt: 1,
            },
            {
              givername: "Recurring donor",
              donation_type: " recurring ",
              giveamount: 20,
              applicationfeeamt: 2,
            },
            {
              givername: "Pledge donor",
              donation_type: "PLEDGE",
              giveamount: 30,
              applicationfeeamt: 3,
            },
          ],
        }),
    ),
  };
  TestBed.configureTestingModule({
    providers: [
      { provide: ReportingService, useValue: reporting },
      {
        provide: Router,
        useValue: {
          navigate: vi.fn(),
          getCurrentNavigation: () => ({ extras: { state: navigationState } }),
        },
      },
      {
        provide: ActivatedRoute,
        useValue: {
          snapshot: {
            queryParamMap: convertToParamMap({}),
            data: { reportTab: "donorsummary" },
          },
        },
      },
      {
        provide: AuthSessionService,
        useValue: {
          session: () => ({
            accountId: "organization-one",
            accountType: "organization",
            subscriptionInfo: { subscription },
          }),
        },
      },
    ],
  });
  const page = TestBed.runInInjectionContext(() => new ReportingPage());
  if (organization !== undefined) {
    vi.spyOn(page, "embedded").mockReturnValue(true);
    vi.spyOn(page, "operationsContext").mockReturnValue(true);
    vi.spyOn(page, "reportOrganizationId").mockReturnValue(organization);
  }
  page.ngOnInit();
  return { page, reporting };
}

describe("Donor report payment filters", () => {
  it("does not load the help video until requested and clears it when closed", () => {
    const { page } = setup();
    page.guideVisible.set(true);
    expect(page.guideVideoVisible()).toBe(false);
    page.guideVideoVisible.set(true);
    page.closeGuide();
    expect(page.guideVisible()).toBe(false);
    expect(page.guideVideoVisible()).toBe(false);
  });
  it("loads source campaign goals and averages separately and preserves every selected month", () => {
    const { page, reporting } = setup();
    page.activeTab.set("overview");
    page.filterForm.patchValue({
      dateRange: [new Date(2025, 0, 1), new Date(2026, 2, 31)],
    });
    reporting.runSql.mockImplementation((query) =>
      of({
        data_set: query.includes("vwcampaignconfig")
          ? [
              {
                campaignid: "campaign-one",
                campaignname: "Campaign One",
                campaigngoalamount: "5000",
                totaldonation: "100",
                avgdonation: "50",
                noofdonors: "2",
              },
            ]
          : [
              {
                campaignid: "campaign-one",
                campaign: "Campaign One",
                transactiondate: "2026-03-01",
                giveamount: 100,
              },
            ],
      }),
    );
    page.applyFilters();
    expect(page.rows()[0]["transactionDateStr"]).toBe("3/1/2026");
    expect(page.monthlyTrend()).toHaveLength(15);
    expect(page.monthlyTrend()[0].total).toBe(0);
    expect(page.monthlyTrend()[14]).toMatchObject({
      label: "Mar 26",
      total: 100,
    });
    expect(page.campaignPerformance()[0]).toMatchObject({
      targetGoal: 5000,
      averageDonation: 50,
      gifts: 2,
    });
    const query =
      reporting.runSql.mock.calls.find(([query]) =>
        query.includes("vwcampaignconfig"),
      )?.[0] ?? "";
    expect(query).toContain("organizationid = 'organization-one'");
    expect(query).toContain("campaignId in ('campaign-one')");
    page.openDonorSummary();
    expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(
      ["/reports/donorsummary"],
      {
        state: {
          sampleData: false,
          campaign: ["campaign-one"],
          dateRange: page.appliedFinancialRange(),
        },
      },
    );
  });

  it("keeps performance failures distinct from successful donation totals and cancels stale requests", () => {
    const { page, reporting } = setup();
    page.activeTab.set("overview");
    const pending = new Subject<SqlReportResponse>();
    reporting.runSql.mockImplementation((query) =>
      query.includes("vwcampaignconfig")
        ? pending
        : of({ data_set: [{ giveamount: 25 }] }),
    );
    page.applyFilters();
    expect(page.performanceLoading()).toBe(true);
    expect(page.donationCards()[0].value).toBe(25);
    page.applyFilters();
    expect(pending.observers).toHaveLength(1);
    pending.error(new Error("Report unavailable"));
    expect(page.performanceError()).toBe(true);
    expect(page.performanceLoading()).toBe(false);
    expect(page.campaignPerformance()).toEqual([]);
    expect(page.donationCards()[0].value).toBe(25);
  });

  it("preserves source dashboard navigation filters without broadening unknown campaign IDs", () => {
    const dates = [new Date(2026, 1, 1), new Date(2026, 1, 28)];
    const { page, reporting } = setup("grow", {
      campaign: ["unavailable-campaign"],
      dateRange: dates,
    });
    expect(page.filterForm.controls.campaigns.value).toEqual([
      "unavailable-campaign",
    ]);
    expect(page.filterForm.controls.dateRange.value).toEqual(dates);
    expect(reporting.runSql).not.toHaveBeenCalled();
    expect(page.statusMessage()).toContain("available campaign");
  });
  it("passes campaign and date context to detailed report navigation", () => {
    const { page } = setup();
    const item = page.reportMenu.find((item) => item.id === "campaignsummary")!;
    page.goToTab(item);
    expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(
      ["/reports/campaignsummary"],
      {
        state: {
          dashboardMode: 0,
          sampleData: false,
          campaign: ["campaign-one"],
          dateRange: page.filterForm.controls.dateRange.value,
        },
      },
    );
  });
  it('keeps CRM and reporting navigation in display order with stable page IDs', () => {
    const {page}=setup();
    expect(page.reportMenu.map(item=>item.label)).toEqual([
      'Reporting Overview','Campaign Performance','Donor Activity','Donor Acquisition'
    ]);
    expect(page.crmMenu.map(item=>item[0])).toEqual([
      'overview','Email','SMS','Social','history','engagement','revenue'
    ]);
    expect(page.crmMenu[3][1]).toBe('Social Performance');
    expect(page.crmMenu.flatMap(item=>item.slice(3))).toEqual(['CRM Analytics','Engagement','Fundraising Impact']);
  });
  it('resolves missing new donor campaign labels separately for acquisition and later gifts', () => {
    const { page, reporting } = setup();
    page.activeTab.set('newdonorlist');
    page.campaigns.set([{qrcode_id:'A',campaign:'First fund'}, {qrcode_id:'B',campaign:'Next fund'}]);
    page.filterForm.controls.campaigns.setValue(['A','B']);
    page.filterForm.controls.dateRange.setValue([new Date(2026,0,1),new Date(2026,11,31)]);
    const gift = {firstdate:'2026-02-01',transactiondate:'2026-02-02',firstid:'A',giveamount:1,statusstate:'success',donorkey:'x'};
    reporting.runSql.mockReturnValue(of({data_set:[
      {...gift,campaignid:'B',campaign:' '}, {...gift,campaignid:'C',campaign:'Archived'}, {...gift,campaignid:'D'}
    ]}));
    page.applyFilters();
    expect(page.rows().map(r => r['campaignName'])).toEqual(['Next fund','Archived','Unknown campaign']);
    expect(page.cohort().groups[0].name).toBe('First fund');
  });
  it("counts first-time donors once and reconciles subsequent gifts",()=>{
    const {page,reporting}=setup();
    page.activeTab.set('newdonorlist');
    const day='2026-02-01';
    page.filterForm.controls.dateRange.setValue([new Date(2026,0,1),new Date(2026,11,31)]);
    reporting.runSql.mockReturnValue(of({data_set:[1,2].map(i=>({firstdate:day,transactiondate:day,firstcampaign:'A',campaign:i===1?'A':'B',giveamount:i,statusstate:'success',donorkey:'x'}))}));
    page.applyFilters();
    expect(reporting.runSql.mock.calls.at(-1)?.[0]).toContain('NOT EXISTS');
    expect(page.cohort()).toMatchObject({count:1,amount:3,average:1.5,groups:[{name:'A',count:1}]});
    expect(page.acquisitionTrend()?.bars).toHaveLength(12);
    expect(page.acquisitionTrend()?.bars[1].total).toBe(1);
    page.filterGifts('Recurring');
    expect(page.filteredRows()).toHaveLength(0);
    expect(page.cohort().count).toBe(1);
  });
  it("ranks donor activity campaigns and drills into only the selected campaign", () => {
    const { page } = setup();
    page.activeTab.set("overview");
    page.dashboardMode.set(1);
    page.operationalReport.set("donoractivity");
    const details = Array.from({ length: 7 }, (_, index) => ({
      campaignId: "selected",
      campaignName: "Same name",
      donorName: "Donor " + index,
      email: "donor" + index + "@example.test",
      channel: "donate",
      amount: (index + 1) * 10,
    }));
    page.rows.set([
      ...Array.from({ length: 6 }, (_, index) => ({
        campaignId: "campaign-" + index,
        campaignName: index === 0 ? "Same name" : "Campaign " + index,
        donorName: "Other donor",
        channel: "donate",
        amount: index + 1,
      })),
      ...details,
      { ...details[0], amount: 100 },
    ]);
    expect(page.participationOverviewGroups().map((group) => group.key)).toEqual([
      "selected", "campaign-5", "campaign-4", "campaign-3", "campaign-2",
    ]);
    expect(page.participationChart()[0].displayLabel).toBe("Same name: $380.00");
    expect(page.participationRows()).toHaveLength(14);
    page.selectParticipationPoint({ pointIndex: 0 });
    expect(page.selectedParticipationGroup()).toBe("selected");
    expect(page.participationChart().map((donor) => donor.amount)).toEqual([
      110, 70, 60, 50, 40,
    ]);
    expect(page.participationChartTitle()).toBe("Top 5 Donors for Same name");
    expect(page.participationRows()).toHaveLength(8);
    expect(page.participationRows().every((row) => row["campaignId"] === "selected")).toBe(true);
    page.selectedParticipationGroup.set(null);
    expect(page.participationChart()[0].displayLabel).toBe("Same name: $380.00");
    expect(page.participationRows()).toHaveLength(14);
    page.selectParticipationPoint({ pointIndex: 1 });
    expect(page.selectedParticipationGroup()).toBe("campaign-5");
    page.selectPayType("recurring");
    expect(page.selectedParticipationGroup()).toBeNull();
    expect(page.participationChart()).toEqual([]);
    expect(page.participationRows()).toEqual([]);
  });
  it("groups revenue across campaigns by channel and retains all selected-channel details", () => {
    const { page } = setup();
    page.activeTab.set("overview");
    page.dashboardMode.set(1);
    page.operationalReport.set("channelactivity");
    const donations = Array.from({ length: 7 }, (_, index) => ({
      channel: "donate", campaignId: "campaign-" + index,
      donorName: "Donor " + index, email: "donor" + index + "@example.test",
      amount: (index + 1) * 10,
    }));
    page.rows.set([...donations, { ...donations[0], amount: 100 },
      { channel: "event", campaignId: "campaign-0", donorName: "Event donor", amount: 500 }]);
    expect(page.participationChart().map((group) => [group.label, group.amount])).toEqual([
      ["Donate", 380], ["Event", 500],
    ]);
    expect(page.participationRows()).toHaveLength(9);
    expect(page.participationChartTitle()).toBe("Revenue by Channel");
    page.selectParticipationPoint({ pointIndex: 0 });
    expect(page.selectedParticipationGroup()).toBe("donate");
    expect(page.participationChart().map((donor) => donor.amount)).toEqual([110, 70, 60, 50, 40]);
    expect(page.participationChartTitle()).toBe("Top 5 Donors for Donate");
    expect(page.participationRows()).toHaveLength(8);
    expect(page.participationRows().every((row) => row["channel"] === "donate")).toBe(true);
    page.selectedParticipationGroup.set(null);
    expect(page.participationRows()).toHaveLength(9);
    page.selectParticipationPoint({ pointIndex: 1 });
    expect(page.participationRows()).toHaveLength(1);
    expect(page.participationChart()[0].amount).toBe(500);
    page.selectChannel("donate");
    expect(page.selectedParticipationGroup()).toBeNull();
    expect(page.participationChart()).toHaveLength(1);
    expect(page.participationRows()).toHaveLength(8);
  });
  it("keeps equal-named campaigns separate and ranks drill-down donors by actual amount", () => {
    const { page } = setup();
    page.activeTab.set("overview");
    page.dashboardMode.set(1);
    page.rows.set([
      {
        campaignId: "one",
        campaignName: "Same name",
        donorName: "First",
        email: "first@example.test",
        amount: 10,
      },
      {
        campaignId: "one",
        campaignName: "Same name",
        donorName: "Second",
        email: "second@example.test",
        amount: 90,
      },
      {
        campaignId: "one",
        campaignName: "Same name",
        donorName: "First",
        email: "first@example.test",
        amount: 20,
      },
      {
        campaignId: "two",
        campaignName: "Same name",
        donorName: "Third",
        amount: 300,
      },
    ]);
    expect(page.participationGroups()).toHaveLength(2);
    page.selectParticipationPoint({ pointIndex: 1 });
    expect(page.participationDonors().map((donor) => donor.amount)).toEqual([
      90, 30,
    ]);
    expect(page.participationRows()).toHaveLength(3);
    page.selectedParticipationGroup.set(null);
    expect(page.participationRows()).toHaveLength(4);
    page.selectParticipationPoint({ pointIndex: 50 });
    expect(page.selectedParticipationGroup()).toBeNull();
  });
  it("loads all engagement metrics and keeps a failed metric distinct from successful zero results", () => {
    const { page, reporting } = setup();
    page.activeTab.set("overview");
    page.selectDashboardMode({ selectedIndex: 2 });
    reporting.runSql.mockReturnValue(
      of({
        data_set: [
          {
            totalfundraised: "79.6",
            avgdonation: 0,
            deliverydate: "2026-01-01",
            pct_ctr: "12.3",
          },
        ],
      }),
    );
    reporting.runSql.mockReturnValueOnce(
      throwError(() => new Error("One report failed")),
    );
    const previousCalls = reporting.runSql.mock.calls.length;
    page.selectCrmReport("inner");
    expect(reporting.runSql.mock.calls.length - previousCalls).toBe(9);
    expect(page.engagementValue("open", "readmails", false)).toBe("—");
    expect(page.engagementValue("fund", "totalfundraised", true)).toBe("$80");
    expect(page.engagementValue("average", "avgdonation", true)).toBe("$0");
    expect(page.engagementTrend("clickTrend")[0]["pct_ctr"]).toBe(12.3);
    expect(page.statusMessage()).toContain("Some engagement reports");
    expect(page.loading()).toBe(false);
  });

  it("preserves revenue attribution, deduplication, scope and email-only chart data", () => {
    const { page, reporting } = setup();
    page.activeTab.set("overview");
    page.selectDashboardMode({ selectedIndex: 2 });
    reporting.runSql.mockReturnValueOnce(
      of({
        data_set: [
          {
            transactiondate: "2026-02-03",
            donation: "42.15",
            sourcetable: "CRM",
          },
          { transactiondate: "invalid", donation: 5, sourcetable: "TRAN" },
        ],
      }),
    );
    page.selectCrmReport("comparison");
    const query = reporting.runSql.mock.calls.at(-1)?.[0];
    expect(query).toContain(
      "ROW_NUMBER() OVER (PARTITION BY organizationid, transactionid",
    );
    expect(query).toContain("statusstate = 'success'");
    expect(query).toContain("UNION ALL");
    expect(query).toContain("campaignId in ('campaign-one')");
    expect(query).toContain("organizationid = 'organization-one'");
    expect(page.normalDonationTrend()).toEqual([]);
    expect(page.emailDonationTrend()).toHaveLength(1);
    expect(page.emailDonationTrend()[0]["giveamount"]).toBe(42.15);
    expect(page.mailSummary()).toEqual([]);
  });

  it("loads CRM mail summary without a campaign requirement and maps all five categories", () => {
    const { page, reporting } = setup();
    page.activeTab.set("overview");
    page.filterForm.controls.campaigns.setValue([]);
    reporting.runSql.mockReturnValueOnce(
      of({
        data_set: [
          {
            sentmails: "10",
            deliveredmails: 8,
            bouncedmails: 2,
            readmails: 3,
            unreadmails: 5,
          },
        ],
      }),
    );
    page.selectDashboardMode({ selectedIndex: 2 });
    expect(page.communicationPage()).toBe("overview");
    page.historicalEmail("Email");
    expect(reporting.runSql.mock.calls.at(-1)?.[0]).toContain(
      "FROM vwcrmemailstatus",
    );
    expect(reporting.runSql.mock.calls.at(-1)?.[0]).toContain(
      "organizationid = 'organization-one'",
    );
    expect(reporting.runSql.mock.calls.at(-1)?.[0]).not.toContain("campaignId");
    expect(page.mailSummary().map((point) => point.mailCount)).toEqual([
      10, 8, 2, 3, 5,
    ]);
  });

  it("keeps Basic operational access separate from CRM access", () => {
    const { page, reporting } = setup("basic");
    page.activeTab.set("overview");
    page.selectDashboardMode({ selectedIndex: 2 });
    expect(page.canViewOperational()).toBe(true);
    expect(page.canViewCrm()).toBe(false);
    expect(reporting.runSql).toHaveBeenCalledTimes(1);
  });

  it("uses configured demo context only for sample reports and restores live context", () => {
    const { page, reporting } = setup();
    page.activeTab.set("overview");
    page.selectDashboardMode({ selectedIndex: 2 });
    page.historicalEmail("Email");
    page.setSampleData(true);
    expect(reporting.runSql.mock.calls.at(-1)?.[0]).toContain(
      `organizationid = '${appEnvironment.sampleReporting?.organizationId}'`,
    );
    page.setSampleData(false);
    expect(reporting.runSql.mock.calls.at(-1)?.[0]).toContain(
      "organizationid = 'organization-one'",
    );
  });

  it("loads separate operational transaction fields with tenant, campaign, date and pledge classification", () => {
    const { page, reporting } = setup();
    page.activeTab.set("overview");
    page.selectDashboardMode({ selectedIndex: 1 });
    const query = reporting.runSql.mock.calls.at(-1)?.[0];
    expect(query).toContain("AS donorkey");
    expect(query).not.toContain("channel,campaigntype");
    page.selectOperationalReport("channelactivity");
    const channel = reporting.runSql.mock.calls.at(-1)?.[0];
    expect(channel).toContain("channel,campaigntype");
    expect(channel).not.toEqual(query);
    expect(channel).toContain("statusstate='success'");
    expect(query).toContain("FROM transactionreport t");
    expect(query).toContain("organizationid = 'organization-one'");
    expect(query).toContain("campaignId in ('campaign-one')");
    expect(channel).toContain("CASE WHEN scheduletype = 'pledge'");
    expect(query).toContain("transactiondate >=");
  });

  it("filters channels locally and resets filters between operational sections", () => {
    const { page, reporting } = setup();
    page.activeTab.set("overview");
    reporting.runSql.mockReturnValue(
      of({
        data_set: [
          {
            statusstate: "success", givername: "Event donor",
            channel: "Event",
            giveamount: 10,
            donation_type: "onetime",
          },
          {
            statusstate: "success", givername: "Store donor",
            channel: "Store",
            giveamount: 20,
            donation_type: "pledge",
          },
        ],
      }),
    );
    page.selectDashboardMode({ selectedIndex: 1 });
    page.selectOperationalReport("channelactivity");
    page.selectChannel("EVENT");
    expect(page.filteredRows().map((row) => row["donorName"])).toEqual([
      "Event donor",
    ]);
    page.selectChannel("all");
    expect(page.filteredRows()).toHaveLength(2);
    page.selectOperationalReport("donoractivity");
    page.selectPayType("pledge");
    expect(page.filteredRows().map((row) => row["donorName"])).toEqual([
      "Store donor",
    ]);
    page.selectOperationalReport("channelactivity");
    expect(page.filteredRows()).toHaveLength(2);
    expect(reporting.runSql).toHaveBeenCalledTimes(5);
  });

  it("does not request operational live data for a free plan and sends sample mode explicitly", () => {
    const { page, reporting } = setup("free");
    page.activeTab.set("overview");
    page.selectDashboardMode({ selectedIndex: 1 });
    expect(page.canViewOperational()).toBe(false);
    expect(reporting.runSql).toHaveBeenCalledTimes(1);
    page.setSampleData(true);
    expect(page.canViewOperational()).toBe(true);
    expect(reporting.runSql.mock.calls.at(-1)?.[1]).toBe(true);
  });

  it("rejects missing campaigns and invalid dates without broadening the query", () => {
    const { page, reporting } = setup();
    page.filterForm.controls.campaigns.setValue([]);
    page.applyFilters();
    expect(page.statusMessage()).toContain("available campaign");
    expect(page.rows()).toEqual([]);
    page.filterForm.controls.campaigns.setValue(["campaign-one"]);
    page.filterForm.controls.dateRange.setValue([
      new Date("invalid"),
      new Date(),
    ]);
    page.applyFilters();
    expect(page.statusMessage()).toContain("valid start and end date");
    expect(reporting.runSql).toHaveBeenCalledTimes(1);
  });

  it("cancels obsolete requests and prevents late results replacing the current report", () => {
    const { page, reporting } = setup();
    const previous = new Subject<SqlReportResponse>();
    const current = new Subject<SqlReportResponse>();
    reporting.runSql.mockReturnValueOnce(previous).mockReturnValueOnce(current);
    page.applyFilters();
    page.applyFilters();
    expect(previous.observed).toBe(false);
    previous.next({ data_set: [{ givername: "Obsolete" }] });
    expect(page.rows()).toEqual([]);
    current.next({ data_set: [{ givername: "Current" }] });
    current.complete();
    expect(page.rows()[0]["donorName"]).toBe("Current");
    expect(page.loading()).toBe(false);
  });

  it("clears previous totals on failure and cancels polling on destruction", () => {
    const { page, reporting } = setup();
    reporting.runSql.mockReturnValueOnce(
      throwError(() => new Error("Unavailable")),
    );
    page.applyFilters();
    expect(page.rows()).toEqual([]);
    expect(page.statusMessage()).toBe("Unable to load report data.");
    const pending = new Subject<SqlReportResponse>();
    reporting.runSql.mockReturnValueOnce(pending);
    page.applyFilters();
    page.ngOnDestroy();
    expect(pending.observed).toBe(false);
    expect(page.loading()).toBe(false);
  });

  it("normalizes source payment types and falls back for blank donation types", () => {
    const { page } = setup();
    expect(page.rows().map((row) => row["payType"])).toEqual([
      "Onetime",
      "Recurring",
      "Pledge",
    ]);
  });

  it("keeps donor KPIs stable when filtering across campaigns and includes an organization-wide history query",()=>{
    const {page,reporting}=setup();
    reporting.runSql.mockReturnValueOnce(of({data_set:[
      {statusstate:"success",giveamount:100,donorkey:"one",campaignid:"A",donation_type:"Onetime"},
      {statusstate:"success",giveamount:50,donorkey:"one",campaignid:"B",donation_type:"Recurring"},
      {statusstate:"success",giveamount:50,donorkey:"one",campaignid:"B",donation_type:"Recurring"}
    ]})).mockReturnValueOnce(of({data_set:[{acquired:1,resolved:1}]}));
    page.campaigns.set([{qrcode_id:"A"},{qrcode_id:"B"}]);
    page.filterForm.controls.campaigns.setValue(["A","B"]);
    page.applyFilters();
    page.selectPayType("recurring");
    expect(page.filteredRows()).toHaveLength(2);
    expect(page.donorStats()).toMatchObject({donors:1,recurring:1,gifts:3,amount:200});
    expect(page.newDonors()).toBe(1);
    expect(reporting.runSql.mock.calls.at(-1)?.[0]).toContain("prior AS");
  });

  it("filters locally and restores all rows without another API request", () => {
    const { page, reporting } = setup();
    for (const paymentType of ["onetime", "recurring", "pledge"]) {
      page.selectPayType(paymentType);
      expect(page.filteredRows()).toHaveLength(1);
      expect(String(page.filteredRows()[0]["payType"]).toLowerCase()).toBe(
        paymentType,
      );
    }
    page.selectPayType("all");
    expect(page.filteredRows()).toHaveLength(3);
    expect(reporting.runSql).toHaveBeenCalledTimes(1);
  });

  it("preserves dynamic column metadata in direct grid model bindings", () => {
    const { page } = setup();
    expect(page.reportGridColumns()).toEqual(
      page.visibleColumns().map((column) => ({
        field: column.field,
        headerText: column.header,
        textAlign: column.align,
        headerTextAlign: column.align,
        sortComparer:
          column.field === "transactionDateStr"
            ? expect.any(Function)
            : undefined,
        width: column.width,
        format: column.format,
        visible: column.visible !== false,
        clipMode: "EllipsisWithTooltip",
      })),
    );
  });

  it("updates operational columns when switching reports and entering donor drill-down", () => {
    const { page } = setup();
    const visibleFields = () =>
      page
        .operationalGridColumns()
        .filter((column) => column.visible !== false)
        .map((column) => column.field);
    expect(visibleFields()).toEqual([
      "donorName",
      "email",
      "payType",
      "amount",
    ]);
    page.operationalReport.set("channelactivity");
    expect(visibleFields()).toEqual([
      "campaignName",
      "campaignType",
      "donorName",
      "email",
      "amount",
    ]);
    page.selectedParticipationGroup.set("event");
    expect(visibleFields()).toEqual([
      "campaignName",
      "campaignType",
      "donorName",
      "email",
      "amount",
    ]);
    page.operationalReport.set("donoractivity");
    expect(visibleFields()).toEqual(["donorName", "email", "amount"]);
    page.selectedParticipationGroup.set(null);
    expect(visibleFields()).toEqual([
      "donorName",
      "email",
      "payType",
      "amount",
    ]);
    expect(
      page.operationalGridColumns().find((column) => column.field === "amount"),
    ).toMatchObject({ format: "C2", textAlign: "Right" });
  });

  it("clears the earlier loading notice after a successful export retry", async () => {
    const { page } = setup();
    await page.exportExcel();
    expect(page.statusMessage()).toContain("still loading");
    Object.defineProperty(page, "grid", {
      value: { excelExport: vi.fn().mockResolvedValue(undefined) },
    });
    await page.exportExcel();
    expect(page.statusMessage()).toBe("");
  });

  it("preserves report totals and removes aggregates for the new-donor list", () => {
    const { page } = setup();
    expect(
      page.reportGridAggregates()[0].columns.map((column) => column.field),
    ).toEqual(["payType", "amount", "applicationfeeamt", "totalAmount"]);
    page.activeTab.set("campaignsummary");
    expect(page.reportGridAggregates()[0].columns[0].field).toBe(
      "campaignName",
    );
    page.activeTab.set("newdonorlist");
    expect(page.reportGridAggregates()).toEqual([]);
  });

  it("retains fee and net columns for export without displaying them in the grid", () => {
    const { page } = setup();
    expect(
      page
        .visibleColumns()
        .filter((column) => column.visible === false)
        .map((column) => column.field),
    ).toEqual(["applicationfeeamt", "totalAmount"]);
    expect(page.rows()[0]["totalAmount"]).toBe(9);
    const excelExport = vi.fn();
    Object.defineProperty(page, "grid", { value: { excelExport } });
    page.exportExcel();
    expect(excelExport).toHaveBeenCalledWith({
      fileName: "Donor Summary.xlsx",
      includeHiddenColumn: true,
      exportType: "AllPages",
      dataSource: expect.arrayContaining([expect.objectContaining({amount:10,applicationfeeamt:1,totalAmount:9})]),
    });
  });
});


it('renders the same donor date for unzoned UTC and explicit UTC timestamps', () => {
  const { page, reporting } = setup();
  reporting.runSql.mockReturnValue(of({ data_set: [
    { transactiondate: '2026-01-01T01:30:00', giveamount: 5 },
    { transactiondate: '2026-01-01T01:30:00Z', giveamount: 5 },
    { transactiondate: '2026-01-01', giveamount: 5 },
  ] }));
  page.applyFilters();
  const rows = page.rows();
  expect(rows[0]['transactionDateStr']).toBe(rows[1]['transactionDateStr']);
  expect(rows[0]['transactionDateStr']).toBe('1/1/2026');
  expect(rows[2]['transactionDateStr']).toBe('1/1/2026');
  expect(rows.reduce((sum, row) => sum + Number(row['amount']), 0)).toBe(15);
});

it('uses organization dates and DST-aware UTC filter boundaries', () => {
  const {page, reporting} = setup();
  page.timeZone.set('America/Los_Angeles');
  page.filterForm.controls.dateRange.setValue([new Date(2026, 2, 8), new Date(2026, 2, 8)]);
  reporting.runSql.mockReturnValue(of({data_set:[{transactiondate:'2026-03-09T01:30:00',giveamount:5}]}));
  page.applyFilters();
  expect(reporting.runSql.mock.calls.at(-1)?.[0]).toContain("transactiondate >= '2026-03-08T08:00:00.000Z' AND transactiondate < '2026-03-09T07:00:00.000Z'");
  expect(page.rows()[0]['transactionDateStr']).toBe('3/8/2026');
});

describe('Reporting data-source navigation', () => {
  it('restores sample mode before loading a report', () => {
    const { page, reporting } = setup('free', { sampleData: true });
    expect(page.sampleData()).toBe(true);
    expect(reporting.runSql.mock.calls.every((call) => call[1] === true)).toBe(true);
    expect(reporting.runSql.mock.calls.at(-1)?.[0]).toContain(appEnvironment.sampleReporting!.organizationId);
  });

  it('preserves the selected mode when moving between reporting pages', () => {
    const { page } = setup();
    page.setSampleData(true);
    page.goToTab(page.reportMenu[0]);
    expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(
      page.reportMenu[0].route,
      expect.objectContaining({ state: expect.objectContaining({ sampleData: true }) }),
    );
    page.setSampleData(false);
    page.goToTab(page.reportMenu[0]);
    expect(TestBed.inject(Router).navigate).toHaveBeenLastCalledWith(
      page.reportMenu[0].route,
      expect.objectContaining({ state: expect.objectContaining({ sampleData: false }) }),
    );
  });

  it('uses the sample endpoint for both new-donor rows and the monthly trend', () => {
    const { page, reporting } = setup();
    page.activeTab.set('newdonorlist');
    reporting.runSql.mockClear();
    page.setSampleData(true);
    expect(reporting.runSql).toHaveBeenCalledTimes(1);
    for (const [query, sample] of reporting.runSql.mock.calls) {
      expect(sample).toBe(true);
      expect(query).toContain(appEnvironment.sampleReporting!.organizationId);
      expect(query).not.toContain('organization-one');
    }
  });

  it('loads sample dates independently while retaining live filter validation', () => {
    const { page, reporting } = setup();
    page.filterForm.controls.dateRange.setValue([]);
    reporting.runSql.mockClear();
    page.setSampleData(true);
    expect(reporting.runSql).toHaveBeenCalled();
    expect(page.statusMessage()).toBe('');
    reporting.runSql.mockClear();
    page.setSampleData(false);
    expect(reporting.runSql).not.toHaveBeenCalled();
    expect(page.statusMessage()).toContain('valid start and end date');
  });
});

 it('clears hidden payment and channel filters when changing data modes', () => {
  const { page } = setup();
  page.selectedPayType.set('cash');
  page.selectedChannel.set('campaign');
  page.setSampleData(true);
  expect(page.selectedPayType()).toBe('all');
  expect(page.selectedChannel()).toBe('all');
});


describe('Persistent reporting category tabs', () => {
  it.each([1, 2])('opens dashboard category %s from a financial report with its filters', (mode) => {
    const { page } = setup();
    const router = TestBed.inject(Router);
    page.filterForm.patchValue({ campaigns: ['campaign-one'] });
    page.selectDashboardMode({ selectedIndex: mode });
    expect(router.navigate).toHaveBeenCalledWith(['/reports'], {
      state: {
        dashboardMode: mode,
        sampleData: false,
        campaign: ['campaign-one'],
        dateRange: page.filterForm.controls.dateRange.value,
      },
    });
  });

  it('does not leave a financial report when the tab control initializes', () => {
    const { page } = setup();
    page.selectDashboardMode({ selectedIndex: 0 });
    expect(TestBed.inject(Router).navigate).not.toHaveBeenCalled();
    expect(page.activeTab()).toBe('donorsummary');
  });

  it.each([1, 2])('restores dashboard category %s on the destination route', (mode) => {
    const { page } = setup('grow', { dashboardMode: mode });
    TestBed.inject(ActivatedRoute).snapshot.data = { reportTab: 'overview' };
    page.ngOnInit();
    expect(page.dashboardMode()).toBe(mode);
    expect(page.activeTab()).toBe('overview');
  });
});

describe('Embedded Operations organization reporting', () => {
  it('uses the selected organization for profile, campaigns, and live SQL', () => {
    const {page, reporting} = setup('grow', undefined, 'selected-organization');
    expect(reporting.getOrganizationProfile).toHaveBeenCalledWith('selected-organization');
    expect(reporting.getCampaigns).toHaveBeenCalledWith('selected-organization');
    expect(reporting.runSql.mock.calls.at(-1)?.[0]).toContain('selected-organization');
    expect(reporting.runSql.mock.calls.at(-1)?.[0]).not.toContain('organization-one');
    page.ngOnDestroy();
  });
  it('keeps report navigation inside Operations and retains the selected scope', () => {
    const {page, reporting} = setup('grow', undefined, 'selected-organization');
    page.goToTab(page.reportMenu.find(item => item.id === 'campaignsummary')!);
    expect(page.activeTab()).toBe('campaignsummary');
    expect(TestBed.inject(Router).navigate).not.toHaveBeenCalled();
    expect(reporting.runSql.mock.calls.at(-1)?.[0]).toContain('selected-organization');
    page.openDonorSummary();
    expect(page.activeTab()).toBe('donorsummary');
    expect(TestBed.inject(Router).navigate).not.toHaveBeenCalled();
    page.ngOnDestroy();
  });
  it('does not fall back to the operator account when no organization is selected', () => {
    const {page,reporting}=setup('grow',undefined,'');
    expect(reporting.getOrganizationProfile).not.toHaveBeenCalled();
    expect(reporting.getCampaigns).not.toHaveBeenCalled();
    expect(reporting.runSql).not.toHaveBeenCalled();
    page.ngOnDestroy();
  });
});
