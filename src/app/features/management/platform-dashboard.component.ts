import type { AxisModel } from '@syncfusion/ej2-charts';
import { REPORTING_PERIODS, setReportingPeriod } from '../../shared/ui/summary-format';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { ChangeEventArgs, DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import {
  AccumulationChartModule,
  AccumulationTooltipService,
  CategoryService,
  ChartModule,
  LegendService,
  LineSeriesService,
  PieSeriesService,
  StackingColumnSeriesService,
  TooltipService,
} from '@syncfusion/ej2-angular-charts';
import { catchError, combineLatest, of, switchMap } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { PlatformDashboard, PlatformDashboardService } from './platform-dashboard.service';

@Component({
  selector: 'app-platform-dashboard',
  imports: [
    CurrencyPipe,
    DecimalPipe,
    ButtonModule,
    DropDownListModule,
    ChartModule,
    AccumulationChartModule,
  ],
  providers: [
    CategoryService,
    LegendService,
    StackingColumnSeriesService,
    LineSeriesService,
    TooltipService,
    PieSeriesService,
    AccumulationTooltipService,
  ],
  templateUrl: './platform-dashboard.component.html',
  styleUrl: './platform-dashboard.component.css',
})
export class PlatformDashboardComponent {
  private readonly service = inject(PlatformDashboardService);
  private readonly sessions = inject(AuthSessionService);
  private readonly destroyRef = inject(DestroyRef);
  readonly days = signal(30);
  readonly reload = signal(0);
  readonly loading = signal(true);
  readonly error = signal('');
  readonly data = signal<PlatformDashboard | null>(null);
  readonly periods = REPORTING_PERIODS;
  readonly periodFields = { text: 'text', value: 'value' };
  readonly periodAttributes = { 'aria-label': 'Platform reporting period' };
  readonly xAxis: AxisModel = {
    valueType: 'Category',
    labelIntersectAction: 'Hide',
    majorGridLines: { width: 0 },
  };
  readonly yAxis: AxisModel = {
    labelFormat: '${value}',
    minimum: 0,
    majorGridLines: { color: '#e6edf6', width: 1 },
  };
  readonly tooltip = { enable: true };
  readonly legend = { visible: true, position: 'Top' as const };
  readonly noLegend = { visible: false };
  readonly marker = { visible: true, width: 5, height: 5 };
  readonly cards = computed(() =>
    [
      {
        key: 'donations',
        label: 'Total Donations',
        icon: 'bi-heart-fill',
        color: 'blue',
        money: true,
      },
      {
        key: 'revenue',
        label: 'Platform Revenue',
        icon: 'bi-bar-chart-fill',
        color: 'purple',
        money: true,
      },
      {
        key: 'organizations',
        label: 'Active Organizations',
        icon: 'bi-people-fill',
        color: 'green',
        money: false,
      },
      {
        key: 'newOrganizations',
        label: 'New Organizations',
        icon: 'bi-person-plus-fill',
        color: 'purple',
        money: false,
      },
      {
        key: 'campaigns',
        label: 'Active Campaigns/Events',
        icon: 'bi-megaphone-fill',
        color: 'orange',
        money: false,
      },
      {
        key: 'donors',
        label: 'Total Donors',
        icon: 'bi-person-heart',
        color: 'pink',
        money: false,
      },
      {
        key: 'payouts',
        label: 'Payouts to Nonprofits',
        icon: 'bi-bank',
        color: 'teal',
        money: true,
      },
    ].map((card) => ({ ...card, metric: this.data()?.metrics[card.key] })),
  );
  readonly hasUnknown = computed(
    () => this.data()?.volume.some((point) => point.unknown !== 0) ?? false,
  );

  constructor() {
    combineLatest([
      toObservable(this.sessions.session),
      toObservable(this.days),
      toObservable(this.reload),
    ])
      .pipe(
        switchMap(([session, days]) => {
          this.data.set(null);
          this.error.set('');
          this.loading.set(true);
          if (!session) return of(null);
          return this.service.getDashboard(days).pipe(
            catchError((error) => {
              this.error.set(
                error.status === 403
                  ? 'You do not have access to the Platform Dashboard.'
                  : 'Platform metrics could not be loaded. Please try again.',
              );
              return of(null);
            }),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((data) => {
        this.data.set(data);
        this.loading.set(false);
      });
  }

  changePeriod(event: ChangeEventArgs): void {
    setReportingPeriod(event.value, this.days);
  }

  retry(): void {
    this.reload.update((value) => value + 1);
  }

  changeLabel(value: number): string {
    return `${value > 0 ? '↑' : value < 0 ? '↓' : '→'} ${Math.abs(value).toFixed(1)}%`;
  }
}
