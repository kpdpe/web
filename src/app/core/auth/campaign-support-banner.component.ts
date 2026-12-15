import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CAMPAIGN_EDITOR_CONTEXT, supportManagementPath } from './campaign-editor-context';
@Component({
  selector: 'app-campaign-support-banner', imports: [RouterLink, ButtonModule],
  templateUrl: './campaign-support-banner.component.html', styleUrl: './campaign-support-banner.component.css',
})
export class CampaignSupportBannerComponent { readonly support = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  supportPath(): string {
    const type = this.support?.creationChannel ?? this.support?.value.record?.record_type;
    return supportManagementPath(type) + '/support';
  }
}
