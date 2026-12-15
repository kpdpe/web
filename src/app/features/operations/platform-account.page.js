import { Component, ViewChild, computed, effect, inject, signal, untracked } from '@angular/core';
import { DatePipe, DecimalPipe, NgTemplateOutlet, TitleCasePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { map, tap } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DateRangePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { ExcelExportService, GridModule, SortService } from '@syncfusion/ej2-angular-grids';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AccumulationChartModule, AccumulationLegendService, PieSeriesService, AccumulationTooltipService } from '@syncfusion/ej2-angular-charts';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { ManagementBannerComponent } from '../../shared/layout/management-banner.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { organizationDate } from '../../shared/ui/organization-date';
import { OperationsService } from './operations.service';
import { OperationsFilterBarComponent } from './operations-filter-bar.component';
import { PlatformRecordsState } from './platform-records-state';
import { accountAttention, onboardingLabel } from './platform-account.model';
import { CHANNELS } from './platform-channel.model';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-calendars";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@syncfusion/ej2-angular-grids";
import * as i5 from "@syncfusion/ej2-angular-navigations";
import * as i6 from "@syncfusion/ej2-angular-charts";
const _c0 = ["accountsGrid"];
const _c1 = () => [];
const _c2 = () => ({ view: "attention", issue: "Tax-exempt verification needs review" });
const _c3 = () => ({ view: "attention", issue: "Account onboarding in progress" });
const _c4 = () => ({ visible: false });
const _c5 = () => ({ enable: true });
const _c6 = a0 => ({ view: "all", organization: a0 });
const _c7 = a0 => ({ organization: a0 });
const _c8 = a0 => ["/operations/crm", a0, "contacts"];
const _forTrack0 = ($index, $item) => $item.text;
const _forTrack1 = ($index, $item) => $item.kind;
const _forTrack2 = ($index, $item) => $item.label;
const _forTrack3 = ($index, $item) => $item.record_id;
const _forTrack4 = ($index, $item) => $item.path;
function PlatformAccountPage_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 10);
    i0.ɵɵtext(1, "Platform Account access is required.");
    i0.ɵɵelementEnd();
} }
function PlatformAccountPage_Conditional_11_For_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "e-tabitem", 12);
} if (rf & 2) {
    const tab_r3 = ctx.$implicit;
    i0.ɵɵproperty("header", tab_r3);
} }
function PlatformAccountPage_Conditional_11_Conditional_4_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 14);
    i0.ɵɵtext(1, "Loading account overview\u2026");
    i0.ɵɵelementEnd();
} }
function PlatformAccountPage_Conditional_11_Conditional_4_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 15);
    i0.ɵɵtext(1);
    i0.ɵɵelementStart(2, "button", 24);
    i0.ɵɵlistener("click", function PlatformAccountPage_Conditional_11_Conditional_4_Conditional_1_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.refreshOverview()); });
    i0.ɵɵtext(3, "Retry overview");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", ctx_r1.overviewError(), " ");
} }
function PlatformAccountPage_Conditional_11_Conditional_4_For_4_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 33);
    i0.ɵɵlistener("click", function PlatformAccountPage_Conditional_11_Conditional_4_For_4_Template_button_click_0_listener() { const card_r7 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.metric(card_r7.kind)); });
    i0.ɵɵelement(1, "span", 34);
    i0.ɵɵelementStart(2, "span")(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "number");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "span");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const card_r7 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("disabled", !ctx_r1.overview());
    i0.ɵɵadvance();
    i0.ɵɵclassMap(card_r7.icon);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(card_r7.value === undefined ? "\u2014" : i0.ɵɵpipeBind1(5, 5, card_r7.value));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(card_r7.label);
} }
function PlatformAccountPage_Conditional_11_Conditional_4_For_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p")(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "number");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const stage_r8 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, stage_r8.value));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", stage_r8.label);
} }
function PlatformAccountPage_Conditional_11_Conditional_4_ForEmpty_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Stage counts are unavailable.");
    i0.ɵɵelementEnd();
} }
function PlatformAccountPage_Conditional_11_Conditional_4_Conditional_31_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-accumulationchart", 35)(1, "e-accumulation-series-collection");
    i0.ɵɵelement(2, "e-accumulation-series", 37);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r9 = i0.ɵɵnextContext();
    i0.ɵɵproperty("legendSettings", i0.ɵɵpureFunction0(3, _c4))("tooltip", i0.ɵɵpureFunction0(4, _c5));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", data_r9.plans);
} }
function PlatformAccountPage_Conditional_11_Conditional_4_Conditional_31_For_5_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 38);
    i0.ɵɵlistener("click", function PlatformAccountPage_Conditional_11_Conditional_4_Conditional_31_For_5_Template_button_click_0_listener() { const plan_r11 = i0.ɵɵrestoreView(_r10).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.filterPlan(plan_r11.label)); });
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "titlecase");
    i0.ɵɵpipe(3, "number");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const plan_r11 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind1(2, 2, plan_r11.label), ": ", i0.ɵɵpipeBind1(3, 4, plan_r11.value));
} }
function PlatformAccountPage_Conditional_11_Conditional_4_Conditional_31_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, PlatformAccountPage_Conditional_11_Conditional_4_Conditional_31_Conditional_0_Template, 3, 5, "ejs-accumulationchart", 35);
    i0.ɵɵelementStart(1, "p");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "number");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(4, PlatformAccountPage_Conditional_11_Conditional_4_Conditional_31_For_5_Template, 4, 6, "button", 36, _forTrack2);
} if (rf & 2) {
    const data_r9 = ctx;
    i0.ɵɵconditional(data_r9.total ? 0 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind1(3, 2, data_r9.total), " accounts. Saved plan distribution includes unknown and legacy plans; it does not certify live billing status.");
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(data_r9.plans);
} }
function PlatformAccountPage_Conditional_11_Conditional_4_Conditional_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Plan counts are unavailable.");
    i0.ɵɵelementEnd();
} }
function PlatformAccountPage_Conditional_11_Conditional_4_For_40_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 39);
    i0.ɵɵlistener("click", function PlatformAccountPage_Conditional_11_Conditional_4_For_40_Template_button_click_0_listener() { const row_r13 = i0.ɵɵrestoreView(_r12).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.openDetails(row_r13)); });
    i0.ɵɵelementStart(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "span");
    i0.ɵɵtext(6, "Review account details ");
    i0.ɵɵelement(7, "span", 30);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const row_r13 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(row_r13.name || row_r13.record_id);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.issues(row_r13).join(" \u00B7 "));
} }
function PlatformAccountPage_Conditional_11_Conditional_4_ForEmpty_41_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.overview() ? "No actionable setup signals found." : "Account signals are unavailable.");
} }
function PlatformAccountPage_Conditional_11_Conditional_4_For_52_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div")(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "meter", 40);
    i0.ɵɵelementStart(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵpipe(6, "number");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const month_r14 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(month_r14.label);
    i0.ɵɵadvance();
    i0.ɵɵproperty("max", ctx_r1.trendMaximum())("value", month_r14.value);
    i0.ɵɵattribute("aria-label", month_r14.label + ": " + month_r14.value + " new accounts");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(6, 5, month_r14.value));
} }
function PlatformAccountPage_Conditional_11_Conditional_4_ForEmpty_53_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Creation history is unavailable.");
    i0.ɵɵelementEnd();
} }
function PlatformAccountPage_Conditional_11_Conditional_4_For_81_Template(rf, ctx) { if (rf & 1) {
    const _r15 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div")(1, "button", 38);
    i0.ɵɵlistener("click", function PlatformAccountPage_Conditional_11_Conditional_4_For_81_Template_button_click_1_listener() { const plan_r16 = i0.ɵɵrestoreView(_r15).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.filterPlan(plan_r16.label)); });
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "titlecase");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "meter", 40);
    i0.ɵɵelementStart(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "number");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const plan_r16 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 5, plan_r16.label));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("max", ctx_r1.overview()?.total || 1)("value", plan_r16.value);
    i0.ɵɵattribute("aria-label", plan_r16.label + ": " + plan_r16.value);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(7, 7, plan_r16.value));
} }
function PlatformAccountPage_Conditional_11_Conditional_4_ForEmpty_82_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Plan counts are unavailable.");
    i0.ɵɵelementEnd();
} }
function PlatformAccountPage_Conditional_11_Conditional_4_Conditional_83_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 18);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "date");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Reporting snapshot: ", i0.ɵɵpipeBind3(2, 1, ctx.as_of, "medium", "UTC"), " UTC.");
} }
function PlatformAccountPage_Conditional_11_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵconditionalCreate(0, PlatformAccountPage_Conditional_11_Conditional_4_Conditional_0_Template, 2, 0, "p", 14);
    i0.ɵɵconditionalCreate(1, PlatformAccountPage_Conditional_11_Conditional_4_Conditional_1_Template, 4, 1, "div", 15);
    i0.ɵɵelementStart(2, "div", 16);
    i0.ɵɵrepeaterCreate(3, PlatformAccountPage_Conditional_11_Conditional_4_For_4_Template, 8, 7, "button", 17, _forTrack1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p", 18);
    i0.ɵɵtext(6, "Active Accounts includes organizations with saved status \u201Cactivated\u201D or \u201Conboarded\u201D. This lifecycle count does not certify current payment readiness. Onboarding means saved status \u201Conboarding\u201D. Need Attention counts distinct accounts with recorded requirements or missing setup fields. Counts cover the reporting mirror for this environment.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 19)(8, "div", 20)(9, "div", 21)(10, "section", 13)(11, "h2", 22);
    i0.ɵɵtext(12, "Account Health");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "div", 23)(14, "p");
    i0.ɵɵtext(15, "Health classifications are not recorded. Review the setup and verification signals in Needs Attention.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "button", 24);
    i0.ɵɵlistener("click", function PlatformAccountPage_Conditional_11_Conditional_4_Template_button_click_16_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.metric("attention")); });
    i0.ɵɵtext(17, "Review account signals");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(18, "section", 13)(19, "h2", 22);
    i0.ɵɵtext(20, "Onboarding Pipeline");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "div", 23)(22, "p");
    i0.ɵɵtext(23, "Current saved stages; this is a snapshot, not a monthly transition history.");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(24, PlatformAccountPage_Conditional_11_Conditional_4_For_25_Template, 5, 4, "p", null, _forTrack2, false, PlatformAccountPage_Conditional_11_Conditional_4_ForEmpty_26_Template, 2, 0, "p");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(27, "section", 13)(28, "h2", 22);
    i0.ɵɵtext(29, "Subscription Plans");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "div", 23);
    i0.ɵɵconditionalCreate(31, PlatformAccountPage_Conditional_11_Conditional_4_Conditional_31_Template, 6, 4)(32, PlatformAccountPage_Conditional_11_Conditional_4_Conditional_32_Template, 2, 0, "p");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(33, "section", 13)(34, "h2", 22);
    i0.ɵɵtext(35, "Accounts Requiring Attention");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(36, "div", 23)(37, "p");
    i0.ɵɵtext(38, "Account signals are not support tickets. Assignment and resolution use Operations Support. Issue start times and owners are not recorded here.");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(39, PlatformAccountPage_Conditional_11_Conditional_4_For_40_Template, 8, 2, "button", 25, _forTrack3, false, PlatformAccountPage_Conditional_11_Conditional_4_ForEmpty_41_Template, 2, 1, "p");
    i0.ɵɵelementStart(42, "button", 24);
    i0.ɵɵlistener("click", function PlatformAccountPage_Conditional_11_Conditional_4_Template_button_click_42_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.metric("attention")); });
    i0.ɵɵtext(43, "View all accounts requiring attention");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(44, "section", 13)(45, "h2", 22);
    i0.ɵɵtext(46, "Account Trends");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(47, "div", 23)(48, "p");
    i0.ɵɵtext(49, "New accounts by creation month (UTC), last 12 months including the current partial month. Historical active-account counts are unavailable.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(50, "div", 26);
    i0.ɵɵrepeaterCreate(51, PlatformAccountPage_Conditional_11_Conditional_4_For_52_Template, 7, 7, "div", null, _forTrack2, false, PlatformAccountPage_Conditional_11_Conditional_4_ForEmpty_53_Template, 2, 0, "p");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(54, "aside", 27)(55, "section", 13)(56, "h2", 22);
    i0.ɵɵtext(57, "Quick Actions");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(58, "div", 28)(59, "a", 29);
    i0.ɵɵtext(60, "Review tax verification signals ");
    i0.ɵɵelement(61, "span", 30);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(62, "a", 29);
    i0.ɵɵtext(63, "Review onboarding ");
    i0.ɵɵelement(64, "span", 30);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(65, "a", 31);
    i0.ɵɵtext(66, "View support cases ");
    i0.ɵɵelement(67, "span", 30);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(68, "p");
    i0.ɵɵtext(69, "Payment-provider issues and organization creation remain in their authorized workflows.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(70, "section", 13)(71, "h2", 22);
    i0.ɵɵtext(72, "Recent Activity");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(73, "div", 23)(74, "p");
    i0.ɵɵtext(75, "A consolidated account lifecycle feed is not available. Account details retain saved timestamps and links to support activity.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(76, "section", 13)(77, "h2", 22);
    i0.ɵɵtext(78, "Top Plan Types");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(79, "div", 32);
    i0.ɵɵrepeaterCreate(80, PlatformAccountPage_Conditional_11_Conditional_4_For_81_Template, 8, 9, "div", null, _forTrack2, false, PlatformAccountPage_Conditional_11_Conditional_4_ForEmpty_82_Template, 2, 0, "p");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵconditionalCreate(83, PlatformAccountPage_Conditional_11_Conditional_4_Conditional_83_Template, 3, 5, "p", 18);
} if (rf & 2) {
    let tmp_7_0;
    let tmp_13_0;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵconditional(ctx_r1.overviewLoading() ? 0 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.overviewError() ? 1 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.cards());
    i0.ɵɵadvance(21);
    i0.ɵɵrepeater(ctx_r1.overview()?.stages ?? i0.ɵɵpureFunction0(10, _c1));
    i0.ɵɵadvance(7);
    i0.ɵɵconditional((tmp_7_0 = ctx_r1.overview()) ? 31 : 32, tmp_7_0);
    i0.ɵɵadvance(8);
    i0.ɵɵrepeater(ctx_r1.overview()?.attention_accounts ?? i0.ɵɵpureFunction0(11, _c1));
    i0.ɵɵadvance(12);
    i0.ɵɵrepeater(ctx_r1.overview()?.trends ?? i0.ɵɵpureFunction0(12, _c1));
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("queryParams", i0.ɵɵpureFunction0(13, _c2));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("queryParams", i0.ɵɵpureFunction0(14, _c3));
    i0.ɵɵadvance(18);
    i0.ɵɵrepeater(ctx_r1.overview()?.plans ?? i0.ɵɵpureFunction0(15, _c1));
    i0.ɵɵadvance(3);
    i0.ɵɵconditional((tmp_13_0 = ctx_r1.overview()) ? 83 : -1, tmp_13_0);
} }
function PlatformAccountPage_Conditional_11_Conditional_5_Conditional_17_Template(rf, ctx) { if (rf & 1) {
    const _r18 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label", 51);
    i0.ɵɵtext(1, "Issue type");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "ejs-dropdownlist", 52);
    i0.ɵɵlistener("change", function PlatformAccountPage_Conditional_11_Conditional_5_Conditional_17_Template_ejs_dropdownlist_change_2_listener($event) { i0.ɵɵrestoreView(_r18); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.issue.set($event.value || "")); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r1.issueOptions)("fields", ctx_r1.fields)("value", ctx_r1.issue());
} }
function PlatformAccountPage_Conditional_11_Conditional_5_Conditional_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 14);
    i0.ɵɵtext(1, "Loading account page\u2026");
    i0.ɵɵelementEnd();
} }
function PlatformAccountPage_Conditional_11_Conditional_5_Conditional_23_Template(rf, ctx) { if (rf & 1) {
    const _r19 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 15);
    i0.ɵɵtext(1);
    i0.ɵɵelementStart(2, "button", 24);
    i0.ɵɵlistener("click", function PlatformAccountPage_Conditional_11_Conditional_5_Conditional_23_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r19); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.state.load()); });
    i0.ɵɵtext(3, "Retry accounts");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", ctx_r1.state.error(), " ");
} }
function PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_ng_template_13_Template(rf, ctx) { if (rf & 1) {
    const _r21 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 38);
    i0.ɵɵlistener("click", function PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_ng_template_13_Template_button_click_0_listener() { const row_r22 = i0.ɵɵrestoreView(_r21).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.openDetails(row_r22)); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "small");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const row_r22 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", row_r22.name || "Incomplete organization profile");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(row_r22.record_id);
} }
function PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_ng_template_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
    i0.ɵɵpipe(1, "titlecase");
} if (rf & 2) {
    const row_r23 = ctx.$implicit;
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(1, 1, row_r23.status_state || "Unknown"));
} }
function PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_ng_template_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
    i0.ɵɵpipe(1, "titlecase");
} if (rf & 2) {
    const row_r24 = ctx.$implicit;
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(1, 1, row_r24.plan || "Not recorded"));
} }
function PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_ng_template_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const row_r25 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵtextInterpolate(ctx_r1.onboardingLabel(row_r25));
} }
function PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_ng_template_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const row_r26 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵtextInterpolate(ctx_r1.formatDate(row_r26.create_date, row_r26.time_zone));
} }
function PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_ng_template_29_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const row_r27 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵtextInterpolate(ctx_r1.formatDate(row_r27.updated_at, row_r27.time_zone));
} }
function PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_ng_template_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const row_r28 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵtextInterpolate(ctx_r1.issues(row_r28).join(" \u00B7 ") || "No setup checks");
} }
function PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_Template(rf, ctx) { if (rf & 1) {
    const _r20 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 13)(1, "h2", 22);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 53)(4, "span");
    i0.ɵɵtext(5);
    i0.ɵɵpipe(6, "number");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "button", 54);
    i0.ɵɵlistener("click", function PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r20); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.export()); });
    i0.ɵɵtext(8, " Export Current Page ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "ejs-grid", 55, 1);
    i0.ɵɵlistener("actionBegin", function PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_Template_ejs_grid_actionBegin_9_listener($event) { i0.ɵɵrestoreView(_r20); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.sort($event)); });
    i0.ɵɵelementStart(11, "e-columns")(12, "e-column", 56);
    i0.ɵɵtemplate(13, PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_ng_template_13_Template, 4, 2, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "e-column", 57);
    i0.ɵɵtemplate(16, PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_ng_template_16_Template, 2, 3, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(18, "e-column", 58);
    i0.ɵɵelementStart(19, "e-column", 59);
    i0.ɵɵtemplate(20, PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_ng_template_20_Template, 2, 3, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "e-column", 60);
    i0.ɵɵtemplate(23, PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_ng_template_23_Template, 1, 1, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "e-column", 61);
    i0.ɵɵtemplate(26, PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_ng_template_26_Template, 1, 1, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "e-column", 62);
    i0.ɵɵtemplate(29, PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_ng_template_29_Template, 1, 1, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(31, "e-column", 63);
    i0.ɵɵtemplate(32, PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_ng_template_32_Template, 1, 1, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(34, "nav", 64)(35, "button", 65);
    i0.ɵɵlistener("click", function PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_Template_button_click_35_listener() { i0.ɵɵrestoreView(_r20); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.apply(ctx_r1.page() - 1)); });
    i0.ɵɵtext(36, "Previous");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(37, "span");
    i0.ɵɵtext(38);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(39, "button", 65);
    i0.ɵɵlistener("click", function PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_Template_button_click_39_listener() { i0.ɵɵrestoreView(_r20); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.apply(ctx_r1.page() + 1)); });
    i0.ɵɵtext(40, "Next");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const accountsGrid_r29 = i0.ɵɵreference(10);
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.state.view() === 2 ? "Needs Attention" : "Organization Directory", " ");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind1(6, 15, ctx_r1.total()), " matching accounts");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", !ctx_r1.gridRows().length);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r1.gridRows())("allowPaging", false)("pageSettings", ctx_r1.pageSettings)("allowSorting", true)("sortSettings", ctx_r1.sorting)("allowExcelExport", true);
    i0.ɵɵadvance(16);
    i0.ɵɵproperty("sortComparer", ctx_r1.compareGridDates(accountsGrid_r29, "create_date"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("sortComparer", ctx_r1.compareGridDates(accountsGrid_r29, "updated_at"));
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("disabled", ctx_r1.page() <= 1 || ctx_r1.state.loading());
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("Page ", ctx_r1.page(), " of ", ctx_r1.pages());
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.page() >= ctx_r1.pages() || ctx_r1.state.loading());
} }
function PlatformAccountPage_Conditional_11_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    const _r17 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-operations-filter-bar", 41);
    i0.ɵɵlistener("searchChange", function PlatformAccountPage_Conditional_11_Conditional_5_Template_app_operations_filter_bar_searchChange_0_listener($event) { i0.ɵɵrestoreView(_r17); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.state.search.set($event)); })("resetFilters", function PlatformAccountPage_Conditional_11_Conditional_5_Template_app_operations_filter_bar_resetFilters_0_listener() { i0.ɵɵrestoreView(_r17); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.reset()); });
    i0.ɵɵelementStart(1, "div")(2, "label", 42);
    i0.ɵɵtext(3, "Status");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "ejs-dropdownlist", 43);
    i0.ɵɵlistener("change", function PlatformAccountPage_Conditional_11_Conditional_5_Template_ejs_dropdownlist_change_4_listener($event) { i0.ɵɵrestoreView(_r17); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.state.status.set($event.value || "")); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "div")(6, "label", 44);
    i0.ɵɵtext(7, "Plan");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "ejs-dropdownlist", 45);
    i0.ɵɵlistener("change", function PlatformAccountPage_Conditional_11_Conditional_5_Template_ejs_dropdownlist_change_8_listener($event) { i0.ɵɵrestoreView(_r17); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.plan.set($event.value || "")); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "div")(10, "label", 46);
    i0.ɵɵtext(11, "Onboarding");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "ejs-dropdownlist", 47);
    i0.ɵɵlistener("change", function PlatformAccountPage_Conditional_11_Conditional_5_Template_ejs_dropdownlist_change_12_listener($event) { i0.ɵɵrestoreView(_r17); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.onboarding.set($event.value || "")); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "div")(14, "label", 48);
    i0.ɵɵtext(15, "Created date range");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "ejs-daterangepicker", 49);
    i0.ɵɵlistener("change", function PlatformAccountPage_Conditional_11_Conditional_5_Template_ejs_daterangepicker_change_16_listener($event) { i0.ɵɵrestoreView(_r17); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.state.dateRange.set($event.value || null)); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(17, PlatformAccountPage_Conditional_11_Conditional_5_Conditional_17_Template, 3, 3);
    i0.ɵɵelementStart(18, "button", 50);
    i0.ɵɵlistener("click", function PlatformAccountPage_Conditional_11_Conditional_5_Template_button_click_18_listener() { i0.ɵɵrestoreView(_r17); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.apply()); });
    i0.ɵɵtext(19, "Apply Filters");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "p", 18);
    i0.ɵɵtext(21, " Dates use each organization's time zone, with UTC when unavailable. Onboarding reflects the saved account status; payment-provider verification is separate. ");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(22, PlatformAccountPage_Conditional_11_Conditional_5_Conditional_22_Template, 2, 0, "p", 14);
    i0.ɵɵconditionalCreate(23, PlatformAccountPage_Conditional_11_Conditional_5_Conditional_23_Template, 4, 1, "div", 15);
    i0.ɵɵconditionalCreate(24, PlatformAccountPage_Conditional_11_Conditional_5_Conditional_24_Template, 41, 17, "section", 13);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("search", ctx_r1.state.search());
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r1.statuses())("fields", ctx_r1.fields)("value", ctx_r1.state.status());
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r1.plans())("fields", ctx_r1.fields)("value", ctx_r1.plan());
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r1.onboardingOptions)("fields", ctx_r1.fields)("value", ctx_r1.onboarding());
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("value", ctx_r1.state.dateRange());
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.state.view() === 2 ? 17 : -1);
    i0.ɵɵadvance(5);
    i0.ɵɵconditional(ctx_r1.state.loading() ? 22 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.state.error() ? 23 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.state.ready() ? 24 : -1);
} }
function PlatformAccountPage_Conditional_11_Conditional_6_Conditional_3_ng_container_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function PlatformAccountPage_Conditional_11_Conditional_6_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, PlatformAccountPage_Conditional_11_Conditional_6_Conditional_3_ng_container_0_Template, 1, 0, "ng-container", 66);
} if (rf & 2) {
    i0.ɵɵnextContext(3);
    const details_r30 = i0.ɵɵreference(13);
    i0.ɵɵproperty("ngTemplateOutlet", details_r30);
} }
function PlatformAccountPage_Conditional_11_Conditional_6_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    const _r31 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 23)(1, "p");
    i0.ɵɵtext(2, "Select an organization to view its account details.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 24);
    i0.ɵɵlistener("click", function PlatformAccountPage_Conditional_11_Conditional_6_Conditional_4_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r31); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.selectView(1)); });
    i0.ɵɵtext(4, "Browse Accounts");
    i0.ɵɵelementEnd()();
} }
function PlatformAccountPage_Conditional_11_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 13)(1, "h2", 22);
    i0.ɵɵtext(2, "Account Details");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(3, PlatformAccountPage_Conditional_11_Conditional_6_Conditional_3_Template, 1, 1, "ng-container")(4, PlatformAccountPage_Conditional_11_Conditional_6_Conditional_4_Template, 5, 0, "div", 23);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.state.selected() || ctx_r1.state.detailError() || ctx_r1.state.detailLoading() ? 3 : 4);
} }
function PlatformAccountPage_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-tab", 11);
    i0.ɵɵlistener("selected", function PlatformAccountPage_Conditional_11_Template_ejs_tab_selected_0_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.selectView($event.selectedIndex)); });
    i0.ɵɵelementStart(1, "e-tabitems");
    i0.ɵɵrepeaterCreate(2, PlatformAccountPage_Conditional_11_For_3_Template, 1, 1, "e-tabitem", 12, _forTrack0);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(4, PlatformAccountPage_Conditional_11_Conditional_4_Template, 84, 16);
    i0.ɵɵconditionalCreate(5, PlatformAccountPage_Conditional_11_Conditional_5_Template, 25, 15);
    i0.ɵɵconditionalCreate(6, PlatformAccountPage_Conditional_11_Conditional_6_Template, 5, 1, "section", 13);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("selectedItem", ctx_r1.state.view());
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.tabs);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.state.view() === 0 ? 4 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.state.view() === 1 || ctx_r1.state.view() === 2 ? 5 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.state.view() === 3 ? 6 : -1);
} }
function PlatformAccountPage_ng_template_12_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 14);
    i0.ɵɵtext(1, "Loading account details\u2026");
    i0.ɵɵelementEnd();
} }
function PlatformAccountPage_ng_template_12_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 10);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.state.detailError());
} }
function PlatformAccountPage_ng_template_12_Conditional_2_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p")(1, "a", 69);
    i0.ɵɵtext(2, "Open Organization Workspace");
    i0.ɵɵelementEnd()();
} }
function PlatformAccountPage_ng_template_12_Conditional_2_Conditional_14_For_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "e-tabitem", 12);
} if (rf & 2) {
    const tab_r33 = ctx.$implicit;
    i0.ɵɵproperty("header", tab_r33);
} }
function PlatformAccountPage_ng_template_12_Conditional_2_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    const _r32 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-tab", 11);
    i0.ɵɵlistener("selected", function PlatformAccountPage_ng_template_12_Conditional_2_Conditional_14_Template_ejs_tab_selected_0_listener($event) { i0.ɵɵrestoreView(_r32); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.state.detailTab.set($event.selectedIndex)); });
    i0.ɵɵelementStart(1, "e-tabitems");
    i0.ɵɵrepeaterCreate(2, PlatformAccountPage_ng_template_12_Conditional_2_Conditional_14_For_3_Template, 1, 1, "e-tabitem", 12, _forTrack0);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("selectedItem", ctx_r1.state.detailTab());
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.detailTabs);
} }
function PlatformAccountPage_ng_template_12_Conditional_2_Case_15_For_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const issue_r34 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(issue_r34);
} }
function PlatformAccountPage_ng_template_12_Conditional_2_Case_15_ForEmpty_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "No setup or required-action checks.");
    i0.ɵɵelementEnd();
} }
function PlatformAccountPage_ng_template_12_Conditional_2_Case_15_Conditional_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const row_r35 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(row_r35.require_action_reason);
} }
function PlatformAccountPage_ng_template_12_Conditional_2_Case_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "dl", 70)(1, "dt");
    i0.ɵɵtext(2, "Contact email");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "dd");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "dt");
    i0.ɵɵtext(6, "Plan");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "dd");
    i0.ɵɵtext(8);
    i0.ɵɵpipe(9, "titlecase");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "dt");
    i0.ɵɵtext(11, "Onboarding");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "dd");
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "dt");
    i0.ɵɵtext(15, "Account manager");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "dd");
    i0.ɵɵtext(17, "Assignment not available");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(18, "h4");
    i0.ɵɵtext(19, "Next Actions");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(20, PlatformAccountPage_ng_template_12_Conditional_2_Case_15_For_21_Template, 2, 1, "p", null, i0.ɵɵrepeaterTrackByIdentity, false, PlatformAccountPage_ng_template_12_Conditional_2_Case_15_ForEmpty_22_Template, 2, 0, "p");
    i0.ɵɵconditionalCreate(23, PlatformAccountPage_ng_template_12_Conditional_2_Case_15_Conditional_23_Template, 2, 1, "p");
    i0.ɵɵelementStart(24, "a", 71);
    i0.ɵɵtext(25, "Review support and coordinate follow-up");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const row_r35 = i0.ɵɵnextContext();
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(row_r35.email || "Not recorded");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(9, 6, row_r35.plan || "Not recorded"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.onboardingLabel(row_r35));
    i0.ɵɵadvance(7);
    i0.ɵɵrepeater(ctx_r1.issues(row_r35));
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(row_r35.require_action_reason ? 23 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("queryParams", i0.ɵɵpureFunction1(8, _c6, row_r35.organization_id));
} }
function PlatformAccountPage_ng_template_12_Conditional_2_Case_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "dl", 70)(1, "dt");
    i0.ɵɵtext(2, "Legal name");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "dd");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "dt");
    i0.ɵɵtext(6, "Display name");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "dd");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "dt");
    i0.ɵɵtext(10, "Contact email");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "dd");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "dt");
    i0.ɵɵtext(14, "Phone");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "dd");
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "dt");
    i0.ɵɵtext(18, "Address");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "dd");
    i0.ɵɵtext(20);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "dt");
    i0.ɵɵtext(22, "Country");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "dd");
    i0.ɵɵtext(24);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "dt");
    i0.ɵɵtext(26, "Time zone");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "dd");
    i0.ɵɵtext(28);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "dt");
    i0.ɵɵtext(30, "Currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(31, "dd");
    i0.ɵɵtext(32);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(33, "p");
    i0.ɵɵtext(34, "Profile changes use the existing authorized organization workspace.");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const row_r35 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(row_r35.legal_name || "Not recorded");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(row_r35.name || "Not recorded");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(row_r35.email || "Not recorded");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(row_r35.phone || "Not recorded");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(row_r35.address || "Not recorded");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(row_r35.country || "Not recorded");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(row_r35.time_zone || "Not configured");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(row_r35.currency || "Not configured");
} }
function PlatformAccountPage_ng_template_12_Conditional_2_Case_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "dl", 70)(1, "dt");
    i0.ɵɵtext(2, "Organization profile");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "dd");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "dt");
    i0.ɵɵtext(6, "Contact email");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "dd");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "dt");
    i0.ɵɵtext(10, "Account onboarding");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "dd");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "dt");
    i0.ɵɵtext(14, "Tax verification");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "dd");
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(17, "p");
    i0.ɵɵtext(18, " Live payment-provider verification is not included in this account summary. Complete payment onboarding through the existing organization workflow. ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const row_r35 = i0.ɵɵnextContext();
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(row_r35.profile_available ? "Available" : "Incomplete");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(row_r35.email ? "Recorded" : "Missing");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.onboardingLabel(row_r35));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(row_r35.tax_verification_failed ? "Needs review" : "No failure recorded");
} }
function PlatformAccountPage_ng_template_12_Conditional_2_Case_18_Conditional_2_ng_template_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
    i0.ɵɵelementStart(1, "small");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const staff_r36 = ctx.$implicit;
    i0.ɵɵtextInterpolate2("", staff_r36.first_name, " ", staff_r36.last_name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(staff_r36.organization_staff_id);
} }
function PlatformAccountPage_ng_template_12_Conditional_2_Case_18_Conditional_2_ng_template_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const staff_r37 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(5);
    i0.ɵɵtextInterpolate(ctx_r1.permissions(staff_r37));
} }
function PlatformAccountPage_ng_template_12_Conditional_2_Case_18_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-grid", 72)(1, "e-columns")(2, "e-column", 73);
    i0.ɵɵtemplate(3, PlatformAccountPage_ng_template_12_Conditional_2_Case_18_Conditional_2_ng_template_3_Template, 3, 3, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(5, "e-column", 74);
    i0.ɵɵelementStart(6, "e-column", 75);
    i0.ɵɵtemplate(7, PlatformAccountPage_ng_template_12_Conditional_2_Case_18_Conditional_2_ng_template_7_Template, 1, 1, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const row_r35 = i0.ɵɵnextContext(2);
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("dataSource", row_r35.staff || i0.ɵɵpureFunction0(3, _c1))("allowPaging", true)("pageSettings", ctx_r1.pageSettings);
} }
function PlatformAccountPage_ng_template_12_Conditional_2_Case_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h4");
    i0.ɵɵtext(1, "Organization Staff");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(2, PlatformAccountPage_ng_template_12_Conditional_2_Case_18_Conditional_2_Template, 9, 4, "ejs-grid", 72);
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4, " Invitations, role changes, and recovery remain in the authorized staff-management workflow. ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(!ctx_r1.state.detailLoading() ? 2 : -1);
} }
function PlatformAccountPage_ng_template_12_Conditional_2_Case_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "dl", 70)(1, "dt");
    i0.ɵɵtext(2, "Plan");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "dd");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "titlecase");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "dt");
    i0.ɵɵtext(7, "Subscription status");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "dd");
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "titlecase");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "dt");
    i0.ɵɵtext(12, "Billing cycle");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "dd");
    i0.ɵɵtext(14);
    i0.ɵɵpipe(15, "titlecase");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "dt");
    i0.ɵɵtext(17, "Currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "dd");
    i0.ɵɵtext(19);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(20, "p");
    i0.ɵɵtext(21, " Invoices, renewal dates, payment methods, and billing changes remain in the existing organization billing workflow. ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const row_r35 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 4, row_r35.plan || "Not recorded"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(10, 6, row_r35.subscription_status || "Not recorded"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(15, 8, row_r35.billing_cycle || "Not recorded"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(row_r35.currency || "Not configured");
} }
function PlatformAccountPage_ng_template_12_Conditional_2_Case_20_For_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p")(1, "a", 77);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const channel_r38 = ctx.$implicit;
    const row_r35 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", "/operations/" + channel_r38.path)("queryParams", i0.ɵɵpureFunction1(3, _c7, row_r35.organization_id));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(channel_r38.plural);
} }
function PlatformAccountPage_ng_template_12_Conditional_2_Case_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Open the Operations channel filtered to this organization.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "p")(3, "a", 76);
    i0.ɵɵtext(4, "Donations & Pledges");
    i0.ɵɵelementEnd()();
    i0.ɵɵrepeaterCreate(5, PlatformAccountPage_ng_template_12_Conditional_2_Case_20_For_6_Template, 3, 5, "p", null, _forTrack4);
} if (rf & 2) {
    const row_r35 = i0.ɵɵnextContext();
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("queryParams", i0.ɵɵpureFunction1(1, _c7, row_r35.organization_id));
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.channels);
} }
function PlatformAccountPage_ng_template_12_Conditional_2_Case_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p")(1, "a", 78);
    i0.ɵɵtext(2, "Open CRM Support");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4, " Reuse Operations Support for incident assignments, internal notes, and resolution work. Account-manager assignment and standalone follow-up tasks are not available in this view. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "a", 71);
    i0.ɵɵtext(6, "Open Organization Support");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const row_r35 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(2, _c8, row_r35.organization_id));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("queryParams", i0.ɵɵpureFunction1(4, _c6, row_r35.organization_id));
} }
function PlatformAccountPage_ng_template_12_Conditional_2_Case_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "dl", 70)(1, "dt");
    i0.ɵɵtext(2, "Account created");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "dd");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "dt");
    i0.ɵɵtext(6, "Account record updated");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "dd");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "p");
    i0.ɵɵtext(10, " Record timestamps are not a login history or administrative audit feed. Support incidents retain their own activity history. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "a", 71);
    i0.ɵɵtext(12, "Review Support Activity");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const row_r35 = i0.ɵɵnextContext();
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.formatDate(row_r35.create_date, row_r35.time_zone));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.formatDate(row_r35.updated_at, row_r35.time_zone));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("queryParams", i0.ɵɵpureFunction1(3, _c6, row_r35.organization_id));
} }
function PlatformAccountPage_ng_template_12_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 23)(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "titlecase");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 67)(7, "strong");
    i0.ɵɵtext(8, "Operating Context");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "p");
    i0.ɵɵtext(10, "Platform Operations \u00B7 Read-only account overview");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "p");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(13, PlatformAccountPage_ng_template_12_Conditional_2_Conditional_13_Template, 3, 0, "p");
    i0.ɵɵconditionalCreate(14, PlatformAccountPage_ng_template_12_Conditional_2_Conditional_14_Template, 4, 1, "ejs-tab", 68);
    i0.ɵɵconditionalCreate(15, PlatformAccountPage_ng_template_12_Conditional_2_Case_15_Template, 26, 10)(16, PlatformAccountPage_ng_template_12_Conditional_2_Case_16_Template, 35, 8)(17, PlatformAccountPage_ng_template_12_Conditional_2_Case_17_Template, 19, 4)(18, PlatformAccountPage_ng_template_12_Conditional_2_Case_18_Template, 5, 1)(19, PlatformAccountPage_ng_template_12_Conditional_2_Case_19_Template, 22, 10)(20, PlatformAccountPage_ng_template_12_Conditional_2_Case_20_Template, 7, 3)(21, PlatformAccountPage_ng_template_12_Conditional_2_Case_21_Template, 7, 6)(22, PlatformAccountPage_ng_template_12_Conditional_2_Case_22_Template, 13, 5);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    let tmp_9_0;
    const row_r35 = ctx;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(row_r35.name || "Incomplete organization profile");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", row_r35.record_id, " \u00B7 ", i0.ɵɵpipeBind1(5, 7, row_r35.status_state || "Unknown"));
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(row_r35.time_zone || "Time zone not configured");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.canOpenWorkspace() ? 13 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(!ctx_r1.state.drawer() ? 14 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_9_0 = ctx_r1.state.drawer() ? 0 : ctx_r1.state.detailTab()) === 0 ? 15 : tmp_9_0 === 1 ? 16 : tmp_9_0 === 2 ? 17 : tmp_9_0 === 3 ? 18 : tmp_9_0 === 4 ? 19 : tmp_9_0 === 5 ? 20 : tmp_9_0 === 6 ? 21 : tmp_9_0 === 7 ? 22 : -1);
} }
function PlatformAccountPage_ng_template_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, PlatformAccountPage_ng_template_12_Conditional_0_Template, 2, 0, "p", 14);
    i0.ɵɵconditionalCreate(1, PlatformAccountPage_ng_template_12_Conditional_1_Template, 2, 1, "p", 10);
    i0.ɵɵconditionalCreate(2, PlatformAccountPage_ng_template_12_Conditional_2_Template, 23, 9, "div", 23);
} if (rf & 2) {
    let tmp_4_0;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵconditional(ctx_r1.state.detailLoading() ? 0 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.state.detailError() ? 1 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_4_0 = ctx_r1.state.selected()) ? 2 : -1, tmp_4_0);
} }
export class PlatformAccountPage {
    sessions = inject(AuthSessionService);
    operations = inject(OperationsService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    total = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    page = signal(1, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    pageSize = signal(20, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pageSize" }] : /* istanbul ignore next */ []));
    plan = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "plan" }] : /* istanbul ignore next */ []));
    onboarding = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "onboarding" }] : /* istanbul ignore next */ []));
    issue = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "issue" }] : /* istanbul ignore next */ []));
    overview = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "overview" }] : /* istanbul ignore next */ []));
    overviewLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "overviewLoading" }] : /* istanbul ignore next */ []));
    overviewError = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "overviewError" }] : /* istanbul ignore next */ []));
    revision = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "revision" }] : /* istanbul ignore next */ []));
    requestedAccount = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "requestedAccount" }] : /* istanbul ignore next */ []));
    sortField = 'create_date';
    direction = 'descending';
    state = new PlatformRecordsState(() => this.operations.getAccountInventory(this.filters()).pipe(tap(result => this.total.set(result.total)), map(result => result.items)), row => this.operations.getPlatformAccount(row.record_id));
    grid;
    canOpenWorkspace = computed(() => {
        const session = this.sessions.session(), row = this.state.selected();
        return !!session && !!row && ['organization', 'staff'].includes(session.accountType) && organizationIdFor(session) === row.organization_id;
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "canOpenWorkspace" }] : /* istanbul ignore next */ []));
    compareGridDates = compareGridDates;
    formatDate = (value, zone) => {
        const result = organizationDate(value, zone?.trim() || 'UTC');
        return result === '—' ? result : result + (!zone?.trim() ? ' (UTC)' : '');
    };
    issues = accountAttention;
    onboardingLabel = onboardingLabel;
    fields = { text: 'label', value: 'value' };
    pageSettings = { pageSize: 20, pageSizes: [20, 50, 100] };
    sorting = { columns: [{ field: 'create_date', direction: 'Descending' }], allowUnsort: false };
    tabs = [
        { text: 'Overview', iconCss: 'bi bi-grid' },
        { text: 'All Accounts', iconCss: 'bi bi-buildings' },
        { text: 'Needs Attention', iconCss: 'bi bi-exclamation-circle' },
        { text: 'Account Details', iconCss: 'bi bi-info-circle' },
    ];
    detailTabs = ['Overview', 'Profile & Contacts', 'Onboarding', 'Users & Access',
        'Plan & Billing', 'Fundraising Channels', 'Support & Notes', 'Activity & Audit'].map(text => ({ text }));
    channels = Object.values(CHANNELS);
    statuses = computed(() => [{ label: 'All Statuses', value: '' }, { label: 'Active (activated or onboarded)', value: 'active' },
        ...(this.overview()?.statuses ?? ['activated', 'onboarding', 'onboarded', 'confirmed', 'created', 'imported']).map(value => ({ label: value, value }))], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statuses" }] : /* istanbul ignore next */ []));
    plans = computed(() => [{ label: 'All Plans', value: '' },
        ...(this.overview()?.plans.map(row => row.label) ?? ['start', 'grow', 'impact', 'unknown']).map(value => ({ label: value, value }))], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "plans" }] : /* istanbul ignore next */ []));
    onboardingOptions = [{ label: 'All Onboarding States', value: '' },
        ...['In progress', 'Recorded complete', 'Not recorded'].map(value => ({ label: value, value }))];
    issueOptions = [{ label: 'All issues', value: '' }, ...[
            'Organization profile incomplete', 'Contact email missing', 'Organization time zone missing',
            'Organization currency missing', 'Account onboarding in progress', 'Tax-exempt verification needs review',
        ].map(value => ({ label: value, value }))];
    gridRows = computed(() => this.state.records(), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "gridRows" }] : /* istanbul ignore next */ []));
    pages = computed(() => Math.max(1, Math.ceil(this.total() / this.pageSize())), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pages" }] : /* istanbul ignore next */ []));
    trendMaximum = computed(() => Math.max(1, ...(this.overview()?.trends ?? []).map(row => row.value)), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "trendMaximum" }] : /* istanbul ignore next */ []));
    refreshOverview() { this.revision.update(value => value + 1); }
    cards = computed(() => {
        const data = this.overview();
        return [
            { label: 'Total Accounts', value: data?.total, icon: 'bi bi-buildings', kind: 'total' },
            { label: 'Active Accounts', value: data?.active, icon: 'bi bi-check-circle', kind: 'active' },
            { label: 'Onboarding', value: data?.onboarding, icon: 'bi bi-person-plus', kind: 'onboarding' },
            { label: 'Need Attention', value: data?.attention, icon: 'bi bi-exclamation-triangle', kind: 'attention' },
        ];
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "cards" }] : /* istanbul ignore next */ []));
    constructor() {
        this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe(params => {
            const view = ['overview', 'all', 'attention', 'details'].indexOf(params.get('view') ?? 'overview');
            this.state.selectView(view < 0 ? 0 : view);
            this.state.search.set(params.get('q') ?? '');
            this.state.status.set(params.get('status') ?? '');
            this.plan.set(params.get('plan') ?? '');
            this.onboarding.set(params.get('onboarding') ?? '');
            this.issue.set(params.get('issue') ?? '');
            const page = Number(params.get('page') ?? 1);
            this.page.set(Number.isInteger(page) && page > 0 && page <= 100000 ? page : 1);
            const from = params.get('from'), to = params.get('to');
            this.state.dateRange.set(from && to ? [new Date(from + 'T00:00:00'), new Date(to + 'T00:00:00')] : null);
            this.requestedAccount.set(params.get('account') ?? '');
            if (this.state.view() === 1 || this.state.view() === 2)
                void this.state.load();
        });
        effect(onCleanup => {
            this.sessions.session();
            const allowed = this.state.allowed();
            this.revision();
            untracked(() => {
                this.overview.set(null);
                this.overviewError.set('');
                this.overviewLoading.set(false);
                if (!allowed)
                    return;
                this.overviewLoading.set(true);
                const subscription = this.operations.getAccountOverview().subscribe({
                    next: data => { this.overview.set(data); this.overviewLoading.set(false); },
                    error: () => { this.overviewError.set('Account overview could not be loaded. Retry; if it continues, check the account reporting service deployment.'); this.overviewLoading.set(false); },
                });
                onCleanup(() => subscription.unsubscribe());
            });
        });
        effect(() => {
            const id = this.requestedAccount();
            const allowed = this.state.allowed();
            this.sessions.session();
            untracked(() => {
                this.state.closeDetails();
                if (allowed && id)
                    void this.state.open({ record_id: id, organization_id: id, profile_available: false }, false);
            });
        });
    }
    day(value) {
        return value && Number.isFinite(value.getTime()) ? `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}` : '';
    }
    filters() {
        return { search: this.state.search(), status: this.state.status(), plan: this.plan(),
            onboarding: this.onboarding(), attention: String(this.state.view() === 2), issue: this.issue(),
            created_from: this.day(this.state.dateRange()?.[0]), created_to: this.day(this.state.dateRange()?.[1]),
            page: String(this.page()), page_size: String(this.pageSize()), sort: this.sortField, direction: this.direction };
    }
    apply(page = 1) {
        void this.router.navigate([], { relativeTo: this.route, queryParams: {
                view: ['overview', 'all', 'attention', 'details'][this.state.view()], q: this.state.search() || null,
                status: this.state.status() || null, plan: this.plan() || null, onboarding: this.onboarding() || null,
                issue: this.issue() || null, page, from: this.day(this.state.dateRange()?.[0]) || null,
                to: this.day(this.state.dateRange()?.[1]) || null,
                account: this.state.view() === 3 ? this.state.selected()?.record_id ?? this.route.snapshot.queryParamMap.get('account') : null,
            } }).then(changed => { if (!changed) {
            this.page.set(page);
            void this.state.load();
        } });
    }
    selectView(index) { if (index === this.state.view())
        return; this.state.selectView(index); this.apply(); }
    openDetails(row) {
        void this.router.navigate([], { relativeTo: this.route, queryParamsHandling: 'merge', queryParams: { view: 'details', account: row.record_id } });
    }
    reset() { this.state.reset(); this.plan.set(''); this.onboarding.set(''); this.issue.set(''); this.apply(); }
    refresh() { void this.state.load().then(() => { const id = this.requestedAccount(); if (id)
        void this.state.open({ record_id: id, organization_id: id, profile_available: false }, false); }); this.revision.update(value => value + 1); }
    metric(kind) {
        this.state.reset();
        this.plan.set('');
        this.onboarding.set('');
        this.issue.set('');
        this.state.status.set(kind === 'active' ? 'active' : kind === 'onboarding' ? 'onboarding' : '');
        this.state.selectView(kind === 'attention' ? 2 : 1);
        this.apply();
    }
    filterPlan(value) { this.state.reset(); this.plan.set(value); this.onboarding.set(''); this.issue.set(''); this.state.selectView(1); this.apply(); }
    sort(event) {
        if (event.requestType !== 'sorting')
            return;
        event.cancel = true;
        this.sortField = event.columnName ?? 'create_date';
        this.direction = event.direction === 'Ascending' ? 'ascending' : 'descending';
        this.sorting = { columns: [{ field: this.sortField, direction: event.direction ?? 'Descending' }], allowUnsort: false };
        this.page.set(1);
        void this.state.load();
    }
    closeDrawer() { if (this.state.drawer())
        this.state.closeDetails(); }
    permissions(row) {
        return Object.entries(row.privilege ?? {}).filter(([, enabled]) => enabled === true)
            .map(([key]) => key.replace(/^access_/, '').replaceAll('_', ' ')).join(', ') || 'No permissions recorded';
    }
    export() {
        if (this.state.ready())
            void this.grid?.excelExport({ fileName: 'Platform-Accounts-Current-Page.xlsx' })
                .catch(() => this.state.error.set('Unable to export accounts. Please retry.'));
    }
    static ɵfac = function PlatformAccountPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || PlatformAccountPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: PlatformAccountPage, selectors: [["app-platform-account-page"]], viewQuery: function PlatformAccountPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.grid = _t.first);
        } }, features: [i0.ɵɵProvidersFeature([SortService, ExcelExportService, PieSeriesService, AccumulationLegendService, AccumulationTooltipService])], decls: 14, vars: 3, consts: [["details", ""], ["accountsGrid", ""], ["template", ""], [1, "inside-body-content", "platform-page", "campaign-admin", "account-dashboard"], ["icon", "bi bi-person-gear management-module-icon", "heading", "Account", "sectionLabel", "Operations", "image", "/assets/management-console/crm.webp", "subtitle", "Manage nonprofit relationships, onboarding, subscriptions, and account health.", 3, "showGuide"], [1, "terms-sections-list"], [1, "container-new"], [1, "platform-page-actions"], ["routerLink", "/dashboard", 1, "ga-back-button", "btn", "custom-btn", "lightBtn"], ["ejs-button", "", "type", "button", "iconCss", "bi bi-arrow-clockwise", 3, "click", "disabled"], ["role", "alert"], [3, "selected", "selectedItem"], [3, "header"], [1, "platform-panel"], ["role", "status"], ["role", "alert", 1, "alert", "alert-danger"], [1, "account-dashboard-kpis"], ["ejs-button", "", "type", "button", 1, "platform-panel", "account-dashboard-kpi", 3, "disabled"], [1, "platform-channel-note"], [1, "account-dashboard-layout"], [1, "account-dashboard-main"], [1, "account-dashboard-analytics"], [1, "platform-section-title-bar"], [1, "platform-channel-section-body"], ["ejs-button", "", "type", "button", 3, "click"], ["ejs-button", "", "type", "button", 1, "platform-channel-record-link"], [1, "account-dashboard-bars"], ["aria-label", "Account actions and activity", 1, "account-dashboard-aside"], [1, "platform-channel-section-body", "account-dashboard-actions"], ["routerLink", "/operations/accounts", 3, "queryParams"], ["aria-hidden", "true", 1, "bi", "bi-arrow-right"], ["routerLink", "/operations/support-center"], [1, "platform-channel-section-body", "account-dashboard-bars"], ["ejs-button", "", "type", "button", 1, "platform-panel", "account-dashboard-kpi", 3, "click", "disabled"], ["aria-hidden", "true"], ["height", "220px", 3, "legendSettings", "tooltip"], ["ejs-button", "", "type", "button", "cssClass", "e-flat"], ["xName", "label", "yName", "value", "type", "Pie", "innerRadius", "65%", 3, "dataSource"], ["ejs-button", "", "type", "button", "cssClass", "e-flat", 3, "click"], ["ejs-button", "", "type", "button", 1, "platform-channel-record-link", 3, "click"], ["min", "0", 3, "max", "value"], ["label", "Account filters", 3, "searchChange", "resetFilters", "search"], ["for", "account-status"], ["id", "account-status", 3, "change", "dataSource", "fields", "value"], ["for", "account-plan"], ["id", "account-plan", 3, "change", "dataSource", "fields", "value"], ["for", "account-onboarding"], ["id", "account-onboarding", 3, "change", "dataSource", "fields", "value"], ["for", "account-created"], ["id", "account-created", "placeholder", "All time", 3, "change", "value"], ["ejs-button", "", "type", "button", "cssClass", "e-primary", 3, "click"], ["for", "account-issue"], ["id", "account-issue", 3, "change", "dataSource", "fields", "value"], [1, "platform-channel-grid-actions"], ["ejs-button", "", "type", "button", "iconCss", "bi bi-download", 3, "click", "disabled"], ["width", "100%", 3, "actionBegin", "dataSource", "allowPaging", "pageSettings", "allowSorting", "sortSettings", "allowExcelExport"], ["field", "name", "headerText", "Organization", "width", "240", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "status_state", "headerText", "Account Status", "width", "150", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "email", "headerText", "Contact Email", "width", "230", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "plan", "headerText", "Plan", "width", "120", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Onboarding", "width", "170", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "create_date", "headerText", "Created", "width", "170", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "updated_at", "headerText", "Record Updated", "width", "170", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["headerText", "Attention", "width", "300", "textAlign", "Left", "headerTextAlign", "Left"], ["aria-label", "Account pages", 1, "platform-channel-grid-actions"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], [4, "ngTemplateOutlet"], [1, "platform-channel-context"], [3, "selectedItem"], ["routerLink", "/dashboard"], [1, "platform-channel-facts"], ["routerLink", "/operations/support-center", 3, "queryParams"], ["width", "100%", 3, "dataSource", "allowPaging", "pageSettings"], ["headerText", "Staff", "width", "200", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "email", "headerText", "Email", "width", "220", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Permissions", "width", "280", "textAlign", "Left", "headerTextAlign", "Left"], ["routerLink", "/operations/donations-pledges", 3, "queryParams"], [3, "routerLink", "queryParams"], [3, "routerLink"]], template: function PlatformAccountPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 3);
            i0.ɵɵelement(2, "app-management-banner", 4);
            i0.ɵɵelementStart(3, "section", 5)(4, "article", 6)(5, "div", 7)(6, "a", 8);
            i0.ɵɵtext(7, "Go Back");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "button", 9);
            i0.ɵɵlistener("click", function PlatformAccountPage_Template_button_click_8_listener() { return ctx.refresh(); });
            i0.ɵɵtext(9, "Refresh");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(10, PlatformAccountPage_Conditional_10_Template, 2, 0, "p", 10)(11, PlatformAccountPage_Conditional_11_Template, 7, 4);
            i0.ɵɵelementEnd()()();
            i0.ɵɵtemplate(12, PlatformAccountPage_ng_template_12_Template, 3, 3, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
        } if (rf & 2) {
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("showGuide", false);
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("disabled", !ctx.state.allowed() || ctx.state.loading());
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(!ctx.state.allowed() ? 10 : 11);
        } }, dependencies: [NgTemplateOutlet, RouterLink, ButtonModule, i1.ButtonComponent, DateRangePickerModule, i2.DateRangePickerComponent, DropDownListModule, i3.DropDownListComponent, GridModule, i4.GridComponent, i4.ColumnDirective, i4.ColumnsDirective, i4.AggregateColumnDirective, i4.AggregateColumnsDirective, TabModule, i5.TabComponent, i5.TabItemDirective, i5.TabItemsDirective, DialogModule,
            AccountWorkspaceHeaderComponent, ManagementBannerComponent, OperationsFilterBarComponent, AccumulationChartModule, i6.AccumulationChartComponent, i6.AccumulationSeriesDirective, i6.AccumulationSeriesCollectionDirective, DatePipe, DecimalPipe, TitleCasePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PlatformAccountPage, [{
        type: Component,
        args: [{ selector: 'app-platform-account-page', imports: [DatePipe, DecimalPipe, NgTemplateOutlet, TitleCasePipe, RouterLink, ButtonModule,
                    DateRangePickerModule, DropDownListModule, GridModule, TabModule, DialogModule,
                    AccountWorkspaceHeaderComponent, ManagementBannerComponent, OperationsFilterBarComponent, AccumulationChartModule], providers: [SortService, ExcelExportService, PieSeriesService, AccumulationLegendService, AccumulationTooltipService], template: "<app-account-workspace-header />\r\n<main class=\"inside-body-content platform-page campaign-admin account-dashboard\">\r\n  <app-management-banner icon=\"bi bi-person-gear management-module-icon\" heading=\"Account\" sectionLabel=\"Operations\" image=\"/assets/management-console/crm.webp\" subtitle=\"Manage nonprofit relationships, onboarding, subscriptions, and account health.\" [showGuide]=\"false\" />\r\n  <section class=\"terms-sections-list\"><article class=\"container-new\">\r\n    <div class=\"platform-page-actions\">\r\n      <a routerLink=\"/dashboard\" class=\"ga-back-button btn custom-btn lightBtn\">Go Back</a>\r\n      <button ejs-button type=\"button\" iconCss=\"bi bi-arrow-clockwise\" [disabled]=\"!state.allowed() || state.loading()\" (click)=\"refresh()\">Refresh</button>\r\n    </div>\r\n    @if (!state.allowed()) { <p role=\"alert\">Platform Account access is required.</p> } @else {\r\n      <ejs-tab [selectedItem]=\"state.view()\" (selected)=\"selectView($event.selectedIndex)\"><e-tabitems>\r\n        @for (tab of tabs; track tab.text) { <e-tabitem [header]=\"tab\" /> }\r\n      </e-tabitems></ejs-tab>\r\n      @if (state.view() === 0) {\r\n        @if (overviewLoading()) { <p role=\"status\">Loading account overview\u2026</p> }\r\n        @if (overviewError()) { <div class=\"alert alert-danger\" role=\"alert\">{{ overviewError() }} <button ejs-button type=\"button\" (click)=\"refreshOverview()\">Retry overview</button></div> }\r\n        <div class=\"account-dashboard-kpis\">\r\n          @for (card of cards(); track card.kind) {\r\n            <button ejs-button type=\"button\" class=\"platform-panel account-dashboard-kpi\" (click)=\"metric(card.kind)\" [disabled]=\"!overview()\">\r\n              <span [class]=\"card.icon\" aria-hidden=\"true\"></span>\r\n              <span><strong>{{ card.value === undefined ? '\u2014' : (card.value | number) }}</strong><span>{{ card.label }}</span></span>\r\n            </button>\r\n          }\r\n        </div>\r\n        <p class=\"platform-channel-note\">Active Accounts includes organizations with saved status \u201Cactivated\u201D or \u201Conboarded\u201D. This lifecycle count does not certify current payment readiness. Onboarding means saved status \u201Conboarding\u201D. Need Attention counts distinct accounts with recorded requirements or missing setup fields. Counts cover the reporting mirror for this environment.</p>\r\n        <div class=\"account-dashboard-layout\">\r\n          <div class=\"account-dashboard-main\">\r\n            <div class=\"account-dashboard-analytics\">\r\n              <section class=\"platform-panel\">\r\n                <h2 class=\"platform-section-title-bar\">Account Health</h2>\r\n                <div class=\"platform-channel-section-body\">\r\n                  <p>Health classifications are not recorded. Review the setup and verification signals in Needs Attention.</p>\r\n                  <button ejs-button type=\"button\" (click)=\"metric('attention')\">Review account signals</button>\r\n                </div>\r\n              </section>\r\n              <section class=\"platform-panel\">\r\n                <h2 class=\"platform-section-title-bar\">Onboarding Pipeline</h2>\r\n                <div class=\"platform-channel-section-body\">\r\n                  <p>Current saved stages; this is a snapshot, not a monthly transition history.</p>\r\n                  @for (stage of overview()?.stages ?? []; track stage.label) {\r\n                    <p><strong>{{ stage.value | number }}</strong> {{ stage.label }}</p>\r\n                  } @empty { <p>Stage counts are unavailable.</p> }\r\n                </div>\r\n              </section>\r\n              <section class=\"platform-panel\">\r\n                <h2 class=\"platform-section-title-bar\">Subscription Plans</h2>\r\n                <div class=\"platform-channel-section-body\">\r\n                  @if (overview(); as data) {\r\n                    @if (data.total) {\r\n                      <ejs-accumulationchart height=\"220px\" [legendSettings]=\"{ visible: false }\" [tooltip]=\"{ enable: true }\">\r\n                        <e-accumulation-series-collection>\r\n                          <e-accumulation-series [dataSource]=\"data.plans\" xName=\"label\" yName=\"value\" type=\"Pie\" innerRadius=\"65%\" />\r\n                        </e-accumulation-series-collection>\r\n                      </ejs-accumulationchart>\r\n                    }\r\n                    <p>{{ data.total | number }} accounts. Saved plan distribution includes unknown and legacy plans; it does not certify live billing status.</p>\r\n                    @for (plan of data.plans; track plan.label) {\r\n                      <button ejs-button type=\"button\" cssClass=\"e-flat\" (click)=\"filterPlan(plan.label)\">{{ plan.label | titlecase }}: {{ plan.value | number }}</button>\r\n                    }\r\n                  } @else { <p>Plan counts are unavailable.</p> }\r\n                </div>\r\n              </section>\r\n            </div>\r\n            <section class=\"platform-panel\">\r\n              <h2 class=\"platform-section-title-bar\">Accounts Requiring Attention</h2>\r\n              <div class=\"platform-channel-section-body\">\r\n                <p>Account signals are not support tickets. Assignment and resolution use Operations Support. Issue start times and owners are not recorded here.</p>\r\n                @for (row of overview()?.attention_accounts ?? []; track row.record_id) {\r\n                  <button ejs-button type=\"button\" class=\"platform-channel-record-link\" (click)=\"openDetails(row)\">\r\n                    <strong>{{ row.name || row.record_id }}</strong><span>{{ issues(row).join(' \u00B7 ') }}</span><span>Review account details <span class=\"bi bi-arrow-right\" aria-hidden=\"true\"></span></span>\r\n                  </button>\r\n                } @empty { <p>{{ overview() ? 'No actionable setup signals found.' : 'Account signals are unavailable.' }}</p> }\r\n                <button ejs-button type=\"button\" (click)=\"metric('attention')\">View all accounts requiring attention</button>\r\n              </div>\r\n            </section>\r\n            <section class=\"platform-panel\">\r\n              <h2 class=\"platform-section-title-bar\">Account Trends</h2>\r\n              <div class=\"platform-channel-section-body\">\r\n                <p>New accounts by creation month (UTC), last 12 months including the current partial month. Historical active-account counts are unavailable.</p>\r\n                <div class=\"account-dashboard-bars\">\r\n                  @for (month of overview()?.trends ?? []; track month.label) {\r\n                    <div><span>{{ month.label }}</span><meter min=\"0\" [max]=\"trendMaximum()\" [value]=\"month.value\" [attr.aria-label]=\"month.label + ': ' + month.value + ' new accounts'\"></meter><strong>{{ month.value | number }}</strong></div>\r\n                  } @empty { <p>Creation history is unavailable.</p> }\r\n                </div>\r\n              </div>\r\n            </section>\r\n          </div>\r\n          <aside class=\"account-dashboard-aside\" aria-label=\"Account actions and activity\">\r\n            <section class=\"platform-panel\">\r\n              <h2 class=\"platform-section-title-bar\">Quick Actions</h2>\r\n              <div class=\"platform-channel-section-body account-dashboard-actions\">\r\n                <a routerLink=\"/operations/accounts\" [queryParams]=\"{ view: 'attention', issue: 'Tax-exempt verification needs review' }\">Review tax verification signals <span class=\"bi bi-arrow-right\" aria-hidden=\"true\"></span></a>\r\n                <a routerLink=\"/operations/accounts\" [queryParams]=\"{ view: 'attention', issue: 'Account onboarding in progress' }\">Review onboarding <span class=\"bi bi-arrow-right\" aria-hidden=\"true\"></span></a>\r\n                <a routerLink=\"/operations/support-center\">View support cases <span class=\"bi bi-arrow-right\" aria-hidden=\"true\"></span></a>\r\n                <p>Payment-provider issues and organization creation remain in their authorized workflows.</p>\r\n              </div>\r\n            </section>\r\n            <section class=\"platform-panel\">\r\n              <h2 class=\"platform-section-title-bar\">Recent Activity</h2>\r\n              <div class=\"platform-channel-section-body\"><p>A consolidated account lifecycle feed is not available. Account details retain saved timestamps and links to support activity.</p></div>\r\n            </section>\r\n            <section class=\"platform-panel\">\r\n              <h2 class=\"platform-section-title-bar\">Top Plan Types</h2>\r\n              <div class=\"platform-channel-section-body account-dashboard-bars\">\r\n                @for (plan of overview()?.plans ?? []; track plan.label) {\r\n                  <div><button ejs-button type=\"button\" cssClass=\"e-flat\" (click)=\"filterPlan(plan.label)\">{{ plan.label | titlecase }}</button><meter min=\"0\" [max]=\"overview()?.total || 1\" [value]=\"plan.value\" [attr.aria-label]=\"plan.label + ': ' + plan.value\"></meter><strong>{{ plan.value | number }}</strong></div>\r\n                } @empty { <p>Plan counts are unavailable.</p> }\r\n              </div>\r\n            </section>\r\n          </aside>\r\n        </div>\r\n        @if (overview(); as data) { <p class=\"platform-channel-note\">Reporting snapshot: {{ data.as_of | date:'medium':'UTC' }} UTC.</p> }\r\n      }\r\n\r\n      @if (state.view() === 1 || state.view() === 2) {\r\n    <app-operations-filter-bar\r\n      [search]=\"state.search()\"\r\n      (searchChange)=\"state.search.set($event)\"\r\n      (resetFilters)=\"reset()\"\r\n      label=\"Account filters\"\r\n    >\r\n      <div>\r\n        <label for=\"account-status\">Status</label\r\n        ><ejs-dropdownlist\r\n          id=\"account-status\"\r\n          [dataSource]=\"statuses()\"\r\n          [fields]=\"fields\"\r\n          [value]=\"state.status()\"\r\n          (change)=\"state.status.set($event.value || '')\"\r\n        />\r\n      </div>\r\n      <div>\r\n        <label for=\"account-plan\">Plan</label\r\n        ><ejs-dropdownlist\r\n          id=\"account-plan\"\r\n          [dataSource]=\"plans()\"\r\n          [fields]=\"fields\"\r\n          [value]=\"plan()\"\r\n          (change)=\"plan.set($event.value || '')\"\r\n        />\r\n      </div>\r\n      <div>\r\n        <label for=\"account-onboarding\">Onboarding</label\r\n        ><ejs-dropdownlist\r\n          id=\"account-onboarding\"\r\n          [dataSource]=\"onboardingOptions\"\r\n          [fields]=\"fields\"\r\n          [value]=\"onboarding()\"\r\n          (change)=\"onboarding.set($event.value || '')\"\r\n        />\r\n      </div>\r\n      <div>\r\n        <label for=\"account-created\">Created date range</label\r\n        ><ejs-daterangepicker\r\n          id=\"account-created\"\r\n          placeholder=\"All time\"\r\n          [value]=\"state.dateRange()\"\r\n          (change)=\"state.dateRange.set($event.value || null)\"\r\n        />\r\n      </div>\r\n    </app-operations-filter-bar>\r\n    @if (state.view() === 2) {\r\n      <label for=\"account-issue\">Issue type</label><ejs-dropdownlist id=\"account-issue\" [dataSource]=\"issueOptions\" [fields]=\"fields\" [value]=\"issue()\" (change)=\"issue.set($event.value || '')\" />\r\n    }\r\n    <button ejs-button type=\"button\" cssClass=\"e-primary\" (click)=\"apply()\">Apply Filters</button>\r\n    <p class=\"platform-channel-note\">\r\n      Dates use each organization's time zone, with UTC when unavailable. Onboarding reflects the saved account status;\r\n      payment-provider verification is separate.\r\n    </p>\r\n\r\n        @if (state.loading()) { <p role=\"status\">Loading account page\u2026</p> }\r\n        @if (state.error()) { <div class=\"alert alert-danger\" role=\"alert\">{{ state.error() }} <button ejs-button type=\"button\" (click)=\"state.load()\">Retry accounts</button></div> }\r\n        @if (state.ready()) {\r\n        <section class=\"platform-panel\">\r\n          <h2 class=\"platform-section-title-bar\">\r\n            {{ state.view() === 2 ? 'Needs Attention' : 'Organization Directory' }}\r\n          </h2>\r\n          <div class=\"platform-channel-grid-actions\">\r\n            <span>{{ total() | number }} matching accounts</span\r\n            ><button\r\n              ejs-button\r\n              type=\"button\"\r\n              iconCss=\"bi bi-download\"\r\n              [disabled]=\"!gridRows().length\"\r\n              (click)=\"export()\"\r\n            >\r\n              Export Current Page\r\n            </button>\r\n          </div>\r\n          <ejs-grid\r\n            #accountsGrid\r\n            [dataSource]=\"gridRows()\"\r\n            [allowPaging]=\"false\"\r\n            [pageSettings]=\"pageSettings\"\r\n            [allowSorting]=\"true\"\r\n            [sortSettings]=\"sorting\"\r\n            (actionBegin)=\"sort($event)\"\r\n            [allowExcelExport]=\"true\"\r\n            width=\"100%\"\r\n          >\r\n            <e-columns>\r\n              <e-column\r\n                field=\"name\"\r\n                headerText=\"Organization\"\r\n                width=\"240\"\r\n                textAlign=\"Left\"\r\n                headerTextAlign=\"Left\"\r\n                ><ng-template #template let-row\r\n                  ><button ejs-button type=\"button\" cssClass=\"e-flat\" (click)=\"openDetails(row)\">\r\n                    {{ row.name || 'Incomplete organization profile' }}</button\r\n                  ><small>{{ row.record_id }}</small></ng-template\r\n                ></e-column\r\n              >\r\n              <e-column\r\n                field=\"status_state\"\r\n                headerText=\"Account Status\"\r\n                width=\"150\"\r\n                textAlign=\"Left\"\r\n                headerTextAlign=\"Left\"\r\n                ><ng-template #template let-row>{{\r\n                  row.status_state || 'Unknown' | titlecase\r\n                }}</ng-template></e-column\r\n              >\r\n              <e-column\r\n                field=\"email\"\r\n                headerText=\"Contact Email\"\r\n                width=\"230\"\r\n                textAlign=\"Left\"\r\n                headerTextAlign=\"Left\"\r\n              />\r\n              <e-column\r\n                field=\"plan\"\r\n                headerText=\"Plan\"\r\n                width=\"120\"\r\n                textAlign=\"Left\"\r\n                headerTextAlign=\"Left\"\r\n                ><ng-template #template let-row>{{\r\n                  row.plan || 'Not recorded' | titlecase\r\n                }}</ng-template></e-column\r\n              >\r\n              <e-column headerText=\"Onboarding\" width=\"170\" textAlign=\"Left\" headerTextAlign=\"Left\"\r\n                ><ng-template #template let-row>{{ onboardingLabel(row) }}</ng-template></e-column\r\n              >\r\n              <e-column\r\n                field=\"create_date\"\r\n                headerText=\"Created\"\r\n                width=\"170\"\r\n                textAlign=\"Left\"\r\n                headerTextAlign=\"Left\"\r\n                [sortComparer]=\"compareGridDates(accountsGrid, 'create_date')\"\r\n                ><ng-template #template let-row>{{\r\n                  formatDate(row.create_date, row.time_zone)\r\n                }}</ng-template></e-column\r\n              >\r\n              <e-column\r\n                field=\"updated_at\"\r\n                headerText=\"Record Updated\"\r\n                width=\"170\"\r\n                textAlign=\"Left\"\r\n                headerTextAlign=\"Left\"\r\n                [sortComparer]=\"compareGridDates(accountsGrid, 'updated_at')\"\r\n                ><ng-template #template let-row>{{\r\n                  formatDate(row.updated_at, row.time_zone)\r\n                }}</ng-template></e-column\r\n              >\r\n              <e-column headerText=\"Attention\" width=\"300\" textAlign=\"Left\" headerTextAlign=\"Left\"\r\n                ><ng-template #template let-row>{{\r\n                  issues(row).join(' \u00B7 ') || 'No setup checks'\r\n                }}</ng-template></e-column\r\n              >\r\n            </e-columns>\r\n          </ejs-grid>\r\n          <nav class=\"platform-channel-grid-actions\" aria-label=\"Account pages\">\r\n            <button ejs-button type=\"button\" [disabled]=\"page() <= 1 || state.loading()\" (click)=\"apply(page() - 1)\">Previous</button>\r\n            <span>Page {{ page() }} of {{ pages() }}</span>\r\n            <button ejs-button type=\"button\" [disabled]=\"page() >= pages() || state.loading()\" (click)=\"apply(page() + 1)\">Next</button>\r\n          </nav>\r\n        </section>\r\n\r\n        }\r\n      }\r\n      @if (state.view() === 3) {\r\n        <section class=\"platform-panel\"><h2 class=\"platform-section-title-bar\">Account Details</h2>\r\n          @if (state.selected() || state.detailError() || state.detailLoading()) { <ng-container *ngTemplateOutlet=\"details\" /> }\r\n          @else { <div class=\"platform-channel-section-body\"><p>Select an organization to view its account details.</p><button ejs-button type=\"button\" (click)=\"selectView(1)\">Browse Accounts</button></div> }\r\n        </section>\r\n      }\r\n    }\r\n  </article></section>\r\n</main>\r\n<ng-template #details>\r\n  @if (state.detailLoading()) {\r\n    <p role=\"status\">Loading account details\u2026</p>\r\n  }\r\n  @if (state.detailError()) {\r\n    <p role=\"alert\">{{ state.detailError() }}</p>\r\n  }\r\n  @if (state.selected(); as row) {\r\n    <div class=\"platform-channel-section-body\">\r\n      <h3>{{ row.name || 'Incomplete organization profile' }}</h3>\r\n      <p>{{ row.record_id }} \u00B7 {{ row.status_state || 'Unknown' | titlecase }}</p>\r\n      <div class=\"platform-channel-context\">\r\n        <strong>Operating Context</strong>\r\n        <p>Platform Operations \u00B7 Read-only account overview</p>\r\n        <p>{{ row.time_zone || 'Time zone not configured' }}</p>\r\n      </div>\r\n      @if (canOpenWorkspace()) {\r\n        <p><a routerLink=\"/dashboard\">Open Organization Workspace</a></p>\r\n      }\r\n      @if (!state.drawer()) {\r\n        <ejs-tab\r\n          [selectedItem]=\"state.detailTab()\"\r\n          (selected)=\"state.detailTab.set($event.selectedIndex)\"\r\n          ><e-tabitems>\r\n            @for (tab of detailTabs; track tab.text) {\r\n              <e-tabitem [header]=\"tab\" />\r\n            }</e-tabitems\r\n        ></ejs-tab>\r\n      }\r\n      @switch (state.drawer() ? 0 : state.detailTab()) {\r\n        @case (0) {\r\n          <dl class=\"platform-channel-facts\">\r\n            <dt>Contact email</dt>\r\n            <dd>{{ row.email || 'Not recorded' }}</dd>\r\n            <dt>Plan</dt>\r\n            <dd>{{ row.plan || 'Not recorded' | titlecase }}</dd>\r\n            <dt>Onboarding</dt>\r\n            <dd>{{ onboardingLabel(row) }}</dd>\r\n            <dt>Account manager</dt>\r\n            <dd>Assignment not available</dd>\r\n          </dl>\r\n          <h4>Next Actions</h4>\r\n          @for (issue of issues(row); track issue) {\r\n            <p>{{ issue }}</p>\r\n          } @empty {\r\n            <p>No setup or required-action checks.</p>\r\n          }\r\n          @if (row.require_action_reason) {\r\n            <p>{{ row.require_action_reason }}</p>\r\n          }\r\n          <a routerLink=\"/operations/support-center\" [queryParams]=\"{ view: 'all', organization: row.organization_id }\"\r\n            >Review support and coordinate follow-up</a\r\n          >\r\n        }\r\n        @case (1) {\r\n          <dl class=\"platform-channel-facts\">\r\n            <dt>Legal name</dt>\r\n            <dd>{{ row.legal_name || 'Not recorded' }}</dd>\r\n            <dt>Display name</dt>\r\n            <dd>{{ row.name || 'Not recorded' }}</dd>\r\n            <dt>Contact email</dt>\r\n            <dd>{{ row.email || 'Not recorded' }}</dd>\r\n            <dt>Phone</dt>\r\n            <dd>{{ row.phone || 'Not recorded' }}</dd>\r\n            <dt>Address</dt>\r\n            <dd>{{ row.address || 'Not recorded' }}</dd>\r\n            <dt>Country</dt>\r\n            <dd>{{ row.country || 'Not recorded' }}</dd>\r\n            <dt>Time zone</dt>\r\n            <dd>{{ row.time_zone || 'Not configured' }}</dd>\r\n            <dt>Currency</dt>\r\n            <dd>{{ row.currency || 'Not configured' }}</dd>\r\n          </dl>\r\n          <p>Profile changes use the existing authorized organization workspace.</p>\r\n        }\r\n        @case (2) {\r\n          <dl class=\"platform-channel-facts\">\r\n            <dt>Organization profile</dt>\r\n            <dd>{{ row.profile_available ? 'Available' : 'Incomplete' }}</dd>\r\n            <dt>Contact email</dt>\r\n            <dd>{{ row.email ? 'Recorded' : 'Missing' }}</dd>\r\n            <dt>Account onboarding</dt>\r\n            <dd>{{ onboardingLabel(row) }}</dd>\r\n            <dt>Tax verification</dt>\r\n            <dd>{{ row.tax_verification_failed ? 'Needs review' : 'No failure recorded' }}</dd>\r\n          </dl>\r\n          <p>\r\n            Live payment-provider verification is not included in this account summary. Complete\r\n            payment onboarding through the existing organization workflow.\r\n          </p>\r\n        }\r\n        @case (3) {\r\n          <h4>Organization Staff</h4>\r\n          @if (!state.detailLoading()) {\r\n            <ejs-grid\r\n              [dataSource]=\"row.staff || []\"\r\n              [allowPaging]=\"true\"\r\n              [pageSettings]=\"pageSettings\"\r\n              width=\"100%\"\r\n              ><e-columns>\r\n                <e-column headerText=\"Staff\" width=\"200\" textAlign=\"Left\" headerTextAlign=\"Left\"\r\n                  ><ng-template #template let-staff\r\n                    >{{ staff.first_name }} {{ staff.last_name\r\n                    }}<small>{{ staff.organization_staff_id }}</small></ng-template\r\n                  ></e-column\r\n                >\r\n                <e-column\r\n                  field=\"email\"\r\n                  headerText=\"Email\"\r\n                  width=\"220\"\r\n                  textAlign=\"Left\"\r\n                  headerTextAlign=\"Left\"\r\n                />\r\n                <e-column\r\n                  headerText=\"Permissions\"\r\n                  width=\"280\"\r\n                  textAlign=\"Left\"\r\n                  headerTextAlign=\"Left\"\r\n                  ><ng-template #template let-staff>{{ permissions(staff) }}</ng-template></e-column\r\n                >\r\n              </e-columns></ejs-grid\r\n            >\r\n          }\r\n          <p>\r\n            Invitations, role changes, and recovery remain in the authorized staff-management\r\n            workflow.\r\n          </p>\r\n        }\r\n        @case (4) {\r\n          <dl class=\"platform-channel-facts\">\r\n            <dt>Plan</dt>\r\n            <dd>{{ row.plan || 'Not recorded' | titlecase }}</dd>\r\n            <dt>Subscription status</dt>\r\n            <dd>{{ row.subscription_status || 'Not recorded' | titlecase }}</dd>\r\n            <dt>Billing cycle</dt>\r\n            <dd>{{ row.billing_cycle || 'Not recorded' | titlecase }}</dd>\r\n            <dt>Currency</dt>\r\n            <dd>{{ row.currency || 'Not configured' }}</dd>\r\n          </dl>\r\n          <p>\r\n            Invoices, renewal dates, payment methods, and billing changes remain in the existing\r\n            organization billing workflow.\r\n          </p>\r\n        }\r\n        @case (5) {\r\n          <p>Open the Operations channel filtered to this organization.</p>\r\n          <p>\r\n            <a\r\n              routerLink=\"/operations/donations-pledges\"\r\n              [queryParams]=\"{ organization: row.organization_id }\"\r\n              >Donations &amp; Pledges</a\r\n            >\r\n          </p>\r\n          @for (channel of channels; track channel.path) {\r\n            <p>\r\n              <a\r\n                [routerLink]=\"'/operations/' + channel.path\"\r\n                [queryParams]=\"{ organization: row.organization_id }\"\r\n                >{{ channel.plural }}</a\r\n              >\r\n            </p>\r\n          }\r\n        }\r\n        @case (6) {\r\n          <p><a [routerLink]=\"['/operations/crm', row.organization_id, 'contacts']\">Open CRM Support</a></p>\r\n          <p>\r\n            Reuse Operations Support for incident assignments, internal notes, and resolution work.\r\n            Account-manager assignment and standalone follow-up tasks are not available in this\r\n            view.\r\n          </p>\r\n          <a routerLink=\"/operations/support-center\" [queryParams]=\"{ view: 'all', organization: row.organization_id }\"\r\n            >Open Organization Support</a\r\n          >\r\n        }\r\n        @case (7) {\r\n          <dl class=\"platform-channel-facts\">\r\n            <dt>Account created</dt>\r\n            <dd>{{ formatDate(row.create_date, row.time_zone) }}</dd>\r\n            <dt>Account record updated</dt>\r\n            <dd>{{ formatDate(row.updated_at, row.time_zone) }}</dd>\r\n          </dl>\r\n          <p>\r\n            Record timestamps are not a login history or administrative audit feed. Support\r\n            incidents retain their own activity history.\r\n          </p>\r\n          <a routerLink=\"/operations/support-center\" [queryParams]=\"{ view: 'all', organization: row.organization_id }\"\r\n            >Review Support Activity</a\r\n          >\r\n        }\r\n      }\r\n    </div>\r\n  }\r\n</ng-template>\r\n", styles: ["/* Account Management reuses Operations layout from src/platform-ui.css. */\r\n"] }]
    }], () => [], { grid: [{
            type: ViewChild,
            args: ['accountsGrid']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(PlatformAccountPage, { className: "PlatformAccountPage", filePath: "src/app/features/operations/platform-account.page.ts", lineNumber: 35 }); })();
