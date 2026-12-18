import { apiTimestamp } from '../../shared/forms/api-date';
import { organizationDateTime } from '../../shared/ui/organization-date';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { ModuleId } from '../../core/auth/operations-modules';
import { OrganizationReportingComponent } from './organization-reporting.component';
import { SpotlightListComponent } from './spotlight-list.component';
import { CommissionDashboardComponent } from './commission-dashboard.component';
import { ReferralProgramComponent } from './referral-program.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';

import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { NgClass, TitleCasePipe } from '@angular/common';
import { Component, ViewChild, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SupportComponent } from './support/support.component';
import { MarketingEmailsPage } from './marketing-emails.page';
import { ResourceEditorPage } from '../resources/resource-editor.page';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DateRangePickerModule } from '@syncfusion/ej2-angular-calendars';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { TabModule, SelectEventArgs } from '@syncfusion/ej2-angular-navigations';
import { finalize, Subscription } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsService } from './operations.service';

type ParentTab = 'organization' | 'platform' | 'individual';
type OrganizationGroup = 'finance' | 'operational' | 'crm';
type InnerTab =
  | 'finance-dashboard'
  | 'finance-revenue-overview'
  | 'finance-channel-revenue'
  | 'operational-donor-activity'
  | 'operational-channel-activity'
  | 'operational-segmentation'
  | 'operational-subscription'
  | 'operational-referrals'
  | 'operational-disputes'
  | 'operational-transactions'
  | 'crm-email-overview'
  | 'crm-engagement-activity'
  | 'crm-revenue-impact'
  | 'crm-contacts'
  | 'individual-overview-dashboard'
  | 'individual-wallet-activity'
  | 'individual-sponsor-activity'
  | 'individual-donor-activity';
type PlatformTab =
  'commissions' | 'referral-program' | 'spotlight' | 'resource-center' | 'marketing-emails' | 'support';

interface MenuItem<T extends string> {
  readonly id: T;
  readonly label: string;
  readonly icon: string;
  readonly section?: string;
}

interface OperationsMenuSection {
  readonly id: string;
  readonly label: string;
}

interface SummaryCard {
  readonly label: string;
  readonly value: string;
  readonly note: string;
}

@Component({
  selector: 'app-operations',
  providers: [PageService, SortService],
  imports: [
    OrganizationReportingComponent,
    AccountWorkspaceHeaderComponent,
    TextBoxModule,
    TabModule,
    ButtonModule,
    DateRangePickerModule,
    GridModule,
    NgClass,
    ReactiveFormsModule,
    RouterLink,
    TitleCasePipe,
    ResourceEditorPage,
    MarketingEmailsPage,
    SupportComponent,
    ReferralProgramComponent,
    CommissionDashboardComponent,
    SpotlightListComponent,
  ],
  templateUrl: './operations.page.html',
  styleUrl: './operations.page.css',
})
export class OperationsPage implements OnInit, OnDestroy {
  @ViewChild(MarketingEmailsPage) private marketingEditor?: MarketingEmailsPage;
  canLeave(): Promise<boolean> | boolean { return this.parentTab() === 'platform' && !this.moduleAccess.hasModuleAccess(this.platformModules[this.platformTab()])
    ? true : this.marketingEditor?.canLeave() ?? true; }
  readonly compareGridDates = compareGridDates;
  private readonly moduleAccess = inject(OperationsAccessService);
  private readonly platformModules: Record<PlatformTab, ModuleId> = {
    'marketing-emails': 'MarketingEmails', 'resource-center': 'ResourceCenter', commissions: 'ReferralCommissions',
    support: 'Support', 'referral-program': 'Referrals', spotlight: 'Spotlight'
  };
  private readonly route = inject(ActivatedRoute);
  private readonly operations = inject(OperationsService);
  private readonly session = inject(AuthSessionService);
  private readonly fb = inject(FormBuilder);
  private insightRequest?: Subscription;

  readonly additionalInsights = signal(false);
  readonly reportOrganization = signal('');
  setReportOrganization(id: string): void {
    this.insightRequest?.unsubscribe();
    this.insightRows.set([]);
    this.reportOrganization.set(id);
    if (this.additionalInsights()) this.loadInsightData();
  }
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
  readonly parentTabs: readonly MenuItem<ParentTab>[] = [
    {
      id: 'organization',
      label: 'Organization Insights',
      icon: '/assets/management-console/near-real.webp',
    },
    {
      id: 'individual',
      label: 'Individual Insights',
      icon: '/assets/management-console/crm.webp',
    },
  ];
  readonly organizationMenus: Record<OrganizationGroup, readonly MenuItem<InnerTab>[]> = {
    finance: [
      {
        id: 'finance-dashboard',
        label: 'Dashboard',
        icon: PLATFORM_ICONS.dashboard,
        section: 'overview',
      },
      {
        id: 'finance-revenue-overview',
        label: 'Revenue Overview',
        icon: PLATFORM_ICONS.revenueOverview,
        section: 'revenue',
      },
      {
        id: 'finance-channel-revenue',
        label: 'Channel Revenue',
        icon: PLATFORM_ICONS.channelRevenue,
        section: 'revenue',
      },
    ],
    operational: [
      {
        id: 'operational-donor-activity',
        label: 'Donor Activity',
        icon: PLATFORM_ICONS.donorActivity,
        section: 'engagement',
      },
      {
        id: 'operational-channel-activity',
        label: 'Channel Activity',
        icon: PLATFORM_ICONS.channelActivity,
        section: 'engagement',
      },
      {
        id: 'operational-segmentation',
        label: 'Segmentation',
        icon: PLATFORM_ICONS.segmentation,
        section: 'engagement',
      },
      {
        id: 'operational-subscription',
        label: 'Subscription',
        icon: PLATFORM_ICONS.subscription,
        section: 'billing',
      },
      {
        id: 'operational-referrals',
        label: 'Referrals',
        icon: PLATFORM_ICONS.referrals,
        section: 'billing',
      },
      {
        id: 'operational-disputes',
        label: 'Disputes',
        icon: PLATFORM_ICONS.disputes,
        section: 'transactions',
      },
      {
        id: 'operational-transactions',
        label: 'Transactions',
        icon: PLATFORM_ICONS.transactions,
        section: 'transactions',
      },
    ],
    crm: [
      {
        id: 'crm-email-overview',
        label: 'Email Overview',
        icon: PLATFORM_ICONS.emailOverview,
        section: 'email',
      },
      {
        id: 'crm-engagement-activity',
        label: 'Engagement Activity',
        icon: PLATFORM_ICONS.engagementActivity,
        section: 'engagement',
      },
      {
        id: 'crm-revenue-impact',
        label: 'Revenue Impact',
        icon: PLATFORM_ICONS.revenueImpact,
        section: 'engagement',
      },
      {
        id: 'crm-contacts',
        label: 'Contacts',
        icon: PLATFORM_ICONS.contacts,
        section: 'engagement',
      },
    ],
  };
  readonly sectionLabels: Record<string, string> = {
    support: 'Operations',
    content: 'Marketing',
    growth: 'Growth',
    promotion: 'Promotion',
    overview: 'Overview',
    revenue: 'Revenue',
    activity: 'Activity',
    billing: 'Billing',
    email: 'Email',
    engagement: 'Engagement',
    transactions: 'Transactions',
  };
  readonly platformMenus: readonly MenuItem<PlatformTab>[] = [
    {
      id: 'marketing-emails',
      label: 'Email Campaigns',
      icon: '/assets/management-console/near-real.webp',
      section: 'content',
    },
    {
      id: 'resource-center',
      label: 'Content Library',
      icon: '/assets/management-console/operational-system.webp',
      section: 'content',
    },
    { id: 'commissions', label: 'Referral Commission Dashboard', icon: PLATFORM_ICONS.revenueOverview, section: 'growth' },
    { id: 'support', label: 'Support', icon: PLATFORM_ICONS.notification, section: 'support' },
    {
      id: 'referral-program',
      label: 'Referral Program',
      icon: PLATFORM_ICONS.referralProgram,
      section: 'growth',
    },
    {
      id: 'spotlight',
      label: 'Spotlight',
      icon: PLATFORM_ICONS.spotlight,
      section: 'promotion',
    },
  ];
  readonly individualMenus: readonly MenuItem<InnerTab>[] = [
    {
      id: 'individual-overview-dashboard',
      label: 'Dashboard',
      icon: PLATFORM_ICONS.dashboard,
      section: 'overview',
    },
    {
      id: 'individual-wallet-activity',
      label: 'Wallet Activity',
      icon: PLATFORM_ICONS.walletActivity,
      section: 'activity',
    },
    {
      id: 'individual-sponsor-activity',
      label: 'Sponsor Activity',
      icon: PLATFORM_ICONS.sponsorActivity,
      section: 'activity',
    },
    {
      id: 'individual-donor-activity',
      label: 'Donor Activity',
      icon: PLATFORM_ICONS.donorActivity,
      section: 'activity',
    },
  ];
  readonly parentTab = signal<ParentTab>('organization');
  readonly organizationGroup = signal<OrganizationGroup>('finance');
  readonly insightTab = signal<InnerTab>('finance-dashboard');
  readonly platformTab = signal<PlatformTab>('referral-program');
  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');
  readonly insightRows = signal<readonly Record<string, unknown>[]>([]);
  readonly searchTerm = signal('');
  readonly filterForm = this.fb.group({
    dateRange: [[new Date(new Date().getFullYear(), 0, 1), tomorrow()] as Date[]],
  });
  readonly sideMenu = computed<readonly MenuItem<string>[]>(() => {
    if (this.parentTab() === 'platform') return this.platformMenus.filter(item => this.moduleAccess.hasModuleAccess(this.platformModules[item.id]));
    if (this.parentTab() === 'individual') return this.individualMenus;
    return this.organizationMenus[this.organizationGroup()];
  });
  readonly sideMenuSections = computed<readonly OperationsMenuSection[]>(() => {
    const ids = [
      ...new Set(
        this.sideMenu()
          .map((item) => item.section)
          .filter((section): section is string => Boolean(section)),
      ),
    ];
    return ids.length ? ids.map((id) => ({ id, label: this.sectionLabels[id] ?? id })) : [];
  });
  readonly breadcrumbLabel = computed(() => {
    if (this.parentTab() === 'platform') return 'Platform Management';
    if (this.parentTab() === 'individual') return 'Individual Insights';
    return 'Organization Insights';
  });
  readonly heroSuffix = computed(() =>
    this.parentTab() === 'platform' ? 'Management' : 'Insights',
  );
  readonly currentInsightTitle = computed(
    () => this.sideMenu().find((item) => item.id === this.insightTab())?.label ?? 'Dashboard',
  );
  readonly sectionTitle = computed(() =>
    this.parentTab() === 'platform'
      ? (this.platformMenus.find((item) => item.id === this.platformTab())?.label ??
        'Platform Management')
      : this.currentInsightTitle(),
  );
  readonly sectionContext = computed(() =>
    this.parentTab() === 'organization'
      ? `Organization Insights / ${{ finance: 'Financial Overview', operational: 'Operational Insights', crm: 'CRM Metrics' }[this.organizationGroup()]}`
      : this.breadcrumbLabel(),
  );
  readonly insightColumns = computed(() => {
    const row = this.insightRows()[0];
    return row ? Object.keys(row).slice(0, 8) : ['metric', 'value'];
  });
  readonly numericInsightColumns = new Set([
    'transactions',
    'giveamount',
    'contacts',
    'actions',
    'revenue',
    'fees',
    'donors',
  ]);
  readonly summaryCards = computed<readonly SummaryCard[]>(() => {
    const rows = this.insightRows();
    if (!rows.length) {
      return [
        { label: 'Rows', value: '0', note: 'No records to display' },
        {
          label: 'Date Range',
          value: 'Applied',
          note: 'Use filter to refresh',
        },
        { label: 'Source', value: 'SQL', note: 'Legacy operations query' },
      ];
    }
    return [
      { label: 'Rows', value: String(rows.length), note: 'Returned records' },
      {
        label: 'Amount',
        value: currency(sumNumeric(rows)),
        note: 'Numeric total where available',
      },
      {
        label: 'Latest',
        value: latestDate(rows) || '-',
        note: 'Most recent row date',
      },
    ];
  });

  sideItemsForSection(section: string): readonly MenuItem<string>[] {
    return this.sideMenu().filter((item) => item.section === section);
  }

  ngOnInit(): void {
    if (this.route.snapshot.data['referralCommissions']) {
      this.parentTab.set('platform');
      this.platformTab.set('commissions');
      return;
    }
    if (this.route.snapshot.data['operationsSupport']) {
      this.parentTab.set('platform');
      this.platformTab.set('support');
      return;
    }
    if (this.route.snapshot.data['platformMarketing']) {
      this.parentTab.set('platform');
      this.platformTab.set('marketing-emails');
      return;
    }
    if (this.route.snapshot.data['resourcePublishing']) {
      this.parentTab.set('platform');
      this.platformTab.set('resource-center');
      return;
    }
    this.loadPlatformData();
    this.loadInsightData();
  }

  readonly parentTabIndex = computed(() =>
    this.parentTabs.findIndex((tab) => tab.id === this.parentTab()),
  );
  ngOnDestroy(): void {
    this.insightRequest?.unsubscribe();
  }
  readonly organizationTabIndex = computed(() =>
    ['finance', 'operational', 'crm'].indexOf(this.organizationGroup()),
  );
  onParentTabSelected(event: SelectEventArgs): void {
    const tab = this.parentTabs[event.selectedIndex];
    if (tab && tab.id !== this.parentTab()) this.selectParent(tab.id);
  }
  onOrganizationTabSelected(event: SelectEventArgs): void {
    const group = (['finance', 'operational', 'crm'] as const)[event.selectedIndex];
    if (group && group !== this.organizationGroup()) this.selectOrganizationGroup(group);
  }
  async selectParent(tab: ParentTab): Promise<void> {
    if (this.marketingEditor && !await this.marketingEditor.canLeave()) return;
    this.insightRequest?.unsubscribe();
    this.parentTab.set(tab);
    this.searchTerm.set('');
    if (tab === 'platform') {
      this.loadPlatformData();
    } else if (tab === 'individual') {
      this.insightTab.set('individual-overview-dashboard');
      this.loadInsightData();
    } else {
      this.organizationGroup.set('finance');
      this.insightTab.set('finance-dashboard');
      this.loadInsightData();
    }
  }

  async selectSide(id: string): Promise<void> {
    if (this.marketingEditor && id !== 'marketing-emails' && !await this.marketingEditor.canLeave()) return;
    if (this.parentTab() === 'platform') {
      if (!this.sideMenu().some(item => item.id === id)) return;
      this.platformTab.set(id as PlatformTab);
      this.loadPlatformData();
      return;
    }
    this.insightTab.set(id as InnerTab);
    if (id.startsWith('finance-')) this.organizationGroup.set('finance');
    if (id.startsWith('operational-')) this.organizationGroup.set('operational');
    if (id.startsWith('crm-')) this.organizationGroup.set('crm');
    this.loadInsightData();
  }

  selectOrganizationGroup(group: OrganizationGroup): void {
    this.organizationGroup.set(group);
    this.insightTab.set(this.organizationMenus[group][0].id);
    this.loadInsightData();
  }

  isSideActive(id: string): boolean {
    return this.parentTab() === 'platform' ? this.platformTab() === id : this.insightTab() === id;
  }

  loadInsightData(): void {
    if (this.parentTab() === 'platform' || (this.parentTab() === 'organization' && !this.additionalInsights())) return;
    this.insightRequest?.unsubscribe();
    this.insightRows.set([]);
    if (this.parentTab() === 'organization' && !this.reportOrganization()) {
      this.loading.set(false);
      this.errorMessage.set('No organization context is available.');
      return;
    }
    const query = this.queryFor(this.insightTab());
    this.loading.set(true);
    this.errorMessage.set('');
    this.insightRequest = this.operations
      .runSql(query)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => this.insightRows.set(response.data_set ?? []),
        error: () => {
          this.insightRows.set([]);
          this.errorMessage.set('Unable to load operations insight data.');
        },
      });
  }

  private loadPlatformData(): void {
    if (this.parentTab() !== 'platform') return;
    // Each platform screen owns its requests and lifecycle.
    this.errorMessage.set('');
    this.loading.set(false);
  }

  private queryFor(tab: InnerTab): string {
    const organizationId = sql(this.reportOrganization());
    const [start, end] = this.filterForm.controls.dateRange.value ?? [];
    const dateClause = `transactiondate >= '${sql(dateOnly(start))}' and transactiondate < '${sql(dateOnly(end))}'`;
    if (tab.includes('individual')) {
      return `select payeraccountid, giveremail, count(distinct transactionid) as transactions, sum(giveamount) as giveamount from transactionreport where ${dateClause} group by payeraccountid, giveremail order by giveamount desc`;
    }
    if (tab.includes('crm')) {
      return `select campaign, campaignid, count(distinct giveremail) as contacts, count(distinct transactionid) as actions, sum(giveamount) as revenue from transactionreport where organizationid = '${organizationId}' and ${dateClause} group by campaign, campaignid order by revenue desc`;
    }
    if (tab.includes('channel')) {
      return `select channel, count(distinct transactionid) as transactions, sum(giveamount) as giveamount, sum(applicationfeeamt) as fees from transactionreport where organizationid = '${organizationId}' and ${dateClause} group by channel order by giveamount desc`;
    }
    if (tab.includes('subscription')) {
      return `select donation_type, count(distinct transactionid) as transactions, sum(giveamount) as giveamount from transactionreport where organizationid = '${organizationId}' and ${dateClause} group by donation_type order by transactions desc`;
    }
    if (tab.includes('disputes')) {
      return `select statusstate, count(distinct transactionid) as transactions, sum(giveamount) as giveamount from transactionreport where organizationid = '${organizationId}' and ${dateClause} group by statusstate order by transactions desc`;
    }
    if (tab.includes('segmentation')) {
      return `select donation_type, channel, count(distinct giveremail) as donors, sum(giveamount) as giveamount from transactionreport where organizationid = '${organizationId}' and ${dateClause} group by donation_type, channel order by giveamount desc`;
    }
    if (tab.includes('referrals')) {
      return `select promocode, promocodeid, count(distinct transactionid) as transactions, sum(giveamount) as giveamount from transactionreport where organizationid = '${organizationId}' and ${dateClause} and ((coalesce(trim(promocode),'') <> '') or (coalesce(trim(promocodeid),'') <> '')) group by promocode, promocodeid order by giveamount desc`;
    }
    return `select campaign, campaignid, donation_type, count(distinct transactionid) as transactions, sum(giveamount) as giveamount, sum(applicationfeeamt) as fees from transactionreport where organizationid = '${organizationId}' and ${dateClause} group by campaign, campaignid, donation_type order by giveamount desc`;
  }
}

function filterRows<T>(rows: readonly T[], term: string): readonly T[] {
  const normalized = term.trim().toLowerCase();
  if (!normalized) return rows;
  return rows.filter((row) => JSON.stringify(row).toLowerCase().includes(normalized));
}

function tomorrow(): Date {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date;
}

function dateOnly(value: unknown): string {
  const date = value instanceof Date ? value : new Date();
  return date.toISOString().slice(0, 10);
}

function sql(value: unknown): string {
  return String(value ?? '').replaceAll("'", "''");
}

function currency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}

function sumNumeric(rows: readonly Record<string, unknown>[]): number {
  const preferred = ['giveamount', 'revenue', 'amount', 'total', 'fees'];
  return rows.reduce((total, row) => {
    const key = preferred.find(
      (candidate) => typeof row[candidate] === 'number' || !Number.isNaN(Number(row[candidate])),
    );
    return total + (key ? Number(row[key]) : 0);
  }, 0);
}

function latestDate(rows: readonly Record<string, unknown>[]): string {
  const dates = rows
    .flatMap((row) =>
      Object.entries(row)
        .filter(([key]) => key.toLowerCase().includes('date'))
        .map(([, value]) => apiTimestamp(value)),
    )
    .filter(Number.isFinite);
  if (!dates.length) return '';
  return organizationDateTime(Math.max(...dates), undefined, true);
}
