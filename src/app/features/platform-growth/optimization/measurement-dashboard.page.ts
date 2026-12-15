import { permits } from '../../../core/auth/operations-modules';
import { Component, DestroyRef, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { Subscription } from 'rxjs';
import { AccountWorkspaceHeaderComponent } from '../../../shared/layout/account-workspace-header.component';
import { ManagementBannerComponent } from '../../../shared/layout/management-banner.component';
import { AuthSessionService } from '../../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../../core/auth/operations-access.service';
import { CampaignOrganizationLookupComponent } from '../../operations/campaign-organization-lookup.component';
import { MeasurementDashboardService } from './measurement-dashboard.service';
import { MeasurementDashboard, optimizationStatus, groupLabel } from './measurement-dashboard.model';

@Component({
  selector: 'app-measurement-dashboard',
  imports: [FormsModule, DecimalPipe, ButtonModule, DropDownListModule, TextBoxModule,
    GridModule, AccountWorkspaceHeaderComponent, ManagementBannerComponent, CampaignOrganizationLookupComponent],
  providers: [PageService, SortService],
  templateUrl: './measurement-dashboard.page.html',
  styleUrl: './measurement-dashboard.page.css',
})
export class MeasurementDashboardPage {
  private readonly service = inject(MeasurementDashboardService);
  private readonly sessions = inject(AuthSessionService);
  private readonly access = inject(OperationsAccessService);
  readonly runway = this.service.runway;
  readonly allowed = computed(() => {
    const access = this.access.access();
    return !!this.sessions.session() && permits(access, 'Optimization');
  });
  readonly report = signal<MeasurementDashboard | null>(null);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly organization = signal('');
  readonly periods = [{ text: 'Last 24 hours', value: 1 }, { text: 'Last 7 days', value: 7 }, { text: 'Last 30 days', value: 30 }];
  readonly dimensions = [{ text: 'Acquisition source', value: 'source' }, { text: 'Device', value: 'device' },
    { text: 'Browser', value: 'browser' }, { text: 'Source × device', value: 'source_device' }];
  readonly fields = { text: 'text', value: 'value' };
  readonly optimizationStatus = optimizationStatus;
  readonly groupLabel = groupLabel;
  days = 7;
  campaign = '';
  dimension: 'source' | 'device' | 'browser' | 'source_device' = 'source';
  private request?: Subscription;
  private generation = 0;

  constructor() {
    effect(() => {
      this.sessions.session();
      this.allowed();
      this.clear();
    });
    inject(DestroyRef).onDestroy(() => { this.generation++; this.request?.unsubscribe(); });
  }

  clear(): void {
    this.generation++;
    this.request?.unsubscribe();
    this.report.set(null);
    this.busy.set(false);
    this.error.set('');
  }

  chooseOrganization(id: string): void {
    this.organization.set(id);
    this.campaign = '';
    this.clear();
  }

  load(): void {
    this.clear();
    if (!this.allowed()) return;
    const campaign = this.campaign.trim();
    if (campaign && (!this.organization() || !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(campaign))) {
      this.error.set('Select an organization and enter a valid campaign or General Fund ID.');
      return;
    }
    if (![1, 7, 30].includes(this.days)) return;
    const end = Math.floor(Date.now() / 1000);
    const generation = this.generation;
    this.busy.set(true);
    this.request = this.service.read({ organization: this.organization(), campaign, start: end - this.days * 86400, end }).subscribe({
      next: report => {
        if (generation !== this.generation || !this.allowed()) return;
        this.report.set(report);
        this.busy.set(false);
      },
      error: () => {
        if (generation !== this.generation) return;
        this.error.set('Report unavailable. Check API deployment, access, and read limits. No partial totals are displayed.');
        this.busy.set(false);
      },
    });
  }
}
