import { appEnvironment } from '../../core/config/app-environment';
import { nestedCapitalizedErrorMessage as errorMessage } from '../../core/api/api-error';
import { trimmedStringValue as stringValue } from '../../shared/forms/value-conversion';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { OrganizationWorkspaceHeaderComponent } from '../../shared/layout/organization-workspace-header/organization-workspace-header.component';
import {
  canManageStaff,
  canManageStaffTarget,
  isStaffOwner,
} from '../../core/auth/staff-management-access';
import { OperationsAccessService } from '../../core/auth/operations-access.service';

import { Component, OnInit, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { MaskedTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { StaffMemberService, staffObject } from './staff-member.service';

type PermissionKey =
  | 'access_staff_member'
  | 'access_donation'
  | 'access_store'
  | 'access_ticket'
  | 'access_reporting'
  | 'access_raffle'
  | 'access_auction'
  | 'access_crm'
  | 'access_billing'
  | 'access_class'
  | 'access_personalization'
  | 'access_community'
  | 'access_operations';

@Component({
  selector: 'app-staff-member-edit-page',
  imports: [
    OrganizationWorkspaceHeaderComponent,
    ButtonModule,
    MaskedTextBoxModule,
    ReactiveFormsModule,
    RouterLink,
    SwitchModule,
    TextBoxModule,
  ],
  templateUrl: './staff-member-edit.page.html',
  styleUrl: './staff-member-edit.page.css',
})
export class StaffMemberEditPage implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly sessions = inject(AuthSessionService);
  private readonly staffService = inject(StaffMemberService);
  private readonly operationsAccess = inject(OperationsAccessService);

  readonly permissionError = this.operationsAccess.error;
  readonly designationBusy = signal(false);
  readonly staffId = signal('');
  readonly staffCount = signal(0);
  readonly saving = signal(false);
  readonly targetAllowed = signal(true);
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error'>('info');
  readonly permissions: readonly { key: PermissionKey; label: string }[] = [
    { key: 'access_donation', label: 'Allow Campaign Management' },
    { key: 'access_store', label: 'Allow Store Management' },
    { key: 'access_ticket', label: 'Allow Event Management' },
    { key: 'access_reporting', label: 'Allow Reporting' },
    { key: 'access_raffle', label: 'Allow Raffle Management' },
    { key: 'access_auction', label: 'Allow Auction Management' },
    { key: 'access_crm', label: 'Allow CRM' },
    { key: 'access_billing', label: 'Allow Billing Management' },
    { key: 'access_class', label: 'Allow Class Management' },
    { key: 'access_personalization', label: 'Allow Personalization' },
    { key: 'access_community', label: 'Allow Community Management' },
    { key: 'access_staff_member', label: 'Manage Staff Members' },
    { key: 'access_operations', label: 'Allow Operations Management' },
  ];

  canDesignateOrganization(): boolean {
    return (
      this.sessions.session()?.accountType.toLowerCase() === 'organization' &&
      this.operationsAccess.access().is_platform_operator
    );
  }

  setPlatformDesignation(enabled: boolean | undefined): void {
    if (!this.canDesignateOrganization() || this.designationBusy() || enabled === undefined) return;
    this.designationBusy.set(true);
    this.staffService.setPlatformDesignation(this.organizationId(), enabled).subscribe({
      next: () => {
        void this.operationsAccess.refresh().then(() => {
          this.updateOperationsControl();
          this.designationBusy.set(false);
          this.setStatus(
            'info',
            enabled
              ? 'Platform organization access enabled.'
              : 'Organization-based Operations access removed.',
          );
        });
      },
      error: (error: unknown) => {
        this.designationBusy.set(false);
        this.setStatus(
          'error',
          errorMessage(error, 'Unable to change platform organization access.'),
        );
      },
    });
  }

  private updateOperationsControl(): void {
    for (const permission of this.permissions) {
      const control = this.form.controls.staff_privilege.controls[permission.key];
      const allowed =
        this.targetAllowed() &&
        (this.isOwner()
          ? permission.key !== 'access_operations' || this.canAssignOperations()
          : !['access_staff_member', 'access_operations'].includes(permission.key) &&
            this.sessions.session()?.privilege?.[permission.key] === true);
      if (allowed && (permission.key !== 'access_community' || this.isPremiumSubscription()))
        control.enable();
      else control.disable();
    }
  }

  isOwner(): boolean {
    return isStaffOwner(this.sessions.session());
  }

  canAssignOperations(): boolean {
    return this.isOwner() && this.operationsAccess.canDelegate();
  }

  allPrivilegesSelected(): boolean {
    const controls = this.form.controls.staff_privilege.controls;
    const available = this.visiblePermissions().filter(
      (permission) => controls[permission.key].enabled,
    );
    return (
      available.length > 0 &&
      available.every((permission) => controls[permission.key].value === true)
    );
  }

  selectAllPrivileges(checked: boolean | undefined): void {
    if (checked === undefined) return;
    const group = this.form.controls.staff_privilege;
    for (const permission of this.visiblePermissions()) {
      const control = group.controls[permission.key];
      if (control.enabled) {
        control.setValue(checked);
        control.markAsDirty();
      }
    }
    group.markAsTouched();
  }

  visiblePermissions(): readonly { key: PermissionKey; label: string }[] {
    return this.permissions.filter(
      (permission) =>
        (permission.key !== 'access_operations' || this.canAssignOperations()) &&
        (permission.key !== 'access_staff_member' || this.isOwner()),
    );
  }

  readonly form = this.fb.group({
    email: ['', [Validators.required, noWhitespaceValidator, Validators.email]],
    first_name: ['', [Validators.required, noWhitespaceValidator]],
    last_name: ['', [Validators.required, noWhitespaceValidator]],
    phone: ['', [Validators.required, noWhitespaceValidator, Validators.minLength(10)]],
    staff_id: [''],
    staff_privilege: this.fb.group(
      {
        access_staff_member: [{ value: false, disabled: !this.isOwner() }],
        access_operations: [{ value: false, disabled: !this.canAssignOperations() }],
        access_donation: [false],
        access_store: [false],
        access_ticket: [false],
        access_reporting: [false],
        access_raffle: [false],
        access_auction: [false],
        access_crm: [false],
        access_billing: [false],
        access_class: [false],
        access_personalization: [false],
        access_community: [{ value: false, disabled: !this.isPremiumSubscription() }],
      },
      { validators: atLeastOneSwitchValidator },
    ),
  });

  ngOnInit(): void {
    this.staffId.set(this.route.snapshot.paramMap.get('staffid') ?? '');
    if (this.staffId()) this.targetAllowed.set(false);
    this.updateOperationsControl();
    void this.operationsAccess.refresh().then(() => {
      this.updateOperationsControl();
    });
    this.loadStaffCount();
    if (this.staffId()) this.loadStaffMember();
  }

  showError(controlName: 'email' | 'first_name' | 'last_name' | 'phone', key: string): boolean {
    const control = this.form.controls[controlName];
    return control.touched && control.hasError(key);
  }

  saveStaffMember(): void {
    if (this.saving() || !this.targetAllowed() || !canManageStaff(this.sessions.session())) return;
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    if (!this.staffId() && !this.canCreateStaff()) {
      this.setStatus(
        'error',
        'Staff limit reached for your current plan. Please upgrade your subscription.',
      );
      return;
    }

    const organizationId = this.organizationId();
    if (!organizationId)
      return this.setStatus('error', 'Your session has timed out. Please log in again.');
    const raw = this.form.getRawValue();
    const request: Record<string, unknown> = {
      first_name: raw.first_name,
      last_name: raw.last_name,
      phone: raw.phone,
      staff_privilege: raw.staff_privilege,
    };
    if (!this.staffId()) request['email'] = raw.email;

    this.saving.set(true);
    this.setStatus('info', 'Saving staff member...');
    const save$ = this.staffId()
      ? this.staffService.updateOrganizationStaffMember(organizationId, this.staffId(), request)
      : this.staffService.saveOrganizationStaffMember(organizationId, request);

    save$.subscribe({
      next: () => void this.router.navigate(['/staffmember']),
      error: (error: unknown) => {
        this.saving.set(false);
        this.setStatus('error', errorMessage(error, 'Unable to save staff member.'));
      },
    });
  }

  private loadStaffMember(): void {
    const organizationId = this.organizationId();
    if (!organizationId)
      return this.setStatus('error', 'Your session has timed out. Please log in again.');
    this.staffService.getOrganizationStaffMemberDetails(organizationId, this.staffId()).subscribe({
      next: (response) => {
        const staff = staffObject(response);
        const privilege = staff.privilege ?? staff.staff_privilege ?? {};
        this.targetAllowed.set(
          canManageStaffTarget(this.sessions.session(), {
            ...staff,
            organization_staff_id: this.staffId(),
          }),
        );
        if (!this.targetAllowed())
          this.setStatus('error', 'Only the organization owner can manage this staff member.');
        this.form.patchValue({
          email: stringValue(staff.email),
          first_name: stringValue(staff.first_name),
          last_name: stringValue(staff.last_name),
          phone: stringValue(staff.phone),
          staff_id: stringValue(staff.organization_staff_id ?? staff.staff_id),
          staff_privilege: {
            access_staff_member: privilege.access_staff_member === true,
            access_operations: privilege.access_operations === true,
            access_donation: privilege.access_donation === true,
            access_store: privilege.access_store === true,
            access_ticket: privilege.access_ticket === true,
            access_reporting: privilege.access_reporting === true,
            access_raffle: privilege.access_raffle === true,
            access_auction: privilege.access_auction === true,
            access_crm: privilege.access_crm === true,
            access_billing: privilege.access_billing === true,
            access_class: privilege.access_class === true,
            access_personalization: privilege.access_personalization === true,
            access_community: privilege.access_community === true,
          },
        });
        this.updateOperationsControl();
      },
      error: (error: unknown) => {
        this.targetAllowed.set(false);
        this.updateOperationsControl();
        this.setStatus('error', errorMessage(error, 'Unable to load staff member.'));
      },
    });
  }

  private loadStaffCount(): void {
    const organizationId = this.organizationId();
    if (!organizationId) return;
    this.staffService.getOrganizationStaffMembers(organizationId).subscribe({
      next: (response) => {
        const list = Array.isArray(response) ? response : [];
        this.staffCount.set(list.length);
      },
    });
  }

  private canCreateStaff(): boolean {
    const session = this.sessions.session();
    const subscriptionInfo = session?.subscriptionInfo;
    const subscription = String(subscriptionInfo?.['subscription'] ?? '').toLowerCase();
    const available = subscriptionInfo?.['available_subscriptions'];
    if (typeof available !== 'object' || available === null || !subscription) return true;
    const plan = (available as Record<string, Record<string, unknown>>)[subscription];
    const allowance = Number(plan?.['staff_allowance'] ?? 0);
    return allowance <= 0 ? true : this.staffCount() < allowance;
  }

  private isPremiumSubscription(): boolean {
    const subscription = String(
      this.sessions.session()?.subscriptionInfo?.['subscription'] ?? '',
    ).toLowerCase();
    return subscription === 'premium' || subscription === 'impact';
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

function noWhitespaceValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  return typeof value === 'string' && value.trim().length === 0 ? { whitespace: true } : null;
}

function atLeastOneSwitchValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.getRawValue();
  if (typeof value !== 'object' || value === null) return { atLeastOneRequiredBool: true };
  return Object.values(value as Record<string, unknown>).some((entry) => entry === true)
    ? null
    : { atLeastOneRequiredBool: true };
}
