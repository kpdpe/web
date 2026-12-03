import { Component, DestroyRef, computed, inject, signal, } from "@angular/core";
import { organizationTimeZone, smsScheduledUtc, smsDisplayTime, smsPickerTime, } from "./sms-time";
import { JsonPipe } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { firstValueFrom } from "rxjs";
import { ButtonModule, SwitchModule } from "@syncfusion/ej2-angular-buttons";
import { DateTimePickerModule } from "@syncfusion/ej2-angular-calendars";
import { DropDownListModule, MultiSelectModule, } from "@syncfusion/ej2-angular-dropdowns";
import { GridModule, PageService, SortService, } from "@syncfusion/ej2-angular-grids";
import { TextBoxModule } from "@syncfusion/ej2-angular-inputs";
import { TabModule, } from "@syncfusion/ej2-angular-navigations";
import { DialogModule } from "@syncfusion/ej2-angular-popups";
import { AuthSessionService, organizationIdFor, } from "../../core/auth/auth-session.service";
import { confirmAction } from "../../shared/ui/confirm-action";
import { compareGridDates } from "../../shared/ui/grid-date-sort";
import { CrmService, arrayFromApi, objectFromApi } from "./crm.service";
import { CrmOutreachService } from "./crm-outreach.service";
import { SmsTemplatesComponent } from "./sms-templates.component";
import { readSmsTemplates, writeSmsTemplates, } from "./sms-template.model";
import { smsAudience, smsContactId, smsContactName, smsPhone, smsExclusion, smsOptedOut, smsPayload, normalizeSmsMessage, smsSegmentInfo, } from "./sms-campaign.model";
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-calendars";
import * as i4 from "@syncfusion/ej2-angular-dropdowns";
import * as i5 from "@syncfusion/ej2-angular-grids";
import * as i6 from "@syncfusion/ej2-angular-inputs";
import * as i7 from "@syncfusion/ej2-angular-navigations";
import * as i8 from "@syncfusion/ej2-angular-popups";
const _c0 = a0 => ({ text: a0, iconCss: "bi bi-calendar-event" });
const _c1 = a0 => ({ text: a0, iconCss: "bi bi-send" });
const _c2 = () => ({ maxlength: "1600", rows: "6" });
const _forTrack0 = ($index, $item) => $item.value;
function SmsCampaignsComponent_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 9);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function SmsCampaignsComponent_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 10);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.notice());
} }
function SmsCampaignsComponent_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 11);
    i0.ɵɵtext(1, "Loading SMS contacts, groups, and messages\u2026");
    i0.ɵɵelementEnd();
} }
function SmsCampaignsComponent_Conditional_15_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-sms-templates", 16);
    i0.ɵɵlistener("useTemplate", function SmsCampaignsComponent_Conditional_15_Template_app_sms_templates_useTemplate_0_listener($event) { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.useTemplate($event)); });
    i0.ɵɵelementEnd();
} }
function SmsCampaignsComponent_Conditional_16_Conditional_4_Conditional_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 11);
    i0.ɵɵtext(1, "Loading audience\u2026");
    i0.ɵɵelementEnd();
} }
function SmsCampaignsComponent_Conditional_16_Conditional_4_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "p", 43);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 44);
    i0.ɵɵlistener("click", function SmsCampaignsComponent_Conditional_16_Conditional_4_Conditional_18_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.updateAudience()); });
    i0.ɵɵtext(3, " Retry Audience ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.audienceError());
} }
function SmsCampaignsComponent_Conditional_16_Conditional_4_For_25_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 20);
    i0.ɵɵlistener("click", function SmsCampaignsComponent_Conditional_16_Conditional_4_For_25_Conditional_5_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r8); const contact_r7 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.consent(contact_r7, !!ctx_r0.exclusion(contact_r7))); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const contact_r7 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.exclusion(contact_r7) ? ctx_r0.optedOut(contact_r7) ? "Clear Opt-Out / Record Consent" : "Record Opt-In" : "Record Opt-Out", " ");
} }
function SmsCampaignsComponent_Conditional_16_Conditional_4_For_25_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 28)(1, "button", 45);
    i0.ɵɵlistener("click", function SmsCampaignsComponent_Conditional_16_Conditional_4_For_25_Template_button_click_1_listener() { const contact_r7 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.showHistory(contact_r7)); });
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(5, SmsCampaignsComponent_Conditional_16_Conditional_4_For_25_Conditional_5_Template, 2, 2, "button", 39);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const contact_r7 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.contactName(contact_r7), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2(" ", ctx_r0.phone(contact_r7) || "No mobile number", " \u00B7 ", ctx_r0.exclusion(contact_r7) || "Eligible to receive SMS", " ");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.phone(contact_r7) ? 5 : -1);
} }
function SmsCampaignsComponent_Conditional_16_Conditional_4_For_51_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 20);
    i0.ɵɵlistener("click", function SmsCampaignsComponent_Conditional_16_Conditional_4_For_51_Template_button_click_0_listener() { const token_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.body = ctx_r0.body + token_r10.value); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const token_r10 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" + ", token_r10.label, " ");
} }
function SmsCampaignsComponent_Conditional_16_Conditional_4_Conditional_57_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label", 46);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "ejs-datetimepicker", 47);
    i0.ɵɵtwoWayListener("ngModelChange", function SmsCampaignsComponent_Conditional_16_Conditional_4_Conditional_57_Template_ejs_datetimepicker_ngModelChange_2_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(3); i0.ɵɵtwoWayBindingSet(ctx_r0.scheduledAt, $event) || (ctx_r0.scheduledAt = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Delivery date and time (", ctx_r0.timeZone() || "organization time zone unavailable", ")");
    i0.ɵɵadvance();
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.scheduledAt);
    i0.ɵɵproperty("enabled", !ctx_r0.busy());
    i0.ɵɵcontrol();
} }
function SmsCampaignsComponent_Conditional_16_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 19)(1, "h3");
    i0.ɵɵtext(2, "Compose SMS Message");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 20);
    i0.ɵɵlistener("click", function SmsCampaignsComponent_Conditional_16_Conditional_4_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.switchTab("scheduled")); });
    i0.ɵɵtext(4, " Close Composer ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "div", 21)(6, "section", 22)(7, "h3");
    i0.ɵɵtext(8, "1. Select Audience");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "label", 23);
    i0.ɵɵtext(10, "CRM Contact Groups");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "ejs-multiselect", 24);
    i0.ɵɵtwoWayListener("ngModelChange", function SmsCampaignsComponent_Conditional_16_Conditional_4_Template_ejs_multiselect_ngModelChange_11_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r0.selectedGroupIds, $event) || (ctx_r0.selectedGroupIds = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function SmsCampaignsComponent_Conditional_16_Conditional_4_Template_ejs_multiselect_ngModelChange_11_listener() { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.updateAudience()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(12, "label", 25);
    i0.ɵɵtext(13, "Individual CRM Contacts");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "ejs-multiselect", 26);
    i0.ɵɵtwoWayListener("ngModelChange", function SmsCampaignsComponent_Conditional_16_Conditional_4_Template_ejs_multiselect_ngModelChange_14_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r0.selectedContactIds, $event) || (ctx_r0.selectedContactIds = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function SmsCampaignsComponent_Conditional_16_Conditional_4_Template_ejs_multiselect_ngModelChange_14_listener() { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.updateAudience()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(15, "p");
    i0.ɵɵtext(16, " Contacts from selected groups and direct picks are automatically de-duplicated. ");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(17, SmsCampaignsComponent_Conditional_16_Conditional_4_Conditional_17_Template, 2, 0, "p", 11);
    i0.ɵɵconditionalCreate(18, SmsCampaignsComponent_Conditional_16_Conditional_4_Conditional_18_Template, 4, 1);
    i0.ɵɵelementStart(19, "h4");
    i0.ɵɵtext(20, "Audience Breakdown");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "p");
    i0.ɵɵtext(22);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "div", 27);
    i0.ɵɵrepeaterCreate(24, SmsCampaignsComponent_Conditional_16_Conditional_4_For_25_Template, 6, 4, "article", 28, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(26, "section", 22)(27, "h3");
    i0.ɵɵtext(28, "2. Message & Delivery");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "label", 29);
    i0.ɵɵtext(30, "Sender / Outreach Source");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(31, "ejs-dropdownlist", 30);
    i0.ɵɵtwoWayListener("ngModelChange", function SmsCampaignsComponent_Conditional_16_Conditional_4_Template_ejs_dropdownlist_ngModelChange_31_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r0.sender, $event) || (ctx_r0.sender = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(32, "small");
    i0.ɵɵtext(33, "The source labels this outreach locally; the API chooses the verified sending number.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "label", 31);
    i0.ɵɵtext(35, "Organization name for personalization");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(36, "ejs-textbox", 32);
    i0.ɵɵtwoWayListener("ngModelChange", function SmsCampaignsComponent_Conditional_16_Conditional_4_Template_ejs_textbox_ngModelChange_36_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r0.organizationName, $event) || (ctx_r0.organizationName = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(37, "div", 33)(38, "label", 34);
    i0.ɵɵtext(39, "Start from Reusable Template");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(40, "button", 20);
    i0.ɵɵlistener("click", function SmsCampaignsComponent_Conditional_16_Conditional_4_Template_button_click_40_listener() { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.switchTab("templates")); });
    i0.ɵɵtext(41, " Manage Templates ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(42, "ejs-dropdownlist", 35);
    i0.ɵɵlistener("change", function SmsCampaignsComponent_Conditional_16_Conditional_4_Template_ejs_dropdownlist_change_42_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.body = $event.value || ctx_r0.body); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(43, "div", 33)(44, "label", 36);
    i0.ɵɵtext(45, "SMS Message Body");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(46, "button", 20);
    i0.ɵɵlistener("click", function SmsCampaignsComponent_Conditional_16_Conditional_4_Template_button_click_46_listener() { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.saveTemplateDialog.set(true)); });
    i0.ɵɵtext(47, " Save as Template ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(48, "ejs-textbox", 37);
    i0.ɵɵtwoWayListener("ngModelChange", function SmsCampaignsComponent_Conditional_16_Conditional_4_Template_ejs_textbox_ngModelChange_48_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r0.body, $event) || (ctx_r0.body = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(49, "div", 38);
    i0.ɵɵrepeaterCreate(50, SmsCampaignsComponent_Conditional_16_Conditional_4_For_51_Template, 2, 2, "button", 39, _forTrack0);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(52, "p");
    i0.ɵɵtext(53);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(54, "label", 40);
    i0.ɵɵtext(55, "Schedule delivery");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(56, "ejs-switch", 41);
    i0.ɵɵtwoWayListener("ngModelChange", function SmsCampaignsComponent_Conditional_16_Conditional_4_Template_ejs_switch_ngModelChange_56_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r0.schedule, $event) || (ctx_r0.schedule = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(57, SmsCampaignsComponent_Conditional_16_Conditional_4_Conditional_57_Template, 3, 3);
    i0.ɵɵelementStart(58, "p");
    i0.ɵɵtext(59, " Only contacts with explicit consent receive SMS. Replace any [Link] placeholder before sending. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(60, "button", 42);
    i0.ɵɵlistener("click", function SmsCampaignsComponent_Conditional_16_Conditional_4_Template_button_click_60_listener() { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.send()); });
    i0.ɵɵtext(61);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("dataSource", ctx_r0.groups)("fields", ctx_r0.fields);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.selectedGroupIds);
    i0.ɵɵproperty("enabled", !ctx_r0.busy() && !ctx_r0.loading());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.contacts)("fields", ctx_r0.fields);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.selectedContactIds);
    i0.ɵɵproperty("enabled", !ctx_r0.busy() && !ctx_r0.loading());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r0.audienceLoading() ? 17 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.audienceError() ? 18 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate3(" ", ctx_r0.audience().length, " selected \u00B7 ", ctx_r0.eligible().length, " eligible \u00B7 ", ctx_r0.excluded().length, " excluded ");
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.audience());
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("dataSource", ctx_r0.senders);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.sender);
    i0.ɵɵproperty("enabled", !ctx_r0.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(5);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.organizationName);
    i0.ɵɵproperty("enabled", !ctx_r0.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r0.templates)("fields", ctx_r0.templateFields)("enabled", !ctx_r0.busy());
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("disabled", ctx_r0.busy() || !ctx_r0.body.trim());
    i0.ɵɵadvance(2);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.body);
    i0.ɵɵproperty("multiline", true)("enabled", !ctx_r0.busy())("htmlAttributes", i0.ɵɵpureFunction0(34, _c2));
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.tokens);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.segmentInfo(ctx_r0.body), ". Counts may change after personalization. ");
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.schedule);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.schedule ? 57 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r0.busy() || ctx_r0.audienceLoading() || !!ctx_r0.audienceError() || ctx_r0.loading());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.busy() ? "Please wait\u2026" : ctx_r0.schedule ? "Review & Schedule SMS" : "Review & Send SMS", " ");
} }
function SmsCampaignsComponent_Conditional_16_Conditional_5_Conditional_7_ng_template_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const row_r13 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵtextInterpolate(ctx_r0.displayTime(row_r13.scheduledDate, ctx_r0.timeZone()));
} }
function SmsCampaignsComponent_Conditional_16_Conditional_5_Conditional_7_ng_template_11_Template(rf, ctx) { if (rf & 1) {
    const _r14 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 60)(1, "button", 61);
    i0.ɵɵlistener("click", function SmsCampaignsComponent_Conditional_16_Conditional_5_Conditional_7_ng_template_11_Template_button_click_1_listener() { const row_r15 = i0.ɵɵrestoreView(_r14).$implicit; const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.showDetails(row_r15)); });
    i0.ɵɵelement(2, "i", 62);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 63);
    i0.ɵɵlistener("click", function SmsCampaignsComponent_Conditional_16_Conditional_5_Conditional_7_ng_template_11_Template_button_click_3_listener() { const row_r15 = i0.ɵɵrestoreView(_r14).$implicit; const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.openReschedule(row_r15)); });
    i0.ɵɵelement(4, "i", 64);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 65);
    i0.ɵɵlistener("click", function SmsCampaignsComponent_Conditional_16_Conditional_5_Conditional_7_ng_template_11_Template_button_click_5_listener() { const row_r15 = i0.ɵɵrestoreView(_r14).$implicit; const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.cancel(row_r15)); });
    i0.ɵɵelement(6, "i", 66);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
} }
function SmsCampaignsComponent_Conditional_16_Conditional_5_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-grid", 53, 0)(2, "e-columns")(3, "e-column", 54);
    i0.ɵɵtemplate(4, SmsCampaignsComponent_Conditional_16_Conditional_5_Conditional_7_ng_template_4_Template, 1, 1, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(6, "e-column", 55)(7, "e-column", 56)(8, "e-column", 57)(9, "e-column", 58);
    i0.ɵɵelementStart(10, "e-column", 59);
    i0.ɵɵtemplate(11, SmsCampaignsComponent_Conditional_16_Conditional_5_Conditional_7_ng_template_11_Template, 7, 2, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const scheduledGrid_r16 = i0.ɵɵreference(1);
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("dataSource", ctx_r0.rows())("allowPaging", true)("allowSorting", true)("pageSettings", ctx_r0.pageSettings)("sortSettings", ctx_r0.scheduledSort);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(scheduledGrid_r16, "scheduledDate"));
} }
function SmsCampaignsComponent_Conditional_16_Conditional_5_Conditional_8_ng_template_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const row_r17 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵtextInterpolate(ctx_r0.displayTime(row_r17.sentDate, ctx_r0.timeZone()));
} }
function SmsCampaignsComponent_Conditional_16_Conditional_5_Conditional_8_ng_template_13_Template(rf, ctx) { if (rf & 1) {
    const _r18 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 45);
    i0.ɵɵlistener("click", function SmsCampaignsComponent_Conditional_16_Conditional_5_Conditional_8_ng_template_13_Template_button_click_0_listener() { const row_r19 = i0.ɵɵrestoreView(_r18).$implicit; const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.showDetails(row_r19)); });
    i0.ɵɵtext(1, " Details ");
    i0.ɵɵelementEnd();
} }
function SmsCampaignsComponent_Conditional_16_Conditional_5_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-grid", 53, 2)(2, "e-columns")(3, "e-column", 67);
    i0.ɵɵtemplate(4, SmsCampaignsComponent_Conditional_16_Conditional_5_Conditional_8_ng_template_4_Template, 1, 1, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(6, "e-column", 55)(7, "e-column", 56)(8, "e-column", 58)(9, "e-column", 68)(10, "e-column", 69)(11, "e-column", 70);
    i0.ɵɵelementStart(12, "e-column", 71);
    i0.ɵɵtemplate(13, SmsCampaignsComponent_Conditional_16_Conditional_5_Conditional_8_ng_template_13_Template, 2, 0, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const sentGrid_r20 = i0.ɵɵreference(1);
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("dataSource", ctx_r0.rows())("allowPaging", true)("allowSorting", true)("pageSettings", ctx_r0.pageSettings)("sortSettings", ctx_r0.sentSort);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(sentGrid_r20, "sentDate"));
} }
function SmsCampaignsComponent_Conditional_16_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 48)(1, "ejs-textbox", 49);
    i0.ɵɵlistener("input", function SmsCampaignsComponent_Conditional_16_Conditional_5_Template_ejs_textbox_input_1_listener($event) { i0.ɵɵrestoreView(_r12); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.search.set($event.value || "")); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "div", 50)(3, "button", 51);
    i0.ɵɵlistener("click", function SmsCampaignsComponent_Conditional_16_Conditional_5_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r12); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.load()); });
    i0.ɵɵtext(4, " Refresh ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 52);
    i0.ɵɵlistener("click", function SmsCampaignsComponent_Conditional_16_Conditional_5_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r12); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.switchTab("compose")); });
    i0.ɵɵtext(6, " + Create New SMS ");
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(7, SmsCampaignsComponent_Conditional_16_Conditional_5_Conditional_7_Template, 13, 6, "ejs-grid", 53)(8, SmsCampaignsComponent_Conditional_16_Conditional_5_Conditional_8_Template, 15, 6, "ejs-grid", 53);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("showClearButton", true)("value", ctx_r0.search());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.loading() || ctx_r0.busy());
    i0.ɵɵadvance(4);
    i0.ɵɵconditional(ctx_r0.view() === "scheduled" ? 7 : 8);
} }
function SmsCampaignsComponent_Conditional_16_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-tab", 17);
    i0.ɵɵlistener("selected", function SmsCampaignsComponent_Conditional_16_Template_ejs_tab_selected_0_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectList($event)); });
    i0.ɵɵelementStart(1, "e-tabitems");
    i0.ɵɵelement(2, "e-tabitem", 18)(3, "e-tabitem", 18);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(4, SmsCampaignsComponent_Conditional_16_Conditional_4_Template, 62, 35)(5, SmsCampaignsComponent_Conditional_16_Conditional_5_Template, 9, 4);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("selectedItem", ctx_r0.view() === "sent" ? 1 : 0);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("header", i0.ɵɵpureFunction1(4, _c0, "Scheduled (" + ctx_r0.scheduled().length + ")"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("header", i0.ɵɵpureFunction1(6, _c1, "Sent (" + ctx_r0.sent().length + ")"));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.view() === "compose" ? 4 : 5);
} }
function SmsCampaignsComponent_Conditional_17_ng_template_1_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 11);
    i0.ɵɵtext(1, "Loading delivery details\u2026");
    i0.ɵɵelementEnd();
} }
function SmsCampaignsComponent_Conditional_17_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, SmsCampaignsComponent_Conditional_17_ng_template_1_Conditional_0_Template, 2, 0, "p", 11);
    i0.ɵɵelementStart(1, "p")(2, "strong");
    i0.ɵɵtext(3, "To:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4);
    i0.ɵɵelementStart(5, "strong");
    i0.ɵɵtext(6, "Status:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "p");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "details")(11, "summary");
    i0.ɵɵtext(12, "Full delivery information");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "pre");
    i0.ɵɵtext(14);
    i0.ɵɵpipe(15, "json");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵconditional(ctx_r0.detailLoading() ? 0 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.detail()?.["to_phone_number"], " \u00B7 ");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.detail()?.["status"], " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.detail()?.["body"]);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(15, 5, ctx_r0.detail()));
} }
function SmsCampaignsComponent_Conditional_17_Template(rf, ctx) { if (rf & 1) {
    const _r21 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 72);
    i0.ɵɵlistener("close", function SmsCampaignsComponent_Conditional_17_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r21); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.detail.set(null)); });
    i0.ɵɵtemplate(1, SmsCampaignsComponent_Conditional_17_ng_template_1_Template, 16, 7, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("visible", true)("isModal", true)("showCloseIcon", true);
} }
function SmsCampaignsComponent_Conditional_18_ng_template_1_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 11);
    i0.ɵɵtext(1, "Loading contact history\u2026");
    i0.ɵɵelementEnd();
} }
function SmsCampaignsComponent_Conditional_18_ng_template_1_ng_template_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const row_r23 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵtextInterpolate(ctx_r0.displayTime(row_r23.sentDate, ctx_r0.timeZone()));
} }
function SmsCampaignsComponent_Conditional_18_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, SmsCampaignsComponent_Conditional_18_ng_template_1_Conditional_0_Template, 2, 0, "p", 11);
    i0.ɵɵelementStart(1, "ejs-grid", 74, 4)(3, "e-columns")(4, "e-column", 75);
    i0.ɵɵtemplate(5, SmsCampaignsComponent_Conditional_18_ng_template_1_ng_template_5_Template, 1, 1, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(7, "e-column", 76)(8, "e-column", 77)(9, "e-column", 78);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const historyGrid_r24 = i0.ɵɵreference(2);
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵconditional(ctx_r0.historyLoading() ? 0 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.history())("allowPaging", true)("allowSorting", true)("sortSettings", ctx_r0.sentSort);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(historyGrid_r24, "sentDate"));
} }
function SmsCampaignsComponent_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    const _r22 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 73);
    i0.ɵɵlistener("close", function SmsCampaignsComponent_Conditional_18_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r22); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.historyContact.set(null)); });
    i0.ɵɵtemplate(1, SmsCampaignsComponent_Conditional_18_ng_template_1_Template, 10, 6, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("header", "SMS History \u2014 " + ctx_r0.contactName(ctx))("visible", true)("isModal", true)("showCloseIcon", true);
} }
function SmsCampaignsComponent_Conditional_19_ng_template_1_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 43);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function SmsCampaignsComponent_Conditional_19_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    const _r26 = i0.ɵɵgetCurrentView();
    i0.ɵɵconditionalCreate(0, SmsCampaignsComponent_Conditional_19_ng_template_1_Conditional_0_Template, 2, 1, "p", 43);
    i0.ɵɵelementStart(1, "label", 80);
    i0.ɵɵtext(2, "Message");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ejs-textbox", 81);
    i0.ɵɵtwoWayListener("ngModelChange", function SmsCampaignsComponent_Conditional_19_ng_template_1_Template_ejs_textbox_ngModelChange_3_listener($event) { i0.ɵɵrestoreView(_r26); const ctx_r0 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r0.rescheduleBody, $event) || (ctx_r0.rescheduleBody = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(4, "label", 82);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "ejs-datetimepicker", 83);
    i0.ɵɵtwoWayListener("ngModelChange", function SmsCampaignsComponent_Conditional_19_ng_template_1_Template_ejs_datetimepicker_ngModelChange_6_listener($event) { i0.ɵɵrestoreView(_r26); const ctx_r0 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r0.rescheduleAt, $event) || (ctx_r0.rescheduleAt = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(7, "div", 84)(8, "button", 20);
    i0.ɵɵlistener("click", function SmsCampaignsComponent_Conditional_19_ng_template_1_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r26); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.rescheduleTarget.set(null)); });
    i0.ɵɵtext(9, " Cancel ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "button", 42);
    i0.ɵɵlistener("click", function SmsCampaignsComponent_Conditional_19_ng_template_1_Template_button_click_10_listener() { i0.ɵɵrestoreView(_r26); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.reschedule()); });
    i0.ɵɵtext(11, " Update Schedule ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵconditional(ctx_r0.error() ? 0 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.rescheduleBody);
    i0.ɵɵproperty("multiline", true)("enabled", !ctx_r0.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Delivery date and time (", ctx_r0.timeZone() || "organization time zone unavailable", ")");
    i0.ɵɵadvance();
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.rescheduleAt);
    i0.ɵɵproperty("enabled", !ctx_r0.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
} }
function SmsCampaignsComponent_Conditional_19_Template(rf, ctx) { if (rf & 1) {
    const _r25 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 79);
    i0.ɵɵlistener("close", function SmsCampaignsComponent_Conditional_19_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r25); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.rescheduleTarget.set(null)); });
    i0.ɵɵtemplate(1, SmsCampaignsComponent_Conditional_19_ng_template_1_Template, 12, 9, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("visible", true)("isModal", true)("showCloseIcon", !ctx_r0.busy())("closeOnEscape", !ctx_r0.busy());
} }
function SmsCampaignsComponent_Conditional_20_ng_template_1_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 43);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function SmsCampaignsComponent_Conditional_20_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    const _r28 = i0.ɵɵgetCurrentView();
    i0.ɵɵconditionalCreate(0, SmsCampaignsComponent_Conditional_20_ng_template_1_Conditional_0_Template, 2, 1, "p", 43);
    i0.ɵɵelementStart(1, "label", 86);
    i0.ɵɵtext(2, "Template Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ejs-textbox", 87);
    i0.ɵɵtwoWayListener("ngModelChange", function SmsCampaignsComponent_Conditional_20_ng_template_1_Template_ejs_textbox_ngModelChange_3_listener($event) { i0.ɵɵrestoreView(_r28); const ctx_r0 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r0.templateName, $event) || (ctx_r0.templateName = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(4, "button", 88);
    i0.ɵɵlistener("click", function SmsCampaignsComponent_Conditional_20_ng_template_1_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r28); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.saveDraftTemplate()); });
    i0.ɵɵtext(5, " Save Template ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵconditional(ctx_r0.error() ? 0 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.templateName);
    i0.ɵɵcontrol();
} }
function SmsCampaignsComponent_Conditional_20_Template(rf, ctx) { if (rf & 1) {
    const _r27 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 85);
    i0.ɵɵlistener("close", function SmsCampaignsComponent_Conditional_20_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r27); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.saveTemplateDialog.set(false)); });
    i0.ɵɵtemplate(1, SmsCampaignsComponent_Conditional_20_ng_template_1_Template, 6, 2, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("visible", true)("isModal", true)("showCloseIcon", true);
} }
export class SmsCampaignsComponent {
    sessions = inject(AuthSessionService);
    crm = inject(CrmService);
    outreach = inject(CrmOutreachService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    destroyRef = inject(DestroyRef);
    organizationId = "";
    audienceVersion = 0;
    timeZone = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "timeZone" }] : /* istanbul ignore next */ []));
    displayTime = smsDisplayTime;
    view = signal("scheduled", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "view" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    audienceLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "audienceLoading" }] : /* istanbul ignore next */ []));
    audienceError = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "audienceError" }] : /* istanbul ignore next */ []));
    error = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    notice = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "notice" }] : /* istanbul ignore next */ []));
    messages = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "messages" }] : /* istanbul ignore next */ []));
    audience = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "audience" }] : /* istanbul ignore next */ []));
    search = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "search" }] : /* istanbul ignore next */ []));
    eligible = computed(() => this.audience().filter((contact) => !smsExclusion(contact)), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "eligible" }] : /* istanbul ignore next */ []));
    excluded = computed(() => this.audience().filter((contact) => !!smsExclusion(contact)), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "excluded" }] : /* istanbul ignore next */ []));
    scheduled = computed(() => this.messages().filter((row) => ["scheduled", "queued", "processing"].includes(String(row["status"]))), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "scheduled" }] : /* istanbul ignore next */ []));
    sent = computed(() => this.messages().filter((row) => !["scheduled", "queued", "processing"].includes(String(row["status"]))), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "sent" }] : /* istanbul ignore next */ []));
    rows = computed(() => (this.view() === "sent" ? this.sent() : this.scheduled()).filter((row) => `${row["body"]} ${row["to_phone_number"]} ${row["status"]}`
        .toLowerCase()
        .includes(this.search().toLowerCase().trim())), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rows" }] : /* istanbul ignore next */ []));
    contacts = [];
    groups = [];
    templates = [];
    selectedContactIds = [];
    selectedGroupIds = [];
    organizationName = "";
    sender = "Organization (Default)";
    senders = [
        "Organization (Default)",
        "Donor Engagement Team",
        "Event & Outreach Alerts",
        "GiveAnywhere SMS",
    ];
    body = "";
    schedule = false;
    scheduledAt = null;
    templateName = "";
    saveTemplateDialog = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saveTemplateDialog" }] : /* istanbul ignore next */ []));
    detail = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "detail" }] : /* istanbul ignore next */ []));
    detailLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "detailLoading" }] : /* istanbul ignore next */ []));
    historyContact = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "historyContact" }] : /* istanbul ignore next */ []));
    history = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "history" }] : /* istanbul ignore next */ []));
    historyLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "historyLoading" }] : /* istanbul ignore next */ []));
    rescheduleTarget = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rescheduleTarget" }] : /* istanbul ignore next */ []));
    rescheduleBody = "";
    rescheduleAt = null;
    rescheduleCancelled = false;
    fields = { text: "name", value: "id" };
    templateFields = { text: "name", value: "body" };
    pageSettings = { pageSize: 20, pageSizes: [10, 20, 50] };
    scheduledSort = {
        columns: [{ field: "scheduledDate", direction: "Descending" }],
    };
    sentSort = {
        columns: [{ field: "sentDate", direction: "Descending" }],
    };
    compareGridDates = compareGridDates;
    contactName = smsContactName;
    phone = smsPhone;
    exclusion = smsExclusion;
    optedOut = smsOptedOut;
    segmentInfo = smsSegmentInfo;
    tokens = [
        { label: "First Name", value: "{{first_name}}" },
        { label: "Last Name", value: "{{last_name}}" },
        { label: "Organization", value: "{{organization_name}}" },
        { label: "Phone", value: "{{phone}}" },
    ];
    ngOnInit() {
        this.organizationId = organizationIdFor(this.sessions.session());
        this.route.queryParamMap
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((params) => {
            const tab = params.get("tab") || "scheduled";
            this.view.set(["scheduled", "sent", "compose", "templates"].includes(tab)
                ? tab
                : "scheduled");
            this.loadTemplates();
        });
        if (this.organizationId) {
            this.outreach
                .getOrganizationProfile(this.organizationId)
                .pipe(takeUntilDestroyed(this.destroyRef))
                .subscribe({
                next: (profile) => {
                    this.timeZone.set(organizationTimeZone(profile));
                    this.organizationName = String(profile["organization_name"] || profile["name"] || "");
                },
                error: () => this.timeZone.set(null),
            });
        }
        void this.load();
    }
    switchTab(tab) {
        void this.router.navigate([], {
            relativeTo: this.route,
            queryParams: { tab },
            queryParamsHandling: "merge",
        });
    }
    selectList(event) {
        if (event.isInteracted)
            this.switchTab(event.selectedIndex === 1 ? "sent" : "scheduled");
    }
    useTemplate(template) {
        this.body = template.body;
        this.switchTab("compose");
    }
    back() {
        if (["compose", "templates"].includes(this.view()))
            this.switchTab("scheduled");
        else
            void this.router.navigateByUrl("/dashboard");
    }
    assertContext() {
        if (!this.organizationId ||
            this.organizationId !== organizationIdFor(this.sessions.session())) {
            throw new Error("Organization context changed or is unavailable. Reopen this page.");
        }
    }
    showError(error) {
        const value = error;
        this.error.set(value?.error?.message ||
            value?.error?.Message ||
            value?.message ||
            "Unable to complete this operation. Please retry.");
    }
    loadTemplates() {
        try {
            this.templates = readSmsTemplates(localStorage, this.organizationId);
        }
        catch {
            this.templates = [];
            this.error.set("Unable to read SMS templates in this browser.");
        }
    }
    async load() {
        this.loading.set(true);
        this.error.set("");
        try {
            this.assertContext();
            const [contacts, groups] = await Promise.all([
                firstValueFrom(this.crm.getContacts(this.organizationId)),
                firstValueFrom(this.crm.getGroups(this.organizationId)),
            ]);
            this.assertContext();
            this.contacts = arrayFromApi(contacts, "contacts", "crm_contacts", "data", "items")
                .filter((contact) => contact["is_archived"] !== true &&
                contact["is_archived"] !== "true")
                .map((contact) => ({
                ...contact,
                id: smsContactId(contact),
                name: `${smsContactName(contact)} — ${smsPhone(contact) || "No Mobile"}`,
            }));
            this.groups = arrayFromApi(groups, "contact_groups", "data", "items").map((group) => ({
                ...group,
                id: group["contact_group_id"] || group["id"],
            }));
            await this.loadMessages();
        }
        catch (error) {
            this.showError(error);
        }
        finally {
            this.loading.set(false);
        }
    }
    async loadMessages() {
        const result = await firstValueFrom(this.outreach.getTextMessages(this.organizationId));
        this.assertContext();
        this.messages.set(arrayFromApi(result, "messages", "text_messages", "data", "items").map(normalizeSmsMessage));
    }
    async updateAudience() {
        const version = ++this.audienceVersion;
        this.audienceLoading.set(true);
        this.audienceError.set("");
        this.audience.set([]);
        try {
            this.assertContext();
            const groups = await Promise.all((this.selectedGroupIds || []).map((id) => firstValueFrom(this.crm.getGroupContacts(this.organizationId, id))));
            if (version !== this.audienceVersion)
                return;
            this.assertContext();
            const direct = this.contacts.filter((contact) => (this.selectedContactIds || []).includes(smsContactId(contact)));
            this.audience.set(smsAudience([
                ...direct,
                ...groups.flatMap((group) => arrayFromApi(group, "contacts", "data", "items")),
            ]));
        }
        catch {
            if (version === this.audienceVersion)
                this.audienceError.set("Unable to load the complete audience. Retry before sending.");
        }
        finally {
            if (version === this.audienceVersion)
                this.audienceLoading.set(false);
        }
    }
    async send() {
        if (this.busy() || this.audienceLoading() || this.audienceError())
            return;
        this.error.set("");
        this.notice.set("");
        if (!this.body.trim() ||
            this.body.length > 1600 ||
            !this.eligible().length) {
            this.error.set("Enter a message of 1–1600 characters and select at least one eligible contact.");
            return;
        }
        if (/{{\s*organization_name\s*}}/i.test(this.body) &&
            !this.organizationName.trim()) {
            this.error.set("Enter your organization name for personalization.");
            return;
        }
        const scheduled = this.schedule;
        let scheduledAt;
        try {
            scheduledAt = scheduled
                ? smsScheduledUtc(this.scheduledAt, this.timeZone())
                : undefined;
        }
        catch (error) {
            this.showError(error);
            return;
        }
        const recipients = [...this.eligible()];
        const payloads = recipients.map((contact) => smsPayload(this.body.trim(), contact, this.organizationName.trim()));
        this.busy.set(true);
        try {
            this.assertContext();
            if (!(await confirmAction(`${scheduled ? "Schedule" : "Send"} SMS outreach?\nSender: ${this.sender}\nSelected: ${this.audience().length}; eligible: ${recipients.length}; excluded: ${this.excluded().length}\n${smsSegmentInfo(this.body)}\n${scheduled ? "Delivery: " + this.displayTime(scheduledAt, this.timeZone()) : ""}\n\n${payloads[0].body}`)))
                return;
            this.assertContext();
            if (scheduled && new Date(scheduledAt).getTime() <= Date.now())
                throw new Error("Delivery time has passed. Select a future time.");
            if (scheduled) {
                // Preserve successful schedules and never automatically resend on partial failure.
                let succeeded = 0;
                for (const payload of payloads) {
                    try {
                        await firstValueFrom(this.outreach.scheduleTextMessage(this.organizationId, {
                            ...payload,
                            scheduled_at_utc: scheduledAt,
                            ScheduledAtUtc: scheduledAt,
                        }));
                        succeeded++;
                    }
                    catch {
                        throw new Error(`${succeeded} of ${payloads.length} schedules confirmed. The last request has an unknown outcome. Check Scheduled before retrying to avoid duplicates.`);
                    }
                }
            }
            else {
                await firstValueFrom(payloads.length === 1
                    ? this.outreach.sendTextMessage(this.organizationId, payloads[0])
                    : this.outreach.sendBulkTextMessages(this.organizationId, payloads));
            }
            this.notice.set(scheduled ? "SMS outreach scheduled." : "SMS submitted for delivery.");
            this.body = "";
            this.selectedContactIds = [];
            this.selectedGroupIds = [];
            this.audience.set([]);
            this.schedule = false;
            this.scheduledAt = null;
            this.switchTab(scheduled ? "scheduled" : "sent");
            await this.loadMessages();
        }
        catch (error) {
            this.showError(error);
            if (!scheduled)
                this.error.update((message) => message +
                    " Delivery may be unconfirmed. Check Sent before retrying to avoid duplicates.");
        }
        finally {
            this.busy.set(false);
        }
    }
    async cancel(message) {
        if (this.busy() || !message["id"])
            return;
        this.busy.set(true);
        try {
            if (!(await confirmAction("Cancel scheduled SMS? This removes the message from the delivery queue.")))
                return;
            this.assertContext();
            await firstValueFrom(this.outreach.cancelTextMessage(this.organizationId, String(message["id"])));
            this.notice.set("Scheduled SMS cancelled.");
            await this.loadMessages();
        }
        catch (error) {
            this.showError(error);
        }
        finally {
            this.busy.set(false);
        }
    }
    openReschedule(message) {
        this.rescheduleTarget.set(message);
        this.rescheduleBody = String(message["body"]);
        this.rescheduleAt = smsPickerTime(message["scheduledDate"], this.timeZone());
        this.rescheduleCancelled = false;
    }
    async reschedule() {
        const target = this.rescheduleTarget();
        if (!target || this.busy())
            return;
        if (!this.rescheduleBody.trim()) {
            this.error.set("Enter a message.");
            return;
        }
        let date;
        try {
            date = smsScheduledUtc(this.rescheduleAt, this.timeZone());
        }
        catch (error) {
            this.showError(error);
            return;
        }
        this.busy.set(true);
        try {
            if (!(await confirmAction("Replace this scheduled SMS with the edited message and delivery time?")))
                return;
            this.assertContext();
            if (new Date(date).getTime() <= Date.now())
                throw new Error('Delivery time has passed. Choose a future time.');
            if (!this.rescheduleCancelled) {
                await firstValueFrom(this.outreach.cancelTextMessage(this.organizationId, String(target["id"])));
                this.rescheduleCancelled = true;
            }
            await firstValueFrom(this.outreach.scheduleTextMessage(this.organizationId, {
                ...smsPayload(this.rescheduleBody.trim(), {
                    contact_id: target["contact_id"],
                    phone: target["to_phone_number"],
                }, this.organizationName),
                scheduled_at_utc: date,
                ScheduledAtUtc: date,
            }));
            this.rescheduleTarget.set(null);
            this.notice.set("SMS rescheduled.");
            await this.loadMessages();
        }
        catch (error) {
            this.showError(error);
            if (this.rescheduleCancelled)
                this.error.set("The original SMS was cancelled, but replacement delivery is unconfirmed. Your edits are kept. Check Scheduled before retrying.");
        }
        finally {
            this.busy.set(false);
        }
    }
    async showDetails(message) {
        this.detail.set(message);
        this.detailLoading.set(true);
        try {
            this.assertContext();
            const response = await firstValueFrom(this.outreach.getTextMessage(this.organizationId, String(message["id"])));
            const result = objectFromApi(response, "send_text_message", "text_message", "message", "data");
            if (this.detail()?.["id"] === message["id"])
                this.detail.set(normalizeSmsMessage({ ...message, ...result }));
        }
        catch (error) {
            this.showError(error);
        }
        finally {
            this.detailLoading.set(false);
        }
    }
    async showHistory(contact) {
        this.historyContact.set(contact);
        this.history.set([]);
        this.historyLoading.set(true);
        try {
            this.assertContext();
            const result = await firstValueFrom(this.outreach.getContactTextMessages(this.organizationId, smsContactId(contact)));
            if (this.historyContact() === contact)
                this.history.set(arrayFromApi(result, "text_messages", "messages", "data", "items").map(normalizeSmsMessage));
        }
        catch (error) {
            this.showError(error);
        }
        finally {
            this.historyLoading.set(false);
        }
    }
    async consent(contact, optIn) {
        if (this.busy() || !smsContactId(contact) || !smsPhone(contact))
            return;
        this.busy.set(true);
        try {
            if (!(await confirmAction(optIn
                ? `Confirm that ${smsContactName(contact)} has explicitly agreed to receive SMS. Record this consent?`
                : `Record SMS opt-out for ${smsContactName(contact)}?`)))
                return;
            this.assertContext();
            const request = {
                contact_id: smsContactId(contact),
                ContactID: smsContactId(contact),
                phone_number: smsPhone(contact),
                PhoneNumber: smsPhone(contact),
                source: "crm-sms-campaign",
                Source: "crm-sms-campaign",
            };
            await firstValueFrom(this.outreach.updateTextConsent(this.organizationId, optIn, request));
            const update = {
                text_optin: optIn,
                phone_optin: optIn,
                sms_opted_out: !optIn,
                is_suppressed: !optIn,
            };
            this.contacts = this.contacts.map((item) => smsContactId(item) === smsContactId(contact)
                ? { ...item, ...update }
                : item);
            this.audience.set(this.audience().map((item) => smsContactId(item) === smsContactId(contact)
                ? { ...item, ...update }
                : item));
            this.notice.set(optIn ? "SMS consent recorded." : "SMS opt-out recorded.");
        }
        catch (error) {
            this.showError(error);
        }
        finally {
            this.busy.set(false);
        }
    }
    saveDraftTemplate() {
        if (!this.templateName.trim() || !this.body.trim()) {
            this.error.set("Enter a template name and message.");
            return;
        }
        try {
            this.assertContext();
            const templates = readSmsTemplates(localStorage, this.organizationId);
            templates.unshift({
                name: this.templateName.trim(),
                body: this.body.trim(),
            });
            writeSmsTemplates(localStorage, this.organizationId, templates);
            this.templates = templates;
            this.templateName = "";
            this.saveTemplateDialog.set(false);
            this.notice.set("Template saved.");
        }
        catch (error) {
            this.showError(error);
        }
    }
    static ɵfac = function SmsCampaignsComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SmsCampaignsComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SmsCampaignsComponent, selectors: [["app-sms-campaigns"]], features: [i0.ɵɵProvidersFeature([PageService, SortService])], decls: 21, vars: 9, consts: [["scheduledGrid", ""], ["template", ""], ["sentGrid", ""], ["content", ""], ["historyGrid", ""], [1, "sms-donor-engagement", "platform-panel"], [1, "d-flex", "justify-content-between", "align-items-start", "gap-3", "mb-3"], ["aria-hidden", "true", 1, "bi", "bi-chat-dots-fill", "text-success"], ["ejs-button", "", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", 3, "click"], ["role", "alert", 1, "home-config-status", "error"], ["role", "status", 1, "home-config-status"], ["role", "status"], ["header", "SMS Delivery Details", "width", "720px", 3, "visible", "isModal", "showCloseIcon"], ["width", "850px", 3, "header", "visible", "isModal", "showCloseIcon"], ["header", "Edit / Reschedule SMS", "width", "650px", 3, "visible", "isModal", "showCloseIcon", "closeOnEscape"], ["header", "Save SMS Template", "width", "500px", 3, "visible", "isModal", "showCloseIcon"], [3, "useTemplate"], ["cssClass", "crm-email-tabs", 3, "selected", "selectedItem"], [3, "header"], [1, "d-flex", "justify-content-between", "align-items-center", "my-3", "gap-2"], ["ejs-button", "", 1, "btn", "custom-btn", "lightBtn", 3, "click", "disabled"], [1, "row", "g-3"], [1, "col-lg-6", "col-12"], ["for", "sms-groups"], ["id", "sms-groups", "placeholder", "Select contact groups", 3, "ngModelChange", "dataSource", "fields", "ngModel", "enabled"], ["for", "sms-contacts"], ["id", "sms-contacts", "placeholder", "Select contacts", 3, "ngModelChange", "dataSource", "fields", "ngModel", "enabled"], [1, "sms-audience-list"], [1, "border", "rounded", "p-2", "mb-2"], ["for", "sms-sender"], ["id", "sms-sender", 3, "ngModelChange", "dataSource", "ngModel", "enabled"], ["for", "sms-organization-name"], ["id", "sms-organization-name", 3, "ngModelChange", "ngModel", "enabled"], [1, "d-flex", "justify-content-between", "align-items-center", "gap-2", "my-2"], ["for", "sms-template-picker"], ["id", "sms-template-picker", "placeholder", "Choose an SMS Template", 3, "change", "dataSource", "fields", "enabled"], ["for", "sms-compose-body"], ["id", "sms-compose-body", 3, "ngModelChange", "ngModel", "multiline", "enabled", "htmlAttributes"], [1, "d-flex", "flex-wrap", "gap-2", "my-2"], ["ejs-button", "", 1, "btn", "custom-btn", "lightBtn", 3, "disabled"], ["for", "sms-schedule-switch"], ["id", "sms-schedule-switch", 3, "ngModelChange", "ngModel", "disabled"], ["ejs-button", "", 1, "btn", "custom-btn", 3, "click", "disabled"], ["role", "alert"], ["ejs-button", "", 3, "click"], ["ejs-button", "", 1, "btn", "custom-btn", "lightBtn", 3, "click"], ["for", "sms-delivery-time"], ["id", "sms-delivery-time", 3, "ngModelChange", "ngModel", "enabled"], [1, "table-top-btns", "d-flex", "justify-content-between", "flex-wrap", "gap-3", "my-3"], ["aria-label", "Search SMS messages", "placeholder", "Search messages", 3, "input", "showClearButton", "value"], [1, "d-flex", "gap-2"], ["ejs-button", "", 1, "btn", "custom-btn", "sms-campaign-refresh", 3, "click", "disabled"], ["ejs-button", "", 1, "btn", "custom-btn", "sms-campaign-create", 3, "click"], ["width", "100%", 3, "dataSource", "allowPaging", "allowSorting", "pageSettings", "sortSettings"], ["field", "scheduledDate", "headerText", "Scheduled Date", "width", "185", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "to_phone_number", "headerText", "To", "width", "160", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "body", "headerText", "Message", "width", "260", "textAlign", "Left", "headerTextAlign", "Left", "clipMode", "EllipsisWithTooltip"], ["field", "recipients", "headerText", "Recipients", "width", "115", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "status", "headerText", "Status", "width", "110", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Actions", "width", "155", "textAlign", "Center", "headerTextAlign", "Center"], [1, "d-flex", "gap-2", "justify-content-center"], ["ejs-button", "", "aria-label", "View message details", 1, "btn", "custom-btn", "lightBtn", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-info-circle"], ["ejs-button", "", "aria-label", "Edit and reschedule SMS", 1, "btn", "custom-btn", "lightBtn", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square", "text-success"], ["ejs-button", "", "aria-label", "Cancel scheduled SMS", 1, "btn", "custom-btn", "lightBtn", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-trash2", "text-danger"], ["field", "sentDate", "headerText", "Sent Date", "width", "185", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "recipients", "headerText", "Recipients", "width", "110", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "delivered", "headerText", "Delivered", "width", "110", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "failed", "headerText", "Failed", "width", "100", "textAlign", "Right", "headerTextAlign", "Right"], ["headerText", "Actions", "width", "110", "textAlign", "Center", "headerTextAlign", "Center"], ["header", "SMS Delivery Details", "width", "720px", 3, "close", "visible", "isModal", "showCloseIcon"], ["width", "850px", 3, "close", "header", "visible", "isModal", "showCloseIcon"], ["width", "100%", 3, "dataSource", "allowPaging", "allowSorting", "sortSettings"], ["field", "sentDate", "headerText", "Date", "width", "185", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "body", "headerText", "Message", "width", "280", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "status", "headerText", "Status", "width", "120", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "direction", "headerText", "Direction", "width", "120", "textAlign", "Left", "headerTextAlign", "Left"], ["header", "Edit / Reschedule SMS", "width", "650px", 3, "close", "visible", "isModal", "showCloseIcon", "closeOnEscape"], ["for", "sms-reschedule-body"], ["id", "sms-reschedule-body", 3, "ngModelChange", "ngModel", "multiline", "enabled"], ["for", "sms-reschedule-time"], ["id", "sms-reschedule-time", 3, "ngModelChange", "ngModel", "enabled"], [1, "d-flex", "justify-content-end", "gap-2", "mt-3"], ["header", "Save SMS Template", "width", "500px", 3, "close", "visible", "isModal", "showCloseIcon"], ["for", "sms-save-template-name"], ["id", "sms-save-template-name", 3, "ngModelChange", "ngModel"], ["ejs-button", "", 1, "btn", "custom-btn", "mt-3", 3, "click"]], template: function SmsCampaignsComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 5)(1, "div", 6)(2, "div")(3, "h2");
            i0.ɵɵelement(4, "i", 7);
            i0.ɵɵtext(5, " SMS Donor Engagement ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "p");
            i0.ɵɵtext(7, " Create, schedule, send, and review SMS outreach to donor contacts and contact groups. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(8, "button", 8);
            i0.ɵɵlistener("click", function SmsCampaignsComponent_Template_button_click_8_listener() { return ctx.back(); });
            i0.ɵɵtext(9, " Go Back ");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(10, SmsCampaignsComponent_Conditional_10_Template, 2, 1, "p", 9);
            i0.ɵɵconditionalCreate(11, SmsCampaignsComponent_Conditional_11_Template, 2, 1, "p", 10);
            i0.ɵɵelementStart(12, "p");
            i0.ɵɵtext(13);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(14, SmsCampaignsComponent_Conditional_14_Template, 2, 0, "p", 11);
            i0.ɵɵconditionalCreate(15, SmsCampaignsComponent_Conditional_15_Template, 1, 0, "app-sms-templates")(16, SmsCampaignsComponent_Conditional_16_Template, 6, 8);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(17, SmsCampaignsComponent_Conditional_17_Template, 3, 3, "ejs-dialog", 12);
            i0.ɵɵconditionalCreate(18, SmsCampaignsComponent_Conditional_18_Template, 3, 4, "ejs-dialog", 13);
            i0.ɵɵconditionalCreate(19, SmsCampaignsComponent_Conditional_19_Template, 3, 4, "ejs-dialog", 14);
            i0.ɵɵconditionalCreate(20, SmsCampaignsComponent_Conditional_20_Template, 3, 3, "ejs-dialog", 15);
        } if (rf & 2) {
            let tmp_6_0;
            i0.ɵɵadvance(10);
            i0.ɵɵconditional(ctx.error() ? 10 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.notice() ? 11 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1(" ", ctx.timeZone() ? "Dates and delivery times use " + ctx.timeZone() + "." : "Organization time zone unavailable. Configure it before scheduling SMS.", " ");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.loading() ? 14 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.view() === "templates" ? 15 : 16);
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.detail() ? 17 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_6_0 = ctx.historyContact()) ? 18 : -1, tmp_6_0);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.rescheduleTarget() ? 19 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.saveTemplateDialog() ? 20 : -1);
        } }, dependencies: [FormsModule, i1.NgControlStatus, i1.NgModel, ButtonModule, i2.ButtonComponent, SwitchModule, i2.SwitchComponent, DateTimePickerModule, i3.DateTimePickerComponent, DropDownListModule, i4.DropDownListComponent, MultiSelectModule, i4.MultiSelectComponent, GridModule, i5.GridComponent, i5.ColumnDirective, i5.ColumnsDirective, i5.AggregateColumnDirective, i5.AggregateColumnsDirective, TextBoxModule, i6.TextBoxComponent, TabModule, i7.TabComponent, i7.TabItemDirective, i7.TabItemsDirective, DialogModule, i8.DialogComponent, SmsTemplatesComponent,
            JsonPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SmsCampaignsComponent, [{
        type: Component,
        args: [{ selector: "app-sms-campaigns", imports: [
                    JsonPipe,
                    FormsModule,
                    ButtonModule,
                    SwitchModule,
                    DateTimePickerModule,
                    DropDownListModule,
                    MultiSelectModule,
                    GridModule,
                    TextBoxModule,
                    TabModule,
                    DialogModule,
                    SmsTemplatesComponent,
                ], providers: [PageService, SortService], template: "<section class=\"sms-donor-engagement platform-panel\">\n  <div class=\"d-flex justify-content-between align-items-start gap-3 mb-3\">\n    <div>\n      <h2>\n        <i class=\"bi bi-chat-dots-fill text-success\" aria-hidden=\"true\"></i> SMS\n        Donor Engagement\n      </h2>\n      <p>\n        Create, schedule, send, and review SMS outreach to donor contacts and\n        contact groups.\n      </p>\n    </div>\n    <button\n      ejs-button\n      class=\"ga-back-button btn custom-btn lightBtn\"\n      (click)=\"back()\"\n    >\n      Go Back\n    </button>\n  </div>\n  @if (error()) {\n    <p role=\"alert\" class=\"home-config-status error\">{{ error() }}</p>\n  }\n  @if (notice()) {\n    <p role=\"status\" class=\"home-config-status\">{{ notice() }}</p>\n  }\n  <p>\n    {{\n      timeZone()\n        ? \"Dates and delivery times use \" + timeZone() + \".\"\n        : \"Organization time zone unavailable. Configure it before scheduling SMS.\"\n    }}\n  </p>\n  @if (loading()) {\n    <p role=\"status\">Loading SMS contacts, groups, and messages\u2026</p>\n  }\n  @if (view() === \"templates\") {\n    <app-sms-templates (useTemplate)=\"useTemplate($event)\" />\n  } @else {\n    <ejs-tab\n      cssClass=\"crm-email-tabs\"\n      [selectedItem]=\"view() === 'sent' ? 1 : 0\"\n      (selected)=\"selectList($event)\"\n    >\n      <e-tabitems>\n        <e-tabitem\n          [header]=\"{\n            text: 'Scheduled (' + scheduled().length + ')',\n            iconCss: 'bi bi-calendar-event',\n          }\"\n        />\n        <e-tabitem\n          [header]=\"{\n            text: 'Sent (' + sent().length + ')',\n            iconCss: 'bi bi-send',\n          }\"\n        />\n      </e-tabitems>\n    </ejs-tab>\n    @if (view() === \"compose\") {\n      <div class=\"d-flex justify-content-between align-items-center my-3 gap-2\">\n        <h3>Compose SMS Message</h3>\n        <button\n          ejs-button\n          class=\"btn custom-btn lightBtn\"\n          [disabled]=\"busy()\"\n          (click)=\"switchTab('scheduled')\"\n        >\n          Close Composer\n        </button>\n      </div>\n      <div class=\"row g-3\">\n        <section class=\"col-lg-6 col-12\">\n          <h3>1. Select Audience</h3>\n          <label for=\"sms-groups\">CRM Contact Groups</label>\n          <ejs-multiselect\n            id=\"sms-groups\"\n            [dataSource]=\"groups\"\n            [fields]=\"fields\"\n            [(ngModel)]=\"selectedGroupIds\"\n            (ngModelChange)=\"updateAudience()\"\n            [enabled]=\"!busy() && !loading()\"\n            placeholder=\"Select contact groups\"\n          />\n          <label for=\"sms-contacts\">Individual CRM Contacts</label>\n          <ejs-multiselect\n            id=\"sms-contacts\"\n            [dataSource]=\"contacts\"\n            [fields]=\"fields\"\n            [(ngModel)]=\"selectedContactIds\"\n            (ngModelChange)=\"updateAudience()\"\n            [enabled]=\"!busy() && !loading()\"\n            placeholder=\"Select contacts\"\n          />\n          <p>\n            Contacts from selected groups and direct picks are automatically\n            de-duplicated.\n          </p>\n          @if (audienceLoading()) {\n            <p role=\"status\">Loading audience\u2026</p>\n          }\n          @if (audienceError()) {\n            <p role=\"alert\">{{ audienceError() }}</p>\n            <button ejs-button (click)=\"updateAudience()\">\n              Retry Audience\n            </button>\n          }\n          <h4>Audience Breakdown</h4>\n          <p>\n            {{ audience().length }} selected \u00B7 {{ eligible().length }} eligible\n            \u00B7 {{ excluded().length }} excluded\n          </p>\n          <div class=\"sms-audience-list\">\n            @for (contact of audience(); track $index) {\n              <article class=\"border rounded p-2 mb-2\">\n                <button\n                  ejs-button\n                  class=\"btn custom-btn lightBtn\"\n                  (click)=\"showHistory(contact)\"\n                >\n                  {{ contactName(contact) }}\n                </button>\n                <p>\n                  {{ phone(contact) || \"No mobile number\" }} \u00B7\n                  {{ exclusion(contact) || \"Eligible to receive SMS\" }}\n                </p>\n                @if (phone(contact)) {\n                  <button\n                    ejs-button\n                    class=\"btn custom-btn lightBtn\"\n                    [disabled]=\"busy()\"\n                    (click)=\"consent(contact, !!exclusion(contact))\"\n                  >\n                    {{\n                      exclusion(contact)\n                        ? optedOut(contact)\n                          ? \"Clear Opt-Out / Record Consent\"\n                          : \"Record Opt-In\"\n                        : \"Record Opt-Out\"\n                    }}\n                  </button>\n                }\n              </article>\n            }\n          </div>\n        </section>\n        <section class=\"col-lg-6 col-12\">\n          <h3>2. Message &amp; Delivery</h3>\n          <label for=\"sms-sender\">Sender / Outreach Source</label>\n          <ejs-dropdownlist\n            id=\"sms-sender\"\n            [dataSource]=\"senders\"\n            [(ngModel)]=\"sender\"\n            [enabled]=\"!busy()\"\n          />\n          <small\n            >The source labels this outreach locally; the API chooses the\n            verified sending number.</small\n          >\n          <label for=\"sms-organization-name\"\n            >Organization name for personalization</label\n          >\n          <ejs-textbox\n            id=\"sms-organization-name\"\n            [(ngModel)]=\"organizationName\"\n            [enabled]=\"!busy()\"\n          />\n          <div\n            class=\"d-flex justify-content-between align-items-center gap-2 my-2\"\n          >\n            <label for=\"sms-template-picker\"\n              >Start from Reusable Template</label\n            >\n            <button\n              ejs-button\n              class=\"btn custom-btn lightBtn\"\n              [disabled]=\"busy()\"\n              (click)=\"switchTab('templates')\"\n            >\n              Manage Templates\n            </button>\n          </div>\n          <ejs-dropdownlist\n            id=\"sms-template-picker\"\n            [dataSource]=\"templates\"\n            [fields]=\"templateFields\"\n            placeholder=\"Choose an SMS Template\"\n            [enabled]=\"!busy()\"\n            (change)=\"body = $event.value || body\"\n          />\n          <div\n            class=\"d-flex justify-content-between align-items-center gap-2 my-2\"\n          >\n            <label for=\"sms-compose-body\">SMS Message Body</label>\n            <button\n              ejs-button\n              class=\"btn custom-btn lightBtn\"\n              [disabled]=\"busy() || !body.trim()\"\n              (click)=\"saveTemplateDialog.set(true)\"\n            >\n              Save as Template\n            </button>\n          </div>\n          <ejs-textbox\n            id=\"sms-compose-body\"\n            [(ngModel)]=\"body\"\n            [multiline]=\"true\"\n            [enabled]=\"!busy()\"\n            [htmlAttributes]=\"{ maxlength: '1600', rows: '6' }\"\n          />\n          <div class=\"d-flex flex-wrap gap-2 my-2\">\n            @for (token of tokens; track token.value) {\n              <button\n                ejs-button\n                class=\"btn custom-btn lightBtn\"\n                [disabled]=\"busy()\"\n                (click)=\"body = body + token.value\"\n              >\n                + {{ token.label }}\n              </button>\n            }\n          </div>\n          <p>\n            {{ segmentInfo(body) }}. Counts may change after personalization.\n          </p>\n          <label for=\"sms-schedule-switch\">Schedule delivery</label>\n          <ejs-switch\n            id=\"sms-schedule-switch\"\n            [(ngModel)]=\"schedule\"\n            [disabled]=\"busy()\"\n          />\n          @if (schedule) {\n            <label for=\"sms-delivery-time\"\n              >Delivery date and time ({{\n                timeZone() || \"organization time zone unavailable\"\n              }})</label\n            >\n            <ejs-datetimepicker\n              id=\"sms-delivery-time\"\n              [(ngModel)]=\"scheduledAt\"\n              [enabled]=\"!busy()\"\n            />\n          }\n          <p>\n            Only contacts with explicit consent receive SMS. Replace any [Link]\n            placeholder before sending.\n          </p>\n          <button\n            ejs-button\n            class=\"btn custom-btn\"\n            [disabled]=\"\n              busy() || audienceLoading() || !!audienceError() || loading()\n            \"\n            (click)=\"send()\"\n          >\n            {{\n              busy()\n                ? \"Please wait\u2026\"\n                : schedule\n                  ? \"Review & Schedule SMS\"\n                  : \"Review & Send SMS\"\n            }}\n          </button>\n        </section>\n      </div>\n    } @else {\n      <div\n        class=\"table-top-btns d-flex justify-content-between flex-wrap gap-3 my-3\"\n      >\n        <ejs-textbox\n          aria-label=\"Search SMS messages\"\n          placeholder=\"Search messages\"\n          [showClearButton]=\"true\"\n          [value]=\"search()\"\n          (input)=\"search.set($event.value || '')\"\n        />\n        <div class=\"d-flex gap-2\">\n          <button\n            ejs-button\n            class=\"btn custom-btn sms-campaign-refresh\"\n            [disabled]=\"loading() || busy()\"\n            (click)=\"load()\"\n          >\n            Refresh\n          </button>\n          <button\n            ejs-button\n            class=\"btn custom-btn sms-campaign-create\"\n            (click)=\"switchTab('compose')\"\n          >\n            + Create New SMS\n          </button>\n        </div>\n      </div>\n      @if (view() === \"scheduled\") {\n        <ejs-grid\n          #scheduledGrid\n          [dataSource]=\"rows()\"\n          [allowPaging]=\"true\"\n          [allowSorting]=\"true\"\n          [pageSettings]=\"pageSettings\"\n          [sortSettings]=\"scheduledSort\"\n          width=\"100%\"\n        >\n          <e-columns>\n            <e-column\n              field=\"scheduledDate\"\n              headerText=\"Scheduled Date\"\n              width=\"185\"\n              textAlign=\"Left\"\n              headerTextAlign=\"Left\"\n              [sortComparer]=\"compareGridDates(scheduledGrid, 'scheduledDate')\"\n              ><ng-template #template let-row>{{\n                displayTime(row.scheduledDate, timeZone())\n              }}</ng-template></e-column\n            >\n            <e-column\n              field=\"to_phone_number\"\n              headerText=\"To\"\n              width=\"160\"\n              textAlign=\"Left\"\n              headerTextAlign=\"Left\"\n            />\n            <e-column\n              field=\"body\"\n              headerText=\"Message\"\n              width=\"260\"\n              textAlign=\"Left\"\n              headerTextAlign=\"Left\"\n              clipMode=\"EllipsisWithTooltip\"\n            />\n            <e-column\n              field=\"recipients\"\n              headerText=\"Recipients\"\n              width=\"115\"\n              textAlign=\"Right\"\n              headerTextAlign=\"Right\"\n            />\n            <e-column\n              field=\"status\"\n              headerText=\"Status\"\n              width=\"110\"\n              textAlign=\"Left\"\n              headerTextAlign=\"Left\"\n            />\n            <e-column\n              headerText=\"Actions\"\n              width=\"155\"\n              textAlign=\"Center\"\n              headerTextAlign=\"Center\"\n            >\n              <ng-template #template let-row>\n                <div class=\"d-flex gap-2 justify-content-center\">\n                  <button\n                    ejs-button\n                    class=\"btn custom-btn lightBtn\"\n                    aria-label=\"View message details\"\n                    (click)=\"showDetails(row)\"\n                  >\n                    <i class=\"bi bi-info-circle\" aria-hidden=\"true\"></i>\n                  </button>\n                  <button\n                    ejs-button\n                    class=\"btn custom-btn lightBtn\"\n                    aria-label=\"Edit and reschedule SMS\"\n                    [disabled]=\"busy()\"\n                    (click)=\"openReschedule(row)\"\n                  >\n                    <i\n                      class=\"bi bi-pencil-square text-success\"\n                      aria-hidden=\"true\"\n                    ></i>\n                  </button>\n                  <button\n                    ejs-button\n                    class=\"btn custom-btn lightBtn\"\n                    aria-label=\"Cancel scheduled SMS\"\n                    [disabled]=\"busy()\"\n                    (click)=\"cancel(row)\"\n                  >\n                    <i class=\"bi bi-trash2 text-danger\" aria-hidden=\"true\"></i>\n                  </button>\n                </div>\n              </ng-template>\n            </e-column>\n          </e-columns>\n        </ejs-grid>\n      } @else {\n        <ejs-grid\n          #sentGrid\n          [dataSource]=\"rows()\"\n          [allowPaging]=\"true\"\n          [allowSorting]=\"true\"\n          [pageSettings]=\"pageSettings\"\n          [sortSettings]=\"sentSort\"\n          width=\"100%\"\n        >\n          <e-columns>\n            <e-column\n              field=\"sentDate\"\n              headerText=\"Sent Date\"\n              width=\"185\"\n              textAlign=\"Left\"\n              headerTextAlign=\"Left\"\n              [sortComparer]=\"compareGridDates(sentGrid, 'sentDate')\"\n              ><ng-template #template let-row>{{\n                displayTime(row.sentDate, timeZone())\n              }}</ng-template></e-column\n            >\n            <e-column\n              field=\"to_phone_number\"\n              headerText=\"To\"\n              width=\"160\"\n              textAlign=\"Left\"\n              headerTextAlign=\"Left\"\n            />\n            <e-column\n              field=\"body\"\n              headerText=\"Message\"\n              width=\"260\"\n              textAlign=\"Left\"\n              headerTextAlign=\"Left\"\n              clipMode=\"EllipsisWithTooltip\"\n            />\n            <e-column\n              field=\"status\"\n              headerText=\"Status\"\n              width=\"110\"\n              textAlign=\"Left\"\n              headerTextAlign=\"Left\"\n            />\n            <e-column\n              field=\"recipients\"\n              headerText=\"Recipients\"\n              width=\"110\"\n              textAlign=\"Right\"\n              headerTextAlign=\"Right\"\n            />\n            <e-column\n              field=\"delivered\"\n              headerText=\"Delivered\"\n              width=\"110\"\n              textAlign=\"Right\"\n              headerTextAlign=\"Right\"\n            />\n            <e-column\n              field=\"failed\"\n              headerText=\"Failed\"\n              width=\"100\"\n              textAlign=\"Right\"\n              headerTextAlign=\"Right\"\n            />\n            <e-column\n              headerText=\"Actions\"\n              width=\"110\"\n              textAlign=\"Center\"\n              headerTextAlign=\"Center\"\n              ><ng-template #template let-row\n                ><button\n                  ejs-button\n                  class=\"btn custom-btn lightBtn\"\n                  (click)=\"showDetails(row)\"\n                >\n                  Details\n                </button></ng-template\n              ></e-column\n            >\n          </e-columns>\n        </ejs-grid>\n      }\n    }\n  }\n</section>\n@if (detail()) {\n  <ejs-dialog\n    header=\"SMS Delivery Details\"\n    [visible]=\"true\"\n    [isModal]=\"true\"\n    [showCloseIcon]=\"true\"\n    width=\"720px\"\n    (close)=\"detail.set(null)\"\n  >\n    <ng-template #content>\n      @if (detailLoading()) {\n        <p role=\"status\">Loading delivery details\u2026</p>\n      }\n      <p>\n        <strong>To:</strong> {{ detail()?.[\"to_phone_number\"] }} \u00B7\n        <strong>Status:</strong> {{ detail()?.[\"status\"] }}\n      </p>\n      <p>{{ detail()?.[\"body\"] }}</p>\n      <details>\n        <summary>Full delivery information</summary>\n        <pre>{{ detail() | json }}</pre>\n      </details>\n    </ng-template>\n  </ejs-dialog>\n}\n@if (historyContact(); as contact) {\n  <ejs-dialog\n    [header]=\"'SMS History \u2014 ' + contactName(contact)\"\n    [visible]=\"true\"\n    [isModal]=\"true\"\n    [showCloseIcon]=\"true\"\n    width=\"850px\"\n    (close)=\"historyContact.set(null)\"\n  >\n    <ng-template #content>\n      @if (historyLoading()) {\n        <p role=\"status\">Loading contact history\u2026</p>\n      }\n      <ejs-grid\n        #historyGrid\n        [dataSource]=\"history()\"\n        [allowPaging]=\"true\"\n        [allowSorting]=\"true\"\n        [sortSettings]=\"sentSort\"\n        width=\"100%\"\n      >\n        <e-columns>\n          <e-column\n            field=\"sentDate\"\n            headerText=\"Date\"\n            width=\"185\"\n            textAlign=\"Left\"\n            headerTextAlign=\"Left\"\n            [sortComparer]=\"compareGridDates(historyGrid, 'sentDate')\"\n            ><ng-template #template let-row>{{\n              displayTime(row.sentDate, timeZone())\n            }}</ng-template></e-column\n          >\n          <e-column\n            field=\"body\"\n            headerText=\"Message\"\n            width=\"280\"\n            textAlign=\"Left\"\n            headerTextAlign=\"Left\"\n          />\n          <e-column\n            field=\"status\"\n            headerText=\"Status\"\n            width=\"120\"\n            textAlign=\"Left\"\n            headerTextAlign=\"Left\"\n          />\n          <e-column\n            field=\"direction\"\n            headerText=\"Direction\"\n            width=\"120\"\n            textAlign=\"Left\"\n            headerTextAlign=\"Left\"\n          />\n        </e-columns>\n      </ejs-grid>\n    </ng-template>\n  </ejs-dialog>\n}\n@if (rescheduleTarget()) {\n  <ejs-dialog\n    header=\"Edit / Reschedule SMS\"\n    [visible]=\"true\"\n    [isModal]=\"true\"\n    [showCloseIcon]=\"!busy()\"\n    [closeOnEscape]=\"!busy()\"\n    width=\"650px\"\n    (close)=\"rescheduleTarget.set(null)\"\n  >\n    <ng-template #content>\n      @if (error()) {\n        <p role=\"alert\">{{ error() }}</p>\n      }\n      <label for=\"sms-reschedule-body\">Message</label>\n      <ejs-textbox\n        id=\"sms-reschedule-body\"\n        [(ngModel)]=\"rescheduleBody\"\n        [multiline]=\"true\"\n        [enabled]=\"!busy()\"\n      />\n      <label for=\"sms-reschedule-time\"\n        >Delivery date and time ({{\n          timeZone() || \"organization time zone unavailable\"\n        }})</label\n      >\n      <ejs-datetimepicker\n        id=\"sms-reschedule-time\"\n        [(ngModel)]=\"rescheduleAt\"\n        [enabled]=\"!busy()\"\n      />\n      <div class=\"d-flex justify-content-end gap-2 mt-3\">\n        <button\n          ejs-button\n          class=\"btn custom-btn lightBtn\"\n          [disabled]=\"busy()\"\n          (click)=\"rescheduleTarget.set(null)\"\n        >\n          Cancel\n        </button>\n        <button\n          ejs-button\n          class=\"btn custom-btn\"\n          [disabled]=\"busy()\"\n          (click)=\"reschedule()\"\n        >\n          Update Schedule\n        </button>\n      </div>\n    </ng-template>\n  </ejs-dialog>\n}\n@if (saveTemplateDialog()) {\n  <ejs-dialog\n    header=\"Save SMS Template\"\n    [visible]=\"true\"\n    [isModal]=\"true\"\n    [showCloseIcon]=\"true\"\n    width=\"500px\"\n    (close)=\"saveTemplateDialog.set(false)\"\n  >\n    <ng-template #content>\n      @if (error()) {\n        <p role=\"alert\">{{ error() }}</p>\n      }\n      <label for=\"sms-save-template-name\">Template Name</label>\n      <ejs-textbox id=\"sms-save-template-name\" [(ngModel)]=\"templateName\" />\n      <button\n        ejs-button\n        class=\"btn custom-btn mt-3\"\n        (click)=\"saveDraftTemplate()\"\n      >\n        Save Template\n      </button>\n    </ng-template>\n  </ejs-dialog>\n}\n", styles: ["/* SMS workspace styling lives in platform-ui.css. */\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SmsCampaignsComponent, { className: "SmsCampaignsComponent", filePath: "src/app/features/crm/sms-campaigns.component.ts", lineNumber: 84 }); })();
