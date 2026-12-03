import { RouterLink } from '@angular/router';
import { DatePipe, JsonPipe, KeyValuePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AccordionModule } from '@syncfusion/ej2-angular-navigations';
import { confirmAction } from '../../../shared/ui/confirm-action';
import { IncidentActivityComponent } from './incident-activity.component';
import { SupportService } from './support.service';
import { SUPPORT_STATUSES, supportError } from './support.models';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@syncfusion/ej2-angular-inputs";
import * as i5 from "@syncfusion/ej2-angular-navigations";
const _forTrack0 = ($index, $item) => $item.key;
function IncidentDetailComponent_Conditional_0_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 5);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.error());
} }
function IncidentDetailComponent_Conditional_0_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 6);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.success());
} }
function IncidentDetailComponent_Conditional_0_Conditional_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 7);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(item_r3.description);
} }
function IncidentDetailComponent_Conditional_0_Conditional_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 8);
    i0.ɵɵtext(1, "Open Related Record");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r3 = i0.ɵɵnextContext();
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("routerLink", ctx_r1.relatedLink(item_r3));
} }
function IncidentDetailComponent_Conditional_0_Conditional_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div")(1, "dt");
    i0.ɵɵtext(2, "First detected (UTC)");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "dd");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "div")(7, "dt");
    i0.ɵɵtext(8, "Last detected (UTC)");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "dd");
    i0.ɵɵtext(10);
    i0.ɵɵpipe(11, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "div")(13, "dt");
    i0.ɵɵtext(14, "Occurrences");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "dd");
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind3(5, 3, item_r3.first_seen, "MMM d, y HH:mm:ss", "UTC"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind3(11, 7, item_r3.last_seen, "MMM d, y HH:mm:ss", "UTC"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(item_r3.occurrences);
} }
function IncidentDetailComponent_Conditional_0_Conditional_50_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div")(1, "dt");
    i0.ɵɵtext(2, "Listener state");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "dd");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(item_r3.listener_status);
} }
function IncidentDetailComponent_Conditional_0_Conditional_51_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "The listener reports failures only. Monitoring is an operator workflow state; it does not confirm automatic recovery.");
    i0.ɵɵelementEnd();
} }
function IncidentDetailComponent_Conditional_0_Conditional_52_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 10);
    i0.ɵɵtext(1, "Previous generation: read-only. New occurrences are tracked in the current generation.");
    i0.ɵɵelementEnd();
} }
function IncidentDetailComponent_Conditional_0_Conditional_53_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 2)(1, "label");
    i0.ɵɵtext(2, "Severity");
    i0.ɵɵelementStart(3, "ejs-dropdownlist", 13);
    i0.ɵɵtwoWayListener("ngModelChange", function IncidentDetailComponent_Conditional_0_Conditional_53_Conditional_3_Template_ejs_dropdownlist_ngModelChange_3_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(3); i0.ɵɵtwoWayBindingSet(ctx_r1.severity, $event) || (ctx_r1.severity = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 17);
    i0.ɵɵlistener("click", function IncidentDetailComponent_Conditional_0_Conditional_53_Conditional_3_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.save("severity", ctx_r1.severity)); });
    i0.ɵɵtext(5, "Update severity");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r3 = i0.ɵɵnextContext(2);
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.severity);
    i0.ɵɵproperty("dataSource", ctx_r1.severities)("enabled", !ctx_r1.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy() || ctx_r1.severity === item_r3.severity);
} }
function IncidentDetailComponent_Conditional_0_Conditional_53_Conditional_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 10);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Eligible Operations account: ", ctx.name);
} }
function IncidentDetailComponent_Conditional_0_Conditional_53_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 11)(1, "h3");
    i0.ɵɵtext(2, "Manage case");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(3, IncidentDetailComponent_Conditional_0_Conditional_53_Conditional_3_Template, 6, 4, "div", 2);
    i0.ɵɵelementStart(4, "div", 2)(5, "label");
    i0.ɵɵtext(6, "Workflow status");
    i0.ɵɵelementStart(7, "ejs-dropdownlist", 13);
    i0.ɵɵtwoWayListener("ngModelChange", function IncidentDetailComponent_Conditional_0_Conditional_53_Template_ejs_dropdownlist_ngModelChange_7_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.status, $event) || (ctx_r1.status = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "button", 14);
    i0.ɵɵlistener("click", function IncidentDetailComponent_Conditional_0_Conditional_53_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.save("status", ctx_r1.status)); });
    i0.ɵɵtext(9, "Update status");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "button", 3);
    i0.ɵɵlistener("click", function IncidentDetailComponent_Conditional_0_Conditional_53_Template_button_click_10_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.save("status", "Acknowledged")); });
    i0.ɵɵtext(11, "Acknowledge");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "button", 3);
    i0.ɵɵlistener("click", function IncidentDetailComponent_Conditional_0_Conditional_53_Template_button_click_12_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.save("status", "Resolved")); });
    i0.ɵɵtext(13, "Resolve case");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "div", 2)(15, "label");
    i0.ɵɵtext(16, "Staff / admin account ID");
    i0.ɵɵelementStart(17, "ejs-textbox", 15);
    i0.ɵɵtwoWayListener("ngModelChange", function IncidentDetailComponent_Conditional_0_Conditional_53_Template_ejs_textbox_ngModelChange_17_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.assignee, $event) || (ctx_r1.assignee = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("input", function IncidentDetailComponent_Conditional_0_Conditional_53_Template_ejs_textbox_input_17_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.verifiedAssignee.set(null)); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "button", 3);
    i0.ɵɵlistener("click", function IncidentDetailComponent_Conditional_0_Conditional_53_Template_button_click_18_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.lookup()); });
    i0.ɵɵtext(19, "Check account");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "button", 3);
    i0.ɵɵlistener("click", function IncidentDetailComponent_Conditional_0_Conditional_53_Template_button_click_20_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.lookup(true)); });
    i0.ɵɵtext(21, "Use my account");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "button", 14);
    i0.ɵɵlistener("click", function IncidentDetailComponent_Conditional_0_Conditional_53_Template_button_click_22_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.save("assign", ctx_r1.assignee)); });
    i0.ɵɵtext(23, "Assign");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "button", 3);
    i0.ɵɵlistener("click", function IncidentDetailComponent_Conditional_0_Conditional_53_Template_button_click_24_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.save("assign", "")); });
    i0.ɵɵtext(25, "Unassign");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(26, IncidentDetailComponent_Conditional_0_Conditional_53_Conditional_26_Template, 2, 1, "p", 10);
    i0.ɵɵelementStart(27, "label");
    i0.ɵɵtext(28, "Internal operational note");
    i0.ɵɵelementStart(29, "ejs-textbox", 16);
    i0.ɵɵtwoWayListener("ngModelChange", function IncidentDetailComponent_Conditional_0_Conditional_53_Template_ejs_textbox_ngModelChange_29_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.note, $event) || (ctx_r1.note = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "p");
    i0.ɵɵtext(31);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "button", 14);
    i0.ɵɵlistener("click", function IncidentDetailComponent_Conditional_0_Conditional_53_Template_button_click_32_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.save("note", ctx_r1.note)); });
    i0.ɵɵtext(33, "Add note");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    let tmp_18_0;
    const item_r3 = i0.ɵɵnextContext();
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(item_r3.is_manual ? 3 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.status);
    i0.ɵɵproperty("dataSource", ctx_r1.statuses)("enabled", !ctx_r1.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy() || ctx_r1.status === item_r3.status);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy() || item_r3.status !== "Open");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy() || item_r3.status === "Resolved" || item_r3.status === "Closed");
    i0.ɵɵadvance(5);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.assignee);
    i0.ɵɵproperty("enabled", !ctx_r1.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy() || !ctx_r1.assignee.trim());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy() || ctx_r1.verifiedAssignee()?.account_id !== ctx_r1.assignee);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy() || !item_r3.assigned_to);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional((tmp_18_0 = ctx_r1.verifiedAssignee()) ? 26 : -1, tmp_18_0);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.note);
    i0.ɵɵproperty("multiline", true)("enabled", !ctx_r1.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", ctx_r1.note.length, " / 4000 characters. Notes are visible only to Operations users.");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy() || !ctx_r1.note.trim() || ctx_r1.note.trim().length > 4000);
} }
function IncidentDetailComponent_Conditional_0_Conditional_54_ng_template_3_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div")(1, "dt");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "dd");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const entry_r6 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(entry_r6.key);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(entry_r6.value);
} }
function IncidentDetailComponent_Conditional_0_Conditional_54_ng_template_3_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 21);
    i0.ɵɵtext(1, "Open runbook");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r3 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("href", item_r3.runbook_url, i0.ɵɵsanitizeUrl);
} }
function IncidentDetailComponent_Conditional_0_Conditional_54_ng_template_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "dl", 20);
    i0.ɵɵrepeaterCreate(1, IncidentDetailComponent_Conditional_0_Conditional_54_ng_template_3_For_2_Template, 5, 2, "div", null, _forTrack0);
    i0.ɵɵpipe(3, "keyvalue");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(6, IncidentDetailComponent_Conditional_0_Conditional_54_ng_template_3_Conditional_6_Template, 2, 1, "a", 21);
} if (rf & 2) {
    const item_r3 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(i0.ɵɵpipeBind1(3, 2, item_r3.diagnostics));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("Correlation key: ", item_r3.incident_id);
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r3.runbook_url ? 6 : -1);
} }
function IncidentDetailComponent_Conditional_0_Conditional_54_ng_template_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Sanitized classified event fields supplied by the listener.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "pre");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "json");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r3 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 1, item_r3.event_data));
} }
function IncidentDetailComponent_Conditional_0_Conditional_54_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-accordion")(1, "e-accordionitems")(2, "e-accordionitem", 18);
    i0.ɵɵtemplate(3, IncidentDetailComponent_Conditional_0_Conditional_54_ng_template_3_Template, 7, 4, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "e-accordionitem", 19);
    i0.ɵɵtemplate(6, IncidentDetailComponent_Conditional_0_Conditional_54_ng_template_6_Template, 5, 3, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()();
} }
function IncidentDetailComponent_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 1)(1, "div", 2)(2, "button", 3);
    i0.ɵɵlistener("click", function IncidentDetailComponent_Conditional_0_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.back()); });
    i0.ɵɵtext(3, "Back to cases");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 3);
    i0.ɵɵlistener("click", function IncidentDetailComponent_Conditional_0_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.refresh()); });
    i0.ɵɵtext(5, "Refresh details");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "h2");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "p");
    i0.ɵɵtext(9);
    i0.ɵɵelementStart(10, "span", 4);
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(13, IncidentDetailComponent_Conditional_0_Conditional_13_Template, 2, 1, "p", 5);
    i0.ɵɵconditionalCreate(14, IncidentDetailComponent_Conditional_0_Conditional_14_Template, 2, 1, "p", 6);
    i0.ɵɵconditionalCreate(15, IncidentDetailComponent_Conditional_0_Conditional_15_Template, 2, 1, "p", 7);
    i0.ɵɵconditionalCreate(16, IncidentDetailComponent_Conditional_0_Conditional_16_Template, 2, 1, "a", 8);
    i0.ɵɵelementStart(17, "dl", 9)(18, "div")(19, "dt");
    i0.ɵɵtext(20, "Organization");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "dd");
    i0.ɵɵtext(22);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(23, "div")(24, "dt");
    i0.ɵɵtext(25, "Service / component");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "dd");
    i0.ɵɵtext(27);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(28, "div")(29, "dt");
    i0.ɵɵtext(30, "Source / Runway");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(31, "dd");
    i0.ɵɵtext(32);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(33, IncidentDetailComponent_Conditional_0_Conditional_33_Template, 17, 11);
    i0.ɵɵelementStart(34, "div")(35, "dt");
    i0.ɵɵtext(36, "Created (UTC)");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(37, "dd");
    i0.ɵɵtext(38);
    i0.ɵɵpipe(39, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(40, "div")(41, "dt");
    i0.ɵɵtext(42, "Assignee");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(43, "dd");
    i0.ɵɵtext(44);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(45, "div")(46, "dt");
    i0.ɵɵtext(47, "Owning team");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(48, "dd");
    i0.ɵɵtext(49);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(50, IncidentDetailComponent_Conditional_0_Conditional_50_Template, 5, 1, "div");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(51, IncidentDetailComponent_Conditional_0_Conditional_51_Template, 2, 0, "p");
    i0.ɵɵconditionalCreate(52, IncidentDetailComponent_Conditional_0_Conditional_52_Template, 2, 0, "p", 10)(53, IncidentDetailComponent_Conditional_0_Conditional_53_Template, 34, 19, "div", 11);
    i0.ɵɵconditionalCreate(54, IncidentDetailComponent_Conditional_0_Conditional_54_Template, 8, 0, "ejs-accordion");
    i0.ɵɵelement(55, "app-incident-activity", 12);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r3 = ctx;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵattribute("aria-busy", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(item_r3.title || item_r3.incident_number);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", item_r3.incident_number, " \u00B7 ");
    i0.ɵɵadvance();
    i0.ɵɵattribute("data-severity", item_r3.severity);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(item_r3.severity);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" \u00B7 ", item_r3.status);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.error() ? 13 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.success() ? 14 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r3.description ? 15 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.relatedLink(item_r3).length ? 16 : -1);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(item_r3.organization_name);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate2("", item_r3.service, " / ", item_r3.component);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate2("", item_r3.source, " / ", item_r3.runway || item_r3.environment);
    i0.ɵɵadvance();
    i0.ɵɵconditional(!item_r3.is_manual ? 33 : -1);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind3(39, 27, item_r3.created_at, "MMM d, y HH:mm:ss", "UTC"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(item_r3.assigned_to || "Unassigned");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(item_r3.owner);
    i0.ɵɵadvance();
    i0.ɵɵconditional(!item_r3.is_manual ? 50 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(!item_r3.is_manual ? 51 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r3.is_historical ? 52 : 53);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(!item_r3.is_manual ? 54 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("incidentId", item_r3.incident_id)("revision", item_r3.version);
} }
export class IncidentDetailComponent {
    incident;
    closed = new EventEmitter();
    service = inject(SupportService);
    destroyed = false;
    current = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "current" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    success = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "success" }] : /* istanbul ignore next */ []));
    statuses = SUPPORT_STATUSES;
    verifiedAssignee = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "verifiedAssignee" }] : /* istanbul ignore next */ []));
    severity = '';
    severities = ['critical', 'error', 'warning', 'info'];
    status = '';
    assignee = '';
    note = '';
    ngOnChanges() { this.accept(this.incident); }
    ngOnDestroy() { this.destroyed = true; }
    accept(incident) {
        this.current.set(incident);
        this.severity = incident.severity;
        this.status = incident.status;
        this.assignee = incident.assigned_to;
        this.verifiedAssignee.set(null);
    }
    async refresh() {
        if (this.busy())
            return;
        this.busy.set(true);
        this.error.set('');
        this.success.set('');
        try {
            const incident = await this.service.detail(this.incident.incident_id, this.incident.generation);
            if (!this.destroyed)
                this.accept(incident);
        }
        catch (error) {
            if (!this.destroyed)
                this.error.set(supportError(error));
        }
        finally {
            if (!this.destroyed)
                this.busy.set(false);
        }
    }
    async lookup(self = false) {
        if (this.busy())
            return;
        this.busy.set(true);
        this.error.set('');
        this.verifiedAssignee.set(null);
        try {
            const assignee = await this.service.assignee(self ? '' : this.assignee.trim());
            if (!this.destroyed) {
                this.assignee = assignee.account_id;
                this.verifiedAssignee.set(assignee);
            }
        }
        catch (error) {
            if (!this.destroyed)
                this.error.set(supportError(error));
        }
        finally {
            if (!this.destroyed)
                this.busy.set(false);
        }
    }
    async save(action, value) {
        const incident = this.current();
        if (!incident || this.busy())
            return;
        if (action === 'note' && (!value.trim() || value.trim().length > 4000)) {
            this.error.set('Enter an internal note of 1–4000 characters.');
            return;
        }
        if (action === 'status' && (value === 'Resolved' || value === 'Closed') &&
            !(await confirmAction(incident.is_manual ? `${value} this support case?` : `${value === 'Resolved' ? 'Resolve' : 'Close'} this incident? Resolution stops listener notifications until a new occurrence opens another generation.`)))
            return;
        this.busy.set(true);
        this.error.set('');
        this.success.set('');
        try {
            const updated = await this.service.update(incident, action, value);
            if (this.destroyed)
                return;
            this.accept(updated);
            if (action === 'note')
                this.note = '';
            this.success.set('Incident updated. The activity index may take a moment to refresh.');
        }
        catch (error) {
            if (!this.destroyed)
                this.error.set(supportError(error));
        }
        finally {
            if (!this.destroyed)
                this.busy.set(false);
        }
    }
    relatedLink(item) {
        const paths = { campaign: 'campaigns', event: 'events', raffle: 'raffles', auction: 'auctions', store: 'stores', class: 'classes' };
        if (!item.channel || !paths[item.channel] || !item.organization_id || !item.record_id)
            return [];
        return item.channel === 'campaign'
            ? ['/operations/campaigns', item.organization_id, item.record_type === 'general_fund' ? 'general_fund' : 'campaign', item.record_id, 'edit']
            : ['/operations/' + paths[item.channel], item.organization_id, item.record_id, 'edit'];
    }
    async back() {
        if (this.busy())
            return;
        if (this.note.trim() && !(await confirmAction('Discard the unsaved internal note?')))
            return;
        this.closed.emit();
    }
    static ɵfac = function IncidentDetailComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || IncidentDetailComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IncidentDetailComponent, selectors: [["app-incident-detail"]], inputs: { incident: "incident" }, outputs: { closed: "closed" }, features: [i0.ɵɵNgOnChangesFeature], decls: 1, vars: 1, consts: [["content", ""], [1, "support-detail"], [1, "support-actions"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", 3, "click", "disabled"], [1, "support-severity"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "status", 1, "alert", "alert-success"], [1, "platform-support-note"], ["ejs-button", "", 1, "btn", "custom-btn", "greenBtn", 3, "routerLink"], [1, "platform-panel", "support-context"], ["role", "status"], [1, "platform-panel", "support-edit"], [3, "incidentId", "revision"], [3, "ngModelChange", "ngModel", "dataSource", "enabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", 3, "click", "disabled"], ["placeholder", "Account ID", 3, "ngModelChange", "input", "ngModel", "enabled"], ["placeholder", "Investigation findings and next steps. Do not include secrets or credentials.", 3, "ngModelChange", "ngModel", "multiline", "enabled"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], ["header", "Technical details"], ["header", "View event data"], [1, "support-context"], ["target", "_blank", "rel", "noopener noreferrer", 3, "href"]], template: function IncidentDetailComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵconditionalCreate(0, IncidentDetailComponent_Conditional_0_Template, 56, 31, "section", 1);
        } if (rf & 2) {
            let tmp_0_0;
            i0.ɵɵconditional((tmp_0_0 = ctx.current()) ? 0 : -1, tmp_0_0);
        } }, dependencies: [RouterLink, FormsModule, i1.NgControlStatus, i1.NgModel, ButtonModule, i2.ButtonComponent, DropDownListModule, i3.DropDownListComponent, TextBoxModule, i4.TextBoxComponent, AccordionModule, i5.AccordionComponent, i5.AccordionItemDirective, i5.AccordionItemsDirective, IncidentActivityComponent, DatePipe, JsonPipe, KeyValuePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IncidentDetailComponent, [{
        type: Component,
        args: [{ selector: 'app-incident-detail', imports: [RouterLink, DatePipe, JsonPipe, KeyValuePipe, FormsModule, ButtonModule, DropDownListModule, TextBoxModule, AccordionModule, IncidentActivityComponent], template: "@if (current(); as item) {\r\n  <section class=\"support-detail\" [attr.aria-busy]=\"busy()\">\r\n    <div class=\"support-actions\">\r\n      <button ejs-button type=\"button\" class=\"btn custom-btn lightBtn\" (click)=\"back()\" [disabled]=\"busy()\">Back to cases</button>\r\n      <button ejs-button type=\"button\" class=\"btn custom-btn lightBtn\" (click)=\"refresh()\" [disabled]=\"busy()\">Refresh details</button>\r\n    </div>\r\n    <h2>{{ item.title || item.incident_number }}</h2>\r\n    <p>{{ item.incident_number }} \u00B7 <span class=\"support-severity\" [attr.data-severity]=\"item.severity\">{{ item.severity }}</span> \u00B7 {{ item.status }}</p>\r\n    @if (error()) { <p role=\"alert\" class=\"alert alert-danger\">{{ error() }}</p> }\r\n    @if (success()) { <p role=\"status\" class=\"alert alert-success\">{{ success() }}</p> }\r\n    @if (item.description) { <p class=\"platform-support-note\">{{ item.description }}</p> }\r\n    @if (relatedLink(item).length) { <a ejs-button class=\"btn custom-btn greenBtn\" [routerLink]=\"relatedLink(item)\">Open Related Record</a> }\r\n    <dl class=\"platform-panel support-context\">\r\n      <div><dt>Organization</dt><dd>{{ item.organization_name }}</dd></div>\r\n      <div><dt>Service / component</dt><dd>{{ item.service }} / {{ item.component }}</dd></div>\r\n      <div><dt>Source / Runway</dt><dd>{{ item.source }} / {{ item.runway || item.environment }}</dd></div>\r\n      @if (!item.is_manual) {\r\n      <div><dt>First detected (UTC)</dt><dd>{{ item.first_seen | date:'MMM d, y HH:mm:ss':'UTC' }}</dd></div>\r\n      <div><dt>Last detected (UTC)</dt><dd>{{ item.last_seen | date:'MMM d, y HH:mm:ss':'UTC' }}</dd></div>\r\n      <div><dt>Occurrences</dt><dd>{{ item.occurrences }}</dd></div>\r\n      }\r\n      <div><dt>Created (UTC)</dt><dd>{{ item.created_at | date:'MMM d, y HH:mm:ss':'UTC' }}</dd></div>\r\n      <div><dt>Assignee</dt><dd>{{ item.assigned_to || 'Unassigned' }}</dd></div>\r\n      <div><dt>Owning team</dt><dd>{{ item.owner }}</dd></div>\r\n      @if (!item.is_manual) { <div><dt>Listener state</dt><dd>{{ item.listener_status }}</dd></div> }\r\n    </dl>\r\n    @if (!item.is_manual) { <p>The listener reports failures only. Monitoring is an operator workflow state; it does not confirm automatic recovery.</p> }\r\n    @if (item.is_historical) { <p role=\"status\">Previous generation: read-only. New occurrences are tracked in the current generation.</p> } @else {\r\n    <div class=\"platform-panel support-edit\">\r\n      <h3>Manage case</h3>\r\n      @if (item.is_manual) {\r\n        <div class=\"support-actions\"><label>Severity<ejs-dropdownlist [(ngModel)]=\"severity\" [dataSource]=\"severities\" [enabled]=\"!busy()\" /></label><button ejs-button type=\"button\" [disabled]=\"busy() || severity === item.severity\" (click)=\"save('severity', severity)\">Update severity</button></div>\r\n      }\r\n      <div class=\"support-actions\">\r\n        <label>Workflow status<ejs-dropdownlist [(ngModel)]=\"status\" [dataSource]=\"statuses\" [enabled]=\"!busy()\" /></label>\r\n        <button ejs-button type=\"button\" class=\"btn custom-btn\" [disabled]=\"busy() || status === item.status\" (click)=\"save('status', status)\">Update status</button>\r\n        <button ejs-button type=\"button\" class=\"btn custom-btn lightBtn\" [disabled]=\"busy() || item.status !== 'Open'\" (click)=\"save('status', 'Acknowledged')\">Acknowledge</button>\r\n        <button ejs-button type=\"button\" class=\"btn custom-btn lightBtn\" [disabled]=\"busy() || item.status === 'Resolved' || item.status === 'Closed'\" (click)=\"save('status', 'Resolved')\">Resolve case</button>\r\n      </div>\r\n      <div class=\"support-actions\">\r\n        <label>Staff / admin account ID<ejs-textbox [(ngModel)]=\"assignee\" [enabled]=\"!busy()\" placeholder=\"Account ID\" (input)=\"verifiedAssignee.set(null)\" /></label>\r\n        <button ejs-button type=\"button\" class=\"btn custom-btn lightBtn\" [disabled]=\"busy() || !assignee.trim()\" (click)=\"lookup()\">Check account</button>\r\n        <button ejs-button type=\"button\" class=\"btn custom-btn lightBtn\" [disabled]=\"busy()\" (click)=\"lookup(true)\">Use my account</button>\r\n        <button ejs-button type=\"button\" class=\"btn custom-btn\" [disabled]=\"busy() || verifiedAssignee()?.account_id !== assignee\" (click)=\"save('assign', assignee)\">Assign</button>\r\n        <button ejs-button type=\"button\" class=\"btn custom-btn lightBtn\" [disabled]=\"busy() || !item.assigned_to\" (click)=\"save('assign', '')\">Unassign</button>\r\n      </div>\r\n      @if (verifiedAssignee(); as account) { <p role=\"status\">Eligible Operations account: {{ account.name }}</p> }\r\n      <label>Internal operational note<ejs-textbox [(ngModel)]=\"note\" [multiline]=\"true\" [enabled]=\"!busy()\" placeholder=\"Investigation findings and next steps. Do not include secrets or credentials.\" /></label>\r\n      <p>{{ note.length }} / 4000 characters. Notes are visible only to Operations users.</p>\r\n      <button ejs-button type=\"button\" class=\"btn custom-btn\" [disabled]=\"busy() || !note.trim() || note.trim().length > 4000\" (click)=\"save('note', note)\">Add note</button>\r\n    </div>\r\n    }\r\n    @if (!item.is_manual) {\r\n    <ejs-accordion>\r\n      <e-accordionitems>\r\n        <e-accordionitem header=\"Technical details\"><ng-template #content><dl class=\"support-context\">@for (entry of item.diagnostics | keyvalue; track entry.key) { <div><dt>{{ entry.key }}</dt><dd>{{ entry.value }}</dd></div> }</dl><p>Correlation key: {{ item.incident_id }}</p>@if (item.runbook_url) { <a [href]=\"item.runbook_url\" target=\"_blank\" rel=\"noopener noreferrer\">Open runbook</a> }</ng-template></e-accordionitem>\r\n        <e-accordionitem header=\"View event data\"><ng-template #content><p>Sanitized classified event fields supplied by the listener.</p><pre>{{ item.event_data | json }}</pre></ng-template></e-accordionitem>\r\n      </e-accordionitems>\r\n    </ejs-accordion>\r\n    }\r\n    <app-incident-activity [incidentId]=\"item.incident_id\" [revision]=\"item.version\" />\r\n  </section>\r\n}\r\n" }]
    }], null, { incident: [{
            type: Input,
            args: [{ required: true }]
        }], closed: [{
            type: Output
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IncidentDetailComponent, { className: "IncidentDetailComponent", filePath: "src/app/features/operations/support/incident-detail.component.ts", lineNumber: 20 }); })();
