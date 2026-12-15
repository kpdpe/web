import { inject as injectVisibility } from '@angular/core';
import { OperationsAccessService as VisibilityService } from '../../core/auth/operations-access.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { firstValueFrom, map } from 'rxjs';
import { GivingOverview } from './giving-dashboard.model';
import { GivingOverviewComponent } from './giving-overview.component';
import { ManagementBannerComponent } from '../../shared/layout/management-banner.component';
import { CampaignOrganizationLookupComponent } from './campaign-organization-lookup.component';
import {
  Component,
  DestroyRef,
  ViewChild,
  computed,
  effect,
  inject,
  signal,
  untracked,
} from '@angular/core';
import { CurrencyPipe, DecimalPipe, NgTemplateOutlet, TitleCasePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DateRangePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import {
  ExcelExportService,
  GridComponent,
  GridModule,
  PageService,
  SortService,
} from '@syncfusion/ej2-angular-grids';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { organizationDate } from '../../shared/ui/organization-date';
import { OperationsFilterBarComponent } from './operations-filter-bar.component';
import { OperationsService } from './operations.service';
import { PlatformRecordsState } from './platform-records-state';
import { GivingRecord, givingAttention, givingStatus } from './platform-giving.model';

@Component({
  selector: 'app-platform-giving-page',
  imports: [
    GivingOverviewComponent,
    ManagementBannerComponent,
    CampaignOrganizationLookupComponent,
    CurrencyPipe,
    DecimalPipe,
    TitleCasePipe,
    NgTemplateOutlet,
    RouterLink,
    ButtonModule,
    DateRangePickerModule,
    DropDownListModule,
    GridModule,
    TabModule,
    DialogModule,
    AccountWorkspaceHeaderComponent,
    OperationsFilterBarComponent,
  ],
  providers: [PageService, SortService, ExcelExportService],
  templateUrl: './platform-giving.page.html',
  styleUrl: './platform-giving.page.css',
})
export class PlatformGivingPage {
  readonly moduleVisibility = injectVisibility(VisibilityService);
  private readonly operations = inject(OperationsService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly viewKeys = ['overview', 'donations', 'pledges', 'attention', 'details'];
  readonly direction = signal('descending');
  readonly sortField = signal('create_date');
  private inventoryGeneration = 0;
  private readonly sessions = inject(AuthSessionService);
  readonly state = new PlatformRecordsState<GivingRecord>(
    () => {
      const request = ++this.inventoryGeneration;
      return this.operations.getGivingInventory(this.listKind(), this.inventoryFilters()).pipe(
        map(page => { if (request === this.inventoryGeneration && this.state.allowed()) this.total.set(page.total); return page.items; }),
      );
    },
    (row) => this.operations.getPlatformGivingRecord(row.kind, row.record_id),
    (row) => row.kind === 'donation' || row.kind === 'pledge',
    4,
  );
  readonly page = signal(1);
  readonly total = signal(0);
  readonly attentionKind = signal<'donation' | 'pledge'>('pledge');
  readonly donationOverview = signal<GivingOverview | null>(null);
  readonly pledgeOverview = signal<GivingOverview | null>(null);
  readonly donationLoading = signal(false);
  readonly pledgeLoading = signal(false);
  readonly donationError = signal('');
  readonly pledgeError = signal('');
  private overviewGeneration = { donation: 0, pledge: 0 };
  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.inventoryGeneration++;
      this.overviewGeneration.donation++;
      this.overviewGeneration.pledge++;
    });
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const index = this.viewKeys.indexOf(params.get('view') || 'overview');
      this.state.selectView(index < 0 ? 0 : index);
      this.organization.set(params.get('organization') || '');
      this.state.search.set(params.get('search') || '');
      this.state.status.set(params.get('status') || '');
      this.attentionKind.set(params.get('kind') === 'donation' ? 'donation' : 'pledge');
      this.page.set(Math.max(1, Math.min(100000, Number(params.get('page')) || 1)));
      this.sortField.set(params.get('sort') || 'create_date');
      this.direction.set(params.get('direction') === 'ascending' ? 'ascending' : 'descending');
      const date = (value: string | null) =>
        value && /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(value + 'T00:00:00') : null;
      const from = date(params.get('created_from')),
        to = date(params.get('created_to'));
      this.state.dateRange.set(from && to ? [from, to] : null);
      if (this.state.allowed()) {
        if (this.state.view() === 4) this.restoreDetail();
        else if (this.state.view() !== 0) void this.state.load();
        else { void this.loadOverview('donation'); void this.loadOverview('pledge'); }
      }
    });
    effect(() => {
      this.sessions.session();
      const allowed = this.state.allowed();
      untracked(() => {
        this.overviewGeneration.donation++;
        this.overviewGeneration.pledge++;
        this.donationOverview.set(null);
        this.pledgeOverview.set(null);
        if (allowed) {
          void this.loadOverview('donation');
          void this.loadOverview('pledge');
          this.restoreDetail();
        }
      });
    });
  }
  listKind(): 'donation' | 'pledge' {
    return this.state.view() === 2
      ? 'pledge'
      : this.state.view() === 3
        ? this.attentionKind()
        : 'donation';
  }
  inventoryFilters(): Record<string, string> {
    const day = (date?: Date) =>
      date
        ? [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, '0'),
            String(date.getDate()).padStart(2, '0'),
          ].join('-')
        : '';
    return {
      page: String(this.page()),
      page_size: '20',
      organization_id: this.organization(),
      search: this.state.search(),
      status: this.state.status(),
      sort: this.sortField(),
      direction: this.direction(),
      attention: String(this.state.view() === 3),
      created_from: day(this.state.dateRange()?.[0]),
      created_to: day(this.state.dateRange()?.[1]),
    };
  }
  async loadOverview(kind: 'donation' | 'pledge'): Promise<void> {
    if (!this.state.allowed()) return;
    const generation = ++this.overviewGeneration[kind];
    const loading = kind === 'donation' ? this.donationLoading : this.pledgeLoading;
    const error = kind === 'donation' ? this.donationError : this.pledgeError;
    const data = kind === 'donation' ? this.donationOverview : this.pledgeOverview;
    loading.set(true);
    error.set('');
    data.set(null);
    try {
      const result = await firstValueFrom(
        this.operations.getGivingOverview(kind, this.organization(), {
          created_from: this.inventoryFilters()['created_from'],
          created_to: this.inventoryFilters()['created_to'],
        }),
      );
      if (generation === this.overviewGeneration[kind] && this.state.allowed()) data.set(result);
    } catch (failure) {
      if (generation === this.overviewGeneration[kind])
        error.set(
          failure instanceof Error ? failure.message : 'Unable to load this summary. Retry.',
        );
    } finally {
      if (generation === this.overviewGeneration[kind]) loading.set(false);
    }
  }
  private restoreDetail(): void {
    const params = this.route.snapshot.queryParamMap;
    const record = params.get('record'),
      kind = params.get('record_kind');
    if (
      this.state.view() === 4 &&
      record &&
      (kind === 'donation' || kind === 'pledge') &&
      this.organization()
    ) {
      void this.state.open(
        {
          record_id: record,
          organization_id: this.organization(),
          kind,
          amount: null,
          paid_amount: null,
          balance_amount: null,
        },
        false,
      );
    }
  }
  private navigate(index = this.state.view()): void {
    const filters = this.inventoryFilters();
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        view: this.viewKeys[index],
        organization: this.organization() || null,
        search: this.state.search() || null,
        status: this.state.status() || null,
        kind: this.attentionKind(),
        page: this.page(),
        sort: this.sortField(),
      direction: this.direction(),
        created_from: filters['created_from'] || null,
        created_to: filters['created_to'] || null,
      },
    });
  }
  selectView(index: number): void {
    if (index === this.state.view()) return;
    this.page.set(1);
    this.navigate(index);
  }
  open(row: GivingRecord): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParamsHandling: 'merge',
      queryParams: {
        view: 'details',
        record: row.record_id,
        record_kind: row.kind,
        organization: row.organization_id,
      },
    });
  }
  browse(value: { kind: 'donation' | 'pledge'; attention?: boolean; status?: string }): void {
    this.state.reset();
    this.state.status.set(value.status || '');
    this.attentionKind.set(value.kind);
    this.page.set(1);
    this.navigate(value.attention ? 3 : value.kind === 'pledge' ? 2 : 1);
  }
  selectOrganization(organizationId: string): void {
    if (!this.state.allowed() || organizationId === this.organization()) return;
    this.organization.set(organizationId);
    this.page.set(1);
    this.state.closeDetails();
    if (this.state.view() === 0) {
      this.refreshOverview();
    } else {
      this.apply();
    }
  }
  refreshOverview(): void {
    this.navigate(0);
    void this.loadOverview('donation');
    void this.loadOverview('pledge');
  }
  apply(): void {
    this.page.set(1);
    this.navigate();
    void this.state.load();
  }
  onSort(event: { requestType?: string; columnName?: string; direction?: string; cancel?: boolean }): void {
    if (event.requestType !== 'sorting') return;
    event.cancel = true;
    this.sortField.set(event.columnName || 'create_date');
    this.direction.set(event.direction === 'Ascending' ? 'ascending' : 'descending');
    this.apply();
  }
  nextPage(delta: number): void {
    this.page.update((value) => value + delta);
    this.navigate();
  }
  @ViewChild('givingGrid') grid?: GridComponent;
  readonly organization = signal(
    inject(ActivatedRoute).snapshot.queryParamMap.get('organization') ?? '',
  );
  readonly status = givingStatus;
  readonly issues = (row: GivingRecord) =>
    row.issues ?? givingAttention(row, this.state.evaluatedAt());
  readonly date = (value: string | undefined, zone: string | undefined) =>
    organizationDate(value, zone?.trim() || 'UTC');
  readonly pledgeDue = (value: string | undefined, zone: string | undefined) =>
    value?.trim() ? this.date(value, zone) : '0';
  readonly compareGridDates = compareGridDates;
  readonly fields = { text: 'label', value: 'value' };
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100] };
  readonly sorting = { columns: [{ field: 'create_date', direction: 'Descending' }] };
  readonly tabs = [
    { text: 'Overview', iconCss: 'bi bi-grid' },
    { text: 'Donations', iconCss: 'bi bi-heart' },
    { text: 'Pledges', iconCss: 'bi bi-calendar-check' },
    { text: 'Needs Attention', iconCss: 'bi bi-exclamation-circle' },
    { text: 'Details', iconCss: 'bi bi-info-circle' },
  ];
  readonly statuses = computed(() => [
    { label: 'All Statuses', value: '' },
    ...Array.from(
      new Set([
        ...(this.listKind() === 'pledge'
          ? ['Incomplete', 'Credit balance', 'No balance', 'Partially paid', 'Outstanding']
          : [
              'Collected report match',
              'Failed payment',
              'success',
              'succeeded',
              'fail',
              'failed',
              'pending',
              'disputed',
              'refunded',
              'Not recorded',
            ]),
        ...this.state.records().map(givingStatus),
      ]),
    )
      .sort()
      .map((value) => ({ label: value, value })),
  ]);
  readonly filtered = computed(() => this.state.records());
  readonly attention = computed(() =>
    this.state.records().filter((row) => this.issues(row).length),
  );
  readonly gridRows = computed(() => this.state.records());
  readonly canManagePledge = computed(() => {
    const session = this.sessions.session();
    const row = this.state.selected();
    return (
      !!session &&
      row?.kind === 'pledge' &&
      !!row.contact_id &&
      !this.state.detailLoading() &&
      organizationIdFor(session) === row.organization_id &&
      (session.accountType === 'organization' ||
        (session.accountType === 'staff' && session.privilege?.['access_crm'] === true))
    );
  });
  reset(): void {
    this.state.reset();
    this.organization.set('');
    this.apply();
  }
  closeDrawer(): void {
    if (this.state.drawer()) this.state.closeDetails();
  }
  export(): void {
    if (this.state.ready())
      void this.grid
        ?.excelExport({ fileName: 'Donations-and-Pledges.xlsx' })
        .catch(() => this.state.error.set('Unable to export records. Please retry.'));
  }
}
