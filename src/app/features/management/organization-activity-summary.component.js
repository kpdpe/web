import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { appEnvironment } from '../../core/config/app-environment';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, forkJoin, from, map, of, switchMap } from 'rxjs';
import { AccumulationChartModule, AccumulationTooltipService, AreaSeriesService, CategoryService, ChartModule, PieSeriesService, TooltipService, } from '@syncfusion/ej2-angular-charts';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ReportingService, arrayFromApi } from '../reporting/reporting.service';
import { CrmService } from '../crm/crm.service';
import { organizationSummary } from './organization-summary.model';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-popups";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@syncfusion/ej2-angular-charts";
const _c0 = () => ({ width: 0 });
const _c1 = a0 => ({ border: a0 });
const _c2 = () => ({ width: 3, color: "#087cff" });
const _c3 = () => ({ visible: true, width: 5, height: 5, fill: "#087cff" });
const _c4 = () => ({ enable: false });
const _c5 = () => ({ visible: false });
const _forTrack0 = ($index, $item) => $item.label;
const _forTrack1 = ($index, $item) => $item.name;
function OrganizationActivitySummaryComponent_Conditional_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 12);
    i0.ɵɵtext(1, "View All Reports \u2192");
    i0.ɵɵelementEnd();
} }
function OrganizationActivitySummaryComponent_Conditional_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 14);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Loading ", ctx_r0.platformScope() ? "platform" : "organization", " activity\u2026");
} }
function OrganizationActivitySummaryComponent_Conditional_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 15);
    i0.ɵɵtext(1, "Some activity could not be loaded. Unavailable totals are shown as \u2014.");
    i0.ɵɵelementEnd();
} }
function OrganizationActivitySummaryComponent_For_27_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "i", 30);
} }
function OrganizationActivitySummaryComponent_For_27_Conditional_4_Case_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelement(0, "circle", 34)(1, "path", 35);
} }
function OrganizationActivitySummaryComponent_For_27_Conditional_4_Case_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelement(0, "path", 33);
} }
function OrganizationActivitySummaryComponent_For_27_Conditional_4_Case_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelement(0, "path", 36)(1, "path", 37)(2, "path", 38);
} }
function OrganizationActivitySummaryComponent_For_27_Conditional_4_Case_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelement(0, "circle", 39)(1, "circle", 40)(2, "path", 41)(3, "path", 42);
} }
function OrganizationActivitySummaryComponent_For_27_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "svg", 31);
    i0.ɵɵconditionalCreate(1, OrganizationActivitySummaryComponent_For_27_Conditional_4_Case_1_Template, 2, 0)(2, OrganizationActivitySummaryComponent_For_27_Conditional_4_Case_2_Template, 1, 0, ":svg:path", 33)(3, OrganizationActivitySummaryComponent_For_27_Conditional_4_Case_3_Template, 3, 0)(4, OrganizationActivitySummaryComponent_For_27_Conditional_4_Case_4_Template, 4, 0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    let tmp_11_0;
    const card_r2 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_11_0 = card_r2.key) === "donations" ? 1 : tmp_11_0 === "donors" ? 2 : tmp_11_0 === "revenue" ? 3 : tmp_11_0 === "contacts" ? 4 : -1);
} }
function OrganizationActivitySummaryComponent_For_27_Conditional_15_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 43);
    i0.ɵɵlistener("click", function OrganizationActivitySummaryComponent_For_27_Conditional_15_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r3); const card_r2 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.feeHelp.set(card_r2)); });
    i0.ɵɵelement(1, "i", 44);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const card_r2 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵattribute("aria-label", "About " + card_r2.label);
} }
function OrganizationActivitySummaryComponent_For_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 28)(1, "a", 29)(2, "span", 20);
    i0.ɵɵconditionalCreate(3, OrganizationActivitySummaryComponent_For_27_Conditional_3_Template, 1, 0, "i", 30)(4, OrganizationActivitySummaryComponent_For_27_Conditional_4_Template, 5, 1, ":svg:svg", 31);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div")(6, "h3");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "strong");
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "number");
    i0.ɵɵpipe(11, "currency");
    i0.ɵɵpipe(12, "number");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "small");
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(15, OrganizationActivitySummaryComponent_For_27_Conditional_15_Template, 2, 1, "button", 32);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const card_r2 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("has-fee-help", !!card_r2.help);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", card_r2.allowed && !ctx_r0.platformScope() ? card_r2.route : null);
    i0.ɵɵattribute("aria-disabled", !card_r2.allowed || null);
    i0.ɵɵadvance();
    i0.ɵɵclassMap("kpi-icon " + card_r2.color);
    i0.ɵɵadvance();
    i0.ɵɵconditional(card_r2.percent ? 3 : 4);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(card_r2.label);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.loading() || !card_r2.allowed || card_r2.unavailable ? "\u2014" : card_r2.percent ? i0.ɵɵpipeBind2(10, 13, card_r2.value, "1.2-2") + "%" : card_r2.money ? i0.ɵɵpipeBind4(11, 16, card_r2.value, "USD", "symbol", card_r2.label === "Fees Saved" ? "1.2-2" : "1.0-0") : i0.ɵɵpipeBind1(12, 21, card_r2.value));
    i0.ɵɵadvance(4);
    i0.ɵɵclassProp("positive", card_r2.allowed && !card_r2.unavailable && !ctx_r0.loading() && card_r2.change !== null && card_r2.change >= 0);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(!card_r2.allowed ? "Access restricted" : ctx_r0.loading() ? "Loading\u2026" : card_r2.noTransactionVolume ? "No transaction data for this period" : card_r2.unavailable ? "Data unavailable" : card_r2.note || ctx_r0.comparisonLabel(card_r2.change));
    i0.ɵɵadvance();
    i0.ɵɵconditional(card_r2.help ? 15 : -1);
} }
function OrganizationActivitySummaryComponent_Conditional_35_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 21);
    i0.ɵɵtext(1, "View Details \u2192");
    i0.ɵɵelementEnd();
} }
function OrganizationActivitySummaryComponent_Conditional_38_For_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "currency");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const point_r4 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", point_r4.label, ": ", i0.ɵɵpipeBind1(2, 2, point_r4.amount));
} }
function OrganizationActivitySummaryComponent_Conditional_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-chart", 45)(1, "e-series-collection");
    i0.ɵɵelement(2, "e-series", 46);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(3, "ul", 47);
    i0.ɵɵrepeaterCreate(4, OrganizationActivitySummaryComponent_Conditional_38_For_5_Template, 3, 4, "li", null, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("primaryXAxis", ctx_r0.xAxis)("primaryYAxis", ctx_r0.yAxis)("tooltip", ctx_r0.tooltip)("chartArea", i0.ɵɵpureFunction1(11, _c1, i0.ɵɵpureFunction0(10, _c0)));
    i0.ɵɵattribute("aria-label", ctx_r0.platformScope() ? "Platform revenue by day" : "Organization revenue by day");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r0.summary().trend)("opacity", 0.25)("border", i0.ɵɵpureFunction0(13, _c2))("marker", i0.ɵɵpureFunction0(14, _c3))("animation", i0.ɵɵpureFunction0(15, _c4));
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.summary().trend);
} }
function OrganizationActivitySummaryComponent_Conditional_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 23);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.loading() ? "Loading revenue\u2026" : !ctx_r0.canReport ? "Reporting access is required." : ctx_r0.reportError() ? "Revenue data is unavailable." : "No revenue recorded for this period.");
} }
function OrganizationActivitySummaryComponent_Conditional_46_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 21);
    i0.ɵɵtext(1, "View Details \u2192");
    i0.ɵɵelementEnd();
} }
function OrganizationActivitySummaryComponent_Conditional_47_For_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵelement(1, "i");
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵpipe(6, "number");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const channel_r5 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵstyleProp("background", channel_r5.color);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(channel_r5.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind2(6, 4, channel_r5.percent, "1.0-0"), "%");
} }
function OrganizationActivitySummaryComponent_Conditional_47_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 24)(1, "div", 48)(2, "div", 49)(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "small");
    i0.ɵɵtext(7, "Channel Revenue");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "ejs-accumulationchart", 50)(9, "e-accumulation-series-collection");
    i0.ɵɵelement(10, "e-accumulation-series", 51);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(11, "ul", 52);
    i0.ɵɵrepeaterCreate(12, OrganizationActivitySummaryComponent_Conditional_47_For_13_Template, 7, 7, "li", null, _forTrack1);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind4(5, 6, ctx_r0.summary().values.revenue, "USD", "symbol", "1.0-0"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("legendSettings", i0.ɵɵpureFunction0(11, _c5))("tooltip", ctx_r0.tooltip)("enableAnimation", false);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r0.summary().channels)("animation", i0.ɵɵpureFunction0(12, _c4));
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.summary().channels);
} }
function OrganizationActivitySummaryComponent_Conditional_48_For_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵelement(1, "i", 20);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵpipe(6, "number");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const channel_r7 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵstyleProp("background", channel_r7.color);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(channel_r7.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind2(6, 4, channel_r7.percent, "1.0-0"), "%");
} }
function OrganizationActivitySummaryComponent_Conditional_48_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 25)(1, "div", 53)(2, "strong", 20);
    i0.ɵɵtext(3, "$0");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "span", 20);
    i0.ɵɵtext(5, "Channel Revenue");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "ul", 54);
    i0.ɵɵrepeaterCreate(7, OrganizationActivitySummaryComponent_Conditional_48_For_8_Template, 7, 7, "li", null, _forTrack1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "h4");
    i0.ɵɵtext(10, "Start generating channel revenue");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "p");
    i0.ɵɵtext(12, "No channel revenue for this period.");
    i0.ɵɵelement(13, "br");
    i0.ɵɵtext(14, "Create an event, open a store, or launch a raffle.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "button", 55);
    i0.ɵɵlistener("click", function OrganizationActivitySummaryComponent_Conditional_48_Template_button_click_15_listener() { i0.ɵɵrestoreView(_r6); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.viewRevenueChannels()); });
    i0.ɵɵtext(16, "View Revenue Channels ");
    i0.ɵɵelementStart(17, "span", 20);
    i0.ɵɵtext(18, "\u2192");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(7);
    i0.ɵɵrepeater(ctx_r0.summary().channels);
} }
function OrganizationActivitySummaryComponent_Conditional_49_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 23);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.loading() ? "Loading channels\u2026" : !ctx_r0.canReport ? "Reporting access is required." : "Channel data is unavailable.");
} }
function OrganizationActivitySummaryComponent_Conditional_56_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 21);
    i0.ɵɵtext(1, "View All \u2192");
    i0.ɵɵelementEnd();
} }
function OrganizationActivitySummaryComponent_For_59_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li")(1, "span", 56);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div")(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "time");
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "date");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const entry_r8 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(entry_r8.icon);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(entry_r8.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(entry_r8.detail);
    i0.ɵɵadvance();
    i0.ɵɵattribute("datetime", entry_r8.date.toISOString());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(10, 5, entry_r8.date, "MMM d, h:mm a"));
} }
function OrganizationActivitySummaryComponent_Conditional_60_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 23);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.loading() ? "Loading activity\u2026" : ctx_r0.reportError() || ctx_r0.contactError() ? "Activity data is unavailable." : "No recent activity yet.");
} }
function OrganizationActivitySummaryComponent_Conditional_61_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const help_r10 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(help_r10.help);
} }
function OrganizationActivitySummaryComponent_Conditional_61_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 57);
    i0.ɵɵlistener("close", function OrganizationActivitySummaryComponent_Conditional_61_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.feeHelp.set(null)); })("overlayClick", function OrganizationActivitySummaryComponent_Conditional_61_Template_ejs_dialog_overlayClick_0_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.feeHelp.set(null)); });
    i0.ɵɵtemplate(1, OrganizationActivitySummaryComponent_Conditional_61_ng_template_1_Template, 2, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("header", ctx.label)("visible", true)("isModal", true)("showCloseIcon", true)("closeOnEscape", true);
} }
export class OrganizationActivitySummaryComponent {
    sessions = inject(AuthSessionService);
    operationsAccess = inject(OperationsAccessService);
    platformScope = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "platformScope" }] : /* istanbul ignore next */ []));
    runway = /\/prod\/?$/.test(appEnvironment.apiBaseUrl) ? 'prod' : 'dev';
    sessionChanges = toObservable(this.sessions.session);
    reports = inject(ReportingService);
    crm = inject(CrmService);
    destroyRef = inject(DestroyRef);
    get canReport() {
        const session = this.sessions.session();
        return (this.platformScope() || session?.accountType.toLowerCase() === 'organization' ||
            (session?.accountType.toLowerCase() === 'staff' &&
                session.privilege?.['access_reporting'] === true));
    }
    get canCrm() {
        const session = this.sessions.session();
        return (this.platformScope() || session?.accountType.toLowerCase() === 'organization' ||
            (session?.accountType.toLowerCase() === 'staff' && session.privilege?.['access_crm'] === true));
    }
    feeHelp = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "feeHelp" }] : /* istanbul ignore next */ []));
    loading = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    reportError = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "reportError" }] : /* istanbul ignore next */ []));
    contactError = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "contactError" }] : /* istanbul ignore next */ []));
    days = signal(30, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "days" }] : /* istanbul ignore next */ []));
    rows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rows" }] : /* istanbul ignore next */ []));
    contacts = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "contacts" }] : /* istanbul ignore next */ []));
    summary = computed(() => organizationSummary(this.rows(), this.contacts(), this.days()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "summary" }] : /* istanbul ignore next */ []));
    cards = computed(() => {
        const s = this.summary();
        return [
            {
                label: 'Total Donations',
                key: 'donations',
                icon: '$',
                color: 'green',
                money: true,
                allowed: this.canReport,
                unavailable: this.reportError(),
                route: '/reports',
            },
            {
                label: 'Total Donors',
                key: 'donors',
                icon: '♥',
                color: 'pink',
                money: false,
                allowed: this.canReport,
                unavailable: this.reportError(),
                route: '/reports/donorsummary',
            },
            {
                label: 'Channel Revenue',
                key: 'revenue',
                icon: '▱',
                color: 'blue',
                money: true,
                allowed: this.canReport,
                unavailable: this.reportError(),
                route: '/reports',
            },
            {
                label: 'New Contacts',
                key: 'contacts',
                icon: '♟',
                color: 'green',
                money: false,
                allowed: this.canCrm,
                unavailable: this.contactError() || !s.contactDatesAvailable,
                route: '/crm',
            },
        ]
            .map((c) => ({
            ...c,
            value: s.values[c.key],
            change: s.comparison(c.key),
            percent: false,
            note: '',
            noTransactionVolume: false,
            help: '',
        }))
            .concat([
            {
                label: 'Fees Saved',
                key: 'donations',
                icon: '$',
                color: 'green',
                money: true,
                allowed: this.canReport,
                unavailable: this.reportError() || s.feesSaved === null,
                route: '/reports',
                value: s.feesSaved,
                change: null,
                percent: false,
                note: 'Transaction fees covered by supporters',
                noTransactionVolume: false,
                help: 'The total transaction fees covered by supporters during the selected period. These contributions offset the platform and payment-processing fees your organization would otherwise pay, keeping more of the original donations and channel revenue available for your mission. This uses recorded supporter-covered amounts from successful transactions; refunds or adjustments not reflected in this report are excluded.',
            },
            {
                label: 'Effective Transaction Cost',
                key: 'revenue',
                icon: '%',
                color: 'blue',
                money: false,
                allowed: this.canReport,
                unavailable: this.reportError() || s.effectiveCost === null,
                route: '/reports',
                value: s.effectiveCost,
                change: null,
                percent: true,
                note: s.feeCoveragePercent === null ? '' : `${Number(s.feeCoveragePercent.toFixed(2))}% of fees covered by supporters`,
                noTransactionVolume: !this.reportError() && s.hasNoTransactionVolume,
                help: 'Net transaction fees paid by you: max(0, platform + processing fees − supporter-covered fees) ÷ original transaction volume × 100. Platform fees vary by channel and applicable referral program; premium-channel platform fees can be as high as 5%. Payment-processing fees are additional. This calculation uses actual recorded platform and processing fees, not a fixed platform fee rate. Successful transactions only; refunds or adjustments not reflected in this report are excluded.',
            },
        ]);
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "cards" }] : /* istanbul ignore next */ []));
    xAxis = {
        valueType: 'Category',
        majorGridLines: { width: 0 },
        majorTickLines: { width: 0 },
        labelIntersectAction: 'Hide',
        labelStyle: { color: '#607b9b' },
    };
    yAxis = {
        labelFormat: '${value}',
        majorGridLines: { color: '#e6edf6', width: 1 },
        lineStyle: { width: 0 },
        majorTickLines: { width: 0 },
        labelStyle: { color: '#607b9b' },
    };
    tooltip = { enable: true, format: '${point.x}: $${point.y}' };
    ngOnInit() {
        this.sessionChanges
            .pipe(switchMap((session) => {
            this.platformScope.set(false);
            this.rows.set([]);
            this.contacts.set([]);
            this.loading.set(true);
            // Resolve designation on the server for each session before choosing data scope.
            if (!session)
                return of({ report: null, contacts: null });
            return from(this.operationsAccess.refresh()).pipe(switchMap(access => {
                this.platformScope.set(Boolean(access?.allowed && (access.can_delegate || access.is_platform_operator)));
                // Cancel previous-organization requests and clear its totals before loading another account.
                this.rows.set([]);
                this.contacts.set([]);
                this.reportError.set(false);
                this.contactError.set(false);
                this.loading.set(true);
                const organizationId = organizationIdFor(session);
                if (!organizationId && !this.platformScope()) {
                    return of({ report: null, contacts: null });
                }
                const earliestTransactionDate = new Date();
                earliestTransactionDate.setHours(0, 0, 0, 0);
                earliestTransactionDate.setDate(earliestTransactionDate.getDate() - 180);
                const escapedOrganizationId = (organizationId ?? '').replaceAll("'", "''");
                // The report expands tracking key/value rows. DISTINCT plus transactionid
                // removes those copies without collapsing separate, identical payments.
                const scopeFilter = this.platformScope()
                    ? `EXISTS (SELECT 1 FROM account scope_account WHERE scope_account.account_id = transactionreport.organizationid AND scope_account.runway = '${this.runway}')`
                    : `organizationid = '${escapedOrganizationId}'`;
                const transactionQuery = `SELECT DISTINCT transactionid, transactiondate, campaign, givername, giveremail, giveamount, channel, platformfees, processingfee, payercoveramount FROM transactionreport WHERE ${scopeFilter} AND statusstate = 'success' AND transactiondate >= '${earliestTransactionDate.toISOString()}' ORDER BY transactiondate DESC`;
                const platformContactQuery = `SELECT COALESCE(payload::jsonb->'CreateDate'->>'S', payload::jsonb->>'CreateDate') AS create_date FROM donorcontact WHERE COALESCE(NULLIF(TRIM(COALESCE(payload::jsonb->'Runway'->>'S', payload::jsonb->>'Runway')), ''), (SELECT runway FROM account WHERE account_id = donorcontact.organizationid)) IN ('${this.runway}', '${this.runway === 'dev' ? 'development' : 'prod'}') AND (NULLIF(COALESCE(payload::jsonb->'CreateDate'->>'S', payload::jsonb->>'CreateDate'), '') IS NULL OR (COALESCE(payload::jsonb->'CreateDate'->>'S', payload::jsonb->>'CreateDate'))::timestamptz >= '${earliestTransactionDate.toISOString()}')`;
                const contactRequest = !this.canCrm ? of(null) : this.platformScope()
                    ? this.reports.runSql(platformContactQuery).pipe(map(response => {
                        if (!Array.isArray(response.data_set))
                            throw new Error('Platform contacts unavailable.');
                        return response.data_set;
                    }))
                    : this.crm.getContacts(organizationId);
                return forkJoin({
                    report: this.canReport
                        ? this.reports.runSql(transactionQuery).pipe(catchError(() => {
                            this.reportError.set(true);
                            return of(null);
                        }))
                        : of(null),
                    contacts: this.canCrm
                        ? contactRequest.pipe(catchError(() => {
                            this.contactError.set(true);
                            return of(null);
                        }))
                        : of(null),
                });
            }));
        }), takeUntilDestroyed(this.destroyRef))
            .subscribe((activity) => {
            const reportRows = activity.report?.data_set;
            if (activity.report && !Array.isArray(reportRows)) {
                this.reportError.set(true);
            }
            this.rows.set(Array.isArray(reportRows) ? reportRows : []);
            this.contacts.set(arrayFromApi(activity.contacts, 'contacts', 'items'));
            this.loading.set(false);
        });
    }
    viewRevenueChannels() {
        const target = document.getElementById('organization-revenue-channels');
        if (!target)
            return;
        target.focus({ preventScroll: true });
        target.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            block: 'start',
        });
    }
    periodFields = { text: 'text', value: 'value' };
    periodAttributes = { 'aria-label': 'Activity period' };
    periods = [
        { text: 'Last 30 Days', value: 30 },
        { text: 'Last 60 Days', value: 60 },
        { text: 'Last 90 Days', value: 90 },
    ];
    changePeriod(event) {
        const days = Number(event.value);
        if ([30, 60, 90].includes(days))
            this.days.set(days);
    }
    comparisonLabel(value) {
        return value === null
            ? 'No previous-period data'
            : `${value >= 0 ? '▲' : '▼'} ${Math.abs(value)}% vs. previous period`;
    }
    static ɵfac = function OrganizationActivitySummaryComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || OrganizationActivitySummaryComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: OrganizationActivitySummaryComponent, selectors: [["app-organization-activity-summary"]], features: [i0.ɵɵProvidersFeature([
                AreaSeriesService,
                CategoryService,
                TooltipService,
                PieSeriesService,
                AccumulationTooltipService,
            ])], decls: 62, vars: 16, consts: [["content", ""], [1, "dashboard-intro"], ["aria-labelledby", "organization-summary-title", 1, "activity-summary"], [1, "summary-header"], ["aria-hidden", "true", 1, "summary-symbol"], ["viewBox", "0 0 32 32"], ["x", "2", "y", "16", "width", "6", "height", "14", "rx", "2"], ["x", "13", "y", "2", "width", "6", "height", "28", "rx", "2"], ["x", "24", "y", "9", "width", "6", "height", "21", "rx", "2"], ["id", "organization-summary-title"], [1, "period"], ["id", "organization-activity-period", "width", "160px", 3, "change", "dataSource", "fields", "value", "htmlAttributes"], ["routerLink", "/reports", 1, "report-link"], [1, "summary-content"], ["role", "status", 1, "loading"], ["role", "status"], [1, "kpi-grid"], [1, "kpi-container", 3, "has-fee-help"], [1, "detail-grid"], [1, "detail-card"], ["aria-hidden", "true"], ["routerLink", "/reports"], [1, "caption"], [1, "empty"], [1, "cause-layout"], [1, "channel-empty-state"], [1, "activity-list"], ["width", "480px", 3, "header", "visible", "isModal", "showCloseIcon", "closeOnEscape"], [1, "kpi-container"], [1, "kpi", 3, "routerLink"], ["aria-hidden", "true", 1, "bi", "bi-percent"], ["viewBox", "0 0 24 24"], ["ejs-button", "", "type", "button", "aria-haspopup", "dialog", 1, "kpi-info", "e-flat", "e-round"], ["d", "M12 21 3 12C-3 3 7-2 12 5 17-2 27 3 21 12Z", "fill", "currentColor"], ["cx", "12", "cy", "12", "r", "10", "fill", "currentColor"], ["d", "M15 8c-4-3-8 2-3 4s1 7-3 4m3-12v16", "fill", "none", "stroke", "white", "stroke-width", "1.8"], ["d", "m2 15 10-6 10 6-10 6Z", "fill", "#00ce72"], ["d", "m2 10 10-6 10 6-10 6Z", "fill", "#ffbc3c"], ["d", "m2 6 10-6 10 6-10 6Z", "fill", "#f047c8"], ["cx", "8", "cy", "8", "r", "4", "fill", "currentColor"], ["cx", "17", "cy", "9", "r", "3.5", "fill", "#087cff"], ["d", "M1 22v-4a7 7 0 0 1 14 0v4Z", "fill", "currentColor"], ["d", "M15 14a6 6 0 0 1 8 6v2h-6v-4Z", "fill", "#087cff"], ["ejs-button", "", "type", "button", "aria-haspopup", "dialog", 1, "kpi-info", "e-flat", "e-round", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-info-circle"], ["id", "organization-revenue-trend", "height", "235px", "width", "100%", 3, "primaryXAxis", "primaryYAxis", "tooltip", "chartArea"], ["xName", "label", "yName", "amount", "type", "Area", "fill", "#087cff", 3, "dataSource", "opacity", "border", "marker", "animation"], [1, "sr-only"], [1, "cause-chart"], [1, "donut-center"], ["id", "organization-channel-revenue", "height", "220px", "width", "100%", "aria-label", "Revenue by channel", 3, "legendSettings", "tooltip", "enableAnimation"], ["xName", "name", "yName", "amount", "type", "Pie", "innerRadius", "68%", "radius", "92%", "pointColorMapping", "color", 3, "dataSource", "animation"], [1, "cause-legend"], ["aria-label", "Channel revenue: $0", 1, "empty-channel-ring"], ["aria-label", "Revenue share by channel", 1, "cause-legend"], ["ejs-button", "", "type", "button", 1, "channel-cta", 3, "click"], ["aria-hidden", "true", 1, "activity-heart"], ["width", "480px", 3, "close", "overlayClick", "header", "visible", "isModal", "showCloseIcon", "closeOnEscape"]], template: function OrganizationActivitySummaryComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 1)(1, "h1");
            i0.ɵɵtext(2, "Management ");
            i0.ɵɵelementStart(3, "span");
            i0.ɵɵtext(4, "Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(5, "p");
            i0.ɵɵtext(6, "Manage your fundraising, engage your community, and grow your impact \u2014 all in one place.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "section", 2)(8, "header", 3)(9, "span", 4);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(10, "svg", 5);
            i0.ɵɵelement(11, "rect", 6)(12, "rect", 7)(13, "rect", 8);
            i0.ɵɵelementEnd()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(14, "div")(15, "h2", 9);
            i0.ɵɵtext(16, "Activity Summary");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "p");
            i0.ɵɵtext(18);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "div", 10)(20, "ejs-dropdownlist", 11);
            i0.ɵɵlistener("change", function OrganizationActivitySummaryComponent_Template_ejs_dropdownlist_change_20_listener($event) { return ctx.changePeriod($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(21, OrganizationActivitySummaryComponent_Conditional_21_Template, 2, 0, "a", 12);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(22, "div", 13);
            i0.ɵɵconditionalCreate(23, OrganizationActivitySummaryComponent_Conditional_23_Template, 2, 1, "p", 14);
            i0.ɵɵconditionalCreate(24, OrganizationActivitySummaryComponent_Conditional_24_Template, 2, 0, "p", 15);
            i0.ɵɵelementStart(25, "div", 16);
            i0.ɵɵrepeaterCreate(26, OrganizationActivitySummaryComponent_For_27_Template, 16, 23, "div", 17, _forTrack0);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(28, "div", 18)(29, "article", 19)(30, "header")(31, "h3")(32, "span", 20);
            i0.ɵɵtext(33, "\u25A5");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(34, " Revenue Trend");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(35, OrganizationActivitySummaryComponent_Conditional_35_Template, 2, 0, "a", 21);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(36, "p", 22);
            i0.ɵɵtext(37, "Donations and channel revenue \u00B7 selected period");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(38, OrganizationActivitySummaryComponent_Conditional_38_Template, 6, 16)(39, OrganizationActivitySummaryComponent_Conditional_39_Template, 2, 1, "div", 23);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(40, "article", 19)(41, "header")(42, "h3")(43, "span", 20);
            i0.ɵɵtext(44, "\u25B1");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(45, " Channel Revenue");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(46, OrganizationActivitySummaryComponent_Conditional_46_Template, 2, 0, "a", 21);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(47, OrganizationActivitySummaryComponent_Conditional_47_Template, 14, 13, "div", 24)(48, OrganizationActivitySummaryComponent_Conditional_48_Template, 19, 0, "div", 25)(49, OrganizationActivitySummaryComponent_Conditional_49_Template, 2, 1, "div", 23);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(50, "article", 19)(51, "header")(52, "h3")(53, "span", 20);
            i0.ɵɵtext(54, "\u25F7");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(55, " Recent Activity");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(56, OrganizationActivitySummaryComponent_Conditional_56_Template, 2, 0, "a", 21);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(57, "ul", 26);
            i0.ɵɵrepeaterCreate(58, OrganizationActivitySummaryComponent_For_59_Template, 11, 8, "li", null, i0.ɵɵrepeaterTrackByIndex);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(60, OrganizationActivitySummaryComponent_Conditional_60_Template, 2, 1, "div", 23);
            i0.ɵɵelementEnd()()()();
            i0.ɵɵconditionalCreate(61, OrganizationActivitySummaryComponent_Conditional_61_Template, 3, 5, "ejs-dialog", 27);
        } if (rf & 2) {
            let tmp_17_0;
            i0.ɵɵadvance(7);
            i0.ɵɵattribute("aria-busy", ctx.loading());
            i0.ɵɵadvance(11);
            i0.ɵɵtextInterpolate(ctx.platformScope() ? "Platform-wide activity across all organizations \u00B7 " + ctx.runway.toUpperCase() : "A quick snapshot of your organization's activity and impact.");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("dataSource", ctx.periods)("fields", ctx.periodFields)("value", ctx.days())("htmlAttributes", ctx.periodAttributes);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.canReport && !ctx.platformScope() ? 21 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.loading() ? 23 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.reportError() || ctx.contactError() ? 24 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(ctx.cards());
            i0.ɵɵadvance(9);
            i0.ɵɵconditional(ctx.canReport && !ctx.platformScope() ? 35 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.canReport && !ctx.reportError() ? 38 : 39);
            i0.ɵɵadvance(8);
            i0.ɵɵconditional(ctx.canReport && !ctx.platformScope() ? 46 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(!ctx.loading() && ctx.canReport && !ctx.reportError() && ctx.summary().values.revenue > 0 ? 47 : !ctx.loading() && ctx.canReport && !ctx.reportError() ? 48 : 49);
            i0.ɵɵadvance(9);
            i0.ɵɵconditional(ctx.canReport && !ctx.platformScope() ? 56 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(ctx.summary().recent);
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(!ctx.summary().recent.length ? 60 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_17_0 = ctx.feeHelp()) ? 61 : -1, tmp_17_0);
        } }, dependencies: [DialogModule, i1.DialogComponent, ButtonModule, i2.ButtonComponent, DropDownListModule, i3.DropDownListComponent, RouterLink,
            ChartModule, i4.ChartComponent, i4.SeriesDirective, i4.SeriesCollectionDirective, AccumulationChartModule, i4.AccumulationChartComponent, i4.AccumulationSeriesDirective, i4.AccumulationSeriesCollectionDirective, CurrencyPipe,
            DatePipe,
            DecimalPipe], styles: ["@import '../individual/individual-activity-summary.component.css';\n\n.kpi-grid[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(6, minmax(0, 1fr));\n}\n.kpi-icon[_ngcontent-%COMP%] {\n  font-weight: 800;\n}\n.detail-grid[_ngcontent-%COMP%] {\n  grid-template-columns: 1.2fr 1fr 1fr;\n}\n.detail-card[_ngcontent-%COMP%] {\n  padding: 14px;\n}\n.activity-list[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  overflow-wrap: anywhere;\n}\n.activity-list[_ngcontent-%COMP%]   time[_ngcontent-%COMP%] {\n  white-space: normal;\n  text-align: right;\n  max-width: 82px;\n}\n@media (max-width: 1150px) {\n  .kpi-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .detail-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 650px) {\n  .detail-grid[_ngcontent-%COMP%], \n   .kpi-grid[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .kpi[_ngcontent-%COMP%] {\n    padding: 14px;\n  }\n  .detail-card[_ngcontent-%COMP%]:last-child {\n    grid-column: auto;\n  }\n}\n\n.summary-symbol[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  fill: currentColor;\n}\n\n@media (min-width: 1151px) {\n  .kpi[_ngcontent-%COMP%] {\n    padding: 12px 10px;\n    gap: 8px;\n  }\n  .kpi-icon[_ngcontent-%COMP%] {\n    width: 40px;\n    height: 40px;\n    flex-shrink: 0;\n  }\n  .kpi[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n    font-size: 22px;\n  }\n}\n\n.period[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 7px;\n  padding: 5px 10px;\n}\n\n.channel-empty-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  padding: 14px 4px;\n  gap: 10px;\n}\n.empty-channel-ring[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  width: 132px;\n  height: 132px;\n  border: 17px solid #e9eaf0;\n  border-radius: 50%;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  flex-shrink: 0;\n}\n.empty-channel-ring[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 24px;\n  color: #142369;\n}\n.empty-channel-ring[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: #607b9b;\n}\n.channel-empty-state[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #142369;\n  font-size: 15px;\n}\n.channel-empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #627fa2;\n  font-size: 12px;\n  line-height: 1.6;\n}\n.channel-cta[_ngcontent-%COMP%] {\n  border: 1px solid #e5daef;\n  border-radius: 7px;\n  background: #f4eef9;\n  color: #542488;\n  padding: 10px 14px;\n  font: inherit;\n  font-size: 13px;\n  cursor: pointer;\n}\n.channel-cta[_ngcontent-%COMP%]:hover {\n  background: #eadff6;\n}\n.channel-cta[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid #a86de5;\n  outline-offset: 3px;\n}\n\n.kpi-icon[_ngcontent-%COMP%]    > .bi-percent[_ngcontent-%COMP%] {\n  font-size: 24px;\n  line-height: 1;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(OrganizationActivitySummaryComponent, [{
        type: Component,
        args: [{ selector: 'app-organization-activity-summary', imports: [
                    DialogModule,
                    ButtonModule,
                    DropDownListModule,
                    CurrencyPipe,
                    DatePipe,
                    DecimalPipe,
                    RouterLink,
                    ChartModule,
                    AccumulationChartModule,
                ], providers: [
                    AreaSeriesService,
                    CategoryService,
                    TooltipService,
                    PieSeriesService,
                    AccumulationTooltipService,
                ], template: "<section class=\"dashboard-intro\">\r\n  <h1>Management <span>Console</span></h1>\r\n  <p>Manage your fundraising, engage your community, and grow your impact \u2014 all in one place.</p>\r\n</section>\r\n<section class=\"activity-summary\" aria-labelledby=\"organization-summary-title\" [attr.aria-busy]=\"loading()\">\r\n  <header class=\"summary-header\">\r\n    <span class=\"summary-symbol\" aria-hidden=\"true\"><svg viewBox=\"0 0 32 32\"><rect x=\"2\" y=\"16\" width=\"6\" height=\"14\" rx=\"2\"/><rect x=\"13\" y=\"2\" width=\"6\" height=\"28\" rx=\"2\"/><rect x=\"24\" y=\"9\" width=\"6\" height=\"21\" rx=\"2\"/></svg></span>\r\n    <div><h2 id=\"organization-summary-title\">Activity Summary</h2><p>{{ platformScope() ? 'Platform-wide activity across all organizations \u00B7 ' + runway.toUpperCase() : \"A quick snapshot of your organization's activity and impact.\" }}</p></div>\r\n    <div class=\"period\"><ejs-dropdownlist id=\"organization-activity-period\" [dataSource]=\"periods\" [fields]=\"periodFields\" [value]=\"days()\" (change)=\"changePeriod($event)\" [htmlAttributes]=\"periodAttributes\" width=\"160px\" /></div>\r\n    @if (canReport && !platformScope()) {<a class=\"report-link\" routerLink=\"/reports\">View All Reports \u2192</a>}\r\n  </header>\r\n  <div class=\"summary-content\">\r\n    @if (loading()) {<p role=\"status\" class=\"loading\">Loading {{ platformScope() ? 'platform' : 'organization' }} activity\u2026</p>}\r\n    @if (reportError() || contactError()) {<p role=\"status\">Some activity could not be loaded. Unavailable totals are shown as \u2014.</p>}\r\n    <div class=\"kpi-grid\">\r\n      @for (card of cards(); track card.label) {\r\n        <div class=\"kpi-container\" [class.has-fee-help]=\"!!card.help\">\n        <a class=\"kpi\" [routerLink]=\"card.allowed && !platformScope() ? card.route : null\" [attr.aria-disabled]=\"!card.allowed || null\">\n          <span [class]=\"'kpi-icon ' + card.color\" aria-hidden=\"true\">\r\n            @if (card.percent) {<i class=\"bi bi-percent\" aria-hidden=\"true\"></i>} @else {<svg viewBox=\"0 0 24 24\">\r\n              @switch (card.key) {\r\n                @case ('donations') {<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"currentColor\"/><path d=\"M15 8c-4-3-8 2-3 4s1 7-3 4m3-12v16\" fill=\"none\" stroke=\"white\" stroke-width=\"1.8\"/>}\r\n                @case ('donors') {<path d=\"M12 21 3 12C-3 3 7-2 12 5 17-2 27 3 21 12Z\" fill=\"currentColor\"/>}\r\n                @case ('revenue') {<path d=\"m2 15 10-6 10 6-10 6Z\" fill=\"#00ce72\"/><path d=\"m2 10 10-6 10 6-10 6Z\" fill=\"#ffbc3c\"/><path d=\"m2 6 10-6 10 6-10 6Z\" fill=\"#f047c8\"/>}\r\n                @case ('contacts') {<circle cx=\"8\" cy=\"8\" r=\"4\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"9\" r=\"3.5\" fill=\"#087cff\"/><path d=\"M1 22v-4a7 7 0 0 1 14 0v4Z\" fill=\"currentColor\"/><path d=\"M15 14a6 6 0 0 1 8 6v2h-6v-4Z\" fill=\"#087cff\"/>}\r\n              }\r\n            </svg>}\r\n          </span>\r\n          <div><h3>{{ card.label }}</h3><strong>{{ loading() || !card.allowed || card.unavailable ? '\u2014' : card.percent ? ((card.value | number:'1.2-2') + '%') : card.money ? (card.value | currency:'USD':'symbol':(card.label === 'Fees Saved' ? '1.2-2' : '1.0-0')) : (card.value | number) }}</strong>\r\n          <small [class.positive]=\"card.allowed && !card.unavailable && !loading() && card.change !== null && card.change! >= 0\">{{ !card.allowed ? 'Access restricted' : loading() ? 'Loading\u2026' : card.noTransactionVolume ? 'No transaction data for this period' : card.unavailable ? 'Data unavailable' : card.note || comparisonLabel(card.change) }}</small></div>\n        </a>\n        @if (card.help) {\n          <button ejs-button type=\"button\" class=\"kpi-info e-flat e-round\"\n            [attr.aria-label]=\"'About ' + card.label\" aria-haspopup=\"dialog\"\n            (click)=\"feeHelp.set(card)\">\n            <i class=\"bi bi-info-circle\" aria-hidden=\"true\"></i>\n          </button>\n        }\n        </div>\n      }\r\n    </div>\r\n    <div class=\"detail-grid\">\r\n      <article class=\"detail-card\">\r\n        <header><h3><span aria-hidden=\"true\">\u25A5</span> Revenue Trend</h3>@if (canReport && !platformScope()) {<a routerLink=\"/reports\">View Details \u2192</a>}</header>\r\n        <p class=\"caption\">Donations and channel revenue \u00B7 selected period</p>\r\n        @if (canReport && !reportError()) {\r\n          <ejs-chart id=\"organization-revenue-trend\" height=\"235px\" width=\"100%\" [primaryXAxis]=\"xAxis\" [primaryYAxis]=\"yAxis\" [tooltip]=\"tooltip\" [chartArea]=\"{border:{width:0}}\" [attr.aria-label]=\"platformScope() ? 'Platform revenue by day' : 'Organization revenue by day'\">\r\n            <e-series-collection><e-series [dataSource]=\"summary().trend\" xName=\"label\" yName=\"amount\" type=\"Area\" fill=\"#087cff\" [opacity]=\"0.25\" [border]=\"{width:3,color:'#087cff'}\" [marker]=\"{visible:true,width:5,height:5,fill:'#087cff'}\" [animation]=\"{enable:false}\" /></e-series-collection>\r\n          </ejs-chart>\r\n          <ul class=\"sr-only\">@for (point of summary().trend; track point.label) {<li>{{point.label}}: {{point.amount | currency}}</li>}</ul>\r\n        } @else {<div class=\"empty\">{{ loading() ? 'Loading revenue\u2026' : !canReport ? 'Reporting access is required.' : reportError() ? 'Revenue data is unavailable.' : 'No revenue recorded for this period.' }}</div>}\r\n      </article>\r\n      <article class=\"detail-card\">\r\n        <header><h3><span aria-hidden=\"true\">\u25B1</span> Channel Revenue</h3>@if (canReport && !platformScope()) {<a routerLink=\"/reports\">View Details \u2192</a>}</header>\r\n        @if (!loading() && canReport && !reportError() && summary().values.revenue > 0) {\n          <div class=\"cause-layout\"><div class=\"cause-chart\">\r\n            <div class=\"donut-center\"><strong>{{summary().values.revenue | currency:'USD':'symbol':'1.0-0'}}</strong><small>Channel Revenue</small></div>\r\n            <ejs-accumulationchart id=\"organization-channel-revenue\" height=\"220px\" width=\"100%\" [legendSettings]=\"{visible:false}\" [tooltip]=\"tooltip\" [enableAnimation]=\"false\" aria-label=\"Revenue by channel\">\r\n              <e-accumulation-series-collection><e-accumulation-series [dataSource]=\"summary().channels\" xName=\"name\" yName=\"amount\" type=\"Pie\" innerRadius=\"68%\" radius=\"92%\" pointColorMapping=\"color\" [animation]=\"{enable:false}\" /></e-accumulation-series-collection>\r\n            </ejs-accumulationchart>\r\n          </div><ul class=\"cause-legend\">@for (channel of summary().channels; track channel.name) {<li><i [style.background]=\"channel.color\"></i><span>{{channel.name}}</span><strong>{{channel.percent | number:'1.0-0'}}%</strong></li>}</ul></div>\r\n        } @else if (!loading() && canReport && !reportError()) {\r\n          <div class=\"channel-empty-state\">\r\n            <div class=\"empty-channel-ring\" aria-label=\"Channel revenue: $0\">\n              <strong aria-hidden=\"true\">$0</strong><span aria-hidden=\"true\">Channel Revenue</span>\n            </div>\n            <ul class=\"cause-legend\" aria-label=\"Revenue share by channel\">@for (channel of summary().channels; track channel.name) {<li><i [style.background]=\"channel.color\" aria-hidden=\"true\"></i><span>{{channel.name}}</span><strong>{{channel.percent | number:'1.0-0'}}%</strong></li>}</ul>\n            <h4>Start generating channel revenue</h4>\r\n            <p>No channel revenue for this period.<br />Create an event, open a store, or launch a raffle.</p>\r\n            <button ejs-button type=\"button\" class=\"channel-cta\" (click)=\"viewRevenueChannels()\">View Revenue Channels <span aria-hidden=\"true\">\u2192</span></button>\r\n          </div>\r\n        } @else {<div class=\"empty\">{{loading() ? 'Loading channels\u2026' : !canReport ? 'Reporting access is required.' : 'Channel data is unavailable.'}}</div>}\r\n      </article>\r\n      <article class=\"detail-card\">\r\n        <header><h3><span aria-hidden=\"true\">\u25F7</span> Recent Activity</h3>@if (canReport && !platformScope()) {<a routerLink=\"/reports\">View All \u2192</a>}</header>\r\n        <ul class=\"activity-list\">@for (entry of summary().recent; track $index) {<li><span class=\"activity-heart\" aria-hidden=\"true\">{{entry.icon}}</span><div><strong>{{entry.title}}</strong><p>{{entry.detail}}</p></div><time [attr.datetime]=\"entry.date.toISOString()\">{{entry.date | date:'MMM d, h:mm a'}}</time></li>}</ul>\r\n        @if (!summary().recent.length) {<div class=\"empty\">{{loading() ? 'Loading activity\u2026' : reportError() || contactError() ? 'Activity data is unavailable.' : 'No recent activity yet.'}}</div>}\r\n      </article>\r\n    </div>\r\n  </div>\r\n</section>\r\n\n@if (feeHelp(); as help) {\n  <ejs-dialog [header]=\"help.label\" [visible]=\"true\" [isModal]=\"true\"\n    [showCloseIcon]=\"true\" [closeOnEscape]=\"true\" width=\"480px\"\n    (close)=\"feeHelp.set(null)\" (overlayClick)=\"feeHelp.set(null)\">\n    <ng-template #content><p>{{ help.help }}</p></ng-template>\n  </ejs-dialog>\n}\n", styles: ["@import '../individual/individual-activity-summary.component.css';\n\n.kpi-grid {\n  grid-template-columns: repeat(6, minmax(0, 1fr));\n}\n.kpi-icon {\n  font-weight: 800;\n}\n.detail-grid {\n  grid-template-columns: 1.2fr 1fr 1fr;\n}\n.detail-card {\n  padding: 14px;\n}\n.activity-list p {\n  overflow-wrap: anywhere;\n}\n.activity-list time {\n  white-space: normal;\n  text-align: right;\n  max-width: 82px;\n}\n@media (max-width: 1150px) {\n  .kpi-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .detail-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 650px) {\n  .detail-grid,\n  .kpi-grid {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .kpi {\n    padding: 14px;\n  }\n  .detail-card:last-child {\n    grid-column: auto;\n  }\n}\n\n.summary-symbol svg {\n  width: 36px;\n  height: 36px;\n  fill: currentColor;\n}\n\n@media (min-width: 1151px) {\n  .kpi {\n    padding: 12px 10px;\n    gap: 8px;\n  }\n  .kpi-icon {\n    width: 40px;\n    height: 40px;\n    flex-shrink: 0;\n  }\n  .kpi strong {\n    font-size: 22px;\n  }\n}\n\n.period {\n  background: white;\n  border-radius: 7px;\n  padding: 5px 10px;\n}\n\n.channel-empty-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  padding: 14px 4px;\n  gap: 10px;\n}\n.empty-channel-ring {\n  box-sizing: border-box;\n  width: 132px;\n  height: 132px;\n  border: 17px solid #e9eaf0;\n  border-radius: 50%;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  flex-shrink: 0;\n}\n.empty-channel-ring strong {\n  font-size: 24px;\n  color: #142369;\n}\n.empty-channel-ring span {\n  font-size: 10px;\n  color: #607b9b;\n}\n.channel-empty-state h4 {\n  margin: 0;\n  color: #142369;\n  font-size: 15px;\n}\n.channel-empty-state p {\n  margin: 0;\n  color: #627fa2;\n  font-size: 12px;\n  line-height: 1.6;\n}\n.channel-cta {\n  border: 1px solid #e5daef;\n  border-radius: 7px;\n  background: #f4eef9;\n  color: #542488;\n  padding: 10px 14px;\n  font: inherit;\n  font-size: 13px;\n  cursor: pointer;\n}\n.channel-cta:hover {\n  background: #eadff6;\n}\n.channel-cta:focus-visible {\n  outline: 3px solid #a86de5;\n  outline-offset: 3px;\n}\n\n.kpi-icon > .bi-percent {\n  font-size: 24px;\n  line-height: 1;\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(OrganizationActivitySummaryComponent, { className: "OrganizationActivitySummaryComponent", filePath: "src/app/features/management/organization-activity-summary.component.ts", lineNumber: 50 }); })();
