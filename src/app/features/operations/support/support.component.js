import { Router, ActivatedRoute } from '@angular/router';
import { KeyValuePipe } from '@angular/common';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { appEnvironment } from '../../../core/config/app-environment';
import { DatePipe } from '@angular/common';
import { Component, Input, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DateRangePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, SortService } from '@syncfusion/ej2-angular-grids';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { IncidentDetailComponent } from './incident-detail.component';
import { SupportService } from './support.service';
import { SUPPORT_STATUSES, supportError } from './support.models';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-popups";
import * as i2 from "@angular/forms";
import * as i3 from "@syncfusion/ej2-angular-buttons";
import * as i4 from "@syncfusion/ej2-angular-calendars";
import * as i5 from "@syncfusion/ej2-angular-dropdowns";
import * as i6 from "@syncfusion/ej2-angular-grids";
import * as i7 from "@syncfusion/ej2-angular-inputs";
const _c0 = () => ["Open Cases", "Critical", "Investigating", "Resolved Cases"];
const _forTrack0 = ($index, $item) => $item.value;
const _forTrack1 = ($index, $item) => $item.key;
function SupportComponent_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-incident-detail", 4);
    i0.ɵɵlistener("closed", function SupportComponent_Conditional_1_Template_app_incident_detail_closed_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.closeDetail()); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("incident", ctx);
} }
function SupportComponent_Conditional_2_Conditional_4_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 9)(1, "button", 10);
    i0.ɵɵlistener("click", function SupportComponent_Conditional_2_Conditional_4_Conditional_0_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.card("open")); });
    i0.ɵɵelement(2, "i", 11);
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "span");
    i0.ɵɵtext(6, "Open Cases");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "button", 10);
    i0.ɵɵlistener("click", function SupportComponent_Conditional_2_Conditional_4_Conditional_0_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.card("critical")); });
    i0.ɵɵelement(8, "i", 12);
    i0.ɵɵelementStart(9, "strong");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "span");
    i0.ɵɵtext(12, "Critical");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "button", 10);
    i0.ɵɵlistener("click", function SupportComponent_Conditional_2_Conditional_4_Conditional_0_Template_button_click_13_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.card("investigating")); });
    i0.ɵɵelement(14, "i", 13);
    i0.ɵɵelementStart(15, "strong");
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "span");
    i0.ɵɵtext(18, "Investigating");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "button", 10);
    i0.ɵɵlistener("click", function SupportComponent_Conditional_2_Conditional_4_Conditional_0_Template_button_click_19_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.card("resolved")); });
    i0.ɵɵelement(20, "i", 14);
    i0.ɵɵelementStart(21, "strong");
    i0.ɵɵtext(22);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "span");
    i0.ɵɵtext(24, "Resolved Cases");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const counts_r4 = ctx;
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(counts_r4.open);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(counts_r4.critical);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(counts_r4.investigating);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(counts_r4.statuses ? counts_r4.statuses["Resolved"] ?? 0 : "\u2014");
} }
function SupportComponent_Conditional_2_Conditional_4_Conditional_1_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "button", 15)(1, "strong");
    i0.ɵɵtext(2, "\u2014");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const label_r5 = ctx.$implicit;
    i0.ɵɵproperty("disabled", true);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(label_r5);
} }
function SupportComponent_Conditional_2_Conditional_4_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 9);
    i0.ɵɵrepeaterCreate(1, SupportComponent_Conditional_2_Conditional_4_Conditional_1_For_2_Template, 5, 2, "button", 15, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵrepeater(i0.ɵɵpureFunction0(0, _c0));
} }
function SupportComponent_Conditional_2_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, SupportComponent_Conditional_2_Conditional_4_Conditional_0_Template, 25, 4, "div", 9)(1, SupportComponent_Conditional_2_Conditional_4_Conditional_1_Template, 3, 1, "div", 9);
} if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵconditional((tmp_2_0 = ctx_r1.summary()) ? 0 : 1, tmp_2_0);
} }
function SupportComponent_Conditional_2_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 6);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("The summary could not be loaded. ", ctx_r1.summaryError(), " Reload the page to retry.");
} }
function SupportComponent_Conditional_2_Conditional_6_For_5_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 10);
    i0.ɵɵlistener("click", function SupportComponent_Conditional_2_Conditional_6_For_5_Template_button_click_0_listener() { const item_r7 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.channel(item_r7.value)); });
    i0.ɵɵelement(1, "i", 19);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "span");
    i0.ɵɵtext(7, "Open cases");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r7 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵclassMap("bi support-channel-icon " + ctx_r1.channelIcons[item_r7.value]);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r7.label);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.summary()?.channels?.[item_r7.value] ?? "\u2014");
} }
function SupportComponent_Conditional_2_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 7)(1, "h2", 16);
    i0.ɵɵtext(2, "Channel Support");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 17);
    i0.ɵɵrepeaterCreate(4, SupportComponent_Conditional_2_Conditional_6_For_5_Template, 8, 4, "button", 18, _forTrack0);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵrepeater(ctx_r1.channelOptions.slice(1));
} }
function SupportComponent_Conditional_2_Conditional_7_Conditional_6_For_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r8 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", item_r8.key, ": ", item_r8.value);
} }
function SupportComponent_Conditional_2_Conditional_7_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h3");
    i0.ɵɵtext(1, "Cases by status");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(2, SupportComponent_Conditional_2_Conditional_7_Conditional_6_For_3_Template, 2, 2, "p", null, _forTrack1);
    i0.ɵɵpipe(4, "keyvalue");
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(i0.ɵɵpipeBind1(4, 0, ctx));
} }
function SupportComponent_Conditional_2_Conditional_7_Conditional_7_For_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r9 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", item_r9.key, ": ", item_r9.value);
} }
function SupportComponent_Conditional_2_Conditional_7_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h3");
    i0.ɵɵtext(1, "Cases by severity");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(2, SupportComponent_Conditional_2_Conditional_7_Conditional_7_For_3_Template, 2, 2, "p", null, _forTrack1);
    i0.ɵɵpipe(4, "keyvalue");
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(i0.ɵɵpipeBind1(4, 0, ctx));
} }
function SupportComponent_Conditional_2_Conditional_7_Conditional_8_For_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r10 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", item_r10.key, ": ", item_r10.value);
} }
function SupportComponent_Conditional_2_Conditional_7_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h3");
    i0.ɵɵtext(1, "Assignee workload");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(2, SupportComponent_Conditional_2_Conditional_7_Conditional_8_For_3_Template, 2, 2, "p", null, _forTrack1);
    i0.ɵɵpipe(4, "keyvalue");
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(i0.ɵɵpipeBind1(4, 0, ctx));
} }
function SupportComponent_Conditional_2_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 7)(1, "h2", 16);
    i0.ɵɵtext(2, "Support Reports");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 20)(4, "p");
    i0.ɵɵtext(5, "Current cases in this environment, excluding historical incident generations. Resolved Today uses UTC.");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(6, SupportComponent_Conditional_2_Conditional_7_Conditional_6_Template, 5, 2);
    i0.ɵɵconditionalCreate(7, SupportComponent_Conditional_2_Conditional_7_Conditional_7_Template, 5, 2);
    i0.ɵɵconditionalCreate(8, SupportComponent_Conditional_2_Conditional_7_Conditional_8_Template, 5, 2);
    i0.ɵɵelementStart(9, "p");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "p");
    i0.ɵɵtext(12, "Historical trend snapshots are not recorded. Current counts are not a historical workload series.");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    let tmp_2_0;
    let tmp_3_0;
    let tmp_4_0;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(6);
    i0.ɵɵconditional((tmp_2_0 = ctx_r1.summary()?.statuses) ? 6 : -1, tmp_2_0);
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_3_0 = ctx_r1.summary()?.severities) ? 7 : -1, tmp_3_0);
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_4_0 = ctx_r1.summary()?.assignees) ? 8 : -1, tmp_4_0);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("Resolved cases with valid duration: ", ctx_r1.summary()?.resolved_count ?? "Unavailable", ". Average resolution: ", ctx_r1.summary()?.average_resolution_ms == null ? "Unavailable" : ctx_r1.durationMilliseconds(ctx_r1.summary().average_resolution_ms), ".");
} }
function SupportComponent_Conditional_2_Conditional_8_Conditional_52_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Showing cases resolved today (UTC). Reset to clear.");
    i0.ɵɵelementEnd();
} }
function SupportComponent_Conditional_2_Conditional_8_Conditional_53_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 40);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.error());
} }
function SupportComponent_Conditional_2_Conditional_8_Conditional_54_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 41);
    i0.ɵɵtext(1, "Loading support cases\u2026");
    i0.ɵɵelementEnd();
} }
function SupportComponent_Conditional_2_Conditional_8_Conditional_55_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 41);
    i0.ɵɵtext(1, "Opening incident\u2026");
    i0.ɵɵelementEnd();
} }
function SupportComponent_Conditional_2_Conditional_8_Conditional_56_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 42)(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 43);
    i0.ɵɵlistener("click", function SupportComponent_Conditional_2_Conditional_8_Conditional_56_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r12); const ctx_r1 = i0.ɵɵnextContext(3); ctx_r1.filters.status = "Resolved"; ctx_r1.filters.resolved_today = ""; return i0.ɵɵresetView(ctx_r1.applyFilters()); });
    i0.ɵɵtext(6, "View resolved cases");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.summary()?.open === 0 && ctx_r1.filters.status === "active" ? "No active cases" : "No matching cases on this page");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.nextCursor() ? "Continue to the next page to search older incidents." : "No cases match the selected filters.");
} }
function SupportComponent_Conditional_2_Conditional_8_Conditional_57_ng_template_4_Template(rf, ctx) { if (rf & 1) {
    const _r14 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 62);
    i0.ɵɵlistener("click", function SupportComponent_Conditional_2_Conditional_8_Conditional_57_ng_template_4_Template_button_click_0_listener($event) { const data_r15 = i0.ɵɵrestoreView(_r14).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r1.open(data_r15)); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "small");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r15 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(data_r15.title || data_r15.incident_number);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(data_r15.incident_number);
} }
function SupportComponent_Conditional_2_Conditional_8_Conditional_57_ng_template_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 63);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r16 = ctx.$implicit;
    i0.ɵɵattribute("data-severity", data_r16.severity);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(data_r16.severity);
} }
function SupportComponent_Conditional_2_Conditional_8_Conditional_57_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "e-column", 51);
} if (rf & 2) {
    i0.ɵɵproperty("allowSorting", false);
} }
function SupportComponent_Conditional_2_Conditional_8_Conditional_57_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "e-column", 52);
} if (rf & 2) {
    i0.ɵɵproperty("allowSorting", false);
} }
function SupportComponent_Conditional_2_Conditional_8_Conditional_57_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "e-column", 53);
} if (rf & 2) {
    i0.ɵɵproperty("allowSorting", false);
} }
function SupportComponent_Conditional_2_Conditional_8_Conditional_57_ng_template_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
    i0.ɵɵpipe(1, "date");
} if (rf & 2) {
    const data_r17 = ctx.$implicit;
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind3(1, 1, data_r17.created_at, "MMM d, y HH:mm", "UTC"));
} }
function SupportComponent_Conditional_2_Conditional_8_Conditional_57_Conditional_19_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
    i0.ɵɵpipe(1, "date");
} if (rf & 2) {
    const data_r18 = ctx.$implicit;
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind3(1, 1, data_r18.updated_at, "MMM d, y HH:mm", "UTC"));
} }
function SupportComponent_Conditional_2_Conditional_8_Conditional_57_Conditional_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "e-column", 56);
    i0.ɵɵtemplate(1, SupportComponent_Conditional_2_Conditional_8_Conditional_57_Conditional_19_ng_template_1_Template, 2, 5, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("allowSorting", false);
} }
function SupportComponent_Conditional_2_Conditional_8_Conditional_57_Conditional_20_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const data_r19 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(5);
    i0.ɵɵtextInterpolate(ctx_r1.duration(data_r19));
} }
function SupportComponent_Conditional_2_Conditional_8_Conditional_57_Conditional_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "e-column", 57);
    i0.ɵɵtemplate(1, SupportComponent_Conditional_2_Conditional_8_Conditional_57_Conditional_20_ng_template_1_Template, 1, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("allowSorting", false);
} }
function SupportComponent_Conditional_2_Conditional_8_Conditional_57_ng_template_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const data_r20 = ctx.$implicit;
    i0.ɵɵtextInterpolate(data_r20.assigned_to || "Unassigned");
} }
function SupportComponent_Conditional_2_Conditional_8_Conditional_57_Conditional_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "e-column", 59);
} if (rf & 2) {
    i0.ɵɵproperty("allowSorting", false);
} }
function SupportComponent_Conditional_2_Conditional_8_Conditional_57_ng_template_26_Template(rf, ctx) { if (rf & 1) {
    const _r21 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 64);
    i0.ɵɵlistener("click", function SupportComponent_Conditional_2_Conditional_8_Conditional_57_ng_template_26_Template_button_click_0_listener($event) { const data_r22 = i0.ɵɵrestoreView(_r21).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r1.open(data_r22)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r22 = ctx.$implicit;
    i0.ɵɵattribute("aria-label", "View case " + data_r22.incident_number);
} }
function SupportComponent_Conditional_2_Conditional_8_Conditional_57_Template(rf, ctx) { if (rf & 1) {
    const _r13 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 44)(1, "ejs-grid", 45);
    i0.ɵɵlistener("actionBegin", function SupportComponent_Conditional_2_Conditional_8_Conditional_57_Template_ejs_grid_actionBegin_1_listener($event) { i0.ɵɵrestoreView(_r13); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.onSort($event)); })("rowSelected", function SupportComponent_Conditional_2_Conditional_8_Conditional_57_Template_ejs_grid_rowSelected_1_listener($event) { i0.ɵɵrestoreView(_r13); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.rowSelected($event)); });
    i0.ɵɵelementStart(2, "e-columns")(3, "e-column", 46);
    i0.ɵɵtemplate(4, SupportComponent_Conditional_2_Conditional_8_Conditional_57_ng_template_4_Template, 4, 2, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(6, "e-column", 47)(7, "e-column", 48)(8, "e-column", 49);
    i0.ɵɵelementStart(9, "e-column", 50);
    i0.ɵɵtemplate(10, SupportComponent_Conditional_2_Conditional_8_Conditional_57_ng_template_10_Template, 2, 2, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(12, SupportComponent_Conditional_2_Conditional_8_Conditional_57_Conditional_12_Template, 1, 1, "e-column", 51);
    i0.ɵɵconditionalCreate(13, SupportComponent_Conditional_2_Conditional_8_Conditional_57_Conditional_13_Template, 1, 1, "e-column", 52);
    i0.ɵɵconditionalCreate(14, SupportComponent_Conditional_2_Conditional_8_Conditional_57_Conditional_14_Template, 1, 1, "e-column", 53);
    i0.ɵɵelement(15, "e-column", 54);
    i0.ɵɵelementStart(16, "e-column", 55);
    i0.ɵɵtemplate(17, SupportComponent_Conditional_2_Conditional_8_Conditional_57_ng_template_17_Template, 2, 5, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(19, SupportComponent_Conditional_2_Conditional_8_Conditional_57_Conditional_19_Template, 3, 1, "e-column", 56);
    i0.ɵɵconditionalCreate(20, SupportComponent_Conditional_2_Conditional_8_Conditional_57_Conditional_20_Template, 3, 1, "e-column", 57);
    i0.ɵɵelementStart(21, "e-column", 58);
    i0.ɵɵtemplate(22, SupportComponent_Conditional_2_Conditional_8_Conditional_57_ng_template_22_Template, 1, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(24, SupportComponent_Conditional_2_Conditional_8_Conditional_57_Conditional_24_Template, 1, 1, "e-column", 59);
    i0.ɵɵelementStart(25, "e-column", 60);
    i0.ɵɵtemplate(26, SupportComponent_Conditional_2_Conditional_8_Conditional_57_ng_template_26_Template, 1, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(28, "div", 61)(29, "button", 39);
    i0.ɵɵlistener("click", function SupportComponent_Conditional_2_Conditional_8_Conditional_57_Template_button_click_29_listener() { i0.ɵɵrestoreView(_r13); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.previous()); });
    i0.ɵɵtext(30, "Previous");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(31, "span");
    i0.ɵɵtext(32);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(33, "button", 39);
    i0.ɵɵlistener("click", function SupportComponent_Conditional_2_Conditional_8_Conditional_57_Template_button_click_33_listener() { i0.ɵɵrestoreView(_r13); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.next()); });
    i0.ɵɵtext(34, "Next");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r1.items())("allowPaging", false)("allowSorting", true)("sortSettings", ctx_r1.sortSettings)("allowMultiSorting", false)("allowSelection", true);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("allowSorting", false);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("allowSorting", false);
    i0.ɵɵadvance();
    i0.ɵɵproperty("allowSorting", false);
    i0.ɵɵadvance();
    i0.ɵɵproperty("allowSorting", false);
    i0.ɵɵadvance();
    i0.ɵɵproperty("allowSorting", false);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.mode === "platform" ? 12 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.mode === "platform" ? 13 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.mode === "platform" ? 14 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("allowSorting", false);
    i0.ɵɵadvance(4);
    i0.ɵɵconditional(ctx_r1.mode === "platform" ? 19 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.mode === "platform" ? 20 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("allowSorting", false);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.mode === "platform" ? 24 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("allowSorting", false);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("disabled", ctx_r1.loading() || !ctx_r1.cursorHistory().length);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("Page ", ctx_r1.cursorHistory().length + 1, " \u00B7 ", ctx_r1.items().length, " matching cases");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.loading() || !ctx_r1.nextCursor());
} }
function SupportComponent_Conditional_2_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "h2", 16);
    i0.ɵɵtext(1, "Support Cases");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "div", 21)(3, "button", 22);
    i0.ɵɵlistener("click", function SupportComponent_Conditional_2_Conditional_8_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.startCase()); });
    i0.ɵɵelement(4, "i", 23);
    i0.ɵɵtext(5, " Create Support Case");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 24);
    i0.ɵɵlistener("click", function SupportComponent_Conditional_2_Conditional_8_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.exportPage()); });
    i0.ɵɵtext(7, "Export Current Page");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "form", 25);
    i0.ɵɵlistener("ngSubmit", function SupportComponent_Conditional_2_Conditional_8_Template_form_ngSubmit_8_listener() { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.applyFilters()); });
    i0.ɵɵelementStart(9, "label");
    i0.ɵɵtext(10, "Search cases");
    i0.ɵɵelementStart(11, "ejs-textbox", 26);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_8_Template_ejs_textbox_ngModelChange_11_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filters.q, $event) || (ctx_r1.filters.q = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "label");
    i0.ɵɵtext(13, "Case type");
    i0.ɵɵelementStart(14, "ejs-dropdownlist", 27);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_8_Template_ejs_dropdownlist_ngModelChange_14_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filters.case_type, $event) || (ctx_r1.filters.case_type = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "label");
    i0.ɵɵtext(16, "Channel");
    i0.ɵɵelementStart(17, "ejs-dropdownlist", 28);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_8_Template_ejs_dropdownlist_ngModelChange_17_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filters.channel, $event) || (ctx_r1.filters.channel = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "label");
    i0.ɵɵtext(19, "Organization ID");
    i0.ɵɵelementStart(20, "ejs-textbox", 29);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_8_Template_ejs_textbox_ngModelChange_20_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filters.organization, $event) || (ctx_r1.filters.organization = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "label");
    i0.ɵɵtext(22, "Related record ID");
    i0.ɵɵelementStart(23, "ejs-textbox", 30);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_8_Template_ejs_textbox_ngModelChange_23_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filters.record, $event) || (ctx_r1.filters.record = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "label");
    i0.ɵɵtext(25, "Runway");
    i0.ɵɵelementStart(26, "ejs-dropdownlist", 31);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_8_Template_ejs_dropdownlist_ngModelChange_26_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filters.runway, $event) || (ctx_r1.filters.runway = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "label");
    i0.ɵɵtext(28, "Status");
    i0.ɵɵelementStart(29, "ejs-dropdownlist", 32);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_8_Template_ejs_dropdownlist_ngModelChange_29_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filters.status, $event) || (ctx_r1.filters.status = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "label");
    i0.ɵɵtext(31, "Severity");
    i0.ɵɵelementStart(32, "ejs-dropdownlist", 33);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_8_Template_ejs_dropdownlist_ngModelChange_32_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filters.severity, $event) || (ctx_r1.filters.severity = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(33, "label");
    i0.ɵɵtext(34, "Service");
    i0.ɵɵelementStart(35, "ejs-textbox", 34);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_8_Template_ejs_textbox_ngModelChange_35_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filters.service, $event) || (ctx_r1.filters.service = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(36, "label");
    i0.ɵɵtext(37, "Assignee");
    i0.ɵɵelementStart(38, "ejs-textbox", 35);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_8_Template_ejs_textbox_ngModelChange_38_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filters.assignee, $event) || (ctx_r1.filters.assignee = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(39, "label");
    i0.ɵɵtext(40, "Created dates (UTC)");
    i0.ɵɵelementStart(41, "ejs-daterangepicker", 36);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_8_Template_ejs_daterangepicker_ngModelChange_41_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.dateRange, $event) || (ctx_r1.dateRange = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(42, "label");
    i0.ɵɵtext(43, "Created order");
    i0.ɵɵelementStart(44, "ejs-dropdownlist", 37);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_8_Template_ejs_dropdownlist_ngModelChange_44_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filters.sort, $event) || (ctx_r1.filters.sort = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(45, "div", 21)(46, "button", 38);
    i0.ɵɵtext(47, "Apply filters");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(48, "button", 39);
    i0.ɵɵlistener("click", function SupportComponent_Conditional_2_Conditional_8_Template_button_click_48_listener() { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.clear()); });
    i0.ɵɵtext(49, "Reset");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(50, "button", 39);
    i0.ɵɵlistener("click", function SupportComponent_Conditional_2_Conditional_8_Template_button_click_50_listener() { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.refresh()); });
    i0.ɵɵtext(51, "Refresh");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(52, SupportComponent_Conditional_2_Conditional_8_Conditional_52_Template, 2, 0, "p");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(53, SupportComponent_Conditional_2_Conditional_8_Conditional_53_Template, 2, 1, "p", 40);
    i0.ɵɵconditionalCreate(54, SupportComponent_Conditional_2_Conditional_8_Conditional_54_Template, 2, 0, "p", 41);
    i0.ɵɵconditionalCreate(55, SupportComponent_Conditional_2_Conditional_8_Conditional_55_Template, 2, 0, "p", 41);
    i0.ɵɵconditionalCreate(56, SupportComponent_Conditional_2_Conditional_8_Conditional_56_Template, 7, 2, "div", 42);
    i0.ɵɵconditionalCreate(57, SupportComponent_Conditional_2_Conditional_8_Conditional_57_Template, 35, 24);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("disabled", ctx_r1.loading() || !ctx_r1.items().length);
    i0.ɵɵadvance(5);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filters.q);
    i0.ɵɵproperty("showClearButton", true)("placeholder", ctx_r1.mode === "platform" ? "Incident, service, error, correlation ID" : "Case ID, title, organization, or keyword");
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filters.case_type);
    i0.ɵɵproperty("dataSource", ctx_r1.filterTypes)("fields", ctx_r1.optionFields)("enabled", ctx_r1.mode !== "platform" && ctx_r1.mode !== "channel");
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filters.channel);
    i0.ɵɵproperty("dataSource", ctx_r1.channelOptions)("fields", ctx_r1.optionFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filters.organization);
    i0.ɵɵproperty("showClearButton", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filters.record);
    i0.ɵɵproperty("showClearButton", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filters.runway);
    i0.ɵɵproperty("dataSource", ctx_r1.runwayOptions)("fields", ctx_r1.optionFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filters.status);
    i0.ɵɵproperty("dataSource", ctx_r1.statusOptions);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filters.severity);
    i0.ɵɵproperty("dataSource", ctx_r1.severityOptions)("fields", ctx_r1.optionFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filters.service);
    i0.ɵɵproperty("showClearButton", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filters.assignee);
    i0.ɵɵproperty("showClearButton", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.dateRange);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filters.sort);
    i0.ɵɵproperty("dataSource", ctx_r1.sortOptions)("fields", ctx_r1.optionFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.loading());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.loading());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.loading());
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.filters.resolved_today === "true" ? 52 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.error() ? 53 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.loading() ? 54 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.opening() ? 55 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(!ctx_r1.error() && !ctx_r1.loading() && !ctx_r1.items().length ? 56 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(!ctx_r1.error() ? 57 : -1);
} }
function SupportComponent_Conditional_2_Conditional_9_ng_template_1_Conditional_16_Template(rf, ctx) { if (rf & 1) {
    const _r25 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label", 82);
    i0.ɵɵtext(1, "Channel");
    i0.ɵɵelementStart(2, "ejs-dropdownlist", 83);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_9_ng_template_1_Conditional_16_Template_ejs_dropdownlist_ngModelChange_2_listener($event) { i0.ɵɵrestoreView(_r25); const ctx_r1 = i0.ɵɵnextContext(4); i0.ɵɵtwoWayBindingSet(ctx_r1.draft["channel"], $event) || (ctx_r1.draft["channel"] = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "label", 84);
    i0.ɵɵtext(4, "Related record ID");
    i0.ɵɵelementStart(5, "ejs-textbox", 85);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_9_ng_template_1_Conditional_16_Template_ejs_textbox_ngModelChange_5_listener($event) { i0.ɵɵrestoreView(_r25); const ctx_r1 = i0.ɵɵnextContext(4); i0.ɵɵtwoWayBindingSet(ctx_r1.draft["record_id"], $event) || (ctx_r1.draft["record_id"] = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p");
    i0.ɵɵtext(7, "The server verifies the record belongs to this organization, channel, and environment.");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(2);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.draft["channel"]);
    i0.ɵɵproperty("dataSource", ctx_r1.channelOptions.slice(1))("fields", ctx_r1.optionFields)("enabled", !ctx_r1.saving());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.draft["record_id"]);
    i0.ɵɵproperty("enabled", !ctx_r1.saving());
    i0.ɵɵcontrol();
} }
function SupportComponent_Conditional_2_Conditional_9_ng_template_1_Conditional_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 81);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.createError());
} }
function SupportComponent_Conditional_2_Conditional_9_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    const _r24 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 66);
    i0.ɵɵlistener("ngSubmit", function SupportComponent_Conditional_2_Conditional_9_ng_template_1_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r24); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.createCase()); });
    i0.ɵɵelementStart(1, "label", 67);
    i0.ɵɵtext(2, "Title");
    i0.ɵɵelementStart(3, "ejs-textbox", 68);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_9_ng_template_1_Template_ejs_textbox_ngModelChange_3_listener($event) { i0.ɵɵrestoreView(_r24); const ctx_r1 = i0.ɵɵnextContext(3); i0.ɵɵtwoWayBindingSet(ctx_r1.draft["title"], $event) || (ctx_r1.draft["title"] = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "label", 69);
    i0.ɵɵtext(5, "Case type");
    i0.ɵɵelementStart(6, "ejs-dropdownlist", 70);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_9_ng_template_1_Template_ejs_dropdownlist_ngModelChange_6_listener($event) { i0.ɵɵrestoreView(_r24); const ctx_r1 = i0.ɵɵnextContext(3); i0.ɵɵtwoWayBindingSet(ctx_r1.draft["case_type"], $event) || (ctx_r1.draft["case_type"] = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "label", 71);
    i0.ɵɵtext(8, "Description");
    i0.ɵɵelementStart(9, "ejs-textbox", 72);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_9_ng_template_1_Template_ejs_textbox_ngModelChange_9_listener($event) { i0.ɵɵrestoreView(_r24); const ctx_r1 = i0.ɵɵnextContext(3); i0.ɵɵtwoWayBindingSet(ctx_r1.draft["description"], $event) || (ctx_r1.draft["description"] = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "label", 73);
    i0.ɵɵtext(11, "Severity");
    i0.ɵɵelementStart(12, "ejs-dropdownlist", 74);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_9_ng_template_1_Template_ejs_dropdownlist_ngModelChange_12_listener($event) { i0.ɵɵrestoreView(_r24); const ctx_r1 = i0.ɵɵnextContext(3); i0.ɵɵtwoWayBindingSet(ctx_r1.draft["severity"], $event) || (ctx_r1.draft["severity"] = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "label", 75);
    i0.ɵɵtext(14);
    i0.ɵɵelementStart(15, "ejs-textbox", 76);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_9_ng_template_1_Template_ejs_textbox_ngModelChange_15_listener($event) { i0.ɵɵrestoreView(_r24); const ctx_r1 = i0.ɵɵnextContext(3); i0.ɵɵtwoWayBindingSet(ctx_r1.draft["organization_id"], $event) || (ctx_r1.draft["organization_id"] = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(16, SupportComponent_Conditional_2_Conditional_9_ng_template_1_Conditional_16_Template, 8, 6);
    i0.ɵɵelementStart(17, "label", 77);
    i0.ɵɵtext(18, "Assignee account ID (optional)");
    i0.ɵɵelementStart(19, "ejs-textbox", 78);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_9_ng_template_1_Template_ejs_textbox_ngModelChange_19_listener($event) { i0.ɵɵrestoreView(_r24); const ctx_r1 = i0.ɵɵnextContext(3); i0.ɵɵtwoWayBindingSet(ctx_r1.draft["assigned_to"], $event) || (ctx_r1.draft["assigned_to"] = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "label", 79);
    i0.ɵɵtext(21, "Internal note (optional)");
    i0.ɵɵelementStart(22, "ejs-textbox", 80);
    i0.ɵɵtwoWayListener("ngModelChange", function SupportComponent_Conditional_2_Conditional_9_ng_template_1_Template_ejs_textbox_ngModelChange_22_listener($event) { i0.ɵɵrestoreView(_r24); const ctx_r1 = i0.ɵɵnextContext(3); i0.ɵɵtwoWayBindingSet(ctx_r1.draft["note"], $event) || (ctx_r1.draft["note"] = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(23, SupportComponent_Conditional_2_Conditional_9_ng_template_1_Conditional_23_Template, 2, 1, "p", 81);
    i0.ɵɵelementStart(24, "div", 21)(25, "button", 38);
    i0.ɵɵtext(26);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "button", 24);
    i0.ɵɵlistener("click", function SupportComponent_Conditional_2_Conditional_9_ng_template_1_Template_button_click_27_listener() { i0.ɵɵrestoreView(_r24); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.creating.set(false)); });
    i0.ɵɵtext(28, "Cancel");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.draft["title"]);
    i0.ɵɵproperty("enabled", !ctx_r1.saving());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.draft["case_type"]);
    i0.ɵɵproperty("dataSource", ctx_r1.caseTypes)("fields", ctx_r1.optionFields)("enabled", !ctx_r1.saving());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.draft["description"]);
    i0.ɵɵproperty("multiline", true)("enabled", !ctx_r1.saving());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.draft["severity"]);
    i0.ɵɵproperty("dataSource", ctx_r1.createSeverities)("fields", ctx_r1.optionFields)("enabled", !ctx_r1.saving());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Organization ID", ctx_r1.draft["case_type"] === "channel" ? " (required)" : " (optional)");
    i0.ɵɵadvance();
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.draft["organization_id"]);
    i0.ɵɵproperty("enabled", !ctx_r1.saving());
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.draft["case_type"] === "channel" ? 16 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.draft["assigned_to"]);
    i0.ɵɵproperty("enabled", !ctx_r1.saving());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.draft["note"]);
    i0.ɵɵproperty("multiline", true)("enabled", !ctx_r1.saving());
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.createError() ? 23 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.saving());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.saving() ? "Creating\u2026" : "Create Support Case");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.saving());
} }
function SupportComponent_Conditional_2_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    const _r23 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 65);
    i0.ɵɵlistener("close", function SupportComponent_Conditional_2_Conditional_9_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r23); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.creating.set(false)); });
    i0.ɵɵtemplate(1, SupportComponent_Conditional_2_Conditional_9_ng_template_1_Template, 29, 26, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("visible", true)("isModal", true)("showCloseIcon", !ctx_r1.saving())("closeOnEscape", !ctx_r1.saving());
} }
function SupportComponent_Conditional_2_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
    i0.ɵɵpipe(1, "date");
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵtextInterpolate1(" Last refreshed ", i0.ɵɵpipeBind3(1, 1, ctx_r1.refreshedAt(), "HH:mm:ss", "UTC"), " UTC. ");
} }
function SupportComponent_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Manage platform incidents and channel support cases. Internal notes remain visible only to platform operators.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "p", 5);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(4, SupportComponent_Conditional_2_Conditional_4_Template, 2, 1);
    i0.ɵɵconditionalCreate(5, SupportComponent_Conditional_2_Conditional_5_Template, 2, 1, "p", 6);
    i0.ɵɵconditionalCreate(6, SupportComponent_Conditional_2_Conditional_6_Template, 6, 0, "section", 7);
    i0.ɵɵconditionalCreate(7, SupportComponent_Conditional_2_Conditional_7_Template, 13, 5, "section", 7)(8, SupportComponent_Conditional_2_Conditional_8_Template, 58, 40);
    i0.ɵɵconditionalCreate(9, SupportComponent_Conditional_2_Conditional_9_Template, 3, 4, "ejs-dialog", 8);
    i0.ɵɵelementStart(10, "p", 5);
    i0.ɵɵtext(11, "Refreshes every minute while this list is visible. ");
    i0.ɵɵconditionalCreate(12, SupportComponent_Conditional_2_Conditional_12_Template, 2, 5);
    i0.ɵɵtext(13, " Counts and lists may briefly differ as the index updates.");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("Runway: ", ctx_r1.environment() || "Loading", " \u00B7 Platform incident dates and daily totals use UTC.");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.showSummary ? 4 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.summaryError() ? 5 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.mode === "overview" ? 6 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.mode === "reports" ? 7 : 8);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.creating() ? 9 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.refreshedAt() ? 12 : -1);
} }
export class SupportComponent {
    initialQuery = "";
    initialFilters = {};
    initialCase = '';
    mode = 'all';
    syncUrl = false;
    showSummary = true;
    router = inject(Router);
    route = inject(ActivatedRoute);
    creating = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "creating" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    createError = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "createError" }] : /* istanbul ignore next */ []));
    channelOptions = [{ label: 'All channels', value: '' },
        { label: 'Campaigns', value: 'campaign' }, { label: 'Events', value: 'event' },
        { label: 'Stores', value: 'store' }, { label: 'Raffles', value: 'raffle' },
        { label: 'Auctions', value: 'auction' }, { label: 'Classes / Workshops', value: 'class' }];
    channelIcons = {
        campaign: 'bi-megaphone',
        event: 'bi-calendar-event',
        store: 'bi-bag',
        raffle: 'bi-ticket-perforated',
        auction: 'bi-hammer',
        class: 'bi-mortarboard',
    };
    caseTypes = [{ label: 'Platform', value: 'platform' }, { label: 'Channel', value: 'channel' }];
    filterTypes = [{ label: 'All cases', value: '' }, ...this.caseTypes, { label: 'Listener incidents', value: 'listener' }];
    createSeverities = [{ label: 'Critical', value: 'critical' }, { label: 'High', value: 'error' }, { label: 'Medium', value: 'warning' }, { label: 'Low', value: 'info' }];
    draft = {};
    startCase() {
        this.draft = { request_id: crypto.randomUUID(), title: '', description: '', severity: 'warning',
            case_type: this.filters.channel || this.mode === 'channel' ? 'channel' : 'platform',
            channel: this.filters.channel || '', organization_id: this.filters.organization || '',
            record_id: this.filters.record || '', assigned_to: '', note: '' };
        this.createError.set('');
        this.creating.set(true);
    }
    async createCase() {
        if (this.saving())
            return;
        if (!this.draft['title']?.trim() || !this.draft['description']?.trim()) {
            this.createError.set('Enter a title and description.');
            return;
        }
        this.saving.set(true);
        this.createError.set('');
        try {
            const body = { ...this.draft };
            if (body['case_type'] === 'platform') {
                body['channel'] = '';
                body['record_id'] = '';
            }
            const item = await this.service.create(body);
            if (!this.destroyed) {
                this.creating.set(false);
                await this.open(item);
            }
        }
        catch (error) {
            if (!this.destroyed)
                this.createError.set(supportError(error));
        }
        finally {
            if (!this.destroyed)
                this.saving.set(false);
        }
    }
    channel(value) { this.filters.channel = value; this.filters.case_type = 'channel'; this.applyFilters('channel'); }
    exportPage() {
        const safe = (value) => '"' + String(value ?? '').replace(/^[=+@-]/, "'$&").replaceAll('"', '""') + '"';
        const fields = ['incident_number', 'title', 'case_type', 'channel', 'organization_name', 'severity', 'status', 'assigned_to', 'created_at'];
        const content = [fields.join(','), ...this.items().map(row => fields.map(field => safe(row[field])).join(','))].join('\r\n');
        const url = URL.createObjectURL(new Blob([content], { type: 'text/csv;charset=utf-8' }));
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = 'Support-Cases-Current-Page.csv';
        anchor.click();
        URL.revokeObjectURL(url);
    }
    service = inject(SupportService);
    timer;
    request = 0;
    destroyed = false;
    items = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "items" }] : /* istanbul ignore next */ []));
    summary = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "summary" }] : /* istanbul ignore next */ []));
    selected = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selected" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    opening = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "opening" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    summaryError = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "summaryError" }] : /* istanbul ignore next */ []));
    currentRunway = /\/prod\/?$/.test(appEnvironment.apiBaseUrl) ? 'gany_prod' : 'gany_dev';
    runwayOptions = [{ label: this.currentRunway, value: this.currentRunway }];
    environment = signal(this.currentRunway, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "environment" }] : /* istanbul ignore next */ []));
    refreshedAt = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "refreshedAt" }] : /* istanbul ignore next */ []));
    nextCursor = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "nextCursor" }] : /* istanbul ignore next */ []));
    cursorHistory = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "cursorHistory" }] : /* istanbul ignore next */ []));
    statusOptions = ['active', 'all', ...SUPPORT_STATUSES];
    severityOptions = [{ label: 'All severities', value: '' }, ...['critical', 'error', 'warning', 'info'].map(value => ({ label: value, value }))];
    sortOptions = [{ label: 'Newest first', value: 'newest' }, { label: 'Oldest first', value: 'oldest' }];
    optionFields = { text: 'label', value: 'value' };
    filters = { case_type: '', channel: '', organization: '', record: '', runway: this.currentRunway, q: '', status: 'active', severity: '', service: '', assignee: '', sort: 'newest', resolved_today: '', created_from: '', created_to: '' };
    dateRange = null;
    sortSettings = { columns: [{ field: 'created_at', direction: 'Descending' }] };
    applied = { ...this.filters };
    cursor = '';
    detailRequest = 0;
    ngOnInit() {
        this.filters = { ...this.filters, ...this.initialFilters };
        this.applied = { ...this.filters };
        if (this.filters.created_from && this.filters.created_to) {
            const local = (value, end = false) => { const date = new Date(Number(value) - (end ? 86400000 : 0)); return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()); };
            this.dateRange = [local(this.filters.created_from), local(this.filters.created_to, true)];
        }
        if (this.initialCase)
            void this.open({ incident_id: this.initialCase, generation: '' });
        if (this.initialQuery) {
            this.filters.q = this.initialQuery;
            this.applied = { ...this.filters };
        }
        void this.refresh();
        this.timer = setInterval(() => {
            if (!this.loading() && !this.selected() && !document.hidden)
                void this.refresh();
        }, 60_000);
    }
    ngOnDestroy() { this.destroyed = true; this.request++; this.detailRequest++; clearInterval(this.timer); }
    async refresh() {
        const request = ++this.request;
        this.loading.set(true);
        this.error.set('');
        const [list, summary] = await Promise.allSettled([this.service.list(this.applied, this.cursor), this.service.summary(this.mode !== 'platform')]);
        if (this.destroyed || request !== this.request)
            return;
        if (list.status === 'fulfilled') {
            this.items.set(list.value.items);
            this.nextCursor.set(list.value.next_cursor);
            this.environment.set(list.value.environment ?? '');
            this.refreshedAt.set(new Date());
        }
        else {
            this.error.set(supportError(list.reason));
            this.items.set([]);
            this.nextCursor.set('');
        }
        if (summary.status === 'fulfilled') {
            this.summary.set(summary.value);
            this.summaryError.set('');
        }
        else {
            this.summary.set(null);
            this.summaryError.set(supportError(summary.reason));
        }
        this.loading.set(false);
    }
    applyFilters(view = this.mode) {
        const [start, end] = this.dateRange ?? [];
        // The picker collects calendar dates; this platform-wide view explicitly uses UTC days.
        this.filters.created_from = start ? String(Date.UTC(start.getFullYear(), start.getMonth(), start.getDate())) : '';
        this.filters.created_to = end ? String(Date.UTC(end.getFullYear(), end.getMonth(), end.getDate() + 1)) : '';
        this.applied = { ...this.filters };
        this.sortSettings = { columns: [{ field: 'created_at', direction: this.filters.sort === 'oldest' ? 'Ascending' : 'Descending' }] };
        this.cursor = '';
        this.cursorHistory.set([]);
        if (this.syncUrl)
            void this.router.navigate([], { relativeTo: this.route, queryParams: { ...this.applied, view, case: null } });
        void this.refresh();
    }
    onSort(event) {
        if (event.requestType !== 'sorting')
            return;
        // The API sorts the complete index before pagination; never sort only this page.
        event.cancel = true;
        const order = event.direction === 'Ascending' ? 'oldest' : 'newest';
        if (order !== this.applied.sort) {
            this.filters.sort = order;
            this.applyFilters();
        }
    }
    card(kind) {
        this.filters.q = '';
        this.filters.service = '';
        this.filters.assignee = '';
        this.dateRange = null;
        this.filters = { ...this.filters, status: kind === 'resolved' ? 'Resolved' : kind === 'investigating' ? 'Investigating' : 'active',
            severity: kind === 'critical' ? 'critical' : '', resolved_today: '' };
        this.applyFilters('all');
    }
    clear() {
        this.filters = { case_type: '', channel: '', organization: '', record: '', runway: this.currentRunway, q: '', status: 'active', severity: '', service: '', assignee: '', sort: 'newest', resolved_today: '', created_from: '', created_to: '' };
        this.filters = { ...this.filters, case_type: this.mode === 'platform' ? 'listener' : this.mode === 'channel' ? 'channel' : '', organization: this.initialFilters.organization || '', record: this.initialFilters.record || '' };
        this.dateRange = null;
        this.applyFilters();
    }
    next() { if (!this.nextCursor() || this.loading())
        return; this.cursorHistory.update(items => [...items, this.cursor]); this.cursor = this.nextCursor(); void this.refresh(); }
    previous() { if (this.loading())
        return; const history = [...this.cursorHistory()]; this.cursor = history.pop() ?? ''; this.cursorHistory.set(history); void this.refresh(); }
    rowSelected(event) { const incident = event.data; if (incident?.incident_id)
        void this.open(incident); }
    async open(incident) {
        const request = ++this.detailRequest;
        this.opening.set(true);
        this.error.set('');
        try {
            const detail = await this.service.detail(incident.incident_id, incident.generation);
            if (!this.destroyed && request === this.detailRequest) {
                this.selected.set(detail);
                if (this.syncUrl && this.initialCase !== detail.incident_id)
                    void this.router.navigate([], { relativeTo: this.route, queryParamsHandling: 'merge', queryParams: { case: detail.incident_id } });
            }
        }
        catch (error) {
            if (!this.destroyed && request === this.detailRequest)
                this.error.set(supportError(error));
        }
        finally {
            if (!this.destroyed && request === this.detailRequest)
                this.opening.set(false);
        }
    }
    closeDetail() { this.selected.set(null); if (this.syncUrl)
        void this.router.navigate([], { relativeTo: this.route, queryParamsHandling: 'merge', queryParams: { case: null } }); void this.refresh(); }
    durationMilliseconds(value) { return `${Math.floor(value / 3600000)}h ${Math.floor((value % 3600000) / 60000)}m`; }
    duration(incident) {
        const minutes = Math.max(0, Math.floor(((incident.resolved_at ?? Date.now()) - incident.created_at) / 60_000));
        return minutes < 60 ? `${minutes}m` : `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
    }
    static ɵfac = function SupportComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SupportComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SupportComponent, selectors: [["app-operations-support"]], inputs: { initialQuery: "initialQuery", initialFilters: "initialFilters", initialCase: "initialCase", mode: "mode", syncUrl: "syncUrl", showSummary: "showSummary" }, features: [i0.ɵɵProvidersFeature([SortService])], decls: 3, vars: 2, consts: [["template", ""], ["content", ""], ["aria-label", "Support case management", 1, "operations-support"], [3, "incident"], [3, "closed", "incident"], [1, "text-muted"], ["role", "alert", 1, "alert", "alert-warning"], [1, "platform-panel"], ["header", "Create Support Case", "width", "640px", 3, "visible", "isModal", "showCloseIcon", "closeOnEscape"], [1, "support-summary"], ["ejs-button", "", "type", "button", 1, "platform-panel", "support-summary-card", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-bell", "support-metric-icon"], ["aria-hidden", "true", 1, "bi", "bi-exclamation-circle", "support-metric-icon"], ["aria-hidden", "true", 1, "bi", "bi-search", "support-metric-icon"], ["aria-hidden", "true", 1, "bi", "bi-check-circle", "support-metric-icon"], ["ejs-button", "", "type", "button", 1, "platform-panel", "support-summary-card", 3, "disabled"], [1, "platform-section-title-bar"], [1, "support-channel-cards"], ["ejs-button", "", "type", "button", 1, "platform-panel", "support-summary-card"], ["aria-hidden", "true", 1, "bi", "support-channel-icon"], [1, "platform-channel-section-body"], [1, "support-actions"], ["ejs-button", "", "type", "button", "cssClass", "e-primary", 1, "btn", "custom-btn", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-plus-lg"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], [1, "platform-panel", "support-filters", 3, "ngSubmit"], ["name", "search", 3, "ngModelChange", "ngModel", "showClearButton", "placeholder"], ["id", "case-filter-type", "name", "case-filter-type", 3, "ngModelChange", "ngModel", "dataSource", "fields", "enabled"], ["name", "channel", 3, "ngModelChange", "ngModel", "dataSource", "fields"], ["name", "organization", 3, "ngModelChange", "ngModel", "showClearButton"], ["name", "record", 3, "ngModelChange", "ngModel", "showClearButton"], ["name", "runway", 3, "ngModelChange", "ngModel", "dataSource", "fields"], ["name", "status", 3, "ngModelChange", "ngModel", "dataSource"], ["name", "severity", 3, "ngModelChange", "ngModel", "dataSource", "fields"], ["name", "service", "placeholder", "Service name", 3, "ngModelChange", "ngModel", "showClearButton"], ["name", "assignee", "placeholder", "Account ID or unassigned", 3, "ngModelChange", "ngModel", "showClearButton"], ["name", "dates", 3, "ngModelChange", "ngModel"], ["name", "sort", 3, "ngModelChange", "ngModel", "dataSource", "fields"], ["ejs-button", "", "type", "submit", "cssClass", "e-primary", 1, "btn", "custom-btn", 3, "disabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", 3, "click", "disabled"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "status"], ["role", "status", 1, "platform-panel", "support-empty"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", 3, "click"], [1, "table-responsive", "table-shield-box"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "actionBegin", "rowSelected", "dataSource", "allowPaging", "allowSorting", "sortSettings", "allowMultiSorting", "allowSelection"], ["field", "title", "headerText", "Case / Title", "width", "300", "textAlign", "Left", "headerTextAlign", "Left", 3, "allowSorting"], ["field", "case_type", "headerText", "Type", "width", "120", "textAlign", "Left", "headerTextAlign", "Left", 3, "allowSorting"], ["field", "channel", "headerText", "Channel", "width", "120", "textAlign", "Left", "headerTextAlign", "Left", 3, "allowSorting"], ["field", "organization_name", "headerText", "Organization", "width", "190", "textAlign", "Left", "headerTextAlign", "Left", 3, "allowSorting"], ["field", "severity", "headerText", "Severity", "width", "110", "textAlign", "Left", "headerTextAlign", "Left", 3, "allowSorting"], ["field", "runway", "headerText", "Runway", "width", "125", "textAlign", "Left", "headerTextAlign", "Left", 3, "allowSorting"], ["field", "service", "headerText", "Service", "width", "170", "textAlign", "Left", "headerTextAlign", "Left", 3, "allowSorting"], ["field", "source", "headerText", "Source", "width", "190", "textAlign", "Left", "headerTextAlign", "Left", 3, "allowSorting"], ["field", "status", "headerText", "Status", "width", "130", "textAlign", "Left", "headerTextAlign", "Left", 3, "allowSorting"], ["field", "created_at", "headerText", "Created (UTC)", "width", "180", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "updated_at", "headerText", "Updated (UTC)", "width", "180", "textAlign", "Left", "headerTextAlign", "Left", 3, "allowSorting"], ["headerText", "Duration", "width", "110", "textAlign", "Left", "headerTextAlign", "Left", 3, "allowSorting"], ["field", "assigned_to", "headerText", "Assignee", "width", "200", "textAlign", "Left", "headerTextAlign", "Left", 3, "allowSorting"], ["field", "occurrences", "headerText", "Occurrences", "width", "120", "textAlign", "Right", "headerTextAlign", "Right", 3, "allowSorting"], ["headerText", "Actions", "width", "90", "textAlign", "Center", "headerTextAlign", "Center", 3, "allowSorting"], ["aria-label", "Support case pages", 1, "support-actions"], ["ejs-button", "", "type", "button", 1, "support-incident-link", 3, "click"], [1, "support-severity"], ["ejs-button", "", "type", "button", "iconCss", "bi bi-eye", "title", "View case", 3, "click"], ["header", "Create Support Case", "width", "640px", 3, "close", "visible", "isModal", "showCloseIcon", "closeOnEscape"], [1, "support-create-form", 3, "ngSubmit"], ["for", "case-title"], ["id", "case-title", "name", "case-title", 3, "ngModelChange", "ngModel", "enabled"], ["for", "case-type_input"], ["id", "case-type", "name", "case-type", 3, "ngModelChange", "ngModel", "dataSource", "fields", "enabled"], ["for", "case-description"], ["id", "case-description", "name", "case-description", 3, "ngModelChange", "ngModel", "multiline", "enabled"], ["for", "case-severity_input"], ["id", "case-severity", "name", "case-severity", 3, "ngModelChange", "ngModel", "dataSource", "fields", "enabled"], ["for", "case-organization"], ["id", "case-organization", "name", "case-organization", 3, "ngModelChange", "ngModel", "enabled"], ["for", "case-assignee"], ["id", "case-assignee", "name", "case-assignee", 3, "ngModelChange", "ngModel", "enabled"], ["for", "case-note"], ["id", "case-note", "name", "case-note", 3, "ngModelChange", "ngModel", "multiline", "enabled"], ["role", "alert"], ["for", "case-channel_input"], ["id", "case-channel", "name", "case-channel", 3, "ngModelChange", "ngModel", "dataSource", "fields", "enabled"], ["for", "case-record"], ["id", "case-record", "name", "case-record", 3, "ngModelChange", "ngModel", "enabled"]], template: function SupportComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 2);
            i0.ɵɵconditionalCreate(1, SupportComponent_Conditional_1_Template, 1, 1, "app-incident-detail", 3)(2, SupportComponent_Conditional_2_Template, 14, 7);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            let tmp_1_0;
            i0.ɵɵattribute("aria-busy", ctx.loading() || ctx.opening());
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_1_0 = ctx.selected()) ? 1 : 2, tmp_1_0);
        } }, dependencies: [DialogModule, i1.DialogComponent, FormsModule, i2.ɵNgNoValidate, i2.NgControlStatus, i2.NgControlStatusGroup, i2.NgModel, i2.NgForm, ButtonModule, i3.ButtonComponent, DateRangePickerModule, i4.DateRangePickerComponent, DropDownListModule, i5.DropDownListComponent, GridModule, i6.GridComponent, i6.ColumnDirective, i6.ColumnsDirective, i6.AggregateColumnDirective, i6.AggregateColumnsDirective, TextBoxModule, i7.TextBoxComponent, IncidentDetailComponent, KeyValuePipe, DatePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SupportComponent, [{
        type: Component,
        args: [{ selector: 'app-operations-support', providers: [SortService], imports: [DialogModule, KeyValuePipe, DatePipe, FormsModule, ButtonModule, DateRangePickerModule, DropDownListModule, GridModule, TextBoxModule, IncidentDetailComponent], template: "<section class=\"operations-support\" aria-label=\"Support case management\" [attr.aria-busy]=\"loading() || opening()\">\r\n  @if (selected(); as incident) {\r\n    <app-incident-detail [incident]=\"incident\" (closed)=\"closeDetail()\" />\r\n  } @else {\r\n    <p>Manage platform incidents and channel support cases. Internal notes remain visible only to platform operators.</p>\r\n    <p class=\"text-muted\">Runway: {{ environment() || 'Loading' }} \u00B7 Platform incident dates and daily totals use UTC.</p>\r\n    @if (showSummary) {\r\n    @if (summary(); as counts) {\r\n      <div class=\"support-summary\">\r\n        <button ejs-button type=\"button\" class=\"platform-panel support-summary-card\" (click)=\"card('open')\"><i class=\"bi bi-bell support-metric-icon\" aria-hidden=\"true\"></i><strong>{{ counts.open }}</strong><span>Open Cases</span></button>\r\n        <button ejs-button type=\"button\" class=\"platform-panel support-summary-card\" (click)=\"card('critical')\"><i class=\"bi bi-exclamation-circle support-metric-icon\" aria-hidden=\"true\"></i><strong>{{ counts.critical }}</strong><span>Critical</span></button>\r\n        <button ejs-button type=\"button\" class=\"platform-panel support-summary-card\" (click)=\"card('investigating')\"><i class=\"bi bi-search support-metric-icon\" aria-hidden=\"true\"></i><strong>{{ counts.investigating }}</strong><span>Investigating</span></button>\r\n        <button ejs-button type=\"button\" class=\"platform-panel support-summary-card\" (click)=\"card('resolved')\"><i class=\"bi bi-check-circle support-metric-icon\" aria-hidden=\"true\"></i><strong>{{ counts.statuses ? (counts.statuses['Resolved'] ?? 0) : '\u2014' }}</strong><span>Resolved Cases</span></button>\r\n      </div>\r\n    } @else {\r\n      <div class=\"support-summary\">\r\n        @for (label of ['Open Cases', 'Critical', 'Investigating', 'Resolved Cases']; track label) {\r\n          <button ejs-button type=\"button\" class=\"platform-panel support-summary-card\" [disabled]=\"true\"><strong>\u2014</strong><span>{{ label }}</span></button>\r\n        }\r\n      </div>\r\n    }\r\n    }\r\n    @if (summaryError()) { <p role=\"alert\" class=\"alert alert-warning\">The summary could not be loaded. {{ summaryError() }} Reload the page to retry.</p> }\r\n    @if (mode === 'overview') {\r\n      <section class=\"platform-panel\"><h2 class=\"platform-section-title-bar\">Channel Support</h2>\r\n        <div class=\"support-channel-cards\">\r\n          @for (item of channelOptions.slice(1); track item.value) {\r\n            <button ejs-button type=\"button\" class=\"platform-panel support-summary-card\" (click)=\"channel(item.value)\"><i class=\"bi support-channel-icon\" [class]=\"'bi support-channel-icon ' + channelIcons[item.value]\" aria-hidden=\"true\"></i><span>{{ item.label }}</span><strong>{{ summary()?.channels?.[item.value] ?? '\u2014' }}</strong><span>Open cases</span></button>\r\n          }\r\n        </div>\r\n      </section>\r\n    }\r\n    @if (mode === 'reports') {\r\n      <section class=\"platform-panel\"><h2 class=\"platform-section-title-bar\">Support Reports</h2>\r\n        <div class=\"platform-channel-section-body\">\r\n          <p>Current cases in this environment, excluding historical incident generations. Resolved Today uses UTC.</p>\r\n          @if (summary()?.statuses; as statuses) { <h3>Cases by status</h3>@for (item of statuses | keyvalue; track item.key) { <p>{{ item.key }}: {{ item.value }}</p> } }\r\n          @if (summary()?.severities; as severities) { <h3>Cases by severity</h3>@for (item of severities | keyvalue; track item.key) { <p>{{ item.key }}: {{ item.value }}</p> } }\r\n          @if (summary()?.assignees; as assignees) { <h3>Assignee workload</h3>@for (item of assignees | keyvalue; track item.key) { <p>{{ item.key }}: {{ item.value }}</p> } }\r\n          <p>Resolved cases with valid duration: {{ summary()?.resolved_count ?? 'Unavailable' }}. Average resolution: {{ summary()?.average_resolution_ms == null ? 'Unavailable' : durationMilliseconds(summary()!.average_resolution_ms!) }}.</p>\r\n          <p>Historical trend snapshots are not recorded. Current counts are not a historical workload series.</p>\r\n        </div>\r\n      </section>\r\n    } @else {\r\n    <h2 class=\"platform-section-title-bar\">Support Cases</h2>\r\n    <div class=\"support-actions\"><button ejs-button type=\"button\" class=\"btn custom-btn\" cssClass=\"e-primary\" (click)=\"startCase()\"><i class=\"bi bi-plus-lg\" aria-hidden=\"true\"></i> Create Support Case</button><button ejs-button type=\"button\" [disabled]=\"loading() || !items().length\" (click)=\"exportPage()\">Export Current Page</button></div>\r\n    <form class=\"platform-panel support-filters\" (ngSubmit)=\"applyFilters()\">\r\n      <label>Search cases<ejs-textbox name=\"search\" [(ngModel)]=\"filters.q\" [showClearButton]=\"true\" [placeholder]=\"mode === 'platform' ? 'Incident, service, error, correlation ID' : 'Case ID, title, organization, or keyword'\" /></label>\r\n      <label>Case type<ejs-dropdownlist id=\"case-filter-type\" name=\"case-filter-type\" [(ngModel)]=\"filters.case_type\" [dataSource]=\"filterTypes\" [fields]=\"optionFields\" [enabled]=\"mode !== 'platform' && mode !== 'channel'\" /></label>\r\n      <label>Channel<ejs-dropdownlist name=\"channel\" [(ngModel)]=\"filters.channel\" [dataSource]=\"channelOptions\" [fields]=\"optionFields\" /></label>\r\n      <label>Organization ID<ejs-textbox name=\"organization\" [(ngModel)]=\"filters.organization\" [showClearButton]=\"true\" /></label>\r\n      <label>Related record ID<ejs-textbox name=\"record\" [(ngModel)]=\"filters.record\" [showClearButton]=\"true\" /></label>\r\n      <label>Runway<ejs-dropdownlist name=\"runway\" [(ngModel)]=\"filters.runway\" [dataSource]=\"runwayOptions\" [fields]=\"optionFields\" /></label>\r\n      <label>Status<ejs-dropdownlist name=\"status\" [(ngModel)]=\"filters.status\" [dataSource]=\"statusOptions\" /></label>\r\n      <label>Severity<ejs-dropdownlist name=\"severity\" [(ngModel)]=\"filters.severity\" [dataSource]=\"severityOptions\" [fields]=\"optionFields\" /></label>\r\n      <label>Service<ejs-textbox name=\"service\" [(ngModel)]=\"filters.service\" [showClearButton]=\"true\" placeholder=\"Service name\" /></label>\r\n      <label>Assignee<ejs-textbox name=\"assignee\" [(ngModel)]=\"filters.assignee\" [showClearButton]=\"true\" placeholder=\"Account ID or unassigned\" /></label>\r\n      <label>Created dates (UTC)<ejs-daterangepicker name=\"dates\" [(ngModel)]=\"dateRange\" /></label>\r\n      <label>Created order<ejs-dropdownlist name=\"sort\" [(ngModel)]=\"filters.sort\" [dataSource]=\"sortOptions\" [fields]=\"optionFields\" /></label>\r\n      <div class=\"support-actions\">\r\n        <button ejs-button type=\"submit\" class=\"btn custom-btn\" cssClass=\"e-primary\" [disabled]=\"loading()\">Apply filters</button>\r\n        <button ejs-button type=\"button\" class=\"btn custom-btn lightBtn\" (click)=\"clear()\" [disabled]=\"loading()\">Reset</button>\r\n        <button ejs-button type=\"button\" class=\"btn custom-btn lightBtn\" (click)=\"refresh()\" [disabled]=\"loading()\">Refresh</button>\r\n      </div>\r\n      @if (filters.resolved_today === 'true') { <p>Showing cases resolved today (UTC). Reset to clear.</p> }\r\n    </form>\r\n    @if (error()) { <p class=\"alert alert-danger\" role=\"alert\">{{ error() }}</p> }\r\n    @if (loading()) { <p role=\"status\">Loading support cases\u2026</p> }\r\n    @if (opening()) { <p role=\"status\">Opening incident\u2026</p> }\r\n    @if (!error() && !loading() && !items().length) {\r\n      <div class=\"platform-panel support-empty\" role=\"status\">\r\n        <h3>{{ summary()?.open === 0 && filters.status === 'active' ? 'No active cases' : 'No matching cases on this page' }}</h3>\r\n        <p>{{ nextCursor() ? 'Continue to the next page to search older incidents.' : 'No cases match the selected filters.' }}</p>\r\n        <button ejs-button type=\"button\" class=\"btn custom-btn lightBtn\" (click)=\"filters.status = 'Resolved'; filters.resolved_today = ''; applyFilters()\">View resolved cases</button>\r\n      </div>\r\n    }\r\n    @if (!error()) {\r\n    <div class=\"table-responsive table-shield-box\">\r\n      <ejs-grid [dataSource]=\"items()\" [allowPaging]=\"false\" [allowSorting]=\"true\" [sortSettings]=\"sortSettings\" (actionBegin)=\"onSort($event)\" [allowMultiSorting]=\"false\" [allowSelection]=\"true\" (rowSelected)=\"rowSelected($event)\" class=\"campaign-sync-grid table table-striped table-bordered\">\r\n        <e-columns>\r\n          <e-column [allowSorting]=\"false\" field=\"title\" headerText=\"Case / Title\" width=\"300\" textAlign=\"Left\" headerTextAlign=\"Left\"><ng-template #template let-data><button ejs-button type=\"button\" class=\"support-incident-link\" (click)=\"$event.stopPropagation(); open(data)\">{{ data.title || data.incident_number }}</button><small>{{ data.incident_number }}</small></ng-template></e-column>\r\n          <e-column [allowSorting]=\"false\" field=\"case_type\" headerText=\"Type\" width=\"120\" textAlign=\"Left\" headerTextAlign=\"Left\" />\r\n          <e-column [allowSorting]=\"false\" field=\"channel\" headerText=\"Channel\" width=\"120\" textAlign=\"Left\" headerTextAlign=\"Left\" />\r\n          <e-column [allowSorting]=\"false\" field=\"organization_name\" headerText=\"Organization\" width=\"190\" textAlign=\"Left\" headerTextAlign=\"Left\" />\r\n          <e-column [allowSorting]=\"false\" field=\"severity\" headerText=\"Severity\" width=\"110\" textAlign=\"Left\" headerTextAlign=\"Left\"><ng-template #template let-data><span class=\"support-severity\" [attr.data-severity]=\"data.severity\">{{ data.severity }}</span></ng-template></e-column>\r\n          @if (mode === 'platform') {\r\n          <e-column [allowSorting]=\"false\" field=\"runway\" headerText=\"Runway\" width=\"125\" textAlign=\"Left\" headerTextAlign=\"Left\" />\r\n          }\r\n          @if (mode === 'platform') {\r\n          <e-column [allowSorting]=\"false\" field=\"service\" headerText=\"Service\" width=\"170\" textAlign=\"Left\" headerTextAlign=\"Left\" />\r\n          }\r\n          @if (mode === 'platform') {\r\n          <e-column [allowSorting]=\"false\" field=\"source\" headerText=\"Source\" width=\"190\" textAlign=\"Left\" headerTextAlign=\"Left\" />\r\n          }\r\n          <e-column [allowSorting]=\"false\" field=\"status\" headerText=\"Status\" width=\"130\" textAlign=\"Left\" headerTextAlign=\"Left\" />\r\n          <e-column field=\"created_at\" headerText=\"Created (UTC)\" width=\"180\" textAlign=\"Left\" headerTextAlign=\"Left\"><ng-template #template let-data>{{ data.created_at | date:'MMM d, y HH:mm':'UTC' }}</ng-template></e-column>\r\n          @if (mode === 'platform') {\r\n          <e-column [allowSorting]=\"false\" field=\"updated_at\" headerText=\"Updated (UTC)\" width=\"180\" textAlign=\"Left\" headerTextAlign=\"Left\"><ng-template #template let-data>{{ data.updated_at | date:'MMM d, y HH:mm':'UTC' }}</ng-template></e-column>\r\n          }\r\n          @if (mode === 'platform') {\r\n          <e-column [allowSorting]=\"false\" headerText=\"Duration\" width=\"110\" textAlign=\"Left\" headerTextAlign=\"Left\"><ng-template #template let-data>{{ duration(data) }}</ng-template></e-column>\r\n          }\r\n          <e-column [allowSorting]=\"false\" field=\"assigned_to\" headerText=\"Assignee\" width=\"200\" textAlign=\"Left\" headerTextAlign=\"Left\"><ng-template #template let-data>{{ data.assigned_to || 'Unassigned' }}</ng-template></e-column>\r\n          @if (mode === 'platform') {\r\n          <e-column [allowSorting]=\"false\" field=\"occurrences\" headerText=\"Occurrences\" width=\"120\" textAlign=\"Right\" headerTextAlign=\"Right\" />\r\n          }\r\n          <e-column [allowSorting]=\"false\" headerText=\"Actions\" width=\"90\" textAlign=\"Center\" headerTextAlign=\"Center\"><ng-template #template let-data><button ejs-button type=\"button\" iconCss=\"bi bi-eye\" [attr.aria-label]=\"'View case ' + data.incident_number\" title=\"View case\" (click)=\"$event.stopPropagation(); open(data)\"></button></ng-template></e-column>\r\n        </e-columns>\r\n      </ejs-grid>\r\n    </div>\r\n    <div class=\"support-actions\" aria-label=\"Support case pages\">\r\n      <button ejs-button type=\"button\" class=\"btn custom-btn lightBtn\" [disabled]=\"loading() || !cursorHistory().length\" (click)=\"previous()\">Previous</button>\r\n      <span>Page {{ cursorHistory().length + 1 }} \u00B7 {{ items().length }} matching cases</span>\r\n      <button ejs-button type=\"button\" class=\"btn custom-btn lightBtn\" [disabled]=\"loading() || !nextCursor()\" (click)=\"next()\">Next</button>\r\n    </div>\r\n    }\r\n    }\r\n    @if (creating()) {\r\n      <ejs-dialog header=\"Create Support Case\" [visible]=\"true\" [isModal]=\"true\" [showCloseIcon]=\"!saving()\" [closeOnEscape]=\"!saving()\" width=\"640px\" (close)=\"creating.set(false)\">\r\n        <ng-template #content>\r\n          <form class=\"support-create-form\" (ngSubmit)=\"createCase()\">\r\n            <label for=\"case-title\">Title<ejs-textbox id=\"case-title\" name=\"case-title\" [(ngModel)]=\"draft['title']\" [enabled]=\"!saving()\" /></label>\r\n            <label for=\"case-type_input\">Case type<ejs-dropdownlist id=\"case-type\" name=\"case-type\" [(ngModel)]=\"draft['case_type']\" [dataSource]=\"caseTypes\" [fields]=\"optionFields\" [enabled]=\"!saving()\" /></label>\r\n            <label for=\"case-description\">Description<ejs-textbox id=\"case-description\" name=\"case-description\" [(ngModel)]=\"draft['description']\" [multiline]=\"true\" [enabled]=\"!saving()\" /></label>\r\n            <label for=\"case-severity_input\">Severity<ejs-dropdownlist id=\"case-severity\" name=\"case-severity\" [(ngModel)]=\"draft['severity']\" [dataSource]=\"createSeverities\" [fields]=\"optionFields\" [enabled]=\"!saving()\" /></label>\r\n            <label for=\"case-organization\">Organization ID{{ draft['case_type'] === 'channel' ? ' (required)' : ' (optional)' }}<ejs-textbox id=\"case-organization\" name=\"case-organization\" [(ngModel)]=\"draft['organization_id']\" [enabled]=\"!saving()\" /></label>\r\n            @if (draft['case_type'] === 'channel') {\r\n              <label for=\"case-channel_input\">Channel<ejs-dropdownlist id=\"case-channel\" name=\"case-channel\" [(ngModel)]=\"draft['channel']\" [dataSource]=\"channelOptions.slice(1)\" [fields]=\"optionFields\" [enabled]=\"!saving()\" /></label>\r\n              <label for=\"case-record\">Related record ID<ejs-textbox id=\"case-record\" name=\"case-record\" [(ngModel)]=\"draft['record_id']\" [enabled]=\"!saving()\" /></label>\r\n              <p>The server verifies the record belongs to this organization, channel, and environment.</p>\r\n            }\r\n            <label for=\"case-assignee\">Assignee account ID (optional)<ejs-textbox id=\"case-assignee\" name=\"case-assignee\" [(ngModel)]=\"draft['assigned_to']\" [enabled]=\"!saving()\" /></label>\r\n            <label for=\"case-note\">Internal note (optional)<ejs-textbox id=\"case-note\" name=\"case-note\" [(ngModel)]=\"draft['note']\" [multiline]=\"true\" [enabled]=\"!saving()\" /></label>\r\n            @if (createError()) { <p role=\"alert\">{{ createError() }}</p> }\r\n            <div class=\"support-actions\">\r\n              <button ejs-button type=\"submit\" class=\"btn custom-btn\" cssClass=\"e-primary\" [disabled]=\"saving()\">{{ saving() ? 'Creating\u2026' : 'Create Support Case' }}</button>\r\n              <button ejs-button type=\"button\" [disabled]=\"saving()\" (click)=\"creating.set(false)\">Cancel</button>\r\n            </div>\r\n          </form>\r\n        </ng-template>\r\n      </ejs-dialog>\r\n    }\r\n\r\n    <p class=\"text-muted\">Refreshes every minute while this list is visible. @if (refreshedAt()) { Last refreshed {{ refreshedAt() | date:'HH:mm:ss':'UTC' }} UTC. } Counts and lists may briefly differ as the index updates.</p>\r\n  }\r\n</section>\r\n\r\n" }]
    }], null, { initialQuery: [{
            type: Input
        }], initialFilters: [{
            type: Input
        }], initialCase: [{
            type: Input
        }], mode: [{
            type: Input
        }], syncUrl: [{
            type: Input
        }], showSummary: [{
            type: Input
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SupportComponent, { className: "SupportComponent", filePath: "src/app/features/operations/support/support.component.ts", lineNumber: 24 }); })();
