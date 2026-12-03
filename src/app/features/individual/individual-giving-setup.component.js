import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import { GivingSetupForm } from './giving-setup.form';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GridModule } from '@syncfusion/ej2-angular-grids';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonModule, RadioButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { DatePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-grids";
import * as i3 from "@syncfusion/ej2-angular-calendars";
import * as i4 from "@syncfusion/ej2-angular-dropdowns";
import * as i5 from "@syncfusion/ej2-angular-inputs";
import * as i6 from "@angular/forms";
const _c0 = () => ({ text: "name", value: "id" });
const _c1 = () => ({ text: "organizationName", value: "organizationId" });
const _c2 = () => ({ text: "name", value: "value" });
function IndividualGivingSetupComponent_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 7);
    i0.ɵɵtext(1, "Please wait\u2026");
    i0.ɵɵelementEnd();
} }
function IndividualGivingSetupComponent_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function IndividualGivingSetupComponent_Conditional_13_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 29);
} if (rf & 2) {
    const campaign_r2 = i0.ɵɵnextContext();
    i0.ɵɵproperty("src", campaign_r2["image_url"], i0.ɵɵsanitizeUrl);
} }
function IndividualGivingSetupComponent_Conditional_13_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "progress", 30);
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵpipe(6, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8);
    i0.ɵɵpipe(9, "number");
    i0.ɵɵpipe(10, "currency");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const campaign_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(2, 6, (campaign_r2["goal_amount"] || 0) - (campaign_r2["received_amount"] || 0)), " remaining ");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("value", campaign_r2["received_amount"] || 0)("max", campaign_r2["goal_amount"] || 1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind1(6, 8, campaign_r2["received_amount"] || 0), " raised");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2(" ", i0.ɵɵpipeBind2(9, 10, campaign_r2["percent_goal"] || 0, "1.0-2"), "% of ", i0.ɵɵpipeBind1(10, 13, campaign_r2["goal_amount"] || 0), " goal ");
} }
function IndividualGivingSetupComponent_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h2", 13);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(2, IndividualGivingSetupComponent_Conditional_13_Conditional_2_Template, 1, 1, "img", 29);
    i0.ɵɵelementStart(3, "h3");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(5, IndividualGivingSetupComponent_Conditional_13_Conditional_5_Template, 11, 15);
    i0.ɵɵelementStart(6, "h3");
    i0.ɵɵtext(7, "Description");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "p");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const campaign_r2 = ctx;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(campaign_r2["owner_name"]);
    i0.ɵɵadvance();
    i0.ɵɵconditional(campaign_r2["image_url"] ? 2 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(campaign_r2["campaign"]);
    i0.ɵɵadvance();
    i0.ɵɵconditional(campaign_r2["show_details"] ? 5 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(campaign_r2["description"]);
} }
function IndividualGivingSetupComponent_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h2", 13);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "p");
    i0.ɵɵtext(3, "Campaign details are not available yet.");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.campaigns()[0]?.name || "Campaign");
} }
function IndividualGivingSetupComponent_Conditional_22_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Nonprofit name ");
    i0.ɵɵelement(2, "ejs-textbox", 31);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 32);
    i0.ɵɵlistener("click", function IndividualGivingSetupComponent_Conditional_22_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.searchOrganizations()); });
    i0.ɵɵtext(4, " Search ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "label");
    i0.ɵɵtext(6, "Organization ");
    i0.ɵɵelementStart(7, "ejs-dropdownlist", 33);
    i0.ɵɵlistener("change", function IndividualGivingSetupComponent_Conditional_22_Template_ejs_dropdownlist_change_7_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectOrganization($event.value)); });
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("formControl", ctx_r0.organizationSearch);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r0.organizations())("fields", i0.ɵɵpureFunction0(5, _c1))("allowFiltering", true);
} }
function IndividualGivingSetupComponent_Conditional_29_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 8);
    i0.ɵɵtext(1, "Donation date is required.");
    i0.ɵɵelementEnd();
} }
function IndividualGivingSetupComponent_Conditional_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 8);
    i0.ɵɵtext(1, "Enter an amount of at least $1.");
    i0.ɵɵelementEnd();
} }
function IndividualGivingSetupComponent_Conditional_34_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "currency");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Processing fee estimate: ", i0.ɵɵpipeBind1(2, 1, ctx_r0.processingFee()));
} }
function IndividualGivingSetupComponent_Conditional_34_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Processing fee estimate is unavailable.");
    i0.ɵɵelementEnd();
} }
function IndividualGivingSetupComponent_Conditional_34_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx);
} }
function IndividualGivingSetupComponent_Conditional_34_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "End Date (optional) ");
    i0.ɵɵelement(2, "ejs-datepicker", 34);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "label");
    i0.ɵɵtext(4, "Frequency ");
    i0.ɵɵelement(5, "ejs-dropdownlist", 35);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "label");
    i0.ɵɵtext(7, "Tip Percent ");
    i0.ɵɵelement(8, "ejs-numerictextbox", 36);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelement(9, "ejs-checkbox", 37);
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(10, IndividualGivingSetupComponent_Conditional_34_Conditional_10_Template, 3, 3, "p");
    i0.ɵɵconditionalCreate(11, IndividualGivingSetupComponent_Conditional_34_Conditional_11_Template, 2, 0, "p");
    i0.ɵɵconditionalCreate(12, IndividualGivingSetupComponent_Conditional_34_Conditional_12_Template, 2, 1, "p");
} if (rf & 2) {
    let tmp_14_0;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("strictMode", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.frequencies)("fields", i0.ɵɵpureFunction0(9, _c2))("allowFiltering", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("min", 0)("max", 100);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.processingFee() !== null ? 10 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.processingFee() === null ? 11 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_14_0 = ctx_r0.feeDetails()?.["note"]) ? 12 : -1, tmp_14_0);
} }
function IndividualGivingSetupComponent_Conditional_35_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 18);
    i0.ɵɵelement(1, "ejs-radiobutton", 38);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelement(2, "ejs-radiobutton", 39);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", false);
    i0.ɵɵcontrol();
} }
function IndividualGivingSetupComponent_Conditional_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 8);
    i0.ɵɵtext(1, "Please select a ready payment source or add a new payment source.");
    i0.ɵɵelementEnd();
} }
function IndividualGivingSetupComponent_ng_template_44_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "ejs-radiobutton", 40);
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const data_r4 = ctx.$implicit;
    i0.ɵɵproperty("value", data_r4.id)("disabled", !data_r4.ready || !data_r4.id);
    i0.ɵɵattribute("aria-label", "Select " + data_r4.name + " " + data_r4.account);
    i0.ɵɵcontrol();
} }
export class IndividualGivingSetupComponent extends GivingSetupForm {
    static ɵfac = /*@__PURE__*/ (() => { let ɵIndividualGivingSetupComponent_BaseFactory; return function IndividualGivingSetupComponent_Factory(__ngFactoryType__) { return (ɵIndividualGivingSetupComponent_BaseFactory || (ɵIndividualGivingSetupComponent_BaseFactory = i0.ɵɵgetInheritedFactory(IndividualGivingSetupComponent)))(__ngFactoryType__ || IndividualGivingSetupComponent); }; })();
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IndividualGivingSetupComponent, selectors: [["app-individual-giving-setup"]], features: [i0.ɵɵInheritDefinitionFeature], decls: 58, vars: 30, consts: [["template", ""], ["heroImage", "/assets/individual-dashboard/pledge-donate-sm.png", 3, "title", "titleLight", "active"], [1, "pledge-edit-page", 3, "ngSubmit", "formGroup"], [1, "individual-actions"], ["ejs-button", "", "type", "button", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", 3, "click"], ["ejs-button", "", "routerLink", "/individualdashboard/settings", 1, "btn", "custom-btn", "greenBtn", "py-2", 3, "queryParams"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "disabled"], ["role", "status"], ["role", "alert"], [1, "pledge-edit-layout"], [1, "platform-panel", "pledge-edit-summary"], [1, "pledge-edit-content"], [1, "platform-panel", "pledge-edit-contribution"], [1, "individual-section-title"], [1, "individual-form-panel"], ["popupHeight", "280px", "formControlName", "campaign", 3, "change", "dataSource", "fields", "readonly", "allowFiltering"], ["formControlName", "date", "format", "MM/dd/yyyy", "placeholder", "Select date", 3, "readonly", "firstDayOfWeek", "strictMode"], ["formControlName", "amount", "format", "c2", "currency", "USD", "placeholder", "Enter Amount", 3, "decimals"], [1, "pledge-edit-options"], [1, "platform-panel"], [1, "table-responsive", "table-shield-box"], [3, "dataSource", "allowSelection"], ["headerText", "Select", "width", "85", "textAlign", "Center", "headerTextAlign", "Center"], ["field", "name", "headerText", "Nick Name", "width", "150", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "account", "headerText", "Account", "width", "160", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "accountType", "headerText", "Account Type", "width", "150", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "status", "headerText", "Status", "width", "110", "textAlign", "Left", "headerTextAlign", "Left"], [1, "platform-panel", "pledge-edit-help"], ["controls", "", "preload", "none", 3, "src"], ["alt", "Campaign", 3, "src"], ["aria-label", "Campaign funding progress", 3, "value", "max"], ["placeholder", "Search nonprofit by name", 3, "formControl"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], ["popupHeight", "280px", 3, "change", "dataSource", "fields", "allowFiltering"], ["formControlName", "endDate", "format", "MM/dd/yyyy", 3, "strictMode"], ["formControlName", "frequency", "popupHeight", "280px", 3, "dataSource", "fields", "allowFiltering"], ["formControlName", "tipPercent", 3, "min", "max"], ["label", "Cover processing fees", "formControlName", "coverFees"], ["formControlName", "emailLink", "name", "pledgePaymentMode", "label", "I Will Manually Make My Pledge Donation from my dashboard or Email payment link", 3, "value"], ["formControlName", "emailLink", "name", "pledgePaymentMode", "label", "Automatically Deduct My Pledge Balance on the Pledge Due Date", 3, "value"], ["formControlName", "paymentSource", "name", "pledgePaymentSource", 3, "value", "disabled"]], template: function IndividualGivingSetupComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "app-individual-feature-shell", 1)(1, "form", 2);
            i0.ɵɵlistener("ngSubmit", function IndividualGivingSetupComponent_Template_form_ngSubmit_1_listener() { return ctx.save(); });
            i0.ɵɵelementStart(2, "div", 3)(3, "button", 4);
            i0.ɵɵlistener("click", function IndividualGivingSetupComponent_Template_button_click_3_listener() { return ctx.cancel(); });
            i0.ɵɵtext(4, " Go Back ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "a", 5);
            i0.ɵɵtext(6, "New Payment Source");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "button", 6);
            i0.ɵɵtext(8);
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(9, IndividualGivingSetupComponent_Conditional_9_Template, 2, 0, "p", 7);
            i0.ɵɵconditionalCreate(10, IndividualGivingSetupComponent_Conditional_10_Template, 2, 1, "p", 8);
            i0.ɵɵelementStart(11, "div", 9)(12, "aside", 10);
            i0.ɵɵconditionalCreate(13, IndividualGivingSetupComponent_Conditional_13_Template, 10, 5)(14, IndividualGivingSetupComponent_Conditional_14_Template, 4, 1);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "section", 11)(16, "p");
            i0.ɵɵtext(17, "You may edit or cancel your gift at any time prior to the transaction date.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(18, "section", 12)(19, "h2", 13);
            i0.ɵɵtext(20, "Contribution Information");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "div", 14);
            i0.ɵɵconditionalCreate(22, IndividualGivingSetupComponent_Conditional_22_Template, 8, 6);
            i0.ɵɵelementStart(23, "label");
            i0.ɵɵtext(24, "Campaign ");
            i0.ɵɵelementStart(25, "ejs-dropdownlist", 15);
            i0.ɵɵlistener("change", function IndividualGivingSetupComponent_Template_ejs_dropdownlist_change_25_listener($event) { return ctx.selectCampaign($event.value); });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(26, "label");
            i0.ɵɵtext(27);
            i0.ɵɵelement(28, "ejs-datepicker", 16);
            i0.ɵɵcontrolCreate();
            i0.ɵɵconditionalCreate(29, IndividualGivingSetupComponent_Conditional_29_Template, 2, 0, "small", 8);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "label");
            i0.ɵɵtext(31, "Amount ");
            i0.ɵɵelement(32, "ejs-numerictextbox", 17);
            i0.ɵɵcontrolCreate();
            i0.ɵɵconditionalCreate(33, IndividualGivingSetupComponent_Conditional_33_Template, 2, 0, "small", 8);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(34, IndividualGivingSetupComponent_Conditional_34_Template, 13, 10);
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(35, IndividualGivingSetupComponent_Conditional_35_Template, 3, 2, "div", 18);
            i0.ɵɵelementStart(36, "section", 19)(37, "h2", 13);
            i0.ɵɵtext(38, "Payment Sources");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(39, IndividualGivingSetupComponent_Conditional_39_Template, 2, 0, "p", 8);
            i0.ɵɵelementStart(40, "div", 20)(41, "ejs-grid", 21)(42, "e-columns")(43, "e-column", 22);
            i0.ɵɵtemplate(44, IndividualGivingSetupComponent_ng_template_44_Template, 1, 3, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
            i0.ɵɵelement(46, "e-column", 23)(47, "e-column", 24)(48, "e-column", 25)(49, "e-column", 26);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(50, "p");
            i0.ɵɵtext(51, "Only payment sources in the ready state can be selected.");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(52, "details", 27)(53, "summary");
            i0.ɵɵtext(54);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(55, "p");
            i0.ɵɵtext(56, " Select your contribution amount, date and a ready payment source. Review your choices before saving. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(57, "video", 28);
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            let tmp_10_0;
            i0.ɵɵproperty("title", ctx.editing ? "Edit" : "Set Up")("titleLight", ctx.form.controls.type.value === "recurring" ? "Recurring Donation" : "Pledge Donation")("active", ctx.form.controls.type.value === "recurring" ? "recurringdonations" : "pledgedonation");
            i0.ɵɵadvance();
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("queryParams", ctx.paymentSourceQuery);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.busy() || !ctx.detailsReady());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.form.controls.type.value === "recurring" ? "Save Recurring Donation" : "Save Pledge Donation", " ");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.busy() ? 9 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.error() ? 10 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵconditional((tmp_10_0 = ctx.campaignDetails()) ? 13 : 14, tmp_10_0);
            i0.ɵɵadvance(9);
            i0.ɵɵconditional(ctx.selectingOrganization() ? 22 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("dataSource", ctx.campaigns())("fields", i0.ɵɵpureFunction0(29, _c0))("readonly", ctx.editing)("allowFiltering", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1("", ctx.form.controls.type.value === "recurring" ? "Start Date" : "Pledge Due Date", " ");
            i0.ɵɵadvance();
            i0.ɵɵproperty("readonly", ctx.editing && ctx.form.controls.type.value === "recurring")("firstDayOfWeek", 1)("strictMode", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.form.controls.date.touched && ctx.form.controls.date.invalid ? 29 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("decimals", 2);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.form.controls.amount.touched && ctx.form.controls.amount.invalid ? 33 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.form.controls.type.value === "recurring" ? 34 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.form.controls.type.value === "pledge" ? 35 : -1);
            i0.ɵɵadvance(4);
            i0.ɵɵconditional(ctx.form.controls.paymentSource.touched && ctx.form.controls.paymentSource.invalid ? 39 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("dataSource", ctx.walletRows())("allowSelection", false);
            i0.ɵɵadvance(13);
            i0.ɵɵtextInterpolate1(" Video Hints \u2014 ", ctx.form.controls.type.value === "recurring" ? "Recurring Donations" : "Future Pledge Donations", " ");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("src", ctx.form.controls.type.value === "recurring" ? "https://gany-content-145505076425.s3.us-east-1.amazonaws.com/00000000-0000-0000-0000-000000000000/video/Recurring+Donation.mp4" : "https://gany-content-145505076425.s3.us-east-1.amazonaws.com/00000000-0000-0000-0000-000000000000/video/Pledge+Donation.mp4", i0.ɵɵsanitizeUrl);
        } }, dependencies: [ButtonModule, i1.ButtonComponent, RouterLink,
            GridModule, i2.GridComponent, i2.ColumnDirective, i2.ColumnsDirective, i2.AggregateColumnDirective, i2.AggregateColumnsDirective, DatePickerModule, i3.DatePickerComponent, DropDownListModule, i4.DropDownListComponent, IndividualFeatureShellComponent,
            NumericTextBoxModule, i5.NumericTextBoxComponent, RadioButtonModule, i1.RadioButtonComponent, CheckBoxModule, i1.CheckBoxComponent, ReactiveFormsModule, i6.ɵNgNoValidate, i6.NgControlStatus, i6.NgControlStatusGroup, i6.FormControlDirective, i6.FormGroupDirective, i6.FormControlName, TextBoxModule, i5.TextBoxComponent, CurrencyPipe,
            DecimalPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IndividualGivingSetupComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-giving-setup', imports: [
                    ButtonModule,
                    CurrencyPipe,
                    DecimalPipe,
                    RouterLink,
                    GridModule,
                    DatePickerModule,
                    DropDownListModule,
                    IndividualFeatureShellComponent,
                    NumericTextBoxModule,
                    RadioButtonModule,
                    CheckBoxModule,
                    ReactiveFormsModule,
                    TextBoxModule,
                ], template: "<app-individual-feature-shell\n  [title]=\"editing ? 'Edit' : 'Set Up'\"\n  [titleLight]=\"form.controls.type.value === 'recurring' ? 'Recurring Donation' : 'Pledge Donation'\"\n  [active]=\"form.controls.type.value === 'recurring' ? 'recurringdonations' : 'pledgedonation'\"\n  heroImage=\"/assets/individual-dashboard/pledge-donate-sm.png\"\n>\n  <form class=\"pledge-edit-page\" [formGroup]=\"form\" (ngSubmit)=\"save()\">\n    <div class=\"individual-actions\">\n      <button\n        ejs-button\n        type=\"button\"\n        class=\"ga-back-button btn custom-btn lightBtn py-2\"\n        (click)=\"cancel()\"\n      >\n        Go Back\n      </button>\n      <a\n        ejs-button\n        class=\"btn custom-btn greenBtn py-2\"\n        routerLink=\"/individualdashboard/settings\"\n        [queryParams]=\"paymentSourceQuery\"\n        >New Payment Source</a\n      >\n      <button\n        ejs-button\n        type=\"submit\"\n        class=\"btn custom-btn addstoreBtn py-2\"\n        [disabled]=\"busy() || !detailsReady()\"\n      >\n        {{\n          form.controls.type.value === 'recurring'\n            ? 'Save Recurring Donation'\n            : 'Save Pledge Donation'\n        }}\n      </button>\n    </div>\n    @if (busy()) {\n      <p role=\"status\">Please wait\u2026</p>\n    }\n    @if (error()) {\n      <p role=\"alert\">{{ error() }}</p>\n    }\n    <div class=\"pledge-edit-layout\">\n      <aside class=\"platform-panel pledge-edit-summary\">\n        @if (campaignDetails(); as campaign) {\n          <h2 class=\"individual-section-title\">{{ campaign['owner_name'] }}</h2>\n          @if (campaign['image_url']) {\n            <img [src]=\"campaign['image_url']\" alt=\"Campaign\" />\n          }\n          <h3>{{ campaign['campaign'] }}</h3>\n          @if (campaign['show_details']) {\n            <p>\n              {{\n                (campaign['goal_amount'] || 0) - (campaign['received_amount'] || 0) | currency\n              }}\n              remaining\n            </p>\n            <progress\n              [value]=\"campaign['received_amount'] || 0\"\n              [max]=\"campaign['goal_amount'] || 1\"\n              aria-label=\"Campaign funding progress\"\n            ></progress>\n            <p>{{ campaign['received_amount'] || 0 | currency }} raised</p>\n            <p>\n              {{ campaign['percent_goal'] || 0 | number: '1.0-2' }}% of\n              {{ campaign['goal_amount'] || 0 | currency }} goal\n            </p>\n          }\n          <h3>Description</h3>\n          <p>{{ campaign['description'] }}</p>\n        } @else {\n          <h2 class=\"individual-section-title\">{{ campaigns()[0]?.name || 'Campaign' }}</h2>\n          <p>Campaign details are not available yet.</p>\n        }\n      </aside>\n      <section class=\"pledge-edit-content\">\n        <p>You may edit or cancel your gift at any time prior to the transaction date.</p>\n        <section class=\"platform-panel pledge-edit-contribution\">\n          <h2 class=\"individual-section-title\">Contribution Information</h2>\n          <div class=\"individual-form-panel\">\n            @if (selectingOrganization()) {\n              <label\n                >Nonprofit name\n                <ejs-textbox\n                  [formControl]=\"organizationSearch\"\n                  placeholder=\"Search nonprofit by name\"\n                />\n              </label>\n              <button ejs-button type=\"button\" [disabled]=\"busy()\" (click)=\"searchOrganizations()\">\n                Search\n              </button>\n              <label\n                >Organization\n                <ejs-dropdownlist\n                  [dataSource]=\"organizations()\"\n                  [fields]=\"{ text: 'organizationName', value: 'organizationId' }\"\n                  [allowFiltering]=\"true\"\n                  popupHeight=\"280px\"\n                  (change)=\"selectOrganization($event.value)\"\n                />\n              </label>\n            }\n            <label\n              >Campaign\n              <ejs-dropdownlist\n                popupHeight=\"280px\"\n                formControlName=\"campaign\"\n                [dataSource]=\"campaigns()\"\n                [fields]=\"{ text: 'name', value: 'id' }\"\n                [readonly]=\"editing\"\n                (change)=\"selectCampaign($event.value)\"\n                [allowFiltering]=\"true\"\n              />\n            </label>\n            <label\n              >{{ form.controls.type.value === 'recurring' ? 'Start Date' : 'Pledge Due Date' }}\n              <ejs-datepicker\n                formControlName=\"date\"\n                [readonly]=\"editing && form.controls.type.value === 'recurring'\"\n                format=\"MM/dd/yyyy\"\n                [firstDayOfWeek]=\"1\"\n                [strictMode]=\"true\"\n                placeholder=\"Select date\"\n              />\n              @if (form.controls.date.touched && form.controls.date.invalid) {\n                <small role=\"alert\">Donation date is required.</small>\n              }\n            </label>\n            <label\n              >Amount\n              <ejs-numerictextbox\n                formControlName=\"amount\"\n                format=\"c2\"\n                currency=\"USD\"\n                [decimals]=\"2\"\n                placeholder=\"Enter Amount\"\n              />\n              @if (form.controls.amount.touched && form.controls.amount.invalid) {\n                <small role=\"alert\">Enter an amount of at least $1.</small>\n              }\n            </label>\n            @if (form.controls.type.value === 'recurring') {\n              <label\n                >End Date (optional)\n                <ejs-datepicker formControlName=\"endDate\" [strictMode]=\"true\" format=\"MM/dd/yyyy\" />\n              </label>\n              <label\n                >Frequency\n                <ejs-dropdownlist\n                  formControlName=\"frequency\"\n                  [dataSource]=\"frequencies\"\n                  [fields]=\"{ text: 'name', value: 'value' }\"\n                  popupHeight=\"280px\"\n                  [allowFiltering]=\"true\"\n                />\n              </label>\n              <label\n                >Tip Percent\n                <ejs-numerictextbox formControlName=\"tipPercent\" [min]=\"0\" [max]=\"100\" />\n              </label>\n              <ejs-checkbox label=\"Cover processing fees\" formControlName=\"coverFees\" />\n              @if (processingFee() !== null) {\n                <p>Processing fee estimate: {{ processingFee() | currency }}</p>\n              }\n              @if (processingFee() === null) {\n                <p>Processing fee estimate is unavailable.</p>\n              }\n              @if (feeDetails()?.['note']; as note) {\n                <p>{{ note }}</p>\n              }\n            }\n          </div>\n        </section>\n        @if (form.controls.type.value === 'pledge') {\n          <div class=\"pledge-edit-options\">\n            <ejs-radiobutton\n              formControlName=\"emailLink\"\n              [value]=\"true\"\n              name=\"pledgePaymentMode\"\n              label=\"I Will Manually Make My Pledge Donation from my dashboard or Email payment link\"\n            />\n            <ejs-radiobutton\n              formControlName=\"emailLink\"\n              [value]=\"false\"\n              name=\"pledgePaymentMode\"\n              label=\"Automatically Deduct My Pledge Balance on the Pledge Due Date\"\n            />\n          </div>\n        }\n        <section class=\"platform-panel\">\n          <h2 class=\"individual-section-title\">Payment Sources</h2>\n          @if (form.controls.paymentSource.touched && form.controls.paymentSource.invalid) {\n            <p role=\"alert\">Please select a ready payment source or add a new payment source.</p>\n          }\n          <div class=\"table-responsive table-shield-box\">\n            <ejs-grid [dataSource]=\"walletRows()\" [allowSelection]=\"false\">\n              <e-columns>\n                <e-column\n                  headerText=\"Select\"\n                  width=\"85\"\n                  textAlign=\"Center\"\n                  headerTextAlign=\"Center\"\n                >\n                  <ng-template #template let-data>\n                    <ejs-radiobutton\n                      formControlName=\"paymentSource\"\n                      [value]=\"data.id\"\n                      name=\"pledgePaymentSource\"\n                      [disabled]=\"!data.ready || !data.id\"\n                      [attr.aria-label]=\"'Select ' + data.name + ' ' + data.account\"\n                    />\n                  </ng-template>\n                </e-column>\n                <e-column\n                  field=\"name\"\n                  headerText=\"Nick Name\"\n                  width=\"150\"\n                  textAlign=\"Left\"\n                  headerTextAlign=\"Left\"\n                />\n                <e-column\n                  field=\"account\"\n                  headerText=\"Account\"\n                  width=\"160\"\n                  textAlign=\"Left\"\n                  headerTextAlign=\"Left\"\n                />\n                <e-column\n                  field=\"accountType\"\n                  headerText=\"Account Type\"\n                  width=\"150\"\n                  textAlign=\"Left\"\n                  headerTextAlign=\"Left\"\n                />\n                <e-column\n                  field=\"status\"\n                  headerText=\"Status\"\n                  width=\"110\"\n                  textAlign=\"Left\"\n                  headerTextAlign=\"Left\"\n                />\n              </e-columns>\n            </ejs-grid>\n          </div>\n          <p>Only payment sources in the ready state can be selected.</p>\n        </section>\n      </section>\n    </div>\n    <details class=\"platform-panel pledge-edit-help\">\n      <summary>\n        Video Hints \u2014\n        {{\n          form.controls.type.value === 'recurring'\n            ? 'Recurring Donations'\n            : 'Future Pledge Donations'\n        }}\n      </summary>\n      <p>\n        Select your contribution amount, date and a ready payment source. Review your choices before\n        saving.\n      </p>\n      <video\n        controls\n        preload=\"none\"\n        [src]=\"\n          form.controls.type.value === 'recurring'\n            ? 'https://gany-content-145505076425.s3.us-east-1.amazonaws.com/00000000-0000-0000-0000-000000000000/video/Recurring+Donation.mp4'\n            : 'https://gany-content-145505076425.s3.us-east-1.amazonaws.com/00000000-0000-0000-0000-000000000000/video/Pledge+Donation.mp4'\n        \"\n      ></video>\n    </details>\n  </form>\n</app-individual-feature-shell>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IndividualGivingSetupComponent, { className: "IndividualGivingSetupComponent", filePath: "src/app/features/individual/individual-giving-setup.component.ts", lineNumber: 37 }); })();
