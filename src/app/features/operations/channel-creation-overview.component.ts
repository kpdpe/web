import { permits, routeAllowed } from '../../core/auth/operations-modules';
import { ActivatedRoute as ModuleRoute } from '@angular/router';
import { DashboardBreakdownComponent, summarizeBreakdown } from './dashboard-breakdown.component';
import { ActivatedRoute, Router } from '@angular/router';
import { OperationsHealthComponent } from './operations-health.component';
import { Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule } from '@syncfusion/ej2-angular-grids';
import { ChartModule, CategoryService, LegendService, TooltipService, StackingColumnSeriesService } from '@syncfusion/ej2-angular-charts';
import { map, timeout } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { assertApiSuccess } from '../../core/api/api-response';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { OperationsSummaryComponent, OperationsSummaryCard } from './operations-summary.component';
import { ChannelCreationOverview, creationMetrics, validateCreationOverview } from './channel-creation-overview.model';
import { creationSources } from './campaign-overview.model';

@Component({
  selector: 'app-channel-creation-overview',
  imports: [DashboardBreakdownComponent,  OperationsHealthComponent, DecimalPipe, ButtonModule, DropDownListModule, GridModule, ChartModule, OperationsSummaryComponent],
  providers: [CategoryService, LegendService, TooltipService, StackingColumnSeriesService],
  templateUrl: './channel-creation-overview.component.html',
  styleUrl: './channel-creation-overview.component.css',
})
export class ChannelCreationOverviewComponent {
  private readonly moduleRoute = inject(ModuleRoute, { optional: true });
  readonly fixedChannel = input('');
  readonly embedded = input(false);
  readonly amountCurrency = input('');
  readonly effectiveCurrency = computed(() => this.embedded() ? this.amountCurrency() : this.currency());
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly selectedMonths = signal([6, 12, 24].includes(Number(this.route.snapshot.queryParamMap.get('months'))) ? Number(this.route.snapshot.queryParamMap.get('months')) : 12);
  readonly periods = [{ label: 'Last 6 completed months', key: 6 }, { label: 'Last 12 completed months', key: 12 }, { label: 'Last 24 completed months', key: 24 }];
  readonly periodMonths = computed(() => this.embedded() ? this.months() : this.selectedMonths());
  readonly currency = signal(this.route.snapshot.queryParamMap.get('currency') || '');
  readonly currencies = computed(() => [...new Set((this.snapshot()?.fundraising ?? []).map(row => row.currency))].filter(value => /^[A-Z]{3}$/.test(value)));
  readonly currencyOptions = computed(() => [{ key: '', label: 'All currencies (separate rows)' }, ...this.currencies().map(key => ({ key, label: key }))]);
  selectPeriod(value: number): void {
    if (![6, 12, 24].includes(value) || value === this.selectedMonths()) return;
    this.snapshot.set(null);
    this.selectedMonths.set(value);
    this.persistFilters();
  }
  selectCurrency(value: string): void {
    this.currency.set(value || '');
    this.persistFilters();
  }
  private persistFilters(): void {
    void this.router.navigate([], { relativeTo: this.route, queryParams: { months: this.periodMonths(), currency: this.currency() || null }, queryParamsHandling: 'merge', replaceUrl: true });
  }

  readonly organizationId = input('');
  readonly months = input(12);
  readonly revision = input(0);
  private readonly api = inject(ApiClientService);
  private readonly sessions = inject(AuthSessionService);
  private readonly access = inject(OperationsAccessService);
  readonly channel = signal('');
  readonly source = signal('');
  readonly refresh = signal(0);
  readonly snapshot = signal<ChannelCreationOverview | null>(null);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly fields = { text: 'label', value: 'key' };
  readonly axis = { valueType: 'Category' as const };
  readonly channels = [
    { key: '', label: 'All channels' }, { key: 'campaign', label: 'Campaign' },
    { key: 'event', label: 'Event' }, { key: 'raffle', label: 'Raffle' },
    { key: 'auction', label: 'Auction' }, { key: 'store', label: 'Store' }, { key: 'class', label: 'Class' },
  ];
  readonly sources = creationSources.filter(row => row.key !== 'onboarding_ai_recommendation' && row.key !== 'legacy_unknown');
  readonly sourceOptions = [{ key: '', label: 'All sources' }, ...this.sources];
  readonly selectedChannel = computed(() => this.fixedChannel() || this.channel());
  readonly includesStore = computed(() => !this.selectedChannel() || this.selectedChannel() === 'store');
  readonly includesClass = computed(() => !this.selectedChannel() || this.selectedChannel() === 'class');
  readonly reportingUnavailable = computed(() => {
    const coverage = this.snapshot()?.coverage;
    return (this.selectedChannel() === 'store' && !coverage?.store_provenance_available) ||
      (this.selectedChannel() === 'class' && !coverage?.class_available);
  });
  readonly historyChannelLabel = computed(() => this.selectedChannel() === 'store' ? 'Store' : this.selectedChannel() === 'class' ? 'Class' : 'Store and Class');
  readonly sourceBreakdown = computed(() => summarizeBreakdown(this.counts().map(row => ({ label: row.source_label, value: row.count }))));
  readonly cards = computed<OperationsSummaryCard[]>(() => {
    const data = this.snapshot();
    if (this.reportingUnavailable()) return [
      { label: 'Creation reporting unavailable for this channel', value: '—', icon: 'bi bi-info-circle' },
    ];
    const current = creationMetrics(data?.sources ?? []);
    const percent = (value: number | null) => value === null ? '—' : value.toFixed(1) + '%';
    return [
      { label: 'Creations · available reporting coverage', value: current.total, icon: 'bi bi-megaphone' },
      { label: 'AI-assisted creation rate', value: current.rate === null ? (current.total ? 'Not tracked' : 'No creations') : percent(current.rate), icon: 'bi bi-stars' },
      { label: 'Source tracking coverage', value: percent(current.coverage), icon: 'bi bi-info-circle' },
      { label: 'Expert · defaulted source', value: (data?.sources ?? []).reduce((sum, row) => sum + (row.defaulted_count ?? 0), 0), icon: 'bi bi-info-circle' },
    ];
  });
  readonly comparison = computed(() => {
    if (this.reportingUnavailable()) return 'Period comparisons will be available after this channel is synchronized to reporting.';
    const rows = this.snapshot()?.sources ?? [];
    const current = creationMetrics(rows), previous = creationMetrics(rows, true);
    const priorPeriod = `Previous period: ${previous.total.toLocaleString()} creations.`;
    if (current.rate === null) {
      return current.total
        ? `${priorPeriod} Creation source was not recorded for these ${current.total.toLocaleString()} creations, so the AI-assisted rate cannot be calculated.`
        : `${priorPeriod} No creations are available in the selected reporting period.`;
    }
    if (previous.rate === null) return `${priorPeriod} No tracked prior-period creations are available for an AI-assisted rate comparison.`;
    const change = current.rate - previous.rate;
    return `${priorPeriod} AI-assisted rate change: ${change > 0 ? '+' : ''}${change.toFixed(1)} percentage points.`;
  });
  readonly counts = computed(() => (this.snapshot()?.sources ?? [])
    .filter(row => !this.source() || row.creation_source === this.source())
    .map(row => ({ ...row, source_label: this.sourceLabel(row.creation_source), change: row.count - row.previous_count })));
  readonly fundraising = computed(() => (this.snapshot()?.fundraising ?? [])
    .filter(row => (!this.source() || row.creation_source === this.source()) && (!this.effectiveCurrency() || row.currency === this.effectiveCurrency()))
    .map(row => ({ ...row, source_label: this.sourceLabel(row.creation_source) })));
  readonly trend = computed(() => {
    const data = this.snapshot();
    if (!data) return [];
    const rows: Record<string, number | string>[] = [];
    for (const month of data.calendar) {
      const row: Record<string, number | string> = { month };
      for (const source of this.sources) row[source.key] = data.source_months
        .filter(item => item.month === month && item.creation_source === source.key && (!this.source() || item.creation_source === this.source()))
        .reduce((sum, item) => sum + item.count, 0);
      rows.push(row);
    }
    return rows;
  });
  sourceLabel(key: string): string { return this.sources.find(row => row.key === key)?.label ?? key; }
  retry(): void {
    if (this.loading()) return;
    this.snapshot.set(null);
    this.loading.set(true);
    this.refresh.update(value => value + 1);
  }

  constructor() {
    effect(onCleanup => {
      const session = this.sessions.session(), access = this.access.access();
      const query = new URLSearchParams({ operation: 'channel-creation-overview', organization_id: this.organizationId(),
        months: String(this.periodMonths()), channel: (this.fixedChannel() || this.channel()), source: '' });
      this.revision(); this.refresh();
      untracked(() => {
        this.snapshot.set(null); this.error.set(''); this.loading.set(false);
        if (!session || !routeAllowed(access, this.moduleRoute?.snapshot?.data?.['operationsModules'])) return;
        this.loading.set(true);
        const subscription = this.api.get<ChannelCreationOverview>('/operations/campaigns?' + query)
          .pipe(timeout(30000), map(assertApiSuccess), map(validateCreationOverview)).subscribe({
            next: data => { this.snapshot.set(data); this.loading.set(false); },
            error: () => { this.error.set('Channel creation reporting could not be loaded. Refresh to retry. If this continues, check the reporting service logs.'); this.loading.set(false); },
          });
        onCleanup(() => subscription.unsubscribe());
      });
    });
  }
}
