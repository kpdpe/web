import { moduleIds, operationsModules, ModuleId } from '../../core/auth/operations-modules';
import { DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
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
import { OperationsService } from '../operations/operations.service';
import { PlatformAccount } from '../operations/platform-account.model';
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
import { ButtonModule, SwitchModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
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
    SwitchModule, CheckBoxModule,
    TextBoxModule,
  ],
  templateUrl: './staff-member-edit.page.html',
  styleUrl: './staff-member-edit.page.css',
})
export class StaffMemberEditPage implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly sessions = inject(AuthSessionService);
  private readonly staffService = inject(StaffMemberService);
  private readonly operationsAccess = inject(OperationsAccessService);

  private readonly operations = inject(OperationsService, { optional: true });
  readonly platformMode = this.route.snapshot?.data?.['platformStaff'] === true;
  private readonly originalOrganizationId =
    this.route.snapshot?.paramMap?.get('organizationId') ?? '';
  readonly organizationLoading = signal(false);
  private readonly staffTargetAllowed = signal(false);
  readonly targetOrganization = signal<PlatformAccount | null>(null);
  private platformAllowed(): boolean {
    if (!this.platformMode) return false;
    const access = this.operationsAccess.access();
    return (
      this.platformMode && access.allowed && (access.can_delegate || access.is_platform_operator)
    );
  }
  listPath(): string[] {
    return [this.platformMode ? '/operations/staff' : '/staffmember'];
  }
  listQuery(): Record<string, string> {
    return this.platformMode ? { organization: this.organizationId() } : {};
  }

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
      !this.platformMode &&
      this.sessions.session()?.accountType.toLowerCase() === 'organization' &&
      this.operationsAccess.access().is_platform_operator
    );
  }

  setPlatformDesignation(enabled: boolean | undefined): void {
    if (!this.canDesignateOrganization() || this.designationBusy() || enabled === undefined) return;
    this.designationBusy.set(true);
    this.staffService
      .setPlatformDesignation(this.organizationId(), enabled)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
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
    if (this.platformMode) {
      this.targetAllowed.set(
        this.platformAllowed() &&
          !!this.targetOrganization() &&
          (!this.staffId() || this.staffTargetAllowed()),
      );
    }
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
    return this.platformAllowed() || isStaffOwner(this.sessions.session());
  }

  readonly moduleIds = moduleIds;
  readonly moduleLabels = operationsModules;
  private accessVersion?: string;
  readonly selectedModules = signal<ModuleId[]>([]);
  modulesEdited = false;
  changeModules(values: ModuleId[]): void {
    this.modulesEdited = true;
    this.selectedModules.set([...new Set(values)]);
  }
  toggleModule(id: ModuleId, enabled: boolean): void {
    this.changeModules(enabled ? [...this.selectedModules(), id] : this.selectedModules().filter(value => value !== id));
  }

  canAssignOperations(): boolean {
    if (this.platformMode)
      return this.platformAllowed() && this.targetOrganization()?.is_platform_account === true;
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
    if (this.platformMode) {
      this.targetAllowed.set(false);
      this.organizationLoading.set(true);
      this.operations!.getPlatformAccount(this.organizationId())
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (organization) => {
            this.organizationLoading.set(false);
            this.targetOrganization.set(organization);
            if (!this.staffId()) this.targetAllowed.set(this.platformAllowed());
            this.updateOperationsControl();
          },
          error: (error) => {
            this.organizationLoading.set(false);
            this.targetOrganization.set(null);
            this.targetAllowed.set(false);
            this.updateOperationsControl();
            this.setStatus(
              'error',
              errorMessage(error, 'Unable to verify the selected organization.'),
            );
          },
        });
    }
    this.loadStaffCount();
    if (this.staffId()) this.loadStaffMember();
  }

  showError(controlName: 'email' | 'first_name' | 'last_name' | 'phone', key: string): boolean {
    const control = this.form.controls[controlName];
    return control.touched && control.hasError(key);
  }

  saveStaffMember(): void {
    if (
      this.saving() ||
      !this.targetAllowed() ||
      !(this.platformMode
        ? this.platformAllowed() && this.targetOrganization()
        : canManageStaff(this.sessions.session()))
    )
      return;
    if (
      this.platformMode &&
      this.route.snapshot.paramMap.get('organizationId') !== this.originalOrganizationId
    ) {
      this.setStatus('error', 'Organization context changed. Reload this page before saving.');
      return;
    }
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
    const staffId = this.staffId();
    const raw = this.form.getRawValue();
    const request: Record<string, unknown> = {
      ...(this.accessVersion ? { operations_access_version: this.accessVersion } : {}),
      first_name: raw.first_name,
      last_name: raw.last_name,
      phone: raw.phone,
      staff_privilege: raw.staff_privilege,
    };
    if (this.canAssignOperations() && (!staffId || this.modulesEdited))
      request['allowed_operations_modules'] = raw.staff_privilege.access_operations ? this.selectedModules() : [];
    if (!staffId) request['email'] = raw.email;

    this.saving.set(true);
    this.setStatus('info', 'Saving staff member...');
    const save$ = staffId
      ? this.staffService.updateOrganizationStaffMember(organizationId, staffId, request)
      : this.staffService.saveOrganizationStaffMember(organizationId, request);

    save$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        void this.router.navigate(this.listPath(), {
          queryParams: this.listQuery(),
          state: { staffMemberSaved: staffId ? 'updated' : 'created' },
        });
      },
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
    this.staffService
      .getOrganizationStaffMemberDetails(organizationId, this.staffId())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          const staff = staffObject(response);
          this.accessVersion = staff.operations_access_version;
          this.selectedModules.set(moduleIds.filter(id => staff.allowed_operations_modules?.includes(id)));
          this.modulesEdited = false;
          const privilege = staff.privilege ?? staff.staff_privilege ?? {};
          this.staffTargetAllowed.set(
            this.platformMode
              ? this.platformAllowed() && this.staffId() !== this.sessions.session()?.accountId
              : canManageStaffTarget(this.sessions.session(), {
                  ...staff,
                  organization_staff_id: this.staffId(),
                }),
          );
          this.targetAllowed.set(this.staffTargetAllowed());
          if (!this.staffTargetAllowed())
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
    this.staffService
      .getOrganizationStaffMembers(organizationId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          const list = Array.isArray(response) ? response : [];
          this.staffCount.set(list.length);
        },
      });
  }

  private canCreateStaff(): boolean {
    // The backend enforces the selected organization's subscription allowance.
    if (this.platformMode) return !!this.targetOrganization();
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
      this.platformMode
        ? (this.targetOrganization()?.plan ?? '')
        : (this.sessions.session()?.subscriptionInfo?.['subscription'] ?? ''),
    ).toLowerCase();
    return subscription === 'premium' || subscription === 'impact';
  }

  organizationHomeUrl(): string {
    return `${appEnvironment.campaignSiteUrl}/campaign?organizationid=${encodeURIComponent(this.organizationId())}`;
  }
  private organizationId(): string {
    if (this.platformMode) return this.originalOrganizationId;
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
