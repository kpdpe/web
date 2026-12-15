import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { GuideDialogComponent, GuideTopic } from '../../shared/ui/guide-dialog.component';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { CommissionDashboardComponent } from '../operations/commission-dashboard.component';
import { ReferralProgramComponent } from '../operations/referral-program.component';

@Component({
  selector: 'app-platform-referrals',
  imports: [RouterLink, ButtonModule, AccountWorkspaceHeaderComponent, GuideDialogComponent, ReferralProgramComponent, CommissionDashboardComponent],
  templateUrl: './referrals.page.html',
  styleUrl: './referrals.page.css',
})
export class PlatformReferralsPage {
  readonly operations = inject(OperationsAccessService);
  readonly allowed = computed(() => {
    const access = this.operations.access();
    return this.operations.hasModuleAccess('Referrals','ReferralCommissions');
  });
  readonly activeSection = signal<'program' | 'commissions'>(this.operations.hasModuleAccess('Referrals') ? 'program' : this.operations.hasModuleAccess('ReferralCommissions') ? 'commissions' : 'program');
  readonly sectionTitle = computed(() =>
    this.activeSection() === 'program' ? 'Referral Program' : 'Referral Commission Dashboard',
  );
  readonly commissionIcon = PLATFORM_ICONS.revenueOverview;
  readonly referralIcon = PLATFORM_ICONS.referralProgram;
  readonly guideVisible = signal(false);
  readonly guideTopics: readonly GuideTopic[] = [{
    title: 'Referral Program',
    steps: [
      'Review existing referral programs or search for a program.',
      'Select Add Referral to create a program, or Edit to update an existing program.',
      'Use Delete only when a program is no longer needed and confirm the existing deletion prompt.',
    ],
  }];
}
