import { Component, input, computed, signal, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ChartModule,
  CategoryService,
  LineSeriesService,
  TooltipService,
} from '@syncfusion/ej2-angular-charts';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { Batch, channels } from './communication.model';
import { stats, indicators, trend, platformSlice } from './channel-performance';
import { numberLabel, rateLabel, pct, change } from './email-performance';
import { revenue } from './communication-overview';
import { organizationDay } from '../../shared/ui/organization-date';

@Component({
  selector: 'app-channel-performance',
  imports: [ChartModule, FormsModule, GridModule, ButtonModule, DropDownListModule, TextBoxModule],
  providers: [CategoryService, LineSeriesService, TooltipService, PageService, SortService],
  templateUrl: './channel-performance.component.html',
  styleUrl: './channel-performance.component.css',
})
export class ChannelPerformanceComponent {
  rows = input.required<Batch[]>();
  previous = input<Batch[]>([]);
  page = input.required<string>();
  start = input.required<string>();
  days = input.required<number>();
  zone = input.required<string>();
  detail = input(false);
  tab = input('Overview');
  updated = input('');
  pending = input(false);
  open = output<Batch>();
  download = output<void>();
  filter = output<string>();
  social = computed(() => this.page() === 'Social');
  channel = computed(() => this.social() || this.page() === 'SMS');
  count = numberLabel;
  rate = rateLabel;
  pct = pct;
  s = computed(() => stats(this.rows(), this.social()));
  prior = computed(() => stats(this.previous(), this.social()));
  cards = computed(() => indicators(this.s(), this.prior(), this.social()));
  hasMissing = computed(() => this.cards().some(c => c.value === 'Unavailable'));
  delta = computed(() => {
    const a = this.s(),
      b = this.prior();
    return a.money.code === b.money.code && !a.partial && !b.partial
      ? change(a.money.value, b.money.value)
      : null;
  });
  split = computed(() => {
    const s = this.s();
    return [
      {
        name: this.social() ? 'Published' : 'Delivered',
        n: s.done,
        color: this.social() ? '#7629bb' : '#00a89e',
      },
      { name: 'Failed', n: s.failed, color: '#e84681' },
      { name: this.social() ? 'Pending' : 'Pending / Other', n: s.other, color: '#aaa9be' },
    ];
  });
  ring = computed(() => {
    const s = this.s();
    if (!s.sent || s.other === null) return '#edeaf5';
    const n = s.success!,
      m = n + (100 * s.failed!) / s.sent;
    return (
      'conic-gradient(' +
      this.split()[0].color +
      ' ' +
      n +
      '%, #e84681 ' +
      n +
      '% ' +
      m +
      '%, #c7c6d5 ' +
      m +
      '%)'
    );
  });
  authorization(rows: Batch[]) {
    const failed = rows.flatMap((b) => b.activity.filter((r) => r['status'] === 'Failed'));
    if (!failed.length || failed.some((r) => !r['issue'])) return null;
    return failed.filter((r) => r['issue'] === 'Authorization issue').length;
  }
  health = computed(() => {
    const s = this.s();
    return [
      { icon: 'x-circle', name: this.social() ? 'Failed Posts' : 'Failed', n: s.failed },
      {
        icon: 'exclamation-triangle',
        name: this.social() ? 'Pending Posts' : 'Pending / Other',
        n: s.other,
      },
      { icon: 'person-dash', name: this.social() ? 'Disconnected Accounts' : 'Opt-outs', n: null },
      {
        icon: 'slash-circle',
        name: this.social() ? 'Authorization Issues' : 'Blocked',
        n: this.social() ? this.authorization(this.rows()) : s.blocked,
      },
    ];
  });
  metric = signal('Both');
  modes = ['Both', 'Engagements', 'Link Clicks'];
  lines = computed(() =>
    this.social()
      ? [
          { key: 'engagements', name: 'Engagements', color: '#7325ba' },
          { key: 'clicks', name: 'Link Clicks', color: '#00a599' },
        ].filter((l) => this.metric() === 'Both' || this.metric() === l.name)
      : [
          { key: 'success', name: 'Delivery Rate', color: '#7325ba' },
          { key: 'clickRate', name: 'Click Rate', color: '#00a599' },
        ],
  );
  points = computed(() =>
    trend(this.rows(), this.start(), this.days(), this.zone(), this.social()).filter(
      (point) => !this.detail() || point.sent !== null,
    ),
  );
  platforms = computed(() =>
    [...new Set(this.rows().flatMap((b) => b.activity.map((p) => String(p['platform']))))].map(
      (name) => ({ name, ...stats(platformSlice(this.rows(), name), true) }),
    ),
  );
  unified = computed(() =>
    channels.map((name, i) => ({
      name,
      color: ['#7325ba', '#00a599', '#e69817'][i],
      data: trend(
        this.rows().filter((b) => b.channel === name),
        this.start(),
        this.days(),
        this.zone(),
        name === 'Social',
      ).map((t) => ({
        label: t.label,
        metric: this.page() === 'revenue' ? t.money.value : t.clicks,
      })),
    })),
  );
  groups = computed(() =>
    channels.map((name) => {
      const list = this.rows().filter((b) => b.channel === name);
      return { name, n: list.length, ...stats(list, name === 'Social') };
    }),
  );
  campaigns = computed(() =>
    [
      ...new Set(
        this.rows()
          .map((b) => b.campaign)
          .filter(Boolean),
      ),
    ]
      .map((name) => ({ name, ...revenue(this.rows().filter((b) => b.campaign === name)) }))
      .sort((a, b) => (b.value ?? 0) - (a.value ?? 0)),
  );
  query = signal('');
  status = signal('');
  issue = signal(-1);
  copied = signal('');
  statuses = computed(() => [...new Set(this.rows().map((b) => b.status))]);
  sort = computed(() => ({
    columns: [
      {
        field: this.page() === 'revenue' && this.s().money.code ? 'value' : 'time',
        direction: 'Descending' as const,
      },
    ],
  }));
  history = computed(() =>
    this.rows()
      .filter(
        (b) =>
          (!this.status() || b.status === this.status()) &&
          [b.id, b.schedule, b.name, b.campaign, b.channel].some((v) =>
            v.toLowerCase().includes(this.query().trim().toLowerCase()),
          ) &&
          (this.issue() < 0 ||
            !![
              b.issues,
              stats([b], this.social()).other,
              null,
              this.social() ? this.authorization([b]) : b.sms?.blocked,
            ][this.issue()]),
      )
      .map((b) => {
        const s = stats([b], this.social());
        return {
          ...b,
          day: organizationDay(new Date(b.time).toISOString(), this.zone()),
          displayId: b.schedule || b.id,
          platforms:
            b.channel === 'Social' ? b.activity.map((p) => p['platform']).join(', ') : b.type,
          impressions: s.impressions,
          engagements: s.engagements,
          revenue: s.money.label,
          value: s.money.value,
          posts: numberLabel(b.delivered) + ' / ' + numberLabel(b.messages),
        };
      }),
  );
  selectIssue(i: number) {
    this.issue.set(this.issue() === i ? -1 : i);
    this.query.set('');
    this.status.set('');
    document.getElementById('channel-history')?.scrollIntoView({ block: 'nearest' });
  }
  async copy(e: Event, id: string) {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(id);
      this.copied.set('ID copied');
    } catch {
      this.copied.set(id);
    }
  }
  record(e: { target?: Element; rowData?: unknown }) {
    if (e.target?.closest('a,button')) return;
    const row = this.rows().find((b) => b.key === (e.rowData as Batch)?.key);
    if (row) this.open.emit(row);
  }
}
