import { compareGridDates } from "../../shared/ui/grid-date-sort";
import { Component } from "@angular/core";
import { CurrencyPipe, DatePipe } from "@angular/common";
import { ReactiveFormsModule } from "@angular/forms";
import { ButtonModule } from "@syncfusion/ej2-angular-buttons";
import { DatePickerModule } from "@syncfusion/ej2-angular-calendars";
import { DropDownListModule } from "@syncfusion/ej2-angular-dropdowns";
import { AggregateService, ExcelExportService, GridModule, PageService, SearchService, SortService, ToolbarService, } from "@syncfusion/ej2-angular-grids";
import { TextBoxModule } from "@syncfusion/ej2-angular-inputs";
import { TabModule } from "@syncfusion/ej2-angular-navigations";
import { DialogModule } from "@syncfusion/ej2-angular-popups";
import { ReferralDashboardModel } from "./referral-dashboard.model";
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-calendars";
import * as i4 from "@syncfusion/ej2-angular-dropdowns";
import * as i5 from "@syncfusion/ej2-angular-grids";
import * as i6 from "@syncfusion/ej2-angular-inputs";
import * as i7 from "@syncfusion/ej2-angular-navigations";
import * as i8 from "@syncfusion/ej2-angular-popups";
const _c0 = ["*"];
const _c1 = a0 => ({ text: a0, iconCss: "bi bi-table" });
const _c2 = () => ["Search", "ExcelExport"];
const _c3 = () => ({ text: "name", value: "value" });
const _c4 = () => ["gross_transaction_amount", "platform_fee_amount", "commission_amount"];
const _forTrack0 = ($index, $item) => $item.name;
const _forTrack1 = ($index, $item) => $item.field;
function ReferralDashboardComponent_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 7);
    i0.ɵɵtext(1, "Loading referral information\u2026");
    i0.ɵɵelementEnd();
} }
function ReferralDashboardComponent_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.message());
} }
function ReferralDashboardComponent_For_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 9);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const error_r2 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(error_r2);
} }
function ReferralDashboardComponent_Conditional_15_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 28);
    i0.ɵɵlistener("click", function ReferralDashboardComponent_Conditional_15_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.reload()); });
    i0.ɵɵtext(1, " Retry ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("disabled", ctx_r0.pending() > 0);
} }
function ReferralDashboardComponent_Conditional_70_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 21);
    i0.ɵɵtext(1, "Social Media Sharing");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("href", ctx_r0.shareUrl(), i0.ɵɵsanitizeUrl);
} }
function ReferralDashboardComponent_For_76_ng_template_1_Conditional_1_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 38);
    i0.ɵɵlistener("click", function ReferralDashboardComponent_For_76_ng_template_1_Conditional_1_Conditional_9_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r6); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.verificationOpen.set(true)); });
    i0.ɵɵtext(1, " Complete Onboarding ");
    i0.ɵɵelementEnd();
} }
function ReferralDashboardComponent_For_76_ng_template_1_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 33)(1, "label");
    i0.ɵɵtext(2, "Status");
    i0.ɵɵelementStart(3, "ejs-dropdownlist", 34);
    i0.ɵɵlistener("change", function ReferralDashboardComponent_For_76_ng_template_1_Conditional_1_Template_ejs_dropdownlist_change_3_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.loadCommissions()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p", 35);
    i0.ɵɵtext(5, " Available payout: ");
    i0.ɵɵelementStart(6, "strong");
    i0.ɵɵtext(7);
    i0.ɵɵpipe(8, "currency");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(9, ReferralDashboardComponent_For_76_ng_template_1_Conditional_1_Conditional_9_Template, 2, 0, "button", 36);
    i0.ɵɵelementStart(10, "button", 37);
    i0.ɵɵlistener("click", function ReferralDashboardComponent_For_76_ng_template_1_Conditional_1_Template_button_click_10_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.collect()); });
    i0.ɵɵtext(11, " Collect ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "p");
    i0.ɵɵtext(13);
    i0.ɵɵpipe(14, "currency");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("allowFiltering", true)("dataSource", ctx_r0.statuses)("fields", i0.ɵɵpureFunction0(16, _c3))("formControl", ctx_r0.status);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(8, 10, ctx_r0.available, "USD"));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r0.requiresOnboarding() ? 9 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("isPrimary", true)("disabled", ctx_r0.busy() || !ctx_r0.canCollect);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2(" Hold period: ", ctx_r0.commissionInfo()["hold_period"] ?? 30, " days. Minimum payout: ", i0.ɵɵpipeBind2(14, 13, ctx_r0.amount(ctx_r0.commissionInfo()["minimum_payout_amount"]), "USD"), ". ");
} }
function ReferralDashboardComponent_For_76_ng_template_1_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 18)(1, "p");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 37);
    i0.ɵɵlistener("click", function ReferralDashboardComponent_For_76_ng_template_1_Conditional_2_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.redeem()); });
    i0.ɵɵtext(5, " Redeem ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Referral credit: ", i0.ɵɵpipeBind2(3, 3, ctx_r0.balance(), "USD"));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("isPrimary", true)("disabled", ctx_r0.busy() || !ctx_r0.balance());
} }
function ReferralDashboardComponent_For_76_ng_template_1_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 18)(1, "label");
    i0.ɵɵtext(2, "Year");
    i0.ɵɵelementStart(3, "ejs-datepicker", 39);
    i0.ɵɵlistener("change", function ReferralDashboardComponent_For_76_ng_template_1_Conditional_3_Template_ejs_datepicker_change_3_listener() { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.loadRedemptions()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "label");
    i0.ɵɵtext(5, "Month");
    i0.ɵɵelementStart(6, "ejs-dropdownlist", 40);
    i0.ɵɵlistener("change", function ReferralDashboardComponent_For_76_ng_template_1_Conditional_3_Template_ejs_dropdownlist_change_6_listener() { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.loadRedemptions()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("formControl", ctx_r0.year);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("allowFiltering", true)("dataSource", ctx_r0.months)("fields", i0.ɵɵpureFunction0(6, _c3))("formControl", ctx_r0.month)("showClearButton", true);
    i0.ɵɵcontrol();
} }
function ReferralDashboardComponent_For_76_ng_template_1_For_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "e-column", 31);
} if (rf & 2) {
    const col_r11 = ctx.$implicit;
    i0.ɵɵnextContext();
    const grid_r9 = i0.ɵɵreference(5);
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("field", col_r11.field)("headerText", col_r11.headerText)("width", col_r11.width)("type", col_r11.type)("format", col_r11.format)("textAlign", col_r11.textAlign)("headerTextAlign", col_r11.headerTextAlign)("sortComparer", col_r11.type === "date" ? ctx_r0.compareGridDates(grid_r9, col_r11.field) : undefined);
} }
function ReferralDashboardComponent_For_76_ng_template_1_Conditional_9_ng_template_1_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 41);
    i0.ɵɵtext(1, "View");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const row_r12 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵproperty("href", ctx_r0.homeUrl(row_r12), i0.ɵɵsanitizeUrl);
} }
function ReferralDashboardComponent_For_76_ng_template_1_Conditional_9_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, ReferralDashboardComponent_For_76_ng_template_1_Conditional_9_ng_template_1_Conditional_0_Template, 2, 1, "a", 41);
} if (rf & 2) {
    const row_r12 = ctx.$implicit;
    i0.ɵɵconditional(row_r12.referee_id ? 0 : -1);
} }
function ReferralDashboardComponent_For_76_ng_template_1_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "e-column", 32);
    i0.ɵɵtemplate(1, ReferralDashboardComponent_For_76_ng_template_1_Conditional_9_ng_template_1_Template, 1, 1, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("allowSorting", false);
} }
function ReferralDashboardComponent_For_76_ng_template_1_Conditional_10_For_4_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const total_r13 = ctx.$implicit;
    i0.ɵɵtextInterpolate(total_r13.Sum);
} }
function ReferralDashboardComponent_For_76_ng_template_1_Conditional_10_For_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "e-column", 42);
    i0.ɵɵtemplate(1, ReferralDashboardComponent_For_76_ng_template_1_Conditional_10_For_4_ng_template_1_Template, 1, 1, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const field_r14 = ctx.$implicit;
    i0.ɵɵproperty("field", field_r14);
} }
function ReferralDashboardComponent_For_76_ng_template_1_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "e-aggregates")(1, "e-aggregate")(2, "e-columns");
    i0.ɵɵrepeaterCreate(3, ReferralDashboardComponent_For_76_ng_template_1_Conditional_10_For_4_Template, 3, 1, "e-column", 42, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵrepeater(i0.ɵɵpureFunction0(0, _c4));
} }
function ReferralDashboardComponent_For_76_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 29);
    i0.ɵɵconditionalCreate(1, ReferralDashboardComponent_For_76_ng_template_1_Conditional_1_Template, 15, 17);
    i0.ɵɵconditionalCreate(2, ReferralDashboardComponent_For_76_ng_template_1_Conditional_2_Template, 6, 6, "div", 18);
    i0.ɵɵconditionalCreate(3, ReferralDashboardComponent_For_76_ng_template_1_Conditional_3_Template, 7, 7, "div", 18);
    i0.ɵɵelementStart(4, "ejs-grid", 30, 1);
    i0.ɵɵlistener("toolbarClick", function ReferralDashboardComponent_For_76_ng_template_1_Template_ejs_grid_toolbarClick_4_listener($event) { i0.ɵɵrestoreView(_r4); const grid_r9 = i0.ɵɵreference(5); const table_r10 = i0.ɵɵnextContext().$implicit; return i0.ɵɵresetView($event.item.id?.endsWith("_excelexport") && grid_r9.excelExport({ fileName: table_r10.name + ".xlsx" })); });
    i0.ɵɵelementStart(6, "e-columns");
    i0.ɵɵrepeaterCreate(7, ReferralDashboardComponent_For_76_ng_template_1_For_8_Template, 1, 8, "e-column", 31, _forTrack1);
    i0.ɵɵconditionalCreate(9, ReferralDashboardComponent_For_76_ng_template_1_Conditional_9_Template, 3, 1, "e-column", 32);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(10, ReferralDashboardComponent_For_76_ng_template_1_Conditional_10_Template, 5, 1, "e-aggregates");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const table_r10 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵconditional(table_r10.name === "Commissions" ? 1 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(table_r10.name === "Referral Credits" ? 2 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(table_r10.name === "Redemption History" ? 3 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("sortSettings", ctx_r0.dateSortByTable[table_r10.name])("dataSource", table_r10.rows())("allowPaging", true)("allowSorting", true)("allowExcelExport", true)("pageSettings", ctx_r0.pageSettings)("toolbar", i0.ɵɵpureFunction0(12, _c2));
    i0.ɵɵadvance(3);
    i0.ɵɵrepeater(table_r10.columns);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(table_r10.name === "Referrals" ? 9 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(table_r10.name === "Commissions" ? 10 : -1);
} }
function ReferralDashboardComponent_For_76_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "e-tabitem", 24);
    i0.ɵɵtemplate(1, ReferralDashboardComponent_For_76_ng_template_1_Template, 11, 13, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const table_r10 = ctx.$implicit;
    i0.ɵɵproperty("header", i0.ɵɵpureFunction1(1, _c1, table_r10.name));
} }
function ReferralDashboardComponent_Conditional_77_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 7);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.message());
} }
function ReferralDashboardComponent_Conditional_77_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    i0.ɵɵtextInterpolate1(" (", ctx, ") ");
} }
function ReferralDashboardComponent_Conditional_77_Conditional_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "currency");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Referral award amount ", i0.ɵɵpipeBind2(2, 1, ctx_r0.awardValue("referrer_amount_discount"), "USD"), " for subscription.");
} }
function ReferralDashboardComponent_Conditional_77_Conditional_18_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    i0.ɵɵtextInterpolate1(" (", ctx, ") ");
} }
function ReferralDashboardComponent_Conditional_77_Conditional_18_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "currency");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Subscription discount: ", i0.ɵɵpipeBind2(2, 1, ctx_r0.awardValue("referee_amount_discount"), "USD"), ".");
} }
function ReferralDashboardComponent_Conditional_77_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 49)(1, "h4");
    i0.ɵɵtext(2, "Referee Discount ");
    i0.ɵɵconditionalCreate(3, ReferralDashboardComponent_Conditional_77_Conditional_18_Conditional_3_Template, 1, 1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(6, ReferralDashboardComponent_Conditional_77_Conditional_18_Conditional_6_Template, 3, 4, "p");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    let tmp_2_0;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional((tmp_2_0 = ctx_r0.awardDuration("referee")) ? 3 : -1, tmp_2_0);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Referee gets ", ctx_r0.awardValue("referee_percent_discount"), "% off the subscription price.");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.awardValue("referee_amount_discount") ? 6 : -1);
} }
function ReferralDashboardComponent_Conditional_77_Template(rf, ctx) { if (rf & 1) {
    const _r15 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 43);
    i0.ɵɵlistener("close", function ReferralDashboardComponent_Conditional_77_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.program.set(null)); });
    i0.ɵɵelementStart(1, "h3", 44);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "form", 45);
    i0.ɵɵlistener("submit", function ReferralDashboardComponent_Conditional_77_Template_form_submit_3_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(); $event.preventDefault(); return i0.ɵɵresetView(ctx_r0.updateProgram()); });
    i0.ɵɵelement(4, "ejs-textbox", 46);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(5, "button", 47);
    i0.ɵɵtext(6, " Update ");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(7, ReferralDashboardComponent_Conditional_77_Conditional_7_Template, 2, 1, "p", 7);
    i0.ɵɵelementStart(8, "p", 48);
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "section", 49)(11, "h4");
    i0.ɵɵtext(12, "Referrer Award ");
    i0.ɵɵconditionalCreate(13, ReferralDashboardComponent_Conditional_77_Conditional_13_Template, 1, 1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "p");
    i0.ɵɵtext(15);
    i0.ɵɵpipe(16, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(17, ReferralDashboardComponent_Conditional_77_Conditional_17_Template, 3, 4, "p");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(18, ReferralDashboardComponent_Conditional_77_Conditional_18_Template, 7, 3, "section", 49);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    let tmp_10_0;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("isModal", true)("visible", true)("showCloseIcon", true);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.program()?.["program_name"] || ctx_r0.info()["program_name"]);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("formControl", ctx_r0.programCode);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r0.message() ? 7 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.program()?.["program_description"]);
    i0.ɵɵadvance(4);
    i0.ɵɵconditional((tmp_10_0 = ctx_r0.awardDuration("referrer")) ? 13 : -1, tmp_10_0);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("Referral award of ", ctx_r0.awardValue("referrer_percent_discount"), "% of the subscription price. For example, a subscription price of $50 will earn you ", i0.ɵɵpipeBind2(16, 13, 50 * ctx_r0.awardValue("referrer_percent_discount") / 100, "USD"), ".");
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r0.awardValue("referrer_amount_discount") ? 17 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.awardValue("referee_percent_discount") || ctx_r0.awardValue("referee_amount_discount") ? 18 : -1);
} }
function ReferralDashboardComponent_Conditional_78_Template(rf, ctx) { if (rf & 1) {
    const _r16 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 50);
    i0.ɵɵlistener("close", function ReferralDashboardComponent_Conditional_78_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r16); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.emailOpen.set(false)); });
    i0.ɵɵelementStart(1, "p");
    i0.ɵɵtext(2, "Choose your email provider. Review the message before sending.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 18)(4, "a", 41);
    i0.ɵɵtext(5, "Outlook");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "a", 41);
    i0.ɵɵtext(7, "Gmail");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("isModal", true)("visible", true)("showCloseIcon", true);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("href", ctx_r0.emailUrl("outlook"), i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("href", ctx_r0.emailUrl("gmail"), i0.ɵɵsanitizeUrl);
} }
function ReferralDashboardComponent_Conditional_79_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 7);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.message());
} }
function ReferralDashboardComponent_Conditional_79_Template(rf, ctx) { if (rf & 1) {
    const _r17 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 51);
    i0.ɵɵlistener("close", function ReferralDashboardComponent_Conditional_79_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r17); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.verificationOpen.set(false)); });
    i0.ɵɵelementStart(1, "p");
    i0.ɵɵtext(2, " To receive referral funds, complete identity verification with Stripe. ");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(3, ReferralDashboardComponent_Conditional_79_Conditional_3_Template, 2, 1, "p", 7);
    i0.ɵɵelementStart(4, "button", 37);
    i0.ɵɵlistener("click", function ReferralDashboardComponent_Conditional_79_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r17); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.verify()); });
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("isModal", true)("visible", true)("showCloseIcon", !ctx_r0.busy())("closeOnEscape", !ctx_r0.busy());
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r0.message() ? 3 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("isPrimary", true)("disabled", ctx_r0.busy());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.busy() ? "Opening Stripe\uFFFD" : "Verify", " ");
} }
const column = (field, headerText, format) => ({
    field,
    headerText,
    textAlign: "Left",
    headerTextAlign: format && !format.startsWith("MM") ? "Right" : "Left",
    // The template supplies the comparer with its own grid context.
    width: format ? 150 : 180,
    clipMode: "EllipsisWithTooltip",
    ...(format
        ? {
            format,
            type: format.startsWith("MM") ? "date" : "number",
            textAlign: format.startsWith("MM") ? "Left" : "Right",
        }
        : {}),
});
export class ReferralDashboardComponent extends ReferralDashboardModel {
    awardValue(key) {
        const attributes = this.program()?.['program_attributes'];
        const entry = Object.entries(attributes || {}).find(([name]) => name.replaceAll('_', '').toLowerCase() === key.replaceAll('_', '').toLowerCase());
        const value = Number(entry?.[1] ?? 0);
        return Number.isFinite(value) ? value : 0;
    }
    awardDuration(prefix) {
        const attributes = this.program()?.['program_attributes'];
        const cycle = Object.entries(attributes || {}).find(([name]) => name.replaceAll('_', '').toLowerCase() === `${prefix}payoutcycle`);
        const count = this.awardValue(`${prefix}_payout_frequency`);
        if (!count || !cycle)
            return '';
        const unit = String(cycle[1]).toLowerCase();
        return `${count} ${unit === 'monthly' ? 'Months' : unit === 'yearly' ? 'Years' : unit}`;
    }
    compareGridDates = compareGridDates;
    dateSortByTable = {
        Referrals: { columns: [{ field: "create_date", direction: "Descending" }] },
        Commissions: {
            columns: [{ field: "earned_date", direction: "Descending" }],
        },
        "Payout History": {
            columns: [{ field: "paid_date", direction: "Descending" }],
        },
        "Referral Credits": {
            columns: [{ field: "post_date", direction: "Descending" }],
        },
        "Redemption History": {
            columns: [{ field: "redeemed_date", direction: "Descending" }],
        },
    };
    earningsCurrency() {
        return String(this.earnings()["currency"] || "USD");
    }
    visibleTables() {
        const individual = ["individual", "user"].includes(this.session()?.accountType.trim().toLowerCase() || "");
        return this.tables.filter((table) => !individual || table.name !== "Referral Credits");
    }
    pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
    tables = [
        {
            name: "Referrals",
            rows: this.referrals,
            columns: [
                column("referee_name", "Organization"),
                column("subscription", "Subscription"),
                column("program_name", "Program Name"),
                column("create_date", "Date", "MM/dd/yyyy"),
            ],
        },
        {
            name: "Commissions",
            rows: this.commissions,
            columns: [
                column("earned_date", "Date", "MM/dd/yyyy"),
                column("program_name", "Program Code"),
                column("referee_account_name", "Organization"),
                column("source_transaction_number", "Transaction Number"),
                column("source_transaction_type", "Type"),
                column("gross_transaction_amount", "Donation", "C2"),
                column("platform_fee_amount", "Fee", "C2"),
                column("commission_rate", "Your Rate", "P0"),
                column("commission_amount", "Your Earned", "C2"),
                column("status", "Status"),
                column("available_date", "Available Date", "MM/dd/yyyy"),
            ],
        },
        {
            name: "Payout History",
            rows: this.payouts,
            columns: [
                column("paid_date", "Date", "MM/dd/yyyy"),
                column("amount", "Amount", "C2"),
                column("commission_count", "Commission Count", "N0"),
                column("status", "Status"),
            ],
        },
        {
            name: "Referral Credits",
            rows: this.credits,
            columns: [
                column("organization", "Organization"),
                column("subscription", "Subscription"),
                column("program", "Program Name"),
                column("amount", "Credit Amount", "C2"),
                column("post_date", "Post Date", "MM/dd/yyyy hh:mm a"),
            ],
        },
        {
            name: "Redemption History",
            rows: this.redemptions,
            columns: [
                column("organization", "Organization"),
                column("subscription", "Subscription"),
                column("post_date", "Credit Date", "MM/dd/yyyy hh:mm a"),
                column("redeemed_date", "Redeemed Date", "MM/dd/yyyy hh:mm a"),
                column("amount", "Amount", "C2"),
            ],
        },
    ];
    static ɵfac = /*@__PURE__*/ (() => { let ɵReferralDashboardComponent_BaseFactory; return function ReferralDashboardComponent_Factory(__ngFactoryType__) { return (ɵReferralDashboardComponent_BaseFactory || (ɵReferralDashboardComponent_BaseFactory = i0.ɵɵgetInheritedFactory(ReferralDashboardComponent)))(__ngFactoryType__ || ReferralDashboardComponent); }; })();
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ReferralDashboardComponent, selectors: [["app-referral-dashboard"]], features: [i0.ɵɵProvidersFeature([
                PageService,
                SortService,
                SearchService,
                ToolbarService,
                ExcelExportService,
                AggregateService,
            ]), i0.ɵɵInheritDefinitionFeature], ngContentSelectors: _c0, decls: 80, vars: 39, consts: [["content", ""], ["grid", ""], ["template", ""], ["footerTemplate", ""], [1, "referral-dashboard"], [1, "eyebrow"], ["src", "/assets/individual-dashboard/referral-steps.png", "width", "981", "height", "311", "alt", "How referrals work: 1. Share your referral code or link on social or print media. 2. A nonprofit signs up for a subscription. 3. Referral credits are automatically applied when the referee pays, per program terms. 4. Redeem your credit to receive payment directly into your bank account.", 1, "referral-steps"], ["role", "status"], ["role", "status", 1, "notice"], ["role", "alert", 1, "error"], ["ejs-button", "", 3, "disabled"], [1, "metrics"], [1, "earned"], [1, "paid"], [1, "next"], [1, "available"], [1, "pending"], [1, "sharing"], [1, "actions"], ["ejs-button", "", "cssClass", "referral-primary", "iconCss", "bi bi-link-45deg", 3, "click", "disabled"], ["ejs-button", "", "cssClass", "referral-secondary", "iconCss", "bi bi-info-circle", 3, "click"], ["ejs-button", "", "cssClass", "referral-secondary", "iconCss", "bi bi-share", "target", "_blank", "rel", "noopener noreferrer", 3, "href"], ["ejs-button", "", "cssClass", "referral-secondary", "iconCss", "bi bi-envelope", 3, "click", "disabled"], ["cssClass", "referral-tabs", "overflowMode", "Scrollable"], [3, "header"], ["cssClass", "ga-account-dialog referral-program-details-dialog", "header", "Referral Program Details", "width", "720px", 3, "isModal", "visible", "showCloseIcon"], ["cssClass", "ga-account-dialog", "header", "Email Referral Link", "width", "420px", 3, "isModal", "visible", "showCloseIcon"], ["header", "Verify Your Identity", "cssClass", "ga-account-dialog referral-verification-dialog", "width", "420px", 3, "isModal", "visible", "showCloseIcon", "closeOnEscape"], ["ejs-button", "", 3, "click", "disabled"], [1, "table-panel"], ["cssClass", "referral-grid", 3, "toolbarClick", "sortSettings", "dataSource", "allowPaging", "allowSorting", "allowExcelExport", "pageSettings", "toolbar"], ["clipMode", "EllipsisWithTooltip", 3, "field", "headerText", "width", "type", "format", "textAlign", "headerTextAlign", "sortComparer"], ["headerText", "Home Page", "width", "130", "textAlign", "Left", "headerTextAlign", "Left", 3, "allowSorting"], [1, "actions", "payout-actions"], ["popupHeight", "280px", "cssClass", "e-outline", 3, "change", "allowFiltering", "dataSource", "fields", "formControl"], [1, "available-payout"], ["ejs-button", "", "cssClass", "referral-secondary"], ["ejs-button", "", "cssClass", "referral-primary", 3, "click", "isPrimary", "disabled"], ["ejs-button", "", "cssClass", "referral-secondary", 3, "click"], ["start", "Decade", "depth", "Decade", "format", "yyyy", 3, "change", "formControl"], ["popupHeight", "280px", "cssClass", "e-outline", "placeholder", "All months", 3, "change", "allowFiltering", "dataSource", "fields", "formControl", "showClearButton"], ["ejs-button", "", "target", "_blank", "rel", "noopener noreferrer", 3, "href"], ["type", "Sum", "format", "C2", 3, "field"], ["cssClass", "ga-account-dialog referral-program-details-dialog", "header", "Referral Program Details", "width", "720px", 3, "close", "isModal", "visible", "showCloseIcon"], [1, "referral-program-badge"], [1, "referral-program-code-row", 3, "submit"], ["aria-label", "New program code", "placeholder", "Enter New Code", 3, "formControl"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "pinkBtn", 3, "disabled"], [1, "referral-program-description"], [1, "referral-program-award"], ["cssClass", "ga-account-dialog", "header", "Email Referral Link", "width", "420px", 3, "close", "isModal", "visible", "showCloseIcon"], ["header", "Verify Your Identity", "cssClass", "ga-account-dialog referral-verification-dialog", "width", "420px", 3, "close", "isModal", "visible", "showCloseIcon", "closeOnEscape"]], template: function ReferralDashboardComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵprojectionDef();
            i0.ɵɵelementStart(0, "section", 4)(1, "header")(2, "div")(3, "p", 5);
            i0.ɵɵtext(4, "Referral Program");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "h2");
            i0.ɵɵtext(6, "Referral Dashboard");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "p");
            i0.ɵɵtext(8, "Share GiveAnywhere and track your referrals and rewards.");
            i0.ɵɵelementEnd()();
            i0.ɵɵprojection(9);
            i0.ɵɵelementEnd();
            i0.ɵɵelement(10, "img", 6);
            i0.ɵɵconditionalCreate(11, ReferralDashboardComponent_Conditional_11_Template, 2, 0, "p", 7);
            i0.ɵɵconditionalCreate(12, ReferralDashboardComponent_Conditional_12_Template, 2, 1, "p", 8);
            i0.ɵɵrepeaterCreate(13, ReferralDashboardComponent_For_14_Template, 2, 1, "p", 9, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵconditionalCreate(15, ReferralDashboardComponent_Conditional_15_Template, 2, 1, "button", 10);
            i0.ɵɵelementStart(16, "div", 11)(17, "div", 12)(18, "span");
            i0.ɵɵtext(19, "Total Earned");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(20, "strong");
            i0.ɵɵtext(21);
            i0.ɵɵpipe(22, "currency");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "small");
            i0.ɵɵtext(24);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(25, "div", 13)(26, "span");
            i0.ɵɵtext(27, "Paid Out");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(28, "strong");
            i0.ɵɵtext(29);
            i0.ɵɵpipe(30, "currency");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(31, "small");
            i0.ɵɵtext(32);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(33, "div", 14)(34, "span");
            i0.ɵɵtext(35, "Next Payout");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(36, "strong");
            i0.ɵɵtext(37);
            i0.ɵɵpipe(38, "currency");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(39, "small");
            i0.ɵɵtext(40);
            i0.ɵɵpipe(41, "date");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(42, "div", 15)(43, "span");
            i0.ɵɵtext(44, "Available");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(45, "strong");
            i0.ɵɵtext(46);
            i0.ɵɵpipe(47, "currency");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(48, "small");
            i0.ɵɵtext(49);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(50, "div", 16)(51, "span");
            i0.ɵɵtext(52, "Pending");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(53, "strong");
            i0.ɵɵtext(54);
            i0.ɵɵpipe(55, "currency");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(56, "small");
            i0.ɵɵtext(57);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(58, "section", 17)(59, "h3");
            i0.ɵɵtext(60);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(61, "p");
            i0.ɵɵtext(62, " Referral Code : ");
            i0.ɵɵelementStart(63, "strong");
            i0.ɵɵtext(64);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(65, "div", 18)(66, "button", 19);
            i0.ɵɵlistener("click", function ReferralDashboardComponent_Template_button_click_66_listener() { return ctx.copyLink(); });
            i0.ɵɵtext(67, " Copy Referral Link ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(68, "button", 20);
            i0.ɵɵlistener("click", function ReferralDashboardComponent_Template_button_click_68_listener() { return ctx.details(); });
            i0.ɵɵtext(69, " Program Details ");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(70, ReferralDashboardComponent_Conditional_70_Template, 2, 1, "a", 21);
            i0.ɵɵelementStart(71, "button", 22);
            i0.ɵɵlistener("click", function ReferralDashboardComponent_Template_button_click_71_listener() { return ctx.emailOpen.set(true); });
            i0.ɵɵtext(72, " Email Referral Link ");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(73, "ejs-tab", 23)(74, "e-tabitems");
            i0.ɵɵrepeaterCreate(75, ReferralDashboardComponent_For_76_Template, 3, 3, "e-tabitem", 24, _forTrack0);
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(77, ReferralDashboardComponent_Conditional_77_Template, 19, 16, "ejs-dialog", 25);
            i0.ɵɵconditionalCreate(78, ReferralDashboardComponent_Conditional_78_Template, 8, 5, "ejs-dialog", 26);
            i0.ɵɵconditionalCreate(79, ReferralDashboardComponent_Conditional_79_Template, 6, 8, "ejs-dialog", 27);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(11);
            i0.ɵɵconditional(ctx.pending() ? 11 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.message() ? 12 : -1);
            i0.ɵɵadvance();
            i0.ɵɵrepeater(ctx.errorMessages());
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.errorMessages().length ? 15 : -1);
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.earnings()["total_earned"] == null ? "\uFFFD" : i0.ɵɵpipeBind2(22, 21, ctx.amount(ctx.earnings()["total_earned"]), ctx.earningsCurrency()));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1("", ctx.earnings()["commission_count"] ?? 0, " Commissions");
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.earnings()["paid_out"] == null ? "\uFFFD" : i0.ɵɵpipeBind2(30, 24, ctx.amount(ctx.earnings()["paid_out"]), ctx.earningsCurrency()));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1("", ctx.earnings()["paid_count"] ?? 0, " Transactions Paid");
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.earnings()["next_payout_amount"] == null ? "\uFFFD" : i0.ɵɵpipeBind2(38, 27, ctx.amount(ctx.earnings()["next_payout_amount"]), ctx.earningsCurrency()));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.earnings()["next_payout_date"] ? i0.ɵɵpipeBind2(41, 30, ctx.date(ctx.earnings()["next_payout_date"]), "MM/dd/yyyy") : "No payout scheduled");
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.earnings()["available"] == null ? "\uFFFD" : i0.ɵɵpipeBind2(47, 33, ctx.amount(ctx.earnings()["available"]), ctx.earningsCurrency()));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1("", ctx.earnings()["available_count"] ?? 0, " Commissions");
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.earnings()["pending"] == null ? "\uFFFD" : i0.ɵɵpipeBind2(55, 36, ctx.amount(ctx.earnings()["pending"]), ctx.earningsCurrency()));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1("", ctx.earnings()["pending_count"] ?? 0, " Pending Approval");
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.info()["program_name"] || "Your Referral Program");
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.info()["referral_code"] || "\uFFFD");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", !ctx.link());
            i0.ɵɵadvance(4);
            i0.ɵɵconditional(ctx.info()["program_id"] ? 70 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", !ctx.link());
            i0.ɵɵadvance(4);
            i0.ɵɵrepeater(ctx.visibleTables());
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.program() ? 77 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.emailOpen() ? 78 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.verificationOpen() ? 79 : -1);
        } }, dependencies: [ReactiveFormsModule, i1.ɵNgNoValidate, i1.NgControlStatus, i1.NgControlStatusGroup, i1.FormControlDirective, ButtonModule, i2.ButtonComponent, DatePickerModule, i3.DatePickerComponent, DropDownListModule, i4.DropDownListComponent, GridModule, i5.GridComponent, i5.ColumnDirective, i5.ColumnsDirective, i5.AggregateColumnDirective, i5.AggregateColumnsDirective, i5.AggregateDirective, i5.AggregatesDirective, TextBoxModule, i6.TextBoxComponent, TabModule, i7.TabComponent, i7.TabItemDirective, i7.TabItemsDirective, DialogModule, i8.DialogComponent, CurrencyPipe,
            DatePipe], styles: ["[_nghost-%COMP%]{display:block;min-width:0}.referral-dashboard[_ngcontent-%COMP%]{color:#101943;min-width:0}header[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:24px}h2[_ngcontent-%COMP%]{font-size:28px;margin:0 0 8px}h3[_ngcontent-%COMP%]{font-size:19px;margin:0 0 16px}p[_ngcontent-%COMP%]{line-height:1.5}.eyebrow[_ngcontent-%COMP%]{font-size:12px;color:#00885b;text-transform:uppercase;font-weight:700;margin:0 0 6px}.metrics[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin-bottom:24px}.metrics[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{padding:16px;border:1px solid #ddd;border-radius:4px;background:#fff}.metrics[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .metrics[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{display:block;color:#52637a}.metrics[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block;font-size:18px;font-weight:500;margin:2px 0}.sharing[_ngcontent-%COMP%]{padding:20px;border:1px solid #dce9e3;border-radius:10px;margin-bottom:24px}.actions[_ngcontent-%COMP%]{display:flex;align-items:center;flex-wrap:wrap;gap:12px;margin:16px 0}.actions[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{min-width:160px;max-width:240px}label[_ngcontent-%COMP%]{display:block;font-weight:600}label[_ngcontent-%COMP%]   ejs-textbox[_ngcontent-%COMP%], label[_ngcontent-%COMP%]   ejs-dropdownlist[_ngcontent-%COMP%], label[_ngcontent-%COMP%]   ejs-datepicker[_ngcontent-%COMP%]{display:block;margin-top:8px}.table-panel[_ngcontent-%COMP%]{padding:16px 0;min-width:0}.notice[_ngcontent-%COMP%]{padding:12px;background:#e9f8f1;border-radius:6px}.error[_ngcontent-%COMP%]{color:#a31b22}dl[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr;gap:8px}dd[_ngcontent-%COMP%]{margin:0}form[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{margin-top:16px}[_nghost-%COMP%]     .e-grid .e-toolbar .e-search-wrapper{width:auto}[_nghost-%COMP%]     .e-grid .e-gridheader{border-top:0}@media(max-width:1000px){.metrics[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:550px){header[_ngcontent-%COMP%]{align-items:flex-start;flex-direction:column}.metrics[_ngcontent-%COMP%]{grid-template-columns:1fr}.sharing[_ngcontent-%COMP%]{padding:14px}.actions[_ngcontent-%COMP%]{align-items:stretch}.actions[_ngcontent-%COMP%] > *[_ngcontent-%COMP%]{max-width:100%}h2[_ngcontent-%COMP%]{font-size:24px}}\r\n\r\n.referral-steps[_ngcontent-%COMP%]{display:block;width:100%;max-width:981px;height:auto;margin:0 auto 24px}\r\n\r\n.metrics[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:14px;text-transform:uppercase}.metrics[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{font-size:12px}.metrics[_ngcontent-%COMP%]   .earned[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .metrics[_ngcontent-%COMP%]   .available[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#0d6efd}.metrics[_ngcontent-%COMP%]   .paid[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#00885b}.metrics[_ngcontent-%COMP%]   .next[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#009fbe}.metrics[_ngcontent-%COMP%]   .pending[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#a56b00}\r\n\r\n.sharing[_ngcontent-%COMP%]{background:linear-gradient(110deg,#f1fbf6,#faf7ff);border-color:#d9e9e1}\r\n.payout-actions[_ngcontent-%COMP%]{padding:18px;background:#f4faf7;border:1px solid #dcebe3;border-radius:10px;align-items:flex-end}\r\n.available-payout[_ngcontent-%COMP%]{margin:0 auto 4px 0;color:#315649}.available-payout[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block;font-size:24px;color:#00885b;margin-top:5px}\r\n[_nghost-%COMP%]     .e-btn.referral-primary, [_nghost-%COMP%]     .e-btn.referral-secondary{min-height:40px;padding:10px 16px;border-radius:7px;text-transform:none;font-weight:600;box-shadow:none}\r\n[_nghost-%COMP%]     .e-btn.referral-primary:not(:disabled){background:#00885b;border-color:#00885b;color:white}\r\n[_nghost-%COMP%]     .e-btn.referral-secondary:not(:disabled){background:white;border:1px solid #d6c5eb;color:#542488}\r\n[_nghost-%COMP%]     .e-btn.referral-primary:not(:disabled):hover{background:#006c48}\r\n[_nghost-%COMP%]     .e-btn.referral-secondary:not(:disabled):hover{background:#f1eafa}\r\n[_nghost-%COMP%]     .e-btn:focus-visible{outline:2px solid #542488;outline-offset:3px}\r\n[_nghost-%COMP%]     .referral-tabs .e-tab-header{background:#f7f4fb;border-radius:9px;padding:6px}\r\n[_nghost-%COMP%]     .referral-tabs .e-tab-header .e-toolbar-item .e-tab-wrap .e-tab-text{color:#542488;font-weight:600;text-transform:none}\r\n[_nghost-%COMP%]     .referral-tabs .e-tab-header .e-toolbar-item.e-active .e-tab-wrap{background:#e0f3e9;border-radius:6px}\r\n[_nghost-%COMP%]     .referral-tabs .e-tab-header .e-toolbar-item.e-active .e-tab-wrap .e-tab-text{color:#00885b}\r\n[_nghost-%COMP%]     .referral-tabs .e-tab-header .e-indicator{background:#00885b}\r\n[_nghost-%COMP%]     .referral-grid.e-grid{border:1px solid #e0dbea;border-radius:8px;overflow:hidden}\r\n[_nghost-%COMP%]     .referral-grid.e-grid .e-headercell{background:#542488;color:white}\r\n[_nghost-%COMP%]     .referral-grid.e-grid .e-headertext{font-weight:600}\r\n[_nghost-%COMP%]     .referral-grid.e-grid .e-toolbar{background:#f8f6fc;padding:8px}\r\n[_nghost-%COMP%]     .referral-grid.e-grid .e-altrow .e-rowcell{background:#f8fbfa}\r\n[_nghost-%COMP%]     .referral-grid.e-grid .e-gridpager .e-currentitem{background:#00885b;color:white}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ReferralDashboardComponent, [{
        type: Component,
        args: [{ selector: "app-referral-dashboard", imports: [
                    CurrencyPipe,
                    DatePipe,
                    ReactiveFormsModule,
                    ButtonModule,
                    DatePickerModule,
                    DropDownListModule,
                    GridModule,
                    TextBoxModule,
                    TabModule,
                    DialogModule,
                ], providers: [
                    PageService,
                    SortService,
                    SearchService,
                    ToolbarService,
                    ExcelExportService,
                    AggregateService,
                ], template: "<section class=\"referral-dashboard\">\n  <header>\n    <div>\n      <p class=\"eyebrow\">Referral Program</p>\n      <h2>Referral Dashboard</h2>\n      <p>Share GiveAnywhere and track your referrals and rewards.</p>\n    </div>\n    <ng-content />\n  </header>\n  <img\n    class=\"referral-steps\"\n    src=\"/assets/individual-dashboard/referral-steps.png\"\n    width=\"981\"\n    height=\"311\"\n    alt=\"How referrals work: 1. Share your referral code or link on social or print media. 2. A nonprofit signs up for a subscription. 3. Referral credits are automatically applied when the referee pays, per program terms. 4. Redeem your credit to receive payment directly into your bank account.\"\n  />\n  @if (pending()) {\n    <p role=\"status\">Loading referral information\u2026</p>\n  }\n  @if (message()) {\n    <p class=\"notice\" role=\"status\">{{ message() }}</p>\n  }\n  @for (error of errorMessages(); track error) {\n    <p class=\"error\" role=\"alert\">{{ error }}</p>\n  }\n  @if (errorMessages().length) {\n    <button ejs-button (click)=\"reload()\" [disabled]=\"pending() > 0\">\n      Retry\n    </button>\n  }\n  <div class=\"metrics\">\n    <div class=\"earned\">\n      <span>Total Earned</span\n      ><strong>{{\n        earnings()[\"total_earned\"] == null\n          ? \"\uFFFD\"\n          : (amount(earnings()[\"total_earned\"]) | currency: earningsCurrency())\n      }}</strong\n      ><small>{{ earnings()[\"commission_count\"] ?? 0 }} Commissions</small>\n    </div>\n    <div class=\"paid\">\n      <span>Paid Out</span\n      ><strong>{{\n        earnings()[\"paid_out\"] == null\n          ? \"\uFFFD\"\n          : (amount(earnings()[\"paid_out\"]) | currency: earningsCurrency())\n      }}</strong\n      ><small>{{ earnings()[\"paid_count\"] ?? 0 }} Transactions Paid</small>\n    </div>\n    <div class=\"next\">\n      <span>Next Payout</span\n      ><strong>{{\n        earnings()[\"next_payout_amount\"] == null\n          ? \"\uFFFD\"\n          : (amount(earnings()[\"next_payout_amount\"])\n            | currency: earningsCurrency())\n      }}</strong\n      ><small>{{\n        earnings()[\"next_payout_date\"]\n          ? (date(earnings()[\"next_payout_date\"]) | date: \"MM/dd/yyyy\")\n          : \"No payout scheduled\"\n      }}</small>\n    </div>\n    <div class=\"available\">\n      <span>Available</span\n      ><strong>{{\n        earnings()[\"available\"] == null\n          ? \"\uFFFD\"\n          : (amount(earnings()[\"available\"]) | currency: earningsCurrency())\n      }}</strong\n      ><small>{{ earnings()[\"available_count\"] ?? 0 }} Commissions</small>\n    </div>\n    <div class=\"pending\">\n      <span>Pending</span\n      ><strong>{{\n        earnings()[\"pending\"] == null\n          ? \"\uFFFD\"\n          : (amount(earnings()[\"pending\"]) | currency: earningsCurrency())\n      }}</strong\n      ><small>{{ earnings()[\"pending_count\"] ?? 0 }} Pending Approval</small>\n    </div>\n  </div>\n  <section class=\"sharing\">\n    <h3>{{ info()[\"program_name\"] || \"Your Referral Program\" }}</h3>\n    <p>\n      Referral Code : <strong>{{ info()[\"referral_code\"] || \"\uFFFD\" }}</strong>\n    </p>\n    <div class=\"actions\">\n      <button\n        ejs-button\n        cssClass=\"referral-primary\"\n        iconCss=\"bi bi-link-45deg\"\n        [disabled]=\"!link()\"\n        (click)=\"copyLink()\"\n      >\n        Copy Referral Link\n      </button>\n      <button\n        ejs-button\n        cssClass=\"referral-secondary\"\n        iconCss=\"bi bi-info-circle\"\n        (click)=\"details()\"\n      >\n        Program Details\n      </button>\n      @if (info()[\"program_id\"]) {\n        <a\n          ejs-button\n          cssClass=\"referral-secondary\"\n          iconCss=\"bi bi-share\"\n          [href]=\"shareUrl()\"\n          target=\"_blank\"\n          rel=\"noopener noreferrer\"\n          >Social Media Sharing</a\n        >\n      }\n      <button\n        ejs-button\n        cssClass=\"referral-secondary\"\n        iconCss=\"bi bi-envelope\"\n        [disabled]=\"!link()\"\n        (click)=\"emailOpen.set(true)\"\n      >\n        Email Referral Link\n      </button>\n    </div>\n  </section>\n  <ejs-tab cssClass=\"referral-tabs\" overflowMode=\"Scrollable\">\n    <e-tabitems>\n      @for (table of visibleTables(); track table.name) {\n        <e-tabitem [header]=\"{ text: table.name, iconCss: 'bi bi-table' }\"\n          ><ng-template #content>\n            <div class=\"table-panel\">\n              @if (table.name === \"Commissions\") {\n                <div class=\"actions payout-actions\">\n                  <label\n                    >Status<ejs-dropdownlist popupHeight=\"280px\" [allowFiltering]=\"true\"\n                      cssClass=\"e-outline\"\n                      [dataSource]=\"statuses\"\n                      [fields]=\"{ text: 'name', value: 'value' }\"\n                      [formControl]=\"status\"\n                      (change)=\"loadCommissions()\"\n                  /></label>\n                  <p class=\"available-payout\">\n                    Available payout:\n                    <strong>{{ available | currency: \"USD\" }}</strong>\n                  </p>\n                  @if (requiresOnboarding()) {\n                    <button\n                      ejs-button\n                      cssClass=\"referral-secondary\"\n                      (click)=\"verificationOpen.set(true)\"\n                    >\n                      Complete Onboarding\n                    </button>\n                  }\n                  <button\n                    ejs-button\n                    cssClass=\"referral-primary\"\n                    [isPrimary]=\"true\"\n                    [disabled]=\"busy() || !canCollect\"\n                    (click)=\"collect()\"\n                  >\n                    Collect\n                  </button>\n                </div>\n                <p>\n                  Hold period: {{ commissionInfo()[\"hold_period\"] ?? 30 }} days.\n                  Minimum payout:\n                  {{\n                    amount(commissionInfo()[\"minimum_payout_amount\"])\n                      | currency: \"USD\"\n                  }}.\n                </p>\n              }\n              @if (table.name === \"Referral Credits\") {\n                <div class=\"actions\">\n                  <p>Referral credit: {{ balance() | currency: \"USD\" }}</p>\n                  <button\n                    ejs-button\n                    cssClass=\"referral-primary\"\n                    [isPrimary]=\"true\"\n                    [disabled]=\"busy() || !balance()\"\n                    (click)=\"redeem()\"\n                  >\n                    Redeem\n                  </button>\n                </div>\n              }\n              @if (table.name === \"Redemption History\") {\n                <div class=\"actions\">\n                  <label\n                    >Year<ejs-datepicker\n                      [formControl]=\"year\"\n                      start=\"Decade\"\n                      depth=\"Decade\"\n                      format=\"yyyy\"\n                      (change)=\"loadRedemptions()\"\n                  /></label>\n                  <label\n                    >Month<ejs-dropdownlist popupHeight=\"280px\" [allowFiltering]=\"true\"\n                      cssClass=\"e-outline\"\n                      [dataSource]=\"months\"\n                      [fields]=\"{ text: 'name', value: 'value' }\"\n                      [formControl]=\"month\"\n                      [showClearButton]=\"true\"\n                      placeholder=\"All months\"\n                      (change)=\"loadRedemptions()\"\n                  /></label>\n                </div>\n              }\n              <ejs-grid\n                [sortSettings]=\"dateSortByTable[table.name]\"\n                #grid\n                cssClass=\"referral-grid\"\n                [dataSource]=\"table.rows()\"\n                [allowPaging]=\"true\"\n                [allowSorting]=\"true\"\n                [allowExcelExport]=\"true\"\n                [pageSettings]=\"pageSettings\"\n                [toolbar]=\"['Search', 'ExcelExport']\"\n                (toolbarClick)=\"\n                  $event.item.id?.endsWith('_excelexport') &&\n                    grid.excelExport({ fileName: table.name + '.xlsx' })\n                \"\n              >\n                <e-columns>\n                  @for (col of table.columns; track col.field) {\n                    <e-column\n                      [field]=\"col.field\"\n                      [headerText]=\"col.headerText\"\n                      [width]=\"col.width\"\n                      [type]=\"col.type\"\n                      [format]=\"col.format\"\n                      [textAlign]=\"col.textAlign\"\n                      [headerTextAlign]=\"col.headerTextAlign\"\n                      [sortComparer]=\"\n                        col.type === 'date' ? compareGridDates(grid, col.field!) : undefined\n                      \"\n                      clipMode=\"EllipsisWithTooltip\"\n                    />\n                  }\n                  @if (table.name === \"Referrals\") {\n                    <e-column\n                      headerText=\"Home Page\"\n                      width=\"130\"\n                      [allowSorting]=\"false\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                      ><ng-template #template let-row>\n                        @if (row.referee_id) {\n                          <a\n                            ejs-button\n                            [href]=\"homeUrl(row)\"\n                            target=\"_blank\"\n                            rel=\"noopener noreferrer\"\n                            >View</a\n                          >\n                        }\n                      </ng-template></e-column\n                    >\n                  }\n                </e-columns>\n                @if (table.name === \"Commissions\") {\n                  <e-aggregates\n                    ><e-aggregate\n                      ><e-columns>\n                        @for (\n                          field of [\n                            \"gross_transaction_amount\",\n                            \"platform_fee_amount\",\n                            \"commission_amount\",\n                          ];\n                          track field\n                        ) {\n                          <e-column [field]=\"field\" type=\"Sum\" format=\"C2\"\n                            ><ng-template #footerTemplate let-total>{{\n                              total.Sum\n                            }}</ng-template></e-column\n                          >\n                        }\n                      </e-columns></e-aggregate\n                    ></e-aggregates\n                  >\n                }\n              </ejs-grid>\n            </div>\n          </ng-template></e-tabitem\n        >\n      }\n    </e-tabitems>\n  </ejs-tab>\n  @if (program()) {\n    <ejs-dialog\n      cssClass=\"ga-account-dialog referral-program-details-dialog\"\n      header=\"Referral Program Details\"\n      [isModal]=\"true\"\n      [visible]=\"true\"\n      width=\"720px\"\n      [showCloseIcon]=\"true\"\n      (close)=\"program.set(null)\"\n    >\n      <h3 class=\"referral-program-badge\">{{ program()?.[\"program_name\"] || info()[\"program_name\"] }}</h3>\n      <form class=\"referral-program-code-row\" (submit)=\"$event.preventDefault(); updateProgram()\">\n        <ejs-textbox aria-label=\"New program code\"\n            [formControl]=\"programCode\"\n            placeholder=\"Enter New Code\" />\n        <button\n          ejs-button\n          type=\"submit\"\n          class=\"btn custom-btn pinkBtn\"\n          [disabled]=\"busy()\"\n        >\n          Update\n        </button>\n      </form>\n      @if (message()) { <p role=\"status\">{{ message() }}</p> }\n      <p class=\"referral-program-description\">{{ program()?.[\"program_description\"] }}</p>\n      <section class=\"referral-program-award\">\n        <h4>Referrer Award @if (awardDuration('referrer'); as duration) { ({{ duration }}) }</h4>\n        <p>Referral award of {{ awardValue('referrer_percent_discount') }}% of the subscription price. For example, a subscription price of $50 will earn you {{ (50 * awardValue('referrer_percent_discount') / 100) | currency:'USD' }}.</p>\n        @if (awardValue('referrer_amount_discount')) {\n          <p>Referral award amount {{ awardValue('referrer_amount_discount') | currency:'USD' }} for subscription.</p>\n        }\n      </section>\n      @if (awardValue('referee_percent_discount') || awardValue('referee_amount_discount')) {\n        <section class=\"referral-program-award\">\n          <h4>Referee Discount @if (awardDuration('referee'); as duration) { ({{ duration }}) }</h4>\n          <p>Referee gets {{ awardValue('referee_percent_discount') }}% off the subscription price.</p>\n          @if (awardValue('referee_amount_discount')) { <p>Subscription discount: {{ awardValue('referee_amount_discount') | currency:'USD' }}.</p> }\n        </section>\n      }\n    </ejs-dialog>\n  }\n  @if (emailOpen()) {\n    <ejs-dialog\n      cssClass=\"ga-account-dialog\"\n      header=\"Email Referral Link\"\n      [isModal]=\"true\"\n      [visible]=\"true\"\n      width=\"420px\"\n      [showCloseIcon]=\"true\"\n      (close)=\"emailOpen.set(false)\"\n      ><p>Choose your email provider. Review the message before sending.</p>\n      <div class=\"actions\">\n        <a\n          ejs-button\n          [href]=\"emailUrl('outlook')\"\n          target=\"_blank\"\n          rel=\"noopener noreferrer\"\n          >Outlook</a\n        ><a\n          ejs-button\n          [href]=\"emailUrl('gmail')\"\n          target=\"_blank\"\n          rel=\"noopener noreferrer\"\n          >Gmail</a\n        >\n      </div></ejs-dialog\n    >\n  }\n  @if (verificationOpen()) {\n    <ejs-dialog\n      header=\"Verify Your Identity\"\n      [isModal]=\"true\"\n      [visible]=\"true\"\n      cssClass=\"ga-account-dialog referral-verification-dialog\"\n      width=\"420px\"\n      [showCloseIcon]=\"!busy()\"\n      [closeOnEscape]=\"!busy()\"\n      (close)=\"verificationOpen.set(false)\"\n      ><p>\n        To receive referral funds, complete identity verification with Stripe.\n      </p>\n      @if (message()) {\n        <p role=\"status\">{{ message() }}</p>\n      }\n      <button\n        ejs-button\n        cssClass=\"referral-primary\"\n        [isPrimary]=\"true\"\n        [disabled]=\"busy()\"\n        (click)=\"verify()\"\n      >\n        {{ busy() ? \"Opening Stripe\uFFFD\" : \"Verify\" }}\n      </button></ejs-dialog\n    >\n  }\n</section>\n", styles: [":host{display:block;min-width:0}.referral-dashboard{color:#101943;min-width:0}header{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:24px}h2{font-size:28px;margin:0 0 8px}h3{font-size:19px;margin:0 0 16px}p{line-height:1.5}.eyebrow{font-size:12px;color:#00885b;text-transform:uppercase;font-weight:700;margin:0 0 6px}.metrics{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin-bottom:24px}.metrics>div{padding:16px;border:1px solid #ddd;border-radius:4px;background:#fff}.metrics span,.metrics small{display:block;color:#52637a}.metrics strong{display:block;font-size:18px;font-weight:500;margin:2px 0}.sharing{padding:20px;border:1px solid #dce9e3;border-radius:10px;margin-bottom:24px}.actions{display:flex;align-items:center;flex-wrap:wrap;gap:12px;margin:16px 0}.actions label{min-width:160px;max-width:240px}label{display:block;font-weight:600}label ejs-textbox,label ejs-dropdownlist,label ejs-datepicker{display:block;margin-top:8px}.table-panel{padding:16px 0;min-width:0}.notice{padding:12px;background:#e9f8f1;border-radius:6px}.error{color:#a31b22}dl{display:grid;grid-template-columns:1fr 1fr;gap:8px}dd{margin:0}form button{margin-top:16px}:host ::ng-deep .e-grid .e-toolbar .e-search-wrapper{width:auto}:host ::ng-deep .e-grid .e-gridheader{border-top:0}@media(max-width:1000px){.metrics{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:550px){header{align-items:flex-start;flex-direction:column}.metrics{grid-template-columns:1fr}.sharing{padding:14px}.actions{align-items:stretch}.actions>*{max-width:100%}h2{font-size:24px}}\r\n\r\n.referral-steps{display:block;width:100%;max-width:981px;height:auto;margin:0 auto 24px}\r\n\r\n.metrics span{font-size:14px;text-transform:uppercase}.metrics small{font-size:12px}.metrics .earned span,.metrics .available span{color:#0d6efd}.metrics .paid span{color:#00885b}.metrics .next span{color:#009fbe}.metrics .pending span{color:#a56b00}\r\n\r\n.sharing{background:linear-gradient(110deg,#f1fbf6,#faf7ff);border-color:#d9e9e1}\r\n.payout-actions{padding:18px;background:#f4faf7;border:1px solid #dcebe3;border-radius:10px;align-items:flex-end}\r\n.available-payout{margin:0 auto 4px 0;color:#315649}.available-payout strong{display:block;font-size:24px;color:#00885b;margin-top:5px}\r\n:host ::ng-deep .e-btn.referral-primary,:host ::ng-deep .e-btn.referral-secondary{min-height:40px;padding:10px 16px;border-radius:7px;text-transform:none;font-weight:600;box-shadow:none}\r\n:host ::ng-deep .e-btn.referral-primary:not(:disabled){background:#00885b;border-color:#00885b;color:white}\r\n:host ::ng-deep .e-btn.referral-secondary:not(:disabled){background:white;border:1px solid #d6c5eb;color:#542488}\r\n:host ::ng-deep .e-btn.referral-primary:not(:disabled):hover{background:#006c48}\r\n:host ::ng-deep .e-btn.referral-secondary:not(:disabled):hover{background:#f1eafa}\r\n:host ::ng-deep .e-btn:focus-visible{outline:2px solid #542488;outline-offset:3px}\r\n:host ::ng-deep .referral-tabs .e-tab-header{background:#f7f4fb;border-radius:9px;padding:6px}\r\n:host ::ng-deep .referral-tabs .e-tab-header .e-toolbar-item .e-tab-wrap .e-tab-text{color:#542488;font-weight:600;text-transform:none}\r\n:host ::ng-deep .referral-tabs .e-tab-header .e-toolbar-item.e-active .e-tab-wrap{background:#e0f3e9;border-radius:6px}\r\n:host ::ng-deep .referral-tabs .e-tab-header .e-toolbar-item.e-active .e-tab-wrap .e-tab-text{color:#00885b}\r\n:host ::ng-deep .referral-tabs .e-tab-header .e-indicator{background:#00885b}\r\n:host ::ng-deep .referral-grid.e-grid{border:1px solid #e0dbea;border-radius:8px;overflow:hidden}\r\n:host ::ng-deep .referral-grid.e-grid .e-headercell{background:#542488;color:white}\r\n:host ::ng-deep .referral-grid.e-grid .e-headertext{font-weight:600}\r\n:host ::ng-deep .referral-grid.e-grid .e-toolbar{background:#f8f6fc;padding:8px}\r\n:host ::ng-deep .referral-grid.e-grid .e-altrow .e-rowcell{background:#f8fbfa}\r\n:host ::ng-deep .referral-grid.e-grid .e-gridpager .e-currentitem{background:#00885b;color:white}\r\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ReferralDashboardComponent, { className: "ReferralDashboardComponent", filePath: "src/app/features/my-account/referral-dashboard.component.ts", lineNumber: 68 }); })();
