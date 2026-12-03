import { organizationIdFor } from '../../core/auth/auth-session.service';
import { confirmAction } from '../../shared/ui/confirm-action';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { OrganizationWorkspaceHeaderComponent } from '../../shared/layout/organization-workspace-header/organization-workspace-header.component';
import { canManageStaffTarget } from '../../core/auth/staff-management-access';
import { NgFor, NgIf } from '@angular/common';
import { Component, ViewChild, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { GridModule, PageService, SearchService, SortService, } from '@syncfusion/ej2-angular-grids';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { StaffMemberService, staffArray } from './staff-member.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-inputs";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-grids";
const _c0 = ["grid"];
function StaffMemberManagementPage_button_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "button", 50);
    i0.ɵɵelement(1, "img", 51);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r1 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", item_r1.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r1.label);
} }
function StaffMemberManagementPage_p_51_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 52);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("error", ctx_r1.statusType() === "error");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.statusMessage(), " ");
} }
function StaffMemberManagementPage_ng_template_61_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 57);
    i0.ɵɵlistener("click", function StaffMemberManagementPage_ng_template_61_button_1_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r3); const data_r4 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.editStaffMember(data_r4.organization_staff_id)); });
    i0.ɵɵelement(1, "i", 58);
    i0.ɵɵelementEnd();
} }
function StaffMemberManagementPage_ng_template_61_button_2_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 59);
    i0.ɵɵlistener("click", function StaffMemberManagementPage_ng_template_61_button_2_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r5); const data_r4 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.sendRecovery(data_r4)); });
    i0.ɵɵelement(1, "i", 60);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r1.recoveryPending());
} }
function StaffMemberManagementPage_ng_template_61_button_3_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 61);
    i0.ɵɵlistener("click", function StaffMemberManagementPage_ng_template_61_button_3_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r6); const data_r4 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.deleteStaffMember(data_r4.organization_staff_id)); });
    i0.ɵɵelement(1, "i", 62);
    i0.ɵɵelementEnd();
} }
function StaffMemberManagementPage_ng_template_61_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 53);
    i0.ɵɵtemplate(1, StaffMemberManagementPage_ng_template_61_button_1_Template, 2, 0, "button", 54)(2, StaffMemberManagementPage_ng_template_61_button_2_Template, 2, 1, "button", 55)(3, StaffMemberManagementPage_ng_template_61_button_3_Template, 2, 0, "button", 56);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r4 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.canManageRow(data_r4));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.canManageRow(data_r4));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.canManageRow(data_r4));
} }
export class StaffMemberManagementPage {
    grid;
    sessions = inject(AuthSessionService);
    staffService = inject(StaffMemberService);
    router = inject(Router);
    staffMembers = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "staffMembers" }] : /* istanbul ignore next */ []));
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
    menu = [
        { label: 'Staff Members', icon: '/assets/management-console/staff-member.webp' },
    ];
    ngOnInit() {
        this.loadStaffMembers();
    }
    search(event) {
        const value = event.target instanceof HTMLInputElement ? event.target.value : '';
        this.grid?.search(value);
    }
    canManageRow(row) {
        return canManageStaffTarget(this.sessions.session(), row);
    }
    addStaffMember() {
        void this.router.navigate(['/staffmember/add']);
    }
    recoveryPending = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "recoveryPending" }] : /* istanbul ignore next */ []));
    async sendRecovery(staff) {
        if (this.recoveryPending() ||
            !this.canManageRow({ ...staff }) ||
            !staff.organization_staff_id ||
            !(await confirmAction('Send username and password recovery to ' + staff.email + '?')))
            return;
        const session = this.sessions.session();
        const org = organizationIdFor(session);
        this.recoveryPending.set(true);
        this.staffService.sendStaffRecovery(org, staff.organization_staff_id).subscribe({
            next: () => {
                this.recoveryPending.set(false);
                this.setStatus('info', 'Account recovery sent.');
            },
            error: (error) => {
                this.recoveryPending.set(false);
                this.setStatus('error', errorMessage(error, 'Unable to send account recovery.'));
            },
        });
    }
    editStaffMember(staffId) {
        const id = stringValue(staffId);
        if (!id)
            return this.setStatus('error', 'Staff member id is missing.');
        const row = this.staffMembers().find((item) => item['organization_staff_id'] === id);
        if (!row || !this.canManageRow(row))
            return;
        void this.router.navigate(['/staffmember/edit', id]);
    }
    async deleteStaffMember(staffId) {
        const id = stringValue(staffId);
        if (!id)
            return this.setStatus('error', 'Staff member id is missing.');
        const row = this.staffMembers().find((item) => item['organization_staff_id'] === id);
        if (!row || !this.canManageRow(row))
            return;
        if (!(await confirmAction('Delete this staff member?')))
            return;
        const organizationId = this.organizationId();
        if (!organizationId)
            return this.setStatus('error', 'Your session has timed out. Please log in again.');
        this.staffService.deleteOrganizationStaffMember(organizationId, id).subscribe({
            next: () => {
                this.setStatus('info', 'Staff member deleted successfully.');
                this.loadStaffMembers();
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to delete staff member.')),
        });
    }
    loadStaffMembers() {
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
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load staff members.')),
        });
    }
    organizationId() {
        const session = this.sessions.session();
        return stringValue(organizationIdFor(session));
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    static ɵfac = function StaffMemberManagementPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || StaffMemberManagementPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: StaffMemberManagementPage, selectors: [["app-staff-member-management-page"]], viewQuery: function StaffMemberManagementPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.grid = _t.first);
        } }, features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService])], decls: 63, vars: 9, consts: [["grid", ""], ["template", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "staffmember-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-7", "col-md-7", "col-sm-7", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "col-lg-5", "col-md-5", "col-sm-5", "col-12", "align-self-center"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/management-console/staff-member.webp", "alt", "", 1, "img-fluid", "topFeatures-icon-images", "w-100", "staffmember-guide-image"], ["aria-hidden", "true", 1, "web-guide-me", "platform-guide-trigger"], [1, "web-guide-camera"], [1, "terms-sections-list", "web-campaign-list-section"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/dashboard", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3"], ["ejs-button", "", "routerLink", "/home", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["aria-label", "Staff sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "staffmember-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "class", "web-campaign-menu-item active", 4, "ngFor", "ngForOf"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "profile-settings"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid"], [1, "tabel-data", "table-preview-box"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-wrap"], [1, "campaign-search", "web-search-box"], [1, "sr-only"], ["type", "text", "placeholder", "Search...", 1, "searchtext", 3, "input", "showClearButton"], ["aria-hidden", "true"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3", 3, "click"], ["class", "home-config-status", 3, "error", 4, "ngIf"], [1, "table-responsive", "table-shield-box", "staffmember-grid-wrapper"], ["width", "100%", 1, "campaign-sync-grid", "staffmember-grid", 3, "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowSelection", "enableHover"], ["field", "email", "headerText", "Email", "width", "28%", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "first_name", "headerText", "First Name", "width", "15%", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "last_name", "headerText", "Last Name", "width", "15%", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "permissionSummary", "headerText", "Privileges", "width", "27%", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "180", "textAlign", "Center", "headerTextAlign", "Center"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", "active"], ["alt", "", "aria-hidden", "true", 3, "src"], [1, "home-config-status"], [1, "campaign-row-actions", "web-grid-actions"], ["ejs-button", "", "type", "button", "class", "btn-apply editbtn", "title", "Edit Staff Member", "aria-label", "Edit Staff Member", 3, "click", 4, "ngIf"], ["ejs-button", "", "type", "button", "title", "Send account recovery", "aria-label", "Send account recovery", 3, "disabled", "click", 4, "ngIf"], ["ejs-button", "", "type", "button", "class", "btn-apply deleteBtnList", "title", "Delete Staff Member", "aria-label", "Delete Staff Member", 3, "click", 4, "ngIf"], ["ejs-button", "", "type", "button", "title", "Edit Staff Member", "aria-label", "Edit Staff Member", 1, "btn-apply", "editbtn", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "title", "Send account recovery", "aria-label", "Send account recovery", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-envelope"], ["ejs-button", "", "type", "button", "title", "Delete Staff Member", "aria-label", "Delete Staff Member", 1, "btn-apply", "deleteBtnList", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"]], template: function StaffMemberManagementPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-organization-workspace-header");
            i0.ɵɵelementStart(1, "main", 2)(2, "section", 3)(3, "article", 4)(4, "div", 5)(5, "div", 6)(6, "div", 7)(7, "h1", 8);
            i0.ɵɵtext(8, " Staff Member ");
            i0.ɵɵelementStart(9, "span", 9);
            i0.ɵɵtext(10, "Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 10)(12, "ol", 11)(13, "li", 12)(14, "a", 13);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 14);
            i0.ɵɵtext(17, " Staff Members Management ");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(18, "div", 15)(19, "div", 16)(20, "div", 17);
            i0.ɵɵelement(21, "img", 18);
            i0.ɵɵelementStart(22, "span", 19);
            i0.ɵɵelement(23, "span", 20);
            i0.ɵɵtext(24, " Guide Me");
            i0.ɵɵelementEnd()()()()()()();
            i0.ɵɵelementStart(25, "section", 21)(26, "article", 22)(27, "div", 23)(28, "div", 24)(29, "div", 25)(30, "a", 26);
            i0.ɵɵtext(31, "Go Back");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(32, "a", 27);
            i0.ɵɵtext(33, "Go To Home Page");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(34, "div", 28)(35, "aside", 29)(36, "div", 30);
            i0.ɵɵtext(37, "Team");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(38, StaffMemberManagementPage_button_38_Template, 4, 2, "button", 31);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(39, "div", 32)(40, "div", 33)(41, "div", 34)(42, "div", 35)(43, "div", 36)(44, "label", 37)(45, "span", 38);
            i0.ɵɵtext(46, "Search staff members");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(47, "ejs-textbox", 39);
            i0.ɵɵlistener("input", function StaffMemberManagementPage_Template_ejs_textbox_input_47_listener($event) { return ctx.search($event.event); });
            i0.ɵɵelementEnd();
            i0.ɵɵelement(48, "span", 40);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(49, "button", 41);
            i0.ɵɵlistener("click", function StaffMemberManagementPage_Template_button_click_49_listener() { return ctx.addStaffMember(); });
            i0.ɵɵtext(50, " Add Staff Member ");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(51, StaffMemberManagementPage_p_51_Template, 2, 3, "p", 42);
            i0.ɵɵelementStart(52, "div", 43)(53, "ejs-grid", 44, 0)(55, "e-columns");
            i0.ɵɵelement(56, "e-column", 45)(57, "e-column", 46)(58, "e-column", 47)(59, "e-column", 48);
            i0.ɵɵelementStart(60, "e-column", 49);
            i0.ɵɵtemplate(61, StaffMemberManagementPage_ng_template_61_Template, 4, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()()()()()()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(38);
            i0.ɵɵproperty("ngForOf", ctx.menu);
            i0.ɵɵadvance(9);
            i0.ɵɵproperty("showClearButton", true);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("dataSource", ctx.staffMembers())("allowSorting", true)("allowPaging", true)("pageSettings", ctx.pageSettings)("allowSelection", false)("enableHover", false);
        } }, dependencies: [TextBoxModule, i1.TextBoxComponent, OrganizationWorkspaceHeaderComponent,
            ButtonModule, i2.ButtonComponent, GridModule, i3.GridComponent, i3.ColumnDirective, i3.ColumnsDirective, i3.AggregateColumnDirective, i3.AggregateColumnsDirective, NgFor,
            NgIf,
            RouterLink], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(StaffMemberManagementPage, [{
        type: Component,
        args: [{ selector: 'app-staff-member-management-page', imports: [
                    TextBoxModule,
                    OrganizationWorkspaceHeaderComponent,
                    ButtonModule,
                    GridModule,
                    NgFor,
                    NgIf,
                    RouterLink,
                ], providers: [PageService, SearchService, SortService], template: "<app-organization-workspace-header />\n\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page staffmember-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-7 col-md-7 col-sm-7 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              Staff Member <span class=\"light-text\">Management</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/dashboard\">Management Console</a>\n                </li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  Staff Members Management\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-5 col-md-5 col-sm-5 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div\n              class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\"\n            >\n              <img\n                src=\"/assets/management-console/staff-member.webp\"\n                alt=\"\"\n                class=\"img-fluid topFeatures-icon-images w-100 staffmember-guide-image\"\n              />\n              <span class=\"web-guide-me platform-guide-trigger\" aria-hidden=\"true\"\n                ><span class=\"web-guide-camera\"></span> Guide Me</span\n              >\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list web-campaign-list-section\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              routerLink=\"/dashboard\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3\"\n              >Go Back</a\n            >\n            <a\n              ejs-button\n              routerLink=\"/home\"\n              class=\"btn custom-btn addstoreBtn py-2 mb-3\"\n              >Go To Home Page</a\n            >\n          </div>\n        </div>\n      </div>\n\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu staffmember-sidebar\"\n          aria-label=\"Staff sections\"\n        >\n          <div class=\"web-menu-section-heading\">Team</div>\n          <button\n            ejs-button\n            *ngFor=\"let item of menu\"\n            type=\"button\"\n            class=\"web-campaign-menu-item active\"\n          >\n            <img [src]=\"item.icon\" alt=\"\" aria-hidden=\"true\" />\n            <span>{{ item.label }}</span>\n          </button>\n        </aside>\n        <div class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"profile-settings\">\n            <div class=\"crm-data-imp-box bg-light p-3 border-solid\">\n              <div class=\"tabel-data table-preview-box\">\n                <div\n                  class=\"table-top-btns d-flex justify-content-start flex-wrap\"\n                >\n                  <label class=\"campaign-search web-search-box\">\n                    <span class=\"sr-only\">Search staff members</span>\n                    <ejs-textbox\n                      class=\"searchtext\"\n                      type=\"text\"\n                      placeholder=\"Search...\"\n                      (input)=\"search($any($event.event))\"\n                      [showClearButton]=\"true\"\n                    ></ejs-textbox>\n                    <span aria-hidden=\"true\"></span>\n                  </label>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                    (click)=\"addStaffMember()\"\n                  >\n                    Add Staff Member\n                  </button>\n                </div>\n\n                <p\n                  *ngIf=\"statusMessage()\"\n                  class=\"home-config-status\"\n                  [class.error]=\"statusType() === 'error'\"\n                >\n                  {{ statusMessage() }}\n                </p>\n\n                <div\n                  class=\"table-responsive table-shield-box staffmember-grid-wrapper\"\n                >\n                  <ejs-grid\n                    #grid\n                    class=\"campaign-sync-grid staffmember-grid\"\n                    width=\"100%\"\n                    [dataSource]=\"staffMembers()\"\n                    [allowSorting]=\"true\"\n                    [allowPaging]=\"true\"\n                    [pageSettings]=\"pageSettings\"\n                    [allowSelection]=\"false\"\n                    [enableHover]=\"false\"\n                  >\n                    <e-columns>\n                      <e-column\n                        field=\"email\"\n                        headerText=\"Email\"\n                        width=\"28%\"\n                        clipMode=\"EllipsisWithTooltip\"\n                        textAlign=\"Left\"\n                        headerTextAlign=\"Left\"\n                      ></e-column>\n                      <e-column\n                        field=\"first_name\"\n                        headerText=\"First Name\"\n                        width=\"15%\"\n                        clipMode=\"EllipsisWithTooltip\"\n                        textAlign=\"Left\"\n                        headerTextAlign=\"Left\"\n                      ></e-column>\n                      <e-column\n                        field=\"last_name\"\n                        headerText=\"Last Name\"\n                        width=\"15%\"\n                        clipMode=\"EllipsisWithTooltip\"\n                        textAlign=\"Left\"\n                        headerTextAlign=\"Left\"\n                      ></e-column>\n                      <e-column\n                        field=\"permissionSummary\"\n                        headerText=\"Privileges\"\n                        width=\"27%\"\n                        clipMode=\"EllipsisWithTooltip\"\n                        textAlign=\"Left\"\n                        headerTextAlign=\"Left\"\n                      ></e-column>\n                      <e-column\n                        headerText=\"Action\"\n                        width=\"180\"\n                        textAlign=\"Center\"\n                        headerTextAlign=\"Center\"\n                      >\n                        <ng-template #template let-data>\n                          <div class=\"campaign-row-actions web-grid-actions\">\n                            <button\n                              ejs-button\n                              type=\"button\"\n                              *ngIf=\"canManageRow(data)\"\n                              class=\"btn-apply editbtn\"\n                              title=\"Edit Staff Member\"\n                              aria-label=\"Edit Staff Member\"\n                              (click)=\"editStaffMember(data.organization_staff_id)\"\n                            >\n                              <i\n                                class=\"bi bi-pencil-square\"\n                                aria-hidden=\"true\"\n                              ></i>\n                            </button>\n                            <button\n                              ejs-button\n                              type=\"button\"\n                              *ngIf=\"canManageRow(data)\"\n                              [disabled]=\"recoveryPending()\"\n                              title=\"Send account recovery\"\n                              aria-label=\"Send account recovery\"\n                              (click)=\"sendRecovery(data)\"\n                            >\n                              <i class=\"bi bi-envelope\" aria-hidden=\"true\"></i>\n                            </button>\n                            <button\n                              ejs-button\n                              type=\"button\"\n                              *ngIf=\"canManageRow(data)\"\n                              class=\"btn-apply deleteBtnList\"\n                              title=\"Delete Staff Member\"\n                              aria-label=\"Delete Staff Member\"\n                              (click)=\"deleteStaffMember(data.organization_staff_id)\"\n                            >\n                              <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                            </button>\n                          </div>\n                        </ng-template>\n                      </e-column>\n                    </e-columns>\n                  </ejs-grid>\n                </div>\n              </div>\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, { grid: [{
            type: ViewChild,
            args: ['grid']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(StaffMemberManagementPage, { className: "StaffMemberManagementPage", filePath: "src/app/features/staff-member/staff-member-management.page.ts", lineNumber: 35 }); })();
function toStaffRow(staff) {
    const privilege = staff.privilege ?? staff.staff_privilege ?? {};
    return {
        ...staff,
        organization_staff_id: stringValue(staff.organization_staff_id ?? staff.staff_id ?? staff.id),
        permissionSummary: privilegeSummary(privilege),
    };
}
function privilegeSummary(privilege) {
    const labels = {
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
function stringValue(value) {
    return value === undefined || value === null ? '' : `${value}`.trim();
}
function errorMessage(error, fallback) {
    if (typeof error === 'object' && error !== null) {
        const record = error;
        const message = record['message'] ?? record['error']?.['message'];
        if (typeof message === 'string' && message.trim())
            return message;
    }
    return fallback;
}
