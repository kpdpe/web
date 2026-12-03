import { organizationDay } from '../../shared/ui/organization-date';
import { storeDateToUtc } from '../store/store-date';
import { organizationTimeZone } from '../event/event-time-zone';
import { CampaignAdditionalInformationComponent } from './campaign-additional-information.component';
import { apiDate as parseReportDate } from '../../shared/forms/api-date';
import { searchGrid } from '../../shared/search/grid-search';
import { calendarDate, numberValue, stringValue } from '../../shared/forms/value-conversion';
import { GuideDialogComponent } from '../../shared/ui/guide-dialog.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { appEnvironment } from '../../core/config/app-environment';
import { OperationalReport, OperationalReportsComponent } from './operational-reports.component';
import { OperationalReportCriteria } from './reporting-operational-queries';
import {
  CrmReportCriteria,
  emailOpenSummaryQuery,
  emailFundRaisedQuery,
  averageEmailDonationQuery,
  emailClickSummaryQuery,
  emailConversionSummaryQuery,
  emailOpenTrendQuery,
  emailClickTrendQuery,
  emailConversionTrendQuery,
  emailActionFundQuery,
} from './reporting-crm-queries';
import { SearchComponent } from '../../shared/search/search.component';
import { ColumnSeriesService } from '@syncfusion/ej2-angular-charts';
import {
  AccumulationChartModule,
  AccumulationDataLabelService,
  AccumulationTooltipService,
  AccumulationLegendService,
  PieSeriesService,
  ChartModule,
  DateTimeService,
  SplineAreaSeriesService,
  SplineSeriesService,
  CategoryService,
  TooltipService,
  LegendService,
} from '@syncfusion/ej2-angular-charts';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { CurrencyPipe, NgClass } from '@angular/common';
import { Component, OnDestroy, OnInit, ViewChild, computed, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, RadioButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DateRangePickerModule } from '@syncfusion/ej2-angular-calendars';
import {
  CheckBoxSelectionService,
  DropDownListModule,
  MultiSelectModule,
} from '@syncfusion/ej2-angular-dropdowns';
import {
  ExcelExportProperties,
  ExcelExportService,
  AggregateService,
  GridComponent,
  GridModule,
  PageService,
  SearchService,
  SortService,
} from '@syncfusion/ej2-angular-grids';
import { SelectEventArgs, TabModule } from '@syncfusion/ej2-angular-navigations';
import { Subscription, catchError, finalize, forkJoin, map, of } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ReportCampaign, ReportingService, arrayFromApi } from './reporting.service';

type ReportTab = 'overview' | 'campaignsummary' | 'donorsummary' | 'newdonorlist';

interface ReportMenuItem {
  readonly id: ReportTab;
  readonly label: string;
  readonly icon: string;
  readonly route: readonly unknown[];
}

interface ReportRow {
  readonly [key: string]: unknown;
}

@Component({
  selector: 'app-reporting-page',
  imports: [
    CampaignAdditionalInformationComponent,
    AccountWorkspaceHeaderComponent,
    GuideDialogComponent,
    OperationalReportsComponent,
    AccumulationChartModule,
    ChartModule,
    SearchComponent,
    TextBoxModule,
    ButtonModule,
    CurrencyPipe,
    DateRangePickerModule,
    DropDownListModule,
    GridModule,
    MultiSelectModule,
    NgClass,
    RadioButtonModule,
    ReactiveFormsModule,
    RouterLink,
    TabModule,
  ],
  providers: [
    PageService,
    SearchService,
    SortService,
    ExcelExportService,
    AggregateService,
    CheckBoxSelectionService,
    AccumulationDataLabelService,
    AccumulationTooltipService,
    AccumulationLegendService,
    PieSeriesService,
    DateTimeService,
    SplineAreaSeriesService,
    TooltipService,
    LegendService,
    ColumnSeriesService,
    SplineSeriesService,
    CategoryService,
  ],
  templateUrl: './reporting.page.html',
  styleUrl: './reporting.page.css',
})
export class ReportingPage implements OnInit, OnDestroy {
  readonly embedded = input(false);
  readonly reportOrganizationId = input('');
  readonly operationsContext = input(false);
  @ViewChild('grid') readonly grid?: GridComponent;
  @ViewChild('dashboardGrid') private readonly dashboardGrid?: GridComponent;
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly navigationState = this.router.getCurrentNavigation?.()?.extras.state;
  private readonly reportingService = inject(ReportingService);
  private readonly sessions = inject(AuthSessionService);
  readonly timeZone = signal('UTC');
  readonly timeZoneMissing = signal(false);
  private profileRequest?: Subscription;
  private reportRequest?: Subscription;
  private campaignRequest?: Subscription;
  private newDonorRequest?: Subscription;
  private performanceRequest?: Subscription;
  readonly performanceRows = signal<readonly ReportRow[]>([]);
  readonly performanceLoading = signal(false);
  readonly performanceError = signal(false);
  readonly guideVisible = signal(false);
  readonly guideTopics = [
    {
      title: 'Dashboard View Options',
      steps: [
        'Analyze donation trends and campaign performance. Switch between Live Data and Sample Data to preview dashboards without changing actual records.',
        'Select campaigns and a date range, then choose Apply. Donation Summary shows one-time, recurring and pledge contributions. Monthly totals, average donations and campaign performance show how donations compare with campaign goals.',
        'Review donor activity, channel activity, segmentation, platform fees and promo codes. Use the campaign, date, payment-type or channel filters provided for each report. Select a participation group to see its donors, and use Back to return.',
        'Email Overview shows sent, delivered, bounced, read and unread mail. Engagement Activity shows open, click-through and conversion rates. Revenue Impact compares email-generated donations with other donations.',
        "Campaign Summary and Donor Summary preserve your selected campaigns and date range. Search, sort and export the results to Excel. New Donor List shows this month's first-time donors and a separate twelve-month trend.",
      ],
      embed: 'https://www.youtube.com/embed/mvWkac_iYDA?si=fyEzCP6Iq6z-jlBt',
    },
  ];
  readonly guideVideoVisible = signal(false);

  closeGuide(): void {
    this.guideVideoVisible.set(false);
    this.guideVisible.set(false);
  }
  readonly appliedFinancialRange = signal<Date[]>([]);

  readonly activeTab = signal<ReportTab>('overview');
  readonly dashboardMode = signal(0);
  readonly operationalReport = signal<OperationalReport>('donoractivity');
  readonly operationalCriteria = signal<OperationalReportCriteria | null>(null);
  readonly reportChannels = ['store', 'event', 'raffle', 'class', 'auction'].map((value) => ({
    text: capitalize(value),
    value,
  }));
  readonly selectedChannel = signal('all');
  readonly selectedParticipationGroup = signal<string | null>(null);
  readonly operationalMenu = [
    {
      id: 'donoractivity' as const,
      label: 'Donor Activity',
      icon: '/assets/images/new-ui-image/icons-crm-op/donor-activity.png',
    },
    {
      id: 'channelactivity' as const,
      label: 'Channel Activity',
      icon: '/assets/images/new-ui-image/icons-crm-op/channel-activity.png',
    },
    {
      id: 'segmentation' as const,
      label: 'Segmentation',
      icon: '/assets/images/new-ui-image/icons-crm-op/segmentation.png',
    },
    {
      id: 'platformfees' as const,
      label: 'Platform Fees',
      icon: '/assets/images/new-ui-image/icons-crm-op/payment.png',
    },
    {
      id: 'promocodes' as const,
      label: 'Promo Codes',
      icon: '/assets/images/new-ui-image/coupon.png',
    },
  ];
  readonly canViewOperational = computed(() => {
    const subscription = stringValue(
      this.sessions.session()?.subscriptionInfo?.['subscription'],
    ).toLowerCase();
    return (
      this.sampleData() || this.operationsContext() ||
      ['basic', 'essential', 'grow', 'premium', 'impact'].includes(subscription)
    );
  });
  readonly sampleData = signal(false);
  readonly crmReport = signal<'summary' | 'inner' | 'comparison'>('summary');
  readonly crmMenu = [
    {
      id: 'summary' as const,
      label: 'Email Overview',
      icon: '/assets/images/new-ui-image/icons-crm-op/email-review.png',
    },
    {
      id: 'inner' as const,
      label: 'Engagement Activity',
      icon: '/assets/images/new-ui-image/icons-crm-op/engagement.png',
    },
    {
      id: 'comparison' as const,
      label: 'Revenue Impact',
      icon: '/assets/images/new-ui-image/icons-crm-op/revenue-impact.png',
    },
  ];
  readonly normalDonationTrend = computed(() =>
    this.rows().filter((row) => row['sourcetable'] === 'TRAN'),
  );
  readonly emailDonationTrend = computed(() =>
    this.rows().filter((row) => row['sourcetable'] === 'CRM'),
  );
  readonly revenueDateAxis = {
    valueType: 'DateTime',
    intervalType: 'Months',
    interval: 1,
    rangePadding: 'Additional',
    labelFormat: 'MMM yy',
  };
  readonly revenueAmountAxis = {
    majorTickLines: { width: 0 },
    lineStyle: { width: 0 },
  };
  readonly revenueTooltip = { enable: true, format: '${point.x}: $${point.y}' };
  readonly engagementResults = signal<
    Record<string, { rows: readonly Record<string, unknown>[]; failed: boolean }>
  >({});
  readonly trendMonths = signal(6);
  readonly trendOptions = [3, 6, 9, 12].map((months) => ({
    text: `Last ${months} Months`,
    value: months,
  }));
  readonly trendFields = { text: 'text', value: 'value' };
  readonly percentageTooltip = {
    enable: true,
    format: '${point.x}: ${point.y}%',
  };
  readonly engagementGroups = [
    {
      title: 'Open Rate',
      tone: 'greenOne',
      icon: 'bi bi-envelope-fill',
      cards: [
        { report: 'open', field: 'readmails', label: 'Count', currency: false },
        {
          report: 'open',
          field: 'readmailsrate',
          label: 'Rate (%)',
          currency: false,
        },
      ],
    },
    {
      title: 'Click Through Rate',
      tone: 'pinkOne',
      icon: 'bi bi-hand-index-thumb-fill',
      cards: [
        {
          report: 'click',
          field: 'totalclickedmails',
          label: 'Count',
          currency: false,
        },
        {
          report: 'click',
          field: 'pct_ctr',
          label: 'Rate (%)',
          currency: false,
        },
      ],
    },
    {
      title: 'Conversion Rate',
      tone: 'blueOne',
      icon: 'bi bi-currency-dollar',
      cards: [
        {
          report: 'fund',
          field: 'totalfundraised',
          label: 'Amount',
          currency: true,
        },
        {
          report: 'average',
          field: 'avgdonation',
          label: 'Avg Amount',
          currency: true,
        },
        {
          report: 'conversion',
          field: 'totalconvertedmails',
          label: 'Count',
          currency: false,
        },
        {
          report: 'conversion',
          field: 'conversionrate',
          label: 'Rate (%)',
          currency: false,
        },
      ],
    },
  ];
  readonly engagementCharts = [
    { report: 'openTrend', title: 'Open Rate (%)', field: 'readmailsrate' },
    { report: 'clickTrend', title: 'Click Through Rate (%)', field: 'pct_ctr' },
    {
      report: 'conversionTrend',
      title: 'Conversion Rate (%)',
      field: 'conversionrate',
    },
  ];
  readonly canViewCrm = computed(() => {
    const subscription = stringValue(
      this.sessions.session()?.subscriptionInfo?.['subscription'],
    ).toLowerCase();
    return this.sampleData() || this.operationsContext() || ['essential', 'grow', 'premium', 'impact'].includes(subscription);
  });
  readonly mailSummary = computed(() => {
    if (this.dashboardMode() !== 2 || this.crmReport() !== 'summary' || !this.rows().length)
      return [];
    const summary = this.rows()[0];
    return [
      { field: 'sentmails', label: 'Total Sent Mails' },
      { field: 'deliveredmails', label: 'Total Mails Delivered' },
      { field: 'bouncedmails', label: 'Total Bounced' },
      { field: 'readmails', label: 'Total Mails Read' },
      { field: 'unreadmails', label: 'Total Mails Unread' },
    ].map(({ field, label }) => ({
      mailType: label,
      mailCount: numberValue(summary[field]),
    }));
  });
  readonly mailChartLabels = {
    visible: true,
    position: 'Outside',
    name: 'mailType',
    font: { size: '14px', color: 'black' },
  };
  readonly mailChartTooltip = {
    enable: true,
    format: '${point.x}: ${point.y}',
  };
  readonly campaigns = signal<readonly ReportCampaign[]>([]);
  readonly rows = signal<readonly ReportRow[]>([]);
  readonly selectedPayType = signal('all');
  readonly filteredRows = computed(() => {
    if (
      this.activeTab() === 'overview' &&
      this.dashboardMode() === 1 &&
      this.operationalReport() === 'channelactivity'
    ) {
      const channel = this.selectedChannel();
      return channel === 'all'
        ? this.rows()
        : this.rows().filter((row) => stringValue(row['channel']).toLowerCase() === channel);
    }
    const paymentType = this.selectedPayType();
    const paymentFilterEnabled =
      this.activeTab() === 'donorsummary' ||
      (this.activeTab() === 'overview' && this.dashboardMode() === 1);
    if (!paymentFilterEnabled || paymentType === 'all') return this.rows();
    return this.rows().filter((row) => stringValue(row['payType']).toLowerCase() === paymentType);
  });
  readonly loading = signal(false);
  readonly participationGroups = computed(() => {
    const groups = new Map<
      string,
      { key: string; label: string; amount: number; rows: ReportRow[] }
    >();
    for (const row of this.filteredRows()) {
      const channelReport = this.operationalReport() === 'channelactivity';
      const key = channelReport
        ? stringValue(row['channel']).trim().toLowerCase()
        : stringValue(row['campaignId']);
      const label = channelReport
        ? capitalize(key) || 'Unassigned'
        : stringValue(row['campaignName']) || 'Unassigned';
      const group = groups.get(key) ?? { key, label, amount: 0, rows: [] };
      group.amount += numberValue(row['amount']);
      group.rows.push(row);
      groups.set(key, group);
    }
    return [...groups.values()];
  });
  readonly participationDonors = computed(() => {
    const group = this.participationGroups().find(
      (item) => item.key === this.selectedParticipationGroup(),
    );
    const donors = new Map<
      string,
      { label: string; donorName: string; email: string; amount: number }
    >();
    for (const row of group?.rows ?? []) {
      const email = stringValue(row['email']);
      const donorName = stringValue(row['donorName']);
      const identity = email || donorName || 'Anonymous';
      const donor = donors.get(identity) ?? {
        label: identity,
        donorName,
        email,
        amount: 0,
      };
      donor.amount += numberValue(row['amount']);
      donors.set(identity, donor);
    }
    // Web intended a descending top-five ranking but sorted a missing sumAmount field.
    return [...donors.values()].sort((left, right) => right.amount - left.amount);
  });
  readonly participationOverviewGroups = computed(() =>
    this.operationalReport() === 'donoractivity'
      ? [...this.participationGroups()]
          .sort((left, right) => right.amount - left.amount)
          .slice(0, 5)
      : this.participationGroups(),
  );
  readonly participationChartTitle = computed(() => {
    const selected = this.participationGroups().find(
      (group) => group.key === this.selectedParticipationGroup(),
    );
    return selected
      ? 'Top 5 Donors for ' + selected.label
      : this.operationalReport() === 'channelactivity'
        ? 'Revenue by Channel'
        : 'Campaigns';
  });
  readonly participationChart = computed(() =>
    (this.selectedParticipationGroup() === null
      ? this.participationOverviewGroups()
      : this.participationDonors().slice(0, 5)).map((point) => ({
        ...point,
        displayLabel: point.label + ': ' + new Intl.NumberFormat('en-US', {
          style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2,
        }).format(point.amount),
      })),
  );
  readonly participationRows = computed(() => {
    if (this.selectedParticipationGroup() === null) return this.filteredRows();
    return this.participationGroups().find(
      (item) => item.key === this.selectedParticipationGroup(),
    )?.rows ?? [];
  });

  selectParticipationPoint(event: { pointIndex?: number }): void {
    if (this.selectedParticipationGroup() !== null || event.pointIndex === undefined) return;
    const group = this.participationOverviewGroups()[event.pointIndex];
    if (group) this.selectedParticipationGroup.set(group.key);
  }
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
  readonly campaignFields = { text: 'campaign', value: 'qrcode_id' };
  readonly filterForm = this.fb.nonNullable.group({
    campaign: [''],
    campaigns: [[] as string[]],
    channels: [['store', 'event', 'raffle', 'class', 'auction']],
    payType: [''],
    dateRange: [[startOfYear(), new Date()] as Date[]],
  });
  readonly reportMenu: readonly ReportMenuItem[] = [
    {
      id: 'overview',
      label: 'Dashboard',
      icon: PLATFORM_ICONS.dashboard,
      route: ['/reports'],
    },
    {
      id: 'campaignsummary',
      label: 'Campaign Summary',
      icon: PLATFORM_ICONS.campaignSummary,
      route: ['/reports/campaignsummary'],
    },
    {
      id: 'donorsummary',
      label: 'Donor Summary',
      icon: PLATFORM_ICONS.donorSummary,
      route: ['/reports/donorsummary'],
    },
    {
      id: 'newdonorlist',
      label: 'New Donor List',
      icon: PLATFORM_ICONS.newDonorList,
      route: ['/reports/newdonorlist'],
    },
  ];
  readonly visibleColumns = computed(() => this.columnsFor(this.activeTab()));
  readonly operationalGridColumns = computed(() =>
    [
      {
        field: 'campaignName',
        headerText: 'Campaign',
        width: 200,
        visible: this.operationalReport() === 'channelactivity',
      },
      {
        field: 'campaignType',
        headerText: 'Channel',
        width: 130,
        visible: this.operationalReport() === 'channelactivity',
      },
      {
        field: 'donorName',
        headerText: 'Donor Name',
        width: 200,
        clipMode: 'EllipsisWithTooltip' as const,
      },
      {
        field: 'email',
        headerText: 'Email',
        width: 220,
        clipMode: 'EllipsisWithTooltip' as const,
      },
      {
        field: 'payType',
        headerText: 'Pay Type',
        width: 130,
        visible:
          this.operationalReport() === 'donoractivity' &&
          this.selectedParticipationGroup() === null,
      },
      {
        field: 'amount',
        headerText: 'Give Amount',
        width: 150,
        textAlign: 'Right' as const,
        format: 'C2',
      },
    ].map((column) => ({
      ...column,
      textAlign: column.field === 'amount' ? ('Right' as const) : ('Left' as const),
      headerTextAlign: column.field === 'amount' ? ('Right' as const) : ('Left' as const),
    })),
  );
  // Bind dynamic columns as models so child directives cannot initialize grid
  // modules before Syncfusion has created its internal services.
  readonly reportDefaultSort = computed(() => ({
    columns:
      this.activeTab() === 'overview'
        ? []
        : [{ field: 'transactionDateStr', direction: 'Descending' as const }],
  }));
  readonly reportGridColumns = computed(() =>
    this.visibleColumns().map((column) => ({
      field: column.field,
      headerText: column.header,
      textAlign: column.align,
      headerTextAlign: column.align,
      sortComparer:
        column.field === 'transactionDateStr'
          ? compareGridDates(() => this.grid, column.field)
          : undefined,
      width: column.width,
      format: column.format,
      visible: column.visible !== false,
      clipMode: 'EllipsisWithTooltip' as const,
    })),
  );
  readonly reportGridAggregates = computed(() => {
    if (!['donorsummary', 'campaignsummary'].includes(this.activeTab())) return [];
    return [
      {
        columns: [
          {
            type: 'Count' as const,
            field: this.activeTab() === 'donorsummary' ? 'payType' : 'campaignName',
            footerTemplate: 'Total',
          },
          ...['amount', 'applicationfeeamt', 'totalAmount'].map((field) => ({
            type: 'Sum' as const,
            field,
            format: 'C2',
            footerTemplate: '${Sum}',
          })),
        ],
      },
    ];
  });
  readonly donationCards = computed(() => donationCards(this.rows()));
  readonly monthlyTrend = computed(() => trendRows(this.rows(), this.appliedFinancialRange()));
  readonly newDonorTrend = signal<readonly { label: string; total: number }[]>([]);
  readonly newDonorTrendLoading = signal(false);
  readonly newDonorTrendError = signal(false);
  readonly newDonorAxis = {
    valueType: 'Category',
    labelIntersectAction: 'Trim',
    majorGridLines: { width: 0 },
    majorTickLines: { width: 0 },
  };
  readonly campaignPerformance = computed(() => {
    const transactionSummaries = campaignRows(this.rows());
    return this.performanceRows().map((campaign) => {
      const transactions = transactionSummaries.find(
        (row) => row['campaignId'] === campaign['campaignId'],
      );
      return { ...transactions, ...campaign };
    });
  });
  readonly averageDonation = computed(() =>
    this.rows().length ? sum(this.rows(), 'amount') / this.rows().length : 0,
  );

  ngOnInit(): void {
    this.activeTab.set(this.embedded() ? 'overview' : this.tabFromRoute());
    if (!this.organizationId()) { this.setStatus('Select an organization to view reports.', 'info'); return; }
    const dashboardMode = this.navigationState?.['dashboardMode'];
    if (this.activeTab() === 'overview' && (dashboardMode === 1 || dashboardMode === 2)) {
      this.dashboardMode.set(dashboardMode);
    }
    this.sampleData.set(this.navigationState?.['sampleData'] === true);
    const dateRange = this.navigationState?.['dateRange'];
    if (Array.isArray(dateRange) && dateRange.length === 2) {
      const dates = dateRange.map((date) =>
        date instanceof Date ? new Date(date.getTime()) : new Date(date),
      );
      if (dates.every((date) => Number.isFinite(date.getTime())) && dates[0] <= dates[1])
        this.filterForm.patchValue({ dateRange: dates });
    }
    this.profileRequest = this.reportingService.getOrganizationProfile(this.organizationId()).pipe(catchError(() => of(null))).subscribe(profile => {
      const zone = profile ? organizationTimeZone(profile) : null;
      this.timeZone.set(zone ?? 'UTC');
      this.timeZoneMissing.set(!zone);
      if (!Array.isArray(dateRange) || dateRange.length !== 2) {
        const today = calendarDate(organizationDay(new Date().toISOString(), this.timeZone()));
        this.filterForm.controls.dateRange.setValue([new Date(today.getFullYear(), 0, 1), today]);
      }
      if (this.activeTab() === 'newdonorlist') this.applyFilters();
      else this.loadCampaigns();
    });
  }

  ngOnDestroy(): void {
    this.profileRequest?.unsubscribe();
    this.performanceRequest?.unsubscribe();
    this.newDonorRequest?.unsubscribe();
    this.reportRequest?.unsubscribe();
    this.campaignRequest?.unsubscribe();
  }

  goToTab(item: ReportMenuItem, dashboardMode = 0): void {
    if (this.embedded()) {
      const campaignIds = this.activeTab() === 'campaignsummary'
        ? [this.filterForm.controls.campaign.value].filter(Boolean)
        : this.filterForm.controls.campaigns.value;
      this.filterForm.patchValue({ campaign: campaignIds[0] ?? '', campaigns: campaignIds });
      this.reportRequest?.unsubscribe();
      this.performanceRequest?.unsubscribe();
      this.newDonorRequest?.unsubscribe();
      this.activeTab.set(item.id);
      this.dashboardMode.set(dashboardMode);
      this.rows.set([]);
      this.applyFilters();
      return;
    }
    void this.router.navigate(item.route as unknown[], {
      state: {
        dashboardMode,
        sampleData: this.sampleData(),
        campaign:
          this.activeTab() === 'campaignsummary'
            ? [this.filterForm.controls.campaign.value]
            : this.filterForm.controls.campaigns.value,
        dateRange: this.filterForm.controls.dateRange.value,
      },
    });
  }

  selectDashboardMode(event: Pick<SelectEventArgs, 'selectedIndex'>): void {
    const dashboardMode = event.selectedIndex ?? 0;
    if (dashboardMode === this.dashboardMode()) return;
    if (this.activeTab() !== 'overview') {
      this.goToTab(this.reportMenu[0], dashboardMode);
      return;
    }
    this.dashboardMode.set(dashboardMode);
    this.selectedPayType.set('all');
    this.selectedChannel.set('all');
    this.applyFilters();
  }

  selectOperationalReport(report: OperationalReport): void {
    this.selectedParticipationGroup.set(null);
    const previousReport = this.operationalReport();
    this.operationalReport.set(report);
    this.selectedPayType.set('all');
    this.selectedChannel.set('all');
    if (
      this.operationalCriteria() &&
      !this.loading() &&
      ['donoractivity', 'channelactivity'].includes(previousReport) &&
      ['donoractivity', 'channelactivity'].includes(report)
    )
      return;
    this.applyFilters();
  }

  selectChannel(channel: string): void {
    this.selectedParticipationGroup.set(null);
    this.selectedChannel.set(channel.toLowerCase());
  }

  selectCrmReport(report: 'summary' | 'inner' | 'comparison'): void {
    this.crmReport.set(report);
    this.applyFilters();
  }

  selectTrendMonths(event: { value?: number | string | null }): void {
    const months = Number(event.value);
    if (![3, 6, 9, 12].includes(months)) return;
    this.trendMonths.set(months);
    this.applyFilters();
  }

  engagementValue(report: string, field: string, currency: boolean): string {
    const result = this.engagementResults()[report];
    if (!result || result.failed || !result.rows.length) return '—';
    const value = numberValue(result.rows[0][field]);
    return currency
      ? new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          maximumFractionDigits: 0,
        }).format(Math.round(value))
      : new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(value);
  }

  engagementTrend(report: string): readonly Record<string, unknown>[] {
    return (this.engagementResults()[report]?.rows ?? [])
      .map((row) => ({
        ...row,
        deliveryDate: calendarDate(organizationDay(String(row['deliverydate'] ?? row['deliverydatetime'] ?? ''), this.timeZone())),
        readmailsrate: numberValue(row['readmailsrate']),
        pct_ctr: numberValue(row['pct_ctr']),
        conversionrate: numberValue(row['conversionrate']),
      }))
      .filter((row) => Number.isFinite(row.deliveryDate.getTime()))
      .sort((left, right) => left.deliveryDate.getTime() - right.deliveryDate.getTime());
  }

  engagementActionFunds(): readonly Record<string, unknown>[] {
    return (this.engagementResults()['actionFunds']?.rows ?? []).map((row) => ({
      actionname: row['actionname'],
      totalfundraised: numberValue(row['totalfundraised']),
    }));
  }

  private loadEngagementReports(organizationId: string): void {
    const range = this.reportDateRange();
    const criteria: CrmReportCriteria = {
      organizationId,
      startDate: range[0],
      endDate: range[1],
      campaignIds: this.sampleData() ? [] : this.filterForm.controls.campaigns.value,
    };
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(today);
    start.setMonth(start.getMonth() - (this.sampleData() ? 3 : this.trendMonths()));
    start.setDate(1);
    const trendCriteria = {
      ...criteria,
      startDate: start,
      endDate: today,
      campaignIds: [],
    };
    const queries = {
      open: emailOpenSummaryQuery(criteria),
      fund: emailFundRaisedQuery(criteria),
      average: averageEmailDonationQuery(criteria),
      click: emailClickSummaryQuery(criteria),
      conversion: emailConversionSummaryQuery(criteria),
      openTrend: emailOpenTrendQuery(trendCriteria),
      clickTrend: emailClickTrendQuery(trendCriteria),
      conversionTrend: emailConversionTrendQuery(trendCriteria),
      actionFunds: emailActionFundQuery(trendCriteria),
    };
    this.loading.set(true);
    this.reportRequest = forkJoin(
      Object.fromEntries(
        Object.entries(queries).map(([name, query]) => [
          name,
          this.reportingService.runSql(query, this.sampleData()).pipe(
            map((response) => ({
              rows: response.data_set ?? [],
              failed: false,
            })),
            catchError(() => of({ rows: [], failed: true })),
          ),
        ]),
      ),
    )
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe((results) => {
        this.engagementResults.set(results);
        if (Object.values(results).some((result) => result.failed))
          this.setStatus(
            'Some engagement reports could not be loaded. Apply the filters to retry.',
            'error',
          );
      });
  }

  setSampleData(enabled: boolean): void {
    if (this.sampleData() === enabled) return;
    this.selectedPayType.set('all');
    this.selectedChannel.set('all');
    this.sampleData.set(enabled);
    this.applyFilters();
  }

  activeLabel(): string {
    return this.reportMenu.find((item) => item.id === this.activeTab())?.label ?? 'Overview';
  }

  search(event: Event): void {
    searchGrid(event, this.grid);
  }

  selectPayType(paymentType: string): void {
    this.selectedParticipationGroup.set(null);
    this.selectedPayType.set(paymentType.toLowerCase());
  }

  async exportExcel(): Promise<void> {
    const properties: ExcelExportProperties = {
      fileName:
        this.activeTab() === 'newdonorlist' ? 'Donor List.xlsx' : `${this.activeLabel()}.xlsx`,
      includeHiddenColumn: this.activeTab() === 'donorsummary',
    };
    if (!this.grid) {
      this.setStatus('The report grid is still loading. Try exporting again.', 'info');
      return;
    }
    try {
      await this.grid.excelExport(properties);
      if (this.statusMessage() === 'The report grid is still loading. Try exporting again.') {
        this.setStatus('', 'info');
      }
    } catch {
      this.setStatus('Unable to export this report. Please try again.', 'error');
    }
  }

  async exportDashboardGrid(): Promise<void> {
    if (!this.dashboardGrid) {
      this.setStatus('Campaign performance is still loading. Try exporting again.', 'info');
      return;
    }
    try {
      await this.dashboardGrid.excelExport({
        fileName: 'Campaign Performance.xlsx',
      });
    } catch {
      this.setStatus('Unable to export campaign performance. Please try again.', 'error');
    }
  }

  applyFilters(): void {
    this.performanceRequest?.unsubscribe();
    this.performanceRows.set([]);
    this.performanceError.set(false);
    this.appliedFinancialRange.set([]);
    this.newDonorRequest?.unsubscribe();
    this.newDonorTrend.set([]);
    this.newDonorTrendError.set(false);
    this.selectedParticipationGroup.set(null);
    this.reportRequest?.unsubscribe();
    this.rows.set([]);
    this.operationalCriteria.set(null);
    this.engagementResults.set({});
    this.statusMessage.set('');
    if (
      this.activeTab() === 'overview' &&
      ((this.dashboardMode() === 2 && !this.canViewCrm()) ||
        (this.dashboardMode() === 1 && !this.canViewOperational()))
    )
      return;
    const organizationId = this.sampleData()
      ? appEnvironment.sampleReporting?.organizationId
      : this.organizationId();
    if (!organizationId) {
      this.setStatus('No organization context is available.', 'error');
      return;
    }
    if (!this.sampleData() && this.activeTab() !== 'newdonorlist') {
      const range = this.filterForm.controls.dateRange.value;
      if (
        !range ||
        range.length !== 2 ||
        range.some((date) => !(date instanceof Date) || !Number.isFinite(date.getTime())) ||
        range[0] > range[1]
      ) {
        this.setStatus('Select a valid start and end date.', 'error');
        return;
      }
      const campaignIds =
        this.activeTab() === 'campaignsummary'
          ? [this.filterForm.controls.campaign.value]
          : this.filterForm.controls.campaigns.value;
      const availableIds = new Set(
        this.campaigns().map((campaign) => stringValue(campaign.qrcode_id)),
      );
      if (
        !this.sampleData() &&
        !(
          this.activeTab() === 'overview' &&
          this.dashboardMode() === 2 &&
          this.crmReport() === 'summary'
        ) &&
        !(
          this.activeTab() === 'overview' &&
          this.dashboardMode() === 1 &&
          this.operationalReport() !== 'donoractivity'
        ) &&
        (!campaignIds?.length || campaignIds.some((id) => !availableIds.has(id)))
      ) {
        this.setStatus('Select at least one available campaign.', 'error');
        return;
      }
    }
    if (this.activeTab() === 'overview' && this.dashboardMode() === 1) {
      const channels = this.filterForm.controls.channels.value;
      if (
        this.operationalReport() === 'promocodes' &&
        !this.sampleData() &&
        (!channels.length ||
          channels.some((channel) => !this.reportChannels.some((item) => item.value === channel)))
      ) {
        this.setStatus('Select at least one available channel.', 'error');
        return;
      }
      const range = this.reportDateRange();
      this.operationalCriteria.set({
        organizationId,
        startDate: range[0],
        endDate: range[1],
        campaignIds: this.sampleData() ? [] : this.filterForm.controls.campaigns.value,
        channels: this.sampleData() ? [] : channels,
      });
      if (!['donoractivity', 'channelactivity'].includes(this.operationalReport())) return;
    }
    if (
      this.activeTab() === 'overview' &&
      this.dashboardMode() === 2 &&
      this.crmReport() === 'inner'
    ) {
      this.loadEngagementReports(organizationId);
      return;
    }
    const query = this.queryFor(this.activeTab(), organizationId);
    if (!query) return;
    if (this.activeTab() === 'overview' && this.dashboardMode() === 0) {
      this.appliedFinancialRange.set(this.reportDateRange().map((date) => new Date(date)));
      this.loadCampaignPerformance(organizationId);
    }
    if (this.activeTab() === 'newdonorlist') this.loadNewDonorTrend(organizationId);
    this.loading.set(true);
    this.statusMessage.set('');
    const report = this.sampleData()
      ? this.reportingService.runSqlPaged(query, true)
      : this.reportingService.runSql(query, false);
    this.reportRequest = report
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => this.rows.set(this.mapRows(this.activeTab(), response.data_set ?? [])),
        error: () => this.setStatus('Unable to load report data.', 'error'),
      });
  }

  private loadCampaigns(): void {
    const organizationId = this.organizationId();
    if (!organizationId) return;
    this.campaignRequest = this.reportingService.getCampaigns(organizationId).subscribe({
      next: (response) => {
        const campaigns = normalizeCampaigns(
          arrayFromApi<ReportCampaign>(response, 'campaigns', 'open_campaigns'),
        );
        this.campaigns.set(campaigns);
        const campaignIds = campaigns.map((campaign) => stringValue(campaign.qrcode_id));
        const incomingCampaigns = this.navigationState?.['campaign'];
        const selectedIds =
          Array.isArray(incomingCampaigns) && incomingCampaigns.length
            ? incomingCampaigns.filter((id): id is string => typeof id === 'string')
            : campaignIds;
        this.filterForm.patchValue({
          campaign: selectedIds[0] ?? '',
          campaigns: selectedIds,
        });
        this.applyFilters();
      },
      error: () => {
        this.setStatus('Unable to load campaigns.', 'error');
      },
    });
  }

   private loadCampaignPerformance(organizationId: string): void {
    // Keep Web's distinct transaction/goal aggregation; names are not campaign identifiers.
    const query = `SELECT ROUND(SUM(a.donationamount)) AS totaldonation,
      ROUND(AVG(a.donationamount)) AS avgdonation, COUNT(a.transactionid) AS noofdonors,
      COALESCE(a.campaigngoalamount, 0) AS campaigngoalamount, a.campaignid,
       COALESCE(MAX(NULLIF(TRIM(a.campaignname), '')), 'Unassigned') AS campaignname
      FROM (SELECT DISTINCT t.organizationid, t.campaignid, t.campaignname AS campaignname,
        t.transactionid, t.transactiondate, t.giveamount AS donationamount,
        c.goalamount AS campaigngoalamount
        FROM public.vwcampaigndata t
        LEFT JOIN (SELECT campaignid, goalamount FROM vwcampaignconfig) c
          ON t.campaignid = c.campaignid) a
      WHERE organizationid = '${sql(organizationId)}' AND ${this.campaignClause('overview')}
        AND ${this.dateClause('transactiondate')}
      GROUP BY campaignid, campaigngoalamount`;
    this.performanceLoading.set(true);
    this.performanceRequest = this.reportingService
      .runSql(query, this.sampleData())
      .pipe(finalize(() => this.performanceLoading.set(false)))
      .subscribe({
        next: (response) =>
          this.performanceRows.set(
            (response.data_set ?? []).map((row) => ({
              campaignId: stringValue(row['campaignid']),
              campaign: stringValue(row['campaignname']),
              targetGoal: numberValue(row['campaigngoalamount']),
              amount: numberValue(row['totaldonation']),
              gifts: numberValue(row['noofdonors']),
              averageDonation: numberValue(row['avgdonation']),
            })),
          ),
        error: () => this.performanceError.set(true),
      });
  }

  openDonorSummary(): void {
    if (this.sampleData()) return;
    if (this.embedded()) {
      this.goToTab(this.reportMenu.find(item => item.id === 'donorsummary')!);
      return;
    }
    void this.router.navigate(['/reports/donorsummary'], {
      state: {
        sampleData: this.sampleData(),
        campaign: this.filterForm.controls.campaigns.value,
        dateRange: this.appliedFinancialRange(),
      },
    });
  }

  private loadNewDonorTrend(organizationId: string): void {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth() - 11, 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    const query = `SELECT organizationid, SUM(emailcount) newdonorspermonth, themonth, theyear
      FROM (SELECT organizationid, transactiondate, COUNT(giveremail) emailcount,
        EXTRACT(month FROM transactiondate) themonth, EXTRACT(year FROM transactiondate) theyear
        FROM (SELECT DISTINCT organizationid, giveremail, MIN(transactiondate) transactiondate
          FROM transactionreport GROUP BY organizationid, giveremail) first_donations
        GROUP BY organizationid, transactiondate, themonth, theyear) new_donors
      WHERE organizationid = '${sql(organizationId)}'
        AND CAST(transactiondate AS DATE) >= CAST('${toSqlDate(start)}' AS DATE)
        AND CAST(transactiondate AS DATE) <= CAST('${toSqlDate(end)}' AS DATE)
      GROUP BY organizationid, themonth, theyear ORDER BY theyear, themonth, organizationid`;
    this.newDonorTrendLoading.set(true);
    this.newDonorRequest = this.reportingService
      .runSql(query, this.sampleData())
      .pipe(finalize(() => this.newDonorTrendLoading.set(false)))
      .subscribe({
        next: (response) => {
          const rows = response.data_set ?? [];
          if (!rows.length) return;
          this.newDonorTrend.set(
            Array.from({ length: 12 }, (_, monthIndex) => {
              const date = new Date(start.getFullYear(), start.getMonth() + monthIndex, 1);
              const row = rows.find(
                (item) =>
                  numberValue(item['themonth']) === date.getMonth() + 1 &&
                  numberValue(item['theyear']) === date.getFullYear(),
              );
              return {
                label: date.toLocaleDateString('en-US', {
                  month: 'short',
                  year: '2-digit',
                }),
                total: numberValue(row?.['newdonorspermonth']),
              };
            }),
          );
        },
        error: () => this.newDonorTrendError.set(true),
      });
  }

  private queryFor(tab: ReportTab, organizationId: string): string {
    if (tab === 'overview' && this.dashboardMode() === 2) {
      if (this.crmReport() === 'comparison') return this.revenueImpactQuery(organizationId);
      const range = this.reportDateRange();
      // Web's mail summary is organization/date scoped, not campaign scoped.
      return `SELECT organizationid, organizationname,
        SUM(sentmails) AS sentmails, SUM(deliveredmails) AS deliveredmails,
        SUM(bouncedmails) AS bouncedmails, SUM(readmails) AS readmails,
        SUM(unreadmails) AS unreadmails
        FROM vwcrmemailstatus
        WHERE organizationid = '${sql(organizationId)}'
        AND deliverydatetime >= CAST('${toSqlDate(range[0])}' AS DATE)
        AND deliverydatetime <= CAST('${toSqlDate(range[1])}' AS DATE)
        GROUP BY organizationid, organizationname`;
    }
    if (tab === 'newdonorlist') {
      return `SELECT * FROM newdonorlistthismonth where organizationid = '${sql(organizationId)}' order by transactionDate desc`;
    }
    const dateClause = this.dateClause('transactiondate');
    const campaignClause = this.campaignClause(tab);
    if (tab === 'overview' && this.dashboardMode() === 1) {
      return `SELECT givername,giveremail,transactiondate,campaign,giveamount,campaignid,channel,campaigntype,CASE WHEN scheduletype = 'pledge' THEN scheduletype ELSE donation_type END as donation_type FROM public.vwcampaigndata where ${campaignClause} and organizationid = '${sql(organizationId)}' and ${dateClause} order by transactionDate desc`;
    }
    if (tab === 'campaignsummary') {
      return `SELECT transactiondate,campaign,givername,giveremail,giveamount,applicationfeeamt,recurring,campaignid,donation_type FROM transactionreport where ${campaignClause} and statusstate = 'success' and organizationid = '${sql(organizationId)}' and ${dateClause} order by transactionDate desc`;
    }
    if (tab === 'donorsummary') {
      return `SELECT * FROM transactionreport where ${campaignClause} and organizationid = '${sql(organizationId)}' and ${dateClause} order by transactionDate desc`;
    }
    return `SELECT transactiondate,campaign,givername,giveremail,giveamount,applicationfeeamt,recurring,campaignid,donation_type FROM transactionreport where ${campaignClause} and statusstate = 'success' and organizationid = '${sql(organizationId)}' and ${dateClause} order by transactionDate desc`;
  }

  private dateClause(column: string): string {
    const range = this.reportDateRange();
    const start = storeDateToUtc(range[0] ?? startOfYear(), this.timeZone());
    const nextDay = new Date(range[1] ?? new Date());
    nextDay.setDate(nextDay.getDate() + 1);
    const end = storeDateToUtc(nextDay, this.timeZone());
    return `${column} >= '${start}' AND ${column} < '${end}'`;
  }

  private reportDateRange(): Date[] {
    if (!this.sampleData()) return this.filterForm.controls.dateRange.value;
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    // Preserve Web's sample window, including its January 2026 end-date rollover.
    const sampleEnd = new Date(2025, 11, 31);
    return [new Date(2025, 0, 1), tomorrow < sampleEnd ? tomorrow : sampleEnd];
  }

  private revenueImpactQuery(organizationId: string): string {
    const range = this.reportDateRange();
    return `WITH cte_emaildonation AS (
      SELECT organizationid, deliverydate AS transactiondate,
        SUM(CAST(actionamount AS DECIMAL(10, 2))) AS donation, campaignid, 'CRM' AS sourcetable
      FROM (
        SELECT organizationid, DATE(deliverydate) AS deliverydate,
          act->>'action_amount' AS actionamount, act->>'campaign_id' AS campaignid
        FROM crmemaildelivery, json_array_elements(actionstracking::json) AS act
        WHERE CAST(act->>'action_amount' AS DECIMAL(10, 2)) > 0
          AND hasactionsection = True AND hastrackableaction = True
          AND deliverystatus = 'delivery' AND json_typeof(actionstracking::json) = 'array'
      ) email_actions GROUP BY organizationid, deliverydate, campaignid
    ), cte_normaldonation AS (
      SELECT organizationid, DATE(transactiondate) AS transactiondate,
        SUM(CAST(giveamount AS DECIMAL(10, 2))) AS donation, campaignid, 'TRAN' AS sourcetable
      FROM (
        SELECT organizationid, transactiondate, giveamount, campaignid, statusstate,
          ROW_NUMBER() OVER (PARTITION BY organizationid, transactionid ORDER BY transactiondate DESC) rn
        FROM transactionreport
      ) transactions WHERE rn = 1 AND statusstate = 'success'
      GROUP BY organizationid, DATE(transactiondate), campaignid
    ), cte_accumulate AS (
      SELECT * FROM cte_emaildonation UNION ALL SELECT * FROM cte_normaldonation
    ) SELECT transactiondate, donation, sourcetable FROM cte_accumulate
      WHERE organizationid = '${sql(organizationId)}' AND ${this.campaignClause('overview')}
        AND transactiondate >= CAST('${toSqlDate(range[0])}' AS DATE)
        AND transactiondate <= CAST('${toSqlDate(range[1])}' AS DATE)
      GROUP BY transactiondate, donation, sourcetable ORDER BY transactiondate`;
  }

  private campaignClause(tab: ReportTab): string {
    if (this.sampleData()) return '1 = 1';
    const values =
      tab === 'campaignsummary'
        ? [this.filterForm.controls.campaign.value]
        : this.filterForm.controls.campaigns.value;
    const ids = values.filter(Boolean).map((value) => `'${sql(value)}'`);
    return ids.length ? `campaignId in (${ids.join(',')})` : '1 = 1';
  }

  private mapRows(tab: ReportTab, rows: readonly Record<string, unknown>[]): readonly ReportRow[] {
    if (tab === 'overview' && this.dashboardMode() === 2) {
      if (this.crmReport() === 'summary') return rows;
      return rows
        .map((row) => ({
          transactiondate: parseReportDate(row['transactiondate']),
          giveamount: numberValue(row['donation']),
          sourcetable: row['sourcetable'],
        }))
        .filter((row) => Number.isFinite(row.transactiondate.getTime()))
        .sort((left, right) => left.transactiondate.getTime() - right.transactiondate.getTime());
    }
    return rows.map((row) => {
      if (tab === 'newdonorlist') {
        return {
          transactionDateStr: formatDate(row['transactiondate'], this.timeZone()),
          campaignName: row['campaign'],
          donorName: row['givername'],
          email: row['giveremail'],
        };
      }
      if (tab === 'overview' || tab === 'campaignsummary' || tab === 'donorsummary') {
        const amount = numberValue(row['giveamount']);
        const fee = numberValue(row['applicationfeeamt']);
        const recurring = /true/i.test(stringValue(row['recurring']));
        const donationType = stringValue(row['donation_type']).trim();
        return {
          transactionDateStr: formatDate(row['transactiondate'], this.timeZone()),
          campaignName:
            this.campaigns().find((campaign) => campaign.qrcode_id === row['campaignid'])
              ?.campaign ?? row['campaign'],
          donorName: row['givername'],
          email: row['giveremail'],
          payType: capitalize(
            donationType ||
              (tab === 'overview' && this.dashboardMode() === 1
                ? ''
                : recurring
                  ? 'Recurring'
                  : 'Onetime'),
          ),
          channel: stringValue(row['channel']).trim(),
          campaignId: stringValue(row['campaignid']),
          actualCampaignType:
            row['campaigntype'] === 'offering' ? 'donate' : stringValue(row['campaigntype']),
          campaignType: capitalize(stringValue(row['channel']).trim()),
          amount,
          applicationfeeamt: fee,
          totalAmount: amount - fee,
        };
      }
      return row;
    });
  }

  private columnsFor(tab: ReportTab): readonly {
    field: string;
    header: string;
    align: 'Left' | 'Right';
    width: string;
    format?: string;
    visible?: boolean;
  }[] {
    if (tab === 'newdonorlist')
      return [
        {
          field: 'transactionDateStr',
          header: 'Date',
          align: 'Left',
          width: '150',
        },
        {
          field: 'campaignName',
          header: 'Campaign Name',
          align: 'Left',
          width: '250',
        },
        {
          field: 'donorName',
          header: 'Donor Name',
          align: 'Left',
          width: '250',
        },
        { field: 'email', header: 'Email', align: 'Left', width: '250' },
      ];
    if (tab === 'campaignsummary')
      return [
        {
          field: 'transactionDateStr',
          header: 'Date',
          align: 'Left',
          width: '150',
        },
        {
          field: 'campaignName',
          header: 'Campaign Name',
          align: 'Left',
          width: '220',
        },
        { field: 'payType', header: 'Pay Type', align: 'Left', width: '150' },
        {
          field: 'amount',
          header: 'Give Amount',
          align: 'Right',
          width: '140',
          format: 'C2',
        },
        {
          field: 'applicationfeeamt',
          header: 'Fee Amount',
          align: 'Right',
          width: '140',
          format: 'C2',
        },
        {
          field: 'totalAmount',
          header: 'Net Amount',
          align: 'Right',
          width: '150',
          format: 'C2',
        },
      ];
    if (tab === 'donorsummary')
      return [
        {
          field: 'transactionDateStr',
          header: 'Date',
          align: 'Left',
          width: '130',
        },
        {
          field: 'campaignName',
          header: 'Campaign Name',
          align: 'Left',
          width: '220',
        },
        {
          field: 'donorName',
          header: 'Donor Name',
          align: 'Left',
          width: '200',
        },
        { field: 'email', header: 'Email', align: 'Left', width: '220' },
        { field: 'payType', header: 'Pay Type', align: 'Left', width: '130' },
        {
          field: 'amount',
          header: 'Give Amount',
          align: 'Right',
          width: '150',
          format: 'C2',
        },
        {
          field: 'applicationfeeamt',
          header: 'Fee Amount',
          align: 'Right',
          width: '150',
          format: 'C2',
          visible: false,
        },
        {
          field: 'totalAmount',
          header: 'Net Amount',
          align: 'Right',
          width: '150',
          format: 'C2',
          visible: false,
        },
      ];
    return [
      {
        field: 'donation_type',
        header: 'Donation Type',
        align: 'Left',
        width: '180',
      },
      { field: 'gifts', header: 'Gifts', align: 'Right', width: '130' },
      {
        field: 'giveamount',
        header: 'Donation Received',
        align: 'Right',
        width: '190',
        format: 'C2',
      },
      {
        field: 'applicationfeeamt',
        header: 'Fee Amount',
        align: 'Right',
        width: '160',
        format: 'C2',
      },
      {
        field: 'netamount',
        header: 'Net Amount',
        align: 'Right',
        width: '160',
        format: 'C2',
      },
    ];
  }

  private tabFromRoute(): ReportTab {
    const tab =
      this.route.snapshot.queryParamMap.get('tab') || this.route.snapshot.data['reportTab'];
    return isReportTab(tab) ? tab : 'overview';
  }

  protected organizationId(): string {
    if (this.embedded()) return this.reportOrganizationId();
    const session = this.sessions.session();
    return stringValue(organizationIdFor(session));
  }

  private setStatus(message: string, type: 'info' | 'error' | 'success'): void {
    this.statusMessage.set(message);
    this.statusType.set(type);
  }
}

function normalizeCampaigns(campaigns: readonly ReportCampaign[]): readonly ReportCampaign[] {
  const seen = new Set<string>();
  return campaigns
    .map((campaign) => ({
      ...campaign,
      qrcode_id: stringValue(campaign.qrcode_id ?? campaign.campaign_id ?? campaign.id),
      campaign: stringValue(campaign.campaign ?? campaign.name),
    }))
    .filter((campaign) => {
      const id = stringValue(campaign.qrcode_id);
      if (!id || seen.has(id)) return false;
      seen.add(id);
      return true;
    });
}

function startOfYear(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), 0, 1);
}

function toSqlDate(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function formatDate(value: unknown, zone: string): string {
  if (!value) return '';
  const date = parseReportDate(value);
  return Number.isNaN(date.getTime()) ? stringValue(value) : date.toLocaleDateString('en-US', /^\d{4}-\d{2}-\d{2}$/.test(String(value)) ? {} : { timeZone: zone });
}

function sql(value: unknown): string {
  return stringValue(value).replaceAll("'", "''");
}

function capitalize(value: string): string {
  return value ? `${value.charAt(0).toUpperCase()}${value.slice(1).toLowerCase()}` : '';
}

function sum(rows: readonly ReportRow[], field: string): number {
  return rows.reduce((total, row) => total + numberValue(row[field]), 0);
}

function donationCards(rows: readonly ReportRow[]): readonly {
  label: string;
  value: number;
  count: number;
  icon: string;
  tone: string;
  note: string;
}[] {
  const byType = (type: string) =>
    rows.filter((row) => stringValue(row['payType']).toLowerCase().includes(type));
  const oneTime = byType('onetime');
  const recurring = byType('recurring');
  const pledge = byType('pledge');
  return [
    {
      label: 'Donation Received',
      value: sum(rows, 'amount'),
      count: rows.length,
      icon: 'bi bi-patch-check-fill',
      tone: 'is-total',
      note: '',
    },
    {
      label: 'One Time Donation',
      value: sum(oneTime, 'amount'),
      count: oneTime.length,
      icon: 'bi bi-1-circle-fill',
      tone: 'is-onetime',
      note: '',
    },
    {
      label: 'Recurring Donation',
      value: sum(recurring, 'amount'),
      count: recurring.length,
      icon: 'bi bi-arrow-clockwise',
      tone: 'is-recurring',
      note: '',
    },
    {
      label: 'Pledge Donation',
      value: sum(pledge, 'amount'),
      count: pledge.length,
      icon: 'bi bi-person-hearts',
      tone: 'is-pledge',
      note: '',
    },
  ];
}

function trendRows(
  rows: readonly ReportRow[],
  range: readonly Date[],
): readonly { label: string; total: number; percent: number }[] {
  const totals = new Map<string, { date: Date; total: number }>();
  if (!rows.length) return [];
  if (range.length === 2) {
    const month = new Date(range[0].getFullYear(), range[0].getMonth(), 1);
    while (month <= range[1]) {
      totals.set(`${month.getFullYear()}-${month.getMonth()}`, {
        date: new Date(month),
        total: 0,
      });
      month.setMonth(month.getMonth() + 1);
    }
  }
  for (const row of rows) {
    const date = new Date(stringValue(row['transactionDateStr']));
    if (Number.isNaN(date.getTime())) continue;
    const key = `${date.getFullYear()}-${date.getMonth()}`;
    const current = totals.get(key) ?? {
      date: new Date(date.getFullYear(), date.getMonth(), 1),
      total: 0,
    };
    current.total += numberValue(row['amount']);
    totals.set(key, current);
  }
  const values = [...totals.values()].sort((a, b) => a.date.getTime() - b.date.getTime());
  const max = Math.max(1, ...values.map((value) => value.total));
  return values.map((value) => ({
    label: value.date.toLocaleDateString('en-US', {
      month: 'short',
      year: '2-digit',
    }),
    total: value.total,
    percent: Math.max(6, Math.round((value.total / max) * 100)),
  }));
}

function campaignRows(rows: readonly ReportRow[]): readonly ReportRow[] {
  const campaigns = new Map<
    string,
    {
      campaignId: string;
      campaign: string;
      gifts: number;
      donors: Set<string>;
      amount: number;
      fees: number;
    }
  >();
  for (const row of rows) {
    const campaign = stringValue(row['campaignName']) || 'Unassigned';
    const campaignId = stringValue(row['campaignId']);
    const current = campaigns.get(campaignId) ?? {
      campaignId,
      campaign,
      gifts: 0,
      donors: new Set<string>(),
      amount: 0,
      fees: 0,
    };
    current.gifts += 1;
    const donor = stringValue(row['email'] || row['donorName']);
    if (donor) current.donors.add(donor);
    current.amount += numberValue(row['amount']);
    current.fees += numberValue(row['applicationfeeamt']);
    campaigns.set(campaignId, current);
  }
  return [...campaigns.values()].map((row) => ({
    campaignId: row.campaignId,
    campaign: row.campaign,
    gifts: row.gifts,
    donors: row.donors.size,
    amount: row.amount,
    fees: row.fees,
    net: row.amount - row.fees,
  }));
}

function isReportTab(value: unknown): value is ReportTab {
  return ['overview', 'campaignsummary', 'donorsummary', 'newdonorlist'].includes(
    stringValue(value),
  );
}
