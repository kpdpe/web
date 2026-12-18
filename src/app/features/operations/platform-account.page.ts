import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { modulesForPath } from '../../core/auth/operations-modules';
import { inject as injectVisibility } from '@angular/core';
import { OperationsAccessService as VisibilityService } from '../../core/auth/operations-access.service';
import { apiDate } from '../../shared/forms/api-date';
import { Component, ViewChild, computed, effect, inject, signal, untracked } from '@angular/core';
import { DecimalPipe, NgTemplateOutlet, TitleCasePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { map, tap } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DateRangePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { ExcelExportService, GridComponent, GridModule, SortService, SortEventArgs } from '@syncfusion/ej2-angular-grids';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AccumulationChartModule, AccumulationLegendService, PieSeriesService, AccumulationTooltipService } from '@syncfusion/ej2-angular-charts';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { ManagementBannerComponent } from '../../shared/layout/management-banner.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { organizationDate } from '../../shared/ui/organization-date';
import { OperationsService } from './operations.service';
import { OperationsFilterBarComponent } from './operations-filter-bar.component';
import { PlatformRecordsState } from './platform-records-state';
import { PlatformAccount, accountAttention, onboardingLabel } from './platform-account.model';
import { AccountOverview } from './account-dashboard.model';
import { CHANNELS } from './platform-channel.model';
import type { StaffMember } from '../staff-member/staff-member.service';

@Component({
  selector: 'app-platform-account-page',
  imports: [NonprofitDatePipe, DecimalPipe, NgTemplateOutlet, TitleCasePipe, RouterLink, ButtonModule,
    DateRangePickerModule, DropDownListModule, GridModule, TabModule, DialogModule,
    AccountWorkspaceHeaderComponent, ManagementBannerComponent, OperationsFilterBarComponent, AccumulationChartModule],
  providers: [ScreenZones, SortService, ExcelExportService, PieSeriesService, AccumulationLegendService, AccumulationTooltipService],
  templateUrl: './platform-account.page.html',
  styleUrl: './platform-account.page.css',
})
export class PlatformAccountPage {
  readonly channelVisibleForCard = (channel: {path: string}) => this.moduleVisibility.hasModuleAccess(...modulesForPath(channel.path));
  readonly moduleVisibility = injectVisibility(VisibilityService);
  readonly apiDate = (value: unknown): Date | null => {
    const date = apiDate(value);
    return Number.isFinite(date.getTime()) ? date : null;
  };
  private readonly sessions = inject(AuthSessionService);
  private readonly operations = inject(OperationsService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly total = signal(0);
  readonly page = signal(1);
  readonly pageSize = signal(20);
  readonly plan = signal('');
  readonly onboarding = signal('');
  readonly issue = signal('');
  readonly overview = signal<AccountOverview | null>(null);
  readonly overviewLoading = signal(false);
  readonly overviewError = signal('');
  readonly revision = signal(0);
  readonly requestedAccount = signal('');
  private sortField = 'create_date';
  private direction = 'descending';
  readonly state = new PlatformRecordsState<PlatformAccount>(
    () => this.operations.getAccountInventory(this.filters()).pipe(
      tap(result => this.total.set(result.total)), map(result => result.items),
    ),
    row => this.operations.getPlatformAccount(row.record_id),
  );
  @ViewChild('accountsGrid') grid?: GridComponent;
  readonly canOpenWorkspace = computed(() => {
    const session = this.sessions.session(), row = this.state.selected();
    return !!session && !!row && ['organization', 'staff'].includes(session.accountType) && organizationIdFor(session) === row.organization_id;
  });
  readonly compareGridDates = compareGridDates;
  readonly formatDate = (value: string | undefined, zone: string | undefined) => {
    const result = organizationDate(value, zone?.trim() || '');
    return result;
  };
  readonly issues = accountAttention;
  readonly onboardingLabel = onboardingLabel;
  readonly fields = { text: 'label', value: 'value' };
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100] };
  sorting = { columns: [{ field: 'create_date', direction: 'Descending' }], allowUnsort: false };
  readonly tabs = [
    { text: 'Overview', iconCss: 'bi bi-grid' },
    { text: 'All Accounts', iconCss: 'bi bi-buildings' },
    { text: 'Needs Attention', iconCss: 'bi bi-exclamation-circle' },
    { text: 'Account Details', iconCss: 'bi bi-info-circle' },
  ];
  readonly detailTabs = ['Overview', 'Profile & Contacts', 'Onboarding', 'Users & Access',
    'Plan & Billing', 'Fundraising Channels', 'Support & Notes', 'Activity & Audit'].map(text => ({ text }));
  readonly channels = Object.values(CHANNELS);
  readonly statuses = computed(() => [{ label: 'All Statuses', value: '' }, { label: 'Active (activated or onboarded)', value: 'active' },
    ...(this.overview()?.statuses ?? ['activated', 'onboarding', 'onboarded', 'confirmed', 'created', 'imported']).map(value => ({ label: value, value }))]);
  readonly plans = computed(() => [{ label: 'All Plans', value: '' },
    ...(this.overview()?.plans.map(row => row.label) ?? ['start', 'grow', 'impact', 'unknown']).map(value => ({ label: value, value }))]);
  readonly onboardingOptions = [{ label: 'All Onboarding States', value: '' },
    ...['In progress', 'Recorded complete', 'Not recorded'].map(value => ({ label: value, value }))];
  readonly issueOptions = [{ label: 'All issues', value: '' }, ...[
    'Organization profile incomplete', 'Contact email missing', 'Organization time zone missing',
    'Organization currency missing', 'Account onboarding in progress', 'Tax-exempt verification needs review',
  ].map(value => ({ label: value, value }))];
  readonly gridRows = computed(() => this.state.records());
  readonly pages = computed(() => Math.max(1, Math.ceil(this.total() / this.pageSize())));
  readonly trendMaximum = computed(() => Math.max(1, ...(this.overview()?.trends ?? []).map(row => row.value)));
  refreshOverview(): void { this.revision.update(value => value + 1); }
  readonly cards = computed(() => {
    const data = this.overview();
    return [
      { label: 'Total Accounts', value: data?.total, icon: 'bi bi-buildings', kind: 'total' },
      { label: 'Active Accounts', value: data?.active, icon: 'bi bi-check-circle', kind: 'active' },
      { label: 'Onboarding', value: data?.onboarding, icon: 'bi bi-person-plus', kind: 'onboarding' },
      { label: 'Need Attention', value: data?.attention, icon: 'bi bi-exclamation-triangle', kind: 'attention' },
    ];
  });

  constructor() {
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe(params => {
      const view = ['overview', 'all', 'attention', 'details'].indexOf(params.get('view') ?? 'overview');
      this.state.selectView(view < 0 ? 0 : view);
      this.state.search.set(params.get('q') ?? '');
      this.state.status.set(params.get('status') ?? '');
      this.plan.set(params.get('plan') ?? '');
      this.onboarding.set(params.get('onboarding') ?? '');
      this.issue.set(params.get('issue') ?? '');
      const page = Number(params.get('page') ?? 1);
      this.page.set(Number.isInteger(page) && page > 0 && page <= 100000 ? page : 1);
      const from = params.get('from'), to = params.get('to');
      this.state.dateRange.set(from && to ? [new Date(from + 'T00:00:00'), new Date(to + 'T00:00:00')] : null);
      this.requestedAccount.set(params.get('account') ?? '');
      if (this.state.view() === 1 || this.state.view() === 2) void this.state.load();
    });
    effect(onCleanup => {
      this.sessions.session();
      const allowed = this.state.allowed();
      this.revision();
      untracked(() => {
        this.overview.set(null); this.overviewError.set(''); this.overviewLoading.set(false);
        if (!allowed) return;
        this.overviewLoading.set(true);
        const subscription = this.operations.getAccountOverview().subscribe({
          next: data => { this.overview.set(data); this.overviewLoading.set(false); },
          error: () => { this.overviewError.set('Account overview could not be loaded. Retry; if it continues, check the account reporting service deployment.'); this.overviewLoading.set(false); },
        });
        onCleanup(() => subscription.unsubscribe());
      });
    });
    effect(() => {
      const id = this.requestedAccount();
      const allowed = this.state.allowed();
      this.sessions.session();
      untracked(() => {
        this.state.closeDetails();
        if (allowed && id) void this.state.open({ record_id: id, organization_id: id, profile_available: false }, false);
      });
    });
  }

  private day(value?: Date): string {
    return value && Number.isFinite(value.getTime()) ? `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}` : '';
  }
  private filters(): Record<string, string> {
    return { search: this.state.search(), status: this.state.status(), plan: this.plan(),
      onboarding: this.onboarding(), attention: String(this.state.view() === 2), issue: this.issue(),
      created_from: this.day(this.state.dateRange()?.[0]), created_to: this.day(this.state.dateRange()?.[1]),
      page: String(this.page()), page_size: String(this.pageSize()), sort: this.sortField, direction: this.direction };
  }
  apply(page = 1): void {
    void this.router.navigate([], { relativeTo: this.route, queryParams: {
      view: ['overview', 'all', 'attention', 'details'][this.state.view()], q: this.state.search() || null,
      status: this.state.status() || null, plan: this.plan() || null, onboarding: this.onboarding() || null,
      issue: this.issue() || null, page, from: this.day(this.state.dateRange()?.[0]) || null,
      to: this.day(this.state.dateRange()?.[1]) || null,
      account: this.state.view() === 3 ? this.state.selected()?.record_id ?? this.route.snapshot.queryParamMap.get('account') : null,
    } }).then(changed => { if (!changed) { this.page.set(page); void this.state.load(); } });
  }
  selectView(index: number): void { if (index === this.state.view()) return; this.state.selectView(index); this.apply(); }
  openDetails(row: PlatformAccount): void {
    void this.router.navigate([], { relativeTo: this.route, queryParamsHandling: 'merge', queryParams: { view: 'details', account: row.record_id } });
  }
  reset(): void { this.state.reset(); this.plan.set(''); this.onboarding.set(''); this.issue.set(''); this.apply(); }
  refresh(): void { void this.state.load().then(() => { const id = this.requestedAccount(); if (id) void this.state.open({ record_id: id, organization_id: id, profile_available: false }, false); }); this.revision.update(value => value + 1); }
  metric(kind: string): void {
    this.state.reset(); this.plan.set(''); this.onboarding.set(''); this.issue.set('');
    this.state.status.set(kind === 'active' ? 'active' : kind === 'onboarding' ? 'onboarding' : '');
    this.state.selectView(kind === 'attention' ? 2 : 1); this.apply();
  }
  filterPlan(value: string): void { this.state.reset(); this.plan.set(value); this.onboarding.set(''); this.issue.set(''); this.state.selectView(1); this.apply(); }
  sort(event: SortEventArgs): void {
    if (event.requestType !== 'sorting') return;
    event.cancel = true;
    this.sortField = event.columnName ?? 'create_date';
    this.direction = event.direction === 'Ascending' ? 'ascending' : 'descending';
    this.sorting = { columns: [{ field: this.sortField, direction: event.direction ?? 'Descending' }], allowUnsort: false };
    this.page.set(1); void this.state.load();
  }
  closeDrawer(): void { if (this.state.drawer()) this.state.closeDetails(); }
  permissions(row: StaffMember): string {
    return Object.entries(row.privilege ?? {}).filter(([, enabled]) => enabled === true)
      .map(([key]) => key.replace(/^access_/, '').replaceAll('_', ' ')).join(', ') || 'No permissions recorded';
  }
  export(): void {
    if (this.state.ready()) void this.grid?.excelExport({ fileName: 'Platform-Accounts-Current-Page.xlsx' })
      .catch(() => this.state.error.set('Unable to export accounts. Please retry.'));
  }
}
