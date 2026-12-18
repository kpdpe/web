import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { inject as injectVisibility } from '@angular/core';
import { OperationsAccessService as VisibilityService } from '../../core/auth/operations-access.service';
import { apiDate } from '../../shared/forms/api-date';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CurrencyPipe, PercentPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import {
  ChartModule,
  CategoryService,
  ColumnSeriesService,
  LegendService,
  TooltipService,
  AccumulationChartModule,
  PieSeriesService,
  AccumulationLegendService,
  AccumulationTooltipService,
} from '@syncfusion/ej2-angular-charts';
import { GivingOverview } from './giving-dashboard.model';
import { GivingRecord } from './platform-giving.model';

@Component({
  selector: 'app-giving-overview',
  imports: [
    CurrencyPipe,
    NonprofitDatePipe,
    PercentPipe,
    PercentPipe,
    RouterLink,
    ButtonModule,
    ChartModule,
    AccumulationChartModule,
  ],
  providers: [ScreenZones,
    CategoryService,
    ColumnSeriesService,
    LegendService,
    TooltipService,
    PieSeriesService,
    AccumulationLegendService,
    AccumulationTooltipService,
  ],
  templateUrl: './giving-overview.component.html',
  styleUrl: './giving-overview.component.css',
})
export class GivingOverviewComponent {
  readonly moduleVisibility = injectVisibility(VisibilityService);
  readonly apiDate = (value: unknown): Date | null => {
    const date = apiDate(value);
    return Number.isFinite(date.getTime()) ? date : null;
  };
  @Input() donations: GivingOverview | null = null;
  @Input() pledges: GivingOverview | null = null;
  @Input() donationError = '';
  @Input() pledgeError = '';
  @Input() donationLoading = false;
  @Input() pledgeLoading = false;
  @Output() retry = new EventEmitter<'donation' | 'pledge'>();
  @Output() browse = new EventEmitter<{
    kind: 'donation' | 'pledge';
    attention?: boolean;
    status?: string;
  }>();
  @Output() openRecord = new EventEmitter<GivingRecord>();
  readonly axis = { valueType: 'Category' as const };
  readonly tooltip = { enable: true };
  readonly legend = { visible: true, position: 'Bottom' as const };
  months(currency: string) {
    return this.donations?.months.filter((row) => row.currency === currency) ?? [];
  }
  aging(currency: string) {
    return this.pledges?.aging.filter((row) => row.currency === currency) ?? [];
  }
}
