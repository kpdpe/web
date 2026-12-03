import { AccumulationChartModule, AccumulationTooltipService, AreaSeriesService, CategoryService, ChartModule, PieSeriesService, TooltipService, } from '@syncfusion/ej2-angular-charts';
import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { forkJoin, catchError, of } from 'rxjs';
import { MyAccountService } from '../my-account/my-account.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { IndividualService } from './individual.service';
import { givingEntries, givingSummary, monthlyRecurringTotal, recordAmountTotal } from './individual-summary.model';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-charts";
import * as i2 from "@syncfusion/ej2-angular-dropdowns";
const _c0 = () => ({ text: "text", value: "value" });
const _c1 = () => ({ "aria-label": "Giving period" });
const _c2 = () => ({ width: 0 });
const _c3 = a0 => ({ border: a0 });
const _c4 = () => ({ visible: false });
const _c5 = () => ({ width: 3, color: "#087cff" });
const _c6 = () => ({ width: 2, color: "white" });
const _c7 = a0 => ({ visible: true, width: 7, height: 7, fill: "#087cff", border: a0 });
const _c8 = () => ({ enable: false });
const _forTrack0 = ($index, $item) => $item.name;
function IndividualActivitySummaryComponent_Conditional_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 11);
    i0.ɵɵtext(1, "Loading your activity\u2026");
    i0.ɵɵelementEnd();
} }
function IndividualActivitySummaryComponent_Conditional_101_For_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "currency");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const month_r1 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", month_r1.label, ": ", i0.ɵɵpipeBind1(2, 2, month_r1.amount));
} }
function IndividualActivitySummaryComponent_Conditional_101_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-chart", 41)(1, "e-series-collection");
    i0.ɵɵelement(2, "e-series", 42);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(3, "ul", 6);
    i0.ɵɵrepeaterCreate(4, IndividualActivitySummaryComponent_Conditional_101_For_5_Template, 3, 4, "li", null, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("primaryXAxis", ctx_r1.xAxis)("primaryYAxis", ctx_r1.yAxis)("tooltip", ctx_r1.tooltip)("chartArea", i0.ɵɵpureFunction1(11, _c3, i0.ɵɵpureFunction0(10, _c2)))("legendSettings", i0.ɵɵpureFunction0(13, _c4));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r1.summary().totals)("opacity", 0.25)("border", i0.ɵɵpureFunction0(14, _c5))("marker", i0.ɵɵpureFunction1(16, _c7, i0.ɵɵpureFunction0(15, _c6)))("animation", i0.ɵɵpureFunction0(18, _c8));
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.summary().totals);
} }
function IndividualActivitySummaryComponent_Conditional_102_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 37);
    i0.ɵɵtext(1, " Your giving journey starts here.");
    i0.ɵɵelement(2, "br");
    i0.ɵɵelementStart(3, "a", 43);
    i0.ɵɵtext(4, "Find a nonprofit to support \u2192");
    i0.ɵɵelementEnd()();
} }
function IndividualActivitySummaryComponent_Conditional_113_For_13_Template(rf, ctx) { if (rf & 1) {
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
    const cause_r3 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵstyleProp("background", cause_r3.color);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(cause_r3.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind2(6, 4, cause_r3.percent, "1.0-0"), "%");
} }
function IndividualActivitySummaryComponent_Conditional_113_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 39)(1, "div", 44)(2, "div", 45)(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "small");
    i0.ɵɵtext(7, "Total Donations");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "ejs-accumulationchart", 46)(9, "e-accumulation-series-collection");
    i0.ɵɵelement(10, "e-accumulation-series", 47);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(11, "ul", 48);
    i0.ɵɵrepeaterCreate(12, IndividualActivitySummaryComponent_Conditional_113_For_13_Template, 7, 7, "li", null, _forTrack0);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind4(5, 6, ctx_r1.summary().total, "USD", "symbol", "1.0-0"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("legendSettings", i0.ɵɵpureFunction0(11, _c4))("tooltip", ctx_r1.tooltip)("enableAnimation", false);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r1.causeSegments())("animation", i0.ɵɵpureFunction0(12, _c8));
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.causeSegments());
} }
function IndividualActivitySummaryComponent_Conditional_114_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 37);
    i0.ɵɵtext(1, " Your supported campaigns will appear here");
    i0.ɵɵelement(2, "br");
    i0.ɵɵtext(3, "when giving activity is available. ");
    i0.ɵɵelementEnd();
} }
function IndividualActivitySummaryComponent_For_125_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li")(1, "span", 49);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(2, "svg", 15);
    i0.ɵɵelement(3, "path", 20);
    i0.ɵɵelementEnd()();
    i0.ɵɵnamespaceHTML();
    i0.ɵɵelementStart(4, "div")(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "p");
    i0.ɵɵtext(9, "Donation");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "time");
    i0.ɵɵtext(11);
    i0.ɵɵpipe(12, "date");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const entry_r4 = ctx.$implicit;
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate2("Donated ", i0.ɵɵpipeBind1(7, 3, entry_r4.amount), " to ", entry_r4.campaign);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(12, 5, entry_r4.date, "MMM d"));
} }
function IndividualActivitySummaryComponent_Conditional_126_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 37);
    i0.ɵɵtext(1, "No recent activity yet.");
    i0.ɵɵelement(2, "br");
    i0.ɵɵtext(3, "Your giving activity will appear here.");
    i0.ɵɵelementEnd();
} }
export class IndividualActivitySummaryComponent {
    service = inject(IndividualService);
    sessions = inject(AuthSessionService);
    destroyRef = inject(DestroyRef);
    accounts = inject(MyAccountService);
    loading = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    months = signal(12, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "months" }] : /* istanbul ignore next */ []));
    periods = [{ text: 'Last 3 months', value: 3 }, { text: 'Last 6 months', value: 6 }, { text: 'Last 12 months', value: 12 }];
    entries = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "entries" }] : /* istanbul ignore next */ []));
    recurring = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "recurring" }] : /* istanbul ignore next */ []));
    pledges = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pledges" }] : /* istanbul ignore next */ []));
    referrals = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "referrals" }] : /* istanbul ignore next */ []));
    summary = computed(() => givingSummary(this.entries(), this.months()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "summary" }] : /* istanbul ignore next */ []));
    comparisons = computed(() => {
        const now = new Date();
        const previousEnd = new Date(now.getFullYear(), now.getMonth() - this.months() + 1, 0, 23, 59, 59, 999);
        const previous = givingSummary(this.entries(), this.months(), previousEnd);
        const change = (current, before) => before > 0 ? Math.round(((current - before) / before) * 100) : null;
        return {
            total: change(this.summary().total, previous.total),
            organizations: change(this.summary().organizations, previous.organizations),
        };
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "comparisons" }] : /* istanbul ignore next */ []));
    comparisonLabel(value) {
        return value === null
            ? 'No previous-period data'
            : `${value >= 0 ? '▲' : '▼'} ${Math.abs(value)}% vs. previous period`;
    }
    palette = ['#087cff', '#00ce72', '#ffb400', '#b334f4', '#f047c8', '#b9cce9'];
    xAxis = {
        valueType: 'Category',
        majorGridLines: { width: 0 },
        majorTickLines: { width: 0 },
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
    causeSegments = computed(() => this.summary().causes.map((cause, index) => ({
        ...cause,
        percent: (cause.amount / this.summary().causes.reduce((sum, item) => sum + item.amount, 0)) * 100,
        color: this.palette[index % this.palette.length],
    })), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "causeSegments" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        const session = this.sessions.session();
        if (!session) {
            this.loading.set(false);
            return;
        }
        forkJoin({
            donations: this.service.getDonationRows(session),
            recurring: this.service.getRecurringRows(session),
            pledges: this.service.getPledgeRows(session),
            referrals: this.accounts.getReferralEarnings(session).pipe(catchError(() => of(null))),
        })
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
            next: (data) => {
                this.entries.set(givingEntries(data.donations));
                this.recurring.set(monthlyRecurringTotal(data.recurring));
                this.pledges.set(recordAmountTotal(data.pledges, 'pledge_amount'));
                const summary = (data.referrals?.['earnings_summary'] ?? data.referrals);
                const earnings = summary?.['total_earned'] ?? summary?.['total_earnings'] ?? summary?.['totalEarnings'];
                this.referrals.set(earnings == null ? null : this.amount(earnings));
                this.loading.set(false);
            },
            error: () => this.loading.set(false),
        });
    }
    amount(value) {
        if ((typeof value !== 'number' && typeof value !== 'string') || String(value).trim() === '')
            return null;
        const amount = Number(value);
        return Number.isFinite(amount) ? amount : null;
    }
    changePeriod(value) {
        const months = Number(value);
        if ([3, 6, 12].includes(months))
            this.months.set(months);
    }
    static ɵfac = function IndividualActivitySummaryComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || IndividualActivitySummaryComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IndividualActivitySummaryComponent, selectors: [["app-individual-activity-summary"]], features: [i0.ɵɵProvidersFeature([
                AreaSeriesService,
                CategoryService,
                TooltipService,
                PieSeriesService,
                AccumulationTooltipService,
            ])], decls: 127, vars: 39, consts: [[1, "dashboard-intro"], ["aria-labelledby", "activity-summary-title", 1, "activity-summary"], [1, "summary-header"], ["aria-hidden", "true", 1, "summary-symbol"], ["id", "activity-summary-title"], [1, "period"], [1, "sr-only"], [3, "change", "dataSource", "fields", "value", "htmlAttributes"], ["routerLink", "/individualdashboard/individualtrackdonation", 1, "report-link"], ["aria-hidden", "true"], [1, "summary-content"], ["role", "status", 1, "loading"], [1, "kpi-grid"], ["routerLink", "/individualdashboard/individualtrackdonation", 1, "kpi"], ["aria-hidden", "true", 1, "kpi-icon", "green"], ["viewBox", "0 0 24 24"], ["cx", "12", "cy", "12", "r", "10", "fill", "currentColor"], ["d", "M15 8c-4-3-8 2-3 4s1 7-3 4m3-12v16", "fill", "none", "stroke", "white", "stroke-width", "1.8"], ["routerLink", "/individualdashboard/individualdonor", 1, "kpi"], ["aria-hidden", "true", 1, "kpi-icon", "pink"], ["d", "M12 21 3 12C-3 3 7-2 12 5 17-2 27 3 21 12Z", "fill", "currentColor"], ["routerLink", "/individualdashboard/recurringdonations", 1, "kpi"], ["aria-hidden", "true", 1, "kpi-icon", "blue"], ["d", "M3 9a9 9 0 0 1 15-5l3 3M21 15A9 9 0 0 1 6 20l-3-3M21 1v6h-6M3 23v-6h6", "fill", "none", "stroke", "currentColor", "stroke-width", "3", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "per-month"], ["routerLink", "/individualdashboard/pledgedonation", 1, "kpi"], ["aria-hidden", "true", 1, "kpi-icon", "purple"], ["d", "M13 12 7 6C3 0 10-1 13 3c3-4 10-3 6 3Z M2 18l6-3 5 1 1 3-5-1 6 2 7-5 2 2-8 6-9-2-5 2Z", "fill", "currentColor"], ["routerLink", "/individualdashboard/referrals", 1, "kpi"], ["aria-hidden", "true", 1, "kpi-icon", "gold"], ["cx", "12", "cy", "7", "r", "4", "fill", "currentColor"], ["cx", "3", "cy", "9", "r", "3", "fill", "currentColor"], ["cx", "21", "cy", "9", "r", "3", "fill", "currentColor"], ["d", "M5 23v-5a7 7 0 0 1 14 0v5ZM0 21v-6l3-3 3 2-3 7ZM24 21v-6l-3-3-3 2 3 7Z", "fill", "currentColor"], [1, "detail-grid"], [1, "detail-card"], ["routerLink", "/individualdashboard/individualtrackdonation"], [1, "empty"], [1, "caption"], [1, "cause-layout"], [1, "activity-list"], ["id", "individual-giving-trend", "height", "185px", "width", "100%", "aria-label", "Monthly giving trend", 3, "primaryXAxis", "primaryYAxis", "tooltip", "chartArea", "legendSettings"], ["xName", "label", "yName", "amount", "type", "Area", "fill", "#087cff", 3, "dataSource", "opacity", "border", "marker", "animation"], ["routerLink", "/individualdashboard/individualdonor"], [1, "cause-chart"], [1, "donut-center"], ["id", "individual-support-by-cause", "height", "185px", "width", "100%", "aria-label", "Giving by supported campaign", 3, "legendSettings", "tooltip", "enableAnimation"], ["xName", "name", "yName", "amount", "type", "Pie", "innerRadius", "68%", "radius", "92%", "pointColorMapping", "color", 3, "dataSource", "animation"], [1, "cause-legend"], ["aria-hidden", "true", 1, "activity-heart"]], template: function IndividualActivitySummaryComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "h1");
            i0.ɵɵtext(2, "My ");
            i0.ɵɵelementStart(3, "span");
            i0.ɵɵtext(4, "Dashboard");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(5, "p");
            i0.ɵɵtext(6, "Give, track, and make a bigger impact.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "section", 1)(8, "header", 2)(9, "span", 3);
            i0.ɵɵtext(10, "\u25A5");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "div")(12, "h2", 4);
            i0.ɵɵtext(13, "Activity Summary");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "p");
            i0.ɵɵtext(15, "A quick snapshot of your giving and impact.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "label", 5)(17, "span", 6);
            i0.ɵɵtext(18, "Giving period");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "ejs-dropdownlist", 7);
            i0.ɵɵlistener("change", function IndividualActivitySummaryComponent_Template_ejs_dropdownlist_change_19_listener($event) { return ctx.changePeriod($event.value); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(20, "a", 8);
            i0.ɵɵtext(21, "View Giving History ");
            i0.ɵɵelementStart(22, "span", 9);
            i0.ɵɵtext(23, "\u2192");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(24, "div", 10);
            i0.ɵɵconditionalCreate(25, IndividualActivitySummaryComponent_Conditional_25_Template, 2, 0, "p", 11);
            i0.ɵɵelementStart(26, "div", 12)(27, "a", 13)(28, "span", 14);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(29, "svg", 15);
            i0.ɵɵelement(30, "circle", 16)(31, "path", 17);
            i0.ɵɵelementEnd()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(32, "div")(33, "h3");
            i0.ɵɵtext(34, "Total Donations");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(35, "strong");
            i0.ɵɵtext(36);
            i0.ɵɵpipe(37, "currency");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(38, "small");
            i0.ɵɵtext(39);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(40, "a", 18)(41, "span", 19);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(42, "svg", 15);
            i0.ɵɵelement(43, "path", 20);
            i0.ɵɵelementEnd()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(44, "div")(45, "h3");
            i0.ɵɵtext(46, "Organizations Supported");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(47, "strong");
            i0.ɵɵtext(48);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(49, "small");
            i0.ɵɵtext(50);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(51, "a", 21)(52, "span", 22);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(53, "svg", 15);
            i0.ɵɵelement(54, "path", 23);
            i0.ɵɵelementEnd()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(55, "div")(56, "h3");
            i0.ɵɵtext(57, "Recurring Donations");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(58, "strong");
            i0.ɵɵtext(59);
            i0.ɵɵpipe(60, "currency");
            i0.ɵɵelementStart(61, "span", 24);
            i0.ɵɵtext(62, " / month");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(63, "small");
            i0.ɵɵtext(64, "Monthly plans only");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(65, "a", 25)(66, "span", 26);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(67, "svg", 15);
            i0.ɵɵelement(68, "path", 27);
            i0.ɵɵelementEnd()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(69, "div")(70, "h3");
            i0.ɵɵtext(71, "Pledge Amount");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(72, "strong");
            i0.ɵɵtext(73);
            i0.ɵɵpipe(74, "currency");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(75, "small");
            i0.ɵɵtext(76, "All pledge records");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(77, "a", 28)(78, "span", 29);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(79, "svg", 15);
            i0.ɵɵelement(80, "circle", 30)(81, "circle", 31)(82, "circle", 32)(83, "path", 33);
            i0.ɵɵelementEnd()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(84, "div")(85, "h3");
            i0.ɵɵtext(86, "Referral Commissions");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(87, "strong");
            i0.ɵɵtext(88);
            i0.ɵɵpipe(89, "currency");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(90, "small");
            i0.ɵɵtext(91, "Total earnings");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(92, "div", 34)(93, "article", 35)(94, "header")(95, "h3")(96, "span", 9);
            i0.ɵɵtext(97, "\u25A5");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(98, " Giving Trend");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(99, "a", 36);
            i0.ɵɵtext(100, "View Details \u2192");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(101, IndividualActivitySummaryComponent_Conditional_101_Template, 6, 19)(102, IndividualActivitySummaryComponent_Conditional_102_Template, 5, 0, "div", 37);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(103, "article", 35)(104, "header")(105, "h3")(106, "span", 9);
            i0.ɵɵtext(107, "\u25D5");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(108, " Support by Cause");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(109, "a", 36);
            i0.ɵɵtext(110, "View Details \u2192");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(111, "p", 38);
            i0.ɵɵtext(112, "By supported campaign \u00B7 selected period");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(113, IndividualActivitySummaryComponent_Conditional_113_Template, 14, 13, "div", 39)(114, IndividualActivitySummaryComponent_Conditional_114_Template, 4, 0, "div", 37);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(115, "article", 35)(116, "header")(117, "h3")(118, "span", 9);
            i0.ɵɵtext(119, "\u25F7");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(120, " Recent Activity");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(121, "a", 36);
            i0.ɵɵtext(122, "View All \u2192");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(123, "ul", 40);
            i0.ɵɵrepeaterCreate(124, IndividualActivitySummaryComponent_For_125_Template, 13, 8, "li", null, i0.ɵɵrepeaterTrackByIndex);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(126, IndividualActivitySummaryComponent_Conditional_126_Template, 4, 0, "div", 37);
            i0.ɵɵelementEnd()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(7);
            i0.ɵɵattribute("aria-busy", ctx.loading());
            i0.ɵɵadvance(12);
            i0.ɵɵproperty("dataSource", ctx.periods)("fields", i0.ɵɵpureFunction0(37, _c0))("value", ctx.months())("htmlAttributes", i0.ɵɵpureFunction0(38, _c1));
            i0.ɵɵadvance(6);
            i0.ɵɵconditional(ctx.loading() ? 25 : -1);
            i0.ɵɵadvance(11);
            i0.ɵɵtextInterpolate(ctx.loading() ? "\u2014" : i0.ɵɵpipeBind4(37, 20, ctx.summary().total, "USD", "symbol", "1.0-0"));
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("positive", ctx.comparisons().total !== null && ctx.comparisons().total >= 0);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.comparisonLabel(ctx.comparisons().total));
            i0.ɵɵadvance(9);
            i0.ɵɵtextInterpolate(ctx.loading() ? "\u2014" : ctx.summary().organizations);
            i0.ɵɵadvance();
            i0.ɵɵclassProp("positive", ctx.comparisons().organizations !== null && ctx.comparisons().organizations >= 0);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.comparisonLabel(ctx.comparisons().organizations));
            i0.ɵɵadvance(9);
            i0.ɵɵtextInterpolate(ctx.loading() ? "\u2014" : i0.ɵɵpipeBind4(60, 25, ctx.recurring(), "USD", "symbol", "1.0-0"));
            i0.ɵɵadvance(14);
            i0.ɵɵtextInterpolate(ctx.loading() ? "\u2014" : i0.ɵɵpipeBind4(74, 30, ctx.pledges(), "USD", "symbol", "1.0-0"));
            i0.ɵɵadvance(15);
            i0.ɵɵtextInterpolate(ctx.loading() || ctx.referrals() === null ? "\u2014" : i0.ɵɵpipeBind1(89, 35, ctx.referrals()));
            i0.ɵɵadvance(13);
            i0.ɵɵconditional(ctx.summary().recent.length ? 101 : 102);
            i0.ɵɵadvance(12);
            i0.ɵɵconditional(ctx.causeSegments().length ? 113 : 114);
            i0.ɵɵadvance(11);
            i0.ɵɵrepeater(ctx.summary().recent);
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(!ctx.summary().recent.length ? 126 : -1);
        } }, dependencies: [RouterLink, ChartModule, i1.ChartComponent, i1.SeriesDirective, i1.SeriesCollectionDirective, AccumulationChartModule, i1.AccumulationChartComponent, i1.AccumulationSeriesDirective, i1.AccumulationSeriesCollectionDirective, DropDownListModule, i2.DropDownListComponent, CurrencyPipe, DatePipe, DecimalPipe], styles: ["[_nghost-%COMP%] {\r\n  display: block;\r\n  padding: 26px 24px 30px;\r\n  background: linear-gradient(135deg, #faf7fd, #fcfbfe);\r\n  color: #102448;\r\n}\r\n.dashboard-intro[_ngcontent-%COMP%] {\r\n  margin: 0 0 24px 8px;\r\n}\r\n.dashboard-intro[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  color: #0954ac;\r\n  font-size: 40px;\r\n  font-weight: 750;\r\n  letter-spacing: -1px;\r\n  line-height: 1.2;\r\n}\r\n.dashboard-intro[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\r\n  font-weight: 400;\r\n}\r\n.dashboard-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  color: #587394;\r\n  margin: 7px 0 0;\r\n  font-size: 17px;\r\n}\r\n.activity-summary[_ngcontent-%COMP%] {\r\n  background: white;\r\n  border: 1px solid #e5daef;\r\n  border-radius: 14px;\r\n  overflow: hidden;\r\n  box-shadow: 0 8px 24px #17375c08;\r\n}\r\n.summary-header[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 16px;\r\n  padding: 18px 24px;\r\n  background:\r\n    radial-gradient(circle at 19% -150%, rgb(255 255 255 / 13%) 0 190px, transparent 191px),\r\n    radial-gradient(circle at 53% -200%, rgb(255 255 255 / 8%) 0 225px, transparent 226px), #542488;\r\n  border-bottom: 1px solid #542488;\r\n}\r\n.summary-symbol[_ngcontent-%COMP%] {\r\n  font-size: 38px;\r\n  color: #e4d2ff;\r\n}\r\n.summary-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  font-size: 23px;\r\n  color: #fff;\r\n}\r\n.summary-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  margin: 4px 0 0;\r\n  color: #eadff6;\r\n  font-size: 14px;\r\n}\r\n.period[_ngcontent-%COMP%] {\r\n  margin-left: auto;\r\n}\r\n.period[_ngcontent-%COMP%]   ejs-dropdownlist[_ngcontent-%COMP%] {\n  border: 1px solid #dce6f2;\r\n  border-radius: 7px;\r\n  background: white;\r\n  color: #17335b;\r\n  padding: 10px;\r\n  font: inherit;\r\n  font-size: 13px;\r\n}\r\n.report-link[_ngcontent-%COMP%] {\r\n  padding: 10px 14px;\r\n  border: 1px solid #e5daef;\r\n  border-radius: 7px;\r\n  background: white;\r\n  font-size: 13px;\r\n  white-space: nowrap;\r\n}\r\na[_ngcontent-%COMP%] {\r\n  color: #682da7;\r\n  text-decoration: none;\r\n}\r\na[_ngcontent-%COMP%]:hover {\r\n  text-decoration: underline;\r\n}\r\na[_ngcontent-%COMP%]:focus-visible, \r\n.period[_ngcontent-%COMP%]:focus-within {\n  outline: 3px solid #a86de5;\r\n  outline-offset: 3px;\r\n}\r\n.summary-content[_ngcontent-%COMP%] {\r\n  background: #f4eef9;\r\n  padding: 14px 18px 18px;\r\n}\r\n.kpi-grid[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(5, minmax(0, 1fr));\r\n  gap: 12px;\r\n}\r\n.kpi[_ngcontent-%COMP%] {\r\n  background: white;\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 12px;\r\n  padding: 9px 15px;\r\n  border: 1px solid #e0e8f2;\r\n  border-radius: 12px;\r\n  color: #11234a;\r\n  min-width: 0;\r\n}\r\n.kpi[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n  color: #26397f;\r\n  margin: 0 0 5px;\r\n}\r\n.kpi[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\r\n  font-size: 19px;\r\n  font-weight: 700;\r\n  display: block;\r\n  line-height: 1.1;\r\n}\r\n.kpi[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\r\n  display: block;\r\n  color: #68809d;\r\n  font-size: 11px;\r\n  margin-top: 4px;\r\n}\r\n.kpi-icon[_ngcontent-%COMP%] {\r\n  border: 7px solid #ffffff70;\r\n  width: 49px;\r\n  height: 49px;\r\n  border-radius: 50%;\r\n  display: grid;\r\n  place-items: center;\r\n  font-size: 26px;\r\n  flex-shrink: 0;\r\n}\r\n.green[_ngcontent-%COMP%] {\r\n  background: #cdf4e6;\r\n  color: #18aa75;\r\n}\r\n.pink[_ngcontent-%COMP%] {\r\n  background: #ffdfeb;\r\n  color: #fc487b;\r\n}\r\n.blue[_ngcontent-%COMP%] {\r\n  background: #dcecff;\r\n  color: #1684ff;\r\n}\r\n.purple[_ngcontent-%COMP%] {\r\n  background: #ede5ff;\r\n  color: #8959ed;\r\n}\r\n.teal[_ngcontent-%COMP%] {\r\n  background: #d7f3f0;\r\n  color: #008b93;\r\n}\r\n.detail-grid[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: 1.3fr 1fr 1.15fr;\r\n  gap: 12px;\r\n  margin-top: 8px;\r\n}\r\n.detail-card[_ngcontent-%COMP%] {\r\n  background: white;\r\n  border: 1px solid #e0e8f2;\r\n  border-radius: 12px;\r\n  padding: 10px 14px;\r\n  min-width: 0;\r\n}\r\n.detail-card[_ngcontent-%COMP%]   header[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n}\r\n.detail-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  font-size: 14px;\r\n  color: #172b75;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n}\r\n.detail-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\r\n  color: #8545bf;\r\n  font-size: 21px;\r\n}\r\n.detail-card[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\r\n  font-size: 12px;\r\n  white-space: nowrap;\r\n}\r\n.caption[_ngcontent-%COMP%] {\r\n  font-size: 11px;\r\n  color: #6b809a;\r\n  margin: 9px 0;\r\n}\r\n.cause-layout[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  margin-top: 0;\r\n}\r\n.cause-legend[_ngcontent-%COMP%] {\r\n  list-style: none;\r\n  padding: 0;\r\n  margin: 0;\r\n  max-height: 205px;\r\n  overflow: auto;\r\n  flex: 1;\r\n}\r\n.cause-legend[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 7px;\r\n  font-size: 11px;\r\n  margin: 12px 0;\r\n}\r\n.cause-legend[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\r\n  width: 9px;\r\n  height: 9px;\r\n  border-radius: 50%;\r\n  flex-shrink: 0;\r\n}\r\n.cause-legend[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\r\n  margin-left: auto;\r\n  white-space: nowrap;\r\n}\r\n.activity-list[_ngcontent-%COMP%] {\r\n  padding: 0;\r\n  margin: 5px 0 0;\r\n  list-style: none;\r\n}\r\n.activity-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  gap: 10px;\r\n  align-items: center;\r\n  padding: 5px 0;\r\n  border-bottom: 1px solid #edf1f6;\r\n  font-size: 12px;\r\n}\r\n.activity-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:last-child {\r\n  border: 0;\r\n}\r\n.activity-list[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\r\n  font-weight: 600;\r\n}\r\n.activity-list[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  color: #627fa2;\r\n  margin: 3px 0 0;\r\n}\r\n.activity-list[_ngcontent-%COMP%]   time[_ngcontent-%COMP%] {\r\n  margin-left: auto;\r\n  color: #6a82a0;\r\n  white-space: nowrap;\r\n  font-size: 10px;\r\n}\r\n.activity-heart[_ngcontent-%COMP%] {\r\n  background: #fff0f4;\r\n  color: #fb4e7b;\r\n  border-radius: 50%;\r\n  padding: 6px;\r\n  font-size: 16px;\r\n}\r\n.empty[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  align-content: center;\r\n  min-height: 185px;\r\n  text-align: center;\r\n  color: #6b8099;\r\n  font-size: 13px;\r\n  line-height: 1.8;\r\n}\r\n.loading[_ngcontent-%COMP%] {\r\n  color: #557193;\r\n  font-size: 13px;\r\n}\r\n.sr-only[_ngcontent-%COMP%] {\r\n  position: absolute;\r\n  width: 1px;\r\n  height: 1px;\r\n  padding: 0;\r\n  overflow: hidden;\r\n  clip: rect(0, 0, 0, 0);\r\n  white-space: nowrap;\r\n}\r\n@media (max-width: 1150px) {\r\n  .kpi-grid[_ngcontent-%COMP%] {\r\n    grid-template-columns: repeat(3, 1fr);\r\n  }\r\n  .detail-grid[_ngcontent-%COMP%] {\r\n    grid-template-columns: 1fr 1fr;\r\n  }\r\n  .detail-card[_ngcontent-%COMP%]:last-child {\r\n    grid-column: 1/-1;\r\n  }\r\n  .summary-header[_ngcontent-%COMP%] {\r\n    flex-wrap: wrap;\r\n  }\r\n  .period[_ngcontent-%COMP%] {\r\n    margin-left: 0;\r\n  }\r\n  .summary-header[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\r\n    flex: 1;\r\n  }\r\n}\r\n@media (max-width: 650px) {\r\n  [_nghost-%COMP%] {\r\n    padding: 20px 12px;\r\n  }\r\n  .dashboard-intro[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\r\n    font-size: 32px;\r\n  }\r\n  .summary-header[_ngcontent-%COMP%] {\r\n    padding: 10px 14px;\r\n    gap: 12px;\r\n  }\r\n  .summary-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\r\n    font-size: 20px;\r\n  }\r\n  .summary-symbol[_ngcontent-%COMP%] {\r\n    display: none;\r\n  }\r\n  .summary-header[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\r\n    flex-basis: 100%;\r\n  }\r\n  .summary-content[_ngcontent-%COMP%] {\r\n    padding: 12px;\r\n  }\r\n  .kpi-grid[_ngcontent-%COMP%] {\r\n    grid-template-columns: 1fr 1fr;\r\n    gap: 8px;\r\n  }\r\n  .kpi[_ngcontent-%COMP%] {\r\n    background: white;\r\n    padding: 12px 8px;\r\n    gap: 7px;\r\n  }\r\n  .kpi-icon[_ngcontent-%COMP%] {\r\n    width: 34px;\r\n    height: 34px;\r\n    border-width: 4px;\r\n    font-size: 21px;\r\n  }\r\n  .kpi[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\r\n    font-size: 21px;\r\n  }\r\n  .detail-grid[_ngcontent-%COMP%] {\r\n    grid-template-columns: 1fr;\r\n  }\r\n  .detail-card[_ngcontent-%COMP%]:last-child {\r\n    grid-column: auto;\r\n  }\r\n}\r\n\r\n.cause-chart[_ngcontent-%COMP%] {\r\n  position: relative;\r\n  width: 49%;\r\n  flex-shrink: 0;\r\n  min-width: 0;\r\n}\r\nejs-chart[_ngcontent-%COMP%] {\r\n  display: block;\r\n  margin-top: 8px;\r\n}\r\nejs-accumulationchart[_ngcontent-%COMP%] {\r\n  display: block;\r\n}\r\n\r\n.kpi-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\r\n  width: 30px;\r\n  height: 30px;\r\n}\r\n.gold[_ngcontent-%COMP%] {\r\n  background: #fff4dc;\r\n  color: #ffb000;\r\n}\r\n.kpi-icon[_ngcontent-%COMP%] {\r\n  border-width: 6px;\r\n}\r\n.per-month[_ngcontent-%COMP%] {\r\n  font-size: 14px;\r\n  font-weight: 600;\r\n}\r\n.donut-center[_ngcontent-%COMP%] {\r\n  position: absolute;\r\n  inset: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  pointer-events: none;\r\n  z-index: 1;\r\n}\r\n.donut-center[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\r\n  font-size: 17px;\r\n  color: #142369;\r\n}\r\n.donut-center[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\r\n  font-size: 10px;\r\n  color: #5164a1;\r\n}\r\n.activity-heart[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\r\n  width: 18px;\r\n  height: 18px;\r\n  display: block;\r\n}\r\n.activity-list[_ngcontent-%COMP%]   time[_ngcontent-%COMP%] {\r\n  font-size: 11px;\r\n}\r\n.caption[_ngcontent-%COMP%] {\r\n  margin: 2px 0 0;\r\n  font-size: 10px;\r\n}\r\n.cause-legend[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\r\n  margin: 9px 0;\r\n}\r\n@media (max-width: 650px) {\r\n  .kpi[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\r\n    font-size: 11px;\r\n  }\r\n  .kpi[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\r\n    font-size: 17px;\r\n  }\r\n  .kpi-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\r\n    width: 23px;\r\n    height: 23px;\r\n  }\r\n  .per-month[_ngcontent-%COMP%] {\r\n    font-size: 11px;\r\n  }\r\n}\r\n\r\n.kpi[_ngcontent-%COMP%]   small.positive[_ngcontent-%COMP%] {\r\n  color: #119649;\r\n}\r\n\r\n.activity-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\r\n  line-height: 1.2;\r\n  padding: 4px 0;\r\n}\r\n.activity-list[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\r\n  font-size: 11px;\r\n}\r\n.activity-list[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  font-size: 11px;\r\n  line-height: 1.2;\r\n  margin: 2px 0 0;\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IndividualActivitySummaryComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-activity-summary', imports: [CurrencyPipe, DatePipe, DecimalPipe, RouterLink, ChartModule, AccumulationChartModule, DropDownListModule], providers: [
                    AreaSeriesService,
                    CategoryService,
                    TooltipService,
                    PieSeriesService,
                    AccumulationTooltipService,
                ], template: "<section class=\"dashboard-intro\">\r\n  <h1>My <span>Dashboard</span></h1>\r\n  <p>Give, track, and make a bigger impact.</p>\r\n</section>\r\n<section\r\n  class=\"activity-summary\"\r\n  aria-labelledby=\"activity-summary-title\"\r\n  [attr.aria-busy]=\"loading()\"\r\n>\r\n  <header class=\"summary-header\">\r\n    <span class=\"summary-symbol\" aria-hidden=\"true\">\u25A5</span>\r\n    <div>\r\n      <h2 id=\"activity-summary-title\">Activity Summary</h2>\r\n      <p>A quick snapshot of your giving and impact.</p>\r\n    </div>\r\n    <label class=\"period\"\r\n      ><span class=\"sr-only\">Giving period</span\r\n      ><ejs-dropdownlist [dataSource]=\"periods\" [fields]=\"{ text: 'text', value: 'value' }\" [value]=\"months()\" (change)=\"changePeriod($event.value)\" [htmlAttributes]=\"{ 'aria-label': 'Giving period' }\" /></label\n    >\r\n    <a class=\"report-link\" routerLink=\"/individualdashboard/individualtrackdonation\"\r\n      >View Giving History <span aria-hidden=\"true\">\u2192</span></a\r\n    >\r\n  </header>\r\n  <div class=\"summary-content\">\r\n    @if (loading()) {\r\n      <p class=\"loading\" role=\"status\">Loading your activity\u2026</p>\r\n    }\r\n    <div class=\"kpi-grid\">\r\n      <a class=\"kpi\" routerLink=\"/individualdashboard/individualtrackdonation\"\r\n        ><span class=\"kpi-icon green\" aria-hidden=\"true\"\r\n          ><svg viewBox=\"0 0 24 24\">\r\n            <circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"currentColor\" />\r\n            <path\r\n              d=\"M15 8c-4-3-8 2-3 4s1 7-3 4m3-12v16\"\r\n              fill=\"none\"\r\n              stroke=\"white\"\r\n              stroke-width=\"1.8\"\r\n            /></svg\r\n        ></span>\r\n        <div>\r\n          <h3>Total Donations</h3>\r\n          <strong>{{\r\n            loading() ? '\u2014' : (summary().total | currency: 'USD' : 'symbol' : '1.0-0')\r\n          }}</strong\r\n          ><small [class.positive]=\"comparisons().total !== null && comparisons().total! >= 0\">{{\r\n            comparisonLabel(comparisons().total)\r\n          }}</small>\r\n        </div></a\r\n      >\r\n      <a class=\"kpi\" routerLink=\"/individualdashboard/individualdonor\"\r\n        ><span class=\"kpi-icon pink\" aria-hidden=\"true\"\r\n          ><svg viewBox=\"0 0 24 24\">\r\n            <path d=\"M12 21 3 12C-3 3 7-2 12 5 17-2 27 3 21 12Z\" fill=\"currentColor\" /></svg\r\n        ></span>\r\n        <div>\r\n          <h3>Organizations Supported</h3>\r\n          <strong>{{ loading() ? '\u2014' : summary().organizations }}</strong\r\n          ><small\r\n            [class.positive]=\"\r\n              comparisons().organizations !== null && comparisons().organizations! >= 0\r\n            \"\r\n            >{{ comparisonLabel(comparisons().organizations) }}</small\r\n          >\r\n        </div></a\r\n      >\r\n      <a class=\"kpi\" routerLink=\"/individualdashboard/recurringdonations\"\r\n        ><span class=\"kpi-icon blue\" aria-hidden=\"true\"\r\n          ><svg viewBox=\"0 0 24 24\">\r\n            <path\r\n              d=\"M3 9a9 9 0 0 1 15-5l3 3M21 15A9 9 0 0 1 6 20l-3-3M21 1v6h-6M3 23v-6h6\"\r\n              fill=\"none\"\r\n              stroke=\"currentColor\"\r\n              stroke-width=\"3\"\r\n              stroke-linecap=\"round\"\r\n              stroke-linejoin=\"round\"\r\n            /></svg\r\n        ></span>\r\n        <div>\r\n          <h3>Recurring Donations</h3>\r\n          <strong\r\n            >{{ loading() ? '\u2014' : (recurring() | currency: 'USD' : 'symbol' : '1.0-0')\r\n            }}<span class=\"per-month\"> / month</span></strong\r\n          ><small>Monthly plans only</small>\r\n        </div></a\r\n      >\r\n      <a class=\"kpi\" routerLink=\"/individualdashboard/pledgedonation\"\r\n        ><span class=\"kpi-icon purple\" aria-hidden=\"true\"\r\n          ><svg viewBox=\"0 0 24 24\">\r\n            <path\r\n              d=\"M13 12 7 6C3 0 10-1 13 3c3-4 10-3 6 3Z M2 18l6-3 5 1 1 3-5-1 6 2 7-5 2 2-8 6-9-2-5 2Z\"\r\n              fill=\"currentColor\"\r\n            /></svg\r\n        ></span>\r\n        <div>\r\n          <h3>Pledge Amount</h3>\r\n          <strong>{{ loading() ? '\u2014' : (pledges() | currency: 'USD' : 'symbol' : '1.0-0') }}</strong\r\n          ><small>All pledge records</small>\r\n        </div></a\r\n      >\r\n      <a class=\"kpi\" routerLink=\"/individualdashboard/referrals\"\r\n        ><span class=\"kpi-icon gold\" aria-hidden=\"true\"\r\n          ><svg viewBox=\"0 0 24 24\">\r\n            <circle cx=\"12\" cy=\"7\" r=\"4\" fill=\"currentColor\" />\r\n            <circle cx=\"3\" cy=\"9\" r=\"3\" fill=\"currentColor\" />\r\n            <circle cx=\"21\" cy=\"9\" r=\"3\" fill=\"currentColor\" />\r\n            <path\r\n              d=\"M5 23v-5a7 7 0 0 1 14 0v5ZM0 21v-6l3-3 3 2-3 7ZM24 21v-6l-3-3-3 2 3 7Z\"\r\n              fill=\"currentColor\"\r\n            /></svg\r\n        ></span>\r\n        <div>\r\n          <h3>Referral Commissions</h3>\r\n          <strong>{{ loading() || referrals() === null ? '\u2014' : (referrals() | currency) }}</strong\r\n          ><small>Total earnings</small>\r\n        </div></a\r\n      >\r\n    </div>\r\n    <div class=\"detail-grid\">\r\n      <article class=\"detail-card\">\r\n        <header>\r\n          <h3><span aria-hidden=\"true\">\u25A5</span> Giving Trend</h3>\r\n          <a routerLink=\"/individualdashboard/individualtrackdonation\">View Details \u2192</a>\r\n        </header>\r\n        @if (summary().recent.length) {\r\n          <ejs-chart\r\n            id=\"individual-giving-trend\"\r\n            height=\"185px\"\r\n            width=\"100%\"\r\n            [primaryXAxis]=\"xAxis\"\r\n            [primaryYAxis]=\"yAxis\"\r\n            [tooltip]=\"tooltip\"\r\n            [chartArea]=\"{ border: { width: 0 } }\"\r\n            [legendSettings]=\"{ visible: false }\"\r\n            aria-label=\"Monthly giving trend\"\r\n          >\r\n            <e-series-collection\r\n              ><e-series\r\n                [dataSource]=\"summary().totals\"\r\n                xName=\"label\"\r\n                yName=\"amount\"\r\n                type=\"Area\"\r\n                fill=\"#087cff\"\r\n                [opacity]=\"0.25\"\r\n                [border]=\"{ width: 3, color: '#087cff' }\"\r\n                [marker]=\"{\r\n                  visible: true,\r\n                  width: 7,\r\n                  height: 7,\r\n                  fill: '#087cff',\r\n                  border: { width: 2, color: 'white' },\r\n                }\"\r\n                [animation]=\"{ enable: false }\"\r\n            /></e-series-collection>\r\n          </ejs-chart>\r\n          <ul class=\"sr-only\">\r\n            @for (month of summary().totals; track $index) {\r\n              <li>{{ month.label }}: {{ month.amount | currency }}</li>\r\n            }\r\n          </ul>\r\n        } @else {\r\n          <div class=\"empty\">\r\n            Your giving journey starts here.<br /><a\r\n              routerLink=\"/individualdashboard/individualdonor\"\r\n              >Find a nonprofit to support \u2192</a\r\n            >\r\n          </div>\r\n        }\r\n      </article>\r\n      <article class=\"detail-card\">\r\n        <header>\r\n          <h3><span aria-hidden=\"true\">\u25D5</span> Support by Cause</h3>\r\n          <a routerLink=\"/individualdashboard/individualtrackdonation\">View Details \u2192</a>\r\n        </header>\r\n        <p class=\"caption\">By supported campaign \u00B7 selected period</p>\r\n        @if (causeSegments().length) {\r\n          <div class=\"cause-layout\">\r\n            <div class=\"cause-chart\">\r\n              <div class=\"donut-center\">\r\n                <strong>{{ summary().total | currency: 'USD' : 'symbol' : '1.0-0' }}</strong\r\n                ><small>Total Donations</small>\r\n              </div>\r\n              <ejs-accumulationchart\r\n                id=\"individual-support-by-cause\"\r\n                height=\"185px\"\r\n                width=\"100%\"\r\n                [legendSettings]=\"{ visible: false }\"\r\n                [tooltip]=\"tooltip\"\r\n                [enableAnimation]=\"false\"\r\n                aria-label=\"Giving by supported campaign\"\r\n              >\r\n                <e-accumulation-series-collection\r\n                  ><e-accumulation-series\r\n                    [dataSource]=\"causeSegments()\"\r\n                    xName=\"name\"\r\n                    yName=\"amount\"\r\n                    type=\"Pie\"\r\n                    innerRadius=\"68%\"\r\n                    radius=\"92%\"\r\n                    pointColorMapping=\"color\"\r\n                    [animation]=\"{ enable: false }\"\r\n                /></e-accumulation-series-collection>\r\n              </ejs-accumulationchart>\r\n            </div>\r\n            <ul class=\"cause-legend\">\r\n              @for (cause of causeSegments(); track cause.name) {\r\n                <li>\r\n                  <i [style.background]=\"cause.color\"></i><span>{{ cause.name }}</span\r\n                  ><strong>{{ cause.percent | number: '1.0-0' }}%</strong>\r\n                </li>\r\n              }\r\n            </ul>\r\n          </div>\r\n        } @else {\r\n          <div class=\"empty\">\r\n            Your supported campaigns will appear here<br />when giving activity is available.\r\n          </div>\r\n        }\r\n      </article>\r\n      <article class=\"detail-card\">\r\n        <header>\r\n          <h3><span aria-hidden=\"true\">\u25F7</span> Recent Activity</h3>\r\n          <a routerLink=\"/individualdashboard/individualtrackdonation\">View All \u2192</a>\r\n        </header>\r\n        <ul class=\"activity-list\">\r\n          @for (entry of summary().recent; track $index) {\r\n            <li>\r\n              <span class=\"activity-heart\" aria-hidden=\"true\"\r\n                ><svg viewBox=\"0 0 24 24\">\r\n                  <path d=\"M12 21 3 12C-3 3 7-2 12 5 17-2 27 3 21 12Z\" fill=\"currentColor\" /></svg\r\n              ></span>\r\n              <div>\r\n                <strong>Donated {{ entry.amount | currency }} to {{ entry.campaign }}</strong>\r\n                <p>Donation</p>\r\n              </div>\r\n              <time>{{ entry.date | date: 'MMM d' }}</time>\r\n            </li>\r\n          }\r\n        </ul>\r\n        @if (!summary().recent.length) {\r\n          <div class=\"empty\">No recent activity yet.<br />Your giving activity will appear here.</div>\n        }\r\n      </article>\r\n    </div>\r\n  </div>\r\n</section>\r\n", styles: [":host {\r\n  display: block;\r\n  padding: 26px 24px 30px;\r\n  background: linear-gradient(135deg, #faf7fd, #fcfbfe);\r\n  color: #102448;\r\n}\r\n.dashboard-intro {\r\n  margin: 0 0 24px 8px;\r\n}\r\n.dashboard-intro h1 {\r\n  margin: 0;\r\n  color: #0954ac;\r\n  font-size: 40px;\r\n  font-weight: 750;\r\n  letter-spacing: -1px;\r\n  line-height: 1.2;\r\n}\r\n.dashboard-intro h1 span {\r\n  font-weight: 400;\r\n}\r\n.dashboard-intro p {\r\n  color: #587394;\r\n  margin: 7px 0 0;\r\n  font-size: 17px;\r\n}\r\n.activity-summary {\r\n  background: white;\r\n  border: 1px solid #e5daef;\r\n  border-radius: 14px;\r\n  overflow: hidden;\r\n  box-shadow: 0 8px 24px #17375c08;\r\n}\r\n.summary-header {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 16px;\r\n  padding: 18px 24px;\r\n  background:\r\n    radial-gradient(circle at 19% -150%, rgb(255 255 255 / 13%) 0 190px, transparent 191px),\r\n    radial-gradient(circle at 53% -200%, rgb(255 255 255 / 8%) 0 225px, transparent 226px), #542488;\r\n  border-bottom: 1px solid #542488;\r\n}\r\n.summary-symbol {\r\n  font-size: 38px;\r\n  color: #e4d2ff;\r\n}\r\n.summary-header h2 {\r\n  margin: 0;\r\n  font-size: 23px;\r\n  color: #fff;\r\n}\r\n.summary-header p {\r\n  margin: 4px 0 0;\r\n  color: #eadff6;\r\n  font-size: 14px;\r\n}\r\n.period {\r\n  margin-left: auto;\r\n}\r\n.period ejs-dropdownlist {\n  border: 1px solid #dce6f2;\r\n  border-radius: 7px;\r\n  background: white;\r\n  color: #17335b;\r\n  padding: 10px;\r\n  font: inherit;\r\n  font-size: 13px;\r\n}\r\n.report-link {\r\n  padding: 10px 14px;\r\n  border: 1px solid #e5daef;\r\n  border-radius: 7px;\r\n  background: white;\r\n  font-size: 13px;\r\n  white-space: nowrap;\r\n}\r\na {\r\n  color: #682da7;\r\n  text-decoration: none;\r\n}\r\na:hover {\r\n  text-decoration: underline;\r\n}\r\na:focus-visible,\r\n.period:focus-within {\n  outline: 3px solid #a86de5;\r\n  outline-offset: 3px;\r\n}\r\n.summary-content {\r\n  background: #f4eef9;\r\n  padding: 14px 18px 18px;\r\n}\r\n.kpi-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(5, minmax(0, 1fr));\r\n  gap: 12px;\r\n}\r\n.kpi {\r\n  background: white;\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 12px;\r\n  padding: 9px 15px;\r\n  border: 1px solid #e0e8f2;\r\n  border-radius: 12px;\r\n  color: #11234a;\r\n  min-width: 0;\r\n}\r\n.kpi h3 {\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n  color: #26397f;\r\n  margin: 0 0 5px;\r\n}\r\n.kpi strong {\r\n  font-size: 19px;\r\n  font-weight: 700;\r\n  display: block;\r\n  line-height: 1.1;\r\n}\r\n.kpi small {\r\n  display: block;\r\n  color: #68809d;\r\n  font-size: 11px;\r\n  margin-top: 4px;\r\n}\r\n.kpi-icon {\r\n  border: 7px solid #ffffff70;\r\n  width: 49px;\r\n  height: 49px;\r\n  border-radius: 50%;\r\n  display: grid;\r\n  place-items: center;\r\n  font-size: 26px;\r\n  flex-shrink: 0;\r\n}\r\n.green {\r\n  background: #cdf4e6;\r\n  color: #18aa75;\r\n}\r\n.pink {\r\n  background: #ffdfeb;\r\n  color: #fc487b;\r\n}\r\n.blue {\r\n  background: #dcecff;\r\n  color: #1684ff;\r\n}\r\n.purple {\r\n  background: #ede5ff;\r\n  color: #8959ed;\r\n}\r\n.teal {\r\n  background: #d7f3f0;\r\n  color: #008b93;\r\n}\r\n.detail-grid {\r\n  display: grid;\r\n  grid-template-columns: 1.3fr 1fr 1.15fr;\r\n  gap: 12px;\r\n  margin-top: 8px;\r\n}\r\n.detail-card {\r\n  background: white;\r\n  border: 1px solid #e0e8f2;\r\n  border-radius: 12px;\r\n  padding: 10px 14px;\r\n  min-width: 0;\r\n}\r\n.detail-card header {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n}\r\n.detail-card h3 {\r\n  margin: 0;\r\n  font-size: 14px;\r\n  color: #172b75;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n}\r\n.detail-card h3 span {\r\n  color: #8545bf;\r\n  font-size: 21px;\r\n}\r\n.detail-card header a {\r\n  font-size: 12px;\r\n  white-space: nowrap;\r\n}\r\n.caption {\r\n  font-size: 11px;\r\n  color: #6b809a;\r\n  margin: 9px 0;\r\n}\r\n.cause-layout {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  margin-top: 0;\r\n}\r\n.cause-legend {\r\n  list-style: none;\r\n  padding: 0;\r\n  margin: 0;\r\n  max-height: 205px;\r\n  overflow: auto;\r\n  flex: 1;\r\n}\r\n.cause-legend li {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 7px;\r\n  font-size: 11px;\r\n  margin: 12px 0;\r\n}\r\n.cause-legend i {\r\n  width: 9px;\r\n  height: 9px;\r\n  border-radius: 50%;\r\n  flex-shrink: 0;\r\n}\r\n.cause-legend strong {\r\n  margin-left: auto;\r\n  white-space: nowrap;\r\n}\r\n.activity-list {\r\n  padding: 0;\r\n  margin: 5px 0 0;\r\n  list-style: none;\r\n}\r\n.activity-list li {\r\n  display: flex;\r\n  gap: 10px;\r\n  align-items: center;\r\n  padding: 5px 0;\r\n  border-bottom: 1px solid #edf1f6;\r\n  font-size: 12px;\r\n}\r\n.activity-list li:last-child {\r\n  border: 0;\r\n}\r\n.activity-list strong {\r\n  font-weight: 600;\r\n}\r\n.activity-list p {\r\n  color: #627fa2;\r\n  margin: 3px 0 0;\r\n}\r\n.activity-list time {\r\n  margin-left: auto;\r\n  color: #6a82a0;\r\n  white-space: nowrap;\r\n  font-size: 10px;\r\n}\r\n.activity-heart {\r\n  background: #fff0f4;\r\n  color: #fb4e7b;\r\n  border-radius: 50%;\r\n  padding: 6px;\r\n  font-size: 16px;\r\n}\r\n.empty {\r\n  display: grid;\r\n  align-content: center;\r\n  min-height: 185px;\r\n  text-align: center;\r\n  color: #6b8099;\r\n  font-size: 13px;\r\n  line-height: 1.8;\r\n}\r\n.loading {\r\n  color: #557193;\r\n  font-size: 13px;\r\n}\r\n.sr-only {\r\n  position: absolute;\r\n  width: 1px;\r\n  height: 1px;\r\n  padding: 0;\r\n  overflow: hidden;\r\n  clip: rect(0, 0, 0, 0);\r\n  white-space: nowrap;\r\n}\r\n@media (max-width: 1150px) {\r\n  .kpi-grid {\r\n    grid-template-columns: repeat(3, 1fr);\r\n  }\r\n  .detail-grid {\r\n    grid-template-columns: 1fr 1fr;\r\n  }\r\n  .detail-card:last-child {\r\n    grid-column: 1/-1;\r\n  }\r\n  .summary-header {\r\n    flex-wrap: wrap;\r\n  }\r\n  .period {\r\n    margin-left: 0;\r\n  }\r\n  .summary-header > div {\r\n    flex: 1;\r\n  }\r\n}\r\n@media (max-width: 650px) {\r\n  :host {\r\n    padding: 20px 12px;\r\n  }\r\n  .dashboard-intro h1 {\r\n    font-size: 32px;\r\n  }\r\n  .summary-header {\r\n    padding: 10px 14px;\r\n    gap: 12px;\r\n  }\r\n  .summary-header h2 {\r\n    font-size: 20px;\r\n  }\r\n  .summary-symbol {\r\n    display: none;\r\n  }\r\n  .summary-header > div {\r\n    flex-basis: 100%;\r\n  }\r\n  .summary-content {\r\n    padding: 12px;\r\n  }\r\n  .kpi-grid {\r\n    grid-template-columns: 1fr 1fr;\r\n    gap: 8px;\r\n  }\r\n  .kpi {\r\n    background: white;\r\n    padding: 12px 8px;\r\n    gap: 7px;\r\n  }\r\n  .kpi-icon {\r\n    width: 34px;\r\n    height: 34px;\r\n    border-width: 4px;\r\n    font-size: 21px;\r\n  }\r\n  .kpi strong {\r\n    font-size: 21px;\r\n  }\r\n  .detail-grid {\r\n    grid-template-columns: 1fr;\r\n  }\r\n  .detail-card:last-child {\r\n    grid-column: auto;\r\n  }\r\n}\r\n\r\n.cause-chart {\r\n  position: relative;\r\n  width: 49%;\r\n  flex-shrink: 0;\r\n  min-width: 0;\r\n}\r\nejs-chart {\r\n  display: block;\r\n  margin-top: 8px;\r\n}\r\nejs-accumulationchart {\r\n  display: block;\r\n}\r\n\r\n.kpi-icon svg {\r\n  width: 30px;\r\n  height: 30px;\r\n}\r\n.gold {\r\n  background: #fff4dc;\r\n  color: #ffb000;\r\n}\r\n.kpi-icon {\r\n  border-width: 6px;\r\n}\r\n.per-month {\r\n  font-size: 14px;\r\n  font-weight: 600;\r\n}\r\n.donut-center {\r\n  position: absolute;\r\n  inset: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  pointer-events: none;\r\n  z-index: 1;\r\n}\r\n.donut-center strong {\r\n  font-size: 17px;\r\n  color: #142369;\r\n}\r\n.donut-center small {\r\n  font-size: 10px;\r\n  color: #5164a1;\r\n}\r\n.activity-heart svg {\r\n  width: 18px;\r\n  height: 18px;\r\n  display: block;\r\n}\r\n.activity-list time {\r\n  font-size: 11px;\r\n}\r\n.caption {\r\n  margin: 2px 0 0;\r\n  font-size: 10px;\r\n}\r\n.cause-legend li {\r\n  margin: 9px 0;\r\n}\r\n@media (max-width: 650px) {\r\n  .kpi h3 {\r\n    font-size: 11px;\r\n  }\r\n  .kpi strong {\r\n    font-size: 17px;\r\n  }\r\n  .kpi-icon svg {\r\n    width: 23px;\r\n    height: 23px;\r\n  }\r\n  .per-month {\r\n    font-size: 11px;\r\n  }\r\n}\r\n\r\n.kpi small.positive {\r\n  color: #119649;\r\n}\r\n\r\n.activity-list li {\r\n  line-height: 1.2;\r\n  padding: 4px 0;\r\n}\r\n.activity-list strong {\r\n  font-size: 11px;\r\n}\r\n.activity-list p {\r\n  font-size: 11px;\r\n  line-height: 1.2;\r\n  margin: 2px 0 0;\r\n}\r\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IndividualActivitySummaryComponent, { className: "IndividualActivitySummaryComponent", filePath: "src/app/features/individual/individual-activity-summary.component.ts", lineNumber: 35 }); })();
