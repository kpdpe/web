import { ViewChild } from '@angular/core';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { Component, Input, OnChanges, OnDestroy, computed, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  GridModule,
  GridComponent,
  ExcelExportService,
  SortService,
  PageService,
} from '@syncfusion/ej2-angular-grids';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { Subscription } from 'rxjs';
import { ReportingService } from './reporting.service';
import { OperationalReportCriteria, donationForecastQuery } from './reporting-operational-queries';
import { organizationDay } from '../../shared/ui/organization-date';
import { calendarDate } from '../../shared/forms/value-conversion';
import { giftDay, intervals, Interval, types, safeGiftExport } from './campaign-summary';
import {
  received,
  activity,
  baseline,
  historyQuery,
  participation,
  projection,
  RecordRow,
  retention,
  bands,
} from './donor-insights';

@Component({
  selector: 'app-donor-insights',
  standalone: true,
  imports: [CommonModule, GridModule, ButtonModule],
  providers: [SortService, PageService, ExcelExportService],
  templateUrl: './donor-insights.component.html',
  styleUrl: './donor-insights.component.css',
})
export class DonorInsightsComponent implements OnChanges, OnDestroy {
  @Input({ required: true }) criteria!: OperationalReportCriteria;
  @Input() zone = 'UTC';
  @Input() sample = false;
  @Input() busy = false;
  @Input() failed = false;
  @Input() set records(value: readonly RecordRow[]) {
    const paid = received(value);
    this.omitted.set(value.length - paid.length);
    this.rows.set(
      paid.map((r) =>
        r['currency'] && String(r['currency']).trim().toUpperCase() !== 'USD'
          ? { ...r, amount: null }
          : r,
      ),
    );
  }
  readonly omitted = signal(0);
  readonly rows = signal<readonly RecordRow[]>([]);
  readonly unavailableAmounts = computed(() => this.rows().some((r) => r['amount'] == null));
  readonly stats = computed(() => participation(this.rows()));
  readonly modes = intervals;
  readonly mode = signal<Interval>('Auto');
  readonly types = types;
  readonly bands = bands;
  readonly history = signal<readonly RecordRow[] | null>(null);
  readonly forecast = signal<ReturnType<typeof projection>>(null);
  readonly historyBusy = signal(false);
  readonly projecting = signal(false);
  readonly horizon = signal(6);
  readonly search = signal('');
  readonly type = signal('');
  readonly campaign = signal('');
  readonly exporting = signal(false);
  readonly exportError = signal(false);
  readonly range = signal<Date[]>([]);
  prior: Date[] = [];
  private api = inject(ReportingService);
  private lookup?: Subscription;
  private payments?: Subscription;
  readonly trend = computed(() =>
    activity(
      this.rows(),
      this.range(),
      this.mode(),
      new Map(
        (this.history() ?? [])
          .filter((r) => r['donorkey'])
          .map((r) => [String(r['donorkey']), giftDay(r['firstdate'], this.zone)]),
      ),
    ),
  );
  readonly totals = computed(() =>
    this.types.map((_, i) => this.trend()?.bars.reduce((sum, b) => sum + b.money[i], 0) ?? 0),
  );
  readonly filtered = computed(() => {
    const q = this.search().toLowerCase().trim(),
      type = this.type(),
      campaign = this.campaign();
    return this.rows().filter(
      (r) =>
        (!type || r['payType'] === type) &&
        (!campaign || String(r['campaignId'] || r['campaignName'] || 'Unassigned') === campaign) &&
        (!q ||
          [r['donorName'], r['email'], r['campaignName']].some((v) =>
            String(v || '')
              .toLowerCase()
              .includes(q),
          )),
    );
  });
  readonly selected = computed(() => this.stats().groups.find((g) => g.id === this.campaign()));
  readonly segments = computed(() =>
    [-1, ...bands.keys()].map((i) => retention(this.history() ?? [], i)),
  );
  readonly projected = computed(() =>
    [0, 1].map((i) => this.forecast()?.reduce((sum, b) => sum + b.values[i], 0) ?? 0),
  );
  @ViewChild('grid') grid?: GridComponent;
  readonly top = computed(() => {
    const donors = new Map<string, { name: string; cents: number }>();
    for (const row of this.rows()) {
      const key = String(row['donorKey'] || '');
      if (
        !key ||
        String(row['campaignId'] || row['campaignName'] || 'Unassigned') !== this.campaign()
      )
        continue;
      const donor = donors.get(key) ?? {
        name: String(row['donorName'] || 'Name unavailable'),
        cents: 0,
      };
      donor.cents += row['amount'] == null ? NaN : Math.round(Number(row['amount']) * 100);
      donors.set(key, donor);
    }
    return [...donors.values()]
      .filter((d) => Number.isFinite(d.cents))
      .sort((a, b) => b.cents - a.cents)
      .slice(0, 5);
  });
  selectCampaign(id: string) {
    this.campaign.set(this.campaign() === id ? '' : id);
    this.grid?.goToPage(1);
  }
  readonly columns = [
    {
      field: 'transactionDateStr',
      headerText: 'Date',
      width: 125,
      sortComparer: compareGridDates(() => this.grid, 'transactionDateStr'),
    },
    { field: 'campaignName', headerText: 'Campaign', width: 160 },
    { field: 'donorName', headerText: 'Donor Name', width: 165 },
    { field: 'email', headerText: 'Email', width: 210 },
    { field: 'payType', headerText: 'Donation Type', width: 140 },
    {
      field: 'amount',
      headerText: 'Amount',
      width: 125,
      textAlign: 'Right' as const,
      format: 'C2',
    },
  ];
  readonly charts = computed(() => {
    const t = this.trend();
    if (!t) return [];
    const people = t.classified && !!this.history();
    return [
      {
        labels: people ? ['Returning', 'New'] : ['Identified donors'],
        colors: ['#7743b5', '#009b96'],
        bars: t.bars.map((b) => ({ label: b.label, values: people ? b.values : [b.people.size] })),
      },
      {
        labels: types,
        colors: ['#7743b5', '#009b96', '#eba433', '#808698'],
        bars: t.money ? t.bars.map((b) => ({ label: b.label, values: b.money })) : [],
      },
    ];
  });
  readonly projectionChart = computed(() => ({
    labels: ['Recurring', 'Pledge'],
    colors: ['#009b96', '#eba433'],
    bars: this.forecast() ?? [],
  }));
  ngOnChanges(changes: import('@angular/core').SimpleChanges) {
    if (!changes['criteria'] && !changes['sample'] && !changes['zone']) return;
    this.lookup?.unsubscribe();
    this.history.set(null);
    this.historyBusy.set(true);
    this.clear();
    this.range.set([this.criteria.startDate, this.criteria.endDate]);
    this.prior = baseline(this.criteria);
    this.lookup = this.api
      .runSqlPaged(historyQuery(this.criteria, this.zone), this.sample, true)
      .subscribe({
        next: (r) => {
          this.history.set(r.data_set ?? null);
          this.historyBusy.set(false);
        },
        error: () => this.historyBusy.set(false),
      });
    this.loadForecast(this.horizon());
  }
  loadForecast(n: number) {
    this.payments?.unsubscribe();
    this.horizon.set(n);
    this.forecast.set(null);
    this.projecting.set(true);
    const today = calendarDate(organizationDay(new Date().toISOString(), this.zone));
    const start = new Date(today.getFullYear(), today.getMonth(), 1);
    const end = new Date(today.getFullYear(), today.getMonth() + n, 0);
    const source = donationForecastQuery({ ...this.criteria, startDate: start, endDate: end });
    const sql = `SELECT donationtype,transactionmonth,transactionyear,sum(totaldonation) as totaldonation FROM (${source}) scheduled GROUP BY donationtype,transactionmonth,transactionyear`;
    this.payments = this.api.runSql(sql, this.sample).subscribe({
      next: (r) => {
        this.forecast.set(
          r.data_set?.length ? projection(r.data_set, start, n) : r.data_set ? [] : null,
        );
        this.projecting.set(false);
      },
      error: () => this.projecting.set(false),
    });
  }
  ngOnDestroy() {
    this.lookup?.unsubscribe();
    this.payments?.unsubscribe();
  }
  clear() {
    this.search.set('');
    this.type.set('');
    this.campaign.set('');
    this.exportError.set(false);
  }
  sum(values: number[]) {
    return values.reduce((a, b) => a + b, 0);
  }
  scale(bars: { values: number[] }[]) {
    let high = 0,
      low = 0;
    for (const b of bars) {
      high = Math.max(high, this.sum(b.values.filter((v) => v > 0)));
      low = Math.min(low, this.sum(b.values.filter((v) => v < 0)));
    }
    return { high, low, span: high - low || 1 };
  }
  positiveMonths(i: number) {
    return (
      this.forecast()?.filter((b) => (i === 2 ? this.sum(b.values) : b.values[i]) > 0).length || 0
    );
  }
  async download(grid: GridComponent) {
    if (this.unavailableAmounts() || this.exporting() || !this.filtered().length) return;
    this.exporting.set(true);
    this.exportError.set(false);
    try {
      await grid.excelExport({
        fileName: 'Donor Campaign Participation.xlsx',
        exportType: 'AllPages',
        dataSource: this.filtered().map((r) => safeGiftExport(r, true)),
      });
    } catch {
      this.exportError.set(true);
    } finally {
      this.exporting.set(false);
    }
  }
}
