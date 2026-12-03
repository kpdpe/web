import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { CommonModule } from '@angular/common';
import { Component, Input, inject, signal } from '@angular/core';
import { AccumulationChartModule, AccumulationDataLabelService, AccumulationTooltipService, AccumulationLegendService, ChartModule, CategoryService, DateTimeService, LegendService, LineSeriesService, PieSeriesService, StackingColumnSeriesService, BarSeriesService, TooltipService, } from '@syncfusion/ej2-angular-charts';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { catchError, finalize, forkJoin, map, of } from 'rxjs';
import { ReportingService } from './reporting.service';
import * as queries from './reporting-operational-queries';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "@syncfusion/ej2-angular-charts";
import * as i3 from "@syncfusion/ej2-angular-grids";
const _c0 = () => ({ visible: false });
const _c1 = a0 => ({ visible: true, position: "Outside", name: a0 });
const _c2 = () => ({ field: "date", direction: "Descending" });
const _c3 = a0 => [a0];
const _c4 = a0 => ({ columns: a0 });
function OperationalReportsComponent_p_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 9);
    i0.ɵɵtext(1, "Loading operational reports...");
    i0.ɵɵelementEnd();
} }
function OperationalReportsComponent_p_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 10);
    i0.ɵɵtext(1, " Some operational reports could not be loaded. Apply the filters to retry.\n");
    i0.ɵɵelementEnd();
} }
function OperationalReportsComponent_div_2_article_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 13)(1, "div", 14)(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "h3");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const card_r1 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(card_r1.value);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(card_r1.label);
} }
function OperationalReportsComponent_div_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 11);
    i0.ɵɵtemplate(1, OperationalReportsComponent_div_2_article_1_Template, 6, 2, "article", 12);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r1.cards());
} }
function OperationalReportsComponent_section_3_dl_3_div_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div")(1, "dt");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "dd");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r3 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r3.label);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r3.value);
} }
function OperationalReportsComponent_section_3_dl_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "dl", 18);
    i0.ɵɵtemplate(1, OperationalReportsComponent_section_3_dl_3_div_1_Template, 5, 2, "div", 19);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const chart_r4 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r1.chartSummary(chart_r4.key));
} }
function OperationalReportsComponent_section_3_ng_container_4_ejs_accumulationchart_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-accumulationchart", 21)(1, "e-accumulation-series-collection");
    i0.ɵɵelement(2, "e-accumulation-series", 22);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const chart_r4 = i0.ɵɵnextContext(2).$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("tooltip", ctx_r1.tooltip)("legendSettings", i0.ɵɵpureFunction0(6, _c0));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r1.chartData(chart_r4.key))("xName", chart_r4.x)("yName", chart_r4.series[0].field)("dataLabel", i0.ɵɵpureFunction1(7, _c1, chart_r4.x));
} }
function OperationalReportsComponent_section_3_ng_container_4_ng_template_2_e_series_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "e-series", 25);
} if (rf & 2) {
    const series_r5 = ctx.$implicit;
    const chart_r4 = i0.ɵɵnextContext(3).$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("dataSource", ctx_r1.seriesData(chart_r4.key, series_r5.paymentType))("type", series_r5.type)("xName", chart_r4.x)("yName", series_r5.field)("name", series_r5.label)("fill", series_r5.color);
} }
function OperationalReportsComponent_section_3_ng_container_4_ng_template_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-chart", 23)(1, "e-series-collection");
    i0.ɵɵtemplate(2, OperationalReportsComponent_section_3_ng_container_4_ng_template_2_e_series_2_Template, 1, 6, "e-series", 24);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const chart_r4 = i0.ɵɵnextContext(2).$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("primaryXAxis", chart_r4.date ? ctx_r1.dateAxis : ctx_r1.categoryAxis)("tooltip", ctx_r1.tooltip);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", chart_r4.series);
} }
function OperationalReportsComponent_section_3_ng_container_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtemplate(1, OperationalReportsComponent_section_3_ng_container_4_ejs_accumulationchart_1_Template, 3, 9, "ejs-accumulationchart", 20)(2, OperationalReportsComponent_section_3_ng_container_4_ng_template_2_Template, 3, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const cartesianChart_r6 = i0.ɵɵreference(3);
    const chart_r4 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", chart_r4.kind === "pie")("ngIfElse", cartesianChart_r6);
} }
function OperationalReportsComponent_section_3_ng_template_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 9);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const chart_r4 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.state(chart_r4.key.startsWith("donations-") ? "donations" : chart_r4.key === "monthlyActivity" ? "activity" : chart_r4.key), " ");
} }
function OperationalReportsComponent_section_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 15)(1, "h2");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, OperationalReportsComponent_section_3_dl_3_Template, 2, 1, "dl", 16)(4, OperationalReportsComponent_section_3_ng_container_4_Template, 4, 2, "ng-container", 17)(5, OperationalReportsComponent_section_3_ng_template_5_Template, 2, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const chart_r4 = ctx.$implicit;
    const emptyReport_r7 = i0.ɵɵreference(6);
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(chart_r4.title);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.chartSummary(chart_r4.key).length);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.chartData(chart_r4.key).length)("ngIfElse", emptyReport_r7);
} }
function OperationalReportsComponent_section_4_ejs_chart_3_e_series_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "e-series", 36);
} if (rf & 2) {
    const channel_r8 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("dataSource", ctx_r1.promoChannelTrend(channel_r8))("name", channel_r8);
} }
function OperationalReportsComponent_section_4_ejs_chart_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-chart", 23)(1, "e-series-collection");
    i0.ɵɵtemplate(2, OperationalReportsComponent_section_4_ejs_chart_3_e_series_2_Template, 1, 2, "e-series", 35);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("primaryXAxis", ctx_r1.dateAxis)("tooltip", ctx_r1.tooltip);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r1.promoChannels());
} }
function OperationalReportsComponent_section_4_ng_template_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 9);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.state("promoTrend"));
} }
function OperationalReportsComponent_section_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 15)(1, "h2");
    i0.ɵɵtext(2, "Promo Code Revenue Trend");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, OperationalReportsComponent_section_4_ejs_chart_3_Template, 3, 3, "ejs-chart", 26)(4, OperationalReportsComponent_section_4_ng_template_4_Template, 2, 1, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementStart(6, "div", 27)(7, "ejs-grid", 28, 3)(9, "e-columns");
    i0.ɵɵelement(10, "e-column", 29)(11, "e-column", 30)(12, "e-column", 31)(13, "e-column", 32)(14, "e-column", 33)(15, "e-column", 34);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const emptyPromoTrend_r9 = i0.ɵɵreference(5);
    const platformDateGrid1_r10 = i0.ɵɵreference(8);
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r1.chartData("promoTrend").length)("ngIfElse", emptyPromoTrend_r9);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r1.chartData("promoTrend"))("sortSettings", i0.ɵɵpureFunction1(11, _c4, i0.ɵɵpureFunction1(9, _c3, i0.ɵɵpureFunction0(8, _c2))))("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r1.pageSettings);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("sortComparer", ctx_r1.compareGridDates(platformDateGrid1_r10, "date"));
} }
function OperationalReportsComponent_section_5_p_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 10);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.state("activity"), " ");
} }
function OperationalReportsComponent_section_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 15)(1, "h2");
    i0.ɵɵtext(2, "Summary");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, OperationalReportsComponent_section_5_p_3_Template, 2, 1, "p", 5);
    i0.ɵɵelementStart(4, "div", 27)(5, "ejs-grid", 37)(6, "e-columns");
    i0.ɵɵelement(7, "e-column", 38)(8, "e-column", 39)(9, "e-column", 40)(10, "e-column", 41);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r1.results()["activity"]?.failed);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r1.channelSummary())("allowSorting", true);
} }
function OperationalReportsComponent_section_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 15)(1, "h2");
    i0.ɵɵtext(2, "Donor Retention By Segmentation");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 27)(4, "ejs-grid", 37)(5, "e-columns");
    i0.ɵɵelement(6, "e-column", 42)(7, "e-column", 43)(8, "e-column", 44)(9, "e-column", 45)(10, "e-column", 46);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r1.chartData("segmentRetention"))("allowSorting", true);
} }
export class OperationalReportsComponent {
    compareGridDates = compareGridDates;
    report = 'donoractivity';
    criteria = null;
    sampleData = false;
    service = inject(ReportingService);
    request;
    results = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "results" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    categoryAxis = { valueType: 'Category', labelIntersectAction: 'Trim' };
    dateAxis = {
        valueType: 'DateTime',
        intervalType: 'Months',
        interval: 1,
        rangePadding: 'Additional',
        labelFormat: 'MMM yy',
    };
    tooltip = { enable: true, format: '${point.x}: ${point.y}' };
    pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
    segments = [
        { code: 'm', field: 'micro', label: 'Micro', range: 'Under $20' },
        { code: 'es', field: 'extrasmall', label: 'Extra Small', range: '$21–$100' },
        { code: 's', field: 'small', label: 'Small', range: '$101–$250' },
        { code: 'ms', field: 'midsize', label: 'Mid Size', range: '$251–$500' },
        { code: 'l', field: 'large', label: 'Large', range: '$501–$1000' },
        { code: 'el', field: 'extralarge', label: 'Extra Large', range: 'Greater than $1000' },
    ];
    ngOnChanges() {
        this.request?.unsubscribe();
        this.results.set({});
        if (!this.criteria)
            return;
        const criteria = this.criteria;
        const sql = {};
        if (this.report === 'donoractivity') {
            sql['donors'] = queries.donorSummaryQuery(criteria);
            sql['donations'] = queries.donationSummaryQuery(criteria);
            sql['segmentRetention'] = queries.segmentRetentionQuery(criteria);
            const date = this.sampleData ? new Date() : criteria.endDate;
            sql['forecast'] = queries.donationForecastQuery({
                ...criteria,
                startDate: new Date(date.getFullYear(), date.getMonth(), 1),
                endDate: new Date(date.getFullYear(), date.getMonth() + 5, 1),
            });
        }
        else if (this.report === 'channelactivity') {
            sql['channels'] = queries.channelShareQuery(criteria);
        }
        else if (this.report === 'segmentation') {
            sql['segments'] = queries.revenueSegmentationQuery(criteria);
            sql['retention'] = queries.donorRetentionQuery(criteria);
        }
        else if (this.report === 'platformfees') {
            sql['donorFees'] = queries.donorFeesQuery(criteria);
            sql['organizationFees'] = queries.organizationFeesQuery(criteria);
            sql['participation'] = queries.feeParticipationQuery(criteria);
            sql['fees'] = queries.feeTrendQuery(criteria);
        }
        else {
            sql['promoSummary'] = queries.promoSummaryQuery(criteria);
            sql['promoRevenue'] = queries.promoRevenueQuery(criteria);
            sql['promoTrend'] = queries.promoTrendQuery(criteria);
        }
        const requests = {};
        for (const [name, query] of Object.entries(sql)) {
            requests[name] = this.service.runSql(query, this.sampleData).pipe(map((response) => ({ rows: response.data_set ?? [], failed: false })), catchError(() => of({ rows: [], failed: true })));
        }
        if (this.report === 'channelactivity') {
            requests['activity'] = this.service
                .getChannelActivities(criteria.organizationId, dateString(criteria.startDate), dateString(criteria.endDate), this.sampleData)
                .pipe(map((response) => ({ rows: [response], failed: false })), catchError(() => of({ rows: [], failed: true })));
        }
        this.loading.set(true);
        this.request = forkJoin(requests)
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe((results) => this.results.set(results));
    }
    ngOnDestroy() {
        this.request?.unsubscribe();
    }
    state(key) {
        return this.loading()
            ? 'Loading data...'
            : this.results()[key]?.failed
                ? 'Unable to load this report. Apply the filters to retry.'
                : 'No Data Found';
    }
    rows(key) {
        return this.results()[key]?.rows ?? [];
    }
    hasErrors() {
        return Object.values(this.results()).some((result) => result.failed);
    }
    seriesData(key, paymentType) {
        const allRows = this.chartData(key);
        if (!paymentType)
            return allRows;
        const selected = allRows.filter((row) => row['donationtype'] === paymentType);
        if (!selected.length)
            return [];
        const dates = new Map(allRows.map((row) => [row['date'].getTime(), row['date']]));
        for (const [timestamp, date] of dates) {
            if (!selected.some((row) => row['date'].getTime() === timestamp))
                selected.push({ date, totaldonation: 0 });
        }
        return selected.sort((left, right) => left['date'].getTime() - right['date'].getTime());
    }
    promoChannels() {
        return [...new Set(this.rows('promoTrend').map((row) => String(row['channel'] ?? '')))];
    }
    promoChannelTrend(channel) {
        return this.chartData('promoTrend').filter((row) => row['channel'] === channel);
    }
    chartSummary(key) {
        if (key === 'forecast') {
            const rows = this.chartData(key);
            if (!rows.length)
                return [];
            return [
                { label: 'Recurring', rows: rows.filter((row) => row['donationtype'] === 'recurring') },
                { label: 'Pledge', rows: rows.filter((row) => row['donationtype'] === 'pledge') },
                { label: 'Overall', rows },
            ].flatMap((group) => {
                const amount = group.rows.reduce((total, row) => total + numeric(row['totaldonation']), 0);
                const count = group.rows.filter((row) => numeric(row['totaldonation']) > 0).length;
                const money = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
                return [
                    { label: `${group.label} — Total Donations`, value: money(amount) },
                    { label: `${group.label} — Positive forecast periods`, value: String(count) },
                    { label: `${group.label} — Average`, value: money(count ? amount / count : 0) },
                ];
            });
        }
        if (key === 'donations')
            return ['onetime', 'recurring', 'pledge'].flatMap((type) => this.chartSummary(`donations-${type}`).map((item) => ({
                ...item,
                label: `${type === 'onetime' ? 'One Time' : type === 'recurring' ? 'Recurring' : 'Pledge'} — ${item.label}`,
            })));
        const rows = this.chartData(key);
        if (!rows.length)
            return [];
        const total = (field) => rows.reduce((sum, row) => sum + numeric(row[field]), 0);
        const money = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
        if (key === 'donors')
            return [
                { label: 'Total Donors', value: String(total('currentmonthdonors')) },
                { label: 'New Donors', value: String(total('newdonors')) },
            ];
        if (key.startsWith('donations-')) {
            const amount = total('totaldonation');
            const count = total('donationcount');
            return [
                { label: 'Total Donations', value: money(amount) },
                {
                    label: 'Donation Count',
                    value: String(count),
                },
                { label: 'Average', value: money(count ? amount / count : 0) },
            ];
        }
        if (key === 'retention') {
            const previous = total('prevmonthdonors');
            const rate = previous ? (total('retaineddonors') * 100) / previous : 0;
            return [
                { label: 'Donor Retention Rate', value: rate.toFixed(2) + '%' },
                {
                    label: 'Average Monthly Retention',
                    value: (total('pctretention') / rows.length).toFixed(2) + '%',
                },
                { label: 'Churn Rate', value: (rate ? 100 - rate : 0).toFixed(2) + '%' },
            ];
        }
        return [];
    }
    chartData(key) {
        if (key === 'segments') {
            if (!this.rows(key).length)
                return [];
            return this.segments.map((segment) => ({
                label: segment.label,
                value: numeric(this.rows(key)[0][segment.field]),
            }));
        }
        if (key === 'segmentRetention') {
            if (!this.rows(key).length)
                return [];
            return this.segments.map((segment) => {
                const row = this.rows(key).find((item) => item['donationcategory'] === segment.code);
                return {
                    label: segment.label,
                    range: segment.range,
                    current: numeric(row?.['currentpctretention']),
                    previous: numeric(row?.['midpctretention']),
                    change: numeric(row?.['change']),
                };
            });
        }
        if (key === 'channels')
            return this.rows(key).map((row) => ({
                label: String(row['modifiedcampaignlabeltype'] ?? ''),
                value: numeric(row['pctdonation']),
            }));
        if (key === 'promoRevenue')
            return this.rows(key)
                .map((row) => ({ label: row['promocode'], value: numeric(row['promoamount']) }))
                .sort((left, right) => left.value - right.value);
        if (key === 'monthlyActivity') {
            const data = this.rows('activity')[0]?.['monthly_activities'];
            return Array.isArray(data)
                ? data
                    .filter((row) => row && typeof row === 'object')
                    .map((row) => ({
                    // A monthly API bucket is a calendar month, not a UTC timestamp.
                    date: /^\d{4}-\d{2}-\d{2}$/.test(String(row.month))
                        ? new Date(Number(String(row.month).slice(0, 4)), Number(String(row.month).slice(5, 7)) - 1, Number(String(row.month).slice(8, 10)))
                        : new Date(row.month),
                    created: numeric(row.activity?.created_count),
                    running: numeric(row.activity?.running_count),
                    expired: numeric(row.activity?.expired_count),
                }))
                    .filter((row) => Number.isFinite(row.date.getTime()))
                : [];
        }
        const reportKey = key.startsWith('donations-') ? 'donations' : key;
        const paymentType = key.startsWith('donations-') ? key.slice('donations-'.length) : '';
        return this.rows(reportKey)
            .filter((row) => !paymentType || row['donationtype'] === paymentType)
            .filter((row) => {
            const year = numeric(row['transactionyear'] ?? row['currentyear'] ?? row['transyear'] ?? row['year']);
            const month = numeric(row['transactionmonth'] ?? row['currentmonth'] ?? row['transmonth'] ?? row['month']);
            return (Number.isInteger(year) &&
                year >= 1900 &&
                Number.isInteger(month) &&
                month >= 1 &&
                month <= 12);
        })
            .map((row) => {
            const converted = { ...row };
            for (const [field, value] of Object.entries(row)) {
                if (typeof value === 'number' ||
                    (typeof value === 'string' && value.trim() && Number.isFinite(Number(value))))
                    converted[field] = numeric(value);
            }
            const year = numeric(row['transactionyear'] ?? row['currentyear'] ?? row['transyear'] ?? row['year']);
            const month = numeric(row['transactionmonth'] ?? row['currentmonth'] ?? row['transmonth'] ?? row['month']);
            converted['date'] = new Date(year, month - 1, 1);
            converted['label'] = new Intl.DateTimeFormat('en-US', {
                month: 'short',
                year: '2-digit',
            }).format(converted['date']);
            return converted;
        })
            .sort((left, right) => left['date'].getTime() - right['date'].getTime());
    }
    channelSummary() {
        const summary = this.rows('activity')[0]?.['summary'];
        return typeof summary === 'object' && summary !== null ? Object.values(summary) : [];
    }
    charts() {
        if (this.report === 'donoractivity')
            return [
                {
                    key: 'donors',
                    title: 'Donor Summary',
                    kind: 'cartesian',
                    x: 'date',
                    date: true,
                    series: [
                        {
                            field: 'currentmonthdonors',
                            label: 'Total Donors',
                            type: 'StackingColumn',
                            color: '#01b0f1',
                        },
                        { field: 'newdonors', label: 'New Donors', type: 'StackingColumn', color: '#d31e1e' },
                    ],
                },
                {
                    key: 'donations',
                    title: 'Donations by Transaction Type',
                    kind: 'cartesian',
                    x: 'date',
                    date: true,
                    series: [
                        {
                            field: 'totaldonation',
                            label: 'One Time',
                            type: 'StackingColumn',
                            paymentType: 'onetime',
                            color: '#01b0f1',
                        },
                        {
                            field: 'totaldonation',
                            label: 'Recurring',
                            type: 'StackingColumn',
                            paymentType: 'recurring',
                            color: '#d31e1e',
                        },
                        {
                            field: 'totaldonation',
                            label: 'Pledge',
                            type: 'StackingColumn',
                            paymentType: 'pledge',
                            color: '#6f42c1',
                        },
                    ],
                },
                {
                    key: 'forecast',
                    title: 'Recurring And Pledge Forecast',
                    kind: 'cartesian',
                    x: 'date',
                    date: true,
                    series: [
                        {
                            field: 'totaldonation',
                            label: 'Recurring',
                            type: 'StackingColumn',
                            paymentType: 'recurring',
                            color: '#01b0f1',
                        },
                        {
                            field: 'totaldonation',
                            label: 'Pledge',
                            type: 'StackingColumn',
                            paymentType: 'pledge',
                            color: '#d31e1e',
                        },
                    ],
                },
                {
                    key: 'segmentRetention',
                    title: 'Donor Retention By Segmentation',
                    kind: 'cartesian',
                    x: 'label',
                    series: [{ field: 'change', label: 'Change (%)', type: 'Bar' }],
                },
            ];
        if (this.report === 'channelactivity')
            return [
                {
                    key: 'channels',
                    title: 'Donation Percentage By Channel',
                    kind: 'pie',
                    x: 'label',
                    series: [{ field: 'value', label: 'Donation (%)', type: 'Pie' }],
                },
                {
                    key: 'monthlyActivity',
                    title: 'Monthly Trend',
                    kind: 'cartesian',
                    x: 'date',
                    date: true,
                    series: [
                        { field: 'created', label: 'Created', type: 'StackingColumn', color: '#6f42c1' },
                        { field: 'running', label: 'Running', type: 'StackingColumn', color: '#ffc107' },
                        { field: 'expired', label: 'Expired', type: 'StackingColumn', color: '#01b0f1' },
                    ],
                },
            ];
        if (this.report === 'segmentation')
            return [
                {
                    key: 'segments',
                    title: 'Nonprofits Revenue $ Segmentation Breakdown',
                    kind: 'pie',
                    x: 'label',
                    series: [{ field: 'value', label: 'Donation (%)', type: 'Pie' }],
                },
                {
                    key: 'retention',
                    title: 'Donor Retention & Donors Compare',
                    kind: 'cartesian',
                    x: 'date',
                    date: true,
                    series: [
                        {
                            field: 'pctretention',
                            label: 'Retention (%)',
                            type: 'StackingColumn',
                            color: '#01b0f1',
                        },
                    ],
                },
            ];
        if (this.report === 'platformfees')
            return [
                {
                    key: 'fees',
                    title: 'Platform Fees Trend',
                    kind: 'cartesian',
                    x: 'date',
                    date: true,
                    series: [
                        {
                            field: 'feepaidbyorg',
                            label: 'Organization Paid',
                            type: 'StackingColumn',
                            color: '#01b0f1',
                        },
                        {
                            field: 'feepaidbydonor',
                            label: 'Donor Paid',
                            type: 'StackingColumn',
                            color: '#d31e1e',
                        },
                    ],
                },
            ];
        return [
            {
                key: 'promoRevenue',
                title: 'Top 10 Promo Codes By Revenue',
                kind: 'cartesian',
                x: 'label',
                series: [{ field: 'value', label: 'Revenue', type: 'Bar' }],
            },
        ];
    }
    cards() {
        const value = (key, field, currency = false) => {
            const result = this.results()[key];
            if (!result || result.failed || !result.rows.length)
                return '—';
            const amount = numeric(result.rows[0][field]);
            return currency
                ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
                : amount.toLocaleString('en-US', { maximumFractionDigits: 2 });
        };
        if (this.report === 'platformfees')
            return [
                { label: 'Total fees paid by donor', value: value('donorFees', 'feepaidbydonor', true) },
                {
                    label: 'Total fees paid by organization',
                    value: value('organizationFees', 'feepaidbyorg', true),
                },
                {
                    label: 'Organization Actual platform fee % after factoring donor cover fees',
                    value: value('participation', 'actualpctpaidbyorg'),
                },
                {
                    label: 'Percentage of Donors that cover fees',
                    value: value('participation', 'coveringdonorstranspct'),
                },
                {
                    label: 'Donor covered transactions',
                    value: value('participation', 'countdonorcovertrans'),
                },
                {
                    label: 'Organization covered transactions',
                    value: value('participation', 'countdonornotcovertrans'),
                },
                { label: 'Total transactions', value: value('participation', 'totaltransactions') },
            ];
        if (this.report === 'promocodes')
            return [
                { label: 'Promo Codes Used', value: value('promoSummary', 'promotransactions') },
                { label: 'Promo Codes Discounts', value: value('promoSummary', 'promodiscount', true) },
                { label: 'Revenue Promo Code %', value: value('promoSummary', 'pctpromorevenue') },
                { label: 'Redemption Rate %', value: value('promoSummary', 'promoredeempct') },
            ];
        return [];
    }
    static ɵfac = function OperationalReportsComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || OperationalReportsComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: OperationalReportsComponent, selectors: [["app-operational-reports"]], inputs: { report: "report", criteria: "criteria", sampleData: "sampleData" }, features: [i0.ɵɵProvidersFeature([
                AccumulationDataLabelService,
                AccumulationTooltipService,
                AccumulationLegendService,
                CategoryService,
                DateTimeService,
                LegendService,
                LineSeriesService,
                PieSeriesService,
                StackingColumnSeriesService,
                BarSeriesService,
                TooltipService,
                PageService,
                SortService,
            ]), i0.ɵɵNgOnChangesFeature], decls: 7, vars: 7, consts: [["emptyReport", ""], ["cartesianChart", ""], ["emptyPromoTrend", ""], ["platformDateGrid1", ""], ["role", "status", 4, "ngIf"], ["role", "alert", 4, "ngIf"], ["class", "row w-100 m-0", 4, "ngIf"], ["class", "section-tab-block reporting-chart", 4, "ngFor", "ngForOf"], ["class", "section-tab-block reporting-chart", 4, "ngIf"], ["role", "status"], ["role", "alert"], [1, "row", "w-100", "m-0"], ["class", "col-lg-6 col-12 mb-3", 4, "ngFor", "ngForOf"], [1, "col-lg-6", "col-12", "mb-3"], [1, "section-tab-block", "reporting-metric"], [1, "section-tab-block", "reporting-chart"], ["class", "reporting-totals", 4, "ngIf"], [4, "ngIf", "ngIfElse"], [1, "reporting-totals"], [4, "ngFor", "ngForOf"], [3, "tooltip", "legendSettings", 4, "ngIf", "ngIfElse"], [3, "tooltip", "legendSettings"], [3, "dataSource", "xName", "yName", "dataLabel"], [3, "primaryXAxis", "tooltip"], [3, "dataSource", "type", "xName", "yName", "name", "fill", 4, "ngFor", "ngForOf"], [3, "dataSource", "type", "xName", "yName", "name", "fill"], [3, "primaryXAxis", "tooltip", 4, "ngIf", "ngIfElse"], [1, "table-responsive", "table-shield-box"], [1, "table", "table-striped", "table-bordered", 3, "dataSource", "sortSettings", "allowSorting", "allowPaging", "pageSettings"], ["field", "date", "type", "date", "format", "MMM yyyy", "headerText", "Month", "width", "120", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "channel", "headerText", "Channel", "width", "140", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "promotransactions", "headerText", "Promo Used", "width", "140", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "promorevenue", "headerText", "Revenue $", "width", "140", "format", "C2", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "pctpromorevenue", "headerText", "Revenue %", "width", "140", "format", "N2", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "promoredeempct", "headerText", "Redemption Rate %", "width", "180", "format", "N2", "textAlign", "Right", "headerTextAlign", "Right"], ["type", "StackingColumn", "xName", "date", "yName", "promotransactions", 3, "dataSource", "name", 4, "ngFor", "ngForOf"], ["type", "StackingColumn", "xName", "date", "yName", "promotransactions", 3, "dataSource", "name"], [1, "table", "table-striped", "table-bordered", 3, "dataSource", "allowSorting"], ["field", "capability", "headerText", "Channel", "width", "160", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "created", "headerText", "Created", "width", "120", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "running", "headerText", "Open", "width", "120", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "expired", "headerText", "Closed", "width", "120", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "label", "headerText", "Segment", "width", "160", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "range", "headerText", "Donation Range", "width", "160", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "current", "headerText", "Current Retention (%)", "width", "180", "format", "N2", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "previous", "headerText", "Previous Retention (%)", "width", "180", "format", "N2", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "change", "headerText", "Change (%)", "width", "140", "format", "N2", "textAlign", "Right", "headerTextAlign", "Right"]], template: function OperationalReportsComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵtemplate(0, OperationalReportsComponent_p_0_Template, 2, 0, "p", 4)(1, OperationalReportsComponent_p_1_Template, 2, 0, "p", 5)(2, OperationalReportsComponent_div_2_Template, 2, 1, "div", 6)(3, OperationalReportsComponent_section_3_Template, 7, 4, "section", 7)(4, OperationalReportsComponent_section_4_Template, 16, 13, "section", 8)(5, OperationalReportsComponent_section_5_Template, 11, 3, "section", 8)(6, OperationalReportsComponent_section_6_Template, 11, 2, "section", 8);
        } if (rf & 2) {
            i0.ɵɵproperty("ngIf", ctx.loading());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.hasErrors());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.cards().length);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.charts());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.report === "promocodes");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.report === "channelactivity");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.report === "donoractivity");
        } }, dependencies: [CommonModule, i1.NgForOf, i1.NgIf, AccumulationChartModule, i2.AccumulationChartComponent, i2.AccumulationSeriesDirective, i2.AccumulationSeriesCollectionDirective, ChartModule, i2.ChartComponent, i2.SeriesDirective, i2.SeriesCollectionDirective, i2.ColumnDirective, i2.ColumnsDirective, GridModule, i3.GridComponent, i3.ColumnDirective, i3.ColumnsDirective, i3.AggregateColumnDirective, i3.AggregateColumnsDirective], styles: ["[_nghost-%COMP%] {\n  display: block;\n  min-width: 0;\n}\n.reporting-chart[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n  padding: 24px;\n  background: #fff;\n  border-radius: 8px;\n}\n.reporting-chart[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #502488;\n  font-size: 20px;\n  margin-bottom: 20px;\n}\n.reporting-metric[_ngcontent-%COMP%] {\n  padding: 24px;\n  height: 100%;\n  background: #fafafa;\n  border-radius: 8px;\n}\n.reporting-metric[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 28px;\n  color: #502488;\n}\n.reporting-metric[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  margin-top: 12px;\n}\nejs-chart[_ngcontent-%COMP%], \nejs-accumulationchart[_ngcontent-%COMP%] {\n  display: block;\n  max-width: 100%;\n  min-width: 0;\n}\n.table-responsive[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.reporting-totals[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 24px;\n}\n.reporting-totals[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 600;\n  color: #502488;\n}\n@media (max-width: 600px) {\n  .reporting-chart[_ngcontent-%COMP%], \n   .reporting-metric[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(OperationalReportsComponent, [{
        type: Component,
        args: [{ selector: 'app-operational-reports', imports: [CommonModule, AccumulationChartModule, ChartModule, GridModule], providers: [
                    AccumulationDataLabelService,
                    AccumulationTooltipService,
                    AccumulationLegendService,
                    CategoryService,
                    DateTimeService,
                    LegendService,
                    LineSeriesService,
                    PieSeriesService,
                    StackingColumnSeriesService,
                    BarSeriesService,
                    TooltipService,
                    PageService,
                    SortService,
                ], template: "<p *ngIf=\"loading()\" role=\"status\">Loading operational reports...</p>\n<p *ngIf=\"hasErrors()\" role=\"alert\">\n  Some operational reports could not be loaded. Apply the filters to retry.\n</p>\n<div *ngIf=\"cards().length\" class=\"row w-100 m-0\">\n  <article *ngFor=\"let card of cards()\" class=\"col-lg-6 col-12 mb-3\">\n    <div class=\"section-tab-block reporting-metric\">\n      <strong>{{ card.value }}</strong>\n      <h3>{{ card.label }}</h3>\n    </div>\n  </article>\n</div>\n<section\n  *ngFor=\"let chart of charts()\"\n  class=\"section-tab-block reporting-chart\"\n>\n  <h2>{{ chart.title }}</h2>\n  <dl *ngIf=\"chartSummary(chart.key).length\" class=\"reporting-totals\">\n    <div *ngFor=\"let item of chartSummary(chart.key)\">\n      <dt>{{ item.label }}</dt>\n      <dd>{{ item.value }}</dd>\n    </div>\n  </dl>\n  <ng-container *ngIf=\"chartData(chart.key).length; else emptyReport\">\n    <ejs-accumulationchart\n      *ngIf=\"chart.kind === 'pie'; else cartesianChart\"\n      [tooltip]=\"tooltip\"\n      [legendSettings]=\"{ visible: false }\"\n    >\n      <e-accumulation-series-collection\n        ><e-accumulation-series\n          [dataSource]=\"chartData(chart.key)\"\n          [xName]=\"chart.x\"\n          [yName]=\"chart.series[0].field\"\n          [dataLabel]=\"{ visible: true, position: 'Outside', name: chart.x }\"\n        ></e-accumulation-series\n      ></e-accumulation-series-collection>\n    </ejs-accumulationchart>\n    <ng-template #cartesianChart>\n      <ejs-chart\n        [primaryXAxis]=\"chart.date ? dateAxis : categoryAxis\"\n        [tooltip]=\"tooltip\"\n      >\n        <e-series-collection\n          ><e-series\n            *ngFor=\"let series of chart.series\"\n            [dataSource]=\"seriesData(chart.key, series.paymentType)\"\n            [type]=\"series.type\"\n            [xName]=\"chart.x\"\n            [yName]=\"series.field\"\n            [name]=\"series.label\"\n            [fill]=\"series.color\"\n          ></e-series\n        ></e-series-collection>\n      </ejs-chart>\n    </ng-template>\n  </ng-container>\n  <ng-template #emptyReport\n    ><p role=\"status\">\n      {{\n        state(\n          chart.key.startsWith(\"donations-\")\n            ? \"donations\"\n            : chart.key === \"monthlyActivity\"\n              ? \"activity\"\n              : chart.key\n        )\n      }}\n    </p></ng-template\n  >\n</section>\n<section\n  *ngIf=\"report === 'promocodes'\"\n  class=\"section-tab-block reporting-chart\"\n>\n  <h2>Promo Code Revenue Trend</h2>\n  <ejs-chart\n    *ngIf=\"chartData('promoTrend').length; else emptyPromoTrend\"\n    [primaryXAxis]=\"dateAxis\"\n    [tooltip]=\"tooltip\"\n  >\n    <e-series-collection\n      ><e-series\n        *ngFor=\"let channel of promoChannels()\"\n        [dataSource]=\"promoChannelTrend(channel)\"\n        type=\"StackingColumn\"\n        xName=\"date\"\n        yName=\"promotransactions\"\n        [name]=\"channel\"\n      ></e-series\n    ></e-series-collection>\n  </ejs-chart>\n  <ng-template #emptyPromoTrend\n    ><p role=\"status\">{{ state(\"promoTrend\") }}</p></ng-template\n  >\n  <div class=\"table-responsive table-shield-box\">\n    <ejs-grid #platformDateGrid1\n      [dataSource]=\"chartData('promoTrend')\"\n      [sortSettings]=\"{ columns: [{ field: 'date', direction: 'Descending' }] }\"\n      class=\"table table-striped table-bordered\"\n      [allowSorting]=\"true\"\n      [allowPaging]=\"true\"\n      [pageSettings]=\"pageSettings\"\n    >\n      <e-columns\n        ><e-column [sortComparer]=\"compareGridDates(platformDateGrid1, 'date')\"\n          field=\"date\"\n          type=\"date\"\n          format=\"MMM yyyy\"\n          headerText=\"Month\"\n          width=\"120\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        ></e-column\n        ><e-column\n          field=\"channel\"\n          headerText=\"Channel\"\n          width=\"140\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        ></e-column>\n        <e-column\n          field=\"promotransactions\"\n          headerText=\"Promo Used\"\n          width=\"140\"\n          textAlign=\"Right\"\n          headerTextAlign=\"Right\"\n        ></e-column\n        ><e-column\n          field=\"promorevenue\"\n          headerText=\"Revenue $\"\n          width=\"140\"\n          format=\"C2\"\n          textAlign=\"Right\"\n          headerTextAlign=\"Right\"\n        ></e-column>\n        <e-column\n          field=\"pctpromorevenue\"\n          headerText=\"Revenue %\"\n          width=\"140\"\n          format=\"N2\"\n          textAlign=\"Right\"\n          headerTextAlign=\"Right\"\n        ></e-column\n        ><e-column\n          field=\"promoredeempct\"\n          headerText=\"Redemption Rate %\"\n          width=\"180\"\n          format=\"N2\"\n          textAlign=\"Right\"\n          headerTextAlign=\"Right\"\n        ></e-column\n      ></e-columns>\n    </ejs-grid>\n  </div>\n</section>\n<section\n  *ngIf=\"report === 'channelactivity'\"\n  class=\"section-tab-block reporting-chart\"\n>\n  <h2>Summary</h2>\n  <p *ngIf=\"results()['activity']?.failed\" role=\"alert\">\n    {{ state(\"activity\") }}\n  </p>\n  <div class=\"table-responsive table-shield-box\">\n    <ejs-grid\n      [dataSource]=\"channelSummary()\"\n      class=\"table table-striped table-bordered\"\n      [allowSorting]=\"true\"\n    >\n      <e-columns\n        ><e-column\n          field=\"capability\"\n          headerText=\"Channel\"\n          width=\"160\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        ></e-column\n        ><e-column\n          field=\"created\"\n          headerText=\"Created\"\n          width=\"120\"\n          textAlign=\"Right\"\n          headerTextAlign=\"Right\"\n        ></e-column>\n        <e-column\n          field=\"running\"\n          headerText=\"Open\"\n          width=\"120\"\n          textAlign=\"Right\"\n          headerTextAlign=\"Right\"\n        ></e-column\n        ><e-column\n          field=\"expired\"\n          headerText=\"Closed\"\n          width=\"120\"\n          textAlign=\"Right\"\n          headerTextAlign=\"Right\"\n        ></e-column\n      ></e-columns>\n    </ejs-grid>\n  </div>\n</section>\n<section\n  *ngIf=\"report === 'donoractivity'\"\n  class=\"section-tab-block reporting-chart\"\n>\n  <h2>Donor Retention By Segmentation</h2>\n  <div class=\"table-responsive table-shield-box\">\n    <ejs-grid\n      [dataSource]=\"chartData('segmentRetention')\"\n      class=\"table table-striped table-bordered\"\n      [allowSorting]=\"true\"\n    >\n      <e-columns\n        ><e-column\n          field=\"label\"\n          headerText=\"Segment\"\n          width=\"160\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        ></e-column\n        ><e-column\n          field=\"range\"\n          headerText=\"Donation Range\"\n          width=\"160\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        ></e-column>\n        <e-column\n          field=\"current\"\n          headerText=\"Current Retention (%)\"\n          width=\"180\"\n          format=\"N2\"\n          textAlign=\"Right\"\n          headerTextAlign=\"Right\"\n        ></e-column\n        ><e-column\n          field=\"previous\"\n          headerText=\"Previous Retention (%)\"\n          width=\"180\"\n          format=\"N2\"\n          textAlign=\"Right\"\n          headerTextAlign=\"Right\"\n        ></e-column>\n        <e-column\n          field=\"change\"\n          headerText=\"Change (%)\"\n          width=\"140\"\n          format=\"N2\"\n          textAlign=\"Right\"\n          headerTextAlign=\"Right\"\n        ></e-column\n      ></e-columns>\n    </ejs-grid>\n  </div>\n</section>\n", styles: [":host {\n  display: block;\n  min-width: 0;\n}\n.reporting-chart {\n  margin-bottom: 24px;\n  padding: 24px;\n  background: #fff;\n  border-radius: 8px;\n}\n.reporting-chart h2 {\n  color: #502488;\n  font-size: 20px;\n  margin-bottom: 20px;\n}\n.reporting-metric {\n  padding: 24px;\n  height: 100%;\n  background: #fafafa;\n  border-radius: 8px;\n}\n.reporting-metric strong {\n  font-size: 28px;\n  color: #502488;\n}\n.reporting-metric h3 {\n  font-size: 16px;\n  margin-top: 12px;\n}\nejs-chart,\nejs-accumulationchart {\n  display: block;\n  max-width: 100%;\n  min-width: 0;\n}\n.table-responsive {\n  overflow-x: auto;\n}\n.reporting-totals {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 24px;\n}\n.reporting-totals dd {\n  font-size: 22px;\n  font-weight: 600;\n  color: #502488;\n}\n@media (max-width: 600px) {\n  .reporting-chart,\n  .reporting-metric {\n    padding: 16px;\n  }\n}\n"] }]
    }], null, { report: [{
            type: Input
        }], criteria: [{
            type: Input
        }], sampleData: [{
            type: Input
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(OperationalReportsComponent, { className: "OperationalReportsComponent", filePath: "src/app/features/reporting/operational-reports.component.ts", lineNumber: 67 }); })();
function numeric(value) {
    const result = Number(value);
    return Number.isFinite(result) ? result : 0;
}
function dateString(date) {
    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0'),
    ].join('-');
}
