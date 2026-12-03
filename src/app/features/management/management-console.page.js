import { DialogUtility } from '@syncfusion/ej2-angular-popups';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { OrganizationActivitySummaryComponent } from './organization-activity-summary.component';
import { NgIf } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { catchError, of, switchMap } from 'rxjs';
import { Router, RouterLink } from '@angular/router';
import { AuthSessionService, organizationIdFor, } from '../../core/auth/auth-session.service';
import { MyAccountService } from '../my-account/my-account.service';
import { OrganizationWorkspaceHeaderComponent } from '../../shared/layout/organization-workspace-header/organization-workspace-header.component';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
function ManagementConsolePage_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 12);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.subscriptionError());
} }
function ManagementConsolePage_ng_container_45_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 54);
    i0.ɵɵtext(2, "Campaign ");
    i0.ɵɵelementStart(3, "span", 25);
    i0.ɵɵtext(4, "Management");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_container_47_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 54);
    i0.ɵɵtext(2, "Campaign ");
    i0.ɵɵelementStart(3, "span", 25);
    i0.ɵɵtext(4, "Management");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_template_50_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 55);
    i0.ɵɵlistener("click", function ManagementConsolePage_ng_template_50_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.handleNoAccess("Campaign Management")); });
    i0.ɵɵtext(1, " Campaign ");
    i0.ɵɵelementStart(2, "span", 25);
    i0.ɵɵtext(3, "Management");
    i0.ɵɵelementEnd()();
} }
function ManagementConsolePage_ng_container_67_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 56);
    i0.ɵɵtext(2, "Store ");
    i0.ɵɵelementStart(3, "span", 25);
    i0.ɵɵtext(4, "Management");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_container_69_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 56);
    i0.ɵɵtext(2, "Store ");
    i0.ɵɵelementStart(3, "span", 25);
    i0.ɵɵtext(4, "Management");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_template_72_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 55);
    i0.ɵɵlistener("click", function ManagementConsolePage_ng_template_72_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.handleNoAccess("Store Management")); });
    i0.ɵɵtext(1, " Store ");
    i0.ɵɵelementStart(2, "span", 25);
    i0.ɵɵtext(3, "Management");
    i0.ɵɵelementEnd()();
} }
function ManagementConsolePage_ng_container_80_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 57);
    i0.ɵɵtext(2, "Event ");
    i0.ɵɵelementStart(3, "span", 25);
    i0.ɵɵtext(4, "Management");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_container_82_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 57);
    i0.ɵɵtext(2, "Event ");
    i0.ɵɵelementStart(3, "span", 25);
    i0.ɵɵtext(4, "Management");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_template_85_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 55);
    i0.ɵɵlistener("click", function ManagementConsolePage_ng_template_85_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.handleNoAccess("Event Management")); });
    i0.ɵɵtext(1, " Event ");
    i0.ɵɵelementStart(2, "span", 25);
    i0.ɵɵtext(3, "Management");
    i0.ɵɵelementEnd()();
} }
function ManagementConsolePage_ng_container_93_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 58);
    i0.ɵɵtext(2, "Raffle ");
    i0.ɵɵelementStart(3, "span", 25);
    i0.ɵɵtext(4, "Management");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_container_95_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 58);
    i0.ɵɵtext(2, "Raffle ");
    i0.ɵɵelementStart(3, "span", 25);
    i0.ɵɵtext(4, "Management");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_template_98_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 55);
    i0.ɵɵlistener("click", function ManagementConsolePage_ng_template_98_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.handleNoAccess("Raffle Management")); });
    i0.ɵɵtext(1, " Raffle ");
    i0.ɵɵelementStart(2, "span", 25);
    i0.ɵɵtext(3, "Management");
    i0.ɵɵelementEnd()();
} }
function ManagementConsolePage_ng_container_106_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 59);
    i0.ɵɵtext(2, "Auction ");
    i0.ɵɵelementStart(3, "span", 25);
    i0.ɵɵtext(4, "Management");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_container_108_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 59);
    i0.ɵɵtext(2, "Auction ");
    i0.ɵɵelementStart(3, "span", 25);
    i0.ɵɵtext(4, "Management");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_template_111_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 55);
    i0.ɵɵlistener("click", function ManagementConsolePage_ng_template_111_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r6); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.handleNoAccess("Auction Management")); });
    i0.ɵɵtext(1, " Auction ");
    i0.ɵɵelementStart(2, "span", 25);
    i0.ɵɵtext(3, "Management");
    i0.ɵɵelementEnd()();
} }
function ManagementConsolePage_ng_container_119_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 60);
    i0.ɵɵtext(2, "Class ");
    i0.ɵɵelementStart(3, "span", 25);
    i0.ɵɵtext(4, "Management");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_container_121_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 60);
    i0.ɵɵtext(2, "Class ");
    i0.ɵɵelementStart(3, "span", 25);
    i0.ɵɵtext(4, "Management");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_template_124_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 55);
    i0.ɵɵlistener("click", function ManagementConsolePage_ng_template_124_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.handleNoAccess("Class Management")); });
    i0.ɵɵtext(1, " Class ");
    i0.ɵɵelementStart(2, "span", 25);
    i0.ɵɵtext(3, "Management");
    i0.ɵɵelementEnd()();
} }
function ManagementConsolePage_ng_container_141_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 61);
    i0.ɵɵtext(2, "Reporting");
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_container_143_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 61);
    i0.ɵɵtext(2, "Reporting");
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_template_146_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 55);
    i0.ɵɵlistener("click", function ManagementConsolePage_ng_template_146_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.handleNoAccess("Reporting")); });
    i0.ɵɵtext(1, " Reporting ");
    i0.ɵɵelementEnd();
} }
function ManagementConsolePage_div_148_ng_container_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 63);
    i0.ɵɵtext(2, "Staff Member ");
    i0.ɵɵelementStart(3, "span", 25);
    i0.ɵɵtext(4, "Management");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_div_148_ng_container_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 63);
    i0.ɵɵtext(2, "Staff Member ");
    i0.ɵɵelementStart(3, "span", 25);
    i0.ɵɵtext(4, "Management");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_div_148_ng_template_11_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 55);
    i0.ɵɵlistener("click", function ManagementConsolePage_div_148_ng_template_11_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.handleNoAccess("Staff Member Management")); });
    i0.ɵɵtext(1, " Staff Member ");
    i0.ɵɵelementStart(2, "span", 25);
    i0.ɵɵtext(3, "Management");
    i0.ɵɵelementEnd()();
} }
function ManagementConsolePage_div_148_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 38)(1, "div", 27)(2, "i", 28);
    i0.ɵɵtext(3, "i");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 29);
    i0.ɵɵelement(5, "img", 62);
    i0.ɵɵtemplate(6, ManagementConsolePage_div_148_ng_container_6_Template, 5, 0, "ng-container", 35);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 32);
    i0.ɵɵtemplate(8, ManagementConsolePage_div_148_ng_container_8_Template, 5, 0, "ng-container", 35);
    i0.ɵɵelementStart(9, "p", 33);
    i0.ɵɵtext(10, " Invite Staff Members & Set Access Privileges. ");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(11, ManagementConsolePage_div_148_ng_template_11_Template, 4, 0, "ng-template", null, 10, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const noAccessStaffmember_r10 = i0.ɵɵreference(12);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("ngIf", ctx_r0.showStaffMemberHeader())("ngIfElse", noAccessStaffmember_r10);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.showStaffMemberHeader())("ngIfElse", noAccessStaffmember_r10);
} }
function ManagementConsolePage_ng_container_155_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 64);
    i0.ɵɵtext(2, "CRM");
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_container_157_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 64);
    i0.ɵɵtext(2, "CRM");
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_template_160_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 55);
    i0.ɵɵlistener("click", function ManagementConsolePage_ng_template_160_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.handleNoAccess("CRM")); });
    i0.ɵɵtext(1, " CRM ");
    i0.ɵɵelementEnd();
} }
function ManagementConsolePage_ng_container_168_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 65);
    i0.ɵɵtext(2, "Community");
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_container_170_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 65);
    i0.ɵɵtext(2, "Community");
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_template_173_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 55);
    i0.ɵɵlistener("click", function ManagementConsolePage_ng_template_173_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r12); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.handleNoAccess("Community")); });
    i0.ɵɵtext(1, " Community ");
    i0.ɵɵelementEnd();
} }
function ManagementConsolePage_ng_container_181_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 66);
    i0.ɵɵtext(2, "Personalization");
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_container_183_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 66);
    i0.ɵɵtext(2, "Personalization");
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} }
function ManagementConsolePage_ng_template_186_Template(rf, ctx) { if (rf & 1) {
    const _r13 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 55);
    i0.ɵɵlistener("click", function ManagementConsolePage_ng_template_186_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r13); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.handleNoAccess("Personalization")); });
    i0.ɵɵtext(1, " Personalization ");
    i0.ɵɵelementEnd();
} }
function ManagementConsolePage_div_188_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 67)(1, "div", 27)(2, "i", 28);
    i0.ɵɵtext(3, "i");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 29);
    i0.ɵɵelement(5, "img", 68);
    i0.ɵɵelementStart(6, "a", 69);
    i0.ɵɵtext(7, "Operations");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "div", 32)(9, "a", 69);
    i0.ɵɵtext(10, "Operations");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "p", 33);
    i0.ɵɵtext(12, " There are activities/setup/config that needs be done from operations perspective. ");
    i0.ɵɵelementEnd()()()();
} }
export class ManagementConsolePage {
    router = inject(Router);
    sessions = inject(AuthSessionService);
    sessionChanges = toObservable(this.sessions.session);
    accounts = inject(MyAccountService);
    destroyRef = inject(DestroyRef);
    subscriptionDetails = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "subscriptionDetails" }] : /* istanbul ignore next */ []));
    subscriptionError = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "subscriptionError" }] : /* istanbul ignore next */ []));
    operationsAccess = inject(OperationsAccessService);
    constructor() {
        void this.operationsAccess.refresh();
    }
    ngOnInit() {
        // This stored source invitation is a navigation hint, never permission to join.
        if (this.isOrganizationType() && localStorage.getItem('communityId')?.trim()) {
            void this.router.navigate(['/organization-dashboard']);
        }
        this.sessionChanges
            .pipe(switchMap((session) => {
            this.subscriptionDetails.set(null);
            this.subscriptionError.set('');
            if (!session || !organizationIdFor(session))
                return of(null);
            return this.accounts.getSubscription(session).pipe(catchError(() => {
                this.subscriptionError.set('Subscription details could not be refreshed. Reload to try again.');
                return of(null);
            }));
        }), takeUntilDestroyed(this.destroyRef))
            .subscribe((subscription) => {
            const details = subscription?.['subscription_details'];
            this.subscriptionDetails.set(details && typeof details === 'object' && !Array.isArray(details)
                ? details
                : null);
        });
    }
    isAllowedCampaignManagement() {
        return this.isOrganizationType() || this.staffPrivilege('access_donation');
    }
    isAllowedStoreManagement() {
        return this.isOrganizationType() || this.staffPrivilege('access_store');
    }
    isAllowedEventManagement() {
        return this.isOrganizationType() || this.staffPrivilege('access_ticket');
    }
    isAllowedReports() {
        return this.isOrganizationType() || this.staffPrivilege('access_reporting');
    }
    isAllowedRaffleManagement() {
        return this.isOrganizationType() || this.staffPrivilege('access_raffle');
    }
    isAllowedAuctions() {
        return this.isOrganizationType() || this.staffPrivilege('access_auction');
    }
    isAllowedCRM() {
        return this.isOrganizationType() || this.staffPrivilege('access_crm');
    }
    isAllowedClass() {
        return this.isOrganizationType() || this.staffPrivilege('access_class');
    }
    showStaffMemberHeader() {
        return this.isOrganizationType() || this.staffPrivilege('access_staff_member');
    }
    isAllowedOperations() {
        return this.operationsAccess.allowed();
    }
    isAllowedCommunity() {
        return ((this.isOrganizationType() && this.hasPremiumSubscription()) ||
            this.staffPrivilege('access_community'));
    }
    isAllowedPersonalization() {
        return ((this.isOrganizationType() && this.hasPremiumSubscriptionOrBrandingAddon()) ||
            this.staffPrivilege('access_personalization'));
    }
    handleNoAccess(module) {
        DialogUtility.alert({
            title: 'Access required',
            content: `You don't have access to ${module}. Please contact your Organization Admin for additional access.`,
            showCloseIcon: true,
        });
    }
    get account() {
        return this.sessions.session();
    }
    isOrganizationType() {
        return this.account?.accountType.toLowerCase() === 'organization';
    }
    isStaffMemberType() {
        return this.account?.accountType.toLowerCase() === 'staff';
    }
    staffPrivilege(key) {
        return this.isStaffMemberType() && this.account?.privilege?.[key] === true;
    }
    hasPremiumSubscription() {
        const subscription = String(this.account?.subscriptionInfo?.['subscription'] ?? '').toLowerCase();
        return subscription === 'premium' || subscription === 'impact';
    }
    hasPremiumSubscriptionOrBrandingAddon() {
        if (this.hasPremiumSubscription()) {
            return true;
        }
        const details = this.subscriptionDetails() ?? this.account?.subscriptionDetails;
        const addOns = details?.['subscription_addons'];
        return Array.isArray(addOns) && addOns.some((addon) => isActiveBrandingAddon(addon));
    }
    static ɵfac = function ManagementConsolePage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ManagementConsolePage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ManagementConsolePage, selectors: [["app-newui-dashboard"]], decls: 189, vars: 43, consts: [["noAccessCampaign", ""], ["noAccessStore", ""], ["noAccessEvent", ""], ["noAccessRaffle", ""], ["noAccessAuction", ""], ["noAccessClass", ""], ["noAccessReports", ""], ["noAccessCRM", ""], ["noAccessCommunity", ""], ["noAccessPersonalization", ""], ["noAccessStaffmember", ""], [1, "inside-body-content"], ["role", "status"], ["aria-labelledby", "management-operations-title", 1, "giving-engagement-block", "management-operations-block"], [1, "giving-engagement-heading"], ["id", "management-operations-title"], [1, "section-category-blocks", "mc-cards"], [1, "container-fluid"], [1, "row", "dashboard-column-grid"], [1, "col-lg-3", "col-md-12", "col-sm-12", "col-12", "dashboard-column", "donation-column"], [1, "offer-cards"], [1, "offers-card-options"], [1, "row", "w-100", "m-0", "dashboard-tile-grid", "donation-tile-grid"], [1, "col-12"], [1, "sub-title", "mb-3"], [1, "light-text"], [1, "col-lg-12", "col-md-6", "col-sm-6", "col-12"], [1, "option-block"], [1, "informationIconsBlock"], [1, "front-view-card"], ["src", "/assets/management-console/white.webp", "alt", "option-imge", 1, "img-fluid", "option-blck-imges", "home-config-icon"], ["routerLink", "/organization-dashboard", 1, "Option-small-title"], [1, "backside-card-view"], [1, "small-info-tagline"], ["src", "/assets/management-console/campaign.webp", "alt", "Campaign", 1, "img-fluid", "option-blck-imges"], [4, "ngIf", "ngIfElse"], ["id", "organization-revenue-channels", "tabindex", "-1", "aria-label", "Revenue Channel", 1, "col-lg-4", "col-md-12", "col-sm-12", "col-12", "dashboard-column", "revenue-column"], [1, "row", "w-100", "m-0", "dashboard-tile-grid", "revenue-tile-grid"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12"], ["src", "/assets/management-console/store.webp", "alt", "option-imge", 1, "img-fluid", "option-blck-imges"], [1, "option-block", "special-offers"], ["src", "/assets/management-console/event.webp", "alt", "option-imge", 1, "img-fluid", "option-blck-imges"], [1, "col-lg-4", "col-md-4", "col-sm-6", "col-12"], ["src", "/assets/management-console/raffel.webp", "alt", "option-imge", 1, "img-fluid", "option-blck-imges"], ["src", "/assets/management-console/auction.webp", "alt", "option-imge", 1, "img-fluid", "option-blck-imges"], ["src", "/assets/management-console/time-management.png", "alt", "option-imge", 1, "img-fluid", "option-blck-imges"], [1, "col-lg-5", "col-md-12", "col-sm-12", "col-12", "dashboard-column", "backoffice-column"], [1, "row", "w-100", "m-0", "dashboard-tile-grid", "backoffice-tile-grid"], ["src", "/assets/management-console/near-real.webp", "alt", "option-imge", 1, "img-fluid", "option-blck-imges"], ["class", "col-lg-6 col-md-6 col-sm-6 col-12", 4, "ngIf"], ["src", "/assets/management-console/crm.webp", "alt", "option-imge", 1, "img-fluid", "option-blck-imges"], ["src", "/assets/management-console/community-team.webp", "alt", "option-imge", 1, "img-fluid", "option-blck-imges"], ["src", "/assets/management-console/painting.webp", "alt", "option-imge", 1, "img-fluid", "option-blck-imges"], ["class", "col-lg-12 col-md-12 col-sm-6 col-12", 4, "ngIf"], ["routerLink", "/campaign", 1, "Option-small-title"], ["ejs-button", "", "type", "button", 1, "Option-small-title", "no-access", 3, "click"], ["routerLink", "/store", 1, "Option-small-title"], ["routerLink", "/event", 1, "Option-small-title"], ["routerLink", "/raffle", 1, "Option-small-title"], ["routerLink", "/auction", 1, "Option-small-title"], ["routerLink", "/class", 1, "Option-small-title"], ["routerLink", "/reports", 1, "Option-small-title"], ["src", "/assets/management-console/staff-member.webp", "alt", "option-imge", 1, "img-fluid", "option-blck-imges"], ["routerLink", "/staffmember", 1, "Option-small-title"], ["routerLink", "/crm/email-marketing", 1, "Option-small-title"], ["routerLink", "/community", 1, "Option-small-title"], ["routerLink", "/personalization", 1, "Option-small-title"], [1, "col-lg-12", "col-md-12", "col-sm-6", "col-12"], ["src", "/assets/management-console/operational-system.webp", "alt", "option-imge", 1, "img-fluid", "option-blck-imges"], ["routerLink", "/operations", 1, "Option-small-title"]], template: function ManagementConsolePage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-organization-workspace-header");
            i0.ɵɵelementStart(1, "main", 11);
            i0.ɵɵconditionalCreate(2, ManagementConsolePage_Conditional_2_Template, 2, 1, "p", 12);
            i0.ɵɵelement(3, "app-organization-activity-summary");
            i0.ɵɵelementStart(4, "section", 13)(5, "header", 14)(6, "h2", 15);
            i0.ɵɵtext(7, "Management & Operations");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "p");
            i0.ɵɵtext(9, "Manage your fundraising channels, donor engagement, and organization.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "section", 16)(11, "article", 17)(12, "div", 18)(13, "div", 19)(14, "div", 20)(15, "div", 21)(16, "div", 22)(17, "div", 23)(18, "h4", 24);
            i0.ɵɵtext(19, "Donation");
            i0.ɵɵelementStart(20, "span", 25);
            i0.ɵɵtext(21, " Pages");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(22, "div", 26)(23, "div", 27)(24, "i", 28);
            i0.ɵɵtext(25, "i");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(26, "div", 29);
            i0.ɵɵelement(27, "img", 30);
            i0.ɵɵelementStart(28, "a", 31);
            i0.ɵɵtext(29, "Home Page ");
            i0.ɵɵelementStart(30, "span", 25);
            i0.ɵɵtext(31, "Configuration");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(32, "div", 32)(33, "a", 31);
            i0.ɵɵtext(34, "Home Page ");
            i0.ɵɵelementStart(35, "span", 25);
            i0.ɵɵtext(36, "Configuration");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(37, "p", 33);
            i0.ɵɵtext(38, " Enter Text, upload your Logo, images and videos to customize your web landing page. ");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(39, "div", 26)(40, "div", 27)(41, "i", 28);
            i0.ɵɵtext(42, "i");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(43, "div", 29);
            i0.ɵɵelement(44, "img", 34);
            i0.ɵɵtemplate(45, ManagementConsolePage_ng_container_45_Template, 5, 0, "ng-container", 35);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(46, "div", 32);
            i0.ɵɵtemplate(47, ManagementConsolePage_ng_container_47_Template, 5, 0, "ng-container", 35);
            i0.ɵɵelementStart(48, "p", 33);
            i0.ɵɵtext(49, "Set options, description, Images & Videos.");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(50, ManagementConsolePage_ng_template_50_Template, 4, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(52, "div", 36)(53, "div", 20)(54, "div", 21)(55, "div", 37)(56, "div", 23)(57, "h4", 24);
            i0.ɵɵtext(58, "Revenue");
            i0.ɵɵelementStart(59, "span", 25);
            i0.ɵɵtext(60, " Channel");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(61, "div", 38)(62, "div", 27)(63, "i", 28);
            i0.ɵɵtext(64, "i");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(65, "div", 29);
            i0.ɵɵelement(66, "img", 39);
            i0.ɵɵtemplate(67, ManagementConsolePage_ng_container_67_Template, 5, 0, "ng-container", 35);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(68, "div", 32);
            i0.ɵɵtemplate(69, ManagementConsolePage_ng_container_69_Template, 5, 0, "ng-container", 35);
            i0.ɵɵelementStart(70, "p", 33);
            i0.ɵɵtext(71, "Set up your store and add items to sale.");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(72, ManagementConsolePage_ng_template_72_Template, 4, 0, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(74, "div", 38)(75, "div", 40)(76, "i", 28);
            i0.ɵɵtext(77, "i");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(78, "div", 29);
            i0.ɵɵelement(79, "img", 41);
            i0.ɵɵtemplate(80, ManagementConsolePage_ng_container_80_Template, 5, 0, "ng-container", 35);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(81, "div", 32);
            i0.ɵɵtemplate(82, ManagementConsolePage_ng_container_82_Template, 5, 0, "ng-container", 35);
            i0.ɵɵelementStart(83, "p", 33);
            i0.ɵɵtext(84, " Create events (One Date Time or Recurring), with customizable Tickets Types (Pricing & Category's). ");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(85, ManagementConsolePage_ng_template_85_Template, 4, 0, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(87, "div", 42)(88, "div", 27)(89, "i", 28);
            i0.ɵɵtext(90, "i");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(91, "div", 29);
            i0.ɵɵelement(92, "img", 43);
            i0.ɵɵtemplate(93, ManagementConsolePage_ng_container_93_Template, 5, 0, "ng-container", 35);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(94, "div", 32);
            i0.ɵɵtemplate(95, ManagementConsolePage_ng_container_95_Template, 5, 0, "ng-container", 35);
            i0.ɵɵelementStart(96, "p", 33);
            i0.ɵɵtext(97, " Create raffles (Online or In Person) and add prizes. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(98, ManagementConsolePage_ng_template_98_Template, 4, 0, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(100, "div", 42)(101, "div", 40)(102, "i", 28);
            i0.ɵɵtext(103, "i");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(104, "div", 29);
            i0.ɵɵelement(105, "img", 44);
            i0.ɵɵtemplate(106, ManagementConsolePage_ng_container_106_Template, 5, 0, "ng-container", 35);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(107, "div", 32);
            i0.ɵɵtemplate(108, ManagementConsolePage_ng_container_108_Template, 5, 0, "ng-container", 35);
            i0.ɵɵelementStart(109, "p", 33);
            i0.ɵɵtext(110, " Create auctions (Silent or Public) & add prizes. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(111, ManagementConsolePage_ng_template_111_Template, 4, 0, "ng-template", null, 4, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(113, "div", 42)(114, "div", 40)(115, "i", 28);
            i0.ɵɵtext(116, "i");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(117, "div", 29);
            i0.ɵɵelement(118, "img", 45);
            i0.ɵɵtemplate(119, ManagementConsolePage_ng_container_119_Template, 5, 0, "ng-container", 35);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(120, "div", 32);
            i0.ɵɵtemplate(121, ManagementConsolePage_ng_container_121_Template, 5, 0, "ng-container", 35);
            i0.ɵɵelementStart(122, "p", 33);
            i0.ɵɵtext(123, "Create class and make promo code.");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(124, ManagementConsolePage_ng_template_124_Template, 4, 0, "ng-template", null, 5, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(126, "div", 46)(127, "div", 20)(128, "div", 21)(129, "div", 47)(130, "div", 23)(131, "h4", 24);
            i0.ɵɵtext(132, "Backoffice");
            i0.ɵɵelementStart(133, "span", 25);
            i0.ɵɵtext(134, " Tools");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(135, "div", 38)(136, "div", 27)(137, "i", 28);
            i0.ɵɵtext(138, "i");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(139, "div", 29);
            i0.ɵɵelement(140, "img", 48);
            i0.ɵɵtemplate(141, ManagementConsolePage_ng_container_141_Template, 3, 0, "ng-container", 35);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(142, "div", 32);
            i0.ɵɵtemplate(143, ManagementConsolePage_ng_container_143_Template, 3, 0, "ng-container", 35);
            i0.ɵɵelementStart(144, "p", 33);
            i0.ɵɵtext(145, " View dashboards and reports that include the present campaign metrics, donor behavior, and financial insights. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(146, ManagementConsolePage_ng_template_146_Template, 2, 0, "ng-template", null, 6, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(148, ManagementConsolePage_div_148_Template, 13, 4, "div", 49);
            i0.ɵɵelementStart(149, "div", 42)(150, "div", 27)(151, "i", 28);
            i0.ɵɵtext(152, "i");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(153, "div", 29);
            i0.ɵɵelement(154, "img", 50);
            i0.ɵɵtemplate(155, ManagementConsolePage_ng_container_155_Template, 3, 0, "ng-container", 35);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(156, "div", 32);
            i0.ɵɵtemplate(157, ManagementConsolePage_ng_container_157_Template, 3, 0, "ng-container", 35);
            i0.ɵɵelementStart(158, "p", 33);
            i0.ɵɵtext(159, " Import Your Contacts, Customize Our Out-Of-The-Box Email Templates & Conditional Auto Send. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(160, ManagementConsolePage_ng_template_160_Template, 2, 0, "ng-template", null, 7, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(162, "div", 42)(163, "div", 27)(164, "i", 28);
            i0.ɵɵtext(165, "i");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(166, "div", 29);
            i0.ɵɵelement(167, "img", 51);
            i0.ɵɵtemplate(168, ManagementConsolePage_ng_container_168_Template, 3, 0, "ng-container", 35);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(169, "div", 32);
            i0.ɵɵtemplate(170, ManagementConsolePage_ng_container_170_Template, 3, 0, "ng-container", 35);
            i0.ɵɵelementStart(171, "p", 33);
            i0.ɵɵtext(172, " Build Your Network, Invite Key Members and Collaborate on Your Fundraising Efforts. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(173, ManagementConsolePage_ng_template_173_Template, 2, 0, "ng-template", null, 8, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(175, "div", 42)(176, "div", 27)(177, "i", 28);
            i0.ɵɵtext(178, "i");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(179, "div", 29);
            i0.ɵɵelement(180, "img", 52);
            i0.ɵɵtemplate(181, ManagementConsolePage_ng_container_181_Template, 3, 0, "ng-container", 35);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(182, "div", 32);
            i0.ɵɵtemplate(183, ManagementConsolePage_ng_container_183_Template, 3, 0, "ng-container", 35);
            i0.ɵɵelementStart(184, "p", 33);
            i0.ɵɵtext(185, " Customize Your White Label Pages, Apply Themes and Create a Branded Experience. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(186, ManagementConsolePage_ng_template_186_Template, 2, 0, "ng-template", null, 9, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(188, ManagementConsolePage_div_188_Template, 13, 0, "div", 53);
            i0.ɵɵelementEnd()()()()()()()()();
        } if (rf & 2) {
            const noAccessCampaign_r14 = i0.ɵɵreference(51);
            const noAccessStore_r15 = i0.ɵɵreference(73);
            const noAccessEvent_r16 = i0.ɵɵreference(86);
            const noAccessRaffle_r17 = i0.ɵɵreference(99);
            const noAccessAuction_r18 = i0.ɵɵreference(112);
            const noAccessClass_r19 = i0.ɵɵreference(125);
            const noAccessReports_r20 = i0.ɵɵreference(147);
            const noAccessCRM_r21 = i0.ɵɵreference(161);
            const noAccessCommunity_r22 = i0.ɵɵreference(174);
            const noAccessPersonalization_r23 = i0.ɵɵreference(187);
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.subscriptionError() ? 2 : -1);
            i0.ɵɵadvance(43);
            i0.ɵɵproperty("ngIf", ctx.isAllowedCampaignManagement())("ngIfElse", noAccessCampaign_r14);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.isAllowedCampaignManagement())("ngIfElse", noAccessCampaign_r14);
            i0.ɵɵadvance(20);
            i0.ɵɵproperty("ngIf", ctx.isAllowedStoreManagement())("ngIfElse", noAccessStore_r15);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.isAllowedStoreManagement())("ngIfElse", noAccessStore_r15);
            i0.ɵɵadvance(11);
            i0.ɵɵproperty("ngIf", ctx.isAllowedEventManagement())("ngIfElse", noAccessEvent_r16);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.isAllowedEventManagement())("ngIfElse", noAccessEvent_r16);
            i0.ɵɵadvance(11);
            i0.ɵɵproperty("ngIf", ctx.isAllowedRaffleManagement())("ngIfElse", noAccessRaffle_r17);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.isAllowedRaffleManagement())("ngIfElse", noAccessRaffle_r17);
            i0.ɵɵadvance(11);
            i0.ɵɵproperty("ngIf", ctx.isAllowedAuctions())("ngIfElse", noAccessAuction_r18);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.isAllowedAuctions())("ngIfElse", noAccessAuction_r18);
            i0.ɵɵadvance(11);
            i0.ɵɵproperty("ngIf", ctx.isAllowedClass())("ngIfElse", noAccessClass_r19);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.isAllowedClass())("ngIfElse", noAccessClass_r19);
            i0.ɵɵadvance(20);
            i0.ɵɵproperty("ngIf", ctx.isAllowedReports())("ngIfElse", noAccessReports_r20);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.isAllowedReports())("ngIfElse", noAccessReports_r20);
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("ngIf", ctx.showStaffMemberHeader());
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("ngIf", ctx.isAllowedCRM())("ngIfElse", noAccessCRM_r21);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.isAllowedCRM())("ngIfElse", noAccessCRM_r21);
            i0.ɵɵadvance(11);
            i0.ɵɵproperty("ngIf", ctx.isAllowedCommunity())("ngIfElse", noAccessCommunity_r22);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.isAllowedCommunity())("ngIfElse", noAccessCommunity_r22);
            i0.ɵɵadvance(11);
            i0.ɵɵproperty("ngIf", ctx.isAllowedPersonalization())("ngIfElse", noAccessPersonalization_r23);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.isAllowedPersonalization())("ngIfElse", noAccessPersonalization_r23);
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("ngIf", ctx.isAllowedOperations());
        } }, dependencies: [ButtonModule, i1.ButtonComponent, NgIf,
            RouterLink,
            OrganizationActivitySummaryComponent,
            OrganizationWorkspaceHeaderComponent], styles: ["@import '../../shared/ui/dashboard-actions.css';\n\n@import './management-operations.css';\n\n.organization-account[_ngcontent-%COMP%] {\n  margin-left: auto;\n  position: relative;\n  min-width: 0;\n  color: #142369;\n}\n.organization-account[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 8px 14px;\n  border: 1px solid #e5daef;\n  border-radius: 12px;\n  cursor: pointer;\n  list-style: none;\n}\n.organization-account[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%]::-webkit-details-marker {\n  display: none;\n}\n.organization-account[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n}\n.organization-account[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \n.organization-account[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n}\n.organization-account[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 13px;\n  max-width: 200px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.organization-account[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 11px;\n}\n.organization-menu[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0;\n  top: 100%;\n  z-index: 10;\n  min-width: 200px;\n  padding: 8px;\n  background: white;\n  border: 1px solid #e5daef;\n  border-radius: 12px;\n  box-shadow: 0 8px 24px #17375c20;\n}\n.organization-menu[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], \n.organization-menu[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  display: block;\n  padding: 10px;\n  color: #542488;\n  background: white;\n  border: 0;\n  text-decoration: none;\n  font: inherit;\n  text-align: left;\n}\n.organization-account[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid #a86de5;\n}\n@media (max-width: 650px) {\n  .management-shell-header[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n    gap: 8px;\n    padding: 10px 12px;\n  }\n  .management-shell-header[_ngcontent-%COMP%]   .management-nav-link[_ngcontent-%COMP%] {\n    font-size: 12px;\n    padding: 8px;\n  }\n  .management-shell-header[_ngcontent-%COMP%]   .management-logo[_ngcontent-%COMP%] {\n    margin-right: 0;\n    padding-right: 8px;\n  }\n  .organization-account[_ngcontent-%COMP%] {\n    margin-left: 0;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ManagementConsolePage, [{
        type: Component,
        args: [{ selector: 'app-newui-dashboard', imports: [
                    ButtonModule,
                    NgIf,
                    RouterLink,
                    OrganizationActivitySummaryComponent,
                    OrganizationWorkspaceHeaderComponent,
                ], template: "<app-organization-workspace-header />\n\n<main class=\"inside-body-content\">\n  @if (subscriptionError()) {\n    <p role=\"status\">{{ subscriptionError() }}</p>\n  }\n  <app-organization-activity-summary />\n\n  <section\n    class=\"giving-engagement-block management-operations-block\"\n    aria-labelledby=\"management-operations-title\"\n  >\n    <header class=\"giving-engagement-heading\">\n      <h2 id=\"management-operations-title\">Management &amp; Operations</h2>\n      <p>Manage your fundraising channels, donor engagement, and organization.</p>\n    </header>\n    <section class=\"section-category-blocks mc-cards\">\n      <article class=\"container-fluid\">\n        <div class=\"row dashboard-column-grid\">\n          <div class=\"col-lg-3 col-md-12 col-sm-12 col-12 dashboard-column donation-column\">\n            <div class=\"offer-cards\">\n              <div class=\"offers-card-options\">\n                <div class=\"row w-100 m-0 dashboard-tile-grid donation-tile-grid\">\n                  <div class=\"col-12\">\n                    <h4 class=\"sub-title mb-3\">Donation<span class=\"light-text\"> Pages</span></h4>\n                  </div>\n                  <div class=\"col-lg-12 col-md-6 col-sm-6 col-12\">\n                    <div class=\"option-block\">\n                      <i class=\"informationIconsBlock\">i</i>\n                      <div class=\"front-view-card\">\n                        <img\n                          src=\"/assets/management-console/white.webp\"\n                          class=\"img-fluid option-blck-imges home-config-icon\"\n                          alt=\"option-imge\"\n                        />\n                        <a routerLink=\"/organization-dashboard\" class=\"Option-small-title\"\n                          >Home Page <span class=\"light-text\">Configuration</span></a\n                        >\n                      </div>\n                      <div class=\"backside-card-view\">\n                        <a routerLink=\"/organization-dashboard\" class=\"Option-small-title\"\n                          >Home Page <span class=\"light-text\">Configuration</span></a\n                        >\n                        <p class=\"small-info-tagline\">\n                          Enter Text, upload your Logo, images and videos to customize your web\n                          landing page.\n                        </p>\n                      </div>\n                    </div>\n                  </div>\n                  <div class=\"col-lg-12 col-md-6 col-sm-6 col-12\">\n                    <div class=\"option-block\">\n                      <i class=\"informationIconsBlock\">i</i>\n                      <div class=\"front-view-card\">\n                        <img\n                          src=\"/assets/management-console/campaign.webp\"\n                          class=\"img-fluid option-blck-imges\"\n                          alt=\"Campaign\"\n                        />\n                        <ng-container *ngIf=\"isAllowedCampaignManagement(); else noAccessCampaign\">\n                          <a routerLink=\"/campaign\" class=\"Option-small-title\"\n                            >Campaign <span class=\"light-text\">Management</span></a\n                          >\n                        </ng-container>\n                      </div>\n                      <div class=\"backside-card-view\">\n                        <ng-container *ngIf=\"isAllowedCampaignManagement(); else noAccessCampaign\">\n                          <a routerLink=\"/campaign\" class=\"Option-small-title\"\n                            >Campaign <span class=\"light-text\">Management</span></a\n                          >\n                        </ng-container>\n                        <p class=\"small-info-tagline\">Set options, description, Images & Videos.</p>\n                      </div>\n                      <ng-template #noAccessCampaign>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"Option-small-title no-access\"\n                          (click)=\"handleNoAccess('Campaign Management')\"\n                        >\n                          Campaign <span class=\"light-text\">Management</span>\n                        </button>\n                      </ng-template>\n                    </div>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </div>\n\n          <div\n            id=\"organization-revenue-channels\"\n            tabindex=\"-1\"\n            aria-label=\"Revenue Channel\"\n            class=\"col-lg-4 col-md-12 col-sm-12 col-12 dashboard-column revenue-column\"\n          >\n            <div class=\"offer-cards\">\n              <div class=\"offers-card-options\">\n                <div class=\"row w-100 m-0 dashboard-tile-grid revenue-tile-grid\">\n                  <div class=\"col-12\">\n                    <h4 class=\"sub-title mb-3\">Revenue<span class=\"light-text\"> Channel</span></h4>\n                  </div>\n                  <div class=\"col-lg-6 col-md-6 col-sm-6 col-12\">\n                    <div class=\"option-block\">\n                      <i class=\"informationIconsBlock\">i</i>\n                      <div class=\"front-view-card\">\n                        <img\n                          src=\"/assets/management-console/store.webp\"\n                          class=\"img-fluid option-blck-imges\"\n                          alt=\"option-imge\"\n                        />\n                        <ng-container *ngIf=\"isAllowedStoreManagement(); else noAccessStore\">\n                          <a routerLink=\"/store\" class=\"Option-small-title\"\n                            >Store <span class=\"light-text\">Management</span></a\n                          >\n                        </ng-container>\n                      </div>\n                      <div class=\"backside-card-view\">\n                        <ng-container *ngIf=\"isAllowedStoreManagement(); else noAccessStore\">\n                          <a routerLink=\"/store\" class=\"Option-small-title\"\n                            >Store <span class=\"light-text\">Management</span></a\n                          >\n                        </ng-container>\n                        <p class=\"small-info-tagline\">Set up your store and add items to sale.</p>\n                      </div>\n                      <ng-template #noAccessStore>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"Option-small-title no-access\"\n                          (click)=\"handleNoAccess('Store Management')\"\n                        >\n                          Store <span class=\"light-text\">Management</span>\n                        </button>\n                      </ng-template>\n                    </div>\n                  </div>\n                  <div class=\"col-lg-6 col-md-6 col-sm-6 col-12\">\n                    <div class=\"option-block special-offers\">\n                      <i class=\"informationIconsBlock\">i</i>\n                      <div class=\"front-view-card\">\n                        <img\n                          src=\"/assets/management-console/event.webp\"\n                          class=\"img-fluid option-blck-imges\"\n                          alt=\"option-imge\"\n                        />\n                        <ng-container *ngIf=\"isAllowedEventManagement(); else noAccessEvent\">\n                          <a routerLink=\"/event\" class=\"Option-small-title\"\n                            >Event <span class=\"light-text\">Management</span></a\n                          >\n                        </ng-container>\n                      </div>\n                      <div class=\"backside-card-view\">\n                        <ng-container *ngIf=\"isAllowedEventManagement(); else noAccessEvent\">\n                          <a routerLink=\"/event\" class=\"Option-small-title\"\n                            >Event <span class=\"light-text\">Management</span></a\n                          >\n                        </ng-container>\n                        <p class=\"small-info-tagline\">\n                          Create events (One Date Time or Recurring), with customizable Tickets\n                          Types (Pricing & Category's).\n                        </p>\n                      </div>\n                      <ng-template #noAccessEvent>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"Option-small-title no-access\"\n                          (click)=\"handleNoAccess('Event Management')\"\n                        >\n                          Event <span class=\"light-text\">Management</span>\n                        </button>\n                      </ng-template>\n                    </div>\n                  </div>\n                  <div class=\"col-lg-4 col-md-4 col-sm-6 col-12\">\n                    <div class=\"option-block\">\n                      <i class=\"informationIconsBlock\">i</i>\n                      <div class=\"front-view-card\">\n                        <img\n                          src=\"/assets/management-console/raffel.webp\"\n                          class=\"img-fluid option-blck-imges\"\n                          alt=\"option-imge\"\n                        />\n                        <ng-container *ngIf=\"isAllowedRaffleManagement(); else noAccessRaffle\">\n                          <a routerLink=\"/raffle\" class=\"Option-small-title\"\n                            >Raffle <span class=\"light-text\">Management</span></a\n                          >\n                        </ng-container>\n                      </div>\n                      <div class=\"backside-card-view\">\n                        <ng-container *ngIf=\"isAllowedRaffleManagement(); else noAccessRaffle\">\n                          <a routerLink=\"/raffle\" class=\"Option-small-title\"\n                            >Raffle <span class=\"light-text\">Management</span></a\n                          >\n                        </ng-container>\n                        <p class=\"small-info-tagline\">\n                          Create raffles (Online or In Person) and add prizes.\n                        </p>\n                      </div>\n                      <ng-template #noAccessRaffle>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"Option-small-title no-access\"\n                          (click)=\"handleNoAccess('Raffle Management')\"\n                        >\n                          Raffle <span class=\"light-text\">Management</span>\n                        </button>\n                      </ng-template>\n                    </div>\n                  </div>\n                  <div class=\"col-lg-4 col-md-4 col-sm-6 col-12\">\n                    <div class=\"option-block special-offers\">\n                      <i class=\"informationIconsBlock\">i</i>\n                      <div class=\"front-view-card\">\n                        <img\n                          src=\"/assets/management-console/auction.webp\"\n                          class=\"img-fluid option-blck-imges\"\n                          alt=\"option-imge\"\n                        />\n                        <ng-container *ngIf=\"isAllowedAuctions(); else noAccessAuction\">\n                          <a routerLink=\"/auction\" class=\"Option-small-title\"\n                            >Auction <span class=\"light-text\">Management</span></a\n                          >\n                        </ng-container>\n                      </div>\n                      <div class=\"backside-card-view\">\n                        <ng-container *ngIf=\"isAllowedAuctions(); else noAccessAuction\">\n                          <a routerLink=\"/auction\" class=\"Option-small-title\"\n                            >Auction <span class=\"light-text\">Management</span></a\n                          >\n                        </ng-container>\n                        <p class=\"small-info-tagline\">\n                          Create auctions (Silent or Public) & add prizes.\n                        </p>\n                      </div>\n                      <ng-template #noAccessAuction>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"Option-small-title no-access\"\n                          (click)=\"handleNoAccess('Auction Management')\"\n                        >\n                          Auction <span class=\"light-text\">Management</span>\n                        </button>\n                      </ng-template>\n                    </div>\n                  </div>\n                  <div class=\"col-lg-4 col-md-4 col-sm-6 col-12\">\n                    <div class=\"option-block special-offers\">\n                      <i class=\"informationIconsBlock\">i</i>\n                      <div class=\"front-view-card\">\n                        <img\n                          src=\"/assets/management-console/time-management.png\"\n                          class=\"img-fluid option-blck-imges\"\n                          alt=\"option-imge\"\n                        />\n                        <ng-container *ngIf=\"isAllowedClass(); else noAccessClass\">\n                          <a routerLink=\"/class\" class=\"Option-small-title\"\n                            >Class <span class=\"light-text\">Management</span></a\n                          >\n                        </ng-container>\n                      </div>\n                      <div class=\"backside-card-view\">\n                        <ng-container *ngIf=\"isAllowedClass(); else noAccessClass\">\n                          <a routerLink=\"/class\" class=\"Option-small-title\"\n                            >Class <span class=\"light-text\">Management</span></a\n                          >\n                        </ng-container>\n                        <p class=\"small-info-tagline\">Create class and make promo code.</p>\n                      </div>\n                      <ng-template #noAccessClass>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"Option-small-title no-access\"\n                          (click)=\"handleNoAccess('Class Management')\"\n                        >\n                          Class <span class=\"light-text\">Management</span>\n                        </button>\n                      </ng-template>\n                    </div>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </div>\n\n          <div class=\"col-lg-5 col-md-12 col-sm-12 col-12 dashboard-column backoffice-column\">\n            <div class=\"offer-cards\">\n              <div class=\"offers-card-options\">\n                <div class=\"row w-100 m-0 dashboard-tile-grid backoffice-tile-grid\">\n                  <div class=\"col-12\">\n                    <h4 class=\"sub-title mb-3\">Backoffice<span class=\"light-text\"> Tools</span></h4>\n                  </div>\n                  <div class=\"col-lg-6 col-md-6 col-sm-6 col-12\">\n                    <div class=\"option-block\">\n                      <i class=\"informationIconsBlock\">i</i>\n                      <div class=\"front-view-card\">\n                        <img\n                          src=\"/assets/management-console/near-real.webp\"\n                          class=\"img-fluid option-blck-imges\"\n                          alt=\"option-imge\"\n                        />\n                        <ng-container *ngIf=\"isAllowedReports(); else noAccessReports\">\n                          <a routerLink=\"/reports\" class=\"Option-small-title\">Reporting</a>\n                        </ng-container>\n                      </div>\n                      <div class=\"backside-card-view\">\n                        <ng-container *ngIf=\"isAllowedReports(); else noAccessReports\">\n                          <a routerLink=\"/reports\" class=\"Option-small-title\">Reporting</a>\n                        </ng-container>\n                        <p class=\"small-info-tagline\">\n                          View dashboards and reports that include the present campaign metrics,\n                          donor behavior, and financial insights.\n                        </p>\n                      </div>\n                      <ng-template #noAccessReports>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"Option-small-title no-access\"\n                          (click)=\"handleNoAccess('Reporting')\"\n                        >\n                          Reporting\n                        </button>\n                      </ng-template>\n                    </div>\n                  </div>\n                  <div *ngIf=\"showStaffMemberHeader()\" class=\"col-lg-6 col-md-6 col-sm-6 col-12\">\n                    <div class=\"option-block\">\n                      <i class=\"informationIconsBlock\">i</i>\n                      <div class=\"front-view-card\">\n                        <img\n                          src=\"/assets/management-console/staff-member.webp\"\n                          class=\"img-fluid option-blck-imges\"\n                          alt=\"option-imge\"\n                        />\n                        <ng-container *ngIf=\"showStaffMemberHeader(); else noAccessStaffmember\">\n                          <a routerLink=\"/staffmember\" class=\"Option-small-title\"\n                            >Staff Member <span class=\"light-text\">Management</span></a\n                          >\n                        </ng-container>\n                      </div>\n                      <div class=\"backside-card-view\">\n                        <ng-container *ngIf=\"showStaffMemberHeader(); else noAccessStaffmember\">\n                          <a routerLink=\"/staffmember\" class=\"Option-small-title\"\n                            >Staff Member <span class=\"light-text\">Management</span></a\n                          >\n                        </ng-container>\n                        <p class=\"small-info-tagline\">\n                          Invite Staff Members & Set Access Privileges.\n                        </p>\n                      </div>\n                      <ng-template #noAccessStaffmember>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"Option-small-title no-access\"\n                          (click)=\"handleNoAccess('Staff Member Management')\"\n                        >\n                          Staff Member <span class=\"light-text\">Management</span>\n                        </button>\n                      </ng-template>\n                    </div>\n                  </div>\n                  <div class=\"col-lg-4 col-md-4 col-sm-6 col-12\">\n                    <div class=\"option-block\">\n                      <i class=\"informationIconsBlock\">i</i>\n                      <div class=\"front-view-card\">\n                        <img\n                          src=\"/assets/management-console/crm.webp\"\n                          class=\"img-fluid option-blck-imges\"\n                          alt=\"option-imge\"\n                        />\n                        <ng-container *ngIf=\"isAllowedCRM(); else noAccessCRM\">\n                          <a routerLink=\"/crm/email-marketing\" class=\"Option-small-title\">CRM</a>\n                        </ng-container>\n                      </div>\n                      <div class=\"backside-card-view\">\n                        <ng-container *ngIf=\"isAllowedCRM(); else noAccessCRM\">\n                          <a routerLink=\"/crm/email-marketing\" class=\"Option-small-title\">CRM</a>\n                        </ng-container>\n                        <p class=\"small-info-tagline\">\n                          Import Your Contacts, Customize Our Out-Of-The-Box Email Templates &\n                          Conditional Auto Send.\n                        </p>\n                      </div>\n                      <ng-template #noAccessCRM>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"Option-small-title no-access\"\n                          (click)=\"handleNoAccess('CRM')\"\n                        >\n                          CRM\n                        </button>\n                      </ng-template>\n                    </div>\n                  </div>\n                  <div class=\"col-lg-4 col-md-4 col-sm-6 col-12\">\n                    <div class=\"option-block\">\n                      <i class=\"informationIconsBlock\">i</i>\n                      <div class=\"front-view-card\">\n                        <img\n                          src=\"/assets/management-console/community-team.webp\"\n                          class=\"img-fluid option-blck-imges\"\n                          alt=\"option-imge\"\n                        />\n                        <ng-container *ngIf=\"isAllowedCommunity(); else noAccessCommunity\">\n                          <a routerLink=\"/community\" class=\"Option-small-title\">Community</a>\n                        </ng-container>\n                      </div>\n                      <div class=\"backside-card-view\">\n                        <ng-container *ngIf=\"isAllowedCommunity(); else noAccessCommunity\">\n                          <a routerLink=\"/community\" class=\"Option-small-title\">Community</a>\n                        </ng-container>\n                        <p class=\"small-info-tagline\">\n                          Build Your Network, Invite Key Members and Collaborate on Your Fundraising\n                          Efforts.\n                        </p>\n                      </div>\n                      <ng-template #noAccessCommunity>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"Option-small-title no-access\"\n                          (click)=\"handleNoAccess('Community')\"\n                        >\n                          Community\n                        </button>\n                      </ng-template>\n                    </div>\n                  </div>\n                  <div class=\"col-lg-4 col-md-4 col-sm-6 col-12\">\n                    <div class=\"option-block\">\n                      <i class=\"informationIconsBlock\">i</i>\n                      <div class=\"front-view-card\">\n                        <img\n                          src=\"/assets/management-console/painting.webp\"\n                          class=\"img-fluid option-blck-imges\"\n                          alt=\"option-imge\"\n                        />\n                        <ng-container\n                          *ngIf=\"isAllowedPersonalization(); else noAccessPersonalization\"\n                        >\n                          <a routerLink=\"/personalization\" class=\"Option-small-title\"\n                            >Personalization</a\n                          >\n                        </ng-container>\n                      </div>\n                      <div class=\"backside-card-view\">\n                        <ng-container\n                          *ngIf=\"isAllowedPersonalization(); else noAccessPersonalization\"\n                        >\n                          <a routerLink=\"/personalization\" class=\"Option-small-title\"\n                            >Personalization</a\n                          >\n                        </ng-container>\n                        <p class=\"small-info-tagline\">\n                          Customize Your White Label Pages, Apply Themes and Create a Branded\n                          Experience.\n                        </p>\n                      </div>\n                      <ng-template #noAccessPersonalization>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"Option-small-title no-access\"\n                          (click)=\"handleNoAccess('Personalization')\"\n                        >\n                          Personalization\n                        </button>\n                      </ng-template>\n                    </div>\n                  </div>\n                  <div class=\"col-lg-12 col-md-12 col-sm-6 col-12\" *ngIf=\"isAllowedOperations()\">\n                    <div class=\"option-block\">\n                      <i class=\"informationIconsBlock\">i</i>\n                      <div class=\"front-view-card\">\n                        <img\n                          src=\"/assets/management-console/operational-system.webp\"\n                          class=\"img-fluid option-blck-imges\"\n                          alt=\"option-imge\"\n                        />\n                        <a routerLink=\"/operations\" class=\"Option-small-title\">Operations</a>\n                      </div>\n                      <div class=\"backside-card-view\">\n                        <a routerLink=\"/operations\" class=\"Option-small-title\">Operations</a>\n                        <p class=\"small-info-tagline\">\n                          There are activities/setup/config that needs be done from operations\n                          perspective.\n                        </p>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </div>\n        </div>\n      </article>\n    </section>\n  </section>\n</main>\n", styles: ["@import '../../shared/ui/dashboard-actions.css';\n\n@import './management-operations.css';\n\n.organization-account {\n  margin-left: auto;\n  position: relative;\n  min-width: 0;\n  color: #142369;\n}\n.organization-account summary {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 8px 14px;\n  border: 1px solid #e5daef;\n  border-radius: 12px;\n  cursor: pointer;\n  list-style: none;\n}\n.organization-account summary::-webkit-details-marker {\n  display: none;\n}\n.organization-account img {\n  width: 36px;\n  height: 36px;\n}\n.organization-account strong,\n.organization-account small {\n  display: block;\n}\n.organization-account strong {\n  font-size: 13px;\n  max-width: 200px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.organization-account small {\n  font-size: 11px;\n}\n.organization-menu {\n  position: absolute;\n  right: 0;\n  top: 100%;\n  z-index: 10;\n  min-width: 200px;\n  padding: 8px;\n  background: white;\n  border: 1px solid #e5daef;\n  border-radius: 12px;\n  box-shadow: 0 8px 24px #17375c20;\n}\n.organization-menu a,\n.organization-menu button {\n  display: block;\n  padding: 10px;\n  color: #542488;\n  background: white;\n  border: 0;\n  text-decoration: none;\n  font: inherit;\n  text-align: left;\n}\n.organization-account summary:focus-visible {\n  outline: 3px solid #a86de5;\n}\n@media (max-width: 650px) {\n  .management-shell-header nav {\n    flex-wrap: wrap;\n    gap: 8px;\n    padding: 10px 12px;\n  }\n  .management-shell-header .management-nav-link {\n    font-size: 12px;\n    padding: 8px;\n  }\n  .management-shell-header .management-logo {\n    margin-right: 0;\n    padding-right: 8px;\n  }\n  .organization-account {\n    margin-left: 0;\n  }\n}\n"] }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ManagementConsolePage, { className: "ManagementConsolePage", filePath: "src/app/features/management/management-console.page.ts", lineNumber: 31 }); })();
function isActiveBrandingAddon(addon) {
    if (typeof addon !== 'object' || addon === null) {
        return false;
    }
    const record = addon;
    return record['name'] === 'White Label Branding' && record['status_state'] === 'active';
}
