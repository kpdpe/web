import { RevenueImpactComponent } from './revenue-impact.component';
import { sampleSends } from './revenue-impact';
import { SupporterEngagementComponent } from './supporter-engagement.component';
import { ChannelPerformanceComponent } from './channel-performance.component';
import {
  deduplicateMail,
  channelSample,
  publication,
  platformSlice,
  platformName,
} from './channel-performance';
import { EmailPerformanceComponent } from './email-performance.component';
import { describeType, measured, sampleEmail, MailEvidence } from './email-performance';
import {
  activityBuckets,
  overviewCards,
  palette,
  revenue,
  revenueSplit,
} from './communication-overview';

import {
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DateRangePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { GridModule } from '@syncfusion/ej2-angular-grids';
import { ChartModule } from '@syncfusion/ej2-angular-charts';
import { organizationDay } from '../../shared/ui/organization-date';
import { storeDateToUtc } from '../store/store-date';
import { Batch, Row, channels, csv, pages, samples } from './communication.model';
import { CommunicationService } from './communication.service';

@Component({
  selector: 'app-communication',
  imports: [
    RevenueImpactComponent,
    SupporterEngagementComponent,
    ChannelPerformanceComponent,
    EmailPerformanceComponent,
    FormsModule,
    RouterLink,
    ButtonModule,
    DateRangePickerModule,
    DropDownListModule,
    TextBoxModule,
    GridModule,
    ChartModule,
  ],
  templateUrl: './communication.component.html',
  styleUrl: './communication.component.css',
})
export class CommunicationComponent {
  platformName = platformName;
  platforms = computed(() => [
    ...new Set(
      this.data()
        .filter((b) => b.channel === 'Social')
        .flatMap((b) => b.activity.map((p) => platformName(p['platform']))),
    ),
  ]);
  revenuePage = computed(() => this.page() === 'revenue');
  people = computed(() => this.page() === 'engagement');
  multi = computed(() => !this.emailMode() && this.page() !== 'overview');
  emailMode = computed(() => this.page() === 'Email');
  updated = signal('');
  filteredPrior = computed(() => {
    const f = this.applied();
    return this.comparisonReady()
      ? (this.page() === 'Social'
          ? platformSlice(this.previous(), f.type)
          : this.previous()
        ).filter(
          (b) =>
            (!this.fixed() || b.channel === this.fixed()) &&
            (!f.channel || b.channel === f.channel) &&
            (!f.campaign || b.campaign === f.campaign) &&
            (this.page() === 'Social' || !f.type || b.type === f.type),
        )
      : [];
  });
  drill(value: string) {
    if (this.page() === 'Social') this.type = value;
    else if (value.startsWith('campaign/')) this.campaign = value.slice(9);
    else this.channel = value;
    this.applied.set({ campaign: this.campaign, channel: this.channel, type: this.type });
  }
  socialDetail = computed(() => {
    const b = this.selected();
    return b?.channel === 'Social' ? publication(b, this.activity(), this.social()) : undefined;
  });
  private lastScroll = 0;
  openExecution(b: Batch) {
    this.lastScroll = window.scrollY;
    this.navigate(this.page(), b.key);
    window.scrollTo(0, 0);
  }
  backToReport() {
    this.navigate(this.page());
    setTimeout(() => window.scrollTo(0, this.lastScroll), 100);
  }
  overview = computed(() => this.page() === 'overview' && !this.batch());
  palette = palette;
  period = 'Last 30 Days';

  periods = [
    'Last 7 Days',
    'Last 30 Days',
    'Last 60 Days',
    'Last 90 Days',
    'Last 6 Months',
    'This Month',
    'Last Month',
    'This Year',
    'Last Year',
    'Custom Range',
  ];
  periodStart = signal('');
  dayCount = signal(30);
  previous = signal<Batch[]>([]);
  comparisonReady = signal(false);
  setPeriod(period: string) {
    this.period = period;
    if (!period || period === 'Custom Range') return;
    const end = new Date(organizationDay(new Date().toISOString(), this.zone()) + 'T00:00:00');
    const start = new Date(end);
    if (period === 'Last 6 Months') start.setMonth(start.getMonth() - 5, 1);
    else if (period === 'This Month') start.setDate(1);
    else if (period === 'Last Month') {
      end.setDate(0);
      start.setTime(end.getTime());
      start.setDate(1);
    } else if (period === 'This Year') start.setMonth(0, 1);
    else if (period === 'Last Year') {
      end.setMonth(0, 0);
      start.setFullYear(end.getFullYear(), 0, 1);
    } else start.setDate(start.getDate() + 1 - Number(period.split(' ')[1]));
    this.range = [start, end];
  }
  summary = computed(() => {
    const f = this.applied();
    const prior = this.previous().filter(
      (b) =>
        (!f.channel || b.channel === f.channel) &&
        (this.page() === 'Social' || !f.type || b.type === f.type) &&
        (!f.campaign || b.campaign === f.campaign),
    );
    return overviewCards(this.rows(), prior, this.dayCount(), this.comparisonReady());
  });
  activitySeries = computed(() =>
    activityBuckets(this.rows(), this.periodStart(), this.dayCount(), this.zone()),
  );
  tick = computed(() =>
    Math.max(
      1,
      Math.ceil(
        Math.max(...this.activitySeries().map((b) => Math.max(b.Email, b.SMS, b.Social))) / 5,
      ),
    ),
  );
  distribution = computed(() => revenueSplit(this.rows()));
  recent = computed(() =>
    this.rows()
      .slice(0, 3)
      .map((b) => {
        const percent =
          b.delivered !== null && b.messages && b.delivered <= b.messages
            ? ' (' + ((100 * b.delivered) / b.messages).toFixed(1) + '%)'
            : '';
        const partial = /partial/i.test(b.status);
        return {
          ...b,
          symbol: palette[channels.indexOf(b.channel)],
          sentLabel: b.messages?.toLocaleString('en-US') ?? '—',
          deliveryLabel: b.delivered === null ? '—' : b.delivered.toLocaleString('en-US') + percent,
          revenue: revenue([b]).label,
          statusLabel: partial ? 'Partial' : b.status.replaceAll('_', ' '),
          tone: /^(completed|delivered|published)$/i.test(b.status)
            ? 'positive'
            : partial || /issues/i.test(b.status)
              ? 'warning'
              : /fail/i.test(b.status)
                ? 'negative'
                : '',
        };
      }),
  );
  reportParams(page: string, batch: string | null = null) {
    return {
      crm: page,
      batch,
      crmFrom: this.appliedDays[0],
      crmTo: this.appliedDays[1],
      crmSample: this.sample() ? '1' : null,
    };
  }
  org = input.required<string>();
  campaignNames = input<readonly { qrcode_id?: unknown; campaign?: unknown }[]>([]);
  campaignOptions = computed(() =>
    this.campaigns().map((id) => ({
      id,
      name:
        id === '__none__'
          ? 'No Associated Campaign'
          : this.sample()
            ? id
            : String(this.campaignNames().find((c) => c.qrcode_id === id)?.campaign || id),
    })),
  );
  measuring = signal(false);
  zone = input.required<string>();
  sample = input.required<boolean>();
  delegated = input.required<boolean>();
  page = input.required<string>();
  batch = input('');
  legacy = output<string>();
  private api = inject(CommunicationService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  title = computed(() => pages.find((p) => p[0] === this.page())?.[1]);
  fixed = computed(() => (channels.includes(this.page()) ? this.page() : ''));
  channels = channels;

  range: Date[] = [];
  private appliedDays: string[] = [];
  campaign = '';
  channel = '';
  type = '';
  status = signal('');
  search = signal('');
  applied = signal({ campaign: '', channel: '', type: '' });
  data = signal<Batch[]>([]);
  busy = signal(false);
  warnings = signal<string[]>([]);
  tab = signal('Overview');
  activity = signal<Row[]>([]);
  detailError = signal('');
  cursor = signal('');
  loading = signal(false);
  body = signal('');
  social = signal<Row | undefined>(undefined);
  private revision = 0;
  private detailRevision = 0;
  campaigns = computed(() => [
    ...new Set([
      ...this.options('campaign'),
      ...(this.revenuePage() && !this.sample() ? ['__none__'] : []),
      ...(!this.sample()
        ? this.campaignNames()
            .map((c) => String(c.qrcode_id || ''))
            .filter(Boolean)
        : []),
    ]),
  ]);
  types = computed(() =>
    this.emailMode()
      ? [...new Set(['Ad Hoc', 'Scheduled', 'Automatic', ...this.options('type')])]
      : this.options('type'),
  );
  statuses = computed(() => this.options('status'));
  options(key: 'campaign' | 'type' | 'status') {
    return [
      ...new Set(
        this.data()
          .map((b) => b[key])
          .filter(Boolean),
      ),
    ].sort();
  }
  rows = computed(() => {
    const f = this.applied(),
      q = this.page() === 'history' ? this.search().trim().toLowerCase() : '',
      ch = this.fixed() || f.channel;
    const base = this.page() === 'Social' ? platformSlice(this.data(), f.type) : this.data();
    return base.filter(
      (b) =>
        (!ch || b.channel === ch) &&
        (!f.campaign || b.campaign === f.campaign) &&
        (this.page() === 'Social' || !f.type || b.type === f.type) &&
        (this.page() !== 'history' || !this.status() || b.status === this.status()) &&
        [b.name, b.id, b.schedule].some((s) => s.toLowerCase().includes(q)),
    );
  });
  private detailKey = computed(() => this.selected()?.key);
  selected = computed(() =>
    (this.revenuePage() ? [...this.data(), ...this.previous()] : this.data()).find(
      (b) => b.key === this.batch(),
    ),
  );
  scope = computed(() => {
    const b = this.selected();
    return b ? [b] : this.rows();
  });
  recipientQuery = signal('');
  recipientFilter = signal('');
  smsStatuses = computed(() => [
    ...new Set(
      this.activity()
        .map((r) => String(r['status'] || ''))
        .filter(Boolean),
    ),
  ]);
  recipientOptions = [
    'Delivered',
    'Opened',
    'No Recorded Open',
    'Clicked',
    'Bounced',
    'Failed',
    'Pending',
    'Spam Complaints',
  ];
  sentDate(b: Batch) {
    return new Date(b.time).toLocaleString('en-US', { timeZone: this.zone() });
  }
  visibleRecipients = computed(() => {
    if (this.selected()?.channel === 'Social') return this.socialDetail()?.activity ?? [];
    if (this.selected()?.channel === 'SMS')
      return this.activity().filter(
        (r) =>
          String(r['id'] ?? '')
            .toLowerCase()
            .includes((this.recipientQuery() || '').toLowerCase()) &&
          (!this.recipientFilter() ||
            String(r['status']).toLowerCase() === this.recipientFilter().toLowerCase()),
      );
    if (this.selected()?.channel !== 'Email') return this.activity();
    const q = this.recipientQuery().trim().toLowerCase();
    return this.activity().filter((r) => {
      if (q && !String(r['delivery_id']).toLowerCase().includes(q)) return false;
      const delivered =
        r['confirmed'] ??
        (!!r['delivered'] || ['delivery', 'open', 'Delivered'].includes(String(r['status'])));
      switch (this.recipientFilter()) {
        case 'Delivered':
          return delivered;
        case 'Opened':
          return !!delivered && !!(r['read'] ?? (!!r['opened'] || r['status'] === 'open'));
        case 'No Recorded Open':
          return (
            !!delivered &&
            !r['read'] &&
            !r['opened'] &&
            r['status'] !== 'open' &&
            r['open_tracking'] === true
          );
        case 'Clicked':
          return !!delivered && !!r['clicked'];
        case 'Bounced':
          return !!r['bounced'] || r['status'] === 'bounce';
        case 'Failed':
          return !!r['rejected'] || r['status'] === 'reject';
        case 'Spam Complaints':
          return !!r['complained'] || r['status'] === 'complaint';
        case 'Pending':
          return (
            !delivered &&
            !r['bounced'] &&
            !r['rejected'] &&
            !r['complained'] &&
            !/bounce|reject|complaint/i.test(String(r['status']))
          );
        default:
          return true;
      }
    });
  });
  details = computed(() =>
    this.tab() === 'Issues'
      ? this.visibleRecipients().filter(
          (r) =>
            r['issue'] ||
            r['bounced'] ||
            r['rejected'] ||
            r['complained'] ||
            r['unsubscribed'] ||
            /fail|bounce|reject|complain|undeliver|expire|block/i.test(String(r['status'])),
        )
      : this.visibleRecipients(),
  );
  fields = computed(() => [
    ...new Set(this.details().flatMap((r) => Object.keys(r).filter((k) => k !== 'supporter_key'))),
  ]);
  constructor() {
    effect((onCleanup) => {
      const zone = this.zone();
      this.org();
      this.cohort = undefined;
      this.fixed();
      this.people();
      this.revenuePage();
      this.sample();
      this.delegated();
      untracked(() => {
        const today = new Date(organizationDay(new Date().toISOString(), zone) + 'T00:00:00'),
          start = new Date(today);
        if (this.revenuePage()) start.setMonth(start.getMonth() - 5, 1);
        else start.setDate(start.getDate() - 29);
        const params = this.route.snapshot.queryParamMap;
        const dates = ['crmFrom', 'crmTo'].map((k) => new Date(params.get(k) + 'T00:00:00'));
        this.range =
          dates.every((d) => Number.isFinite(d.getTime())) &&
          dates[0] <= dates[1] &&
          dates[1] <= today &&
          dates[1].getTime() - dates[0].getTime() < 365.5 * 86400000
            ? dates
            : [start, today];
        this.period =
          this.range[1].getTime() === today.getTime() && this.range[0].getTime() === start.getTime()
            ? this.revenuePage()
              ? 'Last 6 Months'
              : 'Last 30 Days'
            : 'Custom Range';
        this.campaign = this.channel = this.type = '';
        this.search.set('');
        this.status.set('');
        this.apply();
      });
      onCleanup(() => this.revision++);
    });
    effect((onCleanup) => {
      this.detailKey();
      const b = untracked(() => this.selected());
      const rev = ++this.detailRevision;
      this.tab.set(untracked(() => this.revenuePage()) ? 'Revenue' : 'Overview');
      this.recipientQuery.set('');
      this.recipientFilter.set('');
      this.activity.set([]);
      this.detailError.set('');
      this.cursor.set('');
      this.social.set(undefined);
      this.body.set(b?.channel === 'Email' && !this.sample() ? '' : b?.content || '');
      this.loading.set(false);
      if (b) {
        if (this.sample()) this.activity.set(b.activity);
        else {
          this.load(b, rev);
          if (b.channel === 'Email')
            this.api
              .emailEvidence(this.org(), b, 'content')
              .then((v) => {
                if (rev === this.detailRevision && v['available'])
                  this.body.set(String(v['body'] || ''));
              })
              .catch(() => {});
          if (b.channel === 'Social')
            this.api
              .socialMetrics(this.org(), b.id)
              .then((a) => {
                if (rev === this.detailRevision) this.social.set(a);
              })
              .catch(() => {});
          if (b.channel === 'SMS' && b.firstMessage)
            this.api
              .smsContent(this.org(), b.firstMessage)
              .then((v) => {
                if (rev === this.detailRevision) this.body.set(v);
              })
              .catch(() => {});
        }
      }
      onCleanup(() => this.detailRevision++);
    });
  }
  async load(b: Batch, rev = this.detailRevision, cursor = '') {
    this.loading.set(true);
    this.detailError.set('');
    try {
      const result = await this.api.details(this.org(), b, cursor);
      if (rev !== this.detailRevision) return;
      this.activity.update((rows) => [...rows, ...result.rows]);
      this.cursor.set(result.cursor);
    } catch {
      if (rev === this.detailRevision)
        this.detailError.set('Activity unavailable. Retry to load this page.');
    } finally {
      if (rev === this.detailRevision) this.loading.set(false);
    }
  }
  // One short-lived, unfiltered cohort per mounted report. Filters are reapplied locally.
  private cohort?: { key: string; expires: number; current: Batch[]; previous: Batch[] };
  async apply() {
    const range = this.range;
    if (!range?.[0] || !range[1]) {
      this.warnings.set(['Choose a date range.']);
      return;
    }
    const end = new Date(range[1]);
    end.setDate(end.getDate() + 1);
    const now = Date.now(),
      from = Date.parse(storeDateToUtc(range[0], this.zone()) || ''),
      to = Math.min(now, Date.parse(storeDateToUtc(end, this.zone()) || ''));
    if (!(to > from && to - from <= 366.05 * 86400000)) {
      this.warnings.set(['Choose up to 366 days ending today or earlier.']);
      return;
    }
    const rev = ++this.revision,
      org = this.org(),
      active = () => rev === this.revision;
    this.appliedDays = range.map((date) =>
      [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0'),
      ].join('-'),
    );
    this.periodStart.set(this.appliedDays[0]);
    const days = 1 + (Date.parse(this.appliedDays[1]) - Date.parse(this.appliedDays[0])) / 86400000;
    this.dayCount.set(days);
    const priorDate = new Date(range[0]);
    priorDate.setDate(priorDate.getDate() - days);
    const priorFrom = Date.parse(storeDateToUtc(priorDate, this.zone()) || '');
    this.previous.set([]);
    this.comparisonReady.set(false);
    this.applied.set({
      campaign: this.campaign,
      channel: this.fixed() ? '' : this.channel,
      type: this.type,
    });
    const cohortKey = JSON.stringify([
      org,
      this.delegated(),
      this.zone(),
      this.appliedDays,
      'Email',
    ]);
    if (
      this.emailMode() &&
      !this.sample() &&
      this.cohort?.key === cohortKey &&
      this.cohort.expires > now
    ) {
      this.data.set(this.cohort.current);
      this.previous.set(this.cohort.previous);
      this.comparisonReady.set(true);
      this.busy.set(false);
      this.warnings.set([]);
      return;
    }
    this.measuring.set(false);
    this.busy.set(true);
    this.data.set([]);
    this.warnings.set([]);
    const warnings: string[] = [];
    let data = this.sample()
      ? [
          ...samples(now),
          ...samples(now - 30 * 86400000)
            .slice(0, 15)
            .map((b) => ({
              ...b,
              key: b.key + '-prior',
              id: b.id + '-prior',
              schedule: b.schedule + '-prior',
            })),
        ]
      : (
          await Promise.all(
            channels
              .filter((c) => !this.fixed() || c === this.fixed())
              .map(async (ch) => {
                if (ch === 'SMS' && this.delegated()) {
                  warnings.push('SMS is unavailable in delegated reports.');
                  return [];
                }
                try {
                  const result = await this.api.list(
                    ch,
                    org,
                    new Date(from).toISOString(),
                    new Date(to).toISOString(),
                    active,
                  );
                  if (result.partial)
                    warnings.push(ch + ' is incomplete. Only the first 5,000 records loaded.');
                  return result.rows;
                } catch {
                  warnings.push(ch + ' unavailable. Apply again to retry.');
                  return [];
                }
              }),
          )
        ).flat();
    if (!active()) return;
    if (this.sample())
      data = (this.revenuePage() ? sampleSends(this.periodStart(), days, this.zone()) : data).map(
        channelSample,
      );
    else
      data = data.map((b) =>
        b.channel === 'Social'
          ? publication(b, [])
          : b.channel === 'Email'
            ? { ...b, type: describeType(b.type) }
            : b,
      );
    if (this.emailMode()) {
      data = data
        .filter((b) => b.channel === 'Email')
        .map((b, i) => (this.sample() ? sampleEmail(b, i) : { ...b, type: describeType(b.type) }));
    }
    if (data.some((b) => !b.id || !Number.isFinite(b.time)))
      warnings.push('Records without an ID or valid date were excluded.');
    this.data.set(
      [
        ...new Map(
          data.filter((b) => b.id && b.time >= from && b.time < to).map((b) => [b.key, b]),
        ).values(),
      ].sort((a, b) => b.time - a.time),
    );
    // Email and social lists already span both windows. SMS is scoped to one cohort per request.
    const prior = [
      ...new Map(
        data.filter((b) => b.id && b.time >= priorFrom && b.time < from).map((b) => [b.key, b]),
      ).values(),
    ].sort((a, b) => b.time - a.time);
    this.previous.set(prior);
    const needsSms =
      (!this.fixed() || this.fixed() === 'SMS') &&
      !this.sample() &&
      !this.delegated() &&
      (this.revenuePage() || !this.applied().channel || this.applied().channel === 'SMS');
    const complete = !warnings.length && Number.isFinite(priorFrom);
    this.comparisonReady.set(complete && !needsSms);
    if (complete && needsSms && (this.revenuePage() || this.overview() || this.page() === 'SMS')) {
      const comparison = this.api
        .list('SMS', org, new Date(priorFrom).toISOString(), new Date(from).toISOString(), active)
        .then((result) => {
          if (!active() || result.partial) return;
          this.previous.set([
            ...this.previous().filter((b) => b.channel !== 'SMS'),
            ...result.rows.filter((b) => b.id && b.time >= priorFrom && b.time < from),
          ]);
          this.comparisonReady.set(true);
        })
        .catch(() => this.comparisonUnavailable(rev));
      if (this.revenuePage()) await comparison;
      if (!active()) return;
    }
    if (this.emailMode()) {
      if (!this.sample()) {
        const all = [...this.data(), ...prior];
        const pending = all.slice(0, 48);
        const results = new Map<string, Batch>();
        await Promise.all(
          Array.from({ length: 3 }, async () => {
            while (active() && pending.length) {
              const b = pending.shift()!;
              try {
                const v = await this.api.emailEvidence(org, b, 'performance');
                const row = measured(b, v as unknown as MailEvidence);
                if (row.mail) results.set(b.key, row);
              } catch {
                /* Retain historical send totals when tracking is unavailable. */
              }
            }
          }),
        );
        if (!active()) return;
        if (results.size < all.length) {
          warnings.push(
            'Delivery tracking and campaign details available for ' +
              results.size +
              ' of ' +
              all.length +
              ' sends across both periods. Narrow the dates or retry.',
          );
          this.comparisonReady.set(false);
        }
        const enrich = (b: Batch) => results.get(b.key) ?? b;
        this.data.update((rows) => deduplicateMail(rows.map(enrich)));
        this.previous.set(deduplicateMail(prior.map(enrich)));
        if (!warnings.length)
          this.cohort = {
            key: cohortKey,
            expires: Date.now() + 60000,
            current: this.data(),
            previous: this.previous(),
          };
      }
    }
    this.updated.set(new Date().toLocaleString('en-US', { timeZone: this.zone() }));
    this.warnings.set(warnings);
    this.busy.set(false);
    if (this.sample() || this.emailMode()) return;
    const candidates = [
      ...this.data(),
      ...(this.revenuePage()
        ? this.previous()
        : this.page() === 'Social' || this.overview()
          ? prior
          : []),
    ].filter((b) => (b.channel === 'Email' && b.messages) || b.channel === 'Social');
    if (!candidates.length) return;
    // Bound concurrent reads, not the number of eligible batches.
    const queue = [...new Map(candidates.map(b => [b.key, b])).values()];
    const eligible = queue.length;
    let next = 0;
    const updates = new Map<string, Batch>();
    this.measuring.set(true);
    await Promise.all(
      Array.from({ length: 3 }, async () => {
        while (active() && next < eligible) {
          const b = queue[next++];
          try {
            updates.set(b.key, await this.api.outcome(org, b));
          } catch {
            /* Coverage below reports missing batches. */
          }
        }
      }),
    );
    if (!active()) return;
    this.data.update((rows) =>
      this.revenuePage()
        ? rows.map((b) => updates.get(b.key) ?? b)
        : deduplicateMail(rows.map((b) => updates.get(b.key) ?? b)),
    );
    if (this.revenuePage() || this.page() === 'Social' || this.overview())
      this.previous.update((rows) =>
        this.revenuePage()
          ? rows.map((b) => updates.get(b.key) ?? b)
          : deduplicateMail(rows.map((b) => updates.get(b.key) ?? b)),
      );
    if (updates.size < eligible)
      this.warnings.update((w) => [
        ...w,
        'Email and social outcomes available for ' +
          updates.size +
          ' of ' +
          eligible +
          ' eligible batches. Some outcomes could not be retrieved.',
      ]);
    this.measuring.set(false);
  }
  private comparisonUnavailable(rev: number) {
    if (rev === this.revision) this.comparisonReady.set(false);
  }
  navigate(page: string, batch: string | null = null) {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParamsHandling: 'merge',
      queryParams: this.reportParams(page, batch),
    });
  }
  exportRows(detail = false) {
    const rows = detail
      ? this.details().map(({ supporter_key, ...publicRow }) => publicRow)
      : this.rows().map(
          ({
            id,
            schedule,
            name,
            time,
            channel,
            type,
            campaign,
            status,
            messages,
            delivered,
            opens,
            clicks,
            donations,
            amounts,
          }) => ({
            id,
            schedule,
            name,
            sent_utc: new Date(time).toISOString(),
            channel,
            type,
            campaign,
            status,
            messages,
            delivered,
            opens,
            clicks,
            donations,
            revenue: JSON.stringify(amounts),
          }),
        );
    const link = document.createElement('a');
    link.href = URL.createObjectURL(
      new Blob(['\uFEFF', csv(rows)], { type: 'text/csv;charset=utf-8' }),
    );
    link.download =
      (this.sample() ? 'sample-' : '') + (detail ? 'activity' : 'communications') + '.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }
}
