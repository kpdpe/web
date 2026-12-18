import { displayZone } from '../../shared/ui/organization-date';
import { CurrencyPipe, DecimalPipe, PercentPipe } from '@angular/common';
import {
  Component,
  DestroyRef,
  OnInit,
  computed,
  inject,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize, Subscription } from 'rxjs';
import { OperationsService } from './operations.service';
import { CommissionSnapshot } from './commission-dashboard.api';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridComponent, GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import {
  ChartModule,
  CategoryService,
  LegendService,
  LineSeriesService,
  TooltipService,
} from '@syncfusion/ej2-angular-charts';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import {
  COMMISSION_STATUSES,
  CommissionAttention,
  CommissionFilters,
  CommissionStatus,
  PlatformCommission,
  SAMPLE_AS_OF,
  SAMPLE_TIME_ZONE,
  commissionCsv,
  commissionPartners,
  commissionTotal,
  filterCommissions,
  sampleCommissions,
  isEarned,
  needsAttention,
} from './commission-dashboard.model';

@Component({
  selector: 'app-commission-dashboard',
  imports: [
    CurrencyPipe,
    DecimalPipe,
    PercentPipe,
    ButtonModule,
    DropDownListModule,
    GridModule,
    TextBoxModule,
    DialogModule,
    ChartModule,
  ],
  providers: [
    PageService,
    SortService,
    LineSeriesService,
    CategoryService,
    LegendService,
    TooltipService,
  ],
  templateUrl: './commission-dashboard.component.html',
  styleUrl: './commission-dashboard.component.css',
})
export class CommissionDashboardComponent implements OnInit {
  private readonly operations = inject(OperationsService);
  private readonly destroyRef = inject(DestroyRef);
  private request?: Subscription;
  readonly snapshot = signal<CommissionSnapshot | null>(null);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly managePrograms = output<void>();
  readonly ledger = viewChild<GridComponent>('ledger');
  readonly compareGridDates = compareGridDates;
  readonly sampleMode = signal(false);
  readonly filters = signal<CommissionFilters>({
    days: 30,
    program: '',
    referrerType: '',
    status: '',
    search: '',
    attention: null,
    currency: 'USD',
  });
  readonly dialog = signal<'payouts' | 'policy' | 'details' | null>(null);
  readonly selectedCommission = signal<PlatformCommission | null>(null);
  readonly showAllPartners = signal(false);
  readonly exportMessage = signal('');
  private readonly samples = sampleCommissions();
  readonly sourceRows = computed(() =>
    this.sampleMode() ? this.samples : (this.snapshot()?.rows ?? []),
  );
  readonly ready = computed(() => this.sampleMode() || !!this.snapshot());
  readonly asOf = computed(() =>
    this.sampleMode() ? SAMPLE_AS_OF : (this.snapshot()?.asOf ?? new Date()),
  );
  readonly timeZone = computed(() =>
    this.sampleMode() ? SAMPLE_TIME_ZONE : displayZone(this.snapshot()?.timeZone),
  );
  readonly currency = computed(() => this.filters().currency || 'USD');
  readonly moneyFormat = computed(() => ({ format: 'C2', currency: this.currency() }));
  readonly currencyOptions = computed(() =>
    [...new Set(this.sourceRows().map((row) => row.currency))]
      .sort()
      .map((value) => ({ label: value === 'XXX' ? 'Unspecified currency' : value, value })),
  );
  readonly policies = computed(() =>
    (this.snapshot()?.policies ?? []).filter(
      (policy) => !this.filters().program || policy.program_id === this.filters().program,
    ),
  );
  readonly optionFields = { text: 'label', value: 'value' };
  readonly dateOptions = [
    { label: 'Last 30 days', value: 30 },
    { label: 'Last 60 days', value: 60 },
    { label: 'Last 90 days', value: 90 },
  ];
  readonly programOptions = computed(() => [
    { label: 'All Programs', value: '' },
    ...[...new Map(this.sourceRows().map((row) => [row.programId, row.program])).entries()]
      .filter(([id]) => !!id)
      .map(([value, label]) => ({ label, value })),
  ]);
  readonly typeOptions = [
    { label: 'All Referrer Types', value: '' },
    { label: 'Organization', value: 'Organization' },
    { label: 'Individual', value: 'Individual' },
    { label: 'Unknown', value: 'Unknown' },
  ];
  readonly statusOptions = computed(() => [
    { label: 'All Statuses', value: '' },
    ...[...new Set([...COMMISSION_STATUSES, ...this.sourceRows().map((row) => row.status)])].map(
      (value) => ({ label: value, value }),
    ),
  ]);
  readonly pageSettings = { pageSize: 5, pageSizes: [5, 10, 20, 50] };
  readonly sortSettings = { columns: [{ field: 'releaseAt', direction: 'Descending' as const }] };
  readonly trendAxis = { valueType: 'Category' as const, majorGridLines: { width: 0 } };
  readonly amountAxis = computed(() => ({ title: this.currency(), minimum: 0 }));
  readonly trendLegend = { visible: true, position: 'Top' as const, alignment: 'Far' as const };
  readonly marker = { visible: true, width: 5, height: 5 };
  readonly rows = computed(() => filterCommissions(this.sourceRows(), this.filters(), this.asOf()));
  readonly previousRows = computed(() =>
    filterCommissions(this.sourceRows(), this.filters(), this.asOf(), true),
  );
  readonly cards = computed(() => {
    const rows = this.rows();
    const previous = this.previousRows();
    const definitions: { label: string; status?: CommissionStatus; icon: string; tone: string }[] =
      [
        { label: 'Total Earned', icon: 'bi-currency-dollar', tone: 'total' },
        { label: 'Pending', status: 'Pending', icon: 'bi-clock', tone: 'pending' },
        { label: 'Available', status: 'Available', icon: 'bi-database', tone: 'available' },
        { label: 'Payable', status: 'Payable', icon: 'bi-calendar-check', tone: 'payable' },
        { label: 'Paid', status: 'Paid', icon: 'bi-check-lg', tone: 'paid' },
        { label: 'Active Referrers', icon: 'bi-people-fill', tone: 'referrers' },
      ];
    return definitions.map((definition) => {
      const count = definition.tone === 'referrers';
      const value = count
        ? new Set(rows.filter(isEarned).map((row) => row.referrerId)).size
        : commissionTotal(rows, definition.status);
      const before = count
        ? new Set(previous.filter(isEarned).map((row) => row.referrerId)).size
        : commissionTotal(previous, definition.status);
      return { ...definition, value, count, change: before ? (value - before) / before : null };
    });
  });
  readonly lifecycle = computed(() =>
    [
      ...new Set([
        ...COMMISSION_STATUSES,
        ...this.rows()
          .filter(isEarned)
          .map((row) => row.status),
      ]),
    ].map((status) => ({
      status,
      tone: status.toLowerCase(),
      amount: commissionTotal(this.rows(), status),
      share: commissionTotal(this.rows())
        ? commissionTotal(this.rows(), status) / commissionTotal(this.rows())
        : 0,
    })),
  );
  readonly actions = computed(() => {
    // Keep all attention categories discoverable while one is selected.
    const rows = filterCommissions(
      this.sourceRows(),
      { ...this.filters(), attention: null },
      this.asOf(),
    );
    return [
      { key: 'verification' as const, label: 'verification holds', tone: 'danger' },
      { key: 'failed' as const, label: 'failed payouts', tone: 'danger' },
      { key: 'release' as const, label: 'commissions nearing release', tone: 'warning' },
    ].map((action) => ({
      ...action,
      count:
        action.key === 'failed'
          ? new Set(
              rows
                .filter((row) => needsAttention(row, action.key))
                .map((row) => row.redemptionId || row.id),
            ).size
          : rows.filter((row) => needsAttention(row, action.key)).length,
    }));
  });
  readonly partners = computed(() =>
    commissionPartners(this.rows()).slice(0, this.showAllPartners() ? undefined : 3),
  );
  readonly payouts = computed(() =>
    this.rows().filter(
      (row) =>
        ['Payable', 'Redeemed', 'Approved'].includes(row.status) || needsAttention(row, 'failed'),
    ),
  );
  readonly needsAttention = needsAttention;
  readonly trends = computed(() => {
    const start = this.asOf().getTime() - this.filters().days * 86_400_000;
    const rows = this.rows();
    return Array.from({ length: 11 }, (_, index) => {
      const instant = start + (index * (this.asOf().getTime() - start)) / 10;
      const earned = commissionTotal(rows.filter((row) => row.earnedAt.getTime() <= instant));
      const paid = commissionTotal(
        rows.filter((row) => row.paidAt && row.paidAt.getTime() <= instant),
      );
      return {
        date: this.timeZone()
          ? new Intl.DateTimeFormat('en-US', {
              timeZone: this.timeZone(),
              month: 'short',
              day: 'numeric',
            }).format(instant)
          : `Day ${Math.round((index * this.filters().days) / 10)}`,
        earned,
        paid,
        outstanding: Math.round((earned - paid) * 100) / 100,
      };
    });
  });
  readonly dialogTitle = computed(() =>
    this.dialog() === 'payouts'
      ? 'Review Payouts'
      : this.dialog() === 'policy'
        ? 'Referral Commission Policy'
        : 'Commission Details',
  );

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.request?.unsubscribe();
    this.sampleMode.set(false);
    this.snapshot.set(null);
    this.loading.set(true);
    this.error.set('');
    this.request = this.operations
      .getPlatformCommissions()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (snapshot) => {
          this.snapshot.set(snapshot);
          const currencies = [...new Set(snapshot.rows.map((row) => row.currency))];
          this.filters.update((filters) => ({
            ...filters,
            currency: currencies.includes(filters.currency || '')
              ? filters.currency
              : currencies[0] || 'USD',
          }));
        },
        error: (error) =>
          this.error.set(
            error?.status === 403
              ? 'Platform financial Operations access is required.'
              : 'Unable to load platform commissions. Refresh live data to try again.',
          ),
      });
  }

  setFilter<K extends keyof CommissionFilters>(key: K, value: CommissionFilters[K]): void {
    this.filters.update((filters) => ({ ...filters, [key]: value }));
    this.exportMessage.set('');
    this.ledger()?.goToPage(1);
  }

  toggleSample(): void {
    this.request?.unsubscribe();
    this.sampleMode.update((value) => !value);
    this.resetFilters();
    this.dialog.set(null);
    if (!this.sampleMode()) this.load();
  }

  resetFilters(): void {
    this.filters.set({
      days: 30,
      program: '',
      referrerType: '',
      status: '',
      search: '',
      attention: null,
      currency: this.sampleMode() ? 'USD' : this.currency(),
    });
    this.exportMessage.set('');
    this.ledger()?.goToPage(1);
  }

  filterAttention(attention: CommissionAttention): void {
    this.setFilter('attention', this.filters().attention === attention ? null : attention);
  }

  details(row: PlatformCommission): void {
    this.selectedCommission.set(row);
    this.dialog.set('details');
  }

  formatDate(value: Date | null): string {
    return !value
      ? '—'
      : !this.timeZone()
        ? 'Time zone not configured'
        : new Intl.DateTimeFormat('en-US', {
            timeZone: this.timeZone(),
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          }).format(value);
  }

  exportCsv(): void {
    if (!this.ready() || !this.rows().length) return;
    const url = URL.createObjectURL(
      new Blob([commissionCsv(this.rows(), this.sampleMode())], {
        type: 'text/csv;charset=utf-8;',
      }),
    );
    const link = document.createElement('a');
    link.href = url;
    link.download = `${this.sampleMode() ? 'sample-' : ''}referral-commissions-${this.currency()}.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 0);
    this.exportMessage.set(
      `Exported ${this.rows().length} ${this.sampleMode() ? 'sample ' : ''}commissions matching your filters.`,
    );
  }
}
