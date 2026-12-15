import { permits, routeAllowed } from '../../core/auth/operations-modules';
import { CampaignSupportHistoryComponent } from './campaign-support-history.component';
import { CampaignOverviewComponent } from './campaign-overview.component';
import { CampaignSupportActionsComponent } from './campaign-support-actions.component';
import { CampaignOrganizationLookupComponent } from './campaign-organization-lookup.component';
import { CampaignInventoryComponent } from './campaign-inventory.component';
import { CampaignInventoryRecord } from './campaign-inventory.model';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { CampaignService } from '../campaign/campaign.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { CampaignRecordType, CampaignSupportContext } from './campaign-support.model';
import { Component, DestroyRef, computed, effect, inject, signal, untracked } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { ManagementBannerComponent } from '../../shared/layout/management-banner.component';

import { CAMPAIGN_MANAGEMENT_TABS } from './campaign-management-navigation';


@Component({
  selector: 'app-campaign-management-page',
  imports: [CampaignSupportHistoryComponent, CampaignOverviewComponent, CampaignSupportActionsComponent, CampaignOrganizationLookupComponent, CampaignInventoryComponent, ButtonModule, TextBoxModule, RouterLink, TabModule, AccountWorkspaceHeaderComponent, ManagementBannerComponent],
  templateUrl: './campaign-management.page.html',
  styleUrl: './campaign-management.page.css',
})
export class CampaignManagementPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly campaigns = inject(CampaignService);
  private readonly sessions = inject(AuthSessionService);
  private readonly operations = inject(OperationsAccessService);
  private readonly supportRevision = signal(0);
  readonly organization = signal('');
  readonly selectedRecord = signal<{ id: string; type: CampaignRecordType } | null>(null);
  readonly support = signal<CampaignSupportContext | null>(null);
  readonly supportLoading = signal(false);
  readonly supportError = signal('');
  organizationInput = '';
  readonly permitted = computed(() => {
    const access = this.operations.access();
    return permits(access, 'Campaigns');
  });
  readonly tabs = CAMPAIGN_MANAGEMENT_TABS;
  readonly view = signal(0);

  constructor() {
    this.route.queryParamMap.pipe(takeUntilDestroyed(inject(DestroyRef))).subscribe(query => {
      const organization = query.get('organization') ?? '';
      this.organizationInput = organization;
      this.organization.set(organization);
      const id = query.get('record');
      const type = query.get('type');
      this.selectedRecord.set(id && (type === 'campaign' || type === 'general_fund') ? { id, type } : null);
    });
    effect(onCleanup => {
      this.supportRevision();
      const session = this.sessions.session();
      const allowed = this.permitted();
      const organization = this.organization();
      const record = this.selectedRecord();
      untracked(() => {
        this.support.set(null);
        this.supportError.set('');
        this.supportLoading.set(false);
        if (!session || !allowed || !organization) return;
        this.supportLoading.set(true);
        const response = record
          ? this.campaigns.getPlatformSupportContext(organization, record.id, record.type)
          : this.campaigns.getPlatformSupportContext(organization);
        const request = response.subscribe({
          next: context => {
            if (this.sessions.session() !== session || !this.permitted() || this.organization() !== organization) return;
            if (context.operator_id !== session.accountId) {
              this.supportError.set('Operator identity changed. Sign in again.');
            } else this.support.set(context);
            this.supportLoading.set(false);
          },
          error: () => {
            this.support.set(null);
            this.supportLoading.set(false);
            this.supportError.set('Unable to verify this organization. Check the ID and your Platform Account access, then retry.');
          },
        });
        onCleanup(() => request.unsubscribe());
      });
    });
    this.route.data.pipe(takeUntilDestroyed(inject(DestroyRef))).subscribe(data => {
      const index = this.tabs.findIndex(tab => tab.path === data['campaignView']);
      this.view.set(index < 0 ? 0 : index);
    });
  }

  supportRecord(record: CampaignInventoryRecord): void {
    void this.router.navigate(['/operations/campaigns/support'], { queryParams: { organization: record.organization_id, record: record.record_id, type: record.record_type } });
  }

  chooseOrganization(id: string): void {
    this.organizationInput = id;
    this.selectOrganization();
  }

  selectOrganization(): void {
    this.support.set(null);
    this.selectedRecord.set(null);
    this.organization.set(this.organizationInput.trim());
    this.supportRevision.update(value => value + 1);
    void this.router.navigate([], { relativeTo: this.route, queryParams: { organization: this.organizationInput.trim() || null, record: null, type: null }, queryParamsHandling: 'merge' });
  }

  selectView(index: number): void {
    const tab = this.tabs[index];
    if (!tab || index === this.view()) return;
    void this.router.navigate(['/operations/campaigns', tab.path], { queryParamsHandling: 'preserve' });
  }
}
