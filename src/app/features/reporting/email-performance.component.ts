import { organizationDate } from '../../shared/ui/organization-date';
import { Component, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import {
  ChartModule,
  CategoryService,
  TooltipService,
  LineSeriesService,
} from '@syncfusion/ej2-angular-charts';
import { organizationDay } from '../../shared/ui/organization-date';
import { Batch } from './communication.model';
import {
  mailStats,
  emailTrends,
  numberLabel,
  rateLabel,
  change,
  pct,
  trackingNote,
  giftTotals,
} from './email-performance';

@Component({
  selector: 'app-email-performance',
  imports: [FormsModule, GridModule, ButtonModule, TextBoxModule, DropDownListModule, ChartModule],
  providers: [SortService, PageService, CategoryService, TooltipService, LineSeriesService],
  templateUrl: './email-performance.component.html',
  styleUrl: './email-performance.component.css',
})
export class EmailPerformanceComponent {
  rows = input.required<Batch[]>();
  prior = input<Batch[]>([]);
  days = input.required<number>();
  start = input.required<string>();
  zone = input.required<string>();
  readonly giftDate = (value: string) => organizationDate(value, this.zone());
  detail = input<Batch | undefined>();
  tab = input('Overview');
  updated = input('');
  pending = input(false);
  open = output<Batch>();
  export = output<void>();
  query = signal('');
  status = signal('');
  issue = signal('');
  mode = signal('Rates');
  copied = signal('');
  count = numberLabel;
  rate = rateLabel;
  trackingNote = trackingNote;
  modes = ['Rates', 'Volume'];
  pageSize = { pageSize: 10, pageSizes: [10, 25, 50] };
  sort = { columns: [{ field: 'time', direction: 'Descending' as const }] };
  stats = computed(() => mailStats(this.detail() ? [this.detail()!] : this.rows()));
  comparison = computed(() => mailStats(this.detail() ? [] : this.prior()));
  cards = computed(() => {
    const s = this.stats(),
      p = this.comparison();
    const kpi = (
      title: string,
      icon: string,
      n: number | null,
      b: number | null,
      points = false,
    ) => ({
      title,
      icon,
      label: n === null ? 'Unavailable' : points ? rateLabel(n) : numberLabel(n),
      delta: change(n, b, points),
    });
    return [
      kpi('Total Sent', 'send', s.sent, p.sent),
      kpi('Delivered', 'envelope', s.delivered, p.delivered),
      kpi('Delivery Rate', 'shield-check', s.deliveryRate, p.deliveryRate, true),
      kpi('Unique Opens', 'people', s.opens, p.opens),
      kpi('Open Rate', 'eye', s.openRate, p.openRate, true),
      kpi('Click Rate', 'cursor-fill', s.clickRate, p.clickRate, true),
    ];
  });
  hasMissing = computed(() => this.cards().some(c => c.label === 'Unavailable'));
  summaries = computed(() => {
    const s = this.stats();
    function group(title: string, denom: number | null, items: [string, number | null, string][]) {
      return {
        title,
        denom,
        items: items.map(([label, n, color]) => ({ label, n, color, rate: pct(n, denom) })),
      };
    }
    return [
      group('Delivery', s.sent, [
        ['Delivered', s.delivered, '#7440b5'],
        ['Bounced', s.bounced, '#dc526a'],
        ['Other', s.other, '#efa12b'],
      ]),
      group('Engagement', s.delivered, [
        ['Opened', s.opens, '#009e94'],
        ['No recorded open', s.unopened, '#e9a333'],
        ['Tracking unavailable', s.unknown, '#9196b3'],
      ]),
    ];
  });
  trend = computed(() => emailTrends(this.rows(), this.start(), this.days(), this.zone()));
  lines = computed(() =>
    this.mode() === 'Rates'
      ? [
          { key: 'openRate', title: 'Open Rate', color: '#7641bc' },
          { key: 'clickRate', title: 'Click Rate', color: '#00988f' },
        ]
      : [
          { key: 'sent', title: 'Sent', color: '#e39b26' },
          { key: 'opens', title: 'Unique Opens', color: '#7641bc' },
          { key: 'clicks', title: 'Unique Clicks', color: '#00988f' },
        ],
  );
  hasTrend = computed(() =>
    this.trend().some((t) =>
      this.mode() === 'Rates' ? t.openRate !== null || t.clickRate !== null : t.sent !== null,
    ),
  );
  health = computed(() => {
    const s = this.stats();
    return [
      { label: 'Bounced', icon: 'x-circle', value: s.bounced },
      { label: 'Failed', icon: 'exclamation-triangle', value: s.failed },
      { label: 'Unsubscribes', icon: 'person-dash', value: s.unsubscribed },
      { label: 'Spam Complaints', icon: 'slash-circle', value: s.complaints },
    ].map((item) => ({ ...item, rate: pct(item.value, s.sent) }));
  });
  giftChange = computed(() => {
    const n = this.stats().donations,
      p = this.comparison().donations;
    return n.code === p.code &&
      [...this.rows(), ...this.prior()].every((b) => b.mail?.gifts != null)
      ? change(n.amount, p.amount)
      : null;
  });
  statuses = computed(() => [...new Set(this.rows().map((b) => b.status))]);
  history = computed(() => {
    const query = this.query().trim().toLowerCase();
    return this.rows()
      .filter((b) => {
        if (this.status() && this.status() !== b.status) return false;
        if (![b.id, b.name, b.schedule].some((s) => s.toLowerCase().includes(query))) return false;
        const m = b.mail;
        switch (this.issue()) {
          case 'Bounced':
            return !!m?.bounced;
          case 'Failed':
            return !!m?.rejected || !!b.failed;
          case 'Unsubscribes':
            return !!m?.unsubscribed;
          case 'Spam Complaints':
            return !!m?.complaints;
          default:
            return true;
        }
      })
      .map((b) => ({
        ...b,
        day: organizationDay(new Date(b.time).toISOString(), this.zone()),
        revenue: giftTotals([b]).label,
        displayId: b.schedule || b.id,
      }));
  });
  selectIssue(label: string) {
    this.status.set('');
    this.query.set('');
    this.issue.set(this.issue() === label ? '' : label);
    this.pageSize = { ...this.pageSize };
    document.getElementById('email-history')?.scrollIntoView({ block: 'nearest' });
  }
  record(event: { rowData?: unknown; target?: Element; row?: unknown }) {
    if (event.target?.closest('button,a')) return;
    const id = (event.rowData as Batch)?.key;
    const b = this.rows().find((row) => row.key === id);
    if (b) this.open.emit(b);
  }
  async copy(event: Event, value: string) {
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      this.copied.set('ID copied.');
    } catch {
      this.copied.set('ID ' + value);
    }
  }
}
