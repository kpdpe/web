import { compareGridDates } from "../../shared/ui/grid-date-sort";
import { PLATFORM_ICONS } from "../../shared/ui/platform-icons";
import { organizationIdFor } from "../../core/auth/auth-session.service";
import { AccountWorkspaceHeaderComponent } from "../../shared/layout/account-workspace-header.component";
import { confirmAction } from "../../shared/ui/confirm-action";
import { TextBoxModule } from "@syncfusion/ej2-angular-inputs";
import { NgClass, NgFor, NgIf, TitleCasePipe } from "@angular/common";
import { Component, computed, inject, signal, } from "@angular/core";
import { FormBuilder, ReactiveFormsModule } from "@angular/forms";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { SupportComponent } from "./support/support.component";
import { MarketingEmailsPage } from "./marketing-emails.page";
import { ResourceEditorPage } from "../resources/resource-editor.page";
import { ButtonModule } from "@syncfusion/ej2-angular-buttons";
import { DateRangePickerModule } from "@syncfusion/ej2-angular-calendars";
import { GridModule, PageService, SortService, } from "@syncfusion/ej2-angular-grids";
import { TabModule, } from "@syncfusion/ej2-angular-navigations";
import { finalize } from "rxjs";
import { AuthSessionService } from "../../core/auth/auth-session.service";
import { OperationsService, flattenSpotlights, } from "./operations.service";
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-inputs";
import * as i2 from "@syncfusion/ej2-angular-navigations";
import * as i3 from "@syncfusion/ej2-angular-buttons";
import * as i4 from "@syncfusion/ej2-angular-calendars";
import * as i5 from "@syncfusion/ej2-angular-grids";
import * as i6 from "@angular/forms";
const _c0 = a0 => ({ text: a0, iconCss: "bi bi-grid" });
const _c1 = () => ({ text: "Financial Overview", iconCss: "bi bi-bar-chart" });
const _c2 = () => ({ text: "Operational Insights", iconCss: "bi bi-speedometer2" });
const _c3 = () => ({ text: "CRM Metrics", iconCss: "bi bi-people" });
const _c4 = a0 => ({ active: a0 });
const _c5 = () => ({ field: "start_date", direction: "Descending" });
const _c6 = a0 => [a0];
const _c7 = a0 => ({ columns: a0 });
const _c8 = a0 => ["/operations/edit", a0];
const _c9 = a0 => ["/operations/spotlight/edit", a0];
function OperationsPage_e_tabitem_31_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "e-tabitem", 40);
} if (rf & 2) {
    const tab_r1 = ctx.$implicit;
    i0.ɵɵproperty("header", i0.ɵɵpureFunction1(1, _c0, tab_r1.label));
} }
function OperationsPage_ejs_tab_34_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-tab", 25);
    i0.ɵɵlistener("selected", function OperationsPage_ejs_tab_34_Template_ejs_tab_selected_0_listener($event) { i0.ɵɵrestoreView(_r2); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.onOrganizationTabSelected($event)); });
    i0.ɵɵelementStart(1, "e-tabitems");
    i0.ɵɵelement(2, "e-tabitem", 40)(3, "e-tabitem", 40)(4, "e-tabitem", 40);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵproperty("selectedItem", ctx_r2.organizationTabIndex());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("header", i0.ɵɵpureFunction0(4, _c1));
    i0.ɵɵadvance();
    i0.ɵɵproperty("header", i0.ɵɵpureFunction0(5, _c2));
    i0.ɵɵadvance();
    i0.ɵɵproperty("header", i0.ɵɵpureFunction0(6, _c3));
} }
function OperationsPage_ng_container_37_ng_container_1_button_3_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 44);
    i0.ɵɵlistener("click", function OperationsPage_ng_container_37_ng_container_1_button_3_Template_button_click_0_listener() { const item_r5 = i0.ɵɵrestoreView(_r4).$implicit; const ctx_r2 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r2.selectSide(item_r5.id)); });
    i0.ɵɵelement(1, "img", 45);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(3, _c4, ctx_r2.isSideActive(item_r5.id)));
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", item_r5.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r5.label);
} }
function OperationsPage_ng_container_37_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 42);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, OperationsPage_ng_container_37_ng_container_1_button_3_Template, 4, 5, "button", 43);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const section_r6 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", section_r6.label, " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r2.sideItemsForSection(section_r6.id));
} }
function OperationsPage_ng_container_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtemplate(1, OperationsPage_ng_container_37_ng_container_1_Template, 4, 2, "ng-container", 41);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r2.sideMenuSections());
} }
function OperationsPage_ng_template_38_button_0_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 44);
    i0.ɵɵlistener("click", function OperationsPage_ng_template_38_button_0_Template_button_click_0_listener() { const item_r8 = i0.ɵɵrestoreView(_r7).$implicit; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.selectSide(item_r8.id)); });
    i0.ɵɵelement(1, "img", 45);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r8 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(3, _c4, ctx_r2.isSideActive(item_r8.id)));
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", item_r8.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r8.label);
} }
function OperationsPage_ng_template_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, OperationsPage_ng_template_38_button_0_Template, 4, 5, "button", 43);
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngForOf", ctx_r2.sideMenu());
} }
function OperationsPage_div_46_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 46);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r2.errorMessage(), " ");
} }
function OperationsPage_div_47_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 47);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r2.successMessage(), " ");
} }
function OperationsPage_ng_container_48_section_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 64)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "small");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const card_r10 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(card_r10.value);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(card_r10.label);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(card_r10.note);
} }
function OperationsPage_ng_container_48_span_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "Loading...");
    i0.ɵɵelementEnd();
} }
function OperationsPage_ng_container_48_e_column_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "e-column", 65);
    i0.ɵɵpipe(1, "titlecase");
} if (rf & 2) {
    const column_r11 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("field", column_r11)("headerText", i0.ɵɵpipeBind1(1, 4, column_r11))("textAlign", ctx_r2.numericInsightColumns.has(column_r11) ? "Right" : "Left")("headerTextAlign", ctx_r2.numericInsightColumns.has(column_r11) ? "Right" : "Left");
} }
function OperationsPage_ng_container_48_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "form", 48);
    i0.ɵɵlistener("ngSubmit", function OperationsPage_ng_container_48_Template_form_ngSubmit_1_listener() { i0.ɵɵrestoreView(_r9); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.loadInsightData()); });
    i0.ɵɵelementStart(2, "div", 49)(3, "div", 50)(4, "h4", 51);
    i0.ɵɵtext(5, "Filter");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "div", 52)(7, "div", 53)(8, "label", 54);
    i0.ɵɵtext(9, "Date Range");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(10, "ejs-daterangepicker", 55);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "div", 56)(12, "button", 57);
    i0.ɵɵtext(13, " Apply ");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(14, "div", 58);
    i0.ɵɵtemplate(15, OperationsPage_ng_container_48_section_15_Template, 7, 3, "section", 59);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "div", 60)(17, "div", 61)(18, "h2");
    i0.ɵɵtext(19, "Results");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(20, OperationsPage_ng_container_48_span_20_Template, 2, 0, "span", 39);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "ejs-grid", 62)(22, "e-columns");
    i0.ɵɵtemplate(23, OperationsPage_ng_container_48_e_column_23_Template, 2, 6, "e-column", 63);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r2.filterForm);
    i0.ɵɵadvance(9);
    i0.ɵɵproperty("firstDayOfWeek", 0);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r2.loading());
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngForOf", ctx_r2.summaryCards());
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("ngIf", ctx_r2.loading());
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r2.insightRows())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r2.pageSettings)("enableHover", false);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r2.insightColumns());
} }
function OperationsPage_Conditional_49_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-operations-support");
} }
function OperationsPage_Conditional_50_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-marketing-emails");
} }
function OperationsPage_Conditional_51_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-resource-editor-page");
} }
function OperationsPage_ng_container_52_ng_template_17_Template(rf, ctx) { if (rf & 1) {
    const _r13 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "a", 77);
    i0.ɵɵelement(1, "i", 78);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 79);
    i0.ɵɵlistener("click", function OperationsPage_ng_container_52_ng_template_17_Template_button_click_2_listener() { const data_r14 = i0.ɵɵrestoreView(_r13).$implicit; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.deleteReferral(data_r14.program_id)); });
    i0.ɵɵelement(3, "i", 80);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r14 = ctx.$implicit;
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c8, data_r14.program_id));
} }
function OperationsPage_ng_container_52_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 60)(2, "div", 66)(3, "label", 67)(4, "span", 68);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "ejs-textbox", 69);
    i0.ɵɵlistener("input", function OperationsPage_ng_container_52_Template_ejs_textbox_input_6_listener($event) { i0.ɵɵrestoreView(_r12); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.searchTerm.set($event.value || "")); });
    i0.ɵɵelementEnd();
    i0.ɵɵelement(7, "span", 70);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "a", 71);
    i0.ɵɵtext(9, "Add Referral");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "ejs-grid", 72, 1)(12, "e-columns");
    i0.ɵɵelement(13, "e-column", 73)(14, "e-column", 74)(15, "e-column", 75);
    i0.ɵɵelementStart(16, "e-column", 76);
    i0.ɵɵtemplate(17, OperationsPage_ng_container_52_ng_template_17_Template, 4, 3, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const platformDateGrid1_r15 = i0.ɵɵreference(11);
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1("Search ", ctx_r2.sectionTitle());
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r2.searchTerm())("showClearButton", true);
    i0.ɵɵattribute("aria-label", "Search " + ctx_r2.sectionTitle());
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(15, _c7, i0.ɵɵpureFunction1(13, _c6, i0.ɵɵpureFunction0(12, _c5))))("dataSource", ctx_r2.filteredReferralPrograms())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r2.pageSettings)("allowSelection", false)("enableHover", false);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("sortComparer", ctx_r2.compareGridDates(platformDateGrid1_r15, "start_date"));
} }
function OperationsPage_ng_container_53_ng_template_16_Template(rf, ctx) { if (rf & 1) {
    const _r17 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "a", 86);
    i0.ɵɵelement(1, "i", 78);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 87);
    i0.ɵɵlistener("click", function OperationsPage_ng_container_53_ng_template_16_Template_button_click_2_listener() { const data_r18 = i0.ɵɵrestoreView(_r17).$implicit; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.deleteSpotlight(data_r18.spotlight_item_id)); });
    i0.ɵɵelement(3, "i", 80);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r18 = ctx.$implicit;
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c9, data_r18.spotlight_item_id));
} }
function OperationsPage_ng_container_53_Template(rf, ctx) { if (rf & 1) {
    const _r16 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 60)(2, "div", 66)(3, "label", 67)(4, "span", 68);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "ejs-textbox", 69);
    i0.ɵɵlistener("input", function OperationsPage_ng_container_53_Template_ejs_textbox_input_6_listener($event) { i0.ɵɵrestoreView(_r16); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.searchTerm.set($event.value || "")); });
    i0.ɵɵelementEnd();
    i0.ɵɵelement(7, "span", 70);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "a", 81);
    i0.ɵɵtext(9, "Add Spotlight");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "ejs-grid", 82)(11, "e-columns");
    i0.ɵɵelement(12, "e-column", 83)(13, "e-column", 84)(14, "e-column", 85);
    i0.ɵɵelementStart(15, "e-column", 76);
    i0.ɵɵtemplate(16, OperationsPage_ng_container_53_ng_template_16_Template, 4, 3, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1("Search ", ctx_r2.sectionTitle());
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r2.searchTerm())("showClearButton", true);
    i0.ɵɵattribute("aria-label", "Search " + ctx_r2.sectionTitle());
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r2.filteredSpotlights())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r2.pageSettings)("allowSelection", false)("enableHover", false);
} }
export class OperationsPage {
    compareGridDates = compareGridDates;
    route = inject(ActivatedRoute);
    operations = inject(OperationsService);
    session = inject(AuthSessionService);
    fb = inject(FormBuilder);
    insightRequest;
    pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
    parentTabs = [
        {
            id: "platform",
            label: "Platform Management",
            icon: "/assets/management-console/operational-system.webp",
        },
        {
            id: "organization",
            label: "Organization Insights",
            icon: "/assets/management-console/near-real.webp",
        },
        {
            id: "individual",
            label: "Individual Insights",
            icon: "/assets/management-console/crm.webp",
        },
    ];
    organizationMenus = {
        finance: [
            {
                id: "finance-dashboard",
                label: "Dashboard",
                icon: PLATFORM_ICONS.dashboard,
                section: "overview",
            },
            {
                id: "finance-revenue-overview",
                label: "Revenue Overview",
                icon: PLATFORM_ICONS.revenueOverview,
                section: "revenue",
            },
            {
                id: "finance-channel-revenue",
                label: "Channel Revenue",
                icon: PLATFORM_ICONS.channelRevenue,
                section: "revenue",
            },
        ],
        operational: [
            {
                id: "operational-donor-activity",
                label: "Donor Activity",
                icon: PLATFORM_ICONS.donorActivity,
                section: "engagement",
            },
            {
                id: "operational-channel-activity",
                label: "Channel Activity",
                icon: PLATFORM_ICONS.channelActivity,
                section: "engagement",
            },
            {
                id: "operational-segmentation",
                label: "Segmentation",
                icon: PLATFORM_ICONS.segmentation,
                section: "engagement",
            },
            {
                id: "operational-subscription",
                label: "Subscription",
                icon: PLATFORM_ICONS.subscription,
                section: "billing",
            },
            {
                id: "operational-referrals",
                label: "Referrals",
                icon: PLATFORM_ICONS.referrals,
                section: "billing",
            },
            {
                id: "operational-disputes",
                label: "Disputes",
                icon: PLATFORM_ICONS.disputes,
                section: "transactions",
            },
            {
                id: "operational-transactions",
                label: "Transactions",
                icon: PLATFORM_ICONS.transactions,
                section: "transactions",
            },
        ],
        crm: [
            {
                id: "crm-email-overview",
                label: "Email Overview",
                icon: PLATFORM_ICONS.emailOverview,
                section: "email",
            },
            {
                id: "crm-engagement-activity",
                label: "Engagement Activity",
                icon: PLATFORM_ICONS.engagementActivity,
                section: "engagement",
            },
            {
                id: "crm-revenue-impact",
                label: "Revenue Impact",
                icon: PLATFORM_ICONS.revenueImpact,
                section: "engagement",
            },
            {
                id: "crm-contacts",
                label: "Contacts",
                icon: PLATFORM_ICONS.contacts,
                section: "engagement",
            },
        ],
    };
    sectionLabels = {
        support: "Operations",
        content: "Content",
        growth: "Growth",
        promotion: "Promotion",
        overview: "Overview",
        revenue: "Revenue",
        activity: "Activity",
        billing: "Billing",
        email: "Email",
        engagement: "Engagement",
        transactions: "Transactions",
    };
    platformMenus = [
        { id: "support", label: "Support", icon: PLATFORM_ICONS.notification, section: "support" },
        {
            id: "marketing-emails",
            label: "Marketing Emails",
            icon: "/assets/management-console/near-real.webp",
            section: "content",
        },
        {
            id: "resource-center",
            label: "Resource Center",
            icon: "/assets/management-console/operational-system.webp",
            section: "content",
        },
        {
            id: "referral-program",
            label: "Referral Program",
            icon: PLATFORM_ICONS.referralProgram,
            section: "growth",
        },
        {
            id: "spotlight",
            label: "Spotlight",
            icon: PLATFORM_ICONS.spotlight,
            section: "promotion",
        },
    ];
    individualMenus = [
        {
            id: "individual-overview-dashboard",
            label: "Dashboard",
            icon: PLATFORM_ICONS.dashboard,
            section: "overview",
        },
        {
            id: "individual-wallet-activity",
            label: "Wallet Activity",
            icon: PLATFORM_ICONS.walletActivity,
            section: "activity",
        },
        {
            id: "individual-sponsor-activity",
            label: "Sponsor Activity",
            icon: PLATFORM_ICONS.sponsorActivity,
            section: "activity",
        },
        {
            id: "individual-donor-activity",
            label: "Donor Activity",
            icon: PLATFORM_ICONS.donorActivity,
            section: "activity",
        },
    ];
    parentTab = signal("organization", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "parentTab" }] : /* istanbul ignore next */ []));
    organizationGroup = signal("finance", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "organizationGroup" }] : /* istanbul ignore next */ []));
    insightTab = signal("finance-dashboard", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "insightTab" }] : /* istanbul ignore next */ []));
    platformTab = signal("referral-program", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "platformTab" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    errorMessage = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
    successMessage = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "successMessage" }] : /* istanbul ignore next */ []));
    referralPrograms = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "referralPrograms" }] : /* istanbul ignore next */ []));
    spotlights = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "spotlights" }] : /* istanbul ignore next */ []));
    insightRows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "insightRows" }] : /* istanbul ignore next */ []));
    searchTerm = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "searchTerm" }] : /* istanbul ignore next */ []));
    filterForm = this.fb.group({
        dateRange: [
            [new Date(new Date().getFullYear(), 0, 1), tomorrow()],
        ],
    });
    sideMenu = computed(() => {
        if (this.parentTab() === "platform")
            return this.platformMenus;
        if (this.parentTab() === "individual")
            return this.individualMenus;
        return this.organizationMenus[this.organizationGroup()];
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "sideMenu" }] : /* istanbul ignore next */ []));
    sideMenuSections = computed(() => {
        const ids = [
            ...new Set(this.sideMenu()
                .map((item) => item.section)
                .filter((section) => Boolean(section))),
        ];
        return ids.length
            ? ids.map((id) => ({ id, label: this.sectionLabels[id] ?? id }))
            : [];
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "sideMenuSections" }] : /* istanbul ignore next */ []));
    breadcrumbLabel = computed(() => {
        if (this.parentTab() === "platform")
            return "Platform Management";
        if (this.parentTab() === "individual")
            return "Individual Insights";
        return "Organization Insights";
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "breadcrumbLabel" }] : /* istanbul ignore next */ []));
    heroSuffix = computed(() => this.parentTab() === "platform" ? "Management" : "Insights", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "heroSuffix" }] : /* istanbul ignore next */ []));
    currentInsightTitle = computed(() => this.sideMenu().find((item) => item.id === this.insightTab())?.label ??
        "Dashboard", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "currentInsightTitle" }] : /* istanbul ignore next */ []));
    sectionTitle = computed(() => this.parentTab() === "platform"
        ? (this.platformMenus.find((item) => item.id === this.platformTab())
            ?.label ?? "Platform Management")
        : this.currentInsightTitle(), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "sectionTitle" }] : /* istanbul ignore next */ []));
    sectionContext = computed(() => this.parentTab() === "organization"
        ? `Organization Insights / ${{ finance: "Financial Overview", operational: "Operational Insights", crm: "CRM Metrics" }[this.organizationGroup()]}`
        : this.breadcrumbLabel(), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "sectionContext" }] : /* istanbul ignore next */ []));
    insightColumns = computed(() => {
        const row = this.insightRows()[0];
        return row ? Object.keys(row).slice(0, 8) : ["metric", "value"];
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "insightColumns" }] : /* istanbul ignore next */ []));
    numericInsightColumns = new Set([
        "transactions",
        "giveamount",
        "contacts",
        "actions",
        "revenue",
        "fees",
        "donors",
    ]);
    summaryCards = computed(() => {
        const rows = this.insightRows();
        if (!rows.length) {
            return [
                { label: "Rows", value: "0", note: "No records to display" },
                {
                    label: "Date Range",
                    value: "Applied",
                    note: "Use filter to refresh",
                },
                { label: "Source", value: "SQL", note: "Legacy operations query" },
            ];
        }
        return [
            { label: "Rows", value: String(rows.length), note: "Returned records" },
            {
                label: "Amount",
                value: currency(sumNumeric(rows)),
                note: "Numeric total where available",
            },
            {
                label: "Latest",
                value: latestDate(rows) || "-",
                note: "Most recent row date",
            },
        ];
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "summaryCards" }] : /* istanbul ignore next */ []));
    sideItemsForSection(section) {
        return this.sideMenu().filter((item) => item.section === section);
    }
    filteredReferralPrograms = computed(() => filterRows(this.referralPrograms(), this.searchTerm()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "filteredReferralPrograms" }] : /* istanbul ignore next */ []));
    filteredSpotlights = computed(() => filterRows(this.spotlights(), this.searchTerm()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "filteredSpotlights" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        if (this.route.snapshot.data["operationsSupport"]) {
            this.parentTab.set("platform");
            this.platformTab.set("support");
            return;
        }
        if (this.route.snapshot.data["platformMarketing"]) {
            this.parentTab.set("platform");
            this.platformTab.set("marketing-emails");
            return;
        }
        if (this.route.snapshot.data["resourcePublishing"] ||
            this.parentTab() === "organization") {
            this.parentTab.set("platform");
            this.platformTab.set("resource-center");
            return;
        }
        this.loadPlatformData();
        this.loadInsightData();
    }
    parentTabIndex = computed(() => this.parentTabs.findIndex((tab) => tab.id === this.parentTab()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "parentTabIndex" }] : /* istanbul ignore next */ []));
    ngOnDestroy() {
        this.insightRequest?.unsubscribe();
    }
    organizationTabIndex = computed(() => ["finance", "operational", "crm"].indexOf(this.organizationGroup()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "organizationTabIndex" }] : /* istanbul ignore next */ []));
    onParentTabSelected(event) {
        const tab = this.parentTabs[event.selectedIndex];
        if (tab && tab.id !== this.parentTab())
            this.selectParent(tab.id);
    }
    onOrganizationTabSelected(event) {
        const group = ["finance", "operational", "crm"][event.selectedIndex];
        if (group && group !== this.organizationGroup())
            this.selectOrganizationGroup(group);
    }
    selectParent(tab) {
        this.insightRequest?.unsubscribe();
        this.parentTab.set(tab);
        this.searchTerm.set("");
        if (tab === "platform") {
            this.loadPlatformData();
        }
        else if (tab === "individual") {
            this.insightTab.set("individual-overview-dashboard");
            this.loadInsightData();
        }
        else {
            this.organizationGroup.set("finance");
            this.insightTab.set("finance-dashboard");
            this.loadInsightData();
        }
    }
    selectSide(id) {
        if (this.parentTab() === "platform") {
            this.platformTab.set(id);
            this.loadPlatformData();
            return;
        }
        this.insightTab.set(id);
        if (id.startsWith("finance-"))
            this.organizationGroup.set("finance");
        if (id.startsWith("operational-"))
            this.organizationGroup.set("operational");
        if (id.startsWith("crm-"))
            this.organizationGroup.set("crm");
        this.loadInsightData();
    }
    selectOrganizationGroup(group) {
        this.organizationGroup.set(group);
        this.insightTab.set(this.organizationMenus[group][0].id);
        this.loadInsightData();
    }
    isSideActive(id) {
        return this.parentTab() === "platform"
            ? this.platformTab() === id
            : this.insightTab() === id;
    }
    async deleteReferral(programId) {
        if (!programId ||
            !(await confirmAction("Are you sure you want to delete this referral?")))
            return;
        this.loading.set(true);
        this.operations
            .deleteReferralProgram(programId)
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe({
            next: () => {
                this.successMessage.set("Referral deleted successfully");
                this.loadPlatformData();
            },
            error: () => this.errorMessage.set("Unable to delete referral."),
        });
    }
    async deleteSpotlight(spotlightId) {
        if (!spotlightId ||
            !(await confirmAction("Are you sure you want to delete this spotlight?")))
            return;
        this.loading.set(true);
        this.operations
            .deleteSpotlight(spotlightId)
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe({
            next: () => {
                this.successMessage.set("Spotlight deleted successfully");
                this.loadPlatformData();
            },
            error: () => this.errorMessage.set("Unable to delete spotlight."),
        });
    }
    loadInsightData() {
        if (this.parentTab() === "platform")
            return;
        this.insightRequest?.unsubscribe();
        this.insightRows.set([]);
        if (this.parentTab() === "organization" &&
            !organizationIdFor(this.session.session())) {
            this.loading.set(false);
            this.errorMessage.set("No organization context is available.");
            return;
        }
        const query = this.queryFor(this.insightTab());
        this.loading.set(true);
        this.errorMessage.set("");
        this.insightRequest = this.operations
            .runSql(query)
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe({
            next: (response) => this.insightRows.set(response.data_set ?? []),
            error: () => {
                this.insightRows.set([]);
                this.errorMessage.set("Unable to load operations insight data.");
            },
        });
    }
    loadPlatformData() {
        if (this.parentTab() !== "platform")
            return;
        if (this.platformTab() === "resource-center" ||
            this.platformTab() === "marketing-emails" ||
            this.platformTab() === "support") {
            this.errorMessage.set("");
            this.loading.set(false);
            return;
        }
        this.loading.set(true);
        this.errorMessage.set("");
        if (this.platformTab() === "referral-program") {
            this.operations
                .getReferralPrograms()
                .pipe(finalize(() => this.loading.set(false)))
                .subscribe({
                next: (response) => this.referralPrograms.set(sortReferralPrograms(response)),
                error: () => this.errorMessage.set("Unable to load referral programs."),
            });
            return;
        }
        this.operations
            .getSpotlights()
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe({
            next: (response) => this.spotlights.set(flattenSpotlights(response)),
            error: () => this.errorMessage.set("Unable to load spotlights."),
        });
    }
    queryFor(tab) {
        const organizationId = sql(organizationIdFor(this.session.session()));
        const [start, end] = this.filterForm.controls.dateRange.value ?? [];
        const dateClause = `transactiondate >= '${sql(dateOnly(start))}' and transactiondate < '${sql(dateOnly(end))}'`;
        if (tab.includes("individual")) {
            return `select payeraccountid, giveremail, count(distinct transactionid) as transactions, sum(giveamount) as giveamount from transactionreport where ${dateClause} group by payeraccountid, giveremail order by giveamount desc`;
        }
        if (tab.includes("crm")) {
            return `select campaign, campaignid, count(distinct giveremail) as contacts, count(distinct transactionid) as actions, sum(giveamount) as revenue from transactionreport where organizationid = '${organizationId}' and ${dateClause} group by campaign, campaignid order by revenue desc`;
        }
        if (tab.includes("channel")) {
            return `select channel, count(distinct transactionid) as transactions, sum(giveamount) as giveamount, sum(applicationfeeamt) as fees from transactionreport where organizationid = '${organizationId}' and ${dateClause} group by channel order by giveamount desc`;
        }
        if (tab.includes("subscription")) {
            return `select donation_type, count(distinct transactionid) as transactions, sum(giveamount) as giveamount from transactionreport where organizationid = '${organizationId}' and ${dateClause} group by donation_type order by transactions desc`;
        }
        if (tab.includes("disputes")) {
            return `select statusstate, count(distinct transactionid) as transactions, sum(giveamount) as giveamount from transactionreport where organizationid = '${organizationId}' and ${dateClause} group by statusstate order by transactions desc`;
        }
        if (tab.includes("segmentation")) {
            return `select donation_type, channel, count(distinct giveremail) as donors, sum(giveamount) as giveamount from transactionreport where organizationid = '${organizationId}' and ${dateClause} group by donation_type, channel order by giveamount desc`;
        }
        if (tab.includes("referrals")) {
            return `select promocode, promocodeid, count(distinct transactionid) as transactions, sum(giveamount) as giveamount from transactionreport where organizationid = '${organizationId}' and ${dateClause} and ((coalesce(trim(promocode),'') <> '') or (coalesce(trim(promocodeid),'') <> '')) group by promocode, promocodeid order by giveamount desc`;
        }
        return `select campaign, campaignid, donation_type, count(distinct transactionid) as transactions, sum(giveamount) as giveamount, sum(applicationfeeamt) as fees from transactionreport where organizationid = '${organizationId}' and ${dateClause} group by campaign, campaignid, donation_type order by giveamount desc`;
    }
    static ɵfac = function OperationsPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || OperationsPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: OperationsPage, selectors: [["app-operations"]], features: [i0.ɵɵProvidersFeature([PageService, SortService])], decls: 54, vars: 17, consts: [["ungroupedOperationsMenu", ""], ["platformDateGrid1", ""], ["template", ""], [1, "inside-body-content", "campaign-admin", "operations-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "Breadcrumb", 2, "--bs-breadcrumb-divider", "\">\""], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/management-console/near-real.webp", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "operations-guide-image"], [1, "guide-me-label", "platform-guide-trigger"], ["aria-hidden", "true", 1, "web-guide-camera"], [1, "terms-sections-list", "accounts-tabs", "operations-workspace"], [1, "container-new", "w-100"], [1, "tab-content", "flex-auto", "w-100", "profileSetting-list-Content"], [1, "tabs-main-flor", "mt-2"], ["cssClass", "operations-sync-tabs", "overflowMode", "Scrollable", 3, "selected", "selectedItem"], [3, "header", 4, "ngFor", "ngForOf"], [1, "tab-content", "hasparentTabs"], [1, "tab-insidecontent"], ["cssClass", "operations-sync-tabs", "overflowMode", "Scrollable", 3, "selectedItem", "selected", 4, "ngIf"], [1, "operations-layout"], ["aria-label", "Operations sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "operations-sidebar"], [4, "ngIf", "ngIfElse"], ["aria-labelledby", "operations-section-heading", 1, "tab-content", "flex-auto", "w-100", "profileSetting-list-Content", "operations-content"], [1, "operations-tab-section-header"], [1, "operations-tab-section-context"], ["id", "operations-section-heading", 1, "operations-section-title"], ["class", "alert alert-danger", 4, "ngIf"], ["class", "alert alert-success", 4, "ngIf"], [4, "ngIf"], [3, "header"], [4, "ngFor", "ngForOf"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "class", "web-campaign-menu-item", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "click", "ngClass"], ["alt", "", "aria-hidden", "true", 3, "src"], [1, "alert", "alert-danger"], [1, "alert", "alert-success"], [1, "main-filter-tab", "section-tab-block", "h-100", "pb-2", "operations-filter", 3, "ngSubmit", "formGroup"], [1, "row", "w-100", "m-0", "align-items-end"], [1, "col-lg-12", "col-md-12", "col-sm-12", "col-12"], [1, "sub-title", "mb-3"], [1, "col-lg-7", "col-md-7", "col-sm-12", "col-12"], [1, "form-group", "mb-2"], [1, "form-lable-update"], ["formControlName", "dateRange", "strictMode", "true", "format", "MM/dd/yyyy", "placeholder", "Select a range", 3, "firstDayOfWeek"], [1, "col-lg-2", "col-md-3", "col-sm-12", "col-12"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "operations-apply-btn", 3, "disabled"], [1, "operations-summary-grid"], ["class", "operations-summary-card", 4, "ngFor", "ngForOf"], [1, "tabel-data", "table-preview-box", "bg-transparent", "operations-table-panel"], [1, "operations-panel-header"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "dataSource", "allowSorting", "allowPaging", "pageSettings", "enableHover"], ["clipMode", "EllipsisWithTooltip", "width", "170", 3, "field", "headerText", "textAlign", "headerTextAlign", 4, "ngFor", "ngForOf"], [1, "operations-summary-card"], ["clipMode", "EllipsisWithTooltip", "width", "170", 3, "field", "headerText", "textAlign", "headerTextAlign"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-wrap"], [1, "campaign-search", "web-search-box"], [1, "sr-only"], ["type", "text", "placeholder", "Search...", 1, "searchtext", 3, "input", "value", "showClearButton"], ["aria-hidden", "true"], ["ejs-button", "", "routerLink", "/operations/add", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "sortSettings", "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowSelection", "enableHover"], ["field", "start_date", "headerText", "Start Date", "format", "MM/dd/yyyy", "type", "dateTime", "width", "150", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "program_name", "headerText", "Name", "clipMode", "EllipsisWithTooltip", "width", "230", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "program_description", "headerText", "Description", "clipMode", "EllipsisWithTooltip", "width", "320", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "180", "textAlign", "Center", "headerTextAlign", "Center"], ["ejs-button", "", "title", "Edit Referral", "aria-label", "Edit", 1, "platform-edit-action", "btn-apply", "editbtn", 3, "routerLink"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "title", "Delete Referral", "aria-label", "Delete", 1, "platform-delete-action", "btn", "btn-apply", "deleteBtnList", "btn-trash-action", "p-0", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], ["ejs-button", "", "routerLink", "/operations/spotlight/add", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowSelection", "enableHover"], ["field", "type", "headerText", "Type", "clipMode", "EllipsisWithTooltip", "width", "150", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "campaign_name", "headerText", "Name", "clipMode", "EllipsisWithTooltip", "width", "250", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "description", "headerText", "Description", "clipMode", "EllipsisWithTooltip", "width", "330", "textAlign", "Left", "headerTextAlign", "Left"], ["ejs-button", "", "title", "Edit Spotlight", "aria-label", "Edit", 1, "platform-edit-action", "btn-apply", "editbtn", 3, "routerLink"], ["ejs-button", "", "type", "button", "title", "Delete Spotlight", "aria-label", "Delete", 1, "platform-delete-action", "btn", "btn-apply", "deleteBtnList", "btn-trash-action", "p-0", 3, "click"]], template: function OperationsPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 3)(2, "section", 4)(3, "article", 5)(4, "div", 6)(5, "div", 7)(6, "div", 8)(7, "h1", 9);
            i0.ɵɵtext(8, " Operations ");
            i0.ɵɵelementStart(9, "span", 10);
            i0.ɵɵtext(10);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 11)(12, "ol", 12)(13, "li", 13)(14, "a", 14);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 15);
            i0.ɵɵtext(17);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(18, "div", 7)(19, "div", 16)(20, "div", 17);
            i0.ɵɵelement(21, "img", 18);
            i0.ɵɵelementStart(22, "span", 19);
            i0.ɵɵelement(23, "span", 20);
            i0.ɵɵtext(24, " Guide Me");
            i0.ɵɵelementEnd()()()()()()();
            i0.ɵɵelementStart(25, "section", 21)(26, "article", 22)(27, "div", 23)(28, "div", 24)(29, "ejs-tab", 25);
            i0.ɵɵlistener("selected", function OperationsPage_Template_ejs_tab_selected_29_listener($event) { return ctx.onParentTabSelected($event); });
            i0.ɵɵelementStart(30, "e-tabitems");
            i0.ɵɵtemplate(31, OperationsPage_e_tabitem_31_Template, 1, 3, "e-tabitem", 26);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(32, "div", 27)(33, "div", 28);
            i0.ɵɵtemplate(34, OperationsPage_ejs_tab_34_Template, 5, 7, "ejs-tab", 29);
            i0.ɵɵelementStart(35, "div", 30)(36, "aside", 31);
            i0.ɵɵtemplate(37, OperationsPage_ng_container_37_Template, 2, 1, "ng-container", 32)(38, OperationsPage_ng_template_38_Template, 1, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(40, "section", 33)(41, "header", 34)(42, "p", 35);
            i0.ɵɵtext(43);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(44, "h2", 36);
            i0.ɵɵtext(45);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(46, OperationsPage_div_46_Template, 2, 1, "div", 37)(47, OperationsPage_div_47_Template, 2, 1, "div", 38)(48, OperationsPage_ng_container_48_Template, 24, 11, "ng-container", 39);
            i0.ɵɵconditionalCreate(49, OperationsPage_Conditional_49_Template, 1, 0, "app-operations-support");
            i0.ɵɵconditionalCreate(50, OperationsPage_Conditional_50_Template, 1, 0, "app-marketing-emails");
            i0.ɵɵconditionalCreate(51, OperationsPage_Conditional_51_Template, 1, 0, "app-resource-editor-page");
            i0.ɵɵtemplate(52, OperationsPage_ng_container_52_Template, 19, 17, "ng-container", 39)(53, OperationsPage_ng_container_53_Template, 18, 10, "ng-container", 39);
            i0.ɵɵelementEnd()()()()()()()()();
        } if (rf & 2) {
            const ungroupedOperationsMenu_r19 = i0.ɵɵreference(39);
            i0.ɵɵadvance(10);
            i0.ɵɵtextInterpolate(ctx.heroSuffix());
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate1(" ", ctx.breadcrumbLabel(), " ");
            i0.ɵɵadvance(12);
            i0.ɵɵproperty("selectedItem", ctx.parentTabIndex());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngForOf", ctx.parentTabs);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.parentTab() === "organization");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.sideMenuSections().length)("ngIfElse", ungroupedOperationsMenu_r19);
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" ", ctx.sectionContext(), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1(" ", ctx.sectionTitle(), " ");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.errorMessage());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.successMessage());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.parentTab() !== "platform");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.parentTab() === "platform" && ctx.platformTab() === "support" ? 49 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.parentTab() === "platform" && ctx.platformTab() === "marketing-emails" ? 50 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.parentTab() === "platform" && ctx.platformTab() === "resource-center" ? 51 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.parentTab() === "platform" && ctx.platformTab() === "referral-program");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.parentTab() === "platform" && ctx.platformTab() === "spotlight");
        } }, dependencies: [AccountWorkspaceHeaderComponent,
            TextBoxModule, i1.TextBoxComponent, TabModule, i2.TabComponent, i2.TabItemDirective, i2.TabItemsDirective, ButtonModule, i3.ButtonComponent, DateRangePickerModule, i4.DateRangePickerComponent, GridModule, i5.GridComponent, i5.ColumnDirective, i5.ColumnsDirective, i5.AggregateColumnDirective, i5.AggregateColumnsDirective, NgClass,
            NgFor,
            NgIf,
            ReactiveFormsModule, i6.ɵNgNoValidate, i6.NgControlStatus, i6.NgControlStatusGroup, i6.FormGroupDirective, i6.FormControlName, RouterLink,
            ResourceEditorPage,
            MarketingEmailsPage,
            SupportComponent,
            TitleCasePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(OperationsPage, [{
        type: Component,
        args: [{ selector: "app-operations", providers: [PageService, SortService], imports: [
                    AccountWorkspaceHeaderComponent,
                    TextBoxModule,
                    TabModule,
                    ButtonModule,
                    DateRangePickerModule,
                    GridModule,
                    NgClass,
                    NgFor,
                    NgIf,
                    ReactiveFormsModule,
                    RouterLink,
                    TitleCasePipe,
                    ResourceEditorPage,
                    MarketingEmailsPage,
                    SupportComponent,
                ], template: "<app-account-workspace-header />\n\n<main class=\"inside-body-content campaign-admin operations-admin-page\">\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              Operations <span class=\"light-text\">{{ heroSuffix() }}</span>\n            </h1>\n            <nav\n              aria-label=\"Breadcrumb\"\n              style=\"--bs-breadcrumb-divider: &quot;>&quot;\"\n            >\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/dashboard\">Management Console</a>\n                </li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  {{ breadcrumbLabel() }}\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div\n              class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\"\n            >\n              <img\n                src=\"/assets/management-console/near-real.webp\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 operations-guide-image\"\n              />\n              <span class=\"guide-me-label platform-guide-trigger\"><span class=\"web-guide-camera\" aria-hidden=\"true\"></span> Guide Me</span>\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list accounts-tabs operations-workspace\">\n    <article class=\"container-new w-100\">\n      <div class=\"tab-content flex-auto w-100 profileSetting-list-Content\">\n        <div class=\"tabs-main-flor mt-2\">\n          <ejs-tab\n            cssClass=\"operations-sync-tabs\"\n            overflowMode=\"Scrollable\"\n            [selectedItem]=\"parentTabIndex()\"\n            (selected)=\"onParentTabSelected($event)\"\n          >\n            <e-tabitems>\n              <e-tabitem\n                *ngFor=\"let tab of parentTabs\"\n                [header]=\"{ text: tab.label, iconCss: 'bi bi-grid' }\"\n              ></e-tabitem>\n            </e-tabitems>\n          </ejs-tab>\n          <div class=\"tab-content hasparentTabs\">\n            <div class=\"tab-insidecontent\">\n              <ejs-tab\n                *ngIf=\"parentTab() === 'organization'\"\n                cssClass=\"operations-sync-tabs\"\n                overflowMode=\"Scrollable\"\n                [selectedItem]=\"organizationTabIndex()\"\n                (selected)=\"onOrganizationTabSelected($event)\"\n              >\n                <e-tabitems>\n                  <e-tabitem\n                    [header]=\"{ text: 'Financial Overview', iconCss: 'bi bi-bar-chart' }\"\n                  ></e-tabitem>\n                  <e-tabitem\n                    [header]=\"{ text: 'Operational Insights', iconCss: 'bi bi-speedometer2' }\"\n                  ></e-tabitem>\n                  <e-tabitem\n                    [header]=\"{ text: 'CRM Metrics', iconCss: 'bi bi-people' }\"\n                  ></e-tabitem>\n                </e-tabitems>\n              </ejs-tab>\n              <div class=\"operations-layout\">\n                <aside\n                  class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu operations-sidebar\"\n                  aria-label=\"Operations sections\"\n                >\n                  <ng-container\n                    *ngIf=\"sideMenuSections().length; else ungroupedOperationsMenu\"\n                  >\n                    <ng-container *ngFor=\"let section of sideMenuSections()\">\n                      <div class=\"web-menu-section-heading\">\n                        {{ section.label }}\n                      </div>\n                      <button\n                        ejs-button\n                        *ngFor=\"let item of sideItemsForSection(section.id)\"\n                        type=\"button\"\n                        class=\"web-campaign-menu-item\"\n                        [ngClass]=\"{ active: isSideActive(item.id) }\"\n                        (click)=\"selectSide(item.id)\"\n                      >\n                        <img [src]=\"item.icon\" alt=\"\" aria-hidden=\"true\" />\n                        <span>{{ item.label }}</span>\n                      </button>\n                    </ng-container>\n                  </ng-container>\n                  <ng-template #ungroupedOperationsMenu>\n                    <button\n                      ejs-button\n                      *ngFor=\"let item of sideMenu()\"\n                      type=\"button\"\n                      class=\"web-campaign-menu-item\"\n                      [ngClass]=\"{ active: isSideActive(item.id) }\"\n                      (click)=\"selectSide(item.id)\"\n                    >\n                      <img [src]=\"item.icon\" alt=\"\" aria-hidden=\"true\" />\n                      <span>{{ item.label }}</span>\n                    </button>\n                  </ng-template>\n                </aside>\n\n                <section\n                  class=\"tab-content flex-auto w-100 profileSetting-list-Content operations-content\"\n                  aria-labelledby=\"operations-section-heading\"\n                >\n                  <header class=\"operations-tab-section-header\">\n                    <p class=\"operations-tab-section-context\">\n                      {{ sectionContext() }}\n                    </p>\n                    <h2\n                      id=\"operations-section-heading\"\n                      class=\"operations-section-title\"\n                    >\n                      {{ sectionTitle() }}\n                    </h2>\n                  </header>\n                  <div *ngIf=\"errorMessage()\" class=\"alert alert-danger\">\n                    {{ errorMessage() }}\n                  </div>\n                  <div *ngIf=\"successMessage()\" class=\"alert alert-success\">\n                    {{ successMessage() }}\n                  </div>\n\n                  <ng-container *ngIf=\"parentTab() !== 'platform'\">\n                    <form\n                      class=\"main-filter-tab section-tab-block h-100 pb-2 operations-filter\"\n                      [formGroup]=\"filterForm\"\n                      (ngSubmit)=\"loadInsightData()\"\n                    >\n                      <div class=\"row w-100 m-0 align-items-end\">\n                        <div class=\"col-lg-12 col-md-12 col-sm-12 col-12\">\n                          <h4 class=\"sub-title mb-3\">Filter</h4>\n                        </div>\n                        <div class=\"col-lg-7 col-md-7 col-sm-12 col-12\">\n                          <div class=\"form-group mb-2\">\n                            <label class=\"form-lable-update\">Date Range</label>\n                            <ejs-daterangepicker\n                              formControlName=\"dateRange\"\n                              [firstDayOfWeek]=\"0\"\n                              strictMode=\"true\"\n                              format=\"MM/dd/yyyy\"\n                              placeholder=\"Select a range\"\n                            ></ejs-daterangepicker>\n                          </div>\n                        </div>\n                        <div class=\"col-lg-2 col-md-3 col-sm-12 col-12\">\n                          <button\n                            ejs-button\n                            type=\"submit\"\n                            class=\"btn custom-btn addstoreBtn py-2 operations-apply-btn\"\n                            [disabled]=\"loading()\"\n                          >\n                            Apply\n                          </button>\n                        </div>\n                      </div>\n                    </form>\n                    <div class=\"operations-summary-grid\">\n                      <section\n                        *ngFor=\"let card of summaryCards()\"\n                        class=\"operations-summary-card\"\n                      >\n                        <strong>{{ card.value }}</strong>\n                        <span>{{ card.label }}</span>\n                        <small>{{ card.note }}</small>\n                      </section>\n                    </div>\n                    <div\n                      class=\"tabel-data table-preview-box bg-transparent operations-table-panel\"\n                    >\n                      <div class=\"operations-panel-header\">\n                        <h2>Results</h2>\n                        <span *ngIf=\"loading()\">Loading...</span>\n                      </div>\n                      <ejs-grid\n                        [dataSource]=\"insightRows()\"\n                        [allowSorting]=\"true\"\n                        [allowPaging]=\"true\"\n                        [pageSettings]=\"pageSettings\"\n                        [enableHover]=\"false\"\n                        class=\"campaign-sync-grid table table-striped table-bordered\"\n                      >\n                        <e-columns>\n                          <e-column\n                            *ngFor=\"let column of insightColumns()\"\n                            [field]=\"column\"\n                            [headerText]=\"column | titlecase\"\n                            clipMode=\"EllipsisWithTooltip\"\n                            [textAlign]=\"numericInsightColumns.has(column) ? 'Right' : 'Left'\"\n                            [headerTextAlign]=\"numericInsightColumns.has(column) ? 'Right' : 'Left'\"\n                            width=\"170\"\n                          ></e-column>\n                        </e-columns>\n                      </ejs-grid>\n                    </div>\n                  </ng-container>\n\n                  @if (parentTab() === 'platform' && platformTab() === 'support') {\n                  <app-operations-support />\n                  }\n                  @if (parentTab() === 'platform' && platformTab() ===\n                  'marketing-emails') {\n                  <app-marketing-emails />\n                  } @if (parentTab() === 'platform' && platformTab() ===\n                  'resource-center') {\n                  <app-resource-editor-page />\n                  }\n                  <ng-container\n                    *ngIf=\"parentTab() === 'platform' && platformTab() === 'referral-program'\"\n                  >\n                    <div\n                      class=\"tabel-data table-preview-box bg-transparent operations-table-panel\"\n                    >\n                      <div\n                        class=\"table-top-btns d-flex justify-content-start flex-wrap\"\n                      >\n                        <label class=\"campaign-search web-search-box\">\n                          <span class=\"sr-only\"\n                            >Search {{ sectionTitle() }}</span\n                          >\n                          <ejs-textbox\n                            class=\"searchtext\"\n                            type=\"text\"\n                            placeholder=\"Search...\"\n                            [attr.aria-label]=\"'Search ' + sectionTitle()\"\n                            [value]=\"searchTerm()\"\n                            (input)=\"searchTerm.set($event.value || '')\"\n                            [showClearButton]=\"true\"\n                          ></ejs-textbox>\n                          <span aria-hidden=\"true\"></span>\n                        </label>\n                        <a\n                          ejs-button\n                          routerLink=\"/operations/add\"\n                          class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                          >Add Referral</a\n                        >\n                      </div>\n                      <ejs-grid #platformDateGrid1\n                        [sortSettings]=\"{ columns: [{ field: 'start_date', direction: 'Descending' }] }\"\n                        [dataSource]=\"filteredReferralPrograms()\"\n                        [allowSorting]=\"true\"\n                        [allowPaging]=\"true\"\n                        [pageSettings]=\"pageSettings\"\n                        [allowSelection]=\"false\"\n                        [enableHover]=\"false\"\n                        class=\"campaign-sync-grid table table-striped table-bordered\"\n                      >\n                        <e-columns>\n                          <e-column\n                            [sortComparer]=\"compareGridDates(platformDateGrid1, 'start_date')\"\n                            field=\"start_date\"\n                            headerText=\"Start Date\"\n                            format=\"MM/dd/yyyy\"\n                            type=\"dateTime\"\n                            width=\"150\"\n                            textAlign=\"Left\"\n                            headerTextAlign=\"Left\"\n                          ></e-column>\n                          <e-column\n                            field=\"program_name\"\n                            headerText=\"Name\"\n                            clipMode=\"EllipsisWithTooltip\"\n                            width=\"230\"\n                            textAlign=\"Left\"\n                            headerTextAlign=\"Left\"\n                          ></e-column>\n                          <e-column\n                            field=\"program_description\"\n                            headerText=\"Description\"\n                            clipMode=\"EllipsisWithTooltip\"\n                            width=\"320\"\n                            textAlign=\"Left\"\n                            headerTextAlign=\"Left\"\n                          ></e-column>\n                          <e-column\n                            headerText=\"Action\"\n                            width=\"180\"\n                            textAlign=\"Center\"\n                            headerTextAlign=\"Center\"\n                          >\n                            <ng-template #template let-data>\n                              <a\n                                ejs-button\n                                class=\"platform-edit-action btn-apply editbtn\"\n                                [routerLink]=\"['/operations/edit', data.program_id]\"\n                                title=\"Edit Referral\"\n                                aria-label=\"Edit\"\n                                ><i\n                                  class=\"bi bi-pencil-square\"\n                                  aria-hidden=\"true\"\n                                ></i\n                              ></a>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                class=\"platform-delete-action btn btn-apply deleteBtnList btn-trash-action p-0\"\n                                title=\"Delete Referral\"\n                                (click)=\"deleteReferral(data.program_id)\"\n                                aria-label=\"Delete\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </ng-template>\n                          </e-column>\n                        </e-columns>\n                      </ejs-grid>\n                    </div>\n                  </ng-container>\n\n                  <ng-container\n                    *ngIf=\"parentTab() === 'platform' && platformTab() === 'spotlight'\"\n                  >\n                    <div\n                      class=\"tabel-data table-preview-box bg-transparent operations-table-panel\"\n                    >\n                      <div\n                        class=\"table-top-btns d-flex justify-content-start flex-wrap\"\n                      >\n                        <label class=\"campaign-search web-search-box\">\n                          <span class=\"sr-only\"\n                            >Search {{ sectionTitle() }}</span\n                          >\n                          <ejs-textbox\n                            class=\"searchtext\"\n                            type=\"text\"\n                            placeholder=\"Search...\"\n                            [attr.aria-label]=\"'Search ' + sectionTitle()\"\n                            [value]=\"searchTerm()\"\n                            (input)=\"searchTerm.set($event.value || '')\"\n                            [showClearButton]=\"true\"\n                          ></ejs-textbox>\n                          <span aria-hidden=\"true\"></span>\n                        </label>\n                        <a\n                          ejs-button\n                          routerLink=\"/operations/spotlight/add\"\n                          class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                          >Add Spotlight</a\n                        >\n                      </div>\n                      <ejs-grid\n                        [dataSource]=\"filteredSpotlights()\"\n                        [allowSorting]=\"true\"\n                        [allowPaging]=\"true\"\n                        [pageSettings]=\"pageSettings\"\n                        [allowSelection]=\"false\"\n                        [enableHover]=\"false\"\n                        class=\"campaign-sync-grid table table-striped table-bordered\"\n                      >\n                        <e-columns>\n                          <e-column\n                            field=\"type\"\n                            headerText=\"Type\"\n                            clipMode=\"EllipsisWithTooltip\"\n                            width=\"150\"\n                            textAlign=\"Left\"\n                            headerTextAlign=\"Left\"\n                          ></e-column>\n                          <e-column\n                            field=\"campaign_name\"\n                            headerText=\"Name\"\n                            clipMode=\"EllipsisWithTooltip\"\n                            width=\"250\"\n                            textAlign=\"Left\"\n                            headerTextAlign=\"Left\"\n                          ></e-column>\n                          <e-column\n                            field=\"description\"\n                            headerText=\"Description\"\n                            clipMode=\"EllipsisWithTooltip\"\n                            width=\"330\"\n                            textAlign=\"Left\"\n                            headerTextAlign=\"Left\"\n                          ></e-column>\n                          <e-column\n                            headerText=\"Action\"\n                            width=\"180\"\n                            textAlign=\"Center\"\n                            headerTextAlign=\"Center\"\n                          >\n                            <ng-template #template let-data>\n                              <a\n                                ejs-button\n                                class=\"platform-edit-action btn-apply editbtn\"\n                                [routerLink]=\"[\n                                  '/operations/spotlight/edit',\n                                  data.spotlight_item_id,\n                                ]\"\n                                title=\"Edit Spotlight\"\n                                aria-label=\"Edit\"\n                                ><i\n                                  class=\"bi bi-pencil-square\"\n                                  aria-hidden=\"true\"\n                                ></i\n                              ></a>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                class=\"platform-delete-action btn btn-apply deleteBtnList btn-trash-action p-0\"\n                                title=\"Delete Spotlight\"\n                                (click)=\"deleteSpotlight(data.spotlight_item_id)\"\n                                aria-label=\"Delete\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </ng-template>\n                          </e-column>\n                        </e-columns>\n                      </ejs-grid>\n                    </div>\n                  </ng-container>\n                </section>\n              </div>\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(OperationsPage, { className: "OperationsPage", filePath: "src/app/features/operations/operations.page.ts", lineNumber: 106 }); })();
function sortReferralPrograms(programs) {
    return [...programs].sort((a, b) => Date.parse(b.start_date ?? "") - Date.parse(a.start_date ?? ""));
}
function filterRows(rows, term) {
    const normalized = term.trim().toLowerCase();
    if (!normalized)
        return rows;
    return rows.filter((row) => JSON.stringify(row).toLowerCase().includes(normalized));
}
function tomorrow() {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return date;
}
function dateOnly(value) {
    const date = value instanceof Date ? value : new Date();
    return date.toISOString().slice(0, 10);
}
function sql(value) {
    return String(value ?? "").replaceAll("'", "''");
}
function currency(value) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(value);
}
function sumNumeric(rows) {
    const preferred = ["giveamount", "revenue", "amount", "total", "fees"];
    return rows.reduce((total, row) => {
        const key = preferred.find((candidate) => typeof row[candidate] === "number" ||
            !Number.isNaN(Number(row[candidate])));
        return total + (key ? Number(row[key]) : 0);
    }, 0);
}
function latestDate(rows) {
    const dates = rows
        .flatMap((row) => Object.entries(row)
        .filter(([key]) => key.toLowerCase().includes("date"))
        .map(([, value]) => Date.parse(String(value))))
        .filter(Number.isFinite);
    if (!dates.length)
        return "";
    return new Date(Math.max(...dates)).toLocaleDateString("en-US");
}
