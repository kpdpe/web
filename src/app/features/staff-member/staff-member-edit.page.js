import { organizationIdFor } from '../../core/auth/auth-session.service';
import { OrganizationWorkspaceHeaderComponent } from '../../shared/layout/organization-workspace-header/organization-workspace-header.component';
import { canManageStaff, canManageStaffTarget, isStaffOwner, } from '../../core/auth/staff-management-access';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { NgFor, NgIf } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { MaskedTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { StaffMemberService, staffObject } from './staff-member.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-inputs";
import * as i3 from "@angular/forms";
function StaffMemberEditPage_p_54_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 63);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("error", ctx_r0.statusType() === "error");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function StaffMemberEditPage_div_55_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 64)(1, "div", 65)(2, "label", 66);
    i0.ɵɵtext(3, "Platform organization");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "ejs-switch", 67);
    i0.ɵɵlistener("change", function StaffMemberEditPage_div_55_Template_ejs_switch_change_4_listener($event) { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.setPlatformDesignation($event.checked)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "p", 68);
    i0.ɵɵtext(6, " Allows this organization's owner to use Operations Management and delegate access to staff. Turning this off removes access granted through this organization. ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("checked", ctx_r0.canAssignOperations())("disabled", ctx_r0.designationBusy());
} }
function StaffMemberEditPage_ejs_textbox_61_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "ejs-textbox", 69);
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    i0.ɵɵcontrol();
} }
function StaffMemberEditPage_ejs_textbox_62_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "ejs-textbox", 70);
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    i0.ɵɵproperty("readonly", true);
    i0.ɵɵcontrol();
} }
function StaffMemberEditPage_small_63_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 71);
    i0.ɵɵtext(1, "Email is required");
    i0.ɵɵelementEnd();
} }
function StaffMemberEditPage_small_64_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 71);
    i0.ɵɵtext(1, "Please enter valid email");
    i0.ɵɵelementEnd();
} }
function StaffMemberEditPage_small_69_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 71);
    i0.ɵɵtext(1, "First Name is required");
    i0.ɵɵelementEnd();
} }
function StaffMemberEditPage_small_74_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 71);
    i0.ɵɵtext(1, "Last Name is required");
    i0.ɵɵelementEnd();
} }
function StaffMemberEditPage_small_79_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 71);
    i0.ɵɵtext(1, "Phone Number is required");
    i0.ɵɵelementEnd();
} }
function StaffMemberEditPage_small_80_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 71);
    i0.ɵɵtext(1, "Please enter valid Phone Number");
    i0.ɵɵelementEnd();
} }
function StaffMemberEditPage_p_88_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 72);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.permissionError(), " ");
} }
function StaffMemberEditPage_div_89_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 65)(1, "label", 73);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-switch", 74);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const permission_r3 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵattribute("for", permission_r3.key);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(permission_r3.label);
    i0.ɵɵadvance();
    i0.ɵɵproperty("id", permission_r3.key)("formControlName", permission_r3.key);
    i0.ɵɵcontrol();
} }
function StaffMemberEditPage_p_90_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 71);
    i0.ɵɵtext(1, " Please select at least one privilege ");
    i0.ɵɵelementEnd();
} }
export class StaffMemberEditPage {
    fb = inject(FormBuilder);
    route = inject(ActivatedRoute);
    router = inject(Router);
    sessions = inject(AuthSessionService);
    staffService = inject(StaffMemberService);
    operationsAccess = inject(OperationsAccessService);
    permissionError = this.operationsAccess.error;
    designationBusy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "designationBusy" }] : /* istanbul ignore next */ []));
    staffId = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "staffId" }] : /* istanbul ignore next */ []));
    staffCount = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "staffCount" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    targetAllowed = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "targetAllowed" }] : /* istanbul ignore next */ []));
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    permissions = [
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
    canDesignateOrganization() {
        return (this.sessions.session()?.accountType.toLowerCase() === 'organization' &&
            this.operationsAccess.access().is_platform_operator);
    }
    setPlatformDesignation(enabled) {
        if (!this.canDesignateOrganization() || this.designationBusy() || enabled === undefined)
            return;
        this.designationBusy.set(true);
        this.staffService.setPlatformDesignation(this.organizationId(), enabled).subscribe({
            next: () => {
                void this.operationsAccess.refresh().then(() => {
                    this.updateOperationsControl();
                    this.designationBusy.set(false);
                    this.setStatus('info', enabled
                        ? 'Platform organization access enabled.'
                        : 'Organization-based Operations access removed.');
                });
            },
            error: (error) => {
                this.designationBusy.set(false);
                this.setStatus('error', errorMessage(error, 'Unable to change platform organization access.'));
            },
        });
    }
    updateOperationsControl() {
        for (const permission of this.permissions) {
            const control = this.form.controls.staff_privilege.controls[permission.key];
            const allowed = this.targetAllowed() &&
                (this.isOwner()
                    ? permission.key !== 'access_operations' || this.canAssignOperations()
                    : !['access_staff_member', 'access_operations'].includes(permission.key) &&
                        this.sessions.session()?.privilege?.[permission.key] === true);
            if (allowed && (permission.key !== 'access_community' || this.isPremiumSubscription()))
                control.enable();
            else
                control.disable();
        }
    }
    isOwner() {
        return isStaffOwner(this.sessions.session());
    }
    canAssignOperations() {
        return this.isOwner() && this.operationsAccess.canDelegate();
    }
    allPrivilegesSelected() {
        const controls = this.form.controls.staff_privilege.controls;
        const available = this.visiblePermissions().filter((permission) => controls[permission.key].enabled);
        return (available.length > 0 &&
            available.every((permission) => controls[permission.key].value === true));
    }
    selectAllPrivileges(checked) {
        if (checked === undefined)
            return;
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
    visiblePermissions() {
        return this.permissions.filter((permission) => (permission.key !== 'access_operations' || this.canAssignOperations()) &&
            (permission.key !== 'access_staff_member' || this.isOwner()));
    }
    form = this.fb.group({
        email: ['', [Validators.required, noWhitespaceValidator, Validators.email]],
        first_name: ['', [Validators.required, noWhitespaceValidator]],
        last_name: ['', [Validators.required, noWhitespaceValidator]],
        phone: ['', [Validators.required, noWhitespaceValidator, Validators.minLength(10)]],
        staff_id: [''],
        staff_privilege: this.fb.group({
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
        }, { validators: atLeastOneSwitchValidator }),
    });
    ngOnInit() {
        this.staffId.set(this.route.snapshot.paramMap.get('staffid') ?? '');
        if (this.staffId())
            this.targetAllowed.set(false);
        this.updateOperationsControl();
        void this.operationsAccess.refresh().then(() => {
            this.updateOperationsControl();
        });
        this.loadStaffCount();
        if (this.staffId())
            this.loadStaffMember();
    }
    showError(controlName, key) {
        const control = this.form.controls[controlName];
        return control.touched && control.hasError(key);
    }
    saveStaffMember() {
        if (this.saving() || !this.targetAllowed() || !canManageStaff(this.sessions.session()))
            return;
        this.form.markAllAsTouched();
        if (this.form.invalid)
            return;
        if (!this.staffId() && !this.canCreateStaff()) {
            this.setStatus('error', 'Staff limit reached for your current plan. Please upgrade your subscription.');
            return;
        }
        const organizationId = this.organizationId();
        if (!organizationId)
            return this.setStatus('error', 'Your session has timed out. Please log in again.');
        const raw = this.form.getRawValue();
        const request = {
            first_name: raw.first_name,
            last_name: raw.last_name,
            phone: raw.phone,
            staff_privilege: raw.staff_privilege,
        };
        if (!this.staffId())
            request['email'] = raw.email;
        this.saving.set(true);
        this.setStatus('info', 'Saving staff member...');
        const save$ = this.staffId()
            ? this.staffService.updateOrganizationStaffMember(organizationId, this.staffId(), request)
            : this.staffService.saveOrganizationStaffMember(organizationId, request);
        save$.subscribe({
            next: () => void this.router.navigate(['/staffmember']),
            error: (error) => {
                this.saving.set(false);
                this.setStatus('error', errorMessage(error, 'Unable to save staff member.'));
            },
        });
    }
    loadStaffMember() {
        const organizationId = this.organizationId();
        if (!organizationId)
            return this.setStatus('error', 'Your session has timed out. Please log in again.');
        this.staffService.getOrganizationStaffMemberDetails(organizationId, this.staffId()).subscribe({
            next: (response) => {
                const staff = staffObject(response);
                const privilege = staff.privilege ?? staff.staff_privilege ?? {};
                this.targetAllowed.set(canManageStaffTarget(this.sessions.session(), {
                    ...staff,
                    organization_staff_id: this.staffId(),
                }));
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
            error: (error) => {
                this.targetAllowed.set(false);
                this.updateOperationsControl();
                this.setStatus('error', errorMessage(error, 'Unable to load staff member.'));
            },
        });
    }
    loadStaffCount() {
        const organizationId = this.organizationId();
        if (!organizationId)
            return;
        this.staffService.getOrganizationStaffMembers(organizationId).subscribe({
            next: (response) => {
                const list = Array.isArray(response) ? response : [];
                this.staffCount.set(list.length);
            },
        });
    }
    canCreateStaff() {
        const session = this.sessions.session();
        const subscriptionInfo = session?.subscriptionInfo;
        const subscription = String(subscriptionInfo?.['subscription'] ?? '').toLowerCase();
        const available = subscriptionInfo?.['available_subscriptions'];
        if (typeof available !== 'object' || available === null || !subscription)
            return true;
        const plan = available[subscription];
        const allowance = Number(plan?.['staff_allowance'] ?? 0);
        return allowance <= 0 ? true : this.staffCount() < allowance;
    }
    isPremiumSubscription() {
        const subscription = String(this.sessions.session()?.subscriptionInfo?.['subscription'] ?? '').toLowerCase();
        return subscription === 'premium' || subscription === 'impact';
    }
    organizationId() {
        const session = this.sessions.session();
        return stringValue(organizationIdFor(session));
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    static ɵfac = function StaffMemberEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || StaffMemberEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: StaffMemberEditPage, selectors: [["app-staff-member-edit-page"]], decls: 96, vars: 22, consts: [[1, "inside-body-content", "campaign-admin", "web-campaign-page", "staffmember-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-7", "col-md-7", "col-sm-7", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/staffmember"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "col-lg-5", "col-md-5", "col-sm-5", "col-12", "align-self-center"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/management-console/staff-member.webp", "alt", "", 1, "img-fluid", "topFeatures-icon-images", "w-100", "staffmember-guide-image"], ["aria-hidden", "true", 1, "web-guide-me", "platform-guide-trigger"], [1, "web-guide-camera"], [1, "terms-sections-list", "web-campaign-list-section"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/staffmember", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3"], ["ejs-button", "", "routerLink", "/home", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["aria-label", "Staff sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "staffmember-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "routerLink", "/staffmember", 1, "web-campaign-menu-item", "active"], ["src", "/assets/management-console/staff-member.webp", "alt", "", "aria-hidden", "true"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "profile-settings"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid", "staffmember-edit-form", 3, "ngSubmit", "formGroup"], [1, "tabel-data", "table-preview-box", "staffmember-form-card"], [1, "d-flex", "justify-content-between", "align-items-center", "flex-wrap", "staffmember-form-title-row"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3", 3, "disabled"], ["class", "home-config-status", 3, "error", 4, "ngIf"], ["class", "border rounded p-3 mb-4", 4, "ngIf"], [1, "row", "staffmember-details-grid"], [1, "col-lg-6", "col-md-6", "col-sm-12", "col-12", "staffmember-fields"], [1, "form-group", "mb-2"], ["for", "staff-email", 1, "form-lable-update"], ["type", "email", "id", "staff-email", "cssClass", "staff-contact-input", "formControlName", "email", "placeholder", "name@organization.org", 4, "ngIf"], ["type", "email", "id", "staff-email", "cssClass", "staff-contact-input", "formControlName", "email", "placeholder", "name@organization.org", 3, "readonly", 4, "ngIf"], ["class", "e-error", 4, "ngIf"], ["for", "staff-first_name", 1, "form-lable-update"], ["id", "staff-first_name", "cssClass", "staff-contact-input", "formControlName", "first_name", "placeholder", "Enter first name"], ["for", "staff-last_name", 1, "form-lable-update"], ["id", "staff-last_name", "cssClass", "staff-contact-input", "formControlName", "last_name", "placeholder", "Enter last name"], ["for", "staff-phone", 1, "form-lable-update"], ["mask", "000-000-0000", "id", "staff-phone", "cssClass", "staff-contact-input", "formControlName", "phone", "placeholder", "000-000-0000"], ["formGroupName", "staff_privilege", 1, "col-lg-6", "col-md-6", "col-sm-12", "col-12"], [1, "staffmember-permissions-header"], [1, "staffmember-permission-row", "staffmember-select-all"], ["for", "staff-select-all", 1, "form-lable-update"], ["id", "staff-select-all", 3, "change", "checked"], ["class", "e-error", "role", "alert", 4, "ngIf"], ["class", "staffmember-permission-row", 4, "ngFor", "ngForOf"], [1, "staffmember-form-actions"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "disabled"], ["ejs-button", "", "routerLink", "/staffmember", 1, "btn", "custom-btn", "lightBtn", "py-2"], [1, "home-config-status"], [1, "border", "rounded", "p-3", "mb-4"], [1, "staffmember-permission-row"], ["for", "platform-organization", 1, "form-lable-update"], ["id", "platform-organization", 3, "change", "checked", "disabled"], [1, "text-muted", "mb-0"], ["type", "email", "id", "staff-email", "cssClass", "staff-contact-input", "formControlName", "email", "placeholder", "name@organization.org"], ["type", "email", "id", "staff-email", "cssClass", "staff-contact-input", "formControlName", "email", "placeholder", "name@organization.org", 3, "readonly"], [1, "e-error"], ["role", "alert", 1, "e-error"], [1, "form-lable-update"], [3, "id", "formControlName"]], template: function StaffMemberEditPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-organization-workspace-header");
            i0.ɵɵelementStart(1, "main", 0)(2, "section", 1)(3, "article", 2)(4, "div", 3)(5, "div", 4)(6, "div", 5)(7, "h1", 6);
            i0.ɵɵtext(8);
            i0.ɵɵelementStart(9, "span", 7);
            i0.ɵɵtext(10, "Staff Member");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 8)(12, "ol", 9)(13, "li", 10)(14, "a", 11);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 10)(17, "a", 12);
            i0.ɵɵtext(18, "Staff Members Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "li", 13);
            i0.ɵɵtext(20);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(21, "div", 14)(22, "div", 15)(23, "div", 16);
            i0.ɵɵelement(24, "img", 17);
            i0.ɵɵelementStart(25, "span", 18);
            i0.ɵɵelement(26, "span", 19);
            i0.ɵɵtext(27, " Guide Me");
            i0.ɵɵelementEnd()()()()()()();
            i0.ɵɵelementStart(28, "section", 20)(29, "article", 21)(30, "div", 22)(31, "div", 23)(32, "div", 24)(33, "a", 25);
            i0.ɵɵtext(34, "Go Back");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(35, "a", 26);
            i0.ɵɵtext(36, "Go To Home Page");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(37, "div", 27)(38, "aside", 28)(39, "div", 29);
            i0.ɵɵtext(40, "Team");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(41, "button", 30);
            i0.ɵɵelement(42, "img", 31);
            i0.ɵɵelementStart(43, "span");
            i0.ɵɵtext(44, "Staff Members");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(45, "div", 32)(46, "div", 33)(47, "form", 34);
            i0.ɵɵlistener("ngSubmit", function StaffMemberEditPage_Template_form_ngSubmit_47_listener() { return ctx.saveStaffMember(); });
            i0.ɵɵelementStart(48, "div", 35)(49, "div", 36)(50, "h2");
            i0.ɵɵtext(51);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(52, "button", 37);
            i0.ɵɵtext(53);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(54, StaffMemberEditPage_p_54_Template, 2, 3, "p", 38)(55, StaffMemberEditPage_div_55_Template, 7, 2, "div", 39);
            i0.ɵɵelementStart(56, "div", 40)(57, "div", 41)(58, "div", 42)(59, "label", 43);
            i0.ɵɵtext(60, "Email");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(61, StaffMemberEditPage_ejs_textbox_61_Template, 1, 0, "ejs-textbox", 44);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(62, StaffMemberEditPage_ejs_textbox_62_Template, 1, 1, "ejs-textbox", 45);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(63, StaffMemberEditPage_small_63_Template, 2, 0, "small", 46)(64, StaffMemberEditPage_small_64_Template, 2, 0, "small", 46);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(65, "div", 42)(66, "label", 47);
            i0.ɵɵtext(67, "First Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(68, "ejs-textbox", 48);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(69, StaffMemberEditPage_small_69_Template, 2, 0, "small", 46);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(70, "div", 42)(71, "label", 49);
            i0.ɵɵtext(72, "Last Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(73, "ejs-textbox", 50);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(74, StaffMemberEditPage_small_74_Template, 2, 0, "small", 46);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(75, "div", 42)(76, "label", 51);
            i0.ɵɵtext(77, "Phone Number");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(78, "ejs-maskedtextbox", 52);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(79, StaffMemberEditPage_small_79_Template, 2, 0, "small", 46)(80, StaffMemberEditPage_small_80_Template, 2, 0, "small", 46);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(81, "div", 53)(82, "div", 54);
            i0.ɵɵtext(83, "Staff Member Privileges");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(84, "div", 55)(85, "label", 56);
            i0.ɵɵtext(86, "Select All");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(87, "ejs-switch", 57);
            i0.ɵɵlistener("change", function StaffMemberEditPage_Template_ejs_switch_change_87_listener($event) { return ctx.selectAllPrivileges($event.checked); });
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(88, StaffMemberEditPage_p_88_Template, 2, 1, "p", 58)(89, StaffMemberEditPage_div_89_Template, 4, 4, "div", 59)(90, StaffMemberEditPage_p_90_Template, 2, 0, "p", 46);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(91, "div", 60)(92, "button", 61);
            i0.ɵɵtext(93);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(94, "a", 62);
            i0.ɵɵtext(95, "Cancel");
            i0.ɵɵelementEnd()()()()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.staffId() ? "Edit" : "Add", " ");
            i0.ɵɵadvance(12);
            i0.ɵɵtextInterpolate1(" ", ctx.staffId() ? "Edit Staff Member" : "Add Staff Member", " ");
            i0.ɵɵadvance(27);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.staffId() ? "Edit Staff Member" : "Add Staff Member");
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.saving() || !ctx.targetAllowed());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.saving() ? "Saving\uFFFD" : "Save Staff Member", " ");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.canDesignateOrganization());
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("ngIf", !ctx.staffId());
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.staffId());
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showError("email", "required") || ctx.showError("email", "whitespace"));
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showError("email", "email"));
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showError("first_name", "required") || ctx.showError("first_name", "whitespace"));
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showError("last_name", "required") || ctx.showError("last_name", "whitespace"));
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showError("phone", "required") || ctx.showError("phone", "whitespace"));
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showError("phone", "minlength"));
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("checked", ctx.allPrivilegesSelected());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.permissionError());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.visiblePermissions());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.form.controls.staff_privilege.touched && ctx.form.controls.staff_privilege.errors?.["atLeastOneRequiredBool"]);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.saving() || !ctx.targetAllowed());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.saving() ? "Saving\uFFFD" : "Save Staff Member", " ");
        } }, dependencies: [OrganizationWorkspaceHeaderComponent,
            ButtonModule, i1.ButtonComponent, MaskedTextBoxModule, i2.MaskedTextBoxComponent, NgFor,
            NgIf,
            ReactiveFormsModule, i3.ɵNgNoValidate, i3.NgControlStatus, i3.NgControlStatusGroup, i3.FormGroupDirective, i3.FormControlName, i3.FormGroupName, RouterLink,
            SwitchModule, i1.SwitchComponent, TextBoxModule, i2.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(StaffMemberEditPage, [{
        type: Component,
        args: [{ selector: 'app-staff-member-edit-page', imports: [
                    OrganizationWorkspaceHeaderComponent,
                    ButtonModule,
                    MaskedTextBoxModule,
                    NgFor,
                    NgIf,
                    ReactiveFormsModule,
                    RouterLink,
                    SwitchModule,
                    TextBoxModule,
                ], template: "<app-organization-workspace-header />\n\n<main class=\"inside-body-content campaign-admin web-campaign-page staffmember-admin-page\">\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-7 col-md-7 col-sm-7 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              {{ staffId() ? 'Edit' : 'Add' }} <span class=\"light-text\">Staff Member</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/staffmember\">Staff Members Management</a>\n                </li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  {{ staffId() ? 'Edit Staff Member' : 'Add Staff Member' }}\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-5 col-md-5 col-sm-5 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/management-console/staff-member.webp\"\n                alt=\"\"\n                class=\"img-fluid topFeatures-icon-images w-100 staffmember-guide-image\"\n              />\n              <span class=\"web-guide-me platform-guide-trigger\" aria-hidden=\"true\"\n                ><span class=\"web-guide-camera\"></span> Guide Me</span\n              >\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list web-campaign-list-section\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              routerLink=\"/staffmember\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3\"\n              >Go Back</a\n            >\n            <a ejs-button routerLink=\"/home\" class=\"btn custom-btn addstoreBtn py-2 mb-3\"\n              >Go To Home Page</a\n            >\n          </div>\n        </div>\n      </div>\n\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu staffmember-sidebar\"\n          aria-label=\"Staff sections\"\n        >\n          <div class=\"web-menu-section-heading\">Team</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item active\"\n            routerLink=\"/staffmember\"\n          >\n            <img src=\"/assets/management-console/staff-member.webp\" alt=\"\" aria-hidden=\"true\" />\n            <span>Staff Members</span>\n          </button>\n        </aside>\n        <div class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"profile-settings\">\n            <form\n              class=\"crm-data-imp-box bg-light p-3 border-solid staffmember-edit-form\"\n              [formGroup]=\"form\"\n              (ngSubmit)=\"saveStaffMember()\"\n            >\n              <div class=\"tabel-data table-preview-box staffmember-form-card\">\n                <div\n                  class=\"d-flex justify-content-between align-items-center flex-wrap staffmember-form-title-row\"\n                >\n                  <h2>{{ staffId() ? 'Edit Staff Member' : 'Add Staff Member' }}</h2>\n                  <button\n                    ejs-button\n                    type=\"submit\"\n                    [disabled]=\"saving() || !targetAllowed()\"\n                    class=\"btn custom-btn addstoreBtn py-2 mb-3\"\n                  >\n                    {{ saving() ? 'Saving\uFFFD' : 'Save Staff Member' }}\n                  </button>\n                </div>\n\n                <p\n                  *ngIf=\"statusMessage()\"\n                  class=\"home-config-status\"\n                  [class.error]=\"statusType() === 'error'\"\n                >\n                  {{ statusMessage() }}\n                </p>\n\n                <div *ngIf=\"canDesignateOrganization()\" class=\"border rounded p-3 mb-4\">\n                  <div class=\"staffmember-permission-row\">\n                    <label class=\"form-lable-update\" for=\"platform-organization\"\n                      >Platform organization</label\n                    >\n                    <ejs-switch\n                      id=\"platform-organization\"\n                      [checked]=\"canAssignOperations()\"\n                      [disabled]=\"designationBusy()\"\n                      (change)=\"setPlatformDesignation($event.checked)\"\n                    ></ejs-switch>\n                  </div>\n                  <p class=\"text-muted mb-0\">\n                    Allows this organization's owner to use Operations Management and delegate\n                    access to staff. Turning this off removes access granted through this\n                    organization.\n                  </p>\n                </div>\n                <div class=\"row staffmember-details-grid\">\n                  <div class=\"col-lg-6 col-md-6 col-sm-12 col-12 staffmember-fields\">\n                    <div class=\"form-group mb-2\">\n                      <label class=\"form-lable-update\" for=\"staff-email\">Email</label>\n                      <ejs-textbox\n                        *ngIf=\"!staffId()\"\n                        type=\"email\"\n                        id=\"staff-email\"\n                        cssClass=\"staff-contact-input\"\n                        formControlName=\"email\"\n                        placeholder=\"name@organization.org\"\n                      ></ejs-textbox>\n                      <ejs-textbox\n                        *ngIf=\"staffId()\"\n                        [readonly]=\"true\"\n                        type=\"email\"\n                        id=\"staff-email\"\n                        cssClass=\"staff-contact-input\"\n                        formControlName=\"email\"\n                        placeholder=\"name@organization.org\"\n                      ></ejs-textbox>\n                      <small\n                        class=\"e-error\"\n                        *ngIf=\"showError('email', 'required') || showError('email', 'whitespace')\"\n                        >Email is required</small\n                      >\n                      <small class=\"e-error\" *ngIf=\"showError('email', 'email')\"\n                        >Please enter valid email</small\n                      >\n                    </div>\n\n                    <div class=\"form-group mb-2\">\n                      <label class=\"form-lable-update\" for=\"staff-first_name\">First Name</label>\n                      <ejs-textbox\n                        id=\"staff-first_name\"\n                        cssClass=\"staff-contact-input\"\n                        formControlName=\"first_name\"\n                        placeholder=\"Enter first name\"\n                      ></ejs-textbox>\n                      <small\n                        class=\"e-error\"\n                        *ngIf=\"\n                          showError('first_name', 'required') ||\n                          showError('first_name', 'whitespace')\n                        \"\n                        >First Name is required</small\n                      >\n                    </div>\n\n                    <div class=\"form-group mb-2\">\n                      <label class=\"form-lable-update\" for=\"staff-last_name\">Last Name</label>\n                      <ejs-textbox\n                        id=\"staff-last_name\"\n                        cssClass=\"staff-contact-input\"\n                        formControlName=\"last_name\"\n                        placeholder=\"Enter last name\"\n                      ></ejs-textbox>\n                      <small\n                        class=\"e-error\"\n                        *ngIf=\"\n                          showError('last_name', 'required') || showError('last_name', 'whitespace')\n                        \"\n                        >Last Name is required</small\n                      >\n                    </div>\n\n                    <div class=\"form-group mb-2\">\n                      <label class=\"form-lable-update\" for=\"staff-phone\">Phone Number</label>\n                      <ejs-maskedtextbox\n                        mask=\"000-000-0000\"\n                        id=\"staff-phone\"\n                        cssClass=\"staff-contact-input\"\n                        formControlName=\"phone\"\n                        placeholder=\"000-000-0000\"\n                      ></ejs-maskedtextbox>\n                      <small\n                        class=\"e-error\"\n                        *ngIf=\"showError('phone', 'required') || showError('phone', 'whitespace')\"\n                        >Phone Number is required</small\n                      >\n                      <small class=\"e-error\" *ngIf=\"showError('phone', 'minlength')\"\n                        >Please enter valid Phone Number</small\n                      >\n                    </div>\n                  </div>\n\n                  <div class=\"col-lg-6 col-md-6 col-sm-12 col-12\" formGroupName=\"staff_privilege\">\n                    <div class=\"staffmember-permissions-header\">Staff Member Privileges</div>\n                    <div class=\"staffmember-permission-row staffmember-select-all\">\n                      <label class=\"form-lable-update\" for=\"staff-select-all\">Select All</label>\n                      <ejs-switch\n                        id=\"staff-select-all\"\n                        [checked]=\"allPrivilegesSelected()\"\n                        (change)=\"selectAllPrivileges($event.checked)\"\n                      ></ejs-switch>\n                    </div>\n                    <p *ngIf=\"permissionError()\" class=\"e-error\" role=\"alert\">\n                      {{ permissionError() }}\n                    </p>\n                    <div\n                      class=\"staffmember-permission-row\"\n                      *ngFor=\"let permission of visiblePermissions()\"\n                    >\n                      <label class=\"form-lable-update\" [attr.for]=\"permission.key\">{{\n                        permission.label\n                      }}</label>\n                      <ejs-switch\n                        [id]=\"permission.key\"\n                        [formControlName]=\"permission.key\"\n                      ></ejs-switch>\n                    </div>\n                    <p\n                      class=\"e-error\"\n                      *ngIf=\"\n                        form.controls.staff_privilege.touched &&\n                        form.controls.staff_privilege.errors?.['atLeastOneRequiredBool']\n                      \"\n                    >\n                      Please select at least one privilege\n                    </p>\n                  </div>\n                </div>\n\n                <div class=\"staffmember-form-actions\">\n                  <button\n                    ejs-button\n                    type=\"submit\"\n                    [disabled]=\"saving() || !targetAllowed()\"\n                    class=\"btn custom-btn addstoreBtn py-2\"\n                  >\n                    {{ saving() ? 'Saving\uFFFD' : 'Save Staff Member' }}\n                  </button>\n                  <a ejs-button routerLink=\"/staffmember\" class=\"btn custom-btn lightBtn py-2\"\n                    >Cancel</a\n                  >\n                </div>\n              </div>\n            </form>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(StaffMemberEditPage, { className: "StaffMemberEditPage", filePath: "src/app/features/staff-member/staff-member-edit.page.ts", lineNumber: 55 }); })();
function noWhitespaceValidator(control) {
    const value = control.value;
    return typeof value === 'string' && value.trim().length === 0 ? { whitespace: true } : null;
}
function atLeastOneSwitchValidator(control) {
    const value = control.getRawValue();
    if (typeof value !== 'object' || value === null)
        return { atLeastOneRequiredBool: true };
    return Object.values(value).some((entry) => entry === true)
        ? null
        : { atLeastOneRequiredBool: true };
}
function stringValue(value) {
    return value === undefined || value === null ? '' : `${value}`.trim();
}
function errorMessage(error, fallback) {
    if (typeof error === 'object' && error !== null) {
        const record = error;
        const body = record['error'];
        const message = body?.['Message'] ?? body?.['message'] ?? record['message'];
        if (typeof message === 'string' && message.trim())
            return message;
    }
    return fallback;
}
