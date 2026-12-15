import { Component, computed, effect, input, output, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, SortService, PageService } from '@syncfusion/ej2-angular-grids';
import {
  ChartModule,
  StackingColumnSeriesService,
  LineSeriesService,
  CategoryService,
  TooltipService,
} from '@syncfusion/ej2-angular-charts';
import { ReportingService } from './reporting.service';
import { Batch, channels } from './communication.model';
import { RouterLink } from '@angular/router';
import {
  Donation,
  aggregate,
  indicators,
  buckets,
  colors,
  display,
  reconcile,
  financialRows,
  revenueQuery,
  previousStart,
  sampleLedger,
} from './revenue-impact';
import { dateAt } from './supporter-engagement';
import { rateLabel, pct, numberLabel } from './email-performance';

@Component({
  selector: 'app-revenue-impact',
  imports: [
    FormsModule,
    ButtonModule,
    DropDownListModule,
    GridModule,
    ChartModule,
    RouterLink,
  ],
  providers: [
    StackingColumnSeriesService,
    LineSeriesService,
    CategoryService,
    TooltipService,
    PageService,
    SortService,
  ],
  templateUrl: './revenue-impact.component.html',
  styleUrl: './revenue-impact.component.css',
})
export class RevenueImpactComponent {
  org = input.required<string>();
  start = input.required<string>();
  days = input.required<number>();
  zone = input.required<string>();
  sample = input.required<boolean>();
  current = input.required<Batch[]>();
  prior = input.required<Batch[]>();
  campaign = input('');
  channel = input('');
  detail = input<Batch>();
  limited = input(false);
  historyParams = input.required<Record<string, string | null>>();
  open = output<Batch>();
  filter = output<string>();
  private reporting = inject(ReportingService);
  ledger = signal<Donation[] | null>(null);
  error = signal('');
  retry = signal(0);
  currencyNotice = signal('');
  currency = signal('');
  mode = signal('Total Revenue');
  modes = ['Total Revenue', 'Attributed Revenue', 'Contribution %'];
  money = (cents: number | null) => display(cents, this.currency());
  rate = rateLabel;
  count = numberLabel;
  percent = pct;
  colors = colors;
  transactionsEnd = computed(() => dateAt(this.start(), this.days() - 1));
  currencies = computed(() => [...new Set((this.ledger() ?? []).map((g) => g.code))].sort());
  scoped = computed(() =>
    (this.ledger() ?? []).filter(
      (g) =>
        g.code === this.currency() &&
        (!this.campaign() ||
          (this.campaign() === '__none__' ? !g.campaign : g.campaign === this.campaign())),
    ),
  );
  gifts = computed(() =>
    this.scoped().filter((g) => g.day >= this.start() && g.day < dateAt(this.start(), this.days())),
  );
  all = computed(() => aggregate(this.gifts(), this.channel()));
  priorTotals = computed(() =>
    aggregate(
      this.scoped().filter((g) => g.day < this.start()),
      this.channel(),
    ),
  );
  complete = computed(
    () =>
      this.sample() ||
      (!!this.ledger() &&
        !this.limited() &&
        !this.scoped().some((g) => g.conflict) &&
        this.prior().every((b) => b.mail?.gifts != null || b.giftKeys != null) &&
        this.current().length > 0 &&
        this.current().every((b) => b.mail?.gifts != null || b.giftKeys != null)),
  );
  verified = computed(() => this.complete() || this.all().count > 0);
  cards = computed(() =>
    indicators(
      this.all(),
      this.priorTotals(),
      this.channel(),
      this.currency(),
      this.verified(),
      this.sample() ||
        (this.complete() &&
          this.prior().length > 0 &&
          this.prior().every((b) => b.mail?.gifts != null || b.giftKeys != null)),
    ),
  );
  byChannel = computed(() =>
    channels
      .map((name, i) => ({
        name,
        icon: ['envelope', 'chat-dots', 'share'][i],
        color: colors[i],
        ...aggregate(this.gifts(), name),
      }))
      .filter((g) => !this.channel() || g.name === this.channel()),
  );
  chart = computed(() => buckets(this.gifts(), this.start(), this.days(), this.channel()));
  series = computed(() => {
    if (this.mode() === 'Contribution %')
      return [{ key: 'share', label: 'Contribution %', color: colors[0] }];
    if (this.mode() === 'Total Revenue' && !this.verified())
      return [{ key: 'Total', label: 'Total donations', color: colors[3] }];
    const lines = channels.map((key, i) => ({
      key,
      label: key === 'Social' ? 'Social Media' : key,
      color: colors[i],
    }));
    return this.mode() === 'Total Revenue'
      ? [{ key: 'Other', label: 'No recorded link', color: colors[3] }, ...lines]
      : lines.filter((l) => !this.channel() || this.channel() === l.key);
  });
  ring = computed(() => {
    let offset = 0;
    const parts = this.byChannel().map((g) => {
      const from = offset;
      offset += pct(g.amount, this.all().amount) ?? 0;
      return g.color + ' ' + from + '% ' + offset + '%';
    });
    return this.all().amount ? 'conic-gradient(' + parts.join(',') + ')' : '#eeeaf7';
  });
  ranked = computed(() => {
    const map = new Map<string, Donation[]>();
    for (const g of this.all().attributed) {
      const key = g.batch!.key;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(g);
    }
    return [...map.values()]
      .map((list) => ({ batch: list[0].batch!, ...aggregate(list, '') }))
      .sort((a, b) => b.amount - a.amount || b.count - a.count);
  });
  transactions = computed(() =>
    this.all()
      .attributed.filter((g) => g.batch?.key === this.detail()?.key)
      .map((g) => ({
        day: g.day,
        name: g.name,
        amount: g.cents,
        reference: g.key.slice(0, 12),
        method: 'Direct · ' + g.batch!.channel,
        status: 'Successful',
      }))
      .sort((a, b) => b.day.localeCompare(a.day)),
  );
  detailStats = computed(() =>
    aggregate(
      this.all().attributed.filter((g) => g.batch?.key === this.detail()?.key),
      '',
    ),
  );
  detailChart = computed(() =>
    buckets(this.detailStats().attributed, this.start(), this.days(), '').filter(
      (t) => t.Amount > 0,
    ),
  );
  constructor() {
    effect((cleanup) => {
      this.retry();
      const org = this.org(),
        start = this.start(),
        zone = this.zone(),
        days = this.days(),
        batches = this.current(),
        prior = this.prior();
      this.error.set('');
      this.currencyNotice.set('');
      this.ledger.set(null);
      if (this.sample()) {
        this.currency.set('USD');
        this.ledger.set(sampleLedger(batches, start, days, zone));
        return;
      }
      const query = revenueQuery(org, previousStart(start, days), dateAt(start, days), zone);
      const sub = this.reporting.runSqlPaged(query).subscribe({
        next: (r) => {
          try {
            if (!Array.isArray(r.data_set)) throw Error();
            const {records, notice} = financialRows(r.data_set);
            this.currencyNotice.set(notice);
            const gifts = reconcile(records, [...batches, ...prior], zone);
            this.currency.set(gifts.find((g) => g.day >= start)?.code ?? gifts[0]?.code ?? '');
            this.ledger.set(gifts);
          } catch (e) {
            this.error.set(
              e instanceof Error && e.message.includes('currency')
                ? e.message
                : 'Donation records could not be reconciled.',
            );
          }
        },
        error: () => this.error.set('Financial reporting is unavailable. Please retry.'),
      });
      cleanup(() => sub.unsubscribe());
    });
  }
}
