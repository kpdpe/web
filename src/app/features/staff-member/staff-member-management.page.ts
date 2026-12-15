import { GuideDialogComponent, GuideTopic } from '../../shared/ui/guide-dialog.component';
import { CampaignService } from '../campaign/campaign.service';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { ManagementBannerComponent } from '../../shared/layout/management-banner.component';
import { CampaignOrganizationLookupComponent } from '../operations/campaign-organization-lookup.component';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { Subscription } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DestroyRef } from '@angular/core';
import { appEnvironment } from '../../core/config/app-environment';
import { errorMessage } from '../../core/api/api-error';
import { trimmedStringValue as stringValue } from '../../shared/forms/value-conversion';
import { searchGrid } from '../../shared/search/grid-search';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { confirmAction } from '../../shared/ui/confirm-action';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { OrganizationWorkspaceHeaderComponent } from '../../shared/layout/organization-workspace-header/organization-workspace-header.component';
import { canManageStaffTarget } from '../../core/auth/staff-management-access';

import { Component, OnInit, ViewChild, computed, inject, signal } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import {
  GridComponent,
  GridModule,
  PageService,
  SearchService,
  SortService,
} from '@syncfusion/ej2-angular-grids';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { StaffMember, StaffMemberService, staffArray } from './staff-member.service';

@Component({
  selector: 'app-staff-member-management-page',
  imports: [
    TabModule,
    ManagementBannerComponent,
    GuideDialogComponent,
    TextBoxModule,
    CampaignOrganizationLookupComponent,
    OrganizationWorkspaceHeaderComponent,
    ButtonModule,
    GridModule,
    RouterLink,
  ],
  providers: [PageService, SearchService, SortService],
  templateUrl: './staff-member-management.page.html',
  styleUrl: './staff-member-management.page.css',
})
export class StaffMemberManagementPage implements OnInit {
  @ViewChild('grid') private readonly grid?: GridComponent;

  private readonly sessions = inject(AuthSessionService);
  private readonly staffService = inject(StaffMemberService);
  private readonly campaigns = inject(CampaignService);
  readonly guideVisible = signal(false);
  readonly guideTopics: readonly GuideTopic[] = [
    {
      title: 'Add a staff member',
      steps: [
        'If you see an organization selector, choose the organization you want to manage.',
        'Search for the email address to check whether the person is already listed.',
        'Select Add Staff Member and enter their contact details.',
        'Choose the permissions they need for their role, then select Save Staff Member.',
      ],
    },
    {
      title: 'Update staff permissions',
      steps: [
        'Search for the staff member and verify their email address.',
        'Select Edit Staff Member in their row.',
        'Review the permission switches and enable only the access they need.',
        'Select Save Staff Member and review the updated permissions in the list.',
      ],
    },
    {
      title: 'Send account recovery',
      steps: [
        'Find the staff member and check that their email address is correct.',
        'Select Send account recovery in their row if available.',
        'Verify the address in the confirmation prompt before sending the recovery email.',
        'Wait for the account recovery confirmation before closing the page.',
      ],
    },
  ];
  readonly selectedOrganizationName = signal('');
  private defaultOrganizationRequest?: Subscription;
  private readonly router = inject(Router);
  private readonly savedAction =
    this.router.getCurrentNavigation?.()?.extras.state?.['staffMemberSaved'] ??
    (inject(Location).getState() as { staffMemberSaved?: unknown } | null)?.staffMemberSaved;
  readonly saveSuccess =
    this.savedAction === 'updated'
      ? 'Staff member details updated successfully.'
      : this.savedAction === 'created'
        ? 'Staff member created successfully.'
        : '';

  private readonly route = inject(ActivatedRoute);
  private readonly access = inject(OperationsAccessService);
  private readonly destroyRef = inject(DestroyRef);
  readonly platformMode = this.route.snapshot.data['platformStaff'] === true;
  readonly selectedOrganization = signal('');
  readonly loading = signal(false);
  readonly nextCursor = signal('');
  private cursor = '';
  private previousCursors: string[] = [];
  private request?: Subscription;
  private loadRevision = 0;
  readonly canPrevious = signal(false);

  chooseOrganization(id: string): void {
    void this.router.navigate(['/operations/staff'], { queryParams: { organization: id } });
  }
  nextPage(): void {
    if (this.loading() || !this.nextCursor()) return;
    this.previousCursors.push(this.cursor);
    this.cursor = this.nextCursor();
    this.loadStaffMembers();
  }
  previousPage(): void {
    if (this.loading() || !this.previousCursors.length) return;
    this.cursor = this.previousCursors.pop() ?? '';
    this.loadStaffMembers();
  }
  refresh(): void {
    if (
      this.platformMode &&
      !this.selectedOrganization() &&
      !this.route.snapshot.queryParamMap?.has('organization')
    ) {
      this.resolveDefaultOrganization();
      return;
    }
    this.loadStaffMembers();
  }
  private platformAllowed(): boolean {
    const access = this.access.access();
    return (
      this.platformMode && access.allowed && (access.can_delegate || access.is_platform_operator)
    );
  }
  private rowOrganization(row: Record<string, unknown>): string {
    return this.platformMode
      ? stringValue(row['organization_id']) || this.organizationId()
      : this.organizationId();
  }

  readonly staffMembers = signal<readonly Record<string, unknown>[]>([]);
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error'>('info');
  readonly deleteSuccess = signal('');
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
  readonly view = signal(0);
  readonly loaded = signal(false);
  readonly tabs = [
    { text: 'Overview', iconCss: 'bi bi-grid' },
    { text: 'All Staff Members', iconCss: 'bi bi-people' },
  ];
  readonly attentionStaff = computed(() =>
    this.staffMembers().filter((row) => !!this.attentionReason(row)),
  );
  readonly visibleStaff = computed(() =>
    this.view() === 2 ? this.attentionStaff() : this.staffMembers(),
  );
  readonly cards = computed(() => [
    { label: 'Total Staff Members', value: this.staffMembers().length, icon: 'bi bi-people' },
    {
      label: 'With Permissions',
      value: this.staffMembers().filter((row) => row['permissionSummary'] !== '-').length,
      icon: 'bi bi-check-circle',
    },
    {
      label: 'Staff Managers',
      value: this.staffMembers().filter((row) => this.isManager(row)).length,
      icon: 'bi bi-person-gear',
    },
    {
      label: 'Need Attention',
      value: this.attentionStaff().length,
      icon: 'bi bi-exclamation-triangle',
    },
  ]);

  attentionReason(row: Record<string, unknown>): string {
    const reasons: string[] = [];
    if (!stringValue(row['email'])) reasons.push('Missing email');
    if (!stringValue(row['first_name']) || !stringValue(row['last_name']))
      reasons.push('Incomplete name');
    if (row['permissionSummary'] === '-') reasons.push('No permissions assigned');
    return reasons.join(' · ');
  }

  private isManager(row: Record<string, unknown>): boolean {
    const privileges = (row['privilege'] ?? row['staff_privilege'] ?? {}) as Record<
      string,
      unknown
    >;
    return privileges['access_staff_member'] === true;
  }

  ngOnInit(): void {
    this.destroyRef.onDestroy(() => {
      this.request?.unsubscribe();
      this.defaultOrganizationRequest?.unsubscribe();
    });
    if (this.platformMode) {
      this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
        this.defaultOrganizationRequest?.unsubscribe();
        if (!params.has('organization')) {
          this.resolveDefaultOrganization();
          return;
        }
        this.selectedOrganizationName.set('');
        this.selectedOrganization.set(params.get('organization') ?? '');
        this.resolveSelectedOrganizationName();
        this.cursor = '';
        this.previousCursors = [];
        this.loadStaffMembers();
      });
    } else this.loadStaffMembers();
  }

  private resolveSelectedOrganizationName(): void {
    const organizationId = this.selectedOrganization();
    if (!organizationId || !this.platformAllowed()) return;
    this.defaultOrganizationRequest = this.campaigns
      .findPlatformCampaignOrganizations(organizationId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (result) => {
          if (this.selectedOrganization() !== organizationId) return;
          const organization = result?.items?.find((row) => row.organization_id === organizationId);
          this.selectedOrganizationName.set(organization?.name ?? '');
        },
        // The staff request owns load errors; a missing label must not block it.
        error: () => {},
      });
  }

  private resolveDefaultOrganization(): void {
    this.request?.unsubscribe();
    ++this.loadRevision;
    this.staffMembers.set([]);
    this.loaded.set(false);
    this.selectedOrganization.set('');
    this.nextCursor.set('');
    this.canPrevious.set(false);
    if (!this.platformAllowed()) return;
    this.loading.set(true);
    this.setStatus('info', 'Finding giveanywhere…');
    this.defaultOrganizationRequest = this.campaigns
      .findPlatformCampaignOrganizations('giveanywhere')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (result) => {
          const matches = (result?.items ?? []).filter(
            (row) =>
              row.organization_id === 'giveanywhere' ||
              row.name?.trim().toLowerCase() === 'giveanywhere',
          );
          this.loading.set(false);
          if (matches.length !== 1) {
            this.setStatus(
              'error',
              'Could not uniquely find giveanywhere. Select an organization above or refresh to retry.',
            );
            return;
          }
          this.selectedOrganization.set(matches[0].organization_id);
          this.selectedOrganizationName.set(matches[0].name);
          this.cursor = '';
          this.previousCursors = [];
          this.loadStaffMembers();
        },
        error: (error: unknown) => {
          this.loading.set(false);
          this.setStatus(
            'error',
            errorMessage(
              error,
              'Unable to find giveanywhere. Select an organization above or refresh to retry.',
            ),
          );
        },
      });
  }

  search(event: Event): void {
    searchGrid(event, this.grid);
  }

  canManageRow(row: Record<string, unknown>): boolean {
    if (this.platformMode)
      return (
        this.platformAllowed() &&
        !!this.rowOrganization(row) &&
        !!row['organization_staff_id'] &&
        row['organization_staff_id'] !== this.sessions.session()?.accountId
      );
    return canManageStaffTarget(this.sessions.session(), row);
  }

  addStaffMember(): void {
    if (this.platformMode && !this.organizationId()) return;
    void this.router.navigate(
      this.platformMode
        ? ['/operations/staff', this.organizationId(), 'add']
        : ['/staffmember/add'],
    );
  }

  readonly recoveryPending = signal(false);
  async sendRecovery(staff: StaffMember): Promise<void> {
    const revision = this.loadRevision;
    if (
      this.recoveryPending() ||
      !this.canManageRow({ ...staff }) ||
      !staff.organization_staff_id ||
      !(await confirmAction('Send username and password recovery to ' + staff.email + '?'))
    )
      return;
    if (revision !== this.loadRevision || !this.canManageRow({ ...staff })) return;
    const org = this.rowOrganization({ ...staff });
    this.recoveryPending.set(true);
    this.staffService.sendStaffRecovery(org, staff.organization_staff_id).subscribe({
      next: () => {
        this.recoveryPending.set(false);
        this.setStatus('info', 'Account recovery sent.');
      },
      error: (error: unknown) => {
        this.recoveryPending.set(false);
        this.setStatus('error', errorMessage(error, 'Unable to send account recovery.', true));
      },
    });
  }
  editStaffMember(staffId: unknown): void {
    const id = stringValue(staffId);
    if (!id) return this.setStatus('error', 'Staff member id is missing.');
    const row = this.staffMembers().find((item) => item['organization_staff_id'] === id);
    if (!row || !this.canManageRow(row)) return;
    void this.router.navigate(
      this.platformMode
        ? ['/operations/staff', this.rowOrganization(row), 'edit', id]
        : ['/staffmember/edit', id],
    );
  }

  async deleteStaffMember(staffId: unknown): Promise<void> {
    const id = stringValue(staffId);
    if (!id) return this.setStatus('error', 'Staff member id is missing.');
    const row = this.staffMembers().find((item) => item['organization_staff_id'] === id);
    if (!row || !this.canManageRow(row)) return;
    const revision = this.loadRevision;
    this.deleteSuccess.set('');
    if (
      !(await confirmAction('Delete this staff member?')) ||
      revision !== this.loadRevision ||
      !this.canManageRow(row)
    )
      return;
    const organizationId = this.rowOrganization(row);
    if (!organizationId)
      return this.setStatus('error', 'Your session has timed out. Please log in again.');

    this.staffService.deleteOrganizationStaffMember(organizationId, id).subscribe({
      next: () => {
        this.deleteSuccess.set('Staff member deleted successfully.');
        this.loadStaffMembers();
      },
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to delete staff member.', true)),
    });
  }

  private loadStaffMembers(): void {
    this.request?.unsubscribe();
    const revision = ++this.loadRevision;
    this.staffMembers.set([]);
    this.loaded.set(false);
    this.nextCursor.set('');
    this.canPrevious.set(this.previousCursors.length > 0);
    const organizationId = this.organizationId();
    if (this.platformMode && !this.platformAllowed()) return;
    if (!organizationId && !this.platformMode)
      return this.setStatus('error', 'Your session has timed out. Please log in again.');
    this.loading.set(true);
    this.setStatus('info', 'Loading staff members...');
    if (this.platformMode && !organizationId) {
      this.request = this.staffService.platformDirectory(this.cursor).subscribe({
        next: (result) => {
          if (revision !== this.loadRevision) return;
          this.staffMembers.set(result.items.map(toStaffRow));
          this.loaded.set(true);
          this.nextCursor.set(result.next_cursor);
          this.loading.set(false);
          this.setStatus(
            'info',
            result.items.length
              ? ''
              : result.next_cursor
                ? 'No staff on this page. Continue to the next page.'
                : 'No staff members found.',
          );
        },
        error: (error) => {
          this.loading.set(false);
          this.setStatus('error', errorMessage(error, 'Unable to load staff directory.', true));
        },
      });
      return;
    }

    this.request = this.staffService.getOrganizationStaffMembers(organizationId).subscribe({
      next: (response) => {
        if (revision !== this.loadRevision) return;
        this.loading.set(false);
        const rows = staffArray(response).map((staff) =>
          toStaffRow({ ...staff, organization_id: organizationId }),
        );
        this.staffMembers.set(rows);
        this.loaded.set(true);
        this.setStatus('info', rows.length ? '' : 'No records to display.');
      },
      error: (error: unknown) => {
        this.loading.set(false);
        this.setStatus('error', errorMessage(error, 'Unable to load staff members.', true));
      },
    });
  }

  organizationHomeUrl(): string {
    return `${appEnvironment.campaignSiteUrl}/campaign?organizationid=${encodeURIComponent(this.organizationId())}`;
  }
  private organizationId(): string {
    if (this.platformMode) return this.selectedOrganization();
    const session = this.sessions.session();
    return stringValue(organizationIdFor(session));
  }

  private setStatus(type: 'info' | 'error', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }
}

function toStaffRow(staff: StaffMember): Record<string, unknown> {
  const privilege = staff.privilege ?? staff.staff_privilege ?? {};
  return {
    ...staff,
    organization_staff_id: stringValue(staff.organization_staff_id ?? staff.staff_id ?? staff.id),
    permissionSummary: privilegeSummary(privilege as Record<string, unknown>),
  };
}

function privilegeSummary(privilege: Record<string, unknown>): string {
  const labels: Record<string, string> = {
    access_donation: 'Campaign',
    access_store: 'Store',
    access_ticket: 'Event',
    access_reporting: 'Reporting',
    access_raffle: 'Raffle',
    access_auction: 'Auction',
    access_crm: 'CRM',
    access_billing: 'Billing',
    access_class: 'Class',
    access_personalization: 'Personalization',
    access_community: 'Community',
    access_operations: 'Operations',
    access_staff_member: 'Staff Management',
  };
  const enabled = Object.entries(labels)
    .filter(([key]) => privilege[key] === true)
    .map(([, label]) => label);
  return enabled.length ? enabled.join(', ') : '-';
}
