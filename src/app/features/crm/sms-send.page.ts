import { CRM_SUPPORT_CONTEXT } from '../../core/auth/crm-support-context';
import { MarketingNavigationComponent } from '../marketing/marketing-navigation.component';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { SmsCampaignsComponent } from './sms-campaigns.component';

@Component({
  selector: 'app-sms-send-page',
  imports: [MarketingNavigationComponent,RouterLink, ButtonModule, AccountWorkspaceHeaderComponent, SmsCampaignsComponent],
  templateUrl: './sms-send.page.html',
  styleUrl: './sms-send.page.css',
})
export class SmsSendPage {
  readonly support = inject(CRM_SUPPORT_CONTEXT, { optional: true });
  readonly crmPath = (path: string): string => this.support?.path(path) ?? path;
}
