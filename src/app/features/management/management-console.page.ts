import { DialogUtility } from '@syncfusion/ej2-angular-popups';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { OrganizationActivitySummaryComponent } from './organization-activity-summary.component';

import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { catchError, of, switchMap } from 'rxjs';
import { Router, RouterLink } from '@angular/router';
import {
  AuthSession,
  AuthSessionService,
  organizationIdFor,
} from '../../core/auth/auth-session.service';
import { MyAccountService } from '../my-account/my-account.service';
import { OrganizationWorkspaceHeaderComponent } from '../../shared/layout/organization-workspace-header/organization-workspace-header.component';

@Component({
  selector: 'app-newui-dashboard',
  imports: [
    ButtonModule,
    RouterLink,
    OrganizationActivitySummaryComponent,
    OrganizationWorkspaceHeaderComponent,
  ],
  styleUrl: './management-console.page.css',

  templateUrl: './management-console.page.html',
})
export class ManagementConsolePage implements OnInit {
  private readonly router = inject(Router);
  readonly denied = this.router.url?.includes('operationsDenied=1');
  private readonly sessions = inject(AuthSessionService);
  private readonly sessionChanges = toObservable(this.sessions.session);
  private readonly accounts = inject(MyAccountService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly subscriptionDetails = signal<Record<string, unknown> | null>(null);
  readonly subscriptionError = signal('');
  readonly operationsAccess = inject(OperationsAccessService);
  constructor() {
    void this.operationsAccess.refresh();
  }

  ngOnInit(): void {
    // This stored source invitation is a navigation hint, never permission to join.
    if (this.isOrganizationType() && localStorage.getItem('communityId')?.trim()) {
      void this.router.navigate(['/organization-dashboard']);
    }
    this.sessionChanges
      .pipe(
        switchMap((session) => {
          this.subscriptionDetails.set(null);
          this.subscriptionError.set('');
          if (!session || !organizationIdFor(session)) return of(null);
          return this.accounts.getSubscription(session).pipe(
            catchError(() => {
              this.subscriptionError.set(
                'Subscription details could not be refreshed. Reload to try again.',
              );
              return of(null);
            }),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((subscription) => {
        const details = subscription?.['subscription_details'];
        this.subscriptionDetails.set(
          details && typeof details === 'object' && !Array.isArray(details)
            ? (details as Record<string, unknown>)
            : null,
        );
      });
  }

  isPlatformDashboard(): boolean {
    const access = this.operationsAccess.access();
    return access.allowed;
  }

  isAllowedCampaignManagement(): boolean {
    return this.isOrganizationType() || this.staffPrivilege('access_donation');
  }

  isAllowedStoreManagement(): boolean {
    return this.isOrganizationType() || this.staffPrivilege('access_store');
  }

  isAllowedEventManagement(): boolean {
    return this.isOrganizationType() || this.staffPrivilege('access_ticket');
  }

  isAllowedReports(): boolean {
    return this.isOrganizationType() || this.staffPrivilege('access_reporting');
  }

  isAllowedRaffleManagement(): boolean {
    return this.isOrganizationType() || this.staffPrivilege('access_raffle');
  }

  isAllowedAuctions(): boolean {
    return this.isOrganizationType() || this.staffPrivilege('access_auction');
  }

  isAllowedCRM(): boolean {
    return this.isOrganizationType() || this.staffPrivilege('access_crm');
  }

  isAllowedClass(): boolean {
    return this.isOrganizationType() || this.staffPrivilege('access_class');
  }

  showRevenueChannels(): boolean {
    if (this.isPlatformDashboard()) return this.operationsAccess.hasModuleAccess('DonationsPledges','Campaigns','Events','Auctions','Raffles','Stores','Classes');
    return (
      this.isPlatformDashboard() ||
      this.isAllowedStoreManagement() ||
      this.isAllowedEventManagement() ||
      this.isAllowedRaffleManagement() ||
      this.isAllowedAuctions() ||
      this.isAllowedClass()
    );
  }

  showBackOfficeTools(): boolean {
    if (this.isPlatformDashboard()) return this.operationsAccess.hasModuleAccess('Optimization','AccountManagement','CRM','Support');
    return (
      this.isPlatformDashboard() ||
      this.isAllowedReports() ||
      this.showStaffMemberHeader() ||
      this.isAllowedCRM() ||
      this.isAllowedCommunity() ||
      this.isAllowedPersonalization() ||
      this.isAllowedOperations()
    );
  }

  showStaffMemberHeader(): boolean {
    return this.isPlatformDashboard() ? this.operationsAccess.administrator() : this.isOrganizationType() || this.staffPrivilege('access_staff_member');
  }

  isAllowedOperations(): boolean {
    return this.operationsAccess.administrator();
  }

  isAllowedCommunity(): boolean {
    return (
      (this.isOrganizationType() && this.hasPremiumSubscription()) ||
      this.staffPrivilege('access_community')
    );
  }

  isAllowedPersonalization(): boolean {
    return (
      (this.isOrganizationType() && this.hasPremiumSubscriptionOrBrandingAddon()) ||
      this.staffPrivilege('access_personalization')
    );
  }

  handleNoAccess(module: string): void {
    DialogUtility.alert({
      title: 'Access required',
      content: `You don't have access to ${module}. Please contact your Organization Admin for additional access.`,
      showCloseIcon: true,
    });
  }

  private get account(): AuthSession | null {
    return this.sessions.session();
  }

  private isOrganizationType(): boolean {
    return this.account?.accountType.toLowerCase() === 'organization';
  }

  isStaffMemberType(): boolean {
    return this.account?.accountType.toLowerCase() === 'staff';
  }

  private staffPrivilege(key: string): boolean {
    return this.isStaffMemberType() && this.account?.privilege?.[key] === true;
  }

  private hasPremiumSubscription(): boolean {
    const subscription = String(
      this.account?.subscriptionInfo?.['subscription'] ?? '',
    ).toLowerCase();
    return subscription === 'premium' || subscription === 'impact';
  }

  private hasPremiumSubscriptionOrBrandingAddon(): boolean {
    if (this.hasPremiumSubscription()) {
      return true;
    }

    const details = this.subscriptionDetails() ?? this.account?.subscriptionDetails;
    const addOns = details?.['subscription_addons'];
    return Array.isArray(addOns) && addOns.some((addon) => isActiveBrandingAddon(addon));
  }
}

function isActiveBrandingAddon(addon: unknown): boolean {
  if (typeof addon !== 'object' || addon === null) {
    return false;
  }

  const record = addon as Record<string, unknown>;
  return record['name'] === 'White Label Branding' && record['status_state'] === 'active';
}
