import { appEnvironment } from '../../core/config/app-environment';
import { topLevelErrorMessage as errorMessage } from '../../core/api/api-error';
import { trimmedStringValue as stringValue } from '../../shared/forms/value-conversion';
import { searchGrid } from '../../shared/search/grid-search';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { confirmAction } from '../../shared/ui/confirm-action';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { OrganizationWorkspaceHeaderComponent } from '../../shared/layout/organization-workspace-header/organization-workspace-header.component';
import { canManageStaffTarget } from '../../core/auth/staff-management-access';

import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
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
    TextBoxModule,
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
  private readonly router = inject(Router);

  readonly staffMembers = signal<readonly Record<string, unknown>[]>([]);
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error'>('info');
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
  readonly menu = [
    {
      label: 'Staff Members',
      icon: '/assets/management-console/staff-member.webp',
    },
  ];

  ngOnInit(): void {
    this.loadStaffMembers();
  }

  search(event: Event): void {
    searchGrid(event, this.grid);
  }

  canManageRow(row: Record<string, unknown>): boolean {
    return canManageStaffTarget(this.sessions.session(), row);
  }

  addStaffMember(): void {
    void this.router.navigate(['/staffmember/add']);
  }

  readonly recoveryPending = signal(false);
  async sendRecovery(staff: StaffMember): Promise<void> {
    if (
      this.recoveryPending() ||
      !this.canManageRow({ ...staff }) ||
      !staff.organization_staff_id ||
      !(await confirmAction('Send username and password recovery to ' + staff.email + '?'))
    )
      return;
    const session = this.sessions.session();
    const org = organizationIdFor(session);
    this.recoveryPending.set(true);
    this.staffService.sendStaffRecovery(org, staff.organization_staff_id).subscribe({
      next: () => {
        this.recoveryPending.set(false);
        this.setStatus('info', 'Account recovery sent.');
      },
      error: (error: unknown) => {
        this.recoveryPending.set(false);
        this.setStatus('error', errorMessage(error, 'Unable to send account recovery.'));
      },
    });
  }
  editStaffMember(staffId: unknown): void {
    const id = stringValue(staffId);
    if (!id) return this.setStatus('error', 'Staff member id is missing.');
    const row = this.staffMembers().find((item) => item['organization_staff_id'] === id);
    if (!row || !this.canManageRow(row)) return;
    void this.router.navigate(['/staffmember/edit', id]);
  }

  async deleteStaffMember(staffId: unknown): Promise<void> {
    const id = stringValue(staffId);
    if (!id) return this.setStatus('error', 'Staff member id is missing.');
    const row = this.staffMembers().find((item) => item['organization_staff_id'] === id);
    if (!row || !this.canManageRow(row)) return;
    if (!(await confirmAction('Delete this staff member?'))) return;
    const organizationId = this.organizationId();
    if (!organizationId)
      return this.setStatus('error', 'Your session has timed out. Please log in again.');

    this.staffService.deleteOrganizationStaffMember(organizationId, id).subscribe({
      next: () => {
        this.setStatus('info', 'Staff member deleted successfully.');
        this.loadStaffMembers();
      },
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to delete staff member.')),
    });
  }

  private loadStaffMembers(): void {
    const organizationId = this.organizationId();
    if (!organizationId)
      return this.setStatus('error', 'Your session has timed out. Please log in again.');
    this.setStatus('info', 'Loading staff members...');

    this.staffService.getOrganizationStaffMembers(organizationId).subscribe({
      next: (response) => {
        const rows = staffArray(response).map((staff) => toStaffRow(staff));
        this.staffMembers.set(rows);
        this.setStatus('info', rows.length ? '' : 'No records to display.');
      },
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to load staff members.')),
    });
  }

  organizationHomeUrl(): string {
    return `${appEnvironment.campaignSiteUrl}/campaign?organizationid=${encodeURIComponent(this.organizationId())}`;
  }
  private organizationId(): string {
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
