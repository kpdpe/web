import { permits, routeAllowed } from '../../../core/auth/operations-modules';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { OperationsAccessService } from '../../../core/auth/operations-access.service';
import { AccountWorkspaceHeaderComponent } from '../../../shared/layout/account-workspace-header.component';
import { ManagementBannerComponent } from '../../../shared/layout/management-banner.component';
import { SupportComponent } from './support.component';
import { SupportFilters } from './support.models';

@Component({
  selector: 'app-support-landing',
  imports: [RouterLink, TabModule, AccountWorkspaceHeaderComponent, ManagementBannerComponent, SupportComponent],
  templateUrl: './support-landing.page.html',
  styleUrl: './support-landing.page.css',
})
export class SupportLandingPage {
  private readonly operations = inject(OperationsAccessService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly allowed = computed(() => {
    const access = this.operations.access();
    return permits(access, 'Support');
  });
  readonly view = signal('overview');
  readonly initialFilters = signal<Partial<SupportFilters>>({});
  readonly initialCase = signal('');
  readonly contextKey = computed(() => [JSON.stringify(this.initialFilters()) + this.view() + this.initialCase()]);
  readonly tabs = [
    { text: 'Overview', iconCss: 'bi bi-grid', key: 'overview' },
    { text: 'Platform Incidents', iconCss: 'bi bi-exclamation-triangle', key: 'platform' },
    { text: 'Channel Support', iconCss: 'bi bi-headset', key: 'channel' },
    { text: 'All Cases', iconCss: 'bi bi-list-ul', key: 'all' },
    { text: 'Reports', iconCss: 'bi bi-bar-chart', key: 'reports' },
  ];
  readonly index = computed(() => this.tabs.findIndex(tab => tab.key === this.view()));
  constructor() {
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe(params => {
      const view = params.get('view') ?? 'overview';
      this.view.set(this.tabs.some(tab => tab.key === view) ? view : 'overview');
      const filters: Partial<SupportFilters> = {};
      for (const key of ['q', 'status', 'severity', 'service', 'assignee', 'sort', 'resolved_today', 'created_from', 'created_to', 'channel', 'organization', 'record', 'case_type'] as const) {
        const value = params.get(key); if (value !== null) filters[key] = value;
      }
      if (this.view() === 'platform') filters.case_type = 'listener';
      if (this.view() === 'channel') filters.case_type = 'channel';
      this.initialFilters.set(filters);
      this.initialCase.set(params.get('case') ?? '');
    });
  }
  select(index: number): void {
    const tab = this.tabs[index];
    if (!tab || tab.key === this.view()) return;
    void this.router.navigate([], { relativeTo: this.route, queryParamsHandling: 'merge', queryParams: { view: tab.key, case_type: null, case: null, channel: null } });
  }
}
