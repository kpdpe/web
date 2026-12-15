import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import {
  ChartModule,
  CategoryService,
  LineSeriesService,
  TooltipService,
} from '@syncfusion/ej2-angular-charts';
import { CrmService } from '../crm/crm.service';
import { CommunicationService } from './communication.service';
import { Batch, channels } from './communication.model';
import { numberLabel, change, rateLabel, pct } from './email-performance';
import {
  activity,
  Audience,
  Contact,
  dateAt,
  participation,
  sampleAudience,
  segment,
  Supporter,
  supporterKey,
  totals,
} from './supporter-engagement';

@Component({
  selector: 'app-supporter-engagement',
  imports: [
    RouterLink,
    FormsModule,
    ButtonModule,
    GridModule,
    DropDownListModule,
    TextBoxModule,
    ChartModule,
  ],
  providers: [CategoryService, LineSeriesService, TooltipService, PageService, SortService],
  templateUrl: './supporter-engagement.component.html',
  styleUrl: './supporter-engagement.component.css',
})
export class SupporterEngagementComponent {
  org = input.required<string>();
  rows = input.required<Batch[]>();
  sample = input.required<boolean>();
  zone = input.required<string>();
  days = input.required<number>();
  start = input.required<string>();
  channel = input('');
  campaign = input('');
  limited = input(false);
  delegated = input(false);
  private crm = inject(CrmService);
  private api = inject(CommunicationService);
  audience = signal<Audience | null>(null);
  error = signal(false);
  refresh = signal(0);
  interval = signal('Weekly');
  intervals = ['Daily', 'Weekly', '30 days'];
  search = signal('');
  filter = signal('Engaged');
  person = signal<Supporter | null>(null);
  count = numberLabel;
  rate = rateLabel;
  pct = pct;
  segments = computed(() =>
    this.sample()
      ? ['Engaged', 'Multi-channel', 'New subscriber', 'Re-engaged', 'Inactive', 'All contacts']
      : this.audience()?.partial
        ? ['Engaged', 'Multi-channel']
        : ['Engaged', 'Multi-channel', 'Inactive', 'All contacts'],
  );
  rowsView = computed(() => {
    const a = this.audience();
    return a ? segment(a) : [];
  });
  counts = computed(() => totals(this.rowsView(), !!this.audience()?.linked, this.sample()));
  before = computed(() =>
    this.sample()
      ? totals(
          segment(sampleAudience(this.start(), this.days(), this.channel(), this.campaign(), true)),
          true,
          true,
        )
      : [],
  );
  cards = computed(() =>
    [
      'Unique Engaged Contacts',
      'Multi-Channel Contacts',
      'New Subscribers',
      'Re-engaged Contacts',
    ].map((label, i) => ({
      label,
      icon: ['people', 'share', 'person-plus', 'arrow-repeat'][i],
      n: this.counts()[i],
      key: ['Engaged', 'Multi-channel', 'New subscriber', 'Re-engaged'][i],
      delta: change(this.counts()[i], this.before()[i] ?? null),
    })),
  );
  available = computed(() => !!this.audience()?.linked && !this.audience()?.partial);
  active = computed(() => this.counts()[0] ?? 0);
  share = computed(() => pct(this.active(), this.rowsView().length));
  trend = computed(() =>
    participation(this.rowsView(), this.start(), this.days(), this.interval()),
  );
  bars = computed(() =>
    channels.map((name, i) => ({
      name,
      icon: ['envelope', 'chat-dots', 'share'][i],
      color: ['#732abe', '#00a294', '#f5a42e'][i],
      n:
        this.audience()?.linked &&
        (this.sample() || i !== 2) &&
        (!this.channel() || this.channel() === name)
          ? this.rowsView().filter((r) => r.channels.includes(name)).length
          : null,
    })),
  );
  results = computed(() =>
    this.rowsView().filter(
      (r) =>
        (this.filter() === 'All contacts' ||
          (this.filter() === 'Engaged' ? r.active : r.tags.includes(this.filter()))) &&
        r.name.toLowerCase().includes(this.search().toLowerCase().trim()),
    ),
  );
  record(e: { rowData?: unknown; target?: Element }) {
    if (!e.target?.closest('a')) this.open((e.rowData as Supporter).id);
  }
  select(key: string) {
    this.filter.set(key);
    this.search.set('');
    document.getElementById('supporter-list')?.scrollIntoView({ block: 'nearest' });
  }
  open(id: string) {
    this.person.set(this.rowsView().find((p) => p.id === id) ?? null);
    document.getElementById('supporter-list')?.scrollIntoView({ block: 'start' });
  }
  constructor() {
    effect((cleanup) => {
      this.refresh();
      const org = this.org(),
        sample = this.sample(),
        days = this.days(),
        start = this.start(),
        zone = this.zone(),
        channel = this.channel(),
        campaign = this.campaign(),
        rows = this.rows(),
        limited = this.limited();
      this.audience.set(null);
      this.person.set(null);
      this.error.set(false);
      this.search.set('');
      this.filter.set('Engaged');
      this.interval.set(days > 90 ? '30 days' : days <= 7 ? 'Daily' : 'Weekly');
      let current = true;
      cleanup(() => {
        current = false;
      });
      if (sample) this.audience.set(sampleAudience(start, days, channel, campaign));
      else
        void this.read(org, rows, start, dateAt(start, days - 1), zone, limited, () => current)
          .then((a) => {
            if (current) this.audience.set(a);
          })
          .catch(() => {
            if (current) this.error.set(true);
          });
    });
  }
  private async read(
    org: string,
    rows: Batch[],
    start: string,
    end: string,
    zone: string,
    partial: boolean,
    current: () => boolean,
  ): Promise<Audience> {
    const social = rows.filter((b) => b.channel === 'Social');
    const clicks =
      social.length && social.every((b) => b.clicks !== null)
        ? social.reduce((s, b) => s + b.clicks!, 0)
        : null;
    const batches = rows.filter((b) => b.channel !== 'Social');
    const result: Audience = {
      social: clicks,
      anonymous: null,
      contacts: [],
      partial: partial || batches.length > 24,
      linked: false,
    };
    if (!batches.length) return result;
    const roster = await firstValueFrom(this.crm.getContactActivity(org));
    const contacts = new Map<string, Contact>();
    for (let i = 0; current() && i < roster.length; i += 150) {
      await Promise.all(
        roster.slice(i, i + 150).map(async (r) => {
          const id = String(r['contact_id']);
          const name =
            [r['first_name'], r['last_name']].filter(Boolean).join(' ') || 'Unnamed contact';
          contacts.set(await supporterKey(org, id), { id, name, events: [] });
        }),
      );
    }
    let remaining = 48,
      unmatched = 0;
    const seen = new Set<string>();
    for (const b of batches.slice(0, 24)) {
      let cursor = '',
        loaded = 0;
      try {
        do {
          if (!current()) return result;
          if (--remaining < 0) {
            result.partial = true;
            break;
          }
          const page = await this.api.details(org, b, cursor);
          cursor = page.cursor || '';
          for (const r of page.rows) {
            const id = String(r['delivery_id'] || r['id'] || '');
            if (!id || seen.has(b.channel + id)) continue;
            seen.add(b.channel + id);
            loaded++;
            const events = activity(b, r, zone, start, end);
            const person = contacts.get(String(r['supporter_key'] || ''));
            if (person) {
              result.linked = true;
              person.events.push(...events);
            } else if (events.length) unmatched += events.length;
            if (
              !person ||
              (b.channel === 'SMS' && r['tracking'] !== 'tracked') ||
              (b.channel === 'Email' && !r['open_tracking'])
            )
              result.partial = true;
          }
        } while (cursor);
        if (loaded !== b.messages) result.partial = true;
      } catch {
        result.partial = true;
      }
    }
    result.contacts = Array.from(contacts.values());
    result.anonymous = result.linked ? unmatched : null;
    return result;
  }
}
