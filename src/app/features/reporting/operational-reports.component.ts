import { dateString } from '../../shared/forms/calendar-date';
import { compareGridDates } from '../../shared/ui/grid-date-sort';

import { Component, Input, OnChanges, OnDestroy, inject, signal } from '@angular/core';
import {
  AccumulationChartModule,
  AccumulationDataLabelService,
  AccumulationTooltipService,
  AccumulationLegendService,
  ChartModule,
  CategoryService,
  DateTimeService,
  LegendService,
  LineSeriesService,
  PieSeriesService,
  StackingColumnSeriesService,
  BarSeriesService,
  TooltipService,
} from '@syncfusion/ej2-angular-charts';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { Observable, Subscription, catchError, finalize, forkJoin, map, of } from 'rxjs';
import { ReportingService } from './reporting.service';
import * as queries from './reporting-operational-queries';

export type OperationalReport =
  'donoractivity' | 'channelactivity' | 'segmentation' | 'platformfees' | 'promocodes';
interface ReportResult {
  rows: readonly Record<string, unknown>[];
  failed: boolean;
}
interface ReportSeries {
  field: string;
  label: string;
  type: string;
  color?: string;
  paymentType?: string;
}
interface ReportChart {
  key: string;
  title: string;
  kind: 'pie' | 'cartesian';
  x: string;
  series: ReportSeries[];
  date?: boolean;
}

@Component({
  selector: 'app-operational-reports',
  imports: [AccumulationChartModule, ChartModule, GridModule],
  providers: [
    AccumulationDataLabelService,
    AccumulationTooltipService,
    AccumulationLegendService,
    CategoryService,
    DateTimeService,
    LegendService,
    LineSeriesService,
    PieSeriesService,
    StackingColumnSeriesService,
    BarSeriesService,
    TooltipService,
    PageService,
    SortService,
  ],
  templateUrl: './operational-reports.component.html',
  styleUrl: './operational-reports.component.css',
})
export class OperationalReportsComponent implements OnChanges, OnDestroy {
  readonly compareGridDates = compareGridDates;
  @Input() report: OperationalReport = 'donoractivity';
  @Input() criteria: queries.OperationalReportCriteria | null = null;
  @Input() sampleData = false;
  private readonly service = inject(ReportingService);
  private request?: Subscription;
  readonly results = signal<Record<string, ReportResult>>({});
  readonly loading = signal(false);
  readonly categoryAxis = { valueType: 'Category', labelIntersectAction: 'Rotate45', majorGridLines: { width: 0 } };
  readonly dateAxis = {
    valueType: 'DateTime',
    intervalType: 'Months',
    interval: 1,
    rangePadding: 'Additional',
    labelFormat: 'MMM yy',
    labelIntersectAction: 'Rotate45',
    majorGridLines: { width: 0 },
  };
  readonly chartLegend = { visible: true, position: 'Bottom' };
  readonly tooltip = { enable: true, format: '${point.x}: ${point.y}' };
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
  readonly segments = [
    { code: 'm', field: 'micro', label: 'Micro', range: 'Under $20' },
    { code: 'es', field: 'extrasmall', label: 'Extra Small', range: '$21–$100' },
    { code: 's', field: 'small', label: 'Small', range: '$101–$250' },
    { code: 'ms', field: 'midsize', label: 'Mid Size', range: '$251–$500' },
    { code: 'l', field: 'large', label: 'Large', range: '$501–$1000' },
    { code: 'el', field: 'extralarge', label: 'Extra Large', range: 'Greater than $1000' },
  ];

  ngOnChanges(): void {
    this.request?.unsubscribe();
    this.results.set({});
    if (!this.criteria) return;
    const criteria = this.criteria;
    const sql: Record<string, string> = {};
    if (this.report === 'donoractivity') {
      sql['donors'] = queries.donorSummaryQuery(criteria);
      sql['donations'] = queries.donationSummaryQuery(criteria);
      sql['segmentRetention'] = queries.segmentRetentionQuery(criteria);
      const date = this.sampleData ? new Date() : criteria.endDate;
      sql['forecast'] = queries.donationForecastQuery({
        ...criteria,
        startDate: new Date(date.getFullYear(), date.getMonth(), 1),
        endDate: new Date(date.getFullYear(), date.getMonth() + 5, 1),
      });
    } else if (this.report === 'channelactivity') {
      sql['channels'] = queries.channelShareQuery(criteria);
    } else if (this.report === 'segmentation') {
      sql['segments'] = queries.revenueSegmentationQuery(criteria);
      sql['retention'] = queries.donorRetentionQuery(criteria);
    } else if (this.report === 'platformfees') {
      sql['donorFees'] = queries.donorFeesQuery(criteria);
      sql['organizationFees'] = queries.organizationFeesQuery(criteria);
      sql['participation'] = queries.feeParticipationQuery(criteria);
      sql['fees'] = queries.feeTrendQuery(criteria);
    } else {
      sql['promoSummary'] = queries.promoSummaryQuery(criteria);
      sql['promoRevenue'] = queries.promoRevenueQuery(criteria);
      sql['promoTrend'] = queries.promoTrendQuery(criteria);
    }
    const requests: Record<string, Observable<ReportResult>> = {};
    for (const [name, query] of Object.entries(sql)) {
      requests[name] = this.service.runSql(query, this.sampleData).pipe(
        map((response) => ({ rows: response.data_set ?? [], failed: false })),
        catchError(() => of({ rows: [], failed: true })),
      );
    }
    if (this.report === 'channelactivity') {
      requests['activity'] = this.service
        .getChannelActivities(
          criteria.organizationId,
          dateString(criteria.startDate),
          dateString(criteria.endDate),
          this.sampleData,
        )
        .pipe(
          map((response) => ({ rows: [response], failed: false })),
          catchError(() => of({ rows: [], failed: true })),
        );
    }
    this.loading.set(true);
    this.request = forkJoin(requests)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe((results) => this.results.set(results));
  }

  ngOnDestroy(): void {
    this.request?.unsubscribe();
  }

  state(key: string): string {
    return this.loading()
      ? 'Loading data...'
      : this.results()[key]?.failed
        ? 'Unable to load this report. Apply the filters to retry.'
        : 'No Data Found';
  }

  rows(key: string): readonly Record<string, unknown>[] {
    return this.results()[key]?.rows ?? [];
  }

  hasErrors(): boolean {
    return Object.values(this.results()).some((result) => result.failed);
  }

  seriesData(key: string, paymentType?: string): Record<string, unknown>[] {
    const allRows = this.chartData(key);
    if (!paymentType) return allRows;
    const selected = allRows.filter((row) => row['donationtype'] === paymentType);
    if (!selected.length) return [];
    const dates = new Map(allRows.map((row) => [(row['date'] as Date).getTime(), row['date']]));
    for (const [timestamp, date] of dates) {
      if (!selected.some((row) => (row['date'] as Date).getTime() === timestamp))
        selected.push({ date, totaldonation: 0 });
    }
    return selected.sort(
      (left, right) => (left['date'] as Date).getTime() - (right['date'] as Date).getTime(),
    );
  }

  promoChannelColor(channel: string): string {
    const colors: Record<string, string> = {
      store: '#00bdae', event: '#404041', class: '#357cd2', raffle: '#e56590',
      auction: '#f8b883', donate: '#70ad47', campaign: '#70ad47',
    };
    return colors[channel.toLowerCase()] ?? '#6f42c1';
  }
  promoChannels(): string[] {
    return [...new Set(this.rows('promoTrend').map((row) => String(row['channel'] ?? '')))];
  }

  promoChannelTrend(channel: string): Record<string, unknown>[] {
    return this.chartData('promoTrend').filter((row) => row['channel'] === channel);
  }

  chartSummary(key: string): { label: string; value: string }[] {
    if (key === 'forecast') {
      const rows = this.chartData(key);
      if (!rows.length) return [];
      return [
        { label: 'Recurring', rows: rows.filter((row) => row['donationtype'] === 'recurring') },
        { label: 'Pledge', rows: rows.filter((row) => row['donationtype'] === 'pledge') },
        { label: 'Overall', rows },
      ].flatMap((group) => {
        const amount = group.rows.reduce((total, row) => total + numeric(row['totaldonation']), 0);
        const count = group.rows.filter((row) => numeric(row['totaldonation']) > 0).length;
        const money = (value: number) =>
          new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
        return [
          { label: `${group.label} — Total Donations`, value: money(amount) },
          { label: `${group.label} — Positive forecast periods`, value: String(count) },
          { label: `${group.label} — Average`, value: money(count ? amount / count : 0) },
        ];
      });
    }
    if (key === 'donations')
      return ['onetime', 'recurring', 'pledge'].flatMap((type) =>
        this.chartSummary(`donations-${type}`).map((item) => ({
          ...item,
          label: `${type === 'onetime' ? 'One Time' : type === 'recurring' ? 'Recurring' : 'Pledge'} — ${item.label}`,
        })),
      );
    const rows = this.chartData(key);
    if (!rows.length) return [];
    const total = (field: string) => rows.reduce((sum, row) => sum + numeric(row[field]), 0);
    const money = (value: number) =>
      new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
    if (key === 'donors')
      return [
        { label: 'Total Donors', value: String(total('currentmonthdonors')) },
        { label: 'New Donors', value: String(total('newdonors')) },
      ];
    if (key.startsWith('donations-')) {
      const amount = total('totaldonation');
      const count = total('donationcount');
      return [
        { label: 'Total Donations', value: money(amount) },
        {
          label: 'Donation Count',
          value: String(count),
        },
        { label: 'Average', value: money(count ? amount / count : 0) },
      ];
    }
    if (key === 'retention') {
      const previous = total('prevmonthdonors');
      const rate = previous ? (total('retaineddonors') * 100) / previous : 0;
      return [
        { label: 'Donor Retention Rate', value: rate.toFixed(2) + '%' },
        {
          label: 'Average Monthly Retention',
          value: (total('pctretention') / rows.length).toFixed(2) + '%',
        },
        { label: 'Churn Rate', value: (rate ? 100 - rate : 0).toFixed(2) + '%' },
      ];
    }
    return [];
  }

  chartSummaryGroups(key: string): { title: string; items: { label: string; value: string }[] }[] {
    if (key === 'fees') {
      const rows = this.chartData('fees');
      if (!rows.length) return [];
      const total = (field: string) => rows.reduce((sum, row) => sum + numeric(row[field]), 0);
      const participation = this.results()['participation'];
      const percentage = (field: string) => participation && !participation.failed && participation.rows.length
        ? numeric(participation.rows[0][field]).toFixed(2) + '%' : '—';
      return [
        { title: 'Organization Paid Fees', items: [{ label: '# ' + total('noorgcoveringtrans').toLocaleString('en-US'), value: percentage('coveringorgtranspct') }] },
        { title: 'Donor Paid Fees', items: [{ label: '# ' + total('nodonorcoveringtrans').toLocaleString('en-US'), value: percentage('coveringdonorstranspct') }] },
        { title: 'Total Donations', items: [{ label: '# ' + total('nooftransinmonth').toLocaleString('en-US'), value: '' }] },
      ];
    }
    const summary = this.chartSummary(key);
    if (!summary.length) return [];
    if (key === 'donations') {
      return [
        { type: 'onetime', title: 'One Time' },
        { type: 'recurring', title: 'Recurring' },
        { type: 'pledge', title: 'Pledge' },
      ].map(({ type, title }) => {
        const metrics = this.chartSummary('donations-' + type);
        const value = (label: string) => metrics.find((item) => item.label === label)?.value;
        return {
          title,
          items: [
            { label: '# ' + (value('Donation Count') ?? '0'), value: value('Total Donations') ?? '$0.00' },
            { label: 'Avg', value: value('Average') ?? '$0.00' },
          ],
        };
      });
    }
    if (key === 'forecast') {
      return ['Recurring', 'Pledge', 'Overall'].map((title) => ({
        title,
        items: summary.filter((item) => item.label.startsWith(title + ' — ')).map((item) => ({
          label: item.label.slice(title.length + 3),
          value: item.value,
        })),
      }));
    }
    return summary.map((item) => ({ title: item.label, items: [{ label: item.label, value: item.value }] }));
  }

  chartData(key: string): Record<string, unknown>[] {
    if (key === 'segments') {
      if (!this.rows(key).length) return [];
      return this.segments.map((segment) => ({
        label: segment.label,
        value: numeric(this.rows(key)[0][segment.field]),
      }));
    }
    if (key === 'segmentRetention') {
      if (!this.rows(key).length) return [];
      return this.segments.map((segment) => {
        const row = this.rows(key).find((item) => item['donationcategory'] === segment.code);
        return {
          label: segment.label,
          range: segment.range,
          current: numeric(row?.['currentpctretention']),
          previous: numeric(row?.['midpctretention']),
          change: numeric(row?.['change']),
        };
      });
    }
    if (key === 'channels')
      return this.rows(key).map((row) => ({
        label: String(row['modifiedcampaignlabeltype'] ?? ''),
        value: numeric(row['pctdonation']),
      }));
    if (key === 'promoRevenue')
      return this.rows(key)
        .map((row) => ({ label: row['promocode'], value: numeric(row['promoamount']) }))
        .sort((left, right) => left.value - right.value);
    if (key === 'monthlyActivity') {
      const data = this.rows('activity')[0]?.['monthly_activities'];
      return Array.isArray(data)
        ? data
            .filter((row) => row && typeof row === 'object')
            .map((row) => ({
              // A monthly API bucket is a calendar month, not a UTC timestamp.
              date: /^\d{4}-\d{2}-\d{2}$/.test(String(row.month))
                ? new Date(
                    Number(String(row.month).slice(0, 4)),
                    Number(String(row.month).slice(5, 7)) - 1,
                    Number(String(row.month).slice(8, 10)),
                  )
                : new Date(row.month),
              created: numeric(row.activity?.created_count),
              running: numeric(row.activity?.running_count),
              expired: numeric(row.activity?.expired_count),
            }))
            .filter((row) => Number.isFinite(row.date.getTime()))
        : [];
    }
    const reportKey = key.startsWith('donations-') ? 'donations' : key;
    const paymentType = key.startsWith('donations-') ? key.slice('donations-'.length) : '';
    return this.rows(reportKey)
      .filter((row) => !paymentType || row['donationtype'] === paymentType)
      .filter((row) => {
        const year = numeric(
          row['transactionyear'] ?? row['currentyear'] ?? row['transyear'] ?? row['year'],
        );
        const month = numeric(
          row['transactionmonth'] ?? row['currentmonth'] ?? row['transmonth'] ?? row['month'],
        );
        return (
          Number.isInteger(year) &&
          year >= 1900 &&
          Number.isInteger(month) &&
          month >= 1 &&
          month <= 12
        );
      })
      .map((row) => {
        const converted: Record<string, unknown> = { ...row };
        for (const [field, value] of Object.entries(row)) {
          if (
            typeof value === 'number' ||
            (typeof value === 'string' && value.trim() && Number.isFinite(Number(value)))
          )
            converted[field] = numeric(value);
        }
        const year = numeric(
          row['transactionyear'] ?? row['currentyear'] ?? row['transyear'] ?? row['year'],
        );
        const month = numeric(
          row['transactionmonth'] ?? row['currentmonth'] ?? row['transmonth'] ?? row['month'],
        );
        converted['date'] = new Date(year, month - 1, 1);
        converted['label'] = new Intl.DateTimeFormat('en-US', {
          month: 'short',
          year: '2-digit',
        }).format(converted['date'] as Date);
        return converted;
      })
      .sort((left, right) => (left['date'] as Date).getTime() - (right['date'] as Date).getTime());
  }

  channelSummary(): readonly Record<string, unknown>[] {
    const summary = this.rows('activity')[0]?.['summary'];
    return typeof summary === 'object' && summary !== null ? Object.values(summary) : [];
  }

  charts(): ReportChart[] {
    if (this.report === 'donoractivity')
      return [
        {
          key: 'donors',
          title: 'Donor Summary',
          kind: 'cartesian',
          x: 'date',
          date: true,
          series: [
            {
              field: 'currentmonthdonors',
              label: 'Total Donors',
              type: 'StackingColumn',
              color: '#01b0f1',
            },
            { field: 'newdonors', label: 'New Donors', type: 'StackingColumn', color: '#d31e1e' },
          ],
        },
        {
          key: 'donations',
          title: 'Donations by Transaction Type',
          kind: 'cartesian',
          x: 'date',
          date: true,
          series: [
            {
              field: 'totaldonation',
              label: 'One Time',
              type: 'StackingColumn',
              paymentType: 'onetime',
              color: '#01b0f1',
            },
            {
              field: 'totaldonation',
              label: 'Recurring',
              type: 'StackingColumn',
              paymentType: 'recurring',
              color: '#d31e1e',
            },
            {
              field: 'totaldonation',
              label: 'Pledge',
              type: 'StackingColumn',
              paymentType: 'pledge',
              color: '#6f42c1',
            },
          ],
        },
        {
          key: 'forecast',
          title: 'Recurring And Pledge Forecast',
          kind: 'cartesian',
          x: 'date',
          date: true,
          series: [
            {
              field: 'totaldonation',
              label: 'Recurring',
              type: 'StackingColumn',
              paymentType: 'recurring',
              color: '#01b0f1',
            },
            {
              field: 'totaldonation',
              label: 'Pledge',
              type: 'StackingColumn',
              paymentType: 'pledge',
              color: '#d31e1e',
            },
          ],
        },
        {
          key: 'segmentRetention',
          title: 'Donor Retention By Segmentation',
          kind: 'cartesian',
          x: 'label',
          series: [{ field: 'change', label: 'Change (%)', type: 'Bar' }],
        },
      ];
    if (this.report === 'channelactivity')
      return [
        {
          key: 'channels',
          title: 'Donation Percentage By Channel',
          kind: 'pie',
          x: 'label',
          series: [{ field: 'value', label: 'Donation (%)', type: 'Pie' }],
        },
        {
          key: 'monthlyActivity',
          title: 'Monthly Trend',
          kind: 'cartesian',
          x: 'date',
          date: true,
          series: [
            { field: 'created', label: 'Created', type: 'StackingColumn', color: '#6f42c1' },
            { field: 'running', label: 'Running', type: 'StackingColumn', color: '#ffc107' },
            { field: 'expired', label: 'Expired', type: 'StackingColumn', color: '#01b0f1' },
          ],
        },
      ];
    if (this.report === 'segmentation')
      return [
        {
          key: 'segments',
          title: 'Nonprofits Revenue $ Segmentation Breakdown',
          kind: 'pie',
          x: 'label',
          series: [{ field: 'value', label: 'Donation (%)', type: 'Pie' }],
        },
        {
          key: 'retention',
          title: 'Donor Retention & Donors Compare',
          kind: 'cartesian',
          x: 'date',
          date: true,
          series: [
            {
              field: 'pctretention',
              label: 'Retention (%)',
              type: 'StackingColumn',
              color: '#01b0f1',
            },
          ],
        },
      ];
    if (this.report === 'platformfees')
      return [
        {
          key: 'fees',
          title: 'Platform Fees Trend',
          kind: 'cartesian',
          x: 'date',
          date: true,
          series: [
            {
              field: 'feepaidbyorg',
              label: 'Organization Paid',
              type: 'StackingColumn',
              color: '#01b0f1',
            },
            {
              field: 'feepaidbydonor',
              label: 'Donor Paid',
              type: 'StackingColumn',
              color: '#d31e1e',
            },
          ],
        },
      ];
    return [
      {
        key: 'promoRevenue',
        title: 'Promo Revenue',
        kind: 'cartesian',
        x: 'label',
        series: [{ field: 'value', label: 'Revenue', type: 'Bar' }],
      },
    ];
  }

  cards(): { label: string; value: string; icon: string; tone: string; detail?: string }[] {
    const value = (key: string, field: string, currency = false): string => {
      const result = this.results()[key];
      if (!result || result.failed || !result.rows.length) return '—';
      const amount = numeric(result.rows[0][field]);
      return currency
        ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
        : amount.toLocaleString('en-US', { maximumFractionDigits: 2 });
    };
    const percentage = (key: string, field: string): string => {
      const result = this.results()[key];
      if (!result || result.failed || !result.rows.length) return '—';
      return numeric(result.rows[0][field]).toFixed(2) + '%';
    };
    if (this.report === 'platformfees') {
      const participation = this.results()['participation'];
      const counts = participation && !participation.failed ? participation.rows[0] : undefined;
      const since = this.criteria
        ? this.criteria.startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        : '';
      const donorCount = numeric(counts?.['countdonorcovertrans']);
      const organizationCount = numeric(counts?.['countdonornotcovertrans']);
      const totalCount = numeric(counts?.['totaltransactions']);
      return [
        {
          label: 'Total fees paid by donor', value: value('donorFees', 'feepaidbydonor', true),
          icon: 'bi bi-person-hearts', tone: 'green',
          detail: donorCount > 0 ? donorCount.toLocaleString('en-US') + ' Transactions where Donor covered fees since ' + since : '',
        },
        {
          label: 'Total fees paid by organization', value: value('organizationFees', 'feepaidbyorg', true),
          icon: 'bi bi-people-fill', tone: 'blue',
          detail: organizationCount > 0 ? organizationCount.toLocaleString('en-US') + ' Transactions where Organization covered fees since ' + since : '',
        },
        {
          label: 'Organization Actual platform fee % after factoring donor cover fees',
          value: percentage('participation', 'actualpctpaidbyorg'), icon: 'bi bi-percent', tone: 'blue',
          detail: totalCount > 0 ? totalCount.toLocaleString('en-US') + ' Transactions since ' + since : '',
        },
        {
          label: 'Percentage of Donors that cover fees',
          value: percentage('participation', 'coveringdonorstranspct'), icon: 'bi bi-person-hearts', tone: 'green',
          detail: donorCount > 0 && totalCount > 0 ? donorCount.toLocaleString('en-US') + ' of ' + totalCount.toLocaleString('en-US') + ' Transactions covered fees since ' + since : '',
        },
      ];
    }
    if (this.report === 'promocodes')
      return [
        { label: 'Promo Codes Used', value: value('promoSummary', 'promotransactions'), icon: 'bi bi-ticket-perforated', tone: 'green' },
        { label: 'Promo Codes Discounts', value: value('promoSummary', 'promodiscount', true), icon: 'bi bi-coin', tone: 'blue' },
        { label: 'Revenue Promo Code %', value: percentage('promoSummary', 'pctpromorevenue'), icon: 'bi bi-percent', tone: 'blue' },
        { label: 'Promo Redemption Rate', value: percentage('promoSummary', 'promoredeempct'), icon: 'bi bi-check-circle', tone: 'green' },
      ];
    return [];
  }
}

function numeric(value: unknown): number {
  const result = Number(value);
  return Number.isFinite(result) ? result : 0;
}
