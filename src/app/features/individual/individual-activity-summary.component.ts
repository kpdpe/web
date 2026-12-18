import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import type { AxisModel } from '@syncfusion/ej2-charts';
import { comparisonLabel } from '../../shared/ui/summary-format';
import {
  AccumulationChartModule,
  AccumulationTooltipService,
  AreaSeriesService,
  CategoryService,
  ChartModule,
  PieSeriesService,
  TooltipService,
} from '@syncfusion/ej2-angular-charts';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { forkJoin, catchError, of } from 'rxjs';
import { MyAccountService } from '../my-account/my-account.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { IndividualService } from './individual.service';
import {
  GivingEntry,
  givingEntries,
  givingSummary,
  monthlyRecurringTotal,
  recordAmountTotal,
} from './individual-summary.model';

@Component({
  selector: 'app-individual-activity-summary',
  imports: [
    CurrencyPipe,
    NonprofitDatePipe,
    DecimalPipe,
    RouterLink,
    ChartModule,
    AccumulationChartModule,
    DropDownListModule,
  ],
  providers: [ScreenZones,
    AreaSeriesService,
    CategoryService,
    TooltipService,
    PieSeriesService,
    AccumulationTooltipService,
  ],
  templateUrl: './individual-activity-summary.component.html',
  styleUrl: './individual-activity-summary.component.css',
})
export class IndividualActivitySummaryComponent implements OnInit {
  private readonly service = inject(IndividualService);
  private readonly sessions = inject(AuthSessionService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly accounts = inject(MyAccountService);
  readonly loading = signal(true);
  readonly months = signal(12);
  readonly periods = [
    { text: 'Last 3 months', value: 3 },
    { text: 'Last 6 months', value: 6 },
    { text: 'Last 12 months', value: 12 },
  ];
  readonly entries = signal<GivingEntry[]>([]);
  readonly recurring = signal(0);
  readonly pledges = signal(0);
  readonly referrals = signal<number | null>(null);
  readonly summary = computed(() => givingSummary(this.entries(), this.months()));
  readonly comparisons = computed(() => {
    const now = new Date();
    const previousEnd = new Date(
      now.getFullYear(),
      now.getMonth() - this.months() + 1,
      0,
      23,
      59,
      59,
      999,
    );
    const previous = givingSummary(this.entries(), this.months(), previousEnd);
    const change = (current: number, before: number) =>
      before > 0 ? Math.round(((current - before) / before) * 100) : null;
    return {
      total: change(this.summary().total, previous.total),
      organizations: change(this.summary().organizations, previous.organizations),
    };
  });
  comparisonLabel(value: number | null): string {
    return comparisonLabel(value);
  }
  readonly palette = ['#087cff', '#00ce72', '#ffb400', '#b334f4', '#f047c8', '#b9cce9'];
  readonly xAxis: AxisModel = {
    valueType: 'Category',
    majorGridLines: { width: 0 },
    majorTickLines: { width: 0 },
    labelStyle: { color: '#607b9b' },
  };
  readonly yAxis: AxisModel = {
    labelFormat: '${value}',
    majorGridLines: { color: '#e6edf6', width: 1 },
    lineStyle: { width: 0 },
    majorTickLines: { width: 0 },
    labelStyle: { color: '#607b9b' },
  };
  readonly tooltip = { enable: true, format: '${point.x}: $${point.y}' };
  readonly causeSegments = computed(() =>
    this.summary().causes.map((cause, index) => ({
      ...cause,
      percent:
        (cause.amount / this.summary().causes.reduce((sum, item) => sum + item.amount, 0)) * 100,
      color: this.palette[index % this.palette.length],
    })),
  );
  ngOnInit(): void {
    const session = this.sessions.session();
    if (!session) {
      this.loading.set(false);
      return;
    }
    forkJoin({
      donations: this.service.getDonationRows(session),
      recurring: this.service.getRecurringRows(session),
      pledges: this.service.getPledgeRows(session),
      referrals: this.accounts.getReferralEarnings(session).pipe(catchError(() => of(null))),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => {
          this.entries.set(givingEntries(data.donations));
          this.recurring.set(monthlyRecurringTotal(data.recurring));
          this.pledges.set(recordAmountTotal(data.pledges, 'pledge_amount'));
          const summary = (data.referrals?.['earnings_summary'] ?? data.referrals) as Record<
            string,
            unknown
          > | null;
          const earnings =
            summary?.['total_earned'] ?? summary?.['total_earnings'] ?? summary?.['totalEarnings'];
          this.referrals.set(earnings == null ? null : this.amount(earnings));
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });
  }
  private amount(value: unknown): number | null {
    if ((typeof value !== 'number' && typeof value !== 'string') || String(value).trim() === '')
      return null;
    const amount = Number(value);
    return Number.isFinite(amount) ? amount : null;
  }
  changePeriod(value: unknown): void {
    const months = Number(value);
    if ([3, 6, 12].includes(months)) this.months.set(months);
  }
}
