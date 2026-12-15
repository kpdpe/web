import { forkJoin, timeout } from 'rxjs';
import { HomePageConfigurationService } from '../home-page-configuration/home-page-configuration.service';
import { Component, EventEmitter, Input, Output, effect, inject, signal } from '@angular/core';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { CampaignService } from '../campaign/campaign.service';
import { arrayFromApi } from '../../core/api/api-response';

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-sms-tracking-campaign',
  imports: [DropDownListModule, ButtonModule],
  templateUrl: './sms-tracking-campaign.component.html',
  styleUrl: './sms-tracking-campaign.component.css',
})
export class SmsTrackingCampaignComponent {
  @Input() disabled = false;
  @Input() value = '';
  @Output() valueChange = new EventEmitter<string>();
  private readonly sessions = inject(AuthSessionService);
  private readonly campaigns = inject(CampaignService);
  private readonly dashboard = inject(HomePageConfigurationService);
  readonly options = signal<{ id: string; name: string }[]>([]);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly fields = { text: 'name', value: 'id' };
  readonly reload = signal(0);

  constructor() {
    effect(onCleanup => {
      const account = organizationIdFor(this.sessions.session());
      this.reload();
      this.options.set([]);
      this.error.set('');
      if (!account) return;
      this.loading.set(true);
      const request = forkJoin({campaigns:this.campaigns.getCampaigns(account), dashboard:this.dashboard.getDashboardInfo(account)})
        .pipe(timeout(15000)).subscribe({
        next: response => {
          const rows = arrayFromApi<Record<string, unknown>>(response.campaigns, 'campaigns', 'items');
          const generalID = response.dashboard.general_fund_qrcode_id || response.dashboard.open_campaigns
            ?.find(row => row.campaign?.trim().toLowerCase() === 'general fund')?.qrcode_id;
          this.options.set([...(generalID ? [{id: "offering:" + generalID, name: "General Fund"}] : []), ...rows.map(row => ({
            id: String(row['campaign_id'] || row['CampaignID'] || row['qrcode_id'] || row['id'] || ''),
            name: String(row['name'] || row['campaign_name'] || row['Name'] || 'Untitled campaign'),
          })).filter(row => !!row.id)]);
          this.loading.set(false);
        },
        error: () => { this.error.set('Unable to load your campaigns. Retry before selecting a tracking campaign.'); this.loading.set(false); },
      });
      onCleanup(() => request.unsubscribe());
    });
  }
}
