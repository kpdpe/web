import { apiDate, apiTimestamp } from '../../shared/forms/api-date';
import { NgTemplateOutlet } from '@angular/common';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DatePickerModule, DateRangePickerModule } from '@syncfusion/ej2-angular-calendars';
import { NumericTextBoxModule } from '@syncfusion/ej2-angular-inputs';
import {
  AccumulationChartModule,
  PieSeriesService,
  AccumulationTooltipService,
  AccumulationLegendService,
} from '@syncfusion/ej2-angular-charts';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { saveOrganizationPromoCode } from '../../shared/promo-codes/promo-code-api';
import { storeDateToUtc } from '../store/store-date';
import { PromoTransaction, recordedDiscount, redemptionRows } from './promo-dashboard.model';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { DecimalPipe } from '@angular/common';
import { Component, Input, OnInit, output, DestroyRef, computed, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import {
  GridComponent,
  GridModule,
  PageService,
  SortService,
  ExcelExportService,
} from '@syncfusion/ej2-angular-grids';
import {
  ChartModule,
  ColumnSeriesService,
  CategoryService,
  TooltipService,
} from '@syncfusion/ej2-angular-charts';
import { finalize, Subscription } from 'rxjs';
import { PromoDashboardService } from './promo-dashboard.service';
import { PromoSnapshot, promoTotals } from './promo-dashboard.model';
@Component({
  selector: 'app-promo-dashboard',
  imports: [
    NgTemplateOutlet,
    TabModule,
    ReactiveFormsModule,
    DatePickerModule,
    DateRangePickerModule,
    NumericTextBoxModule,
    AccumulationChartModule,
    DecimalPipe,
    ButtonModule,
    DropDownListModule,
    TextBoxModule,
    GridModule,
    ChartModule,
  ],
  providers: [
    PieSeriesService,
    AccumulationTooltipService,
    AccumulationLegendService,
    PageService,
    SortService,
    ExcelExportService,
    ColumnSeriesService,
    CategoryService,
    TooltipService,
  ],
  templateUrl: './promo-dashboard.component.html',
  styleUrl: './promo-dashboard.component.css',
})
export class PromoDashboardComponent implements OnInit {
  private readonly service = inject(PromoDashboardService);
  private readonly destroyRef = inject(DestroyRef);
  private request?: Subscription;
  readonly compareGridDates = compareGridDates;
  readonly benefitGrid = viewChild<GridComponent>('benefitGrid');
  readonly grid = viewChild<GridComponent>('ledger');
  readonly snapshot = signal<PromoSnapshot | null>(null);
  readonly loading = signal(false);
  readonly loadedPages = signal(0);
  readonly error = signal('');
  readonly search = signal('');
  readonly code = signal('');
  readonly currency = signal('UNKNOWN');
  readonly days = signal(0);
  readonly fields = { text: 'label', value: 'value' };
  readonly periods = [0, 30, 90, 365].map((value) => ({
    label: value ? 'Last ' + value + ' days' : 'All time',
    value,
  }));
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
  readonly redeemingOrganization = signal('');
  readonly organizations = computed(() => [
    { label: 'All organizations', value: '' },
    ...Array.from(
      new Map(
        (this.snapshot()?.transactions ?? []).map((row) => [
          row.organization_id,
          { label: row.organization || row.organization_id, value: row.organization_id },
        ]),
      ).values(),
    ),
  ]);
  readonly codes = computed(() => [
    { label: 'All promo codes', value: '' },
    ...(this.snapshot()?.promo_codes ?? []).map((row) => ({ label: row.code, value: row.id })),
  ]);
  readonly usageCount = computed(() => new Set(this.rows().map((row) => row.id)).size);
  readonly organizationCount = computed(
    () => new Set(this.rows().map((row) => row.organization_id)).size,
  );
  readonly currencies = computed(() =>
    [...new Set(this.snapshot()?.transactions.map((row) => row.currency) ?? ['UNKNOWN'])].map(
      (value) => ({ label: value === 'UNKNOWN' ? 'Currency not recorded' : value, value }),
    ),
  );
  readonly rows = computed(() => {
    const start = this.days()
      ? apiTimestamp(this.snapshot()?.as_of ?? '') - this.days() * 86400000
      : -Infinity;
    const search = this.search().trim().toLowerCase();
    return (this.snapshot()?.transactions ?? [])
      .filter(
        (row) =>
          apiTimestamp(row.date) >= start &&
          this.inRange(row.date) &&
          (this.currencies().length <= 1 || row.currency === this.currency()) &&
          (!this.redeemingOrganization() || row.organization_id === this.redeemingOrganization()) &&
          (!this.code() || row.promo_id === this.code()) &&
          (!search ||
            (row.organization + ' ' + row.organization_id + ' ' + row.promo_code + ' ' + row.id)
              .toLowerCase()
              .includes(search)),
      )
      .sort((a, b) => apiTimestamp(b.date) - apiTimestamp(a.date));
  });
  readonly totals = computed(() => promoTotals(this.rows()));
  readonly monthly = computed(() => this.group('month'));
  readonly byCode = computed(() => this.group('code'));
  readonly benefits = computed(() => {
    const now = apiTimestamp(this.snapshot()?.as_of ?? '');
    return (this.snapshot()?.benefits ?? [])
      .filter((row) => !this.code() || row.PromoCodeID === this.code())
      .map((row) => ({
        ...row,
        status: !row.IsActive
          ? 'Inactive'
          : apiTimestamp(row.StartDateUtc) > now
            ? 'Upcoming'
            : apiTimestamp(row.EndDateUtc) <= now
              ? 'Expired'
              : 'Active',
        expiring:
          row.IsActive &&
          apiTimestamp(row.EndDateUtc) > now &&
          apiTimestamp(row.EndDateUtc) <= now + 30 * 86400000
            ? 'Within 30 days'
            : '',
      }));
  });
  readonly activeTab = signal('Overview');
  readonly tabs = ['Overview', 'Redemptions', 'Organizations', 'Analytics'];
  readonly sectionChanged = output<'promo-codes' | 'promo-discounts'>();
  readonly codesPage = signal(false);
  private initialized = false;
  readonly ownerSearch = signal("00000000-0000-0000-0000-000000000000");
  @Input() set section(value: 'promo-codes' | 'promo-discounts') {
    this.codesPage.set(value === 'promo-codes');
    if (value === 'promo-codes') this.activeTab.set('Promo Codes');
    else if (this.activeTab() === 'Promo Codes') this.activeTab.set('Overview');
    this.showCreate.set(false);
    if (this.initialized) this.load();
  }
  readonly range = signal<[Date | null, Date | null]>([null, null]);
  readonly showCreate = signal(false);
  readonly saving = signal(false);
  readonly createError = signal('');
  readonly notice = signal('');
  private readonly api = inject(ApiClientService);
  private readonly sessions = inject(AuthSessionService);
  private readonly builder = inject(FormBuilder);
  readonly createForm = this.builder.nonNullable.group({
    code: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9_-]{3,40}$/)]],
    description: ['', Validators.required],
    target: ['platform_fee', Validators.required],
    percent: [50, [Validators.required, Validators.min(1), Validators.max(100)]],
    duration: [365, [Validators.required, Validators.min(1), Validators.max(36500)]],
    starts: [null as Date | null],
    ends: [null as Date | null],
  });
  readonly targets = [
    { label: 'Platform fee discount', value: 'platform_fee' },
    { label: 'Subscription discount', value: 'subscription' },
  ];
  readonly palette = ['#1769d2', '#3795fb', '#97caff'];
  readonly chartAxis = {
    valueType: 'Category',
    majorGridLines: { width: 0 },
    labelIntersectAction: 'Rotate45',
  };
  readonly chartYAxis = { labelFormat: '{value}', minimum: 0 };
  readonly redemptions = computed(() =>
    redemptionRows(this.rows()).map((row) => ({
      ...row,
      type: this.discountType(row),
      amount: recordedDiscount(row),
      dateLabel: this.formatDate(row.date),
    })),
  );
  readonly successful = computed(() =>
    this.redemptions().filter((row) =>
      ['success', 'paid', 'discounted', 'redeemed', 'completed'].includes(row.status.toLowerCase()),
    ),
  );
  readonly inventory = computed(() =>
    (this.snapshot()?.promo_codes ?? [])
      .filter((code) => !this.code() || code.id === this.code())
      .map((code) => {
        const records = this.successful().filter((row) => row.promo_id === code.id);
        const now = apiTimestamp(this.snapshot()?.as_of ?? '');
        const status =
          code.ends && apiTimestamp(code.ends) <= now
            ? 'Expired'
            : code.starts && apiTimestamp(code.starts) > now
              ? 'Scheduled'
              : code.status === 'active'
                ? 'Active'
                : code.status === 'inactive'
                  ? 'Paused'
                  : 'Unknown';
        return {
          ...code,
          status,
          type: this.typeLabel(code.discount_target),
          terms: code.percent_discount
            ? `${code.percent_discount}%${code.duration_days ? ' for ' + code.duration_days + ' days' : ''}`
            : 'Terms not recorded',
          redemptions: records.length,
          amount: this.sumDiscounts(records),
        };
      })
      .sort(
        (a, b) =>
          (b.amount ?? -1) - (a.amount ?? -1) ||
          b.redemptions - a.redemptions ||
          a.code.localeCompare(b.code),
      ),
  );
  readonly topCodes = computed(() => this.inventory().slice(0, 5));
  readonly activeCodes = computed(
    () => this.inventory().filter((code) => code.status === 'Active').length,
  );
  readonly totalDiscounts = computed(() => this.sumDiscounts(this.successful()));
  readonly monthDiscounts = computed(() => {
    const month = this.monthKey(this.snapshot()?.as_of ?? '');
    return month
      ? this.sumDiscounts(this.successful().filter((row) => this.monthKey(row.date) === month))
      : null;
  });
  readonly organizationStats = computed(() =>
    this.organizations()
      .filter((org) => org.value)
      .map((org) => {
        const rows = this.successful().filter((row) => row.organization_id === org.value);
        return {
          id: org.value,
          name: org.label,
          redemptions: rows.length,
          amount: this.sumDiscounts(rows),
        };
      })
      .filter((org) => org.redemptions > 0)
      .sort((a, b) => (b.amount ?? -1) - (a.amount ?? -1) || b.redemptions - a.redemptions),
  );
  readonly trend = computed(() => {
    const months = new Map<string, PromoTransaction[]>();
    for (const row of this.successful()) {
      const month = this.monthKey(row.date);
      if (month) months.set(month, [...(months.get(month) ?? []), row]);
    }
    return [...months]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([label, rows]) => ({ label, amount: this.sumDiscounts(rows) }))
      .filter((row) => row.amount !== null);
  });
  readonly breakdown = computed(() =>
    ['Subscription discount', 'Platform fee discount', 'Other']
      .map((label) => ({
        label,
        amount: this.sumDiscounts(
          this.successful().filter((row) => this.discountType(row) === label),
        ),
      }))
      .filter((row) => row.amount !== null && row.amount > 0),
  );
  readonly recent = computed(() => this.redemptions().slice(0, 5));
  readonly missingAmounts = computed(
    () =>
      this.successful().filter(
        (row) => recordedDiscount(row) === null || row.currency === 'UNKNOWN',
      ).length,
  );
  selectTab(tab: string): void {
    if (tab === 'Promo Codes') this.sectionChanged.emit('promo-codes');
    this.activeTab.set(tab);
  }
  drillCode(id: string): void {
    this.code.set(id);
    this.sectionChanged.emit('promo-discounts');
    this.activeTab.set('Redemptions');
  }
  drillOrganization(id: string): void {
    this.redeemingOrganization.set(id);
    this.sectionChanged.emit('promo-discounts');
    this.activeTab.set('Redemptions');
  }
  changeRange(event: { startDate?: Date | null; endDate?: Date | null }): void {
    this.range.set([event.startDate ?? null, event.endDate ?? null]);
  }
  inRange(value: string): boolean {
    const [start, end] = this.range();
    if (!start || !end) return true;
    const zone = this.snapshot()?.time_zone;
    if (!zone) return false;
    const next = new Date(end.getFullYear(), end.getMonth(), end.getDate() + 1);
    return (
      apiTimestamp(value) >= apiTimestamp(storeDateToUtc(start, zone)!) &&
      apiTimestamp(value) < apiTimestamp(storeDateToUtc(next, zone)!)
    );
  }
  monthKey(value: string): string {
    const zone = this.snapshot()?.time_zone;
    if (!zone || !value) return '';
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: zone,
        year: 'numeric',
        month: '2-digit',
      }).formatToParts(apiDate(value));
      return (
        parts.find((p) => p.type === 'year')!.value +
        '-' +
        parts.find((p) => p.type === 'month')!.value
      );
    } catch {
      return '';
    }
  }
  typeLabel(target?: string): string {
    return target === 'platform_fee'
      ? 'Platform fee discount'
      : target === 'subscription'
        ? 'Subscription discount'
        : 'Other';
  }
  discountType(row: PromoTransaction): string {
    if (row.record_kind === 'platform_fee' || !row.record_kind) return 'Platform fee discount';
    const code = this.snapshot()?.promo_codes?.find((code) => code.id === row.promo_id);
    return this.typeLabel(code?.discount_target);
  }
  sumDiscounts(rows: readonly PromoTransaction[]): number | null {
    if (this.currency() === 'UNKNOWN') return null;
    const amounts = rows
      .filter((row) => row.currency === this.currency())
      .map(recordedDiscount)
      .filter((value): value is number => value !== null);
    if (rows.length && !amounts.length) return null;
    return amounts.reduce((sum, value) => sum + value, 0);
  }
  money(value: number | null | undefined): string {
    if (value == null || this.currency() === 'UNKNOWN') return '\u2014';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: this.currency(),
      maximumFractionDigits: 2,
    }).format(value);
  }
  async createPromo(): Promise<void> {
    if (this.saving()) return;
    this.createForm.markAllAsTouched();
    if (this.createForm.invalid) {
      this.createError.set(
        'Complete the required fields. Enter a code of 3-40 letters, numbers, underscores or hyphens.',
      );
      return;
    }
    const value = this.createForm.getRawValue();
    const zone = this.snapshot()?.time_zone;
    const actor = this.sessions.session()?.accountId;
    if (!zone || !actor) {
      this.createError.set(
        'An authenticated account and configured organization time zone are required.',
      );
      return;
    }
    if (value.ends && value.starts && value.ends < value.starts) {
      this.createError.set('End date must be on or after start date.');
      return;
    }
    this.saving.set(true);
    this.createError.set('');
    try {
      const { firstValueFrom } = await import('rxjs');
      const owner = '00000000-0000-0000-0000-000000000000';
      await firstValueFrom(
        saveOrganizationPromoCode(this.api, owner, {
          account_id: actor,
          owner_account_id: owner,
          promo_code: {
            organization_id: owner,
            code: value.code.trim(),
            description: value.description.trim(),
            status_state: 'active',
            start_date: storeDateToUtc(value.starts, zone),
            end_date: storeDateToUtc(value.ends, zone),
            usage_type: 'multiple_use',
            code_attributes: {
              promo_code_category:
                value.target === 'platform_fee' ? 'organization' : 'subscription',
              percent_discount: value.percent,
              amount_discount: 0,
              ...(value.target === 'platform_fee'
                ? { discount_target: 'platform_fee', benefit_duration_days: value.duration }
                : {}),
            },
          },
        }),
      );
      this.showCreate.set(false);
      this.notice.set('Promo code created.');
      this.activeTab.set('Promo Codes');
      this.load();
    } catch {
      this.createError.set('Unable to create the promo code. Review the fields and try again.');
    } finally {
      this.saving.set(false);
    }
  }
  ngOnInit(): void {
    this.initialized = true;
    this.load();
  }
  searchOrganization(): void {
    const organizationId = this.ownerSearch().trim();
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(organizationId)) {
      this.error.set('Enter a valid organization ID.');
      return;
    }
    this.ownerSearch.set(organizationId.toLowerCase());
    this.code.set('');
    this.load();
  }
  load(): void {
    this.request?.unsubscribe();
    this.snapshot.set(null);
    this.loading.set(true);
    this.loadedPages.set(0);
    this.error.set('');
    this.request = this.service
      .load((pages) => this.loadedPages.set(pages), this.codesPage(), this.ownerSearch())
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (snapshot) => {
          this.snapshot.set(snapshot);
          this.currency.set(snapshot.transactions[0]?.currency ?? 'UNKNOWN');
        },
        error: () =>
          this.error.set(
            'Promo discount records could not be loaded. Please retry or contact support.',
          ),
      });
  }
  formatDate(value: string): string {
    const zone = this.snapshot()?.time_zone;
    if (!zone) return 'Time zone unavailable';
    try {
      return new Intl.DateTimeFormat('en-US', {
        timeZone: zone,
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(apiDate(value));
    } catch {
      return 'Time zone unavailable';
    }
  }
  private group(kind: 'month' | 'code') {
    const groups = new Map<string, number>();
    for (const row of this.rows()) {
      if (row.status.toLowerCase() !== 'success' || !row.discount_amount) continue;
      let label = row.promo_code;
      if (kind === 'month') {
        const zone = this.snapshot()?.time_zone;
        if (!zone) continue;
        const parts = new Intl.DateTimeFormat('en-US', {
          timeZone: zone,
          year: 'numeric',
          month: '2-digit',
        }).formatToParts(apiDate(row.date));
        label =
          parts.find((part) => part.type === 'year')!.value +
          '-' +
          parts.find((part) => part.type === 'month')!.value;
      }
      groups.set(label, (groups.get(label) ?? 0) + row.discount_amount);
    }
    return [...groups]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([label, amount]) => ({ label, amount }));
  }
  async export(): Promise<void> {
    try {
      await this.grid()?.excelExport({ fileName: 'Platform Promo Discounts.xlsx' });
    } catch {
      this.error.set('Unable to export. Please retry.');
    }
  }
}
