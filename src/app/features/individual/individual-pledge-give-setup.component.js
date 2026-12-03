import { Component } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule, RadioButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DatePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule } from '@syncfusion/ej2-angular-grids';
import { NumericTextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { GivingSetupForm } from './giving-setup.form';
import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-calendars";
import * as i4 from "@syncfusion/ej2-angular-dropdowns";
import * as i5 from "@syncfusion/ej2-angular-grids";
import * as i6 from "@syncfusion/ej2-angular-inputs";
const _c0 = () => ({ text: "name", value: "id" });
function IndividualPledgeGiveSetupComponent_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 7);
    i0.ɵɵtext(1, "Loading pledge\u2026");
    i0.ɵɵelementEnd();
} }
function IndividualPledgeGiveSetupComponent_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function IndividualPledgeGiveSetupComponent_Conditional_13_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 31);
} if (rf & 2) {
    const campaign_r2 = i0.ɵɵnextContext();
    i0.ɵɵproperty("src", campaign_r2["image_url"], i0.ɵɵsanitizeUrl);
} }
function IndividualPledgeGiveSetupComponent_Conditional_13_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "progress", 32);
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
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind1(2, 6, ctx_r0.remaining()), " remaining");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("value", campaign_r2["received_amount"] || 0)("max", campaign_r2["goal_amount"] || 1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind1(6, 8, campaign_r2["received_amount"] || 0), " raised");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind2(9, 10, campaign_r2["percent_goal"] || 0, "1.0-2"), "% of ", i0.ɵɵpipeBind1(10, 13, campaign_r2["goal_amount"] || 0), " goal");
} }
function IndividualPledgeGiveSetupComponent_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h2", 13);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(2, IndividualPledgeGiveSetupComponent_Conditional_13_Conditional_2_Template, 1, 1, "img", 31);
    i0.ɵɵelementStart(3, "h3");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(5, IndividualPledgeGiveSetupComponent_Conditional_13_Conditional_5_Template, 11, 15);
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
function IndividualPledgeGiveSetupComponent_Conditional_14_Template(rf, ctx) { if (rf & 1) {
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
function IndividualPledgeGiveSetupComponent_Conditional_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 8);
    i0.ɵɵtext(1, "Pledge due date is required.");
    i0.ɵɵelementEnd();
} }
function IndividualPledgeGiveSetupComponent_Conditional_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 8);
    i0.ɵɵtext(1, "Enter an amount of at least $1.");
    i0.ɵɵelementEnd();
} }
function IndividualPledgeGiveSetupComponent_Conditional_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 8);
    i0.ɵɵtext(1, "Please select a ready payment source or add a new payment source.");
    i0.ɵɵelementEnd();
} }
function IndividualPledgeGiveSetupComponent_ng_template_44_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "ejs-radiobutton", 33);
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const data_r3 = ctx.$implicit;
    i0.ɵɵproperty("value", data_r3.id)("disabled", !data_r3.ready || !data_r3.id);
    i0.ɵɵattribute("aria-label", "Select " + data_r3.name + " " + data_r3.account);
    i0.ɵɵcontrol();
} }
export class IndividualPledgeGiveSetupComponent extends GivingSetupForm {
    remaining() {
        const campaign = this.campaignDetails();
        return Math.max(0, Number(campaign?.['goal_amount'] || 0) - Number(campaign?.['received_amount'] || 0));
    }
    static ɵfac = /*@__PURE__*/ (() => { let ɵIndividualPledgeGiveSetupComponent_BaseFactory; return function IndividualPledgeGiveSetupComponent_Factory(__ngFactoryType__) { return (ɵIndividualPledgeGiveSetupComponent_BaseFactory || (ɵIndividualPledgeGiveSetupComponent_BaseFactory = i0.ɵɵgetInheritedFactory(IndividualPledgeGiveSetupComponent)))(__ngFactoryType__ || IndividualPledgeGiveSetupComponent); }; })();
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IndividualPledgeGiveSetupComponent, selectors: [["app-individual-pledge-give-setup"]], features: [i0.ɵɵInheritDefinitionFeature], decls: 58, vars: 20, consts: [["template", ""], ["title", "Edit", "titleLight", "Pledge Donation", "active", "pledgedonation", "heroImage", "/assets/individual-dashboard/pledge-donate-sm.png"], [1, "pledge-edit-page", 3, "ngSubmit", "formGroup"], [1, "individual-actions"], ["ejs-button", "", "type", "button", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", 3, "click"], ["ejs-button", "", "routerLink", "/individualdashboard/settings", 1, "btn", "custom-btn", "greenBtn", "py-2", 3, "queryParams"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "disabled"], ["role", "status"], ["role", "alert"], [1, "pledge-edit-layout"], [1, "platform-panel", "pledge-edit-summary"], [1, "pledge-edit-content"], [1, "platform-panel", "pledge-edit-contribution"], [1, "individual-section-title"], [1, "individual-form-panel"], ["popupHeight", "280px", "formControlName", "campaign", 3, "dataSource", "fields", "readonly"], ["formControlName", "date", "format", "MM/dd/yyyy", "placeholder", "Select due date", 3, "firstDayOfWeek", "strictMode"], ["formControlName", "amount", "format", "c2", "currency", "USD", "placeholder", "Enter Amount", 3, "decimals"], [1, "pledge-edit-options"], ["formControlName", "emailLink", "name", "pledgePaymentMode", "label", "I Will Manually Make My Pledge Donation from my dashboard or Email payment link", 3, "value"], ["formControlName", "emailLink", "name", "pledgePaymentMode", "label", "Automatically Deduct My Pledge Balance on the Pledge Due Date", 3, "value"], [1, "platform-panel"], [1, "table-responsive", "table-shield-box"], [3, "dataSource", "allowSelection"], ["headerText", "Select", "width", "85", "textAlign", "Center", "headerTextAlign", "Center"], ["field", "name", "headerText", "Nick Name", "width", "150", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "account", "headerText", "Account", "width", "160", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "accountType", "headerText", "Account Type", "width", "150", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "status", "headerText", "Status", "width", "110", "textAlign", "Left", "headerTextAlign", "Left"], [1, "platform-panel", "pledge-edit-help"], ["controls", "", "preload", "none", "src", "https://gany-content-145505076425.s3.us-east-1.amazonaws.com/00000000-0000-0000-0000-000000000000/video/Pledge+Donation.mp4"], ["alt", "Campaign", 3, "src"], ["aria-label", "Campaign funding progress", 3, "value", "max"], ["formControlName", "paymentSource", "name", "pledgePaymentSource", 3, "value", "disabled"]], template: function IndividualPledgeGiveSetupComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "app-individual-feature-shell", 1)(1, "form", 2);
            i0.ɵɵlistener("ngSubmit", function IndividualPledgeGiveSetupComponent_Template_form_ngSubmit_1_listener() { return ctx.save(); });
            i0.ɵɵelementStart(2, "div", 3)(3, "button", 4);
            i0.ɵɵlistener("click", function IndividualPledgeGiveSetupComponent_Template_button_click_3_listener() { return ctx.cancel(); });
            i0.ɵɵtext(4, "Go Back");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "a", 5);
            i0.ɵɵtext(6, "New Payment Source");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "button", 6);
            i0.ɵɵtext(8, "Save Pledge Donation");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(9, IndividualPledgeGiveSetupComponent_Conditional_9_Template, 2, 0, "p", 7);
            i0.ɵɵconditionalCreate(10, IndividualPledgeGiveSetupComponent_Conditional_10_Template, 2, 1, "p", 8);
            i0.ɵɵelementStart(11, "div", 9)(12, "aside", 10);
            i0.ɵɵconditionalCreate(13, IndividualPledgeGiveSetupComponent_Conditional_13_Template, 10, 5)(14, IndividualPledgeGiveSetupComponent_Conditional_14_Template, 4, 1);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "section", 11)(16, "p");
            i0.ɵɵtext(17, "You may edit or cancel your gift at any time prior to the transaction date.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(18, "section", 12)(19, "h2", 13);
            i0.ɵɵtext(20, "Contribution Information");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "div", 14)(22, "label");
            i0.ɵɵtext(23, "Campaign ");
            i0.ɵɵelement(24, "ejs-dropdownlist", 15);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(25, "label");
            i0.ɵɵtext(26, "Pledge Due Date ");
            i0.ɵɵelement(27, "ejs-datepicker", 16);
            i0.ɵɵcontrolCreate();
            i0.ɵɵconditionalCreate(28, IndividualPledgeGiveSetupComponent_Conditional_28_Template, 2, 0, "small", 8);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(29, "label");
            i0.ɵɵtext(30, "Amount ");
            i0.ɵɵelement(31, "ejs-numerictextbox", 17);
            i0.ɵɵcontrolCreate();
            i0.ɵɵconditionalCreate(32, IndividualPledgeGiveSetupComponent_Conditional_32_Template, 2, 0, "small", 8);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(33, "div", 18);
            i0.ɵɵelement(34, "ejs-radiobutton", 19);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelement(35, "ejs-radiobutton", 20);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(36, "section", 21)(37, "h2", 13);
            i0.ɵɵtext(38, "Payment Sources");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(39, IndividualPledgeGiveSetupComponent_Conditional_39_Template, 2, 0, "p", 8);
            i0.ɵɵelementStart(40, "div", 22)(41, "ejs-grid", 23)(42, "e-columns")(43, "e-column", 24);
            i0.ɵɵtemplate(44, IndividualPledgeGiveSetupComponent_ng_template_44_Template, 1, 3, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
            i0.ɵɵelement(46, "e-column", 25)(47, "e-column", 26)(48, "e-column", 27)(49, "e-column", 28);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(50, "p");
            i0.ɵɵtext(51, "Only payment sources in the ready state can be selected.");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(52, "details", 29)(53, "summary");
            i0.ɵɵtext(54, "Video Hints \u2014 Future Pledge Donations");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(55, "p");
            i0.ɵɵtext(56, "Select a pledge due date and amount, choose manual or automatic payment, then select a ready payment source and save your pledge.");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(57, "video", 30);
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            let tmp_6_0;
            i0.ɵɵadvance();
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("queryParams", ctx.paymentSourceQuery);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.busy() || !ctx.detailsReady());
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.busy() ? 9 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.error() ? 10 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵconditional((tmp_6_0 = ctx.campaignDetails()) ? 13 : 14, tmp_6_0);
            i0.ɵɵadvance(11);
            i0.ɵɵproperty("dataSource", ctx.campaigns())("fields", i0.ɵɵpureFunction0(19, _c0))("readonly", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("firstDayOfWeek", 1)("strictMode", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.form.controls.date.touched && ctx.form.controls.date.invalid ? 28 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("decimals", 2);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.form.controls.amount.touched && ctx.form.controls.amount.invalid ? 32 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("value", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("value", false);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵconditional(ctx.form.controls.paymentSource.touched && ctx.form.controls.paymentSource.invalid ? 39 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("dataSource", ctx.walletRows())("allowSelection", false);
        } }, dependencies: [ReactiveFormsModule, i1.ɵNgNoValidate, i1.NgControlStatus, i1.NgControlStatusGroup, i1.FormGroupDirective, i1.FormControlName, RouterLink, ButtonModule, i2.ButtonComponent, RadioButtonModule, i2.RadioButtonComponent, DatePickerModule, i3.DatePickerComponent, DropDownListModule, i4.DropDownListComponent, GridModule, i5.GridComponent, i5.ColumnDirective, i5.ColumnsDirective, i5.AggregateColumnDirective, i5.AggregateColumnsDirective, NumericTextBoxModule, i6.NumericTextBoxComponent, IndividualFeatureShellComponent,
            CurrencyPipe, DecimalPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IndividualPledgeGiveSetupComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-pledge-give-setup', imports: [CurrencyPipe, DecimalPipe, ReactiveFormsModule, RouterLink, ButtonModule,
                    RadioButtonModule, DatePickerModule, DropDownListModule, GridModule,
                    NumericTextBoxModule, IndividualFeatureShellComponent], template: "<app-individual-feature-shell title=\"Edit\" titleLight=\"Pledge Donation\" active=\"pledgedonation\"\n  heroImage=\"/assets/individual-dashboard/pledge-donate-sm.png\">\n  <form class=\"pledge-edit-page\" [formGroup]=\"form\" (ngSubmit)=\"save()\">\n    <div class=\"individual-actions\">\n<button ejs-button type=\"button\" class=\"ga-back-button btn custom-btn lightBtn py-2\" (click)=\"cancel()\">Go Back</button>\n      <a ejs-button class=\"btn custom-btn greenBtn py-2\" routerLink=\"/individualdashboard/settings\"\n        [queryParams]=\"paymentSourceQuery\">New Payment Source</a>\n      <button ejs-button type=\"submit\" class=\"btn custom-btn addstoreBtn py-2\"\n        [disabled]=\"busy() || !detailsReady()\">Save Pledge Donation</button>\n    </div>\n    @if (busy()) { <p role=\"status\">Loading pledge\u2026</p> }\n    @if (error()) { <p role=\"alert\">{{ error() }}</p> }\n    <div class=\"pledge-edit-layout\">\n      <aside class=\"platform-panel pledge-edit-summary\">\n        @if (campaignDetails(); as campaign) {\n          <h2 class=\"individual-section-title\">{{ campaign['owner_name'] }}</h2>\n          @if (campaign['image_url']) { <img [src]=\"campaign['image_url']\" alt=\"Campaign\" /> }\n          <h3>{{ campaign['campaign'] }}</h3>\n          @if (campaign['show_details']) {\n            <p>{{ remaining() | currency }} remaining</p>\n            <progress [value]=\"campaign['received_amount'] || 0\" [max]=\"campaign['goal_amount'] || 1\" aria-label=\"Campaign funding progress\"></progress>\n            <p>{{ (campaign['received_amount'] || 0) | currency }} raised</p>\n            <p>{{ (campaign['percent_goal'] || 0) | number:'1.0-2' }}% of {{ (campaign['goal_amount'] || 0) | currency }} goal</p>\n          }\n          <h3>Description</h3>\n          <p>{{ campaign['description'] }}</p>\n        } @else {\n          <h2 class=\"individual-section-title\">{{ campaigns()[0]?.name || 'Campaign' }}</h2>\n          <p>Campaign details are not available yet.</p>\n        }\n      </aside>\n      <section class=\"pledge-edit-content\">\n        <p>You may edit or cancel your gift at any time prior to the transaction date.</p>\n        <section class=\"platform-panel pledge-edit-contribution\">\n          <h2 class=\"individual-section-title\">Contribution Information</h2>\n          <div class=\"individual-form-panel\">\n            <label>Campaign\n              <ejs-dropdownlist popupHeight=\"280px\" formControlName=\"campaign\" [dataSource]=\"campaigns()\"\n                [fields]=\"{ text: 'name', value: 'id' }\" [readonly]=\"true\" />\n            </label>\n            <label>Pledge Due Date\n              <ejs-datepicker formControlName=\"date\" format=\"MM/dd/yyyy\" [firstDayOfWeek]=\"1\" [strictMode]=\"true\" placeholder=\"Select due date\" />\n              @if (form.controls.date.touched && form.controls.date.invalid) { <small role=\"alert\">Pledge due date is required.</small> }\n            </label>\n            <label>Amount\n              <ejs-numerictextbox formControlName=\"amount\" format=\"c2\" currency=\"USD\" [decimals]=\"2\" placeholder=\"Enter Amount\" />\n              @if (form.controls.amount.touched && form.controls.amount.invalid) { <small role=\"alert\">Enter an amount of at least $1.</small> }\n            </label>\n          </div>\n        </section>\n        <div class=\"pledge-edit-options\">\n          <ejs-radiobutton formControlName=\"emailLink\" [value]=\"true\" name=\"pledgePaymentMode\"\n            label=\"I Will Manually Make My Pledge Donation from my dashboard or Email payment link\" />\n          <ejs-radiobutton formControlName=\"emailLink\" [value]=\"false\" name=\"pledgePaymentMode\"\n            label=\"Automatically Deduct My Pledge Balance on the Pledge Due Date\" />\n        </div>\n        <section class=\"platform-panel\">\n          <h2 class=\"individual-section-title\">Payment Sources</h2>\n          @if (form.controls.paymentSource.touched && form.controls.paymentSource.invalid) {\n            <p role=\"alert\">Please select a ready payment source or add a new payment source.</p>\n          }\n          <div class=\"table-responsive table-shield-box\">\n            <ejs-grid [dataSource]=\"walletRows()\" [allowSelection]=\"false\">\n              <e-columns>\n                <e-column headerText=\"Select\" width=\"85\" textAlign=\"Center\" headerTextAlign=\"Center\">\n                  <ng-template #template let-data>\n                    <ejs-radiobutton formControlName=\"paymentSource\" [value]=\"data.id\" name=\"pledgePaymentSource\"\n                      [disabled]=\"!data.ready || !data.id\" [attr.aria-label]=\"'Select ' + data.name + ' ' + data.account\" />\n                  </ng-template>\n                </e-column>\n                <e-column field=\"name\" headerText=\"Nick Name\" width=\"150\" textAlign=\"Left\" headerTextAlign=\"Left\" />\n                <e-column field=\"account\" headerText=\"Account\" width=\"160\" textAlign=\"Left\" headerTextAlign=\"Left\" />\n                <e-column field=\"accountType\" headerText=\"Account Type\" width=\"150\" textAlign=\"Left\" headerTextAlign=\"Left\" />\n                <e-column field=\"status\" headerText=\"Status\" width=\"110\" textAlign=\"Left\" headerTextAlign=\"Left\" />\n              </e-columns>\n            </ejs-grid>\n          </div>\n          <p>Only payment sources in the ready state can be selected.</p>\n        </section>\n      </section>\n    </div>\n    <details class=\"platform-panel pledge-edit-help\">\n      <summary>Video Hints \u2014 Future Pledge Donations</summary>\n      <p>Select a pledge due date and amount, choose manual or automatic payment, then select a ready payment source and save your pledge.</p>\n      <video controls preload=\"none\" src=\"https://gany-content-145505076425.s3.us-east-1.amazonaws.com/00000000-0000-0000-0000-000000000000/video/Pledge+Donation.mp4\"></video>\n    </details>\n  </form>\n</app-individual-feature-shell>\n", styles: ["/* Page rendering is owned by the shared platform-ui.css. */\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IndividualPledgeGiveSetupComponent, { className: "IndividualPledgeGiveSetupComponent", filePath: "src/app/features/individual/individual-pledge-give-setup.component.ts", lineNumber: 21 }); })();
