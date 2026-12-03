import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { MarketingNavigationComponent } from './marketing-navigation.component';

@Component({
  selector: 'app-marketing',
  imports: [ButtonModule,RouterLink, AccountWorkspaceHeaderComponent, MarketingNavigationComponent],
  templateUrl: './marketing.page.html',
  styleUrl: './marketing.page.css',
})
export class MarketingPage {
  readonly access = inject(OperationsAccessService);
}
