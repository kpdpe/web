import { Component, computed, signal, input, output } from '@angular/core';
import { CurrencyPipe, PercentPipe } from '@angular/common';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import {
  ChartModule,
  CategoryService,
  ColumnSeriesService,
  TooltipService,
  AccumulationChartModule,
  PieSeriesService,
  AccumulationLegendService,
  AccumulationTooltipService,
} from '@syncfusion/ej2-angular-charts';
import { organizationDate } from '../../shared/ui/organization-date';
import { Opportunity } from './business-development.model';
import { businessDashboard } from './business-dashboard.model';
@Component({
  selector: 'app-business-overview',
  imports: [ButtonModule, CurrencyPipe, PercentPipe, ChartModule, AccumulationChartModule],
  providers: [
    CategoryService,
    ColumnSeriesService,
    TooltipService,
    PieSeriesService,
    AccumulationLegendService,
    AccumulationTooltipService,
  ],
  templateUrl: './business-overview.component.html',
  styleUrl: './business-overview.component.css',
})
export class BusinessOverviewComponent {
  readonly rows = input<Opportunity[]>([]);
  readonly now = input(Date.now());
  readonly loading = input(false);
  readonly error = input('');
  readonly ready = input(false);
  readonly open = output<Opportunity>();
  readonly browse = output<{
    view: number;
    reports?: boolean;
    recent?: boolean;
    stage?: string;
    source?: string;
    month?: boolean;
    active?: boolean;
    exception?: string;
    owner?: string;
  }>();
  readonly retry = output<void>();
  readonly data = computed(() => businessDashboard(this.rows(), this.now(), this.self()));
  readonly axis = { valueType: 'Category', labelIntersectAction: 'Wrap' };
  readonly tooltip = { enable: true };
  readonly legend = { visible: true, position: 'Bottom' };

  readonly self = input('');
  readonly edit = output<{ row: Opportunity; action: string }>();
  readonly date = organizationDate;
  readonly selected = signal<keyof ReturnType<typeof businessDashboard>['queues']>('all');
  readonly search = signal('');
  readonly page = signal(1);
  readonly reports = input(false);
  readonly add = output<void>();
  readonly filters = [
    { key: 'all', label: 'All Actions' },
    { key: 'overdue', label: 'Overdue' },
    { key: 'today', label: 'Today' },
    { key: 'upcoming', label: 'Upcoming' },
    { key: 'missing', label: 'Unscheduled' },
  ] as const;
  readonly cards = computed(() => {
    const q = this.data().queues;
    return [
      {
        key: 'overdue',
        icon: 'clock',
        label: 'Overdue Follow-ups',
        hint: 'Requires immediate action',
        count: q.overdue.length,
      },
      {
        key: 'today',
        icon: 'calendar-check',
        label: 'Due Today',
        hint: "Today's follow-ups",
        count: q.today.length,
      },
      {
        key: 'upcoming',
        icon: 'calendar',
        label: 'Upcoming',
        hint: 'Next 7 days',
        count: q.upcoming.length,
      },
      {
        key: 'missing',
        icon: 'calendar-x',
        label: 'Missing Next Action',
        hint: 'Schedule a follow-up',
        count: q.missing.length,
      },
      {
        key: 'unassigned',
        icon: 'person',
        label: 'Unassigned',
        hint: 'Assign an owner',
        count: q.unassigned.length,
      },
      {
        key: 'active',
        icon: 'briefcase',
        label: 'Active Opportunities',
        hint: 'View active pipeline',
        count: this.data().active,
      },
    ] as const;
  });
  readonly matches = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.data().queues[this.selected()].filter(
      (item) => !term || item.search.includes(term),
    );
  });
  readonly last = computed(() => Math.max(1, Math.ceil(this.matches().length / 10)));
  readonly current = computed(() => Math.min(this.page(), this.last()));
  readonly visible = computed(() =>
    this.matches().slice((this.current() - 1) * 10, this.current() * 10),
  );
  choose(key: ReturnType<typeof this.selected> | 'active') {
    if (key === 'active') {
      this.browse.emit({ view: 1, active: true });
      return;
    }
    this.selected.set(key);
    this.page.set(1);
  }
  find(value: string) {
    this.search.set(value);
    this.page.set(1);
  }
  stageClick(event: { point?: { index: number } }, distribution = false) {
    const stage = (distribution ? this.data().distribution : this.data().stages)[
      event.point?.index ?? -1
    ];
    if (stage) this.browse.emit({ view: 1, stage: stage.value, active: distribution });
  }
}
