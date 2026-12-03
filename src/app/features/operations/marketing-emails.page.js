import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule, MultiSelectModule, CheckBoxSelectionService, } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DateTimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { GridModule, PageService } from '@syncfusion/ej2-angular-grids';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { MarketingEmailsService, } from './marketing-emails.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@syncfusion/ej2-angular-inputs";
import * as i5 from "@syncfusion/ej2-angular-calendars";
import * as i6 from "@syncfusion/ej2-angular-grids";
const _c0 = () => ({ pageSize: 10 });
const _c1 = () => ({ text: "email", value: "id" });
const _c2 = () => ({});
const _forTrack0 = ($index, $item) => $item[0];
function MarketingEmailsPage_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 0);
    i0.ɵɵtext(1, " Platform marketing operator access is required.\n");
    i0.ɵɵelementEnd();
} }
function MarketingEmailsPage_Conditional_1_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 3);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.error());
} }
function MarketingEmailsPage_Conditional_1_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 4);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.message());
} }
function MarketingEmailsPage_Conditional_1_Conditional_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1, "Only onboarded organization accounts are eligible.");
    i0.ɵɵelementEnd();
} }
function MarketingEmailsPage_Conditional_1_Conditional_33_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div")(1, "label", 18);
    i0.ɵɵtext(2, "Platform contact groups");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ejs-multiselect", 19);
    i0.ɵɵtwoWayListener("ngModelChange", function MarketingEmailsPage_Conditional_1_Conditional_33_Template_ejs_multiselect_ngModelChange_3_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.selection.group_ids, $event) || (ctx_r1.selection.group_ids = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function MarketingEmailsPage_Conditional_1_Conditional_33_Template_ejs_multiselect_ngModelChange_3_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.invalidate()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r1.options().groups)("fields", ctx_r1.fields)("enabled", !ctx_r1.busy());
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.selection.group_ids);
    i0.ɵɵcontrol();
} }
function MarketingEmailsPage_Conditional_1_Conditional_36_For_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementStart(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", ctx_r1.reason(item_r5[0]), ": ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r5[1]);
} }
function MarketingEmailsPage_Conditional_1_Conditional_36_Conditional_33_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 27);
    i0.ɵɵlistener("click", function MarketingEmailsPage_Conditional_1_Conditional_36_Conditional_33_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.refresh()); });
    i0.ɵɵtext(1, " Refresh delivery status ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
} }
function MarketingEmailsPage_Conditional_1_Conditional_36_Conditional_34_For_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r7 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", ctx_r1.reason(item_r7[0]), ": ", item_r7[1]);
} }
function MarketingEmailsPage_Conditional_1_Conditional_36_Conditional_34_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 0);
    i0.ɵɵtext(1, " Some deliveries need operator review. They will not be retried automatically to avoid duplicate emails. ");
    i0.ɵɵelementEnd();
} }
function MarketingEmailsPage_Conditional_1_Conditional_36_Conditional_34_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 35);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(2, MarketingEmailsPage_Conditional_1_Conditional_36_Conditional_34_For_3_Template, 2, 2, "p", null, _forTrack0);
    i0.ɵɵconditionalCreate(4, MarketingEmailsPage_Conditional_1_Conditional_36_Conditional_34_Conditional_4_Template, 2, 0, "p", 0);
} if (rf & 2) {
    const state_r8 = ctx;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Status: ", ctx_r1.reason(state_r8.status));
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.entries(state_r8.counts || i0.ɵɵpureFunction0(2, _c2)));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(state_r8.status === "needs_review" ? 4 : -1);
} }
function MarketingEmailsPage_Conditional_1_Conditional_36_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 20)(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p", 2);
    i0.ɵɵtext(4, " Duplicate accounts and email addresses are removed. Opt-in, account mapping, referral availability, and delivery eligibility are checked again before sending. ");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(5, MarketingEmailsPage_Conditional_1_Conditional_36_For_6_Template, 4, 2, "p", null, _forTrack0);
    i0.ɵɵelementStart(7, "ejs-grid", 21)(8, "e-columns");
    i0.ɵɵelement(9, "e-column", 22)(10, "e-column", 23);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(11, "section", 24)(12, "h3");
    i0.ɵɵtext(13, "Send a test");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "p", 2);
    i0.ɵɵtext(15, " This sends a real email to the selected eligible contact, using that contact\u2019s own referral code. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "label", 25);
    i0.ɵɵtext(17, "Test recipient");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "ejs-dropdownlist", 26);
    i0.ɵɵtwoWayListener("ngModelChange", function MarketingEmailsPage_Conditional_1_Conditional_36_Template_ejs_dropdownlist_ngModelChange_18_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.testContact, $event) || (ctx_r1.testContact = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(19, "button", 27);
    i0.ɵɵlistener("click", function MarketingEmailsPage_Conditional_1_Conditional_36_Template_button_click_19_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.sendTest()); });
    i0.ɵɵtext(20);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(21, "section", 28)(22, "h3");
    i0.ɵɵtext(23, "Send or schedule");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "label", 29);
    i0.ɵɵtext(25);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "ejs-datetimepicker", 30);
    i0.ɵɵtwoWayListener("ngModelChange", function MarketingEmailsPage_Conditional_1_Conditional_36_Template_ejs_datetimepicker_ngModelChange_26_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.scheduledAt, $event) || (ctx_r1.scheduledAt = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(27, "p", 2);
    i0.ɵɵtext(28, " Scheduled delivery starts on or after this time. Larger audiences are processed in batches. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "ejs-checkbox", 31);
    i0.ɵɵtwoWayListener("ngModelChange", function MarketingEmailsPage_Conditional_1_Conditional_36_Template_ejs_checkbox_ngModelChange_29_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.confirmed, $event) || (ctx_r1.confirmed = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(30, "div", 32)(31, "button", 33);
    i0.ɵɵlistener("click", function MarketingEmailsPage_Conditional_1_Conditional_36_Template_button_click_31_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.submit()); });
    i0.ɵɵtext(32);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(33, MarketingEmailsPage_Conditional_1_Conditional_36_Conditional_33_Template, 2, 1, "button", 34);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(34, MarketingEmailsPage_Conditional_1_Conditional_36_Conditional_34_Template, 5, 3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    let tmp_27_0;
    const p_r9 = ctx;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", p_r9.eligible, " eligible recipients");
    i0.ɵɵadvance(3);
    i0.ɵɵrepeater(ctx_r1.entries(p_r9.excluded));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", p_r9.recipients)("allowPaging", true)("pageSettings", i0.ɵɵpureFunction0(21, _c0));
    i0.ɵɵadvance(11);
    i0.ɵɵproperty("dataSource", p_r9.recipients)("fields", i0.ɵɵpureFunction0(22, _c1))("allowFiltering", true)("enabled", !ctx_r1.busy() && !ctx_r1.tested());
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.testContact);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy() || !ctx_r1.testContact || ctx_r1.tested());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.tested() ? "Test accepted" : "Send test email", " ");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1("Schedule (optional; ", ctx_r1.timezone, ")");
    i0.ɵɵadvance();
    i0.ɵɵproperty("enabled", !ctx_r1.busy() && !ctx_r1.submitted());
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.scheduledAt);
    i0.ɵɵproperty("min", ctx_r1.minimumDate);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.confirmed);
    i0.ɵɵproperty("disabled", !ctx_r1.tested() || ctx_r1.submitted() || ctx_r1.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy() || !ctx_r1.tested() || !ctx_r1.confirmed || !p_r9.eligible || ctx_r1.submitted());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.scheduledAt ? "Schedule newsletter" : "Send newsletter", " ");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.submitted() ? 33 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_27_0 = ctx_r1.status()) ? 34 : -1, tmp_27_0);
} }
function MarketingEmailsPage_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 1)(1, "p", 2);
    i0.ɵɵtext(2, " Send a published Resource Center newsletter to opted-in platform CRM contacts. Each recipient uses their linked GiveAnywhere account for referral credit. ");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(3, MarketingEmailsPage_Conditional_1_Conditional_3_Template, 2, 1, "div", 3);
    i0.ɵɵconditionalCreate(4, MarketingEmailsPage_Conditional_1_Conditional_4_Template, 2, 1, "div", 4);
    i0.ɵɵelementStart(5, "form", 5);
    i0.ɵɵlistener("ngSubmit", function MarketingEmailsPage_Conditional_1_Template_form_ngSubmit_5_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.previewAudience()); });
    i0.ɵɵelementStart(6, "h3");
    i0.ɵɵtext(7, "Newsletter and sender");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div", 6)(9, "div")(10, "label", 7);
    i0.ɵɵtext(11, "Marketing template (optional)");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "ejs-dropdownlist", 8);
    i0.ɵɵtwoWayListener("ngModelChange", function MarketingEmailsPage_Conditional_1_Template_ejs_dropdownlist_ngModelChange_12_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.selection.template_id, $event) || (ctx_r1.selection.template_id = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function MarketingEmailsPage_Conditional_1_Template_ejs_dropdownlist_ngModelChange_12_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.selectTemplate()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "div")(14, "label", 9);
    i0.ɵɵtext(15, "Published newsletter");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "ejs-dropdownlist", 10);
    i0.ɵɵtwoWayListener("ngModelChange", function MarketingEmailsPage_Conditional_1_Template_ejs_dropdownlist_ngModelChange_16_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.selection.resource_id, $event) || (ctx_r1.selection.resource_id = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function MarketingEmailsPage_Conditional_1_Template_ejs_dropdownlist_ngModelChange_16_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.invalidate()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "div")(18, "label", 11);
    i0.ɵɵtext(19, "Verified sender");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "ejs-dropdownlist", 12);
    i0.ɵɵtwoWayListener("ngModelChange", function MarketingEmailsPage_Conditional_1_Template_ejs_dropdownlist_ngModelChange_20_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.selection.sender_id, $event) || (ctx_r1.selection.sender_id = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function MarketingEmailsPage_Conditional_1_Template_ejs_dropdownlist_ngModelChange_20_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.invalidate()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "div")(22, "label", 13);
    i0.ɵɵtext(23, "Subject");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "ejs-textbox", 14);
    i0.ɵɵtwoWayListener("ngModelChange", function MarketingEmailsPage_Conditional_1_Template_ejs_textbox_ngModelChange_24_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.selection.subject, $event) || (ctx_r1.selection.subject = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function MarketingEmailsPage_Conditional_1_Template_ejs_textbox_ngModelChange_24_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.invalidate()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(25, "h3");
    i0.ɵɵtext(26, "Audience");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(27, MarketingEmailsPage_Conditional_1_Conditional_27_Template, 2, 0, "p", 2);
    i0.ɵɵelementStart(28, "div", 6)(29, "div")(30, "label", 15);
    i0.ɵɵtext(31, "Account audience");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "ejs-dropdownlist", 16);
    i0.ɵɵtwoWayListener("ngModelChange", function MarketingEmailsPage_Conditional_1_Template_ejs_dropdownlist_ngModelChange_32_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.selection.audience, $event) || (ctx_r1.selection.audience = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function MarketingEmailsPage_Conditional_1_Template_ejs_dropdownlist_ngModelChange_32_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.invalidate()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(33, MarketingEmailsPage_Conditional_1_Conditional_33_Template, 4, 4, "div");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "button", 17);
    i0.ɵɵtext(35, " Preview eligible recipients ");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(36, MarketingEmailsPage_Conditional_1_Conditional_36_Template, 35, 23);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    let tmp_32_0;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.error() ? 3 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.message() ? 4 : -1);
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("dataSource", ctx_r1.options().templates)("fields", ctx_r1.fields)("showClearButton", true)("allowFiltering", true)("enabled", !ctx_r1.busy());
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.selection.template_id);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r1.options().resources)("fields", ctx_r1.fields)("allowFiltering", true)("enabled", !ctx_r1.busy() && !ctx_r1.selection.template_id);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.selection.resource_id);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r1.options().senders)("fields", ctx_r1.fields)("enabled", !ctx_r1.busy());
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.selection.sender_id);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("enabled", !ctx_r1.busy());
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.selection.subject);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.selection.audience === "organizations" ? 27 : -1);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("dataSource", ctx_r1.audiences)("fields", ctx_r1.fields)("enabled", !ctx_r1.busy());
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.selection.audience);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.selection.audience === "groups" ? 33 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy() || !ctx_r1.selection.resource_id || !ctx_r1.selection.sender_id || !ctx_r1.selection.subject.trim());
    i0.ɵɵadvance(2);
    i0.ɵɵconditional((tmp_32_0 = ctx_r1.preview()) ? 36 : -1, tmp_32_0);
} }
export class MarketingEmailsPage {
    service = inject(MarketingEmailsService);
    access = inject(OperationsAccessService);
    allowed = this.access.allowed;
    options = signal({
        resources: [],
        templates: [],
        senders: [],
        groups: [],
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "options" }] : /* istanbul ignore next */ []));
    fields = { text: 'name', value: 'id' };
    audiences = [
        { id: 'organizations', name: 'Organizations' },
        { id: 'individuals', name: 'Individuals' },
        { id: 'groups', name: 'Selected groups' },
    ];
    selection = {
        resource_id: '',
        template_id: '',
        sender_id: '',
        subject: '',
        audience: 'organizations',
        group_ids: [],
    };
    preview = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "preview" }] : /* istanbul ignore next */ []));
    status = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "status" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    message = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []));
    tested = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "tested" }] : /* istanbul ignore next */ []));
    submitted = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "submitted" }] : /* istanbul ignore next */ []));
    testContact = '';
    scheduledAt = null;
    confirmed = false;
    minimumDate = new Date();
    timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    entries = (value) => Object.entries(value);
    reason = (value) => value.replaceAll('_', ' ');
    constructor() {
        if (this.allowed())
            void this.run(async () => {
                const options = await this.service.options();
                this.options.set(options);
                if (!this.selection.sender_id) {
                    this.selection.sender_id =
                        options.senders.find((sender) => sender.name.trim().toLowerCase() === 'no-reply@gogiveanywhere.com')?.id ?? '';
                }
            });
    }
    invalidate() {
        this.preview.set(null);
        this.status.set(null);
        this.tested.set(false);
        this.submitted.set(false);
        this.confirmed = false;
        this.message.set('');
        this.testContact = '';
    }
    selectTemplate() {
        const t = this.options().templates.find((t) => t.id === this.selection.template_id);
        if (t) {
            this.selection.resource_id = t.resource_id ?? '';
            this.selection.subject = t.subject ?? '';
        }
        this.invalidate();
    }
    async previewAudience() {
        this.invalidate();
        await this.run(async () => this.preview.set(await this.service.preview(this.selection)));
    }
    async sendTest() {
        const p = this.preview();
        if (!p || !this.testContact)
            return;
        await this.run(async () => {
            this.status.set(await this.service.test(p.preview_id, this.testContact));
            this.tested.set(true);
            this.message.set('Test accepted for sending. Review it in your inbox before sending to the audience.');
        });
    }
    async submit() {
        const p = this.preview();
        if (!p || !this.tested() || !this.confirmed)
            return;
        await this.run(async () => {
            this.status.set(await this.service.submit(p.preview_id, this.scheduledAt));
            this.submitted.set(true);
            this.message.set('Newsletter queued. Use Refresh delivery status to check progress.');
        });
    }
    async refresh() {
        const p = this.preview();
        if (p)
            await this.run(async () => this.status.set(await this.service.status(p.preview_id)));
    }
    async run(action) {
        this.busy.set(true);
        this.error.set('');
        try {
            await action();
        }
        catch (e) {
            this.error.set(e?.error?.Message ||
                e?.error?.message ||
                e?.message ||
                'Unable to process marketing request.');
        }
        finally {
            this.busy.set(false);
        }
    }
    static ɵfac = function MarketingEmailsPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || MarketingEmailsPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: MarketingEmailsPage, selectors: [["app-marketing-emails"]], features: [i0.ɵɵProvidersFeature([PageService, CheckBoxSelectionService])], decls: 2, vars: 1, consts: [[1, "alert", "alert-warning"], [1, "marketing-panel"], [1, "text-muted"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "status", 1, "alert", "alert-success"], [3, "ngSubmit"], [1, "marketing-fields"], ["for", "marketing-template", 1, "form-lable-update"], ["id", "marketing-template", "name", "template", "placeholder", "Choose a template or select a newsletter below", 3, "ngModelChange", "dataSource", "fields", "showClearButton", "allowFiltering", "enabled", "ngModel"], ["for", "marketing-resource", 1, "form-lable-update"], ["id", "marketing-resource", "name", "resource", "placeholder", "Select newsletter", 3, "ngModelChange", "dataSource", "fields", "allowFiltering", "enabled", "ngModel"], ["for", "marketing-sender", 1, "form-lable-update"], ["id", "marketing-sender", "name", "sender", "placeholder", "Select verified email address", 3, "ngModelChange", "dataSource", "fields", "enabled", "ngModel"], ["for", "marketing-subject", 1, "form-lable-update"], ["id", "marketing-subject", "name", "subject", "placeholder", "Newsletter subject", 3, "ngModelChange", "enabled", "ngModel"], ["for", "marketing-audience", 1, "form-lable-update"], ["id", "marketing-audience", "name", "audience", 3, "ngModelChange", "dataSource", "fields", "enabled", "ngModel"], ["ejs-button", "", "type", "submit", "cssClass", "btn custom-btn purpleBtn", 3, "disabled"], ["for", "marketing-groups", 1, "form-lable-update"], ["id", "marketing-groups", "name", "groups", "mode", "CheckBox", "placeholder", "Select groups", 3, "ngModelChange", "dataSource", "fields", "enabled", "ngModel"], ["aria-label", "Recipient preview", 1, "marketing-step"], [3, "dataSource", "allowPaging", "pageSettings"], ["field", "name", "headerText", "Recipient", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "email", "headerText", "Email address", "textAlign", "Left", "headerTextAlign", "Left"], ["aria-label", "Test newsletter", 1, "marketing-step"], ["for", "marketing-test", 1, "form-lable-update"], ["id", "marketing-test", "placeholder", "Choose an opted-in test contact", 3, "ngModelChange", "dataSource", "fields", "allowFiltering", "enabled", "ngModel"], ["ejs-button", "", "cssClass", "btn custom-btn lightBtn", 3, "click", "disabled"], ["aria-label", "Send newsletter", 1, "marketing-step"], ["for", "marketing-date", 1, "form-lable-update"], ["id", "marketing-date", "placeholder", "Leave blank to send now", 3, "ngModelChange", "enabled", "ngModel", "min"], ["label", "I reviewed the test email and confirm this audience.", 3, "ngModelChange", "ngModel", "disabled"], [1, "marketing-actions"], ["ejs-button", "", "cssClass", "btn custom-btn purpleBtn", 3, "click", "disabled"], ["ejs-button", "", "cssClass", "btn custom-btn lightBtn", 3, "disabled"], ["role", "status"]], template: function MarketingEmailsPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵconditionalCreate(0, MarketingEmailsPage_Conditional_0_Template, 2, 0, "div", 0)(1, MarketingEmailsPage_Conditional_1_Template, 37, 27, "div", 1);
        } if (rf & 2) {
            i0.ɵɵconditional(!ctx.allowed() ? 0 : 1);
        } }, dependencies: [FormsModule, i1.ɵNgNoValidate, i1.NgControlStatus, i1.NgControlStatusGroup, i1.NgModel, i1.NgForm, ButtonModule, i2.ButtonComponent, CheckBoxModule, i2.CheckBoxComponent, DropDownListModule, i3.DropDownListComponent, MultiSelectModule, i3.MultiSelectComponent, TextBoxModule, i4.TextBoxComponent, DateTimePickerModule, i5.DateTimePickerComponent, GridModule, i6.GridComponent, i6.ColumnDirective, i6.ColumnsDirective, i6.AggregateColumnDirective, i6.AggregateColumnsDirective], styles: ["[_nghost-%COMP%] {\n  display: block;\n  min-width: 0;\n}\n.marketing-panel[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 24px;\n  border-radius: 8px;\n}\nh3[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 700;\n  margin: 24px 0 16px;\n}\n.marketing-fields[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 20px;\n  margin-bottom: 24px;\n}\nlabel[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 8px;\n}\n.marketing-step[_ngcontent-%COMP%] {\n  border-top: 1px solid #e2e6ed;\n  margin-top: 28px;\n  padding-top: 4px;\n}\n.marketing-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-top: 20px;\n}\n.marketing-step[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] {\n  margin: 16px 0;\n}\n.text-muted[_ngcontent-%COMP%] {\n  font-size: 14px;\n  line-height: 1.6;\n}\n@media (max-width: 767px) {\n  .marketing-fields[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .marketing-panel[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MarketingEmailsPage, [{
        type: Component,
        args: [{ selector: 'app-marketing-emails', imports: [
                    FormsModule,
                    ButtonModule,
                    CheckBoxModule,
                    DropDownListModule,
                    MultiSelectModule,
                    TextBoxModule,
                    DateTimePickerModule,
                    GridModule,
                ], providers: [PageService, CheckBoxSelectionService], template: "@if (!allowed()) {\n<div class=\"alert alert-warning\">\n  Platform marketing operator access is required.\n</div>\n} @else {\n<div class=\"marketing-panel\">\n  <p class=\"text-muted\">\n    Send a published Resource Center newsletter to opted-in platform CRM\n    contacts. Each recipient uses their linked GiveAnywhere account for referral\n    credit.\n  </p>\n  @if (error()) {\n  <div class=\"alert alert-danger\" role=\"alert\">{{ error() }}</div>\n  } @if (message()) {\n  <div class=\"alert alert-success\" role=\"status\">{{ message() }}</div>\n  }\n  <form (ngSubmit)=\"previewAudience()\">\n    <h3>Newsletter and sender</h3>\n    <div class=\"marketing-fields\">\n      <div>\n        <label for=\"marketing-template\" class=\"form-lable-update\"\n          >Marketing template (optional)</label\n        >\n        <ejs-dropdownlist\n          id=\"marketing-template\"\n          name=\"template\"\n          [dataSource]=\"options().templates\"\n          [fields]=\"fields\"\n          [showClearButton]=\"true\"\n          [allowFiltering]=\"true\"\n          [enabled]=\"!busy()\"\n          [(ngModel)]=\"selection.template_id\"\n          (ngModelChange)=\"selectTemplate()\"\n          placeholder=\"Choose a template or select a newsletter below\"\n        />\n      </div>\n      <div>\n        <label for=\"marketing-resource\" class=\"form-lable-update\"\n          >Published newsletter</label\n        >\n        <ejs-dropdownlist\n          id=\"marketing-resource\"\n          name=\"resource\"\n          [dataSource]=\"options().resources\"\n          [fields]=\"fields\"\n          [allowFiltering]=\"true\"\n          [enabled]=\"!busy() && !selection.template_id\"\n          [(ngModel)]=\"selection.resource_id\"\n          (ngModelChange)=\"invalidate()\"\n          placeholder=\"Select newsletter\"\n        />\n      </div>\n      <div>\n        <label for=\"marketing-sender\" class=\"form-lable-update\"\n          >Verified sender</label\n        >\n        <ejs-dropdownlist\n          id=\"marketing-sender\"\n          name=\"sender\"\n          [dataSource]=\"options().senders\"\n          [fields]=\"fields\"\n          [enabled]=\"!busy()\"\n          [(ngModel)]=\"selection.sender_id\"\n          (ngModelChange)=\"invalidate()\"\n          placeholder=\"Select verified email address\"\n        />\n      </div>\n      <div>\n        <label for=\"marketing-subject\" class=\"form-lable-update\">Subject</label>\n        <ejs-textbox\n          id=\"marketing-subject\"\n          name=\"subject\"\n          [enabled]=\"!busy()\"\n          [(ngModel)]=\"selection.subject\"\n          (ngModelChange)=\"invalidate()\"\n          placeholder=\"Newsletter subject\"\n        />\n      </div>\n    </div>\n    <h3>Audience</h3>\n    @if (selection.audience === 'organizations') {\n    <p class=\"text-muted\">Only onboarded organization accounts are eligible.</p>\n    }\n    <div class=\"marketing-fields\">\n      <div>\n        <label for=\"marketing-audience\" class=\"form-lable-update\"\n          >Account audience</label\n        >\n        <ejs-dropdownlist\n          id=\"marketing-audience\"\n          name=\"audience\"\n          [dataSource]=\"audiences\"\n          [fields]=\"fields\"\n          [enabled]=\"!busy()\"\n          [(ngModel)]=\"selection.audience\"\n          (ngModelChange)=\"invalidate()\"\n        />\n      </div>\n      @if (selection.audience === 'groups') {\n      <div>\n        <label for=\"marketing-groups\" class=\"form-lable-update\"\n          >Platform contact groups</label\n        >\n        <ejs-multiselect\n          id=\"marketing-groups\"\n          name=\"groups\"\n          mode=\"CheckBox\"\n          [dataSource]=\"options().groups\"\n          [fields]=\"fields\"\n          [enabled]=\"!busy()\"\n          [(ngModel)]=\"selection.group_ids\"\n          (ngModelChange)=\"invalidate()\"\n          placeholder=\"Select groups\"\n        />\n      </div>\n      }\n    </div>\n    <button\n      ejs-button\n      type=\"submit\"\n      cssClass=\"btn custom-btn purpleBtn\"\n      [disabled]=\"\n          busy() || !selection.resource_id || !selection.sender_id || !selection.subject.trim()\n        \"\n    >\n      Preview eligible recipients\n    </button>\n  </form>\n  @if (preview(); as p) {\n  <section class=\"marketing-step\" aria-label=\"Recipient preview\">\n    <h3>{{ p.eligible }} eligible recipients</h3>\n    <p class=\"text-muted\">\n      Duplicate accounts and email addresses are removed. Opt-in, account\n      mapping, referral availability, and delivery eligibility are checked again\n      before sending.\n    </p>\n    @for (item of entries(p.excluded); track item[0]) {\n    <p>{{ reason(item[0]) }}: <strong>{{ item[1] }}</strong></p>\n    }\n    <ejs-grid\n      [dataSource]=\"p.recipients\"\n      [allowPaging]=\"true\"\n      [pageSettings]=\"{ pageSize: 10 }\"\n    >\n      <e-columns\n        ><e-column\n          field=\"name\"\n          headerText=\"Recipient\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\" /><e-column\n          field=\"email\"\n          headerText=\"Email address\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n      /></e-columns>\n    </ejs-grid>\n  </section>\n  <section class=\"marketing-step\" aria-label=\"Test newsletter\">\n    <h3>Send a test</h3>\n    <p class=\"text-muted\">\n      This sends a real email to the selected eligible contact, using that\n      contact\u2019s own referral code.\n    </p>\n    <label for=\"marketing-test\" class=\"form-lable-update\">Test recipient</label>\n    <ejs-dropdownlist\n      id=\"marketing-test\"\n      [dataSource]=\"p.recipients\"\n      [fields]=\"{ text: 'email', value: 'id' }\"\n      [allowFiltering]=\"true\"\n      [enabled]=\"!busy() && !tested()\"\n      [(ngModel)]=\"testContact\"\n      placeholder=\"Choose an opted-in test contact\"\n    />\n    <button\n      ejs-button\n      cssClass=\"btn custom-btn lightBtn\"\n      [disabled]=\"busy() || !testContact || tested()\"\n      (click)=\"sendTest()\"\n    >\n      {{ tested() ? 'Test accepted' : 'Send test email' }}\n    </button>\n  </section>\n  <section class=\"marketing-step\" aria-label=\"Send newsletter\">\n    <h3>Send or schedule</h3>\n    <label for=\"marketing-date\" class=\"form-lable-update\"\n      >Schedule (optional; {{ timezone }})</label\n    >\n    <ejs-datetimepicker\n      id=\"marketing-date\"\n      [enabled]=\"!busy() && !submitted()\"\n      [(ngModel)]=\"scheduledAt\"\n      [min]=\"minimumDate\"\n      placeholder=\"Leave blank to send now\"\n    />\n    <p class=\"text-muted\">\n      Scheduled delivery starts on or after this time. Larger audiences are\n      processed in batches.\n    </p>\n    <ejs-checkbox\n      label=\"I reviewed the test email and confirm this audience.\"\n      [(ngModel)]=\"confirmed\"\n      [disabled]=\"!tested() || submitted() || busy()\"\n    />\n    <div class=\"marketing-actions\">\n      <button\n        ejs-button\n        cssClass=\"btn custom-btn purpleBtn\"\n        [disabled]=\"busy() || !tested() || !confirmed || !p.eligible || submitted()\"\n        (click)=\"submit()\"\n      >\n        {{ scheduledAt ? 'Schedule newsletter' : 'Send newsletter' }}\n      </button>\n      @if (submitted()) {\n      <button\n        ejs-button\n        cssClass=\"btn custom-btn lightBtn\"\n        [disabled]=\"busy()\"\n        (click)=\"refresh()\"\n      >\n        Refresh delivery status\n      </button>\n      }\n    </div>\n    @if (status(); as state) {\n    <p role=\"status\">Status: {{ reason(state.status) }}</p>\n    @for (item of entries(state.counts || {}); track item[0]) {\n    <p>{{ reason(item[0]) }}: {{ item[1] }}</p>\n    } @if (state.status === 'needs_review') {\n    <p class=\"alert alert-warning\">\n      Some deliveries need operator review. They will not be retried\n      automatically to avoid duplicate emails.\n    </p>\n    } }\n  </section>\n  }\n</div>\n}\n", styles: [":host {\n  display: block;\n  min-width: 0;\n}\n.marketing-panel {\n  background: #fff;\n  padding: 24px;\n  border-radius: 8px;\n}\nh3 {\n  font-size: 18px;\n  font-weight: 700;\n  margin: 24px 0 16px;\n}\n.marketing-fields {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 20px;\n  margin-bottom: 24px;\n}\nlabel {\n  display: block;\n  margin-bottom: 8px;\n}\n.marketing-step {\n  border-top: 1px solid #e2e6ed;\n  margin-top: 28px;\n  padding-top: 4px;\n}\n.marketing-actions {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-top: 20px;\n}\n.marketing-step > button {\n  margin: 16px 0;\n}\n.text-muted {\n  font-size: 14px;\n  line-height: 1.6;\n}\n@media (max-width: 767px) {\n  .marketing-fields {\n    grid-template-columns: 1fr;\n  }\n  .marketing-panel {\n    padding: 16px;\n  }\n}\n"] }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(MarketingEmailsPage, { className: "MarketingEmailsPage", filePath: "src/app/features/operations/marketing-emails.page.ts", lineNumber: 37 }); })();
