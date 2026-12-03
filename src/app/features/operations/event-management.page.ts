import { effect, untracked } from '@angular/core';
import { CampaignService } from '../campaign/campaign.service';
import { CampaignSupportContext } from './campaign-support.model';
import { CampaignSupportHistoryComponent } from './campaign-support-history.component';
import { of } from 'rxjs';
import { CampaignInventoryComponent } from './campaign-inventory.component';
import { CampaignInventoryRecord } from './campaign-inventory.model';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { ManagementBannerComponent } from '../../shared/layout/management-banner.component';
import { CampaignOrganizationLookupComponent } from './campaign-organization-lookup.component';
import { ChannelCreationOverviewComponent } from './channel-creation-overview.component';
import { OperationsService } from './operations.service';
import { PlatformRecordsState } from './platform-records-state';
import { CHANNELS, PlatformChannelRecord } from './platform-channel.model';
import { organizationDate } from '../../shared/ui/organization-date';
import { normalizeTrustedResourceUrl } from '../../shared/security/trusted-resource-url';

@Component({
  selector: 'app-event-operations-management',
  imports: [FormsModule, RouterLink, ButtonModule, GridModule, TextBoxModule, TabModule, AccountWorkspaceHeaderComponent,
    ManagementBannerComponent, CampaignOrganizationLookupComponent, ChannelCreationOverviewComponent, CampaignInventoryComponent, CampaignSupportHistoryComponent],
  providers: [PageService, SortService],
  templateUrl: './event-management.page.html', styleUrl: './event-management.page.css',
})
export class EventManagementPage {
  private readonly campaigns = inject(CampaignService);
  readonly context = signal<CampaignSupportContext | null>(null);
  private readonly api = inject(OperationsService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  readonly channel: 'event' | 'raffle' | 'auction' | 'store' | 'class' = this.route.snapshot.data['channel'] ?? 'event';
  readonly config = CHANNELS[this.channel];
  readonly managementPath = '/operations/' + this.config.path;
  readonly bannerImage = this.channel === 'class' ? '/assets/management-console/time-management.png' : '/assets/management-console/' + (this.channel === 'raffle' ? 'raffel' : this.channel) + '.webp';
  readonly state = new PlatformRecordsState<PlatformChannelRecord>(
    () => of([]),
    row => this.api.getPlatformChannelRecord(this.channel, row.record_id), row => row.channel === this.channel, 2);
  readonly organization = signal(this.route.snapshot.queryParamMap.get('organization') ?? '');
  readonly view = signal(this.route.snapshot.data['eventView'] ?? 'overview');
  readonly tabs = [{text:'Overview', iconCss:'bi bi-grid', path:'overview'},
    {text:'All ' + this.config.plural, iconCss:this.config.icon, path:'all'},
    {text:'Admin Support', iconCss:'bi bi-headset', path:'support'}];
  readonly selectedIndex = computed(() => this.tabs.findIndex(tab => tab.path === this.view()));
  readonly rows = computed(() => this.state.records().filter(row =>
    (!this.organization() || row.organization_id === this.organization()) &&
    (!this.state.search() || [row.name, row.record_id, row.organization_name].some(value => value?.toLowerCase().includes(this.state.search().toLowerCase())))));
  readonly sort = {columns:[{field:'create_date',direction:'Descending'}]};
  readonly page = {pageSize:20,pageSizes:[20,50,100]};
  constructor() {
    effect(cleanup => {
      const row=this.state.selected();
      untracked(() => { this.context.set(null); if(!row) return;
        const request=this.campaigns.getPlatformSupportContext(row.organization_id,row.record_id,this.channel).subscribe({
          next: value => this.context.set(value), error: () => this.state.detailError.set('Unable to verify event support access. Refresh and select the event again.') });
        cleanup(() => request.unsubscribe());
      });
    });
    this.route.data.pipe(takeUntilDestroyed(inject(DestroyRef))).subscribe(data => this.view.set(data['eventView'] || 'overview'));
  }
  selectOrganization(id: string): void { this.organization.set(id); this.state.closeDetails();
    void this.router.navigate([], {relativeTo:this.route,queryParams:{organization:id || null},queryParamsHandling:'merge'}); }
  selectView(index: number): void { const tab=this.tabs[index]; if(tab) void this.router.navigate([this.managementPath,tab.path],{queryParamsHandling:'preserve'}); }
  supportInventory(row: CampaignInventoryRecord): void { this.support({record_id:row.record_id,channel:this.channel,organization_id:row.organization_id,organization_name:row.organization_name,name:row.name,time_zone:row.time_zone || '',currency:row.currency}); }
  support(row: PlatformChannelRecord): void { this.view.set('support'); this.organization.set(row.organization_id); void this.state.open(row,false);
    void this.router.navigate([], {relativeTo:this.route,queryParams:{organization:row.organization_id},queryParamsHandling:'merge'}); }
  date(value: string | undefined, zone: string): string { const effective=zone?.trim() || 'UTC'; const result=organizationDate(value,effective); return result==='—'?result:result+(effective==='UTC'?' (UTC)':''); }
  source(value?: string): string { return value==='ai_guided'?'AI Guided':value==='ai_assistant_journey'?'AI Assistant Journey':'Expert'; }
  url(row: PlatformChannelRecord): string { const url=normalizeTrustedResourceUrl(row.give_now_url); return url==='about:blank'?'':url; }
}
