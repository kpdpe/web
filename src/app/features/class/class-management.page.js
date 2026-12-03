import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { promoCodesForCategory } from '../../shared/promo-codes/promo-code-list';
import { ClassPromoCodeUsageComponent } from '../../shared/promo-codes/class-promo-code-usage.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { confirmAction } from '../../shared/ui/confirm-action';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component, ViewChild, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, PageService, SearchService, SortService, } from '@syncfusion/ej2-angular-grids';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { TabSectionHeadingComponent } from '../../shared/ui/tab-section-heading/tab-section-heading.component';
import { arrayFromApi, ClassService, } from './class.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-inputs";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@syncfusion/ej2-angular-grids";
import * as i5 from "@angular/forms";
const _c0 = ["grid"];
const _c1 = a0 => ({ active: a0 });
const _c2 = () => ({ field: "class_datetime_str", direction: "Descending" });
const _c3 = a0 => [a0];
const _c4 = a0 => ({ columns: a0 });
const _c5 = a0 => ["/class/edit", a0];
const _c6 = () => ({ field: "class_date_time_str", direction: "Descending" });
const _c7 = () => ({ field: "create_date", direction: "Descending" });
const _c8 = a0 => ["/class/orderedit", a0];
const _c9 = a0 => ["/class/promocodes/edit", a0];
const _c10 = a0 => ["/class/transportation-service/edit", a0];
const _c11 = (a0, a1, a2) => ["/class/scheduled-pickups/details", a0, a1, a2];
function ClassManagementPage_p_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 44);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function ClassManagementPage_ng_container_35_button_3_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 47);
    i0.ɵɵlistener("click", function ClassManagementPage_ng_container_35_button_3_Template_button_click_0_listener() { const item_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.goToTab(item_r3)); });
    i0.ɵɵelement(1, "img", 48);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(3, _c1, ctx_r0.activeTab() === item_r3.id));
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", item_r3.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r3.label);
} }
function ClassManagementPage_ng_container_35_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 45);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, ClassManagementPage_ng_container_35_button_3_Template, 4, 5, "button", 46);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const section_r4 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(section_r4.label);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.classItemsForSection(section_r4.id));
} }
function ClassManagementPage_form_41_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 49);
    i0.ɵɵlistener("ngSubmit", function ClassManagementPage_form_41_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.loadScheduledPickups()); });
    i0.ɵɵelementStart(1, "div", 50)(2, "div", 51)(3, "label", 52)(4, "b");
    i0.ɵɵtext(5, "Class");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "ejs-dropdownlist", 53);
    i0.ɵɵlistener("change", function ClassManagementPage_form_41_Template_ejs_dropdownlist_change_6_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.loadClassSessions()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 51)(8, "label", 52)(9, "b");
    i0.ɵɵtext(10, "Date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(11, "ejs-dropdownlist", 54);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "div", 55)(13, "button", 56);
    i0.ɵɵtext(14, " Apply ");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("formGroup", ctx_r0.pickupFilter);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("fields", ctx_r0.classFields)("dataSource", ctx_r0.classes())("zIndex", 1100)("allowFiltering", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("fields", ctx_r0.sessionFields)("dataSource", ctx_r0.classSessions())("zIndex", 1100)("allowFiltering", true);
    i0.ɵɵcontrol();
} }
function ClassManagementPage_div_43_a_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 66);
    i0.ɵɵtext(1, "Add Class");
    i0.ɵɵelementEnd();
} }
function ClassManagementPage_div_43_a_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 67);
    i0.ɵɵtext(1, "Add Promo Code");
    i0.ɵɵelementEnd();
} }
function ClassManagementPage_div_43_a_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 68);
    i0.ɵɵtext(1, "Add Service Provider");
    i0.ɵɵelementEnd();
} }
function ClassManagementPage_div_43_a_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 69);
    i0.ɵɵtext(1, "Manage Service Providers");
    i0.ɵɵelementEnd();
} }
function ClassManagementPage_div_43_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 57)(1, "label", 58)(2, "span", 59);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "ejs-textbox", 60);
    i0.ɵɵlistener("input", function ClassManagementPage_div_43_Template_ejs_textbox_input_4_listener($event) { i0.ɵɵrestoreView(_r6); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.search($event.event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelement(5, "span", 61);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(6, ClassManagementPage_div_43_a_6_Template, 2, 0, "a", 62)(7, ClassManagementPage_div_43_a_7_Template, 2, 0, "a", 63)(8, ClassManagementPage_div_43_a_8_Template, 2, 0, "a", 64)(9, ClassManagementPage_div_43_a_9_Template, 2, 0, "a", 65);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("Search ", ctx_r0.activeLabel());
    i0.ɵɵadvance();
    i0.ɵɵproperty("placeholder", "Search " + ctx_r0.activeLabel() + "\u2026")("showClearButton", true);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "classes");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "promocodes");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "transportation");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "scheduledpickups");
} }
function ClassManagementPage_div_44_ng_template_9_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 76)(1, "a", 77);
    i0.ɵɵelement(2, "i", 78);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 79);
    i0.ɵɵlistener("click", function ClassManagementPage_div_44_ng_template_9_Template_button_click_3_listener() { const data_r8 = i0.ɵɵrestoreView(_r7).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.deleteClass(data_r8)); });
    i0.ɵɵelement(4, "i", 80);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r8 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c5, ctx_r0.classId(data_r8)));
} }
function ClassManagementPage_div_44_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 70)(1, "ejs-grid", 71, 0)(4, "e-columns");
    i0.ɵɵelement(5, "e-column", 72)(6, "e-column", 73)(7, "e-column", 74);
    i0.ɵɵelementStart(8, "e-column", 75);
    i0.ɵɵtemplate(9, ClassManagementPage_div_44_ng_template_9_Template, 5, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const platformDateGrid1_r9 = i0.ɵɵreference(2);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(11, _c4, i0.ɵɵpureFunction1(9, _c3, i0.ɵɵpureFunction0(8, _c2))))("dataSource", ctx_r0.classes())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid1_r9, "class_datetime_str"));
} }
function ClassManagementPage_div_45_ng_template_10_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 85);
    i0.ɵɵlistener("click", function ClassManagementPage_div_45_ng_template_10_Template_button_click_0_listener() { const data_r11 = i0.ɵɵrestoreView(_r10).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.loadAttendees(data_r11)); });
    i0.ɵɵelement(1, "i", 78);
    i0.ɵɵelementEnd();
} }
function ClassManagementPage_div_45_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 70)(1, "ejs-grid", 71, 2)(4, "e-columns");
    i0.ɵɵelement(5, "e-column", 81)(6, "e-column", 82)(7, "e-column", 83)(8, "e-column", 84);
    i0.ɵɵelementStart(9, "e-column", 75);
    i0.ɵɵtemplate(10, ClassManagementPage_div_45_ng_template_10_Template, 2, 0, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const platformDateGrid2_r12 = i0.ɵɵreference(2);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(11, _c4, i0.ɵɵpureFunction1(9, _c3, i0.ɵɵpureFunction0(8, _c6))))("dataSource", ctx_r0.enrollments())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid2_r12, "class_date_time_str"));
} }
function ClassManagementPage_section_46_Template(rf, ctx) { if (rf & 1) {
    const _r13 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 86)(1, "div", 87)(2, "a", 88);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 89);
    i0.ɵɵlistener("click", function ClassManagementPage_section_46_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r13); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.attendees.set([])); });
    i0.ɵɵtext(5, " Close ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "ejs-grid", 71, 3)(8, "e-columns");
    i0.ɵɵelement(9, "e-column", 90)(10, "e-column", 91)(11, "e-column", 92);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const platformDateGrid3_r14 = i0.ɵɵreference(7);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.attendeeTitle());
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(12, _c4, i0.ɵɵpureFunction1(10, _c3, i0.ɵɵpureFunction0(9, _c7))))("dataSource", ctx_r0.attendees())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid3_r14, "create_date"));
} }
function ClassManagementPage_div_47_ng_template_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 99);
    i0.ɵɵelement(1, "i", 78);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r15 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c8, ctx_r0.orderId(data_r15)));
} }
function ClassManagementPage_div_47_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 70)(1, "ejs-grid", 93, 4)(3, "e-columns");
    i0.ɵɵelement(4, "e-column", 94)(5, "e-column", 95)(6, "e-column", 96)(7, "e-column", 97);
    i0.ɵɵelementStart(8, "e-column", 98);
    i0.ɵɵtemplate(9, ClassManagementPage_div_47_ng_template_9_Template, 2, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.orders())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false);
} }
function ClassManagementPage_div_48_ng_template_11_button_3_Template(rf, ctx) { if (rf & 1) {
    const _r17 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 108);
    i0.ɵɵlistener("click", function ClassManagementPage_div_48_ng_template_11_button_3_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r17); const data_r18 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectedPromoCode.set(data_r18.code.trim())); });
    i0.ɵɵelement(1, "img", 109);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", ctx_r0.promoUsageIcon, i0.ɵɵsanitizeUrl);
} }
function ClassManagementPage_div_48_ng_template_11_Template(rf, ctx) { if (rf & 1) {
    const _r16 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 76)(1, "a", 105);
    i0.ɵɵelement(2, "i", 78);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, ClassManagementPage_div_48_ng_template_11_button_3_Template, 2, 1, "button", 106);
    i0.ɵɵelementStart(4, "button", 107);
    i0.ɵɵlistener("click", function ClassManagementPage_div_48_ng_template_11_Template_button_click_4_listener() { const data_r18 = i0.ɵɵrestoreView(_r16).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.deletePromoCode(data_r18)); });
    i0.ɵɵelement(5, "i", 80);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r18 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(2, _c9, ctx_r0.promoId(data_r18)));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", data_r18.code?.trim());
} }
function ClassManagementPage_div_48_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 70)(1, "ejs-grid", 93, 4)(3, "e-columns");
    i0.ɵɵelement(4, "e-column", 100)(5, "e-column", 101)(6, "e-column", 102)(7, "e-column", 103)(8, "e-column", 104)(9, "e-column", 95);
    i0.ɵɵelementStart(10, "e-column", 75);
    i0.ɵɵtemplate(11, ClassManagementPage_div_48_ng_template_11_Template, 6, 4, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.promoCodes())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false);
} }
function ClassManagementPage_Conditional_49_Template(rf, ctx) { if (rf & 1) {
    const _r19 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-class-promo-code-usage", 110);
    i0.ɵɵlistener("closed", function ClassManagementPage_Conditional_49_Template_app_class_promo_code_usage_closed_0_listener() { i0.ɵɵrestoreView(_r19); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectedPromoCode.set("")); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("promoCode", ctx_r0.selectedPromoCode());
} }
function ClassManagementPage_div_50_ng_template_8_Template(rf, ctx) { if (rf & 1) {
    const _r20 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 76)(1, "a", 114);
    i0.ɵɵelement(2, "i", 78);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 115);
    i0.ɵɵlistener("click", function ClassManagementPage_div_50_ng_template_8_Template_button_click_3_listener() { const data_r21 = i0.ɵɵrestoreView(_r20).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.deleteTransportation(data_r21)); });
    i0.ɵɵelement(4, "i", 80);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r21 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c10, ctx_r0.transportationId(data_r21)));
} }
function ClassManagementPage_div_50_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 70)(1, "ejs-grid", 93, 4)(3, "e-columns");
    i0.ɵɵelement(4, "e-column", 111)(5, "e-column", 112)(6, "e-column", 113);
    i0.ɵɵelementStart(7, "e-column", 75);
    i0.ɵɵtemplate(8, ClassManagementPage_div_50_ng_template_8_Template, 5, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.transportationServices())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false);
} }
function ClassManagementPage_div_51_ng_template_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 122);
    i0.ɵɵelement(1, "i", 78);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r22 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction3(1, _c11, ctx_r0.pickupFilter.controls.classId.value, ctx_r0.pickupSessionId(data_r22), ctx_r0.pickupId(data_r22)));
} }
function ClassManagementPage_div_51_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 70)(1, "ejs-grid", 93, 4)(3, "e-columns");
    i0.ɵɵelement(4, "e-column", 116)(5, "e-column", 117)(6, "e-column", 118)(7, "e-column", 119)(8, "e-column", 120)(9, "e-column", 121);
    i0.ɵɵelementStart(10, "e-column", 98);
    i0.ɵɵtemplate(11, ClassManagementPage_div_51_ng_template_11_Template, 2, 5, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.scheduledPickups())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false);
} }
export class ClassManagementPage {
    compareGridDates = compareGridDates;
    grid;
    sessions = inject(AuthSessionService);
    classService = inject(ClassService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    fb = inject(FormBuilder);
    activeTab = signal('classes', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    classes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "classes" }] : /* istanbul ignore next */ []));
    enrollments = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "enrollments" }] : /* istanbul ignore next */ []));
    orders = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "orders" }] : /* istanbul ignore next */ []));
    promoCodes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "promoCodes" }] : /* istanbul ignore next */ []));
    selectedPromoCode = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedPromoCode" }] : /* istanbul ignore next */ []));
    promoUsageIcon = PLATFORM_ICONS.revenueImpact;
    transportationServices = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "transportationServices" }] : /* istanbul ignore next */ []));
    classSessions = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "classSessions" }] : /* istanbul ignore next */ []));
    scheduledPickups = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "scheduledPickups" }] : /* istanbul ignore next */ []));
    attendees = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "attendees" }] : /* istanbul ignore next */ []));
    attendeeTitle = signal('Attendees', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "attendeeTitle" }] : /* istanbul ignore next */ []));
    pageSettings = { pageSize: 20, pageSizes: [10, 20, 50] };
    classFields = { text: 'name', value: 'class_id' };
    sessionFields = {
        text: 'class_date_time_str',
        value: 'active_class_id',
    };
    pickupFilter = this.fb.nonNullable.group({
        classId: [''],
        sessionId: [''],
    });
    externalOrganizationId = '';
    menuSections = [
        { id: 'class', label: 'Class' },
        { id: 'sales', label: 'Sales' },
        { id: 'transportation', label: 'Transportation' },
    ];
    menuItems = [
        {
            id: 'classes',
            label: 'Classes',
            icon: PLATFORM_ICONS.classes,
            route: ['/class'],
            section: 'class',
        },
        {
            id: 'enrollment',
            label: 'Enrollment',
            icon: PLATFORM_ICONS.enrollment,
            route: ['/class/enrollment'],
            section: 'class',
        },
        {
            id: 'orders',
            label: 'Orders',
            icon: PLATFORM_ICONS.orders,
            route: ['/class/orders'],
            section: 'sales',
        },
        {
            id: 'promocodes',
            label: 'Promo Codes',
            icon: PLATFORM_ICONS.promoCodes,
            route: ['/class/promocodes'],
            section: 'sales',
        },
        {
            id: 'transportation',
            label: 'Transportation Service',
            icon: PLATFORM_ICONS.transportationService,
            route: ['/class/transportation-service'],
            section: 'transportation',
        },
        {
            id: 'scheduledpickups',
            label: 'Scheduled Pickups',
            icon: PLATFORM_ICONS.scheduledPickups,
            route: ['/class/scheduled-pickups'],
            section: 'transportation',
        },
    ];
    classItemsForSection(section) {
        return this.menuItems.filter((item) => item.section === section);
    }
    ngOnInit() {
        this.externalOrganizationId = stringValue(this.route.snapshot.paramMap.get('organizationid'));
        const externalClassId = stringValue(this.route.snapshot.paramMap.get('classid'));
        const externalSessionId = stringValue(this.route.snapshot.paramMap.get('sessionid'));
        this.activeTab.set(this.route.snapshot.data['classTab'] ?? 'classes');
        if (externalClassId || externalSessionId) {
            this.pickupFilter.patchValue({
                classId: externalClassId,
                sessionId: externalSessionId,
            });
        }
        this.loadClasses();
        if (this.activeTab() === 'enrollment')
            this.loadEnrollment();
        if (this.activeTab() === 'orders')
            this.loadOrders();
        if (this.activeTab() === 'promocodes')
            this.loadPromoCodes();
        if (this.activeTab() === 'transportation')
            this.loadTransportation();
        if (this.activeTab() === 'scheduledpickups' && externalClassId && externalSessionId)
            this.loadScheduledPickups();
    }
    search(event) {
        const value = event.target instanceof HTMLInputElement ? event.target.value : '';
        this.grid?.search(value);
    }
    goToTab(item) {
        void this.router.navigate(item.route);
    }
    activeLabel() {
        return this.menuItems.find((item) => item.id === this.activeTab())?.label ?? 'Classes';
    }
    classId(row) {
        return stringValue(row.class_id ?? row.id);
    }
    orderId(row) {
        return stringValue(row.signup_order_id ?? row.order_id ?? row.id);
    }
    promoId(row) {
        return stringValue(row.promo_code_id ?? row.id);
    }
    transportationId(row) {
        return stringValue(row.transportation_service_id ?? row.id);
    }
    pickupId(row) {
        return stringValue(row.pickup_id);
    }
    pickupSessionId(row) {
        return stringValue(row.active_class_id ?? this.pickupFilter.controls.sessionId.value);
    }
    loadClassSessions() {
        const organizationId = this.organizationId();
        const classId = this.pickupFilter.controls.classId.value;
        this.pickupFilter.controls.sessionId.setValue('');
        this.classSessions.set([]);
        if (!organizationId || !classId)
            return;
        this.classService.getClassSessions(organizationId, classId).subscribe({
            next: (response) => this.classSessions.set(arrayFromApi(response, 'sessions', 'class_sessions')),
            error: () => this.setStatus('Unable to load class sessions.', 'error'),
        });
    }
    loadScheduledPickups() {
        const organizationId = this.organizationId();
        const classId = this.pickupFilter.controls.classId.value;
        const sessionId = this.pickupFilter.controls.sessionId.value;
        if (!organizationId || !classId || !sessionId) {
            this.setStatus('Select a class and date before loading scheduled pickups.', 'error');
            return;
        }
        this.classService.getScheduledPickups(organizationId, classId, sessionId).subscribe({
            next: (response) => {
                this.scheduledPickups.set(arrayFromApi(response, 'pickup_schedule', 'scheduledPickeupList', 'scheduled_pickups'));
                this.setStatus('', 'info');
            },
            error: () => this.setStatus('Unable to load scheduled pickups.', 'error'),
        });
    }
    loadAttendees(row) {
        const organizationId = this.organizationId();
        const id = this.classId(row);
        if (!organizationId || !id)
            return;
        this.attendeeTitle.set(`Attendees - ${row.class_name ?? row.name ?? 'Class'}`);
        this.classService.getClassAttendees(organizationId, id, {}).subscribe({
            next: (response) => this.attendees.set(arrayFromApi(response, 'attendees', 'data')),
            error: () => this.setStatus('Unable to load attendees.', 'error'),
        });
    }
    async deleteClass(row) {
        const organizationId = this.organizationId();
        const id = this.classId(row);
        if (!organizationId || !id || !(await confirmAction('Delete this class?')))
            return;
        this.classService.deleteOrganizationClass(organizationId, id).subscribe({
            next: () => {
                this.setStatus('Class deleted.', 'success');
                this.loadClasses();
            },
            error: () => this.setStatus('Unable to delete class.', 'error'),
        });
    }
    async deletePromoCode(row) {
        const organizationId = this.organizationId();
        const id = this.promoId(row);
        if (!organizationId || !id || !(await confirmAction('Delete this promo code?')))
            return;
        this.classService.deleteOrganizationPromoCode(organizationId, id).subscribe({
            next: () => {
                this.setStatus('Promo code deleted.', 'success');
                this.loadPromoCodes();
            },
            error: () => this.setStatus('Unable to delete promo code.', 'error'),
        });
    }
    async deleteTransportation(row) {
        const organizationId = this.organizationId();
        const id = this.transportationId(row);
        if (!organizationId || !id || !(await confirmAction('Delete this service provider?')))
            return;
        this.classService.deleteTransportationService(organizationId, id).subscribe({
            next: () => {
                this.setStatus('Service provider deleted.', 'success');
                this.loadTransportation();
            },
            error: () => this.setStatus('Unable to delete service provider.', 'error'),
        });
    }
    loadClasses() {
        const organizationId = this.organizationId();
        if (!organizationId)
            return;
        this.classService.getOrganizationClasses(organizationId).subscribe({
            next: (response) => this.classes.set(arrayFromApi(response, 'classes', 'classList')),
            error: () => this.setStatus('Unable to load classes.', 'error'),
        });
    }
    loadEnrollment() {
        const organizationId = this.organizationId();
        if (!organizationId)
            return;
        this.classService.getOrganizationClassEnrollment(organizationId).subscribe({
            next: (response) => this.enrollments.set(arrayFromApi(response, 'enrollment', 'enrollmentList')),
            error: () => this.setStatus('Unable to load class enrollment.', 'error'),
        });
    }
    loadOrders() {
        const organizationId = this.organizationId();
        if (!organizationId)
            return;
        this.classService.getOrganizationClassOrders(organizationId).subscribe({
            next: (response) => this.orders.set(arrayFromApi(response, 'orders', 'orderList')),
            error: () => this.setStatus('Unable to load class orders.', 'error'),
        });
    }
    loadPromoCodes() {
        const organizationId = this.organizationId();
        if (!organizationId)
            return;
        this.classService.getOrganizationPromoCodes(organizationId).subscribe({
            next: (response) => this.promoCodes.set(promoCodesForCategory(arrayFromApi(response, 'promo_codes', 'promocodes'), 'class')),
            error: () => this.setStatus('Unable to load promo codes.', 'error'),
        });
    }
    loadTransportation() {
        const organizationId = this.organizationId();
        if (!organizationId)
            return;
        this.classService.getTransportationServices(organizationId).subscribe({
            next: (response) => {
                const rows = arrayFromApi(response, 'transportation_services', 'serviceProviderList');
                this.transportationServices.set(rows.map((row) => ({
                    ...row,
                    companyEmail: row.companyEmail ?? row.contact_info?.email,
                    companyPhone: row.companyPhone ?? row.contact_info?.phone,
                })));
            },
            error: () => this.setStatus('Unable to load transportation services.', 'error'),
        });
    }
    organizationId() {
        const session = this.sessions.session();
        return this.externalOrganizationId || stringValue(organizationIdFor(session));
    }
    setStatus(message, type) {
        this.statusMessage.set(message);
        this.statusType.set(type);
    }
    static ɵfac = function ClassManagementPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ClassManagementPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ClassManagementPage, selectors: [["app-class-management-page"]], viewQuery: function ClassManagementPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.grid = _t.first);
        } }, features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService])], decls: 52, vars: 13, consts: [["platformDateGrid1", "", "grid", ""], ["template", ""], ["platformDateGrid2", "", "grid", ""], ["platformDateGrid3", ""], ["grid", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "class-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/images/new-ui-image/time-management.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image", "class-guide-image"], ["module", "class"], [1, "terms-sections-list", "web-campaign-list-section"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/dashboard", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3"], ["ejs-button", "", "href", "/class", "target", "_blank", "rel", "noopener", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["aria-label", "Class sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "class-sidebar"], [4, "ngFor", "ngForOf"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "tab-pane", "fade", "show", "active"], [1, "profile-settings"], [3, "title"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid"], ["class", "main-filter-tab section-tab-block h-100 pb-2 class-filter-form", 3, "formGroup", "ngSubmit", 4, "ngIf"], [1, "tabel-data", "table-preview-box", "bg-transparent", "mt-3", "px-2"], ["class", "table-top-btns d-flex justify-content-start flex-wrap class-list-toolbar", 4, "ngIf"], ["class", "table-responsive table-shield-box", 4, "ngIf"], ["class", "class-attendee-panel", 4, "ngIf"], [3, "promoCode"], [1, "home-config-status", 3, "ngClass"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "class", "web-campaign-menu-item", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "click", "ngClass"], ["alt", "", "aria-hidden", "true", 3, "src"], [1, "main-filter-tab", "section-tab-block", "h-100", "pb-2", "class-filter-form", 3, "ngSubmit", "formGroup"], [1, "row", "w-100", "m-0"], [1, "col-lg-4", "col-md-5", "col-sm-12", "col-12"], [1, "form-lable-update"], ["formControlName", "classId", "placeholder", "Select Class", "popupHeight", "300px", 3, "change", "fields", "dataSource", "zIndex", "allowFiltering"], ["formControlName", "sessionId", "placeholder", "Select Date", "popupHeight", "300px", 3, "fields", "dataSource", "zIndex", "allowFiltering"], [1, "col-lg-2", "col-md-2", "col-sm-12", "col-12"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "class-filter-apply"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-wrap", "class-list-toolbar"], [1, "campaign-search", "web-search-box", "class-search-box"], [1, "sr-only"], ["type", "text", 1, "searchtext", 3, "input", "placeholder", "showClearButton"], ["aria-hidden", "true"], ["ejs-button", "", "routerLink", "/class/add", "class", "btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3", 4, "ngIf"], ["ejs-button", "", "routerLink", "/class/promocodes/add", "class", "btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3", 4, "ngIf"], ["ejs-button", "", "routerLink", "/class/transportation-service/add", "class", "btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3", 4, "ngIf"], ["ejs-button", "", "routerLink", "/class/transportation-service", "class", "btn custom-btn lightBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3", 4, "ngIf"], ["ejs-button", "", "routerLink", "/class/add", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3"], ["ejs-button", "", "routerLink", "/class/promocodes/add", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3"], ["ejs-button", "", "routerLink", "/class/transportation-service/add", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3"], ["ejs-button", "", "routerLink", "/class/transportation-service", 1, "btn", "custom-btn", "lightBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3"], [1, "table-responsive", "table-shield-box"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "sortSettings", "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowSelection", "enableHover"], ["field", "name", "headerText", "Name", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "campaign_name", "headerText", "Campaign Association", "width", "240", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "class_datetime_str", "headerText", "Class Date Time", "width", "210", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["headerText", "Action", "width", "150", "textAlign", "Center", "headerTextAlign", "Center"], [1, "campaign-row-actions", "web-grid-actions"], ["title", "Edit Class", "aria-label", "Edit Class", 3, "routerLink"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "title", "Delete Class", "aria-label", "Delete Class", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], ["field", "class_name", "headerText", "Class Name", "width", "240", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "class_date_time_str", "headerText", "Class Date Time", "width", "210", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "signup_count", "headerText", "# Attendees", "width", "140", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "available_capacity", "headerText", "Available Capacity", "width", "170", "textAlign", "Left", "headerTextAlign", "Left"], ["ejs-button", "", "type", "button", "title", "Check Attendees", "aria-label", "Check Attendees", 1, "btn", "btn-apply", "editbtn", "p-0", 3, "click"], [1, "class-attendee-panel"], [1, "table-top-btns", "d-flex", "justify-content-between", "flex-wrap"], ["ejs-button", "", 1, "btn", "lightBtnText", "boldtext", "py-2", "me-auto", "mb-3", "px-0"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", "py-2", "mb-3", 3, "click"], ["field", "create_date", "headerText", "Date", "width", "160", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "email", "headerText", "Email", "width", "260", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "quantity", "headerText", "# Attendees", "width", "160", "textAlign", "Right", "headerTextAlign", "Right"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowSelection", "enableHover"], ["field", "signup_order_id", "headerText", "Order Id", "width", "130", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "status_state", "headerText", "Status", "width", "140", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "email", "headerText", "Email", "width", "240", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "notes", "headerText", "Note", "width", "260", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "120", "textAlign", "Center", "headerTextAlign", "Center"], ["title", "Edit Class Order", "aria-label", "Edit Class Order", 3, "routerLink"], ["field", "code", "headerText", "Code", "width", "160", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "events", "headerText", "Classes", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "description", "headerText", "Description", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "promo_type", "headerText", "Type", "width", "140", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "type_value", "headerText", "Value", "width", "120", "textAlign", "Left", "headerTextAlign", "Left"], ["title", "Edit Promo Code", "aria-label", "Edit Promo Code", 3, "routerLink"], ["ejs-button", "", "type", "button", "title", "See Promocode Report", "aria-label", "See Promocode Report", 3, "click", 4, "ngIf"], ["ejs-button", "", "type", "button", "title", "Delete Promo Code", "aria-label", "Delete Promo Code", 3, "click"], ["ejs-button", "", "type", "button", "title", "See Promocode Report", "aria-label", "See Promocode Report", 3, "click"], ["alt", "", "aria-hidden", "true", 1, "icon-table-action", 3, "src"], [3, "closed", "promoCode"], ["field", "company", "headerText", "Company", "width", "240", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "companyEmail", "headerText", "Company Email", "width", "240", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "companyPhone", "headerText", "Company Phone", "width", "180", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["title", "Edit Service Provider", "aria-label", "Edit Service Provider", 3, "routerLink"], ["ejs-button", "", "type", "button", "title", "Delete Service Provider", "aria-label", "Delete Service Provider", 3, "click"], ["field", "contact_information_name", "headerText", "Contact Name", "width", "170", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "contact_information_email", "headerText", "Contact Email", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "transportation_contact_info_name", "headerText", "Service Company", "width", "210", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "transportation_contact_info_email", "headerText", "Service Email", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "transportation_contact_info_phone", "headerText", "Service Phone", "width", "160", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "status_state", "headerText", "Pickup Status", "width", "160", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["title", "Scheduled Pickup Details", "aria-label", "Scheduled Pickup Details", 3, "routerLink"]], template: function ClassManagementPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 5)(2, "section", 6)(3, "article", 7)(4, "div", 8)(5, "div", 9)(6, "div", 10)(7, "h1", 11);
            i0.ɵɵtext(8, " Class ");
            i0.ɵɵelementStart(9, "span", 12);
            i0.ɵɵtext(10, "Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 13)(12, "ol", 14)(13, "li", 15)(14, "a", 16);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 17);
            i0.ɵɵtext(17, "Class Management");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(18, "div", 9)(19, "div", 18)(20, "div", 19);
            i0.ɵɵelement(21, "img", 20)(22, "app-module-guide", 21);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(23, "section", 22)(24, "article", 23)(25, "div", 24)(26, "div", 25)(27, "div", 26)(28, "a", 27);
            i0.ɵɵtext(29, "Go Back");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "a", 28);
            i0.ɵɵtext(31, "Go To Class Page");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵtemplate(32, ClassManagementPage_p_32_Template, 2, 2, "p", 29);
            i0.ɵɵelementStart(33, "div", 30)(34, "aside", 31);
            i0.ɵɵtemplate(35, ClassManagementPage_ng_container_35_Template, 4, 2, "ng-container", 32);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(36, "section", 33)(37, "div", 34)(38, "div", 35);
            i0.ɵɵelement(39, "app-tab-section-heading", 36);
            i0.ɵɵelementStart(40, "div", 37);
            i0.ɵɵtemplate(41, ClassManagementPage_form_41_Template, 15, 9, "form", 38);
            i0.ɵɵelementStart(42, "div", 39);
            i0.ɵɵtemplate(43, ClassManagementPage_div_43_Template, 10, 7, "div", 40)(44, ClassManagementPage_div_44_Template, 11, 13, "div", 41)(45, ClassManagementPage_div_45_Template, 12, 13, "div", 41)(46, ClassManagementPage_section_46_Template, 12, 14, "section", 42)(47, ClassManagementPage_div_47_Template, 11, 6, "div", 41)(48, ClassManagementPage_div_48_Template, 13, 6, "div", 41);
            i0.ɵɵconditionalCreate(49, ClassManagementPage_Conditional_49_Template, 1, 1, "app-class-promo-code-usage", 43);
            i0.ɵɵtemplate(50, ClassManagementPage_div_50_Template, 10, 6, "div", 41)(51, ClassManagementPage_div_51_Template, 13, 6, "div", 41);
            i0.ɵɵelementEnd()()()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(32);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngForOf", ctx.menuSections);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("title", ctx.activeLabel());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "scheduledpickups");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", !ctx.selectedPromoCode());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "classes");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "enrollment");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.attendees().length);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "orders");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "promocodes" && !ctx.selectedPromoCode());
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.activeTab() === "promocodes" && ctx.selectedPromoCode() ? 49 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "transportation");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "scheduledpickups");
        } }, dependencies: [ModuleGuideComponent,
            ClassPromoCodeUsageComponent,
            AccountWorkspaceHeaderComponent,
            TextBoxModule, i1.TextBoxComponent, ButtonModule, i2.ButtonComponent, DropDownListModule, i3.DropDownListComponent, GridModule, i4.GridComponent, i4.ColumnDirective, i4.ColumnsDirective, i4.AggregateColumnDirective, i4.AggregateColumnsDirective, NgClass,
            NgFor,
            NgIf,
            ReactiveFormsModule, i5.ɵNgNoValidate, i5.NgControlStatus, i5.NgControlStatusGroup, i5.FormGroupDirective, i5.FormControlName, RouterLink,
            TabSectionHeadingComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ClassManagementPage, [{
        type: Component,
        args: [{ selector: 'app-class-management-page', imports: [
                    ModuleGuideComponent,
                    ClassPromoCodeUsageComponent,
                    AccountWorkspaceHeaderComponent,
                    TextBoxModule,
                    ButtonModule,
                    DropDownListModule,
                    GridModule,
                    NgClass,
                    NgFor,
                    NgIf,
                    ReactiveFormsModule,
                    RouterLink,
                    TabSectionHeadingComponent,
                ], providers: [PageService, SearchService, SortService], template: "<app-account-workspace-header />\n\n<main class=\"inside-body-content campaign-admin web-campaign-page class-admin-page\">\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              Class <span class=\"light-text\">Management</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/dashboard\">Management Console</a>\n                </li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">Class Management</li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/images/new-ui-image/time-management.png\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image class-guide-image\"\n              />\n              <app-module-guide module=\"class\" />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list web-campaign-list-section\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              routerLink=\"/dashboard\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3\"\n              >Go Back</a\n            >\n            <a\n              ejs-button\n              href=\"/class\"\n              target=\"_blank\"\n              rel=\"noopener\"\n              class=\"btn custom-btn addstoreBtn py-2 mb-3\"\n              >Go To Class Page</a\n            >\n          </div>\n        </div>\n      </div>\n\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu class-sidebar\"\n          aria-label=\"Class sections\"\n        >\n          <ng-container *ngFor=\"let section of menuSections\">\n            <div class=\"web-menu-section-heading\">{{ section.label }}</div>\n            <button\n              ejs-button\n              *ngFor=\"let item of classItemsForSection(section.id)\"\n              type=\"button\"\n              class=\"web-campaign-menu-item\"\n              [ngClass]=\"{ active: activeTab() === item.id }\"\n              (click)=\"goToTab(item)\"\n            >\n              <img [src]=\"item.icon\" alt=\"\" aria-hidden=\"true\" />\n              <span>{{ item.label }}</span>\n            </button>\n          </ng-container>\n        </aside>\n\n        <section class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"tab-pane fade show active\">\n            <div class=\"profile-settings\">\n              <app-tab-section-heading [title]=\"activeLabel()\" />\n              <div class=\"crm-data-imp-box bg-light p-3 border-solid\">\n                <form\n                  *ngIf=\"activeTab() === 'scheduledpickups'\"\n                  class=\"main-filter-tab section-tab-block h-100 pb-2 class-filter-form\"\n                  [formGroup]=\"pickupFilter\"\n                  (ngSubmit)=\"loadScheduledPickups()\"\n                >\n                  <div class=\"row w-100 m-0\">\n                    <div class=\"col-lg-4 col-md-5 col-sm-12 col-12\">\n                      <label class=\"form-lable-update\"><b>Class</b></label>\n                      <ejs-dropdownlist\n                        [fields]=\"classFields\"\n                        [dataSource]=\"classes()\"\n                        formControlName=\"classId\"\n                        placeholder=\"Select Class\"\n                        (change)=\"loadClassSessions()\"\n                        popupHeight=\"300px\"\n                        [zIndex]=\"1100\"\n                        [allowFiltering]=\"true\"\n                      ></ejs-dropdownlist>\n                    </div>\n                    <div class=\"col-lg-4 col-md-5 col-sm-12 col-12\">\n                      <label class=\"form-lable-update\"><b>Date</b></label>\n                      <ejs-dropdownlist\n                        [fields]=\"sessionFields\"\n                        [dataSource]=\"classSessions()\"\n                        formControlName=\"sessionId\"\n                        placeholder=\"Select Date\"\n                        popupHeight=\"300px\"\n                        [zIndex]=\"1100\"\n                        [allowFiltering]=\"true\"\n                      ></ejs-dropdownlist>\n                    </div>\n                    <div class=\"col-lg-2 col-md-2 col-sm-12 col-12\">\n                      <button\n                        ejs-button\n                        type=\"submit\"\n                        class=\"btn custom-btn addstoreBtn py-2 class-filter-apply\"\n                      >\n                        Apply\n                      </button>\n                    </div>\n                  </div>\n                </form>\n\n                <div class=\"tabel-data table-preview-box bg-transparent mt-3 px-2\">\n                  <div\n                    class=\"table-top-btns d-flex justify-content-start flex-wrap class-list-toolbar\"\n                    *ngIf=\"!selectedPromoCode()\"\n                  >\n                    <label class=\"campaign-search web-search-box class-search-box\">\n                      <span class=\"sr-only\">Search {{ activeLabel() }}</span>\n                      <ejs-textbox\n                        class=\"searchtext\"\n                        type=\"text\"\n                        [placeholder]=\"'Search ' + activeLabel() + '\u2026'\"\n                        (input)=\"search($any($event.event))\"\n                        [showClearButton]=\"true\"\n                      ></ejs-textbox>\n                      <span aria-hidden=\"true\"></span>\n                    </label>\n                    <a\n                      ejs-button\n                      *ngIf=\"activeTab() === 'classes'\"\n                      routerLink=\"/class/add\"\n                      class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                      >Add Class</a\n                    >\n                    <a\n                      ejs-button\n                      *ngIf=\"activeTab() === 'promocodes'\"\n                      routerLink=\"/class/promocodes/add\"\n                      class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                      >Add Promo Code</a\n                    >\n                    <a\n                      ejs-button\n                      *ngIf=\"activeTab() === 'transportation'\"\n                      routerLink=\"/class/transportation-service/add\"\n                      class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                      >Add Service Provider</a\n                    >\n                    <a\n                      ejs-button\n                      *ngIf=\"activeTab() === 'scheduledpickups'\"\n                      routerLink=\"/class/transportation-service\"\n                      class=\"btn custom-btn lightBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                      >Manage Service Providers</a\n                    >\n                  </div>\n\n                  <div class=\"table-responsive table-shield-box\" *ngIf=\"activeTab() === 'classes'\">\n                    <ejs-grid\n                      #platformDateGrid1\n                      [sortSettings]=\"{\n                        columns: [{ field: 'class_datetime_str', direction: 'Descending' }],\n                      }\"\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"classes()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"name\"\n                          headerText=\"Name\"\n                          width=\"220\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"campaign_name\"\n                          headerText=\"Campaign Association\"\n                          width=\"240\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          [sortComparer]=\"compareGridDates(platformDateGrid1, 'class_datetime_str')\"\n                          field=\"class_datetime_str\"\n                          headerText=\"Class Date Time\"\n                          width=\"210\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"150\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <div class=\"campaign-row-actions web-grid-actions\">\n                              <a\n                                title=\"Edit Class\"\n                                aria-label=\"Edit Class\"\n                                [routerLink]=\"['/class/edit', classId(data)]\"\n                                ><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i\n                              ></a>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Delete Class\"\n                                aria-label=\"Delete Class\"\n                                (click)=\"deleteClass(data)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <div\n                    class=\"table-responsive table-shield-box\"\n                    *ngIf=\"activeTab() === 'enrollment'\"\n                  >\n                    <ejs-grid\n                      #platformDateGrid2\n                      [sortSettings]=\"{\n                        columns: [{ field: 'class_date_time_str', direction: 'Descending' }],\n                      }\"\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"enrollments()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"class_name\"\n                          headerText=\"Class Name\"\n                          width=\"240\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          [sortComparer]=\"\n                            compareGridDates(platformDateGrid2, 'class_date_time_str')\n                          \"\n                          field=\"class_date_time_str\"\n                          headerText=\"Class Date Time\"\n                          width=\"210\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"signup_count\"\n                          headerText=\"# Attendees\"\n                          width=\"140\"\n                          textAlign=\"Right\"\n                          headerTextAlign=\"Right\"\n                        ></e-column>\n                        <e-column\n                          field=\"available_capacity\"\n                          headerText=\"Available Capacity\"\n                          width=\"170\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"150\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <button\n                              ejs-button\n                              type=\"button\"\n                              class=\"btn btn-apply editbtn p-0\"\n                              title=\"Check Attendees\"\n                              aria-label=\"Check Attendees\"\n                              (click)=\"loadAttendees(data)\"\n                            >\n                              <i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i>\n                            </button>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <section *ngIf=\"attendees().length\" class=\"class-attendee-panel\">\n                    <div class=\"table-top-btns d-flex justify-content-between flex-wrap\">\n                      <a ejs-button class=\"btn lightBtnText boldtext py-2 me-auto mb-3 px-0\">{{\n                        attendeeTitle()\n                      }}</a>\n                      <button\n                        ejs-button\n                        type=\"button\"\n                        class=\"btn custom-btn lightBtn py-2 mb-3\"\n                        (click)=\"attendees.set([])\"\n                      >\n                        Close\n                      </button>\n                    </div>\n                    <ejs-grid\n                      #platformDateGrid3\n                      [sortSettings]=\"{\n                        columns: [{ field: 'create_date', direction: 'Descending' }],\n                      }\"\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"attendees()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          [sortComparer]=\"compareGridDates(platformDateGrid3, 'create_date')\"\n                          field=\"create_date\"\n                          headerText=\"Date\"\n                          width=\"160\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"email\"\n                          headerText=\"Email\"\n                          width=\"260\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"quantity\"\n                          headerText=\"# Attendees\"\n                          width=\"160\"\n                          textAlign=\"Right\"\n                          headerTextAlign=\"Right\"\n                        ></e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </section>\n\n                  <div class=\"table-responsive table-shield-box\" *ngIf=\"activeTab() === 'orders'\">\n                    <ejs-grid\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"orders()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"signup_order_id\"\n                          headerText=\"Order Id\"\n                          width=\"130\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"status_state\"\n                          headerText=\"Status\"\n                          width=\"140\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"email\"\n                          headerText=\"Email\"\n                          width=\"240\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"notes\"\n                          headerText=\"Note\"\n                          width=\"260\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"120\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <a\n                              title=\"Edit Class Order\"\n                              aria-label=\"Edit Class Order\"\n                              [routerLink]=\"['/class/orderedit', orderId(data)]\"\n                              ><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i\n                            ></a>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <div\n                    class=\"table-responsive table-shield-box\"\n                    *ngIf=\"activeTab() === 'promocodes' && !selectedPromoCode()\"\n                  >\n                    <ejs-grid\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"promoCodes()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"code\"\n                          headerText=\"Code\"\n                          width=\"160\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"events\"\n                          headerText=\"Classes\"\n                          width=\"220\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"description\"\n                          headerText=\"Description\"\n                          width=\"220\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"promo_type\"\n                          headerText=\"Type\"\n                          width=\"140\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"type_value\"\n                          headerText=\"Value\"\n                          width=\"120\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"status_state\"\n                          headerText=\"Status\"\n                          width=\"140\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"150\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <div class=\"campaign-row-actions web-grid-actions\">\n                              <a\n                                title=\"Edit Promo Code\"\n                                aria-label=\"Edit Promo Code\"\n                                [routerLink]=\"['/class/promocodes/edit', promoId(data)]\"\n                                ><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i\n                              ></a>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                *ngIf=\"data.code?.trim()\"\n                                title=\"See Promocode Report\"\n                                aria-label=\"See Promocode Report\"\n                                (click)=\"selectedPromoCode.set(data.code.trim())\"\n                              >\n                                <img\n                                  [src]=\"promoUsageIcon\"\n                                  alt=\"\"\n                                  aria-hidden=\"true\"\n                                  class=\"icon-table-action\"\n                                />\n                              </button>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Delete Promo Code\"\n                                aria-label=\"Delete Promo Code\"\n                                (click)=\"deletePromoCode(data)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  @if (activeTab() === 'promocodes' && selectedPromoCode()) {\n                    <app-class-promo-code-usage\n                      [promoCode]=\"selectedPromoCode()\"\n                      (closed)=\"selectedPromoCode.set('')\"\n                    />\n                  }\n\n                  <div\n                    class=\"table-responsive table-shield-box\"\n                    *ngIf=\"activeTab() === 'transportation'\"\n                  >\n                    <ejs-grid\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"transportationServices()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"company\"\n                          headerText=\"Company\"\n                          width=\"240\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"companyEmail\"\n                          headerText=\"Company Email\"\n                          width=\"240\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"companyPhone\"\n                          headerText=\"Company Phone\"\n                          width=\"180\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"150\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <div class=\"campaign-row-actions web-grid-actions\">\n                              <a\n                                title=\"Edit Service Provider\"\n                                aria-label=\"Edit Service Provider\"\n                                [routerLink]=\"[\n                                  '/class/transportation-service/edit',\n                                  transportationId(data),\n                                ]\"\n                                ><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i\n                              ></a>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Delete Service Provider\"\n                                aria-label=\"Delete Service Provider\"\n                                (click)=\"deleteTransportation(data)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <div\n                    class=\"table-responsive table-shield-box\"\n                    *ngIf=\"activeTab() === 'scheduledpickups'\"\n                  >\n                    <ejs-grid\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"scheduledPickups()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"contact_information_name\"\n                          headerText=\"Contact Name\"\n                          width=\"170\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"contact_information_email\"\n                          headerText=\"Contact Email\"\n                          width=\"220\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"transportation_contact_info_name\"\n                          headerText=\"Service Company\"\n                          width=\"210\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"transportation_contact_info_email\"\n                          headerText=\"Service Email\"\n                          width=\"220\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"transportation_contact_info_phone\"\n                          headerText=\"Service Phone\"\n                          width=\"160\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"status_state\"\n                          headerText=\"Pickup Status\"\n                          width=\"160\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"120\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <a\n                              title=\"Scheduled Pickup Details\"\n                              aria-label=\"Scheduled Pickup Details\"\n                              [routerLink]=\"[\n                                '/class/scheduled-pickups/details',\n                                pickupFilter.controls.classId.value,\n                                pickupSessionId(data),\n                                pickupId(data),\n                              ]\"\n                              ><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i\n                            ></a>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </div>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, { grid: [{
            type: ViewChild,
            args: ['grid']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ClassManagementPage, { className: "ClassManagementPage", filePath: "src/app/features/class/class-management.page.ts", lineNumber: 68 }); })();
function stringValue(value) {
    return typeof value === 'string' ? value : value == null ? '' : String(value);
}
