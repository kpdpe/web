import { permits, routeAllowed } from '../../core/auth/operations-modules';
import { DashboardBreakdownComponent, summarizeBreakdown } from './dashboard-breakdown.component';
import { OperationsHealthComponent } from './operations-health.component';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ChannelCreationOverviewComponent } from './channel-creation-overview.component';
import { Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { ChartModule, CategoryService, LegendService, TooltipService, LineSeriesService } from '@syncfusion/ej2-angular-charts';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { CampaignService } from '../campaign/campaign.service';
import { OperationsSummaryComponent, OperationsSummaryCard } from './operations-summary.component';
import { CampaignOverview, periodChange, campaignOverviewErrorMessage } from './campaign-overview.model';

@Component({
  selector: 'app-campaign-overview',
  imports: [DashboardBreakdownComponent, OperationsHealthComponent, RouterLink, ChannelCreationOverviewComponent, DecimalPipe, ButtonModule, DropDownListModule, ChartModule, OperationsSummaryComponent],
  providers: [CategoryService, LegendService, TooltipService, LineSeriesService],
  templateUrl: './campaign-overview.component.html',
  styleUrl: './campaign-overview.component.css',
})
export class CampaignOverviewComponent {
  readonly organizationId = input('');
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly campaigns = inject(CampaignService);
  private readonly sessions = inject(AuthSessionService);
  private readonly access = inject(OperationsAccessService);
  readonly revision = signal(0);
  readonly months = signal([6, 12, 24].includes(Number(this.route.snapshot.queryParamMap.get('months'))) ? Number(this.route.snapshot.queryParamMap.get('months')) : 12);
  readonly metric = signal('donations');
  readonly currency = signal(this.route.snapshot.queryParamMap.get('currency') || '');
  readonly snapshot = signal<CampaignOverview | null>(null);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly periods = [{ label: 'Last 6 completed months', value: 6 }, { label: 'Last 12 completed months', value: 12 }, { label: 'Last 24 completed months', value: 24 }];
  readonly measures = [{ label: 'Donation count', value: 'donations' }, { label: 'Amount raised', value: 'amount' }];
  readonly fields = { text: 'label', value: 'value' };
  readonly axis = { valueType: 'Category', labelIntersectAction: 'Rotate45' };
  readonly currencies = computed(() => (this.snapshot()?.totals ?? []).filter(row => /^[A-Z]{3}$/.test(row.currency)).map(row => row.currency));
  readonly selectedTotal = computed(() => this.snapshot()?.totals.find(row => /^[A-Z]{3}$/.test(row.currency) && row.currency === this.currency()));
  readonly sourceBreakdown = computed(() => summarizeBreakdown((this.snapshot()?.sources ?? []).map(row => ({ label: row.creation_source === 'expert' ? 'Expert' : row.creation_source === 'ai_guided' ? 'AI Guided' : row.creation_source === 'ai_assistant_journey' ? 'AI Assistant Journey' : row.creation_source, value: row.count }))));
  readonly cards = computed<OperationsSummaryCard[]>(() => {
    const data = this.snapshot();
    const selected = this.selectedTotal();
    const amount = data?.calendar.length ? selected?.amount : null;
    const donations = data?.calendar.length ? data.totals.reduce((sum, row) => sum + row.donations, 0) : null;
    const previousDonations = data?.totals.reduce((sum, row) => sum + row.previous_donations, 0);
    const amountDetail = amount == null ? 'Amount unavailable for the selected currency' :
      new Intl.NumberFormat(undefined, { style: 'currency', currency: this.currency() }).format(amount);
    return [
      { label: 'Total Raised · ' + (this.currency() || 'currency unavailable'),
        value: amount == null ? '—' : new Intl.NumberFormat(undefined, { style: 'currency', currency: this.currency(), notation: 'compact', maximumFractionDigits: 2 }).format(amount),
        detail: amountDetail, context: amount == null || selected?.previous_amount == null ? 'Prior-period comparison: N/A' : periodChange(amount, selected.previous_amount), icon: 'bi bi-currency-dollar' },
      { label: 'Total Donations', value: donations == null ? '—' : donations.toLocaleString(),
        context: donations == null ? 'Period unavailable' : periodChange(donations, previousDonations ?? 0),
        detail: 'Selected period · all currencies, including unrecorded currency', icon: 'bi bi-heart' },
      { label: 'Active Campaigns', value: data?.active_campaigns?.toLocaleString() ?? '—', context: 'Current · all currencies', icon: 'bi bi-megaphone' },
      { label: 'Active General Funds', value: data?.active_general_funds?.toLocaleString() ?? '—', context: 'Current · all currencies', icon: 'bi bi-building' },
    ];
  });
  readonly valueAxis = computed(() => ({ title: this.metric() === 'amount' ? 'Amount raised · ' + this.currency() : 'Donation count', labelFormat: 'n0', minimum: 0 }));
  readonly hasDonations = computed(() => this.trend().some(row => row.combined > 0));
  readonly trend = computed(() => (this.snapshot()?.calendar ?? []).map(month => {
    const rows = this.snapshot()!.volume.filter(row => row.month === month && (this.metric() !== 'amount' || row.currency === this.currency()));
    const sum = (type: string) => rows.filter(row => row.record_type === type).reduce((total, row) => total + (this.metric() === 'amount' ? row.amount ?? 0 : row.donations), 0);
    const campaign = sum('campaign'), generalFund = sum('general_fund');
    return { month, campaign, generalFund, combined: campaign + generalFund };
  }));
  constructor() {
    effect(onCleanup => {
      const session = this.sessions.session(), access = this.access.access();
      const organization = this.organizationId(), months = this.months(); this.revision();
      untracked(() => {
        this.snapshot.set(null); this.error.set(''); this.loading.set(false);
        if (!session || !permits(access, 'Campaigns')) return;
        this.loading.set(true);
        const request = this.campaigns.getPlatformCampaignOverview(months, organization).subscribe({
          next: data => { this.snapshot.set(data); if (!this.currency()) this.currency.set(data.totals.find(row => /^[A-Z]{3}$/.test(row.currency))?.currency ?? ''); this.loading.set(false); },
          error: error => { this.loading.set(false); this.error.set(campaignOverviewErrorMessage(error)); },
        });
        onCleanup(() => request.unsubscribe());
      });
    });
  }
  selectPeriod(value: number): void {
    if (![6, 12, 24].includes(value) || value === this.months()) return;
    this.snapshot.set(null);
    this.months.set(value);
    this.persistFilters();
  }
  selectCurrency(value: string): void {
    if (!value || value === this.currency()) return;
    this.currency.set(value);
    this.persistFilters();
  }
  private persistFilters(): void {
    void this.router.navigate([], { relativeTo: this.route, queryParams: { months: this.months(), currency: this.currency() || null }, queryParamsHandling: 'merge', replaceUrl: true });
  }
  retry(): void {
    if (this.loading()) return;
    this.snapshot.set(null);
    this.loading.set(true);
    this.revision.update(value => value + 1);
  }
}
