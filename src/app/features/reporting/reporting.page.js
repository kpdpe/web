import { GuideDialogComponent } from '../../shared/ui/guide-dialog.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { appEnvironment } from '../../core/config/app-environment';
import { OperationalReportsComponent } from './operational-reports.component';
import { emailOpenSummaryQuery, emailFundRaisedQuery, averageEmailDonationQuery, emailClickSummaryQuery, emailConversionSummaryQuery, emailOpenTrendQuery, emailClickTrendQuery, emailConversionTrendQuery, emailActionFundQuery, } from './reporting-crm-queries';
import { SearchComponent } from '../../shared/search/search.component';
import { ColumnSeriesService } from '@syncfusion/ej2-angular-charts';
import { AccumulationChartModule, AccumulationDataLabelService, AccumulationTooltipService, AccumulationLegendService, PieSeriesService, ChartModule, DateTimeService, SplineAreaSeriesService, SplineSeriesService, CategoryService, TooltipService, LegendService, } from '@syncfusion/ej2-angular-charts';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { CurrencyPipe, NgClass, NgFor, NgIf } from '@angular/common';
import { Component, ViewChild, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, RadioButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DateRangePickerModule } from '@syncfusion/ej2-angular-calendars';
import { CheckBoxSelectionService, DropDownListModule, MultiSelectModule, } from '@syncfusion/ej2-angular-dropdowns';
import { ExcelExportService, AggregateService, GridModule, PageService, SearchService, SortService, } from '@syncfusion/ej2-angular-grids';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { catchError, finalize, forkJoin, map, of } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ReportingService, arrayFromApi } from './reporting.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-charts";
import * as i2 from "@syncfusion/ej2-angular-inputs";
import * as i3 from "@syncfusion/ej2-angular-buttons";
import * as i4 from "@syncfusion/ej2-angular-calendars";
import * as i5 from "@syncfusion/ej2-angular-dropdowns";
import * as i6 from "@syncfusion/ej2-angular-grids";
import * as i7 from "@angular/forms";
import * as i8 from "@syncfusion/ej2-angular-navigations";
const _c0 = ["grid"];
const _c1 = ["dashboardGrid"];
const _c2 = a0 => ({ active: a0 });
const _c3 = () => ({ visible: true, position: "Outside", name: "campaign" });
const _c4 = () => ({ visible: false });
const _c5 = () => ({ visible: true, position: "Outside", name: "actionname" });
const _c6 = () => ({ width: 2.5, color: "#e66c37" });
const _c7 = () => ({ visible: true, width: 10, height: 10 });
const _c8 = () => ({ width: 2.5, color: "#12239e" });
const _c9 = () => ({ visible: true, position: "Outside", name: "label" });
function ReportingPage_p_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 46);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function ReportingPage_div_25_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 47)(1, "ejs-radiobutton", 48);
    i0.ɵɵlistener("change", function ReportingPage_div_25_Template_ejs_radiobutton_change_1_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.setSampleData(false)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "ejs-radiobutton", 49);
    i0.ɵɵlistener("change", function ReportingPage_div_25_Template_ejs_radiobutton_change_2_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.setSampleData(true)); });
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("checked", !ctx_r0.sampleData());
    i0.ɵɵadvance();
    i0.ɵɵproperty("checked", ctx_r0.sampleData());
} }
function ReportingPage_button_32_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 50);
    i0.ɵɵlistener("click", function ReportingPage_button_32_Template_button_click_0_listener() { const item_r4 = i0.ɵɵrestoreView(_r3).$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.goToTab(item_r4)); });
    i0.ɵɵelement(1, "img", 51);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r4 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(3, _c2, ctx_r0.activeTab() === item_r4.id));
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", item_r4.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r4.label);
} }
function ReportingPage_ng_container_33_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 50);
    i0.ɵɵlistener("click", function ReportingPage_ng_container_33_button_1_Template_button_click_0_listener() { const item_r6 = i0.ɵɵrestoreView(_r5).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectOperationalReport(item_r6.id)); });
    i0.ɵɵelement(1, "img", 51);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r6 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(3, _c2, ctx_r0.operationalReport() === item_r6.id));
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", item_r6.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r6.label);
} }
function ReportingPage_ng_container_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtemplate(1, ReportingPage_ng_container_33_button_1_Template, 4, 5, "button", 40);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.operationalMenu);
} }
function ReportingPage_ng_container_34_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 50);
    i0.ɵɵlistener("click", function ReportingPage_ng_container_34_button_1_Template_button_click_0_listener() { const item_r8 = i0.ɵɵrestoreView(_r7).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectCrmReport(item_r8.id)); });
    i0.ɵɵelement(1, "img", 51);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r8 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(3, _c2, ctx_r0.crmReport() === item_r8.id));
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", item_r8.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r8.label);
} }
function ReportingPage_ng_container_34_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtemplate(1, ReportingPage_ng_container_34_button_1_Template, 4, 5, "button", 40);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.crmMenu);
} }
function ReportingPage_ng_container_37_ng_template_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "i", 53);
    i0.ɵɵtext(1, "Financial Overview");
} }
function ReportingPage_ng_container_37_ng_template_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "i", 54);
    i0.ɵɵtext(1, "Operational Insights");
} }
function ReportingPage_ng_container_37_ng_template_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "i", 55);
    i0.ɵɵtext(1, "CRM Overview");
} }
function ReportingPage_ng_container_37_ng_container_12_form_1_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 77);
    i0.ɵɵlistener("ngSubmit", function ReportingPage_ng_container_37_ng_container_12_form_1_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.applyFilters()); });
    i0.ɵɵelementStart(1, "div", 78)(2, "div", 79)(3, "h4", 80);
    i0.ɵɵtext(4, "Filter");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "div", 81)(6, "label", 82)(7, "b");
    i0.ɵɵtext(8, "Campaign");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(9, "ejs-multiselect", 83);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "div", 84)(11, "label", 82)(12, "b");
    i0.ɵɵtext(13, "Date Range");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(14, "ejs-daterangepicker", 85);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "div", 86)(16, "button", 87);
    i0.ɵɵtext(17, " Apply ");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("formGroup", ctx_r0.filterForm);
    i0.ɵɵadvance(9);
    i0.ɵɵproperty("dataSource", ctx_r0.campaigns())("fields", ctx_r0.campaignFields)("mode", "CheckBox")("showDropDownIcon", true)("showSelectAll", true)("allowFiltering", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("firstDayOfWeek", 1)("format", "MM/dd/yyyy");
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.loading());
} }
function ReportingPage_ng_container_37_ng_container_12_article_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 88)(1, "span", 89);
    i0.ɵɵelement(2, "i", 90);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "h3");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "p")(9, "b");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const card_r12 = ctx.$implicit;
    i0.ɵɵproperty("ngClass", card_r12.tone);
    i0.ɵɵadvance(2);
    i0.ɵɵclassMap(card_r12.icon);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(5, 7, card_r12.value, "USD"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(card_r12.label);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", card_r12.count, " gifts");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", card_r12.note, " ");
} }
function ReportingPage_ng_container_37_ng_container_12_p_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 91);
    i0.ɵɵtext(1, "Loading monthly donations\u2026");
    i0.ɵɵelementEnd();
} }
function ReportingPage_ng_container_37_ng_container_12_ejs_chart_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-chart", 92)(1, "e-series-collection");
    i0.ɵɵelement(2, "e-series", 93)(3, "e-series", 94);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("primaryXAxis", ctx_r0.newDonorAxis)("tooltip", ctx_r0.revenueTooltip);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r0.monthlyTrend());
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.monthlyTrend());
} }
function ReportingPage_ng_container_37_ng_container_12_button_16_Template(rf, ctx) { if (rf & 1) {
    const _r13 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 95);
    i0.ɵɵlistener("click", function ReportingPage_ng_container_37_ng_container_12_button_16_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r13); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.openDonorSummary()); });
    i0.ɵɵtext(1, " Donor Summary ");
    i0.ɵɵelementEnd();
} }
function ReportingPage_ng_container_37_ng_container_12_p_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 91);
    i0.ɵɵtext(1, "Loading campaign averages\u2026");
    i0.ɵɵelementEnd();
} }
function ReportingPage_ng_container_37_ng_container_12_p_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 96);
    i0.ɵɵtext(1, " Unable to load campaign averages. Apply the filters to retry. ");
    i0.ɵɵelementEnd();
} }
function ReportingPage_ng_container_37_ng_container_12_ejs_accumulationchart_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-accumulationchart", 97)(1, "e-accumulation-series-collection");
    i0.ɵɵelement(2, "e-accumulation-series", 98);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("tooltip", ctx_r0.revenueTooltip);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r0.campaignPerformance())("dataLabel", i0.ɵɵpureFunction0(3, _c3));
} }
function ReportingPage_ng_container_37_ng_container_12_p_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 99);
    i0.ɵɵtext(1, " No campaign averages are available. ");
    i0.ɵɵelementEnd();
} }
function ReportingPage_ng_container_37_ng_container_12_p_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 91);
    i0.ɵɵtext(1, "Loading campaign performance\u2026");
    i0.ɵɵelementEnd();
} }
function ReportingPage_ng_container_37_ng_container_12_p_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 96);
    i0.ɵɵtext(1, " Unable to load campaign performance. Apply the filters to retry. ");
    i0.ɵɵelementEnd();
} }
function ReportingPage_ng_container_37_ng_container_12_ng_template_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 99);
    i0.ɵɵtext(1, " No monthly donation data is available. ");
    i0.ɵɵelementEnd();
} }
function ReportingPage_ng_container_37_ng_container_12_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtemplate(1, ReportingPage_ng_container_37_ng_container_12_form_1_Template, 18, 10, "form", 56);
    i0.ɵɵelementStart(2, "section", 57)(3, "h2");
    i0.ɵɵtext(4, "Donation Summary");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 58);
    i0.ɵɵtemplate(6, ReportingPage_ng_container_37_ng_container_12_article_6_Template, 12, 10, "article", 59);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "div", 60)(8, "section", 57)(9, "h2");
    i0.ɵɵtext(10, "Total Per Month");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(11, ReportingPage_ng_container_37_ng_container_12_p_11_Template, 2, 0, "p", 61)(12, ReportingPage_ng_container_37_ng_container_12_ejs_chart_12_Template, 4, 4, "ejs-chart", 62);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "section", 57)(14, "h2");
    i0.ɵɵtext(15, "Average Donation Amount");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(16, ReportingPage_ng_container_37_ng_container_12_button_16_Template, 2, 0, "button", 63)(17, ReportingPage_ng_container_37_ng_container_12_p_17_Template, 2, 0, "p", 61)(18, ReportingPage_ng_container_37_ng_container_12_p_18_Template, 2, 0, "p", 64)(19, ReportingPage_ng_container_37_ng_container_12_ejs_accumulationchart_19_Template, 3, 4, "ejs-accumulationchart", 65)(20, ReportingPage_ng_container_37_ng_container_12_p_20_Template, 2, 0, "p", 66);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(21, "section", 57)(22, "div", 67)(23, "h2");
    i0.ɵɵtext(24, "Campaign Performance");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "button", 68);
    i0.ɵɵlistener("click", function ReportingPage_ng_container_37_ng_container_12_Template_button_click_25_listener() { i0.ɵɵrestoreView(_r10); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.exportDashboardGrid()); });
    i0.ɵɵtext(26, " Export Excel ");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(27, ReportingPage_ng_container_37_ng_container_12_p_27_Template, 2, 0, "p", 61)(28, ReportingPage_ng_container_37_ng_container_12_p_28_Template, 2, 0, "p", 64);
    i0.ɵɵelementStart(29, "ejs-grid", 69, 3)(31, "e-columns");
    i0.ɵɵelement(32, "e-column", 70)(33, "e-column", 71)(34, "e-column", 72)(35, "e-column", 73)(36, "e-column", 74)(37, "e-column", 75)(38, "e-column", 76);
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(39, ReportingPage_ng_container_37_ng_container_12_ng_template_39_Template, 2, 0, "ng-template", null, 4, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const emptyTrend_r14 = i0.ɵɵreference(40);
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r0.sampleData());
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("ngForOf", ctx_r0.donationCards());
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("ngIf", ctx_r0.loading());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.monthlyTrend().length)("ngIfElse", emptyTrend_r14);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngIf", !ctx_r0.sampleData());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.performanceLoading());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.performanceError());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.campaignPerformance().length);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r0.performanceLoading() && !ctx_r0.performanceError() && !ctx_r0.campaignPerformance().length);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("disabled", !ctx_r0.campaignPerformance().length);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.performanceLoading());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.performanceError());
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.campaignPerformance())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowExcelExport", true);
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_div_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 103)(1, "label", 108);
    i0.ɵɵtext(2, "Campaign");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-multiselect", 109);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.campaigns())("fields", ctx_r0.campaignFields)("showSelectAll", true)("showDropDownIcon", true)("allowFiltering", true);
    i0.ɵɵcontrol();
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_section_16_p_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 91);
    i0.ɵɵtext(1, "Sample data");
    i0.ɵɵelementEnd();
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_section_16_ejs_accumulationchart_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-accumulationchart", 112)(1, "e-accumulation-series-collection");
    i0.ɵɵelement(2, "e-accumulation-series", 113);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵproperty("tooltip", ctx_r0.mailChartTooltip)("legendSettings", i0.ɵɵpureFunction0(4, _c4));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r0.mailSummary())("dataLabel", ctx_r0.mailChartLabels);
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_section_16_ng_template_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 91);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.loading() ? "Loading data..." : ctx_r0.statusMessage() ? "Report unavailable." : "No Data Found", " ");
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_section_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 110)(1, "h2");
    i0.ɵɵtext(2, "Mail Summary");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, ReportingPage_ng_container_37_ng_template_13_ng_container_0_section_16_p_3_Template, 2, 0, "p", 61)(4, ReportingPage_ng_container_37_ng_template_13_ng_container_0_section_16_ejs_accumulationchart_4_Template, 3, 5, "ejs-accumulationchart", 111)(5, ReportingPage_ng_container_37_ng_template_13_ng_container_0_section_16_ng_template_5_Template, 2, 1, "ng-template", null, 8, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const emptyMail_r16 = i0.ɵɵreference(6);
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r0.sampleData());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.mailSummary().length)("ngIfElse", emptyMail_r16);
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_p_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 91);
    i0.ɵɵtext(1, "Loading engagement reports...");
    i0.ɵɵelementEnd();
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_p_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 91);
    i0.ɵɵtext(1, "Sample data");
    i0.ɵɵelementEnd();
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_section_3_div_4_p_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 96);
    i0.ɵɵtext(1, " Unable to load. ");
    i0.ɵɵelementEnd();
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_section_3_div_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 117)(1, "div", 118)(2, "div", 119);
    i0.ɵɵelement(3, "i", 90);
    i0.ɵɵelementStart(4, "p", 120);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "h3", 121);
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(8, ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_section_3_div_4_p_8_Template, 2, 0, "p", 64);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const card_r17 = ctx.$implicit;
    const group_r18 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(6);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngClass", group_r18.tone);
    i0.ɵɵadvance(2);
    i0.ɵɵclassMap(group_r18.icon);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.engagementValue(card_r17.report, card_r17.field, card_r17.currency), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", card_r17.label, " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.engagementResults()[card_r17.report]?.failed);
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_section_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 110)(1, "h2");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 78);
    i0.ɵɵtemplate(4, ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_section_3_div_4_Template, 9, 6, "div", 116);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const group_r18 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(group_r18.title);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", group_r18.cards);
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_ejs_dropdownlist_7_Template(rf, ctx) { if (rf & 1) {
    const _r19 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dropdownlist", 122);
    i0.ɵɵlistener("change", function ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_ejs_dropdownlist_7_Template_ejs_dropdownlist_change_0_listener($event) { i0.ɵɵrestoreView(_r19); const ctx_r0 = i0.ɵɵnextContext(6); return i0.ɵɵresetView(ctx_r0.selectTrendMonths($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(6);
    i0.ɵɵproperty("dataSource", ctx_r0.trendOptions)("fields", ctx_r0.trendFields)("value", ctx_r0.trendMonths());
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_section_8_ejs_chart_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-chart", 124)(1, "e-series-collection");
    i0.ɵɵelement(2, "e-series", 125);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const chart_r20 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(6);
    i0.ɵɵproperty("primaryXAxis", ctx_r0.revenueDateAxis)("primaryYAxis", ctx_r0.revenueAmountAxis)("tooltip", ctx_r0.percentageTooltip)("title", chart_r20.title);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r0.engagementTrend(chart_r20.report))("yName", chart_r20.field)("name", chart_r20.title);
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_section_8_ng_template_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 91);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const chart_r20 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(6);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.loading() ? "Loading data..." : ctx_r0.engagementResults()[chart_r20.report]?.failed ? "Report unavailable." : "No Data Found", " ");
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_section_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 110)(1, "h2");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_section_8_ejs_chart_3_Template, 3, 7, "ejs-chart", 123)(4, ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_section_8_ng_template_4_Template, 2, 1, "ng-template", null, 10, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const chart_r20 = ctx.$implicit;
    const emptyEngagementTrend_r21 = i0.ɵɵreference(5);
    const ctx_r0 = i0.ɵɵnextContext(6);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(chart_r20.title);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.engagementTrend(chart_r20.report).length)("ngIfElse", emptyEngagementTrend_r21);
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_ejs_accumulationchart_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-accumulationchart", 112)(1, "e-accumulation-series-collection");
    i0.ɵɵelement(2, "e-accumulation-series", 126);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(6);
    i0.ɵɵproperty("tooltip", ctx_r0.revenueTooltip)("legendSettings", i0.ɵɵpureFunction0(4, _c4));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r0.engagementActionFunds())("dataLabel", i0.ɵɵpureFunction0(5, _c5));
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_ng_template_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 91);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(6);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.loading() ? "Loading data..." : ctx_r0.engagementResults()["actionFunds"]?.failed ? "Report unavailable." : "No Data Found", " ");
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtemplate(1, ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_p_1_Template, 2, 0, "p", 61)(2, ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_p_2_Template, 2, 0, "p", 61)(3, ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_section_3_Template, 5, 2, "section", 114);
    i0.ɵɵelementStart(4, "section", 110)(5, "h2");
    i0.ɵɵtext(6, "Trend Analysis");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(7, ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_ejs_dropdownlist_7_Template, 1, 3, "ejs-dropdownlist", 115);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(8, ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_section_8_Template, 6, 3, "section", 114);
    i0.ɵɵelementStart(9, "section", 110)(10, "h2");
    i0.ɵɵtext(11, "Total Email Fund Raised By Action Name");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(12, ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_ejs_accumulationchart_12_Template, 3, 6, "ejs-accumulationchart", 111)(13, ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_ng_template_13_Template, 2, 1, "ng-template", null, 9, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const emptyActionFunds_r22 = i0.ɵɵreference(14);
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.loading());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.sampleData());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.engagementGroups);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngIf", !ctx_r0.sampleData());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.engagementCharts);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngIf", ctx_r0.engagementActionFunds().length)("ngIfElse", emptyActionFunds_r22);
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_ng_container_0_Template, 15, 7, "ng-container", 44);
} if (rf & 2) {
    i0.ɵɵnextContext();
    const revenueImpact_r23 = i0.ɵɵreference(20);
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("ngIf", ctx_r0.crmReport() === "inner")("ngIfElse", revenueImpact_r23);
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_19_p_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 91);
    i0.ɵɵtext(1, "Sample data");
    i0.ɵɵelementEnd();
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_19_ejs_chart_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-chart", 128)(1, "e-series-collection");
    i0.ɵɵelement(2, "e-series", 129)(3, "e-series", 130);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵproperty("primaryXAxis", ctx_r0.revenueDateAxis)("primaryYAxis", ctx_r0.revenueAmountAxis)("tooltip", ctx_r0.revenueTooltip);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r0.normalDonationTrend())("border", i0.ɵɵpureFunction0(9, _c6))("marker", i0.ɵɵpureFunction0(10, _c7));
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.emailDonationTrend())("border", i0.ɵɵpureFunction0(11, _c8))("marker", i0.ɵɵpureFunction0(12, _c7));
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_19_ng_template_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 91);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.loading() ? "Loading data..." : ctx_r0.statusMessage() ? "Report unavailable." : "No Data Found", " ");
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 110)(1, "h2");
    i0.ɵɵtext(2, "Revenue Impact");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_19_p_3_Template, 2, 0, "p", 61)(4, ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_19_ejs_chart_4_Template, 4, 13, "ejs-chart", 127)(5, ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_19_ng_template_5_Template, 2, 1, "ng-template", null, 11, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const emptyRevenue_r24 = i0.ɵɵreference(6);
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r0.sampleData());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.rows().length)("ngIfElse", emptyRevenue_r24);
} }
function ReportingPage_ng_container_37_ng_template_13_ng_container_0_Template(rf, ctx) { if (rf & 1) {
    const _r15 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "form", 100);
    i0.ɵɵlistener("ngSubmit", function ReportingPage_ng_container_37_ng_template_13_ng_container_0_Template_form_ngSubmit_1_listener() { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.applyFilters()); });
    i0.ɵɵelementStart(2, "div", 78)(3, "div", 101)(4, "h2");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "h4", 80);
    i0.ɵɵtext(7, "Filter");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(8, ReportingPage_ng_container_37_ng_template_13_ng_container_0_div_8_Template, 4, 5, "div", 102);
    i0.ɵɵelementStart(9, "div", 103)(10, "label", 104);
    i0.ɵɵtext(11, "Date Range");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(12, "ejs-daterangepicker", 105);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "div", 103)(14, "button", 106);
    i0.ɵɵtext(15, " Apply ");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵtemplate(16, ReportingPage_ng_container_37_ng_template_13_ng_container_0_section_16_Template, 7, 3, "section", 107)(17, ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_17_Template, 1, 2, "ng-template", null, 6, i0.ɵɵtemplateRefExtractor)(19, ReportingPage_ng_container_37_ng_template_13_ng_container_0_ng_template_19_Template, 7, 3, "ng-template", null, 7, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const crmDetails_r25 = i0.ɵɵreference(18);
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r0.filterForm);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.crmReport() === "summary" ? "Email Overview" : ctx_r0.crmReport() === "inner" ? "Engagement Activity" : "Revenue Impact", " ");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r0.crmReport() !== "summary" && !ctx_r0.sampleData());
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("strictMode", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.loading());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.crmReport() === "summary")("ngIfElse", crmDetails_r25);
} }
function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_div_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 138)(1, "label", 139);
    i0.ɵɵtext(2, "Campaign");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-multiselect", 140);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.campaigns())("fields", ctx_r0.campaignFields)("showDropDownIcon", true)("showSelectAll", true)("allowFiltering", true);
    i0.ɵɵcontrol();
} }
function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_div_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 138)(1, "label", 141);
    i0.ɵɵtext(2, "Channel");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-multiselect", 142);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.reportChannels)("fields", ctx_r0.trendFields)("showSelectAll", true)("showDropDownIcon", true);
    i0.ɵɵcontrol();
} }
function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_p_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 91);
    i0.ɵɵtext(1, "Sample data");
    i0.ɵɵelementEnd();
} }
function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_app_search_4_Template(rf, ctx) { if (rf & 1) {
    const _r27 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-search", 150);
    i0.ɵɵlistener("selectPayType", function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_app_search_4_Template_app_search_selectPayType_0_listener($event) { i0.ɵɵrestoreView(_r27); const ctx_r0 = i0.ɵɵnextContext(6); return i0.ɵɵresetView(ctx_r0.selectPayType($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵnextContext();
    const operationalGrid_r28 = i0.ɵɵreference(12);
    i0.ɵɵproperty("grid", operationalGrid_r28)("isFromReport", true)("isForPayType", true)("hideExportButon", true);
} }
function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_app_search_5_Template(rf, ctx) { if (rf & 1) {
    const _r29 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-search", 151);
    i0.ɵɵlistener("selectChannel", function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_app_search_5_Template_app_search_selectChannel_0_listener($event) { i0.ɵɵrestoreView(_r29); const ctx_r0 = i0.ɵɵnextContext(6); return i0.ɵɵresetView(ctx_r0.selectChannel($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵnextContext();
    const operationalGrid_r28 = i0.ɵɵreference(12);
    i0.ɵɵproperty("grid", operationalGrid_r28)("isFromReport", true)("isForChannelFilter", true);
} }
function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_p_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 91);
    i0.ɵɵtext(1, "Loading report data...");
    i0.ɵɵelementEnd();
} }
function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_button_7_Template(rf, ctx) { if (rf & 1) {
    const _r30 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 152);
    i0.ɵɵlistener("click", function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_button_7_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r30); const ctx_r0 = i0.ɵɵnextContext(6); return i0.ɵɵresetView(ctx_r0.selectedParticipationGroup.set(null)); });
    i0.ɵɵtext(1, " Back to all groups ");
    i0.ɵɵelementEnd();
} }
function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_ejs_accumulationchart_8_Template(rf, ctx) { if (rf & 1) {
    const _r31 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-accumulationchart", 153);
    i0.ɵɵlistener("pointClick", function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_ejs_accumulationchart_8_Template_ejs_accumulationchart_pointClick_0_listener($event) { i0.ɵɵrestoreView(_r31); const ctx_r0 = i0.ɵɵnextContext(6); return i0.ɵɵresetView(ctx_r0.selectParticipationPoint($event)); });
    i0.ɵɵelementStart(1, "e-accumulation-series-collection");
    i0.ɵɵelement(2, "e-accumulation-series", 154);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(6);
    i0.ɵɵproperty("tooltip", ctx_r0.revenueTooltip)("title", ctx_r0.selectedParticipationGroup() === null ? "Donation Amount" : "Top 5 Donors")("legendSettings", i0.ɵɵpureFunction0(5, _c4));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r0.participationChart())("dataLabel", i0.ɵɵpureFunction0(6, _c9));
} }
function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_div_9_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r32 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 152);
    i0.ɵɵlistener("click", function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_div_9_button_1_Template_button_click_0_listener() { const group_r33 = i0.ɵɵrestoreView(_r32).$implicit; const ctx_r0 = i0.ɵɵnextContext(7); return i0.ɵɵresetView(ctx_r0.selectedParticipationGroup.set(group_r33.key)); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const group_r33 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" View donors: ", group_r33.label, " ");
} }
function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_div_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 155);
    i0.ɵɵtemplate(1, ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_div_9_button_1_Template, 2, 1, "button", 156);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(6);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.participationGroups());
} }
function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 57)(1, "h2");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_p_3_Template, 2, 0, "p", 61)(4, ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_app_search_4_Template, 1, 4, "app-search", 143)(5, ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_app_search_5_Template, 1, 3, "app-search", 144)(6, ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_p_6_Template, 2, 0, "p", 61)(7, ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_button_7_Template, 2, 0, "button", 145)(8, ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_ejs_accumulationchart_8_Template, 3, 7, "ejs-accumulationchart", 146)(9, ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_div_9_Template, 2, 1, "div", 147);
    i0.ɵɵelementStart(10, "div", 148);
    i0.ɵɵelement(11, "ejs-grid", 149, 13);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.operationalReport() === "donoractivity" ? "Donor Campaign Participation" : "Intake Revenue By Channel", " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.sampleData());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.operationalReport() === "donoractivity");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.operationalReport() === "channelactivity");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.loading());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.selectedParticipationGroup() !== null);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.participationChart().length);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.selectedParticipationGroup() === null);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r0.participationRows())("columns", ctx_r0.operationalGridColumns())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false)("allowExcelExport", true);
} }
function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_Template(rf, ctx) { if (rf & 1) {
    const _r26 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "form", 100);
    i0.ɵɵlistener("ngSubmit", function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_Template_form_ngSubmit_1_listener() { i0.ɵɵrestoreView(_r26); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.applyFilters()); });
    i0.ɵɵelementStart(2, "div", 78)(3, "div", 101)(4, "h4", 80);
    i0.ɵɵtext(5, "Filter");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(6, ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_div_6_Template, 4, 5, "div", 131)(7, ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_div_7_Template, 4, 4, "div", 131);
    i0.ɵɵelementStart(8, "div", 132)(9, "label", 133);
    i0.ɵɵtext(10, "Date Range");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(11, "ejs-daterangepicker", 134);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "div", 135)(13, "button", 106);
    i0.ɵɵtext(14, " Apply ");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵtemplate(15, ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_section_15_Template, 13, 16, "section", 136);
    i0.ɵɵelement(16, "app-operational-reports", 137);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r0.filterForm);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("ngIf", ctx_r0.operationalReport() === "donoractivity" || ctx_r0.operationalReport() === "segmentation");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.operationalReport() === "promocodes");
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("strictMode", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.loading());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.operationalReport() === "donoractivity" || ctx_r0.operationalReport() === "channelactivity");
    i0.ɵɵadvance();
    i0.ɵɵproperty("report", ctx_r0.operationalReport())("criteria", ctx_r0.operationalCriteria())("sampleData", ctx_r0.sampleData());
} }
function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_template_1_button_6_Template(rf, ctx) { if (rf & 1) {
    const _r34 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 159);
    i0.ɵɵlistener("click", function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_template_1_button_6_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r34); const ctx_r0 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r0.setSampleData(true)); });
    i0.ɵɵtext(1, " View Sample Report ");
    i0.ɵɵelementEnd();
} }
function ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 157);
    i0.ɵɵelement(1, "img", 51);
    i0.ɵɵelementStart(2, "h2");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(6, ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_template_1_button_6_Template, 2, 0, "button", 158);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", ctx_r0.dashboardMode() === 1 ? "/assets/images/new-ui-image/dashboard.png" : "/assets/images/new-ui-image/organization-img.png", i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.dashboardMode() === 1 ? "Operational Insights" : "CRM Overview", " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.sampleData() ? "Sample dashboard data is enabled for preview." : "This dashboard is available with a paid subscription.", " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r0.sampleData());
} }
function ReportingPage_ng_container_37_ng_template_13_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_container_0_Template, 17, 9, "ng-container", 44)(1, ReportingPage_ng_container_37_ng_template_13_ng_template_1_ng_template_1_Template, 7, 4, "ng-template", null, 12, i0.ɵɵtemplateRefExtractor);
} if (rf & 2) {
    const lockedDashboard_r35 = i0.ɵɵreference(2);
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("ngIf", ctx_r0.dashboardMode() === 1 && ctx_r0.canViewOperational())("ngIfElse", lockedDashboard_r35);
} }
function ReportingPage_ng_container_37_ng_template_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, ReportingPage_ng_container_37_ng_template_13_ng_container_0_Template, 21, 7, "ng-container", 44)(1, ReportingPage_ng_container_37_ng_template_13_ng_template_1_Template, 3, 2, "ng-template", null, 5, i0.ɵɵtemplateRefExtractor);
} if (rf & 2) {
    const operationalDashboard_r36 = i0.ɵɵreference(2);
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngIf", ctx_r0.dashboardMode() === 2 && ctx_r0.canViewCrm())("ngIfElse", operationalDashboard_r36);
} }
function ReportingPage_ng_container_37_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "ejs-tab", 52);
    i0.ɵɵlistener("selected", function ReportingPage_ng_container_37_Template_ejs_tab_selected_1_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectDashboardMode($event)); });
    i0.ɵɵelementStart(2, "e-tabitems")(3, "e-tabitem");
    i0.ɵɵtemplate(4, ReportingPage_ng_container_37_ng_template_4_Template, 2, 0, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "e-tabitem");
    i0.ɵɵtemplate(7, ReportingPage_ng_container_37_ng_template_7_Template, 2, 0, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "e-tabitem");
    i0.ɵɵtemplate(10, ReportingPage_ng_container_37_ng_template_10_Template, 2, 0, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(12, ReportingPage_ng_container_37_ng_container_12_Template, 41, 18, "ng-container", 44)(13, ReportingPage_ng_container_37_ng_template_13_Template, 3, 2, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const premiumDashboard_r37 = i0.ɵɵreference(14);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("selectedItem", ctx_r0.dashboardMode());
    i0.ɵɵadvance(11);
    i0.ɵɵproperty("ngIf", ctx_r0.dashboardMode() === 0)("ngIfElse", premiumDashboard_r37);
} }
function ReportingPage_ng_template_38_form_6_div_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 174)(1, "label", 82)(2, "b");
    i0.ɵɵtext(3, "Campaign");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(4, "ejs-dropdownlist", 175);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r0.campaigns())("fields", ctx_r0.campaignFields);
    i0.ɵɵcontrol();
} }
function ReportingPage_ng_template_38_form_6_div_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 174)(1, "label", 82)(2, "b");
    i0.ɵɵtext(3, "Campaign");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(4, "ejs-multiselect", 176);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r0.campaigns())("fields", ctx_r0.campaignFields)("showDropDownIcon", true)("showSelectAll", true)("allowFiltering", true);
    i0.ɵɵcontrol();
} }
function ReportingPage_ng_template_38_form_6_Template(rf, ctx) { if (rf & 1) {
    const _r39 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 100);
    i0.ɵɵlistener("ngSubmit", function ReportingPage_ng_template_38_form_6_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r39); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.applyFilters()); });
    i0.ɵɵelementStart(1, "div", 78)(2, "div", 101)(3, "h4", 80);
    i0.ɵɵtext(4, "Filter");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(5, ReportingPage_ng_template_38_form_6_div_5_Template, 5, 2, "div", 170)(6, ReportingPage_ng_template_38_form_6_div_6_Template, 5, 5, "div", 170);
    i0.ɵɵelementStart(7, "div", 171)(8, "label", 82)(9, "b");
    i0.ɵɵtext(10, "Date Range");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(11, "ejs-daterangepicker", 172);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "div", 173)(13, "button", 87);
    i0.ɵɵtext(14, " Apply ");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("formGroup", ctx_r0.filterForm);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "campaignsummary");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "donorsummary");
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("firstDayOfWeek", 1);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.loading());
} }
function ReportingPage_ng_template_38_section_7_article_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 88)(1, "span", 89);
    i0.ɵɵelement(2, "i", 90);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "h3");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "p")(9, "b");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const card_r40 = ctx.$implicit;
    i0.ɵɵproperty("ngClass", card_r40.tone);
    i0.ɵɵadvance(2);
    i0.ɵɵclassMap(card_r40.icon);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(5, 6, card_r40.value, "USD"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(card_r40.label);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", card_r40.count, " gifts");
} }
function ReportingPage_ng_template_38_section_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 57)(1, "h2");
    i0.ɵɵtext(2, "Donation Summary");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 58);
    i0.ɵɵtemplate(4, ReportingPage_ng_template_38_section_7_article_4_Template, 11, 9, "article", 59);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngForOf", ctx_r0.donationCards());
} }
function ReportingPage_ng_template_38_h3_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h3", 177);
    i0.ɵɵtext(1, " Transactions from New Donors ");
    i0.ɵɵelementEnd();
} }
function ReportingPage_ng_template_38_app_search_11_Template(rf, ctx) { if (rf & 1) {
    const _r41 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-search", 150);
    i0.ɵɵlistener("selectPayType", function ReportingPage_ng_template_38_app_search_11_Template_app_search_selectPayType_0_listener($event) { i0.ɵɵrestoreView(_r41); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectPayType($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("grid", ctx_r0.grid)("isFromReport", true)("isForPayType", true)("hideExportButon", true);
} }
function ReportingPage_ng_template_38_ng_template_12_Template(rf, ctx) { if (rf & 1) {
    const _r42 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label", 178)(1, "span", 179);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ejs-textbox", 180);
    i0.ɵɵlistener("input", function ReportingPage_ng_template_38_ng_template_12_Template_ejs_textbox_input_3_listener($event) { i0.ɵɵrestoreView(_r42); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.search($event.event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "span", 90);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Search ", ctx_r0.activeLabel());
    i0.ɵɵadvance();
    i0.ɵɵproperty("placeholder", "Search " + ctx_r0.activeLabel() + "\u2026")("showClearButton", true);
} }
function ReportingPage_ng_template_38_div_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 181);
    i0.ɵɵtext(1, "Loading report data...");
    i0.ɵɵelementEnd();
} }
function ReportingPage_ng_template_38_div_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 148);
    i0.ɵɵelement(1, "ejs-grid", 182, 15);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.filteredRows())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false)("allowExcelExport", true)("columns", ctx_r0.reportGridColumns())("sortSettings", ctx_r0.reportDefaultSort())("aggregates", ctx_r0.reportGridAggregates());
} }
function ReportingPage_ng_template_38_section_16_ejs_chart_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-chart", 184)(1, "e-series-collection");
    i0.ɵɵelement(2, "e-series", 185);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("primaryXAxis", ctx_r0.newDonorAxis)("primaryYAxis", ctx_r0.revenueAmountAxis)("tooltip", ctx_r0.mailChartTooltip);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r0.newDonorTrend())("width", 2)("marker", i0.ɵɵpureFunction0(6, _c7));
} }
function ReportingPage_ng_template_38_section_16_ng_template_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 91);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.newDonorTrendLoading() ? "Loading data..." : ctx_r0.newDonorTrendError() ? "Unable to load new donor trend." : "No Data Found", " ");
} }
function ReportingPage_ng_template_38_section_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 57)(1, "h2");
    i0.ɵɵtext(2, "New Donors Monthly Trend");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, ReportingPage_ng_template_38_section_16_ejs_chart_3_Template, 3, 7, "ejs-chart", 183)(4, ReportingPage_ng_template_38_section_16_ng_template_4_Template, 2, 1, "ng-template", null, 16, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const noNewDonorTrend_r43 = i0.ɵɵreference(5);
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r0.newDonorTrend().length)("ngIfElse", noNewDonorTrend_r43);
} }
function ReportingPage_ng_template_38_Template(rf, ctx) { if (rf & 1) {
    const _r38 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 160)(1, "h2");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 161);
    i0.ɵɵlistener("click", function ReportingPage_ng_template_38_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r38); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.exportExcel()); });
    i0.ɵɵtext(4, " Export Excel ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "div", 162);
    i0.ɵɵtemplate(6, ReportingPage_ng_template_38_form_6_Template, 15, 5, "form", 163)(7, ReportingPage_ng_template_38_section_7_Template, 5, 1, "section", 136);
    i0.ɵɵelementStart(8, "div", 164);
    i0.ɵɵtemplate(9, ReportingPage_ng_template_38_h3_9_Template, 2, 0, "h3", 165);
    i0.ɵɵelementStart(10, "div", 166);
    i0.ɵɵtemplate(11, ReportingPage_ng_template_38_app_search_11_Template, 1, 4, "app-search", 167)(12, ReportingPage_ng_template_38_ng_template_12_Template, 5, 3, "ng-template", null, 14, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(14, ReportingPage_ng_template_38_div_14_Template, 2, 0, "div", 168)(15, ReportingPage_ng_template_38_div_15_Template, 3, 10, "div", 169);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(16, ReportingPage_ng_template_38_section_16_Template, 6, 2, "section", 136);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const standardSearch_r44 = i0.ɵɵreference(13);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.activeLabel());
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", !ctx_r0.rows().length);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() !== "newdonorlist");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "campaignsummary");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "newdonorlist");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "donorsummary")("ngIfElse", standardSearch_r44);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r0.loading());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r0.loading());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "newdonorlist");
} }
function ReportingPage_Conditional_40_Template(rf, ctx) { if (rf & 1) {
    const _r45 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-guide-dialog", 186);
    i0.ɵɵlistener("closed", function ReportingPage_Conditional_40_Template_app_guide_dialog_closed_0_listener() { i0.ɵɵrestoreView(_r45); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.closeGuide()); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("topics", ctx_r0.guideTopics);
} }
export class ReportingPage {
    grid;
    dashboardGrid;
    fb = inject(FormBuilder);
    route = inject(ActivatedRoute);
    router = inject(Router);
    navigationState = this.router.getCurrentNavigation?.()?.extras.state;
    reportingService = inject(ReportingService);
    sessions = inject(AuthSessionService);
    reportRequest;
    campaignRequest;
    newDonorRequest;
    performanceRequest;
    performanceRows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "performanceRows" }] : /* istanbul ignore next */ []));
    performanceLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "performanceLoading" }] : /* istanbul ignore next */ []));
    performanceError = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "performanceError" }] : /* istanbul ignore next */ []));
    guideVisible = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "guideVisible" }] : /* istanbul ignore next */ []));
    guideTopics = [
        {
            title: 'Dashboard View Options',
            steps: [
                'Analyze donation trends and campaign performance. Switch between Live Data and Sample Data to preview dashboards without changing actual records.',
                'Select campaigns and a date range, then choose Apply. Donation Summary shows one-time, recurring and pledge contributions. Monthly totals, average donations and campaign performance show how donations compare with campaign goals.',
                'Review donor activity, channel activity, segmentation, platform fees and promo codes. Use the campaign, date, payment-type or channel filters provided for each report. Select a participation group to see its donors, and use Back to return.',
                'Email Overview shows sent, delivered, bounced, read and unread mail. Engagement Activity shows open, click-through and conversion rates. Revenue Impact compares email-generated donations with other donations.',
                "Campaign Summary and Donor Summary preserve your selected campaigns and date range. Search, sort and export the results to Excel. New Donor List shows this month's first-time donors and a separate twelve-month trend.",
            ],
            embed: 'https://www.youtube.com/embed/mvWkac_iYDA?si=fyEzCP6Iq6z-jlBt',
        },
    ];
    guideVideoVisible = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "guideVideoVisible" }] : /* istanbul ignore next */ []));
    closeGuide() {
        this.guideVideoVisible.set(false);
        this.guideVisible.set(false);
    }
    appliedFinancialRange = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "appliedFinancialRange" }] : /* istanbul ignore next */ []));
    activeTab = signal('overview', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
    dashboardMode = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "dashboardMode" }] : /* istanbul ignore next */ []));
    operationalReport = signal('donoractivity', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "operationalReport" }] : /* istanbul ignore next */ []));
    operationalCriteria = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "operationalCriteria" }] : /* istanbul ignore next */ []));
    reportChannels = ['store', 'event', 'raffle', 'class', 'auction'].map((value) => ({
        text: capitalize(value),
        value,
    }));
    selectedChannel = signal('all', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedChannel" }] : /* istanbul ignore next */ []));
    selectedParticipationGroup = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedParticipationGroup" }] : /* istanbul ignore next */ []));
    operationalMenu = [
        {
            id: 'donoractivity',
            label: 'Donor Activity',
            icon: '/assets/images/new-ui-image/icons-crm-op/donor-activity.png',
        },
        {
            id: 'channelactivity',
            label: 'Channel Activity',
            icon: '/assets/images/new-ui-image/icons-crm-op/channel-activity.png',
        },
        {
            id: 'segmentation',
            label: 'Segmentation',
            icon: '/assets/images/new-ui-image/icons-crm-op/segmentation.png',
        },
        {
            id: 'platformfees',
            label: 'Platform Fees',
            icon: '/assets/images/new-ui-image/icons-crm-op/payment.png',
        },
        {
            id: 'promocodes',
            label: 'Promo Codes',
            icon: '/assets/images/new-ui-image/coupon.png',
        },
    ];
    canViewOperational = computed(() => {
        const subscription = stringValue(this.sessions.session()?.subscriptionInfo?.['subscription']).toLowerCase();
        return (this.sampleData() ||
            ['basic', 'essential', 'grow', 'premium', 'impact'].includes(subscription));
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "canViewOperational" }] : /* istanbul ignore next */ []));
    sampleData = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "sampleData" }] : /* istanbul ignore next */ []));
    crmReport = signal('summary', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "crmReport" }] : /* istanbul ignore next */ []));
    crmMenu = [
        {
            id: 'summary',
            label: 'Email Overview',
            icon: '/assets/images/new-ui-image/icons-crm-op/email-review.png',
        },
        {
            id: 'inner',
            label: 'Engagement Activity',
            icon: '/assets/images/new-ui-image/icons-crm-op/engagement.png',
        },
        {
            id: 'comparison',
            label: 'Revenue Impact',
            icon: '/assets/images/new-ui-image/icons-crm-op/revenue-impact.png',
        },
    ];
    normalDonationTrend = computed(() => this.rows().filter((row) => row['sourcetable'] === 'TRAN'), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "normalDonationTrend" }] : /* istanbul ignore next */ []));
    emailDonationTrend = computed(() => this.rows().filter((row) => row['sourcetable'] === 'CRM'), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "emailDonationTrend" }] : /* istanbul ignore next */ []));
    revenueDateAxis = {
        valueType: 'DateTime',
        intervalType: 'Months',
        interval: 1,
        rangePadding: 'Additional',
        labelFormat: 'MMM yy',
    };
    revenueAmountAxis = {
        majorTickLines: { width: 0 },
        lineStyle: { width: 0 },
    };
    revenueTooltip = { enable: true, format: '${point.x}: $${point.y}' };
    engagementResults = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "engagementResults" }] : /* istanbul ignore next */ []));
    trendMonths = signal(6, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "trendMonths" }] : /* istanbul ignore next */ []));
    trendOptions = [3, 6, 9, 12].map((months) => ({
        text: `Last ${months} Months`,
        value: months,
    }));
    trendFields = { text: 'text', value: 'value' };
    percentageTooltip = {
        enable: true,
        format: '${point.x}: ${point.y}%',
    };
    engagementGroups = [
        {
            title: 'Open Rate',
            tone: 'greenOne',
            icon: 'bi bi-envelope-fill',
            cards: [
                { report: 'open', field: 'readmails', label: 'Count', currency: false },
                {
                    report: 'open',
                    field: 'readmailsrate',
                    label: 'Rate (%)',
                    currency: false,
                },
            ],
        },
        {
            title: 'Click Through Rate',
            tone: 'pinkOne',
            icon: 'bi bi-hand-index-thumb-fill',
            cards: [
                {
                    report: 'click',
                    field: 'totalclickedmails',
                    label: 'Count',
                    currency: false,
                },
                {
                    report: 'click',
                    field: 'pct_ctr',
                    label: 'Rate (%)',
                    currency: false,
                },
            ],
        },
        {
            title: 'Conversion Rate',
            tone: 'blueOne',
            icon: 'bi bi-currency-dollar',
            cards: [
                {
                    report: 'fund',
                    field: 'totalfundraised',
                    label: 'Amount',
                    currency: true,
                },
                {
                    report: 'average',
                    field: 'avgdonation',
                    label: 'Avg Amount',
                    currency: true,
                },
                {
                    report: 'conversion',
                    field: 'totalconvertedmails',
                    label: 'Count',
                    currency: false,
                },
                {
                    report: 'conversion',
                    field: 'conversionrate',
                    label: 'Rate (%)',
                    currency: false,
                },
            ],
        },
    ];
    engagementCharts = [
        { report: 'openTrend', title: 'Open Rate (%)', field: 'readmailsrate' },
        { report: 'clickTrend', title: 'Click Through Rate (%)', field: 'pct_ctr' },
        {
            report: 'conversionTrend',
            title: 'Conversion Rate (%)',
            field: 'conversionrate',
        },
    ];
    canViewCrm = computed(() => {
        const subscription = stringValue(this.sessions.session()?.subscriptionInfo?.['subscription']).toLowerCase();
        return this.sampleData() || ['essential', 'grow', 'premium', 'impact'].includes(subscription);
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "canViewCrm" }] : /* istanbul ignore next */ []));
    mailSummary = computed(() => {
        if (this.dashboardMode() !== 2 || this.crmReport() !== 'summary' || !this.rows().length)
            return [];
        const summary = this.rows()[0];
        return [
            { field: 'sentmails', label: 'Total Sent Mails' },
            { field: 'deliveredmails', label: 'Total Mails Delivered' },
            { field: 'bouncedmails', label: 'Total Bounced' },
            { field: 'readmails', label: 'Total Mails Read' },
            { field: 'unreadmails', label: 'Total Mails Unread' },
        ].map(({ field, label }) => ({
            mailType: label,
            mailCount: numberValue(summary[field]),
        }));
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "mailSummary" }] : /* istanbul ignore next */ []));
    mailChartLabels = {
        visible: true,
        position: 'Outside',
        name: 'mailType',
        font: { size: '14px', color: 'black' },
    };
    mailChartTooltip = {
        enable: true,
        format: '${point.x}: ${point.y}',
    };
    campaigns = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "campaigns" }] : /* istanbul ignore next */ []));
    rows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rows" }] : /* istanbul ignore next */ []));
    selectedPayType = signal('all', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedPayType" }] : /* istanbul ignore next */ []));
    filteredRows = computed(() => {
        if (this.activeTab() === 'overview' &&
            this.dashboardMode() === 1 &&
            this.operationalReport() === 'channelactivity') {
            const channel = this.selectedChannel();
            return channel === 'all'
                ? this.rows()
                : this.rows().filter((row) => stringValue(row['channel']).toLowerCase() === channel);
        }
        const paymentType = this.selectedPayType();
        const paymentFilterEnabled = this.activeTab() === 'donorsummary' ||
            (this.activeTab() === 'overview' && this.dashboardMode() === 1);
        if (!paymentFilterEnabled || paymentType === 'all')
            return this.rows();
        return this.rows().filter((row) => stringValue(row['payType']).toLowerCase() === paymentType);
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "filteredRows" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    participationGroups = computed(() => {
        const groups = new Map();
        for (const row of this.filteredRows()) {
            const channelReport = this.operationalReport() === 'channelactivity';
            const key = stringValue(row[channelReport ? 'actualCampaignType' : 'campaignId']);
            const label = stringValue(row[channelReport ? 'campaignType' : 'campaignName']) || 'Unassigned';
            const group = groups.get(key) ?? { key, label, amount: 0, rows: [] };
            group.amount += numberValue(row['amount']);
            group.rows.push(row);
            groups.set(key, group);
        }
        return [...groups.values()];
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "participationGroups" }] : /* istanbul ignore next */ []));
    participationDonors = computed(() => {
        const group = this.participationGroups().find((item) => item.key === this.selectedParticipationGroup());
        const donors = new Map();
        for (const row of group?.rows ?? []) {
            const email = stringValue(row['email']);
            const donorName = stringValue(row['donorName']);
            const identity = email || donorName || 'Anonymous';
            const donor = donors.get(identity) ?? {
                label: identity,
                donorName,
                email,
                amount: 0,
            };
            donor.amount += numberValue(row['amount']);
            donors.set(identity, donor);
        }
        // Web intended a descending top-five ranking but sorted a missing sumAmount field.
        return [...donors.values()].sort((left, right) => right.amount - left.amount);
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "participationDonors" }] : /* istanbul ignore next */ []));
    participationChart = computed(() => this.selectedParticipationGroup() === null
        ? this.participationGroups()
        : this.participationDonors().slice(0, 5), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "participationChart" }] : /* istanbul ignore next */ []));
    participationRows = computed(() => {
        if (this.selectedParticipationGroup() === null)
            return this.filteredRows();
        return this.operationalReport() === 'donoractivity'
            ? this.participationDonors()
            : (this.participationGroups().find((item) => item.key === this.selectedParticipationGroup())
                ?.rows ?? []);
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "participationRows" }] : /* istanbul ignore next */ []));
    selectParticipationPoint(event) {
        if (this.selectedParticipationGroup() !== null || event.pointIndex === undefined)
            return;
        const group = this.participationGroups()[event.pointIndex];
        if (group)
            this.selectedParticipationGroup.set(group.key);
    }
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
    campaignFields = { text: 'campaign', value: 'qrcode_id' };
    filterForm = this.fb.nonNullable.group({
        campaign: [''],
        campaigns: [[]],
        channels: [['store', 'event', 'raffle', 'class', 'auction']],
        payType: [''],
        dateRange: [[startOfYear(), new Date()]],
    });
    reportMenu = [
        {
            id: 'overview',
            label: 'Dashboard',
            icon: PLATFORM_ICONS.dashboard,
            route: ['/reports'],
        },
        {
            id: 'campaignsummary',
            label: 'Campaign Summary',
            icon: PLATFORM_ICONS.campaignSummary,
            route: ['/reports/campaignsummary'],
        },
        {
            id: 'donorsummary',
            label: 'Donor Summary',
            icon: PLATFORM_ICONS.donorSummary,
            route: ['/reports/donorsummary'],
        },
        {
            id: 'newdonorlist',
            label: 'New Donor List',
            icon: PLATFORM_ICONS.newDonorList,
            route: ['/reports/newdonorlist'],
        },
    ];
    visibleColumns = computed(() => this.columnsFor(this.activeTab()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "visibleColumns" }] : /* istanbul ignore next */ []));
    operationalGridColumns = computed(() => [
        {
            field: 'campaignType',
            headerText: 'Channel',
            width: 130,
            visible: this.operationalReport() === 'channelactivity',
        },
        {
            field: 'donorName',
            headerText: 'Donor Name',
            width: 200,
            clipMode: 'EllipsisWithTooltip',
        },
        {
            field: 'email',
            headerText: 'Email',
            width: 220,
            clipMode: 'EllipsisWithTooltip',
        },
        {
            field: 'payType',
            headerText: 'Pay Type',
            width: 130,
            visible: this.operationalReport() === 'donoractivity' &&
                this.selectedParticipationGroup() === null,
        },
        {
            field: 'amount',
            headerText: 'Give Amount',
            width: 150,
            textAlign: 'Right',
            format: 'C2',
        },
    ].map((column) => ({
        ...column,
        textAlign: column.field === 'amount' ? 'Right' : 'Left',
        headerTextAlign: column.field === 'amount' ? 'Right' : 'Left',
    })), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "operationalGridColumns" }] : /* istanbul ignore next */ []));
    // Bind dynamic columns as models so child directives cannot initialize grid
    // modules before Syncfusion has created its internal services.
    reportDefaultSort = computed(() => ({
        columns: this.activeTab() === 'overview'
            ? []
            : [{ field: 'transactionDateStr', direction: 'Descending' }],
    }), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "reportDefaultSort" }] : /* istanbul ignore next */ []));
    reportGridColumns = computed(() => this.visibleColumns().map((column) => ({
        field: column.field,
        headerText: column.header,
        textAlign: column.align,
        headerTextAlign: column.align,
        sortComparer: column.field === 'transactionDateStr'
            ? compareGridDates(() => this.grid, column.field)
            : undefined,
        width: column.width,
        format: column.format,
        visible: column.visible !== false,
        clipMode: 'EllipsisWithTooltip',
    })), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "reportGridColumns" }] : /* istanbul ignore next */ []));
    reportGridAggregates = computed(() => {
        if (!['donorsummary', 'campaignsummary'].includes(this.activeTab()))
            return [];
        return [
            {
                columns: [
                    {
                        type: 'Count',
                        field: this.activeTab() === 'donorsummary' ? 'payType' : 'campaignName',
                        footerTemplate: 'Total',
                    },
                    ...['amount', 'applicationfeeamt', 'totalAmount'].map((field) => ({
                        type: 'Sum',
                        field,
                        format: 'C2',
                        footerTemplate: '${Sum}',
                    })),
                ],
            },
        ];
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "reportGridAggregates" }] : /* istanbul ignore next */ []));
    donationCards = computed(() => donationCards(this.rows()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "donationCards" }] : /* istanbul ignore next */ []));
    monthlyTrend = computed(() => trendRows(this.rows(), this.appliedFinancialRange()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "monthlyTrend" }] : /* istanbul ignore next */ []));
    newDonorTrend = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "newDonorTrend" }] : /* istanbul ignore next */ []));
    newDonorTrendLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "newDonorTrendLoading" }] : /* istanbul ignore next */ []));
    newDonorTrendError = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "newDonorTrendError" }] : /* istanbul ignore next */ []));
    newDonorAxis = {
        valueType: 'Category',
        labelIntersectAction: 'Trim',
        majorGridLines: { width: 0 },
        majorTickLines: { width: 0 },
    };
    campaignPerformance = computed(() => {
        const transactionSummaries = campaignRows(this.rows());
        return this.performanceRows().map((campaign) => {
            const transactions = transactionSummaries.find((row) => row['campaignId'] === campaign['campaignId']);
            return { ...transactions, ...campaign };
        });
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "campaignPerformance" }] : /* istanbul ignore next */ []));
    averageDonation = computed(() => this.rows().length ? sum(this.rows(), 'amount') / this.rows().length : 0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "averageDonation" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        this.activeTab.set(this.tabFromRoute());
        const dateRange = this.navigationState?.['dateRange'];
        if (Array.isArray(dateRange) && dateRange.length === 2) {
            const dates = dateRange.map((date) => date instanceof Date ? new Date(date.getTime()) : new Date(date));
            if (dates.every((date) => Number.isFinite(date.getTime())) && dates[0] <= dates[1])
                this.filterForm.patchValue({ dateRange: dates });
        }
        if (this.activeTab() === 'newdonorlist')
            this.applyFilters();
        else
            this.loadCampaigns();
    }
    ngOnDestroy() {
        this.performanceRequest?.unsubscribe();
        this.newDonorRequest?.unsubscribe();
        this.reportRequest?.unsubscribe();
        this.campaignRequest?.unsubscribe();
    }
    goToTab(item) {
        void this.router.navigate(item.route, {
            state: {
                campaign: this.activeTab() === 'campaignsummary'
                    ? [this.filterForm.controls.campaign.value]
                    : this.filterForm.controls.campaigns.value,
                dateRange: this.filterForm.controls.dateRange.value,
            },
        });
    }
    selectDashboardMode(event) {
        this.dashboardMode.set(event.selectedIndex ?? 0);
        this.selectedPayType.set('all');
        this.selectedChannel.set('all');
        this.applyFilters();
    }
    selectOperationalReport(report) {
        this.selectedParticipationGroup.set(null);
        const previousReport = this.operationalReport();
        this.operationalReport.set(report);
        this.selectedPayType.set('all');
        this.selectedChannel.set('all');
        if (this.operationalCriteria() &&
            !this.loading() &&
            ['donoractivity', 'channelactivity'].includes(previousReport) &&
            ['donoractivity', 'channelactivity'].includes(report))
            return;
        this.applyFilters();
    }
    selectChannel(channel) {
        this.selectedParticipationGroup.set(null);
        this.selectedChannel.set(channel.toLowerCase());
    }
    selectCrmReport(report) {
        this.crmReport.set(report);
        this.applyFilters();
    }
    selectTrendMonths(event) {
        const months = Number(event.value);
        if (![3, 6, 9, 12].includes(months))
            return;
        this.trendMonths.set(months);
        this.applyFilters();
    }
    engagementValue(report, field, currency) {
        const result = this.engagementResults()[report];
        if (!result || result.failed || !result.rows.length)
            return '—';
        const value = numberValue(result.rows[0][field]);
        return currency
            ? new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0,
            }).format(Math.round(value))
            : new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(value);
    }
    engagementTrend(report) {
        return (this.engagementResults()[report]?.rows ?? [])
            .map((row) => ({
            ...row,
            deliveryDate: parseReportDate(row['deliverydate'] ?? row['deliverydatetime']),
            readmailsrate: numberValue(row['readmailsrate']),
            pct_ctr: numberValue(row['pct_ctr']),
            conversionrate: numberValue(row['conversionrate']),
        }))
            .filter((row) => Number.isFinite(row.deliveryDate.getTime()))
            .sort((left, right) => left.deliveryDate.getTime() - right.deliveryDate.getTime());
    }
    engagementActionFunds() {
        return (this.engagementResults()['actionFunds']?.rows ?? []).map((row) => ({
            actionname: row['actionname'],
            totalfundraised: numberValue(row['totalfundraised']),
        }));
    }
    loadEngagementReports(organizationId) {
        const range = this.reportDateRange();
        const criteria = {
            organizationId,
            startDate: range[0],
            endDate: range[1],
            campaignIds: this.sampleData() ? [] : this.filterForm.controls.campaigns.value,
        };
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const start = new Date(today);
        start.setMonth(start.getMonth() - (this.sampleData() ? 3 : this.trendMonths()));
        start.setDate(1);
        const trendCriteria = {
            ...criteria,
            startDate: start,
            endDate: today,
            campaignIds: [],
        };
        const queries = {
            open: emailOpenSummaryQuery(criteria),
            fund: emailFundRaisedQuery(criteria),
            average: averageEmailDonationQuery(criteria),
            click: emailClickSummaryQuery(criteria),
            conversion: emailConversionSummaryQuery(criteria),
            openTrend: emailOpenTrendQuery(trendCriteria),
            clickTrend: emailClickTrendQuery(trendCriteria),
            conversionTrend: emailConversionTrendQuery(trendCriteria),
            actionFunds: emailActionFundQuery(trendCriteria),
        };
        this.loading.set(true);
        this.reportRequest = forkJoin(Object.fromEntries(Object.entries(queries).map(([name, query]) => [
            name,
            this.reportingService.runSql(query, this.sampleData()).pipe(map((response) => ({
                rows: response.data_set ?? [],
                failed: false,
            })), catchError(() => of({ rows: [], failed: true }))),
        ])))
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe((results) => {
            this.engagementResults.set(results);
            if (Object.values(results).some((result) => result.failed))
                this.setStatus('Some engagement reports could not be loaded. Apply the filters to retry.', 'error');
        });
    }
    setSampleData(enabled) {
        if (this.sampleData() === enabled)
            return;
        this.sampleData.set(enabled);
        this.applyFilters();
    }
    activeLabel() {
        return this.reportMenu.find((item) => item.id === this.activeTab())?.label ?? 'Overview';
    }
    search(event) {
        const value = event.target instanceof HTMLInputElement ? event.target.value : '';
        this.grid?.search(value);
    }
    selectPayType(paymentType) {
        this.selectedParticipationGroup.set(null);
        this.selectedPayType.set(paymentType.toLowerCase());
    }
    async exportExcel() {
        const properties = {
            fileName: this.activeTab() === 'newdonorlist' ? 'Donor List.xlsx' : `${this.activeLabel()}.xlsx`,
            includeHiddenColumn: this.activeTab() === 'donorsummary',
        };
        if (!this.grid) {
            this.setStatus('The report grid is still loading. Try exporting again.', 'info');
            return;
        }
        try {
            await this.grid.excelExport(properties);
            if (this.statusMessage() === 'The report grid is still loading. Try exporting again.') {
                this.setStatus('', 'info');
            }
        }
        catch {
            this.setStatus('Unable to export this report. Please try again.', 'error');
        }
    }
    async exportDashboardGrid() {
        if (!this.dashboardGrid) {
            this.setStatus('Campaign performance is still loading. Try exporting again.', 'info');
            return;
        }
        try {
            await this.dashboardGrid.excelExport({
                fileName: 'Campaign Performance.xlsx',
            });
        }
        catch {
            this.setStatus('Unable to export campaign performance. Please try again.', 'error');
        }
    }
    applyFilters() {
        this.performanceRequest?.unsubscribe();
        this.performanceRows.set([]);
        this.performanceError.set(false);
        this.appliedFinancialRange.set([]);
        this.newDonorRequest?.unsubscribe();
        this.newDonorTrend.set([]);
        this.newDonorTrendError.set(false);
        this.selectedParticipationGroup.set(null);
        this.reportRequest?.unsubscribe();
        this.rows.set([]);
        this.operationalCriteria.set(null);
        this.engagementResults.set({});
        this.statusMessage.set('');
        if (this.activeTab() === 'overview' &&
            ((this.dashboardMode() === 2 && !this.canViewCrm()) ||
                (this.dashboardMode() === 1 && !this.canViewOperational())))
            return;
        const organizationId = this.sampleData()
            ? appEnvironment.sampleReporting?.organizationId
            : this.organizationId();
        if (!organizationId) {
            this.setStatus('No organization context is available.', 'error');
            return;
        }
        if (this.activeTab() !== 'newdonorlist') {
            const range = this.filterForm.controls.dateRange.value;
            if (!range ||
                range.length !== 2 ||
                range.some((date) => !(date instanceof Date) || !Number.isFinite(date.getTime())) ||
                range[0] > range[1]) {
                this.setStatus('Select a valid start and end date.', 'error');
                return;
            }
            const campaignIds = this.activeTab() === 'campaignsummary'
                ? [this.filterForm.controls.campaign.value]
                : this.filterForm.controls.campaigns.value;
            const availableIds = new Set(this.campaigns().map((campaign) => stringValue(campaign.qrcode_id)));
            if (!this.sampleData() &&
                !(this.activeTab() === 'overview' &&
                    this.dashboardMode() === 2 &&
                    this.crmReport() === 'summary') &&
                !(this.activeTab() === 'overview' &&
                    this.dashboardMode() === 1 &&
                    this.operationalReport() !== 'donoractivity') &&
                (!campaignIds?.length || campaignIds.some((id) => !availableIds.has(id)))) {
                this.setStatus('Select at least one available campaign.', 'error');
                return;
            }
        }
        if (this.activeTab() === 'overview' && this.dashboardMode() === 1) {
            const channels = this.filterForm.controls.channels.value;
            if (this.operationalReport() === 'promocodes' &&
                !this.sampleData() &&
                (!channels.length ||
                    channels.some((channel) => !this.reportChannels.some((item) => item.value === channel)))) {
                this.setStatus('Select at least one available channel.', 'error');
                return;
            }
            const range = this.reportDateRange();
            this.operationalCriteria.set({
                organizationId,
                startDate: range[0],
                endDate: range[1],
                campaignIds: this.sampleData() ? [] : this.filterForm.controls.campaigns.value,
                channels: this.sampleData() ? [] : channels,
            });
            if (!['donoractivity', 'channelactivity'].includes(this.operationalReport()))
                return;
        }
        if (this.activeTab() === 'overview' &&
            this.dashboardMode() === 2 &&
            this.crmReport() === 'inner') {
            this.loadEngagementReports(organizationId);
            return;
        }
        const query = this.queryFor(this.activeTab(), organizationId);
        if (!query)
            return;
        if (this.activeTab() === 'overview' && this.dashboardMode() === 0) {
            this.appliedFinancialRange.set(this.reportDateRange().map((date) => new Date(date)));
            this.loadCampaignPerformance(organizationId);
        }
        if (this.activeTab() === 'newdonorlist')
            this.loadNewDonorTrend(organizationId);
        this.loading.set(true);
        this.statusMessage.set('');
        this.reportRequest = this.reportingService
            .runSql(query, this.sampleData())
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe({
            next: (response) => this.rows.set(this.mapRows(this.activeTab(), response.data_set ?? [])),
            error: () => this.setStatus('Unable to load report data.', 'error'),
        });
    }
    loadCampaigns() {
        const organizationId = this.organizationId();
        if (!organizationId)
            return;
        this.campaignRequest = this.reportingService.getCampaigns(organizationId).subscribe({
            next: (response) => {
                const campaigns = normalizeCampaigns(arrayFromApi(response, 'campaigns', 'open_campaigns'));
                this.campaigns.set(campaigns);
                const campaignIds = campaigns.map((campaign) => stringValue(campaign.qrcode_id));
                const incomingCampaigns = this.navigationState?.['campaign'];
                const selectedIds = Array.isArray(incomingCampaigns) && incomingCampaigns.length
                    ? incomingCampaigns.filter((id) => typeof id === 'string')
                    : campaignIds;
                this.filterForm.patchValue({
                    campaign: selectedIds[0] ?? '',
                    campaigns: selectedIds,
                });
                this.applyFilters();
            },
            error: () => {
                this.setStatus('Unable to load campaigns.', 'error');
            },
        });
    }
    loadCampaignPerformance(organizationId) {
        // Keep Web's distinct transaction/goal aggregation; names are not campaign identifiers.
        const query = `SELECT ROUND(SUM(a.donationamount)) AS totaldonation,
      ROUND(AVG(a.donationamount)) AS avgdonation, COUNT(a.transactionid) AS noofdonors,
      COALESCE(a.campaigngoalamount, 0) AS campaigngoalamount, a.campaignid, a.campaignname
      FROM (SELECT DISTINCT t.organizationid, t.campaignid, t.campaign AS campaignname,
        t.transactionid, t.transactiondate, t.giveamount AS donationamount,
        c.goalamount AS campaigngoalamount
        FROM public.vwcampaigndata t
        LEFT JOIN (SELECT campaignid, goalamount FROM vwcampaignconfig) c
          ON t.campaignid = c.campaignid) a
      WHERE organizationid = '${sql(organizationId)}' AND ${this.campaignClause('overview')}
        AND ${this.dateClause('transactiondate')}
      GROUP BY campaignid, campaigngoalamount, campaignname`;
        this.performanceLoading.set(true);
        this.performanceRequest = this.reportingService
            .runSql(query, this.sampleData())
            .pipe(finalize(() => this.performanceLoading.set(false)))
            .subscribe({
            next: (response) => this.performanceRows.set((response.data_set ?? []).map((row) => ({
                campaignId: stringValue(row['campaignid']),
                campaign: stringValue(row['campaignname']),
                targetGoal: numberValue(row['campaigngoalamount']),
                amount: numberValue(row['totaldonation']),
                gifts: numberValue(row['noofdonors']),
                averageDonation: numberValue(row['avgdonation']),
            }))),
            error: () => this.performanceError.set(true),
        });
    }
    openDonorSummary() {
        if (this.sampleData())
            return;
        void this.router.navigate(['/reports/donorsummary'], {
            state: {
                campaign: this.filterForm.controls.campaigns.value,
                dateRange: this.appliedFinancialRange(),
            },
        });
    }
    loadNewDonorTrend(organizationId) {
        const now = new Date();
        const start = new Date(now.getFullYear(), now.getMonth() - 11, 1);
        const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        const query = `SELECT organizationid, SUM(emailcount) newdonorspermonth, themonth, theyear
      FROM (SELECT organizationid, transactiondate, COUNT(giveremail) emailcount,
        EXTRACT(month FROM transactiondate) themonth, EXTRACT(year FROM transactiondate) theyear
        FROM (SELECT DISTINCT organizationid, giveremail, MIN(transactiondate) transactiondate
          FROM transactionreport GROUP BY organizationid, giveremail) first_donations
        GROUP BY organizationid, transactiondate, themonth, theyear) new_donors
      WHERE organizationid = '${sql(organizationId)}'
        AND CAST(transactiondate AS DATE) >= CAST('${toSqlDate(start)}' AS DATE)
        AND CAST(transactiondate AS DATE) <= CAST('${toSqlDate(end)}' AS DATE)
      GROUP BY organizationid, themonth, theyear ORDER BY theyear, themonth, organizationid`;
        this.newDonorTrendLoading.set(true);
        this.newDonorRequest = this.reportingService
            .runSql(query)
            .pipe(finalize(() => this.newDonorTrendLoading.set(false)))
            .subscribe({
            next: (response) => {
                const rows = response.data_set ?? [];
                if (!rows.length)
                    return;
                this.newDonorTrend.set(Array.from({ length: 12 }, (_, monthIndex) => {
                    const date = new Date(start.getFullYear(), start.getMonth() + monthIndex, 1);
                    const row = rows.find((item) => numberValue(item['themonth']) === date.getMonth() + 1 &&
                        numberValue(item['theyear']) === date.getFullYear());
                    return {
                        label: date.toLocaleDateString('en-US', {
                            month: 'short',
                            year: '2-digit',
                        }),
                        total: numberValue(row?.['newdonorspermonth']),
                    };
                }));
            },
            error: () => this.newDonorTrendError.set(true),
        });
    }
    queryFor(tab, organizationId) {
        if (tab === 'overview' && this.dashboardMode() === 2) {
            if (this.crmReport() === 'comparison')
                return this.revenueImpactQuery(organizationId);
            const range = this.reportDateRange();
            // Web's mail summary is organization/date scoped, not campaign scoped.
            return `SELECT organizationid, organizationname,
        SUM(sentmails) AS sentmails, SUM(deliveredmails) AS deliveredmails,
        SUM(bouncedmails) AS bouncedmails, SUM(readmails) AS readmails,
        SUM(unreadmails) AS unreadmails
        FROM vwcrmemailstatus
        WHERE organizationid = '${sql(organizationId)}'
        AND deliverydatetime >= CAST('${toSqlDate(range[0])}' AS DATE)
        AND deliverydatetime <= CAST('${toSqlDate(range[1])}' AS DATE)
        GROUP BY organizationid, organizationname`;
        }
        if (tab === 'newdonorlist') {
            return `SELECT * FROM newdonorlistthismonth where organizationid = '${sql(organizationId)}' order by transactionDate desc`;
        }
        const dateClause = this.dateClause('transactiondate');
        const campaignClause = this.campaignClause(tab);
        if (tab === 'overview' && this.dashboardMode() === 1) {
            return `SELECT givername,giveremail,transactiondate,campaign,giveamount,campaignid,channel,campaigntype,CASE WHEN scheduletype = 'pledge' THEN scheduletype ELSE donation_type END as donation_type FROM public.vwcampaigndata where ${campaignClause} and organizationid = '${sql(organizationId)}' and ${dateClause} order by transactionDate desc`;
        }
        if (tab === 'campaignsummary') {
            return `SELECT transactiondate,campaign,givername,giveremail,giveamount,applicationfeeamt,recurring,campaignid,donation_type FROM transactionreport where ${campaignClause} and statusstate = 'success' and organizationid = '${sql(organizationId)}' and ${dateClause} order by transactionDate desc`;
        }
        if (tab === 'donorsummary') {
            return `SELECT * FROM transactionreport where ${campaignClause} and organizationid = '${sql(organizationId)}' and ${dateClause} order by transactionDate desc`;
        }
        return `SELECT transactiondate,campaign,givername,giveremail,giveamount,applicationfeeamt,recurring,campaignid,donation_type FROM transactionreport where ${campaignClause} and statusstate = 'success' and organizationid = '${sql(organizationId)}' and ${dateClause} order by transactionDate desc`;
    }
    dateClause(column) {
        const range = this.reportDateRange();
        const start = toSqlDate(range[0] ?? startOfYear());
        const end = toSqlDate(range[1] ?? new Date());
        return `CAST (${column} As DATE) >= CAST('${start}' AS DATE) and CAST (${column} As DATE) <= CAST('${end}' AS DATE)`;
    }
    reportDateRange() {
        if (!this.sampleData())
            return this.filterForm.controls.dateRange.value;
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        // Preserve Web's sample window, including its January 2026 end-date rollover.
        const sampleEnd = new Date(2025, 12, 31);
        return [new Date(2025, 0, 1), tomorrow < sampleEnd ? tomorrow : sampleEnd];
    }
    revenueImpactQuery(organizationId) {
        const range = this.reportDateRange();
        return `WITH cte_emaildonation AS (
      SELECT organizationid, deliverydate AS transactiondate,
        SUM(CAST(actionamount AS DECIMAL(10, 2))) AS donation, campaignid, 'CRM' AS sourcetable
      FROM (
        SELECT organizationid, DATE(deliverydate) AS deliverydate,
          act->>'action_amount' AS actionamount, act->>'campaign_id' AS campaignid
        FROM crmemaildelivery, json_array_elements(actionstracking::json) AS act
        WHERE CAST(act->>'action_amount' AS DECIMAL(10, 2)) > 0
          AND hasactionsection = True AND hastrackableaction = True
          AND deliverystatus = 'delivery' AND json_typeof(actionstracking::json) = 'array'
      ) email_actions GROUP BY organizationid, deliverydate, campaignid
    ), cte_normaldonation AS (
      SELECT organizationid, DATE(transactiondate) AS transactiondate,
        SUM(CAST(giveamount AS DECIMAL(10, 2))) AS donation, campaignid, 'TRAN' AS sourcetable
      FROM (
        SELECT organizationid, transactiondate, giveamount, campaignid, statusstate,
          ROW_NUMBER() OVER (PARTITION BY organizationid, transactionid ORDER BY transactiondate DESC) rn
        FROM transactionreport
      ) transactions WHERE rn = 1 AND statusstate = 'success'
      GROUP BY organizationid, DATE(transactiondate), campaignid
    ), cte_accumulate AS (
      SELECT * FROM cte_emaildonation UNION ALL SELECT * FROM cte_normaldonation
    ) SELECT transactiondate, donation, sourcetable FROM cte_accumulate
      WHERE organizationid = '${sql(organizationId)}' AND ${this.campaignClause('overview')}
        AND transactiondate >= CAST('${toSqlDate(range[0])}' AS DATE)
        AND transactiondate <= CAST('${toSqlDate(range[1])}' AS DATE)
      GROUP BY transactiondate, donation, sourcetable ORDER BY transactiondate`;
    }
    campaignClause(tab) {
        if (this.sampleData())
            return '1 = 1';
        const values = tab === 'campaignsummary'
            ? [this.filterForm.controls.campaign.value]
            : this.filterForm.controls.campaigns.value;
        const ids = values.filter(Boolean).map((value) => `'${sql(value)}'`);
        return ids.length ? `campaignId in (${ids.join(',')})` : '1 = 1';
    }
    mapRows(tab, rows) {
        if (tab === 'overview' && this.dashboardMode() === 2) {
            if (this.crmReport() === 'summary')
                return rows;
            return rows
                .map((row) => ({
                transactiondate: parseReportDate(row['transactiondate']),
                giveamount: numberValue(row['donation']),
                sourcetable: row['sourcetable'],
            }))
                .filter((row) => Number.isFinite(row.transactiondate.getTime()))
                .sort((left, right) => left.transactiondate.getTime() - right.transactiondate.getTime());
        }
        return rows.map((row) => {
            if (tab === 'newdonorlist') {
                return {
                    transactionDateStr: formatDate(row['transactiondate']),
                    campaignName: row['campaign'],
                    donorName: row['givername'],
                    email: row['giveremail'],
                };
            }
            if (tab === 'overview' || tab === 'campaignsummary' || tab === 'donorsummary') {
                const amount = numberValue(row['giveamount']);
                const fee = numberValue(row['applicationfeeamt']);
                const recurring = /true/i.test(stringValue(row['recurring']));
                const donationType = stringValue(row['donation_type']).trim();
                return {
                    transactionDateStr: formatDate(row['transactiondate']),
                    campaignName: this.campaigns().find((campaign) => campaign.qrcode_id === row['campaignid'])
                        ?.campaign ?? row['campaign'],
                    donorName: row['givername'],
                    email: row['giveremail'],
                    payType: capitalize(donationType ||
                        (tab === 'overview' && this.dashboardMode() === 1
                            ? ''
                            : recurring
                                ? 'Recurring'
                                : 'Onetime')),
                    channel: stringValue(row['channel']).trim(),
                    campaignId: stringValue(row['campaignid']),
                    actualCampaignType: row['campaigntype'] === 'offering' ? 'donate' : stringValue(row['campaigntype']),
                    campaignType: capitalize(stringValue(row['channel']).trim()),
                    amount,
                    applicationfeeamt: fee,
                    totalAmount: amount - fee,
                };
            }
            return row;
        });
    }
    columnsFor(tab) {
        if (tab === 'newdonorlist')
            return [
                {
                    field: 'transactionDateStr',
                    header: 'Date',
                    align: 'Left',
                    width: '150',
                },
                {
                    field: 'campaignName',
                    header: 'Campaign Name',
                    align: 'Left',
                    width: '250',
                },
                {
                    field: 'donorName',
                    header: 'Donor Name',
                    align: 'Left',
                    width: '250',
                },
                { field: 'email', header: 'Email', align: 'Left', width: '250' },
            ];
        if (tab === 'campaignsummary')
            return [
                {
                    field: 'transactionDateStr',
                    header: 'Date',
                    align: 'Left',
                    width: '150',
                },
                {
                    field: 'campaignName',
                    header: 'Campaign Name',
                    align: 'Left',
                    width: '220',
                },
                { field: 'payType', header: 'Pay Type', align: 'Left', width: '150' },
                {
                    field: 'amount',
                    header: 'Give Amount',
                    align: 'Right',
                    width: '140',
                    format: 'C2',
                },
                {
                    field: 'applicationfeeamt',
                    header: 'Fee Amount',
                    align: 'Right',
                    width: '140',
                    format: 'C2',
                },
                {
                    field: 'totalAmount',
                    header: 'Net Amount',
                    align: 'Right',
                    width: '150',
                    format: 'C2',
                },
            ];
        if (tab === 'donorsummary')
            return [
                {
                    field: 'transactionDateStr',
                    header: 'Date',
                    align: 'Left',
                    width: '130',
                },
                {
                    field: 'campaignName',
                    header: 'Campaign Name',
                    align: 'Left',
                    width: '220',
                },
                {
                    field: 'donorName',
                    header: 'Donor Name',
                    align: 'Left',
                    width: '200',
                },
                { field: 'email', header: 'Email', align: 'Left', width: '220' },
                { field: 'payType', header: 'Pay Type', align: 'Left', width: '130' },
                {
                    field: 'amount',
                    header: 'Give Amount',
                    align: 'Right',
                    width: '150',
                    format: 'C2',
                },
                {
                    field: 'applicationfeeamt',
                    header: 'Fee Amount',
                    align: 'Right',
                    width: '150',
                    format: 'C2',
                    visible: false,
                },
                {
                    field: 'totalAmount',
                    header: 'Net Amount',
                    align: 'Right',
                    width: '150',
                    format: 'C2',
                    visible: false,
                },
            ];
        return [
            {
                field: 'donation_type',
                header: 'Donation Type',
                align: 'Left',
                width: '180',
            },
            { field: 'gifts', header: 'Gifts', align: 'Right', width: '130' },
            {
                field: 'giveamount',
                header: 'Donation Received',
                align: 'Right',
                width: '190',
                format: 'C2',
            },
            {
                field: 'applicationfeeamt',
                header: 'Fee Amount',
                align: 'Right',
                width: '160',
                format: 'C2',
            },
            {
                field: 'netamount',
                header: 'Net Amount',
                align: 'Right',
                width: '160',
                format: 'C2',
            },
        ];
    }
    tabFromRoute() {
        const tab = this.route.snapshot.queryParamMap.get('tab') || this.route.snapshot.data['reportTab'];
        return isReportTab(tab) ? tab : 'overview';
    }
    organizationId() {
        const session = this.sessions.session();
        return stringValue(organizationIdFor(session));
    }
    setStatus(message, type) {
        this.statusMessage.set(message);
        this.statusType.set(type);
    }
    static ɵfac = function ReportingPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ReportingPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ReportingPage, selectors: [["app-reporting-page"]], viewQuery: function ReportingPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5)(_c1, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.grid = _t.first);
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.dashboardGrid = _t.first);
        } }, features: [i0.ɵɵProvidersFeature([
                PageService,
                SearchService,
                SortService,
                ExcelExportService,
                AggregateService,
                CheckBoxSelectionService,
                AccumulationDataLabelService,
                AccumulationTooltipService,
                AccumulationLegendService,
                PieSeriesService,
                DateTimeService,
                SplineAreaSeriesService,
                TooltipService,
                LegendService,
                ColumnSeriesService,
                SplineSeriesService,
                CategoryService,
            ])], decls: 41, vars: 9, consts: [["detailReport", ""], ["headerText", ""], ["premiumDashboard", ""], ["dashboardGrid", ""], ["emptyTrend", ""], ["operationalDashboard", ""], ["crmDetails", ""], ["revenueImpact", ""], ["emptyMail", ""], ["emptyActionFunds", ""], ["emptyEngagementTrend", ""], ["emptyRevenue", ""], ["lockedDashboard", ""], ["operationalGrid", ""], ["standardSearch", ""], ["grid", ""], ["noNewDonorTrend", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "reporting-admin-page"], [1, "features-hero-section", "purple-block-background", "reporting-hero"], [1, "container-new", "topheader-feature-relative", "w-100"], [1, "reporting-hero-content"], [1, "banner-title", "mb-4", "text-white"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/reports"], [1, "breadcrumb-item", "active"], [1, "button-video-icon-box", "reporting-guide"], ["src", "/assets/images/new-ui-image/services-slider/near-real.webp", "alt", "Reporting guide", 1, "img-fluid", "topFeatures-icon-images"], ["ejs-button", "", "type", "button", "aria-label", "Guide Me", 1, "reporting-guide-button", "platform-guide-trigger", 3, "click"], ["src", "/assets/images/new-ui-image/learn-button.png", "alt", "", 1, "img-fluid", "learnmoreBtn"], [1, "terms-sections-list", "web-campaign-list-section", "reporting-main"], [1, "container-new", "reporting-workspace"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "reporting-page-tools"], ["class", "reporting-data-source", 4, "ngIf"], ["ejs-button", "", "routerLink", "/dashboard", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs", "reporting-layout"], ["aria-label", "Reporting sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "reporting-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "class", "web-campaign-menu-item", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [4, "ngIf"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "profile-settings", "reporting-content"], [4, "ngIf", "ngIfElse"], ["heading", "Guide Me \u2014 Reporting", 3, "topics"], [1, "home-config-status", 3, "ngClass"], [1, "reporting-data-source"], ["label", "Live Data", "name", "reportDataSource", 3, "change", "checked"], ["label", "View Sample data for dashboards", "name", "reportDataSource", 3, "change", "checked"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "click", "ngClass"], ["alt", "", "aria-hidden", "true", 3, "src"], ["cssClass", "reporting-overview-tabs", 3, "selected", "selectedItem"], ["aria-hidden", "true", 1, "bi", "bi-bar-chart"], ["aria-hidden", "true", 1, "bi", "bi-speedometer2"], ["aria-hidden", "true", 1, "bi", "bi-people"], ["class", "main-filter-tab section-tab-block reporting-filter reporting-dashboard-filter", 3, "formGroup", "ngSubmit", 4, "ngIf"], [1, "reporting-dashboard-section"], [1, "reporting-donation-grid"], ["class", "reporting-donation-card", 3, "ngClass", 4, "ngFor", "ngForOf"], [1, "reporting-dashboard-grid"], ["role", "status", 4, "ngIf"], ["height", "300px", 3, "primaryXAxis", "tooltip", 4, "ngIf", "ngIfElse"], ["ejs-button", "", "type", "button", "class", "btn custom-btn", 3, "click", 4, "ngIf"], ["role", "alert", 4, "ngIf"], ["height", "300px", 3, "tooltip", 4, "ngIf"], ["class", "reporting-empty", 4, "ngIf"], [1, "reporting-section-title-row"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "crm-purple-btn", 3, "click", "disabled"], [1, "campaign-sync-grid", 3, "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowExcelExport"], ["field", "campaign", "headerText", "Campaign", "width", "230", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "targetGoal", "headerText", "Target Goal", "format", "C2", "width", "150", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "gifts", "headerText", "Gifts", "width", "110", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "donors", "headerText", "Donors", "width", "110", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "amount", "headerText", "Donation Received", "format", "C2", "width", "170", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "fees", "headerText", "Fees", "format", "C2", "width", "130", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "net", "headerText", "Net Amount", "format", "C2", "width", "150", "textAlign", "Right", "headerTextAlign", "Right"], [1, "main-filter-tab", "section-tab-block", "reporting-filter", "reporting-dashboard-filter", 3, "ngSubmit", "formGroup"], [1, "row", "w-100", "m-0"], [1, "col-lg-12", "col-md-12", "col-sm-12", "col-12"], [1, "sub-title", "mb-3"], [1, "col-lg-6", "col-md-6", "col-sm-12", "col-12"], [1, "form-lable-update"], ["formControlName", "campaigns", "placeholder", "Search Campaign", 3, "dataSource", "fields", "mode", "showDropDownIcon", "showSelectAll", "allowFiltering"], [1, "col-lg-4", "col-md-4", "col-sm-12", "col-12"], ["formControlName", "dateRange", "strictMode", "true", "placeholder", "Select a range", 3, "firstDayOfWeek", "format"], [1, "col-lg-2", "col-md-2", "col-sm-12", "col-12", "align-self-end"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "reporting-apply-btn", 3, "disabled"], [1, "reporting-donation-card", 3, "ngClass"], ["aria-hidden", "true", 1, "reporting-card-icon"], ["aria-hidden", "true"], ["role", "status"], ["height", "300px", 3, "primaryXAxis", "tooltip"], ["type", "Column", "xName", "label", "yName", "total", "fill", "#01b0f1", "name", "Donations", 3, "dataSource"], ["type", "Spline", "xName", "label", "yName", "total", "fill", "#d31e1e", "name", "Trend", 3, "dataSource"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", 3, "click"], ["role", "alert"], ["height", "300px", 3, "tooltip"], ["type", "Pie", "xName", "campaign", "yName", "averageDonation", 3, "dataSource", "dataLabel"], [1, "reporting-empty"], [1, "main-filter-tab", "section-tab-block", "reporting-filter", 3, "ngSubmit", "formGroup"], [1, "col-12"], ["class", "col-md-6 col-12", 4, "ngIf"], [1, "col-md-6", "col-12"], ["for", "mail-date-range", 1, "form-lable-update"], ["id", "mail-date-range", "formControlName", "dateRange", "format", "MM/dd/yyyy", 3, "strictMode"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", 3, "disabled"], ["class", "section-tab-block reporting-dashboard-section", 4, "ngIf", "ngIfElse"], ["for", "crm-campaigns", 1, "form-lable-update"], ["id", "crm-campaigns", "mode", "CheckBox", "formControlName", "campaigns", "placeholder", "Select Campaign", 3, "dataSource", "fields", "showSelectAll", "showDropDownIcon", "allowFiltering"], [1, "section-tab-block", "reporting-dashboard-section"], [3, "tooltip", "legendSettings", 4, "ngIf", "ngIfElse"], [3, "tooltip", "legendSettings"], ["xName", "mailType", "yName", "mailCount", 3, "dataSource", "dataLabel"], ["class", "section-tab-block reporting-dashboard-section", 4, "ngFor", "ngForOf"], ["aria-label", "Trend analysis period", 3, "dataSource", "fields", "value", "change", 4, "ngIf"], ["class", "col-lg-3 col-sm-6 col-12 mb-2", 4, "ngFor", "ngForOf"], [1, "col-lg-3", "col-sm-6", "col-12", "mb-2"], [1, "report-card-donation", "dataViewCard", 3, "ngClass"], [1, "card-donation-box", "align-content-center"], [1, "money-tlt-rc", "mb-2"], [1, "titlecard-donation"], ["aria-label", "Trend analysis period", 3, "change", "dataSource", "fields", "value"], [3, "primaryXAxis", "primaryYAxis", "tooltip", "title", 4, "ngIf", "ngIfElse"], [3, "primaryXAxis", "primaryYAxis", "tooltip", "title"], ["type", "Column", "xName", "deliveryDate", 3, "dataSource", "yName", "name"], ["xName", "actionname", "yName", "totalfundraised", 3, "dataSource", "dataLabel"], ["title", "Normal Donation and Email Fund By Date", 3, "primaryXAxis", "primaryYAxis", "tooltip", 4, "ngIf", "ngIfElse"], ["title", "Normal Donation and Email Fund By Date", 3, "primaryXAxis", "primaryYAxis", "tooltip"], ["type", "SplineArea", "xName", "transactiondate", "yName", "giveamount", "name", "Total Normal Donation", "fill", "#f8dacd", 3, "dataSource", "border", "marker"], ["type", "SplineArea", "xName", "transactiondate", "yName", "giveamount", "name", "Email Fund", "fill", "#c4c8e7", 3, "dataSource", "border", "marker"], ["class", "col-lg-6 col-12", 4, "ngIf"], [1, "col-lg-4", "col-12"], ["for", "operational-date-range", 1, "form-lable-update"], ["id", "operational-date-range", "formControlName", "dateRange", "format", "MM/dd/yyyy", 3, "strictMode"], [1, "col-lg-2", "col-12"], ["class", "reporting-dashboard-section", 4, "ngIf"], [3, "report", "criteria", "sampleData"], [1, "col-lg-6", "col-12"], ["for", "operational-campaigns", 1, "form-lable-update"], ["id", "operational-campaigns", "mode", "CheckBox", "formControlName", "campaigns", "placeholder", "Select Campaign", 3, "dataSource", "fields", "showDropDownIcon", "showSelectAll", "allowFiltering"], ["for", "report-channels", 1, "form-lable-update"], ["id", "report-channels", "mode", "CheckBox", "formControlName", "channels", 3, "dataSource", "fields", "showSelectAll", "showDropDownIcon"], [3, "grid", "isFromReport", "isForPayType", "hideExportButon", "selectPayType", 4, "ngIf"], ["exportFileName", "Intake Revenue By Channel.xlsx", 3, "grid", "isFromReport", "isForChannelFilter", "selectChannel", 4, "ngIf"], ["ejs-button", "", "type", "button", "class", "btn custom-btn lightBtn", 3, "click", 4, "ngIf"], [3, "tooltip", "title", "legendSettings", "pointClick", 4, "ngIf"], ["class", "reporting-drilldown-buttons", "aria-label", "View donors by group", 4, "ngIf"], [1, "table-responsive", "table-shield-box"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "dataSource", "columns", "allowSorting", "allowPaging", "pageSettings", "allowSelection", "enableHover", "allowExcelExport"], [3, "selectPayType", "grid", "isFromReport", "isForPayType", "hideExportButon"], ["exportFileName", "Intake Revenue By Channel.xlsx", 3, "selectChannel", "grid", "isFromReport", "isForChannelFilter"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", 3, "click"], [3, "pointClick", "tooltip", "title", "legendSettings"], ["xName", "label", "yName", "amount", 3, "dataSource", "dataLabel"], ["aria-label", "View donors by group", 1, "reporting-drilldown-buttons"], ["ejs-button", "", "type", "button", "class", "btn custom-btn lightBtn", 3, "click", 4, "ngFor", "ngForOf"], [1, "reporting-premium-panel"], ["ejs-button", "", "type", "button", "class", "btn custom-btn crm-purple-btn", 3, "click", 4, "ngIf"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "crm-purple-btn", 3, "click"], [1, "reporting-detail-header"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "crm-purple-btn", "py-2", 3, "click", "disabled"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid"], ["class", "main-filter-tab section-tab-block reporting-filter", 3, "formGroup", "ngSubmit", 4, "ngIf"], [1, "tabel-data", "table-preview-box", "bg-transparent", "mt-3", "px-2"], ["class", "reporting-grid-title", 4, "ngIf"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-wrap", "event-list-toolbar"], [3, "grid", "isFromReport", "isForPayType", "hideExportButon", "selectPayType", 4, "ngIf", "ngIfElse"], ["class", "reporting-loading", 4, "ngIf"], ["class", "table-responsive table-shield-box", 4, "ngIf"], ["class", "col-lg-6 col-md-6 col-12", 4, "ngIf"], [1, "col-lg-4", "col-md-4", "col-12"], ["formControlName", "dateRange", "format", "MM/dd/yyyy", "strictMode", "true", "placeholder", "Select a range", 3, "firstDayOfWeek"], [1, "col-lg-2", "col-md-2", "col-12", "align-self-end"], [1, "col-lg-6", "col-md-6", "col-12"], ["formControlName", "campaign", "placeholder", "Select Campaign", 3, "dataSource", "fields"], ["mode", "CheckBox", "formControlName", "campaigns", "placeholder", "Search Campaign", 3, "dataSource", "fields", "showDropDownIcon", "showSelectAll", "allowFiltering"], [1, "reporting-grid-title"], [1, "campaign-search", "web-search-box"], [1, "sr-only"], ["type", "text", 1, "searchtext", 3, "input", "placeholder", "showClearButton"], [1, "reporting-loading"], ["id", "Grid", 1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowSelection", "enableHover", "allowExcelExport", "columns", "sortSettings", "aggregates"], [3, "primaryXAxis", "primaryYAxis", "tooltip", 4, "ngIf", "ngIfElse"], [3, "primaryXAxis", "primaryYAxis", "tooltip"], ["type", "Spline", "xName", "label", "yName", "total", "name", "New Donors", 3, "dataSource", "width", "marker"], ["heading", "Guide Me \u2014 Reporting", 3, "closed", "topics"]], template: function ReportingPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 17)(2, "section", 18)(3, "article", 19)(4, "div", 20)(5, "div")(6, "h1", 21);
            i0.ɵɵtext(7, "Reporting");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "ol", 22)(9, "li", 23)(10, "a", 24);
            i0.ɵɵtext(11, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(12, "li", 23)(13, "a", 25);
            i0.ɵɵtext(14, "Reporting");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(15, "li", 26);
            i0.ɵɵtext(16);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(17, "div", 27);
            i0.ɵɵelement(18, "img", 28);
            i0.ɵɵelementStart(19, "button", 29);
            i0.ɵɵlistener("click", function ReportingPage_Template_button_click_19_listener() { return ctx.guideVisible.set(true); });
            i0.ɵɵelement(20, "img", 30);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(21, "section", 31)(22, "article", 32);
            i0.ɵɵtemplate(23, ReportingPage_p_23_Template, 2, 2, "p", 33);
            i0.ɵɵelementStart(24, "div", 34);
            i0.ɵɵtemplate(25, ReportingPage_div_25_Template, 3, 2, "div", 35);
            i0.ɵɵelementStart(26, "a", 36);
            i0.ɵɵtext(27, "Go Back");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(28, "div", 37)(29, "aside", 38)(30, "h2", 39);
            i0.ɵɵtext(31, "Reports");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(32, ReportingPage_button_32_Template, 4, 5, "button", 40)(33, ReportingPage_ng_container_33_Template, 2, 1, "ng-container", 41)(34, ReportingPage_ng_container_34_Template, 2, 1, "ng-container", 41);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(35, "section", 42)(36, "div", 43);
            i0.ɵɵtemplate(37, ReportingPage_ng_container_37_Template, 15, 3, "ng-container", 44)(38, ReportingPage_ng_template_38_Template, 17, 10, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵconditionalCreate(40, ReportingPage_Conditional_40_Template, 1, 1, "app-guide-dialog", 45);
        } if (rf & 2) {
            const detailReport_r46 = i0.ɵɵreference(39);
            i0.ɵɵadvance(16);
            i0.ɵɵtextInterpolate(ctx.activeLabel());
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "overview");
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("ngForOf", ctx.reportMenu);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "overview" && ctx.dashboardMode() === 1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "overview" && ctx.dashboardMode() === 2);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "overview")("ngIfElse", detailReport_r46);
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.guideVisible() ? 40 : -1);
        } }, dependencies: [AccountWorkspaceHeaderComponent,
            GuideDialogComponent,
            OperationalReportsComponent,
            AccumulationChartModule, i1.AccumulationChartComponent, i1.AccumulationSeriesDirective, i1.AccumulationSeriesCollectionDirective, ChartModule, i1.ChartComponent, i1.SeriesDirective, i1.SeriesCollectionDirective, i1.ColumnDirective, i1.ColumnsDirective, SearchComponent,
            TextBoxModule, i2.TextBoxComponent, ButtonModule, i3.ButtonComponent, DateRangePickerModule, i4.DateRangePickerComponent, DropDownListModule, i5.DropDownListComponent, GridModule, i6.GridComponent, i6.ColumnDirective, i6.ColumnsDirective, i6.AggregateColumnDirective, i6.AggregateColumnsDirective, MultiSelectModule, i5.MultiSelectComponent, NgClass,
            NgFor,
            NgIf,
            RadioButtonModule, i3.RadioButtonComponent, ReactiveFormsModule, i7.ɵNgNoValidate, i7.NgControlStatus, i7.NgControlStatusGroup, i7.FormGroupDirective, i7.FormControlName, RouterLink,
            TabModule, i8.TabComponent, i8.TabItemDirective, i8.TabItemsDirective, CurrencyPipe], styles: ["[_nghost-%COMP%] {\n  display: block;\n  --%NS%green-color: #0db95d;\n  --%NS%pink-color: #f7545f;\n  --%NS%blue-color: #4e7d98;\n  --%NS%voilet-color: #502488;\n  --%NS%dark-color: #000000;\n  --%NS%bg-light: #fafafa;\n}\n\n.reporting-guide-button[_ngcontent-%COMP%] {\n  border: 0;\n  padding: 0;\n  background: transparent;\n  box-shadow: none;\n}\n\n.reporting-admin-page[_ngcontent-%COMP%]   .campaign-sync-grid.e-grid[_ngcontent-%COMP%] {\n  min-width: 0;\n  width: 100%;\n}\n.reporting-help[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], \n.reporting-help[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #502488;\n}\n.reporting-help-video[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 300px;\n  border: 0;\n  margin-top: 1rem;\n}\n\n\n.dataViewCard[_ngcontent-%COMP%]   .card-donation-box[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-light);\n  padding: 20px;\n  border-radius: 6px;\n}\n.dataViewCard[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: clamp(1rem, 0.375rem + 2vw, 1.5rem);\n}\n.dataViewCard[_ngcontent-%COMP%]   .money-tlt-rc[_ngcontent-%COMP%] {\n  font-size: clamp(1.25rem, 0.4688rem + 2.5vw, 1.875rem);\n  font-weight: 600;\n}\n.dataViewCard[_ngcontent-%COMP%]   .titlecard-donation[_ngcontent-%COMP%] {\n  text-transform: capitalize;\n  font-weight: 600;\n  color: var(--%NS%dark-color);\n  font-size: 1rem;\n}\n.dataViewCard.greenOne[_ngcontent-%COMP%]   .card-donation-box[_ngcontent-%COMP%] {\n  background: #75d7a329;\n  color: var(--%NS%green-color);\n}\n.dataViewCard.pinkOne[_ngcontent-%COMP%]   .card-donation-box[_ngcontent-%COMP%] {\n  background: #ffbfc436;\n  color: var(--%NS%pink-color);\n}\n.dataViewCard.blueOne[_ngcontent-%COMP%]   .card-donation-box[_ngcontent-%COMP%] {\n  background: #75aad729;\n  color: var(--%NS%blue-color);\n}\n.dataViewCard.voiletOne[_ngcontent-%COMP%]   .card-donation-box[_ngcontent-%COMP%] {\n  background: #50248814;\n  color: var(--%NS%voilet-color);\n}\n.dataViewCard[_ngcontent-%COMP%]   .titlecard-donation[_ngcontent-%COMP%] {\n  color: inherit;\n}\nejs-chart[_ngcontent-%COMP%], \nejs-accumulationchart[_ngcontent-%COMP%] {\n  display: block;\n  max-width: 100%;\n  min-width: 0;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ReportingPage, [{
        type: Component,
        args: [{ selector: 'app-reporting-page', imports: [
                    AccountWorkspaceHeaderComponent,
                    GuideDialogComponent,
                    OperationalReportsComponent,
                    AccumulationChartModule,
                    ChartModule,
                    SearchComponent,
                    TextBoxModule,
                    ButtonModule,
                    CurrencyPipe,
                    DateRangePickerModule,
                    DropDownListModule,
                    GridModule,
                    MultiSelectModule,
                    NgClass,
                    NgFor,
                    NgIf,
                    RadioButtonModule,
                    ReactiveFormsModule,
                    RouterLink,
                    TabModule,
                ], providers: [
                    PageService,
                    SearchService,
                    SortService,
                    ExcelExportService,
                    AggregateService,
                    CheckBoxSelectionService,
                    AccumulationDataLabelService,
                    AccumulationTooltipService,
                    AccumulationLegendService,
                    PieSeriesService,
                    DateTimeService,
                    SplineAreaSeriesService,
                    TooltipService,
                    LegendService,
                    ColumnSeriesService,
                    SplineSeriesService,
                    CategoryService,
                ], template: "<app-account-workspace-header />\n<main class=\"inside-body-content campaign-admin web-campaign-page reporting-admin-page\">\n  <section class=\"features-hero-section purple-block-background reporting-hero\">\n    <article class=\"container-new topheader-feature-relative w-100\">\n      <div class=\"reporting-hero-content\">\n        <div>\n          <h1 class=\"banner-title mb-4 text-white\">Reporting</h1>\n          <ol class=\"breadcrumb breadcrumb-header\">\n            <li class=\"breadcrumb-item\">\n              <a routerLink=\"/dashboard\">Management Console</a>\n            </li>\n            <li class=\"breadcrumb-item\">\n              <a routerLink=\"/reports\">Reporting</a>\n            </li>\n            <li class=\"breadcrumb-item active\">{{ activeLabel() }}</li>\n          </ol>\n        </div>\n        <div class=\"button-video-icon-box reporting-guide\">\n          <img\n            src=\"/assets/images/new-ui-image/services-slider/near-real.webp\"\n            alt=\"Reporting guide\"\n            class=\"img-fluid topFeatures-icon-images\"\n          />\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"reporting-guide-button platform-guide-trigger\"\n            aria-label=\"Guide Me\"\n            (click)=\"guideVisible.set(true)\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/learn-button.png\"\n              alt=\"\"\n              class=\"img-fluid learnmoreBtn\"\n            />\n          </button>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list web-campaign-list-section reporting-main\">\n    <article class=\"container-new reporting-workspace\">\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n\n      <div class=\"reporting-page-tools\">\n        <div class=\"reporting-data-source\" *ngIf=\"activeTab() === 'overview'\">\n          <ejs-radiobutton\n            label=\"Live Data\"\n            name=\"reportDataSource\"\n            [checked]=\"!sampleData()\"\n            (change)=\"setSampleData(false)\"\n          ></ejs-radiobutton>\n          <ejs-radiobutton\n            label=\"View Sample data for dashboards\"\n            name=\"reportDataSource\"\n            [checked]=\"sampleData()\"\n            (change)=\"setSampleData(true)\"\n          ></ejs-radiobutton>\n        </div>\n        <a ejs-button routerLink=\"/dashboard\" class=\"ga-back-button btn custom-btn lightBtn py-2\"\n          >Go Back</a\n        >\n      </div>\n\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs reporting-layout\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu reporting-sidebar\"\n          aria-label=\"Reporting sections\"\n        >\n          <h2 class=\"web-menu-section-heading\">Reports</h2>\n          <button\n            ejs-button\n            *ngFor=\"let item of reportMenu\"\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [ngClass]=\"{ active: activeTab() === item.id }\"\n            (click)=\"goToTab(item)\"\n          >\n            <img [src]=\"item.icon\" alt=\"\" aria-hidden=\"true\" />\n            <span>{{ item.label }}</span>\n          </button>\n          <ng-container *ngIf=\"activeTab() === 'overview' && dashboardMode() === 1\">\n            <button\n              ejs-button\n              *ngFor=\"let item of operationalMenu\"\n              type=\"button\"\n              class=\"web-campaign-menu-item\"\n              [ngClass]=\"{ active: operationalReport() === item.id }\"\n              (click)=\"selectOperationalReport(item.id)\"\n            >\n              <img [src]=\"item.icon\" alt=\"\" aria-hidden=\"true\" />\n              <span>{{ item.label }}</span>\n            </button>\n          </ng-container>\n          <ng-container *ngIf=\"activeTab() === 'overview' && dashboardMode() === 2\">\n            <button\n              ejs-button\n              *ngFor=\"let item of crmMenu\"\n              type=\"button\"\n              class=\"web-campaign-menu-item\"\n              [ngClass]=\"{ active: crmReport() === item.id }\"\n              (click)=\"selectCrmReport(item.id)\"\n            >\n              <img [src]=\"item.icon\" alt=\"\" aria-hidden=\"true\" /><span>{{ item.label }}</span>\n            </button>\n          </ng-container>\n        </aside>\n\n        <section class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"profile-settings reporting-content\">\n            <ng-container *ngIf=\"activeTab() === 'overview'; else detailReport\">\n              <ejs-tab\n                cssClass=\"reporting-overview-tabs\"\n                [selectedItem]=\"dashboardMode()\"\n                (selected)=\"selectDashboardMode($event)\"\n              >\n                <e-tabitems>\n                  <e-tabitem\n                    ><ng-template #headerText\n                      ><i class=\"bi bi-bar-chart\" aria-hidden=\"true\"></i>Financial\n                      Overview</ng-template\n                    ></e-tabitem\n                  >\n                  <e-tabitem\n                    ><ng-template #headerText\n                      ><i class=\"bi bi-speedometer2\" aria-hidden=\"true\"></i>Operational\n                      Insights</ng-template\n                    ></e-tabitem\n                  >\n                  <e-tabitem\n                    ><ng-template #headerText\n                      ><i class=\"bi bi-people\" aria-hidden=\"true\"></i>CRM Overview</ng-template\n                    ></e-tabitem\n                  >\n                </e-tabitems>\n              </ejs-tab>\n\n              <ng-container *ngIf=\"dashboardMode() === 0; else premiumDashboard\">\n                <form\n                  class=\"main-filter-tab section-tab-block reporting-filter reporting-dashboard-filter\"\n                  [formGroup]=\"filterForm\"\n                  (ngSubmit)=\"applyFilters()\"\n                  *ngIf=\"!sampleData()\"\n                >\n                  <div class=\"row w-100 m-0\">\n                    <div class=\"col-lg-12 col-md-12 col-sm-12 col-12\">\n                      <h4 class=\"sub-title mb-3\">Filter</h4>\n                    </div>\n                    <div class=\"col-lg-6 col-md-6 col-sm-12 col-12\">\n                      <label class=\"form-lable-update\"><b>Campaign</b></label>\n                      <ejs-multiselect\n                        [dataSource]=\"campaigns()\"\n                        [fields]=\"campaignFields\"\n                        [mode]=\"'CheckBox'\"\n                        [showDropDownIcon]=\"true\"\n                        [showSelectAll]=\"true\"\n                        [allowFiltering]=\"true\"\n                        formControlName=\"campaigns\"\n                        placeholder=\"Search Campaign\"\n                      ></ejs-multiselect>\n                    </div>\n                    <div class=\"col-lg-4 col-md-4 col-sm-12 col-12\">\n                      <label class=\"form-lable-update\"><b>Date Range</b></label>\n                      <ejs-daterangepicker\n                        formControlName=\"dateRange\"\n                        [firstDayOfWeek]=\"1\"\n                        [format]=\"'MM/dd/yyyy'\"\n                        strictMode=\"true\"\n                        placeholder=\"Select a range\"\n                      ></ejs-daterangepicker>\n                    </div>\n                    <div class=\"col-lg-2 col-md-2 col-sm-12 col-12 align-self-end\">\n                      <button\n                        ejs-button\n                        type=\"submit\"\n                        class=\"btn custom-btn addstoreBtn py-2 reporting-apply-btn\"\n                        [disabled]=\"loading()\"\n                      >\n                        Apply\n                      </button>\n                    </div>\n                  </div>\n                </form>\n\n                <section class=\"reporting-dashboard-section\">\n                  <h2>Donation Summary</h2>\n                  <div class=\"reporting-donation-grid\">\n                    <article\n                      *ngFor=\"let card of donationCards()\"\n                      class=\"reporting-donation-card\"\n                      [ngClass]=\"card.tone\"\n                    >\n                      <span class=\"reporting-card-icon\" aria-hidden=\"true\"\n                        ><i [class]=\"card.icon\" aria-hidden=\"true\"></i\n                      ></span>\n                      <strong>{{ card.value | currency: 'USD' }}</strong>\n                      <h3>{{ card.label }}</h3>\n                      <p>\n                        <b>{{ card.count }} gifts</b>{{ card.note }}\n                      </p>\n                    </article>\n                  </div>\n                </section>\n\n                <div class=\"reporting-dashboard-grid\">\n                  <section class=\"reporting-dashboard-section\">\n                    <h2>Total Per Month</h2>\n                    <p *ngIf=\"loading()\" role=\"status\">Loading monthly donations\u2026</p>\n                    <ejs-chart\n                      *ngIf=\"monthlyTrend().length; else emptyTrend\"\n                      [primaryXAxis]=\"newDonorAxis\"\n                      [tooltip]=\"revenueTooltip\"\n                      height=\"300px\"\n                    >\n                      <e-series-collection>\n                        <e-series\n                          [dataSource]=\"monthlyTrend()\"\n                          type=\"Column\"\n                          xName=\"label\"\n                          yName=\"total\"\n                          fill=\"#01b0f1\"\n                          name=\"Donations\"\n                        ></e-series>\n                        <e-series\n                          [dataSource]=\"monthlyTrend()\"\n                          type=\"Spline\"\n                          xName=\"label\"\n                          yName=\"total\"\n                          fill=\"#d31e1e\"\n                          name=\"Trend\"\n                        ></e-series>\n                      </e-series-collection>\n                    </ejs-chart>\n                  </section>\n                  <section class=\"reporting-dashboard-section\">\n                    <h2>Average Donation Amount</h2>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn\"\n                      *ngIf=\"!sampleData()\"\n                      (click)=\"openDonorSummary()\"\n                    >\n                      Donor Summary\n                    </button>\n                    <p *ngIf=\"performanceLoading()\" role=\"status\">Loading campaign averages\u2026</p>\n                    <p *ngIf=\"performanceError()\" role=\"alert\">\n                      Unable to load campaign averages. Apply the filters to retry.\n                    </p>\n                    <ejs-accumulationchart\n                      *ngIf=\"campaignPerformance().length\"\n                      [tooltip]=\"revenueTooltip\"\n                      height=\"300px\"\n                    >\n                      <e-accumulation-series-collection>\n                        <e-accumulation-series\n                          [dataSource]=\"campaignPerformance()\"\n                          type=\"Pie\"\n                          xName=\"campaign\"\n                          yName=\"averageDonation\"\n                          [dataLabel]=\"{ visible: true, position: 'Outside', name: 'campaign' }\"\n                        >\n                        </e-accumulation-series>\n                      </e-accumulation-series-collection>\n                    </ejs-accumulationchart>\n                    <p\n                      *ngIf=\"\n                        !performanceLoading() &&\n                        !performanceError() &&\n                        !campaignPerformance().length\n                      \"\n                      class=\"reporting-empty\"\n                    >\n                      No campaign averages are available.\n                    </p>\n                  </section>\n                </div>\n\n                <section class=\"reporting-dashboard-section\">\n                  <div class=\"reporting-section-title-row\">\n                    <h2>Campaign Performance</h2>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn crm-purple-btn\"\n                      (click)=\"exportDashboardGrid()\"\n                      [disabled]=\"!campaignPerformance().length\"\n                    >\n                      Export Excel\n                    </button>\n                  </div>\n                  <p *ngIf=\"performanceLoading()\" role=\"status\">Loading campaign performance\u2026</p>\n                  <p *ngIf=\"performanceError()\" role=\"alert\">\n                    Unable to load campaign performance. Apply the filters to retry.\n                  </p>\n                  <ejs-grid\n                    #dashboardGrid\n                    class=\"campaign-sync-grid\"\n                    [dataSource]=\"campaignPerformance()\"\n                    [allowSorting]=\"true\"\n                    [allowPaging]=\"true\"\n                    [pageSettings]=\"pageSettings\"\n                    [allowExcelExport]=\"true\"\n                  >\n                    <e-columns>\n                      <e-column\n                        field=\"campaign\"\n                        headerText=\"Campaign\"\n                        width=\"230\"\n                        textAlign=\"Left\"\n                        headerTextAlign=\"Left\"\n                      ></e-column>\n                      <e-column\n                        field=\"targetGoal\"\n                        headerText=\"Target Goal\"\n                        format=\"C2\"\n                        width=\"150\"\n                        textAlign=\"Right\"\n                        headerTextAlign=\"Right\"\n                      ></e-column>\n                      <e-column\n                        field=\"gifts\"\n                        headerText=\"Gifts\"\n                        width=\"110\"\n                        textAlign=\"Right\"\n                        headerTextAlign=\"Right\"\n                      ></e-column>\n                      <e-column\n                        field=\"donors\"\n                        headerText=\"Donors\"\n                        width=\"110\"\n                        textAlign=\"Right\"\n                        headerTextAlign=\"Right\"\n                      ></e-column>\n                      <e-column\n                        field=\"amount\"\n                        headerText=\"Donation Received\"\n                        format=\"C2\"\n                        width=\"170\"\n                        textAlign=\"Right\"\n                        headerTextAlign=\"Right\"\n                      ></e-column>\n                      <e-column\n                        field=\"fees\"\n                        headerText=\"Fees\"\n                        format=\"C2\"\n                        width=\"130\"\n                        textAlign=\"Right\"\n                        headerTextAlign=\"Right\"\n                      ></e-column>\n                      <e-column\n                        field=\"net\"\n                        headerText=\"Net Amount\"\n                        format=\"C2\"\n                        width=\"150\"\n                        textAlign=\"Right\"\n                        headerTextAlign=\"Right\"\n                      ></e-column>\n                    </e-columns>\n                  </ejs-grid>\n                </section>\n                <ng-template #emptyTrend\n                  ><div class=\"reporting-empty\">\n                    No monthly donation data is available.\n                  </div></ng-template\n                >\n              </ng-container>\n\n              <ng-template #premiumDashboard>\n                <ng-container\n                  *ngIf=\"dashboardMode() === 2 && canViewCrm(); else operationalDashboard\"\n                >\n                  <form\n                    class=\"main-filter-tab section-tab-block reporting-filter\"\n                    [formGroup]=\"filterForm\"\n                    (ngSubmit)=\"applyFilters()\"\n                  >\n                    <div class=\"row w-100 m-0\">\n                      <div class=\"col-12\">\n                        <h2>\n                          {{\n                            crmReport() === 'summary'\n                              ? 'Email Overview'\n                              : crmReport() === 'inner'\n                                ? 'Engagement Activity'\n                                : 'Revenue Impact'\n                          }}\n                        </h2>\n                        <h4 class=\"sub-title mb-3\">Filter</h4>\n                      </div>\n                      <div\n                        class=\"col-md-6 col-12\"\n                        *ngIf=\"crmReport() !== 'summary' && !sampleData()\"\n                      >\n                        <label class=\"form-lable-update\" for=\"crm-campaigns\">Campaign</label>\n                        <ejs-multiselect\n                          id=\"crm-campaigns\"\n                          [dataSource]=\"campaigns()\"\n                          [fields]=\"campaignFields\"\n                          mode=\"CheckBox\"\n                          [showSelectAll]=\"true\"\n                          [showDropDownIcon]=\"true\"\n                          [allowFiltering]=\"true\"\n                          formControlName=\"campaigns\"\n                          placeholder=\"Select Campaign\"\n                        ></ejs-multiselect>\n                      </div>\n                      <div class=\"col-md-6 col-12\">\n                        <label class=\"form-lable-update\" for=\"mail-date-range\">Date Range</label>\n                        <ejs-daterangepicker\n                          id=\"mail-date-range\"\n                          formControlName=\"dateRange\"\n                          [strictMode]=\"true\"\n                          format=\"MM/dd/yyyy\"\n                        ></ejs-daterangepicker>\n                      </div>\n                      <div class=\"col-md-6 col-12\">\n                        <button\n                          ejs-button\n                          type=\"submit\"\n                          class=\"btn custom-btn\"\n                          [disabled]=\"loading()\"\n                        >\n                          Apply\n                        </button>\n                      </div>\n                    </div>\n                  </form>\n                  <section\n                    class=\"section-tab-block reporting-dashboard-section\"\n                    *ngIf=\"crmReport() === 'summary'; else crmDetails\"\n                  >\n                    <h2>Mail Summary</h2>\n                    <p *ngIf=\"sampleData()\" role=\"status\">Sample data</p>\n                    <ejs-accumulationchart\n                      *ngIf=\"mailSummary().length; else emptyMail\"\n                      [tooltip]=\"mailChartTooltip\"\n                      [legendSettings]=\"{ visible: false }\"\n                    >\n                      <e-accumulation-series-collection>\n                        <e-accumulation-series\n                          [dataSource]=\"mailSummary()\"\n                          xName=\"mailType\"\n                          yName=\"mailCount\"\n                          [dataLabel]=\"mailChartLabels\"\n                        ></e-accumulation-series>\n                      </e-accumulation-series-collection>\n                    </ejs-accumulationchart>\n                    <ng-template #emptyMail\n                      ><p role=\"status\">\n                        {{\n                          loading()\n                            ? 'Loading data...'\n                            : statusMessage()\n                              ? 'Report unavailable.'\n                              : 'No Data Found'\n                        }}\n                      </p></ng-template\n                    >\n                  </section>\n                  <ng-template #crmDetails>\n                    <ng-container *ngIf=\"crmReport() === 'inner'; else revenueImpact\">\n                      <p *ngIf=\"loading()\" role=\"status\">Loading engagement reports...</p>\n                      <p *ngIf=\"sampleData()\" role=\"status\">Sample data</p>\n                      <section\n                        *ngFor=\"let group of engagementGroups\"\n                        class=\"section-tab-block reporting-dashboard-section\"\n                      >\n                        <h2>{{ group.title }}</h2>\n                        <div class=\"row w-100 m-0\">\n                          <div\n                            *ngFor=\"let card of group.cards\"\n                            class=\"col-lg-3 col-sm-6 col-12 mb-2\"\n                          >\n                            <div class=\"report-card-donation dataViewCard\" [ngClass]=\"group.tone\">\n                              <div class=\"card-donation-box align-content-center\">\n                                <i [class]=\"group.icon\" aria-hidden=\"true\"></i>\n                                <p class=\"money-tlt-rc mb-2\">\n                                  {{ engagementValue(card.report, card.field, card.currency) }}\n                                </p>\n                                <h3 class=\"titlecard-donation\">\n                                  {{ card.label }}\n                                </h3>\n                                <p *ngIf=\"engagementResults()[card.report]?.failed\" role=\"alert\">\n                                  Unable to load.\n                                </p>\n                              </div>\n                            </div>\n                          </div>\n                        </div>\n                      </section>\n                      <section class=\"section-tab-block reporting-dashboard-section\">\n                        <h2>Trend Analysis</h2>\n                        <ejs-dropdownlist\n                          *ngIf=\"!sampleData()\"\n                          [dataSource]=\"trendOptions\"\n                          [fields]=\"trendFields\"\n                          [value]=\"trendMonths()\"\n                          (change)=\"selectTrendMonths($event)\"\n                          aria-label=\"Trend analysis period\"\n                        ></ejs-dropdownlist>\n                      </section>\n                      <section\n                        *ngFor=\"let chart of engagementCharts\"\n                        class=\"section-tab-block reporting-dashboard-section\"\n                      >\n                        <h2>{{ chart.title }}</h2>\n                        <ejs-chart\n                          *ngIf=\"engagementTrend(chart.report).length; else emptyEngagementTrend\"\n                          [primaryXAxis]=\"revenueDateAxis\"\n                          [primaryYAxis]=\"revenueAmountAxis\"\n                          [tooltip]=\"percentageTooltip\"\n                          [title]=\"chart.title\"\n                        >\n                          <e-series-collection>\n                            <e-series\n                              [dataSource]=\"engagementTrend(chart.report)\"\n                              type=\"Column\"\n                              xName=\"deliveryDate\"\n                              [yName]=\"chart.field\"\n                              [name]=\"chart.title\"\n                            ></e-series>\n                          </e-series-collection>\n                        </ejs-chart>\n                        <ng-template #emptyEngagementTrend\n                          ><p role=\"status\">\n                            {{\n                              loading()\n                                ? 'Loading data...'\n                                : engagementResults()[chart.report]?.failed\n                                  ? 'Report\n                            unavailable.'\n                                  : 'No Data Found'\n                            }}\n                          </p></ng-template\n                        >\n                      </section>\n                      <section class=\"section-tab-block reporting-dashboard-section\">\n                        <h2>Total Email Fund Raised By Action Name</h2>\n                        <ejs-accumulationchart\n                          *ngIf=\"engagementActionFunds().length; else emptyActionFunds\"\n                          [tooltip]=\"revenueTooltip\"\n                          [legendSettings]=\"{ visible: false }\"\n                        >\n                          <e-accumulation-series-collection>\n                            <e-accumulation-series\n                              [dataSource]=\"engagementActionFunds()\"\n                              xName=\"actionname\"\n                              yName=\"totalfundraised\"\n                              [dataLabel]=\"{\n                                visible: true,\n                                position: 'Outside',\n                                name: 'actionname',\n                              }\"\n                            ></e-accumulation-series>\n                          </e-accumulation-series-collection>\n                        </ejs-accumulationchart>\n                        <ng-template #emptyActionFunds\n                          ><p role=\"status\">\n                            {{\n                              loading()\n                                ? 'Loading data...'\n                                : engagementResults()['actionFunds']?.failed\n                                  ? 'Report\n                            unavailable.'\n                                  : 'No Data Found'\n                            }}\n                          </p></ng-template\n                        >\n                      </section>\n                    </ng-container>\n                  </ng-template>\n                  <ng-template #revenueImpact>\n                    <section class=\"section-tab-block reporting-dashboard-section\">\n                      <h2>Revenue Impact</h2>\n                      <p *ngIf=\"sampleData()\" role=\"status\">Sample data</p>\n                      <ejs-chart\n                        *ngIf=\"rows().length; else emptyRevenue\"\n                        [primaryXAxis]=\"revenueDateAxis\"\n                        [primaryYAxis]=\"revenueAmountAxis\"\n                        [tooltip]=\"revenueTooltip\"\n                        title=\"Normal Donation and Email Fund By Date\"\n                      >\n                        <e-series-collection>\n                          <e-series\n                            [dataSource]=\"normalDonationTrend()\"\n                            type=\"SplineArea\"\n                            xName=\"transactiondate\"\n                            yName=\"giveamount\"\n                            name=\"Total Normal Donation\"\n                            fill=\"#f8dacd\"\n                            [border]=\"{ width: 2.5, color: '#e66c37' }\"\n                            [marker]=\"{ visible: true, width: 10, height: 10 }\"\n                          ></e-series>\n                          <e-series\n                            [dataSource]=\"emailDonationTrend()\"\n                            type=\"SplineArea\"\n                            xName=\"transactiondate\"\n                            yName=\"giveamount\"\n                            name=\"Email Fund\"\n                            fill=\"#c4c8e7\"\n                            [border]=\"{ width: 2.5, color: '#12239e' }\"\n                            [marker]=\"{ visible: true, width: 10, height: 10 }\"\n                          ></e-series>\n                        </e-series-collection>\n                      </ejs-chart>\n                      <ng-template #emptyRevenue\n                        ><p role=\"status\">\n                          {{\n                            loading()\n                              ? 'Loading data...'\n                              : statusMessage()\n                                ? 'Report unavailable.'\n                                : 'No Data Found'\n                          }}\n                        </p></ng-template\n                      >\n                    </section>\n                  </ng-template>\n                </ng-container>\n                <ng-template #operationalDashboard>\n                  <ng-container\n                    *ngIf=\"dashboardMode() === 1 && canViewOperational(); else lockedDashboard\"\n                  >\n                    <form\n                      class=\"main-filter-tab section-tab-block reporting-filter\"\n                      [formGroup]=\"filterForm\"\n                      (ngSubmit)=\"applyFilters()\"\n                    >\n                      <div class=\"row w-100 m-0\">\n                        <div class=\"col-12\">\n                          <h4 class=\"sub-title mb-3\">Filter</h4>\n                        </div>\n                        <div\n                          class=\"col-lg-6 col-12\"\n                          *ngIf=\"\n                            operationalReport() === 'donoractivity' ||\n                            operationalReport() === 'segmentation'\n                          \"\n                        >\n                          <label class=\"form-lable-update\" for=\"operational-campaigns\"\n                            >Campaign</label\n                          >\n                          <ejs-multiselect\n                            id=\"operational-campaigns\"\n                            [dataSource]=\"campaigns()\"\n                            [fields]=\"campaignFields\"\n                            mode=\"CheckBox\"\n                            [showDropDownIcon]=\"true\"\n                            [showSelectAll]=\"true\"\n                            [allowFiltering]=\"true\"\n                            formControlName=\"campaigns\"\n                            placeholder=\"Select Campaign\"\n                          ></ejs-multiselect>\n                        </div>\n                        <div class=\"col-lg-6 col-12\" *ngIf=\"operationalReport() === 'promocodes'\">\n                          <label class=\"form-lable-update\" for=\"report-channels\">Channel</label>\n                          <ejs-multiselect\n                            id=\"report-channels\"\n                            [dataSource]=\"reportChannels\"\n                            [fields]=\"trendFields\"\n                            mode=\"CheckBox\"\n                            [showSelectAll]=\"true\"\n                            [showDropDownIcon]=\"true\"\n                            formControlName=\"channels\"\n                          ></ejs-multiselect>\n                        </div>\n                        <div class=\"col-lg-4 col-12\">\n                          <label class=\"form-lable-update\" for=\"operational-date-range\"\n                            >Date Range</label\n                          >\n                          <ejs-daterangepicker\n                            id=\"operational-date-range\"\n                            formControlName=\"dateRange\"\n                            [strictMode]=\"true\"\n                            format=\"MM/dd/yyyy\"\n                          ></ejs-daterangepicker>\n                        </div>\n                        <div class=\"col-lg-2 col-12\">\n                          <button\n                            ejs-button\n                            type=\"submit\"\n                            class=\"btn custom-btn\"\n                            [disabled]=\"loading()\"\n                          >\n                            Apply\n                          </button>\n                        </div>\n                      </div>\n                    </form>\n                    <section\n                      class=\"reporting-dashboard-section\"\n                      *ngIf=\"\n                        operationalReport() === 'donoractivity' ||\n                        operationalReport() === 'channelactivity'\n                      \"\n                    >\n                      <h2>\n                        {{\n                          operationalReport() === 'donoractivity'\n                            ? 'Donor\n                        Campaign Participation'\n                            : 'Intake Revenue By Channel'\n                        }}\n                      </h2>\n                      <p *ngIf=\"sampleData()\" role=\"status\">Sample data</p>\n                      <app-search\n                        *ngIf=\"operationalReport() === 'donoractivity'\"\n                        [grid]=\"operationalGrid\"\n                        [isFromReport]=\"true\"\n                        [isForPayType]=\"true\"\n                        [hideExportButon]=\"true\"\n                        (selectPayType)=\"selectPayType($event)\"\n                      ></app-search>\n                      <app-search\n                        *ngIf=\"operationalReport() === 'channelactivity'\"\n                        [grid]=\"operationalGrid\"\n                        [isFromReport]=\"true\"\n                        [isForChannelFilter]=\"true\"\n                        exportFileName=\"Intake Revenue By Channel.xlsx\"\n                        (selectChannel)=\"selectChannel($event)\"\n                      ></app-search>\n                      <p *ngIf=\"loading()\" role=\"status\">Loading report data...</p>\n                      <button\n                        ejs-button\n                        *ngIf=\"selectedParticipationGroup() !== null\"\n                        type=\"button\"\n                        class=\"btn custom-btn lightBtn\"\n                        (click)=\"selectedParticipationGroup.set(null)\"\n                      >\n                        Back to all groups\n                      </button>\n                      <ejs-accumulationchart\n                        *ngIf=\"participationChart().length\"\n                        [tooltip]=\"revenueTooltip\"\n                        [title]=\"\n                          selectedParticipationGroup() === null ? 'Donation Amount' : 'Top 5 Donors'\n                        \"\n                        [legendSettings]=\"{ visible: false }\"\n                        (pointClick)=\"selectParticipationPoint($event)\"\n                      >\n                        <e-accumulation-series-collection\n                          ><e-accumulation-series\n                            [dataSource]=\"participationChart()\"\n                            xName=\"label\"\n                            yName=\"amount\"\n                            [dataLabel]=\"{ visible: true, position: 'Outside', name: 'label' }\"\n                          ></e-accumulation-series\n                        ></e-accumulation-series-collection>\n                      </ejs-accumulationchart>\n                      <div\n                        *ngIf=\"selectedParticipationGroup() === null\"\n                        class=\"reporting-drilldown-buttons\"\n                        aria-label=\"View donors by group\"\n                      >\n                        <button\n                          ejs-button\n                          *ngFor=\"let group of participationGroups()\"\n                          type=\"button\"\n                          class=\"btn custom-btn lightBtn\"\n                          (click)=\"selectedParticipationGroup.set(group.key)\"\n                        >\n                          View donors: {{ group.label }}\n                        </button>\n                      </div>\n                      <div class=\"table-responsive table-shield-box\">\n                        <ejs-grid\n                          #operationalGrid\n                          [dataSource]=\"participationRows()\"\n                          [columns]=\"operationalGridColumns()\"\n                          class=\"campaign-sync-grid table table-striped table-bordered\"\n                          [allowSorting]=\"true\"\n                          [allowPaging]=\"true\"\n                          [pageSettings]=\"pageSettings\"\n                          [allowSelection]=\"false\"\n                          [enableHover]=\"false\"\n                          [allowExcelExport]=\"true\"\n                        >\n                        </ejs-grid>\n                      </div>\n                    </section>\n                    <app-operational-reports\n                      [report]=\"operationalReport()\"\n                      [criteria]=\"operationalCriteria()\"\n                      [sampleData]=\"sampleData()\"\n                    ></app-operational-reports>\n                  </ng-container>\n                  <ng-template #lockedDashboard>\n                    <section class=\"reporting-premium-panel\">\n                      <img\n                        [src]=\"\n                          dashboardMode() === 1\n                            ? '/assets/images/new-ui-image/dashboard.png'\n                            : '/assets/images/new-ui-image/organization-img.png'\n                        \"\n                        alt=\"\"\n                        aria-hidden=\"true\"\n                      />\n                      <h2>\n                        {{\n                          dashboardMode() === 1\n                            ? 'Operational Insights'\n                            : 'CRM\n                        Overview'\n                        }}\n                      </h2>\n                      <p>\n                        {{\n                          sampleData()\n                            ? 'Sample dashboard data is enabled for\n                        preview.'\n                            : 'This dashboard is available with a paid\n                        subscription.'\n                        }}\n                      </p>\n                      <button\n                        ejs-button\n                        type=\"button\"\n                        class=\"btn custom-btn crm-purple-btn\"\n                        (click)=\"setSampleData(true)\"\n                        *ngIf=\"!sampleData()\"\n                      >\n                        View Sample Report\n                      </button>\n                    </section>\n                  </ng-template>\n                </ng-template>\n              </ng-template>\n            </ng-container>\n\n            <ng-template #detailReport>\n              <div class=\"reporting-detail-header\">\n                <h2>{{ activeLabel() }}</h2>\n                <button\n                  ejs-button\n                  type=\"button\"\n                  class=\"btn custom-btn crm-purple-btn py-2\"\n                  (click)=\"exportExcel()\"\n                  [disabled]=\"!rows().length\"\n                >\n                  Export Excel\n                </button>\n              </div>\n\n              <div class=\"crm-data-imp-box bg-light p-3 border-solid\">\n                <form\n                  class=\"main-filter-tab section-tab-block reporting-filter\"\n                  [formGroup]=\"filterForm\"\n                  (ngSubmit)=\"applyFilters()\"\n                  *ngIf=\"activeTab() !== 'newdonorlist'\"\n                >\n                  <div class=\"row w-100 m-0\">\n                    <div class=\"col-12\">\n                      <h4 class=\"sub-title mb-3\">Filter</h4>\n                    </div>\n                    <div class=\"col-lg-6 col-md-6 col-12\" *ngIf=\"activeTab() === 'campaignsummary'\">\n                      <label class=\"form-lable-update\"><b>Campaign</b></label>\n                      <ejs-dropdownlist\n                        [dataSource]=\"campaigns()\"\n                        [fields]=\"campaignFields\"\n                        formControlName=\"campaign\"\n                        placeholder=\"Select Campaign\"\n                      ></ejs-dropdownlist>\n                    </div>\n                    <div class=\"col-lg-6 col-md-6 col-12\" *ngIf=\"activeTab() === 'donorsummary'\">\n                      <label class=\"form-lable-update\"><b>Campaign</b></label>\n                      <ejs-multiselect\n                        [dataSource]=\"campaigns()\"\n                        [fields]=\"campaignFields\"\n                        mode=\"CheckBox\"\n                        [showDropDownIcon]=\"true\"\n                        [showSelectAll]=\"true\"\n                        [allowFiltering]=\"true\"\n                        formControlName=\"campaigns\"\n                        placeholder=\"Search Campaign\"\n                      ></ejs-multiselect>\n                    </div>\n                    <div class=\"col-lg-4 col-md-4 col-12\">\n                      <label class=\"form-lable-update\"><b>Date Range</b></label>\n                      <ejs-daterangepicker\n                        formControlName=\"dateRange\"\n                        [firstDayOfWeek]=\"1\"\n                        format=\"MM/dd/yyyy\"\n                        strictMode=\"true\"\n                        placeholder=\"Select a range\"\n                      ></ejs-daterangepicker>\n                    </div>\n                    <div class=\"col-lg-2 col-md-2 col-12 align-self-end\">\n                      <button\n                        ejs-button\n                        type=\"submit\"\n                        class=\"btn custom-btn addstoreBtn py-2 reporting-apply-btn\"\n                        [disabled]=\"loading()\"\n                      >\n                        Apply\n                      </button>\n                    </div>\n                  </div>\n                </form>\n\n                <section\n                  class=\"reporting-dashboard-section\"\n                  *ngIf=\"activeTab() === 'campaignsummary'\"\n                >\n                  <h2>Donation Summary</h2>\n                  <div class=\"reporting-donation-grid\">\n                    <article\n                      *ngFor=\"let card of donationCards()\"\n                      class=\"reporting-donation-card\"\n                      [ngClass]=\"card.tone\"\n                    >\n                      <span class=\"reporting-card-icon\" aria-hidden=\"true\"\n                        ><i [class]=\"card.icon\" aria-hidden=\"true\"></i></span\n                      ><strong>{{ card.value | currency: 'USD' }}</strong>\n                      <h3>{{ card.label }}</h3>\n                      <p>\n                        <b>{{ card.count }} gifts</b>\n                      </p>\n                    </article>\n                  </div>\n                </section>\n\n                <div class=\"tabel-data table-preview-box bg-transparent mt-3 px-2\">\n                  <h3 class=\"reporting-grid-title\" *ngIf=\"activeTab() === 'newdonorlist'\">\n                    Transactions from New Donors\n                  </h3>\n                  <div\n                    class=\"table-top-btns d-flex justify-content-start flex-wrap event-list-toolbar\"\n                  >\n                    <app-search\n                      *ngIf=\"activeTab() === 'donorsummary'; else standardSearch\"\n                      [grid]=\"grid\"\n                      [isFromReport]=\"true\"\n                      [isForPayType]=\"true\"\n                      [hideExportButon]=\"true\"\n                      (selectPayType)=\"selectPayType($event)\"\n                    ></app-search>\n                    <ng-template #standardSearch>\n                      <label class=\"campaign-search web-search-box\">\n                        <span class=\"sr-only\">Search {{ activeLabel() }}</span>\n                        <ejs-textbox\n                          class=\"searchtext\"\n                          type=\"text\"\n                          [placeholder]=\"'Search ' + activeLabel() + '\u2026'\"\n                          (input)=\"search($any($event.event))\"\n                          [showClearButton]=\"true\"\n                        ></ejs-textbox>\n                        <span aria-hidden=\"true\"></span>\n                      </label>\n                    </ng-template>\n                  </div>\n\n                  <div class=\"reporting-loading\" *ngIf=\"loading()\">Loading report data...</div>\n                  <div class=\"table-responsive table-shield-box\" *ngIf=\"!loading()\">\n                    <ejs-grid\n                      #grid\n                      id=\"Grid\"\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"filteredRows()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                      [allowExcelExport]=\"true\"\n                      [columns]=\"reportGridColumns()\"\n                      [sortSettings]=\"reportDefaultSort()\"\n                      [aggregates]=\"reportGridAggregates()\"\n                    >\n                    </ejs-grid>\n                  </div>\n                </div>\n\n                <section class=\"reporting-dashboard-section\" *ngIf=\"activeTab() === 'newdonorlist'\">\n                  <h2>New Donors Monthly Trend</h2>\n                  <ejs-chart\n                    *ngIf=\"newDonorTrend().length; else noNewDonorTrend\"\n                    [primaryXAxis]=\"newDonorAxis\"\n                    [primaryYAxis]=\"revenueAmountAxis\"\n                    [tooltip]=\"mailChartTooltip\"\n                  >\n                    <e-series-collection\n                      ><e-series\n                        [dataSource]=\"newDonorTrend()\"\n                        type=\"Spline\"\n                        xName=\"label\"\n                        yName=\"total\"\n                        name=\"New Donors\"\n                        [width]=\"2\"\n                        [marker]=\"{ visible: true, width: 10, height: 10 }\"\n                      ></e-series\n                    ></e-series-collection>\n                  </ejs-chart>\n                  <ng-template #noNewDonorTrend\n                    ><p role=\"status\">\n                      {{\n                        newDonorTrendLoading()\n                          ? 'Loading data...'\n                          : newDonorTrendError()\n                            ? 'Unable to load new donor trend.'\n                            : 'No Data Found'\n                      }}\n                    </p></ng-template\n                  >\n                </section>\n              </div>\n            </ng-template>\n          </div>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n@if (guideVisible()) {\n  <app-guide-dialog heading=\"Guide Me \u2014 Reporting\" [topics]=\"guideTopics\" (closed)=\"closeGuide()\" />\n}\n", styles: [":host {\n  display: block;\n  --green-color: #0db95d;\n  --pink-color: #f7545f;\n  --blue-color: #4e7d98;\n  --voilet-color: #502488;\n  --dark-color: #000000;\n  --bg-light: #fafafa;\n}\n\n.reporting-guide-button {\n  border: 0;\n  padding: 0;\n  background: transparent;\n  box-shadow: none;\n}\n\n.reporting-admin-page .campaign-sync-grid.e-grid {\n  min-width: 0;\n  width: 100%;\n}\n.reporting-help h2,\n.reporting-help h3 {\n  color: #502488;\n}\n.reporting-help-video {\n  display: block;\n  width: 100%;\n  height: 300px;\n  border: 0;\n  margin-top: 1rem;\n}\n\n/* Scoped CRM card styling from Web's assets/css/newstyle.css. */\n.dataViewCard .card-donation-box {\n  background: var(--bg-light);\n  padding: 20px;\n  border-radius: 6px;\n}\n.dataViewCard i {\n  font-size: clamp(1rem, 0.375rem + 2vw, 1.5rem);\n}\n.dataViewCard .money-tlt-rc {\n  font-size: clamp(1.25rem, 0.4688rem + 2.5vw, 1.875rem);\n  font-weight: 600;\n}\n.dataViewCard .titlecard-donation {\n  text-transform: capitalize;\n  font-weight: 600;\n  color: var(--dark-color);\n  font-size: 1rem;\n}\n.dataViewCard.greenOne .card-donation-box {\n  background: #75d7a329;\n  color: var(--green-color);\n}\n.dataViewCard.pinkOne .card-donation-box {\n  background: #ffbfc436;\n  color: var(--pink-color);\n}\n.dataViewCard.blueOne .card-donation-box {\n  background: #75aad729;\n  color: var(--blue-color);\n}\n.dataViewCard.voiletOne .card-donation-box {\n  background: #50248814;\n  color: var(--voilet-color);\n}\n.dataViewCard .titlecard-donation {\n  color: inherit;\n}\nejs-chart,\nejs-accumulationchart {\n  display: block;\n  max-width: 100%;\n  min-width: 0;\n}\n"] }]
    }], null, { grid: [{
            type: ViewChild,
            args: ['grid']
        }], dashboardGrid: [{
            type: ViewChild,
            args: ['dashboardGrid']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ReportingPage, { className: "ReportingPage", filePath: "src/app/features/reporting/reporting.page.ts", lineNumber: 123 }); })();
function normalizeCampaigns(campaigns) {
    const seen = new Set();
    return campaigns
        .map((campaign) => ({
        ...campaign,
        qrcode_id: stringValue(campaign.qrcode_id ?? campaign.campaign_id ?? campaign.id),
        campaign: stringValue(campaign.campaign ?? campaign.name),
    }))
        .filter((campaign) => {
        const id = stringValue(campaign.qrcode_id);
        if (!id || seen.has(id))
            return false;
        seen.add(id);
        return true;
    });
}
function startOfYear() {
    const now = new Date();
    return new Date(now.getFullYear(), 0, 1);
}
function toSqlDate(date) {
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}
function formatDate(value) {
    if (!value)
        return '';
    const date = parseReportDate(value);
    return Number.isNaN(date.getTime()) ? stringValue(value) : date.toLocaleDateString('en-US');
}
function parseReportDate(value) {
    // SQL DATE values are calendar days, not UTC instants (which shift in western time zones).
    const text = String(value);
    const calendarDay = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
    return calendarDay
        ? new Date(Number(calendarDay[1]), Number(calendarDay[2]) - 1, Number(calendarDay[3]))
        : new Date(text);
}
function numberValue(value) {
    const parsed = Number(value ?? 0);
    return Number.isFinite(parsed) ? parsed : 0;
}
function stringValue(value) {
    return typeof value === 'string' ? value : value == null ? '' : String(value);
}
function sql(value) {
    return stringValue(value).replaceAll("'", "''");
}
function isNumeric(value) {
    return value !== null && value !== '' && Number.isFinite(Number(value));
}
function capitalize(value) {
    return value ? `${value.charAt(0).toUpperCase()}${value.slice(1).toLowerCase()}` : '';
}
function sum(rows, field) {
    return rows.reduce((total, row) => total + numberValue(row[field]), 0);
}
function donationCards(rows) {
    const byType = (type) => rows.filter((row) => stringValue(row['payType']).toLowerCase().includes(type));
    const oneTime = byType('onetime');
    const recurring = byType('recurring');
    const pledge = byType('pledge');
    return [
        {
            label: 'Donation Received',
            value: sum(rows, 'amount'),
            count: rows.length,
            icon: 'bi bi-patch-check-fill',
            tone: 'is-total',
            note: '',
        },
        {
            label: 'One Time Donation',
            value: sum(oneTime, 'amount'),
            count: oneTime.length,
            icon: 'bi bi-1-circle-fill',
            tone: 'is-onetime',
            note: '',
        },
        {
            label: 'Recurring Donation',
            value: sum(recurring, 'amount'),
            count: recurring.length,
            icon: 'bi bi-arrow-clockwise',
            tone: 'is-recurring',
            note: '',
        },
        {
            label: 'Pledge Donation',
            value: sum(pledge, 'amount'),
            count: pledge.length,
            icon: 'bi bi-person-hearts',
            tone: 'is-pledge',
            note: '',
        },
    ];
}
function trendRows(rows, range) {
    const totals = new Map();
    if (!rows.length)
        return [];
    if (range.length === 2) {
        const month = new Date(range[0].getFullYear(), range[0].getMonth(), 1);
        while (month <= range[1]) {
            totals.set(`${month.getFullYear()}-${month.getMonth()}`, {
                date: new Date(month),
                total: 0,
            });
            month.setMonth(month.getMonth() + 1);
        }
    }
    for (const row of rows) {
        const date = new Date(stringValue(row['transactionDateStr']));
        if (Number.isNaN(date.getTime()))
            continue;
        const key = `${date.getFullYear()}-${date.getMonth()}`;
        const current = totals.get(key) ?? {
            date: new Date(date.getFullYear(), date.getMonth(), 1),
            total: 0,
        };
        current.total += numberValue(row['amount']);
        totals.set(key, current);
    }
    const values = [...totals.values()].sort((a, b) => a.date.getTime() - b.date.getTime());
    const max = Math.max(1, ...values.map((value) => value.total));
    return values.map((value) => ({
        label: value.date.toLocaleDateString('en-US', {
            month: 'short',
            year: '2-digit',
        }),
        total: value.total,
        percent: Math.max(6, Math.round((value.total / max) * 100)),
    }));
}
function campaignRows(rows) {
    const campaigns = new Map();
    for (const row of rows) {
        const campaign = stringValue(row['campaignName']) || 'Unassigned';
        const campaignId = stringValue(row['campaignId']);
        const current = campaigns.get(campaignId) ?? {
            campaignId,
            campaign,
            gifts: 0,
            donors: new Set(),
            amount: 0,
            fees: 0,
        };
        current.gifts += 1;
        const donor = stringValue(row['email'] || row['donorName']);
        if (donor)
            current.donors.add(donor);
        current.amount += numberValue(row['amount']);
        current.fees += numberValue(row['applicationfeeamt']);
        campaigns.set(campaignId, current);
    }
    return [...campaigns.values()].map((row) => ({
        campaignId: row.campaignId,
        campaign: row.campaign,
        gifts: row.gifts,
        donors: row.donors.size,
        amount: row.amount,
        fees: row.fees,
        net: row.amount - row.fees,
    }));
}
function isReportTab(value) {
    return ['overview', 'campaignsummary', 'donorsummary', 'newdonorlist'].includes(stringValue(value));
}
