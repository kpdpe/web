import { recurringCount } from './operational-analytics';
import {
  Component,
  Input,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  computed,
  signal,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ChartModule,
  CategoryService,
  LineSeriesService,
  StackingColumnSeriesService,
  ColumnSeriesService,
  LegendService,
  TooltipService,
} from '@syncfusion/ej2-angular-charts';
import { Subscription } from 'rxjs';
import { ReportingService } from './reporting.service';
import { OperationalReportCriteria } from './reporting-operational-queries';
import { RecordRow } from './donor-insights';
import { AnalyticsTableComponent, Col } from './analytics-table.component';
import {
  colors,
  query,
  ledger,
  sum,
  fees,
  knownFees,
  percent,
  pct,
  benefits,
  group,
  segmentation,
  money,
  dollars,
  ring,
  Entry,
  Amount,
} from './operational-analytics';
import { dateString } from '../../shared/forms/calendar-date';
type Card = [string, string, string, string];
type Slice = { name: string; value: Amount };
const total = (items: Entry[]) => sum(items.map((i) => i.value));
const channelFields: Col[] = [
  ['channel', 'Channel'],
  ['amount', 'Revenue', 'C2'],
  ['count', 'Transactions', 'N0'],
  ['avg', 'Average', 'C2'],
  ['share', 'Share', 'P1'],
];
const feeFields: Col[] = [
  ['channel', 'Channel'],
  ['platform', 'Platform', 'C2'],
  ['processing', 'Processing', 'C2'],
  ['total', 'Total fees', 'C2'],
  ['share', 'Share', 'P1'],
];
const promoFields: Col[] = [
  ['code', 'Code'],
  ['count', 'Applications', 'N0'],
  ['discount', 'Discount', 'C2'],
  ['amount', 'Volume', 'C2'],
];
const segmentFields: Col[] = [
  ['segment', 'Segment'],
  ['count', 'Donors', 'N0'],
  ['amount', 'Donations', 'C2'],
  ['avg', 'Avg. per donor', 'C2'],
];
const activitySummaryFields: Col[] = [
  ['channel', 'Channel'],
  ['created', 'Created', 'N0'],
  ['running', 'Open', 'N0'],
  ['expired', 'Closed', 'N0'],
];
const details: Record<string, Col[]> = {
  channelactivity: [
    ['date', 'Date'],
    ['campaign', 'Campaign'],
    ['channel', 'Channel'],
    ['donor', 'Donor'],
    ['email', 'Email'],
    ['type', 'Type'],
    ['amount', 'Amount', 'C2'],
  ],
  platformfees: [
    ['date', 'Date'],
    ['amount', 'Amount', 'C2'],
    ['platform', 'Platform', 'C2'],
    ['processing', 'Processing', 'C2'],
    ['payer', 'Covered by'],
    ['channel', 'Channel'],
    ['covered', 'Covered', 'C2'],
  ],
  segmentation: [
    ['donor', 'Donor'],
    ['segment', 'Segment'],
    ['lifetime', 'Giving to date', 'C2'],
    ['last', 'Last gift'],
    ['amount', 'Period giving', 'C2'],
    ['gifts', 'Gifts', 'N0'],
  ],
  promocodes: [
    ['date', 'Date'],
    ['code', 'Promo code'],
    ['discount', 'Discount', 'C2'],
    ['amount', 'Volume', 'C2'],
    ['channel', 'Channel'],
  ],
};
const titles: Record<string, string> = {
  channelactivity: 'Intake Revenue By Channel',
  platformfees: 'Transaction Fee Details',
  segmentation: 'Donor Segment Details',
  promocodes: 'Application History',
};
@Component({
  selector: 'app-operational-analytics',
  standalone: true,
  imports: [CommonModule, AnalyticsTableComponent, ChartModule],
  providers: [
    CategoryService,
    LineSeriesService,
    StackingColumnSeriesService,
    ColumnSeriesService,
    LegendService,
    TooltipService,
  ],
  templateUrl: './operational-analytics.component.html',
  styleUrl: './operational-analytics.component.css',
})
export class OperationalAnalyticsComponent implements OnChanges, OnDestroy {
  @Input({ required: true }) criteria!: OperationalReportCriteria;
  @Input() report = '';
  @Input() zone = 'UTC';
  @Input() sample = false;
  @Input() channelRows: readonly RecordRow[] = [];
  @Input() busy = false;
  @Input() failed = false;
  readonly source = signal<readonly RecordRow[]>([]);
  readonly loading = signal(false);
  readonly error = signal(false);
  readonly selected = signal('');
  readonly code = signal('');
  readonly colors = colors;
  readonly pct = pct;
  readonly money = money;
  readonly percent = percent;
  readonly sum = sum;
  readonly titles = titles;
  readonly details = details;
  readonly activitySummaryFields = activitySummaryFields;
  readonly activitySummary = signal<readonly RecordRow[]>([]);
  readonly activitySummaryError = signal(false);
  private activityRequest?: Subscription;
  readonly axis = {
    valueType: 'Category',
    labelIntersectAction: 'Rotate45',
    majorGridLines: { width: 0 },
  };
  private readonly api = inject(ReportingService);
  private request?: Subscription;
  readonly context = signal({ report: '', zone: 'UTC', start: '', end: '' });
  ngOnChanges(changes: SimpleChanges) {
    if (changes['report'] || changes['criteria'] || changes['zone'] || changes['sample']) {
      this.request?.unsubscribe();
      this.source.set([]);
      this.error.set(false);
      this.loading.set(false);
      this.selected.set('');
      this.code.set('');
      this.activityRequest?.unsubscribe();
      this.activitySummary.set([]);
      this.activitySummaryError.set(false);
      this.context.set({
        report: this.report,
        zone: this.zone,
        start: dateString(this.criteria.startDate),
        end: dateString(this.criteria.endDate),
      });
      if (this.report !== 'channelactivity') {
        this.loading.set(true);
        this.request = this.api
          .runSqlPaged(query(this.report, this.criteria, this.zone), this.sample, true)
          .subscribe({
            next: (r) => {
              this.source.set(r.data_set ?? []);
              this.loading.set(false);
            },
            error: () => {
              this.error.set(true);
              this.loading.set(false);
            },
          });
      }
    }
    if (this.report === 'channelactivity') {
      this.source.set(this.channelRows);
      if (changes['report'] || changes['criteria'] || changes['sample']) {
        // Channel Activity Summary (Created/Open/Closed per channel, including
        // Class) comes from the subscription summary API, not the SQL ledger.
        this.activityRequest = this.api
          .getChannelActivities(
            this.criteria.organizationId,
            dateString(this.criteria.startDate),
            dateString(this.criteria.endDate),
            this.sample,
          )
          .subscribe({
            next: (response) => {
              const summary = response['summary'];
              const rows =
                typeof summary === 'object' && summary !== null
                  ? Object.values(summary as Record<string, Record<string, unknown>>)
                      .filter((row) => row && typeof row === 'object')
                      .map((row) => ({
                        channel:
                          String(row['capability'] ?? '').toLowerCase() === 'class'
                            ? 'Class'
                            : String(row['capability'] ?? '')
                                .replace(/_/g, ' ')
                                .replace(/\b\w/g, (letter) => letter.toUpperCase()),
                        created: Number(row['created'] ?? 0),
                        running: Number(row['running'] ?? 0),
                        expired: Number(row['expired'] ?? 0),
                      }))
                  : [];
              this.activitySummary.set(rows);
            },
            error: () => this.activitySummaryError.set(true),
          });
      }
    }
  }
  ngOnDestroy() {
    this.request?.unsubscribe();
    this.activityRequest?.unsubscribe();
  }
  readonly ledger = computed(() =>
    ledger(this.source(), this.context().zone, this.context().report === 'channelactivity'),
  );
  readonly channels = computed(() =>
    [...new Set(this.ledger().items.map((i) => i.channel))].sort(),
  );
  readonly codes = computed(() =>
    [...new Set(this.ledger().items.flatMap((i) => benefits(i.row).map((b) => b.code)))].sort(),
  );
  readonly view = computed(() => {
    const { report, zone, start, end } = this.context();
    const data = this.ledger().items.filter(
      (i) => !this.selected() || this.selected() === i.channel,
    );
    const amount = total(data);
    let additional: RecordRow[] = [],
      additionalTitle = '',
      additionalFields: Col[] = [];
    let footer = '';

    const count = data.length;
    const channelGroups = group(data, (r) => r.channel);
    let cards: Card[] = [],
      slices: Slice[] = [],
      ranks: Slice[] = [],
      rows: RecordRow[] = [],
      summary: RecordRow[] = [],
      fields: Col[] = [];
    let feeNotice = '';
    let note = '',
      center = '',
      summaryTitle = '',
      series: string[] = [],
      chartType = 'Line',
      distribution = '',
      rankTitle = '',
      trend = '',
      filter = 'channel',
      filterLabel = 'Channels';
    const months = new Map<string, RecordRow>();
    for (let y = +start.slice(0, 4), m = +start.slice(5, 7); y <= +end.slice(0, 4);) {
      const key = y + '-' + String(m).padStart(2, '0');
      if (key > end.slice(0, 7)) break;
      months.set(key, {
        month: new Date(y, m - 1, 1).toLocaleDateString('en-US', {
          year: '2-digit',
          month: 'short',
        }),
      });
      if (++m > 12) {
        m = 1;
        y++;
      }
    }
    let validTrend = true;
    function add(day: string, index: number, value: Amount) {
      const bucket = months.get(day.slice(0, 7));
      if (!bucket || value === null) {
        validTrend = false;
        return;
      }
      const k = 's' + index;
      bucket[k] = Number(bucket[k] ?? 0) + value;
    }
    if (report === 'channelactivity') {
      cards = [
        ['Total Raised', money(amount), 'coins', 'Successful receipts'],
        ['Transactions', String(count), 'receipt', 'Distinct transactions'],
        [
          'Active Channels',
          String(
            channelGroups.filter((g) => !['Unassigned', 'Multiple channels'].includes(g.name))
              .length,
          ),
          'layers',
          'With recorded activity',
        ],
        [
          'Average Transaction',
          money(count && amount !== null ? Math.round(amount / count) : null),
          'calculator',
          'Total divided by transactions',
        ],
      ];
      distribution = 'Revenue by Channel';
      trend = 'Channel Revenue Trend';
      center = money(amount);
      slices = channelGroups
        .map((g) => ({ name: g.name, value: total(g.items) }))
        .sort((a, b) => (b.value ?? 0) - (a.value ?? 0));
      series = slices.map((g) => g.name);
      const others = series.length > 3 ? series.splice(2) : [];
      if (others.length) series.push('Other channels');
      for (const i of data)
        add(i.day, others.includes(i.channel) ? 2 : series.indexOf(i.channel), i.value);
      footer =
        'Total · ' +
        money(amount) +
        ' · ' +
        count +
        ' transactions · Average ' +
        money(count && amount !== null ? Math.round(amount / count) : null);
      additionalTitle = 'Top donors by channel';
      additionalFields = [
        ['channel', 'Channel'],
        ['donor', 'Donor'],
        ['amount', 'Amount', 'C2'],
      ];
      additional = channelGroups.flatMap((g) =>
        group(
          g.items.filter((i) => i.row['donorKey']),
          (i) => String(i.row['donorKey']),
        )
          .map((d) => ({
            channel: g.name,
            donor: d.items[0].row['donorName'] || 'Name unavailable',
            amount: dollars(total(d.items)),
          }))
          .filter((d) => d.amount !== null)
          .sort((a, b) => b.amount! - a.amount!)
          .slice(0, 5),
      );

      summaryTitle = 'Channel Performance Breakdown';
      fields = channelFields;
      summary = channelGroups.map(({ name, items }) => {
        const v = total(items);
        return {
          channel: name,
          amount: dollars(v),
          count: items.length,
          avg: v === null ? null : v / 100 / items.length,
          share: percent(v, amount),
        };
      });
      rows = data.map(({ row, value, day, channel }) => ({
        date: day,
        channel,
        campaign: row['campaignName'],
        donor: row['donorName'],
        email: row['email'],
        type: row['payType'],
        amount: dollars(value),
      }));
      note =
        (others.length ? 'Other channels includes ' + others.join(', ') + '. ' : '') +
        'Each successful receipt counts once. Multiple channels indicates conflicting attribution. Unassigned and conflicting records are excluded from Active Channels.';
    }
    if (report === 'segmentation') {
      const { donors, levels } = segmentation(data, start, zone);
      const n = donors.filter((d) => d.segment === 'New').length,
        r = donors.filter((d) => d.segment === 'Returning').length;
      cards = [
        ['Total Donors', String(donors.length), 'people', 'Identified in this period'],
        ['New Donors', String(n), 'person-plus', 'First recorded organization gift'],
        ['Returning Donors', String(r), 'arrow-repeat', 'Gave before this period'],
        [
          'Recurring Donors',
          String(recurringCount(data) ?? 'Unavailable'),
          'calendar-check',
          'Recurring payment activity',
        ],
      ];
      distribution = 'Donor Lifecycle Distribution';
      center = donors.length + ' donors';
      summaryTitle = 'Segment Performance';
      fields = segmentFields;
      summary = group(donors, (d) => d.segment).map(({ name, items }) => {
        const value = sum(
          items.map((d) => (d.amount === null ? null : Math.round(d.amount * 100))),
        );
        slices.push({ name, value: items.length });
        return {
          segment: name,
          count: items.length,
          amount: dollars(value),
          avg: value === null ? null : value / 100 / items.length,
        };
      });
      ranks = levels.map((l) => ({ name: l.name, value: l.count }));
      rankTitle = 'Donors by Gift Size';
      additionalTitle = 'Revenue by gift size';
      additionalFields = [
        ['band', 'Gift size'],
        ['people', 'Donors', 'N0'],
        ['amount', 'Donations', 'C2'],
        ['share', 'Revenue share', 'P1'],
      ];
      additional = levels.map((l) => ({
        band: l.name,
        people: l.count,
        amount: dollars(l.value),
        share: percent(l.value, amount),
      }));
      footer = 'Total · ' + donors.length + ' identified donors · ' + money(amount);

      rows = donors;
      filter = 'segment';
      filterLabel = 'Segments';
      note =
        'Only identified donors giving in the selection are included. Recurring donors overlap lifecycle groups. Gift bands use individual gifts and can overlap. Giving to date covers recorded organization history through the end date.';
    }
    if (report === 'platformfees') {
      const list = data.map((i) => ({ ...i, ...fees(i.value === null ? {} : i.row) }));
      additionalTitle = 'Fee participation by month';
      additionalFields = [
        ['month', 'Month'],
        ['donors', 'Donor-covered', 'N0'],
        ['org', 'Organization-paid', 'N0'],
        ['split', 'Split', 'N0'],
        ['count', 'Transactions', 'N0'],
      ];
      additional = group(list, (i) => i.day.slice(0, 7)).map((g) => ({
        month: g.name,
        donors: g.items.filter((i) => i.payer === 'Donor-covered').length,
        org: g.items.filter((i) => i.payer === 'Organization-paid').length,
        split: g.items.filter((i) => i.payer === 'Split').length,
        count: g.items.length,
      }));

      const platform = knownFees(list.map((i) => i.platform));
      const processing = knownFees(list.map((i) => i.processing));
      const covered = knownFees(list.map((i) => i.donor));
      const org = knownFees(list.map((i) => i.org));
      const all = knownFees(list.flatMap((i) => [i.platform, i.processing])).value;
      const incomplete = covered.missing;
      if (incomplete) {
        feeNotice =
          'Partial data · ' +
          incomplete +
          ' of ' +
          count +
          ' transactions have incomplete fee information. Each subtotal includes only known amounts. Coverage requires both fees and the payer amount.';
      }
      function caption(metric: ReturnType<typeof knownFees>, base: Amount, unit: string) {
        if (metric.missing)
          return metric.value === null
            ? 'No recorded amounts'
            : 'Partial · ' + (count - metric.missing) + ' of ' + count + ' transactions';
        const ratio = percent(metric.value, base);
        return ratio === null ? '' : pct(ratio) + ' of ' + unit;
      }
      cards = [
        ['Platform Fees', money(platform.value), 'layers', caption(platform, amount, 'volume')],
        [
          'Processing Fees',
          money(processing.value),
          'credit-card',
          caption(processing, amount, 'volume'),
        ],
        ['Donor-Covered Fees', money(covered.value), 'heart', caption(covered, all, 'fees')],
        ['Organization Fees', money(org.value), 'bank', caption(org, all, 'fees')],
      ];
      distribution = incomplete ? 'Fee Coverage · Complete records only' : 'Fee Coverage';
      center = pct(percent(covered.value, sum([covered.value, org.value])));
      slices = [
        { name: 'Donor-covered', value: covered.value },
        { name: 'Organization-paid', value: org.value },
      ];
      trend = 'Fee Trend';
      chartType = 'StackingColumn';
      series = ['Platform fees', 'Processing fees'];
      list.forEach((i) => {
        add(i.day, 0, i.platform);
        add(i.day, 1, i.processing);
      });
      summaryTitle = 'Fees by Channel';
      footer =
        (platform.missing || processing.missing ? 'Known amounts · ' : 'Total · ') +
        money(platform.value) +
        ' platform · ' +
        money(processing.value) +
        ' processing · ' +
        money(all) +
        ' combined';

      fields = feeFields;
      summary = group(list, (i) => i.channel).map(({ name, items }) => {
        const v = sum(items.map((i) => i.total));
        return {
          channel: name,
          platform: dollars(sum(items.map((i) => i.platform))),
          processing: dollars(sum(items.map((i) => i.processing))),
          total: dollars(v),
          share: platform.missing || processing.missing ? null : percent(v, all),
        };
      });
      rows = list.map((i) => ({
        date: i.day,
        channel: i.channel,
        amount: dollars(i.value),
        platform: dollars(i.platform),
        processing: dollars(i.processing),
        payer: i.payer,
        covered: dollars(i.donor),
      }));
      filter = 'payer';
      filterLabel = 'Fee Types';
      note =
        (platform.missing || processing.missing ? 'Known fees ' : 'Total fees ') +
        money(all) +
        '. Coverage is capped at actual fees on each payment. Extra markup is excluded. ' +
        list.filter((i) => i.payer === 'Split' || i.payer === 'Donor-covered').length +
        ' of ' +
        (count - incomplete) +
        ' complete transactions have recorded fee coverage.';
    }
    if (report === 'promocodes') {
      const used = data
        .map((i) => ({
          ...i,
          codes: benefits(i.row).filter((b) => !this.code() || b.code === this.code()),
        }))
        .filter((i) => i.codes.length);
      const apps = used.flatMap((i) =>
        i.codes.map((b) => ({
          ...b,
          discount: i.value === null ? null : b.discount,
          day: i.day,
          channel: i.channel,
          value: i.value,
        })),
      );
      const codes = group(apps, (r) => r.id);
      const discount = sum(apps.map((a) => a.discount));
      additionalTitle = 'Promo activity by channel and month';
      additionalFields = [
        ['channel', 'Channel'],
        ['month', 'Month'],
        ['count', 'Associated transactions', 'N0'],
        ['volume', 'Volume', 'C2'],
        ['share', 'Volume share', 'P1'],
      ];
      additional = group(data, (i) => i.channel + '|' + i.day.slice(0, 7)).map((g) => {
        const scoped = g.items.filter((i) =>
          benefits(i.row).some((b) => !this.code() || this.code() === b.code),
        );
        return {
          channel: g.items[0].channel,
          month: g.items[0].day.slice(0, 7),
          count: scoped.length,
          volume: dollars(total(scoped)),
          share: percent(total(scoped), total(g.items)),
        };
      });

      cards = [
        ['Codes Used', String(codes.length), 'tag', 'Distinct recorded codes'],
        [
          'Applications',
          String(apps.length),
          'arrow-left-right',
          used.length + ' associated transactions',
        ],
        ['Recorded Discounts', money(discount), 'percent', 'Saved application amounts'],
        [
          'Associated Volume',
          money(total(used)),
          'graph-up',
          pct(percent(total(used), amount)) + ' of selected channel volume',
        ],
      ];
      trend = 'Promo Code Applications';
      chartType = 'Column';
      series = ['Applications'];
      apps.forEach((i) => add(i.day, 0, 1));
      summaryTitle = 'Promo Code Summary';
      fields = promoFields;
      summary = codes
        .map(({ items }) => ({
          code: items[0].code,
          count: items.length,
          discount: dollars(sum(items.map((i) => i.discount))),
          amount: dollars(sum(items.map((i) => i.value))),
        }))
        .sort((a, b) => b.count - a.count);
      ranks = summary.map((r) => ({ name: String(r['code']), value: Number(r['count']) }));
      rankTitle = 'Top Promo Codes';
      rows = apps.map((i) => ({
        date: i.day,
        code: i.code,
        channel: i.channel,
        amount: dollars(i.value),
        discount: dollars(i.discount),
      }));
      note =
        'One application per code and transaction. Codes may share a transaction. Associated volume counts it once. Current code status and separate redemption events are unavailable. Missing discounts are never inferred from transaction amounts.';
    }
    const points = [...months.values()].map((b) => ({
      ...b,
      ...Object.fromEntries(
        series.map((_, i) => [
          's' + i,
          Number(b['s' + i] ?? 0) / (report === 'promocodes' ? 1 : 100),
        ]),
      ),
    }));
    return {
      feeNotice,
      partial: cards.some((c) => c[1] === 'Unavailable'),
      cards,
      additional,
      additionalTitle,
      additionalFields,
      footer,
      slices,
      ranks,
      rows,
      summary,
      fields,
      note,
      center,
      summaryTitle,
      series,
      chartType,
      distribution,
      rankTitle,
      trend,
      filter,
      filterLabel,
      points: validTrend ? points : [],
      ring: ring(slices.map((s) => s.value)),
      base: sum(slices.map((s) => s.value)),
      max: ranks.reduce((m, r) => Math.max(m, r.value ?? 0), 1),
      count,
      missing: data.some((r) => r.value === null),
    };
  });
}
