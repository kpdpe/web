import { Component, computed, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { AccumulationChartModule, AccumulationLegendService, AccumulationTooltipService, PieSeriesService } from '@syncfusion/ej2-angular-charts';

export interface DashboardBreakdownRow { label: string; value: number; }

/** Combine reporting rows without counting only the current inventory page. */
export function summarizeBreakdown(rows: readonly DashboardBreakdownRow[]): DashboardBreakdownRow[] {
  const totals = new Map<string, number>();
  for (const row of rows) totals.set(row.label, (totals.get(row.label) ?? 0) + row.value);
  return Array.from(totals, ([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
}

@Component({
  selector: 'app-dashboard-breakdown',
  imports: [DecimalPipe, AccumulationChartModule],
  providers: [PieSeriesService, AccumulationLegendService, AccumulationTooltipService],
  templateUrl: './dashboard-breakdown.component.html',
  styleUrl: './dashboard-breakdown.component.css',
})
export class DashboardBreakdownComponent {
  readonly heading = input.required<string>();
  readonly rows = input<DashboardBreakdownRow[]>([]);
  readonly chart = input(true);
  readonly note = input('');
  readonly maximum = computed(() => Math.max(1, ...this.rows().map(row => row.value)));
  readonly total = computed(() => this.rows().reduce((sum, row) => sum + row.value, 0));
}
