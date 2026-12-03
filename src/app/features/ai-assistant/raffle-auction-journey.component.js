import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule, NumericTextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "@angular/forms";
import * as i3 from "@syncfusion/ej2-angular-buttons";
import * as i4 from "@syncfusion/ej2-angular-inputs";
import * as i5 from "@syncfusion/ej2-angular-dropdowns";
function RaffleAuctionJourneyComponent_p_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.data["message"] || ctx_r0.data["text"]);
} }
function RaffleAuctionJourneyComponent_p_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 19);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error);
} }
function RaffleAuctionJourneyComponent_ng_container_7_section_1_ng_container_10_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "label");
    i0.ɵɵtext(2, "Repeat every ");
    i0.ɵɵelementStart(3, "ejs-numerictextbox", 27);
    i0.ɵɵlistener("ngModelChange", function RaffleAuctionJourneyComponent_ng_container_7_section_1_ng_container_10_Template_ejs_numerictextbox_ngModelChange_3_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.setRulePart("INTERVAL", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "label");
    i0.ɵɵtext(5, "Weekdays (MO,TU,WE,TH,FR,SA,SU) ");
    i0.ɵɵelementStart(6, "ejs-textbox", 28);
    i0.ɵɵlistener("ngModelChange", function RaffleAuctionJourneyComponent_ng_container_7_section_1_ng_container_10_Template_ejs_textbox_ngModelChange_6_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.setRulePart("BYDAY", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "label");
    i0.ɵɵtext(8, "Day of month (1\u201331, or -1 for last day) ");
    i0.ɵɵelementStart(9, "ejs-textbox", 28);
    i0.ɵɵlistener("ngModelChange", function RaffleAuctionJourneyComponent_ng_container_7_section_1_ng_container_10_Template_ejs_textbox_ngModelChange_9_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.setRulePart("BYMONTHDAY", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "label");
    i0.ɵɵtext(11, "End after occurrences (optional) ");
    i0.ɵɵelementStart(12, "ejs-numerictextbox", 27);
    i0.ɵɵlistener("ngModelChange", function RaffleAuctionJourneyComponent_ng_container_7_section_1_ng_container_10_Template_ejs_numerictextbox_ngModelChange_12_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.setRulePart("COUNT", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "label");
    i0.ɵɵtext(14, "Or end by UTC date-time ");
    i0.ɵɵelementStart(15, "ejs-textbox", 29);
    i0.ɵɵlistener("ngModelChange", function RaffleAuctionJourneyComponent_ng_container_7_section_1_ng_container_10_Template_ejs_textbox_ngModelChange_15_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.setRulePart("UNTIL", $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "label");
    i0.ɵɵtext(17, "iCalendar recurrence rule ");
    i0.ɵɵelementStart(18, "ejs-textbox", 28);
    i0.ɵɵtwoWayListener("ngModelChange", function RaffleAuctionJourneyComponent_ng_container_7_section_1_ng_container_10_Template_ejs_textbox_ngModelChange_18_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(3); i0.ɵɵtwoWayBindingSet(ctx_r0.values["recurrence_rule"], $event) || (ctx_r0.values["recurrence_rule"] = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngModel", +ctx_r0.rulePart("INTERVAL") || 1)("min", 1)("decimals", 0)("enabled", !ctx_r0.busy && !ctx_r0.completed);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngModel", ctx_r0.rulePart("BYDAY"))("enabled", !ctx_r0.busy && !ctx_r0.completed);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngModel", ctx_r0.rulePart("BYMONTHDAY"))("enabled", !ctx_r0.busy && !ctx_r0.completed);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngModel", +ctx_r0.rulePart("COUNT") || null)("min", 1)("decimals", 0)("enabled", !ctx_r0.busy && !ctx_r0.completed);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngModel", ctx_r0.rulePart("UNTIL"))("enabled", !ctx_r0.busy && !ctx_r0.completed);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.values["recurrence_rule"]);
    i0.ɵɵproperty("enabled", !ctx_r0.busy && !ctx_r0.completed);
    i0.ɵɵcontrol();
} }
function RaffleAuctionJourneyComponent_ng_container_7_section_1_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 24)(1, "h3");
    i0.ɵɵtext(2, "Class schedule");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 21)(4, "label");
    i0.ɵɵtext(5, "Repeat ");
    i0.ɵɵelementStart(6, "ejs-dropdownlist", 25);
    i0.ɵɵlistener("ngModelChange", function RaffleAuctionJourneyComponent_ng_container_7_section_1_Template_ejs_dropdownlist_ngModelChange_6_listener($event) { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.setFrequency($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "label");
    i0.ɵɵtext(8, "Organization time zone ");
    i0.ɵɵelement(9, "ejs-textbox", 26);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(10, RaffleAuctionJourneyComponent_ng_container_7_section_1_ng_container_10_Template, 19, 16, "ng-container", 12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "p");
    i0.ɵɵtext(12, " Start Date is the first session in the organization time zone. Duration is the length of each session. Leave both recurrence endings empty for an ongoing class. ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("dataSource", ctx_r0.frequencies)("ngModel", ctx_r0.values["is_recurring"] ? ctx_r0.rulePart("FREQ") : "onetime")("enabled", !ctx_r0.busy && !ctx_r0.completed);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngModel", ctx_r0.values["time_zone"])("enabled", false);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.values["is_recurring"]);
} }
function RaffleAuctionJourneyComponent_ng_container_7_label_3_ejs_numerictextbox_2_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-numerictextbox", 31);
    i0.ɵɵtwoWayListener("ngModelChange", function RaffleAuctionJourneyComponent_ng_container_7_label_3_ejs_numerictextbox_2_Template_ejs_numerictextbox_ngModelChange_0_listener($event) { i0.ɵɵrestoreView(_r4); const field_r5 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r0.values[field_r5], $event) || (ctx_r0.values[field_r5] = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const field_r5 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.values[field_r5]);
    i0.ɵɵproperty("min", 0)("enabled", !ctx_r0.busy && !ctx_r0.completed)("placeholder", ctx_r0.label(field_r5));
    i0.ɵɵcontrol();
} }
function RaffleAuctionJourneyComponent_ng_container_7_label_3_ng_template_3_ejs_dropdownlist_0_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dropdownlist", 25);
    i0.ɵɵtwoWayListener("ngModelChange", function RaffleAuctionJourneyComponent_ng_container_7_label_3_ng_template_3_ejs_dropdownlist_0_Template_ejs_dropdownlist_ngModelChange_0_listener($event) { i0.ɵɵrestoreView(_r6); const field_r5 = i0.ɵɵnextContext(2).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r0.values[field_r5], $event) || (ctx_r0.values[field_r5] = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const field_r5 = i0.ɵɵnextContext(2).$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("dataSource", ctx_r0.auctionTypes);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.values[field_r5]);
    i0.ɵɵproperty("enabled", !ctx_r0.busy && !ctx_r0.completed);
    i0.ɵɵcontrol();
} }
function RaffleAuctionJourneyComponent_ng_container_7_label_3_ng_template_3_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-textbox", 33);
    i0.ɵɵtwoWayListener("ngModelChange", function RaffleAuctionJourneyComponent_ng_container_7_label_3_ng_template_3_ng_template_1_Template_ejs_textbox_ngModelChange_0_listener($event) { i0.ɵɵrestoreView(_r7); const field_r5 = i0.ɵɵnextContext(2).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r0.values[field_r5], $event) || (ctx_r0.values[field_r5] = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const field_r5 = i0.ɵɵnextContext(2).$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.values[field_r5]);
    i0.ɵɵproperty("multiline", field_r5 === "description")("enabled", !ctx_r0.busy && !ctx_r0.completed)("placeholder", ctx_r0.label(field_r5));
    i0.ɵɵcontrol();
} }
function RaffleAuctionJourneyComponent_ng_container_7_label_3_ng_template_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, RaffleAuctionJourneyComponent_ng_container_7_label_3_ng_template_3_ejs_dropdownlist_0_Template, 1, 3, "ejs-dropdownlist", 32)(1, RaffleAuctionJourneyComponent_ng_container_7_label_3_ng_template_3_ng_template_1_Template, 1, 4, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
} if (rf & 2) {
    const plainText_r8 = i0.ɵɵreference(2);
    const field_r5 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("ngIf", field_r5 === "auction_type")("ngIfElse", plainText_r8);
} }
function RaffleAuctionJourneyComponent_ng_container_7_label_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1);
    i0.ɵɵtemplate(2, RaffleAuctionJourneyComponent_ng_container_7_label_3_ejs_numerictextbox_2_Template, 1, 4, "ejs-numerictextbox", 30)(3, RaffleAuctionJourneyComponent_ng_container_7_label_3_ng_template_3_Template, 3, 2, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const field_r5 = ctx.$implicit;
    const textField_r9 = i0.ɵɵreference(4);
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", ctx_r0.label(field_r5), " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.numeric(field_r5))("ngIfElse", textField_r9);
} }
function RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_img_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 36);
} if (rf & 2) {
    const row_r10 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", row_r10["image_url"] || row_r10["icon_url"], i0.ɵɵsanitizeUrl)("alt", row_r10["name"]);
} }
function RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_label_3_ejs_numerictextbox_2_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-numerictextbox", 38);
    i0.ɵɵtwoWayListener("ngModelChange", function RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_label_3_ejs_numerictextbox_2_Template_ejs_numerictextbox_ngModelChange_0_listener($event) { i0.ɵɵrestoreView(_r11); const field_r12 = i0.ɵɵnextContext().$implicit; const row_r10 = i0.ɵɵnextContext().$implicit; i0.ɵɵtwoWayBindingSet(row_r10[field_r12], $event) || (row_r10[field_r12] = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const field_r12 = i0.ɵɵnextContext().$implicit;
    const row_r10 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵtwoWayProperty("ngModel", row_r10[field_r12]);
    i0.ɵɵproperty("min", 0)("enabled", !ctx_r0.busy && !ctx_r0.completed);
    i0.ɵɵcontrol();
} }
function RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_label_3_ng_template_3_ejs_textbox_0_Template(rf, ctx) { if (rf & 1) {
    const _r13 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-textbox", 40);
    i0.ɵɵlistener("ngModelChange", function RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_label_3_ng_template_3_ejs_textbox_0_Template_ejs_textbox_ngModelChange_0_listener($event) { i0.ɵɵrestoreView(_r13); const row_r10 = i0.ɵɵnextContext(3).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.setBenefits(row_r10, $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const row_r10 = i0.ɵɵnextContext(3).$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("ngModel", ctx_r0.benefits(row_r10))("multiline", true)("enabled", !ctx_r0.busy && !ctx_r0.completed);
    i0.ɵɵcontrol();
} }
function RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_label_3_ng_template_3_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    const _r14 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-textbox", 41);
    i0.ɵɵtwoWayListener("ngModelChange", function RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_label_3_ng_template_3_ng_template_1_Template_ejs_textbox_ngModelChange_0_listener($event) { i0.ɵɵrestoreView(_r14); const field_r12 = i0.ɵɵnextContext(2).$implicit; const row_r10 = i0.ɵɵnextContext().$implicit; i0.ɵɵtwoWayBindingSet(row_r10[field_r12], $event) || (row_r10[field_r12] = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const field_r12 = i0.ɵɵnextContext(2).$implicit;
    const row_r10 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵtwoWayProperty("ngModel", row_r10[field_r12]);
    i0.ɵɵproperty("multiline", field_r12 === "description")("enabled", !ctx_r0.busy && !ctx_r0.completed);
    i0.ɵɵcontrol();
} }
function RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_label_3_ng_template_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_label_3_ng_template_3_ejs_textbox_0_Template, 1, 3, "ejs-textbox", 39)(1, RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_label_3_ng_template_3_ng_template_1_Template, 1, 3, "ng-template", null, 4, i0.ɵɵtemplateRefExtractor);
} if (rf & 2) {
    const scalar_r15 = i0.ɵɵreference(2);
    const field_r12 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("ngIf", field_r12 === "benefits")("ngIfElse", scalar_r15);
} }
function RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_label_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1);
    i0.ɵɵtemplate(2, RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_label_3_ejs_numerictextbox_2_Template, 1, 3, "ejs-numerictextbox", 37)(3, RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_label_3_ng_template_3_Template, 3, 2, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const field_r12 = ctx.$implicit;
    const itemText_r16 = i0.ɵɵreference(4);
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", ctx_r0.label(field_r12), " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.numeric(field_r12))("ngIfElse", itemText_r16);
} }
function RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_button_4_Template(rf, ctx) { if (rf & 1) {
    const _r17 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 42);
    i0.ɵɵlistener("click", function RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_button_4_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r17); const index_r18 = i0.ɵɵnextContext().index; const key_r19 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.remove(key_r19, index_r18)); });
    i0.ɵɵelement(1, "i", 43);
    i0.ɵɵtext(2, " Remove ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const row_r10 = i0.ɵɵnextContext().$implicit;
    const key_r19 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy);
    i0.ɵɵattribute("aria-label", "Remove " + (row_r10["name"] || ctx_r0.label(key_r19)));
} }
function RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 24);
    i0.ɵɵtemplate(1, RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_img_1_Template, 1, 2, "img", 34);
    i0.ɵɵelementStart(2, "div", 21);
    i0.ɵɵtemplate(3, RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_label_3_Template, 5, 3, "label", 22);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(4, RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_button_4_Template, 3, 2, "button", 35);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const row_r10 = ctx.$implicit;
    const key_r19 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", row_r10["image_url"] || row_r10["icon_url"]);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r0.collectionFields(key_r19));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r0.completed);
} }
function RaffleAuctionJourneyComponent_ng_container_7_section_4_p_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const key_r19 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("No ", ctx_r0.label(key_r19).toLowerCase(), " included.");
} }
function RaffleAuctionJourneyComponent_ng_container_7_section_4_button_5_Template(rf, ctx) { if (rf & 1) {
    const _r20 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 44);
    i0.ɵɵlistener("click", function RaffleAuctionJourneyComponent_ng_container_7_section_4_button_5_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r20); const key_r19 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.add(key_r19)); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const key_r19 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" Add ", ctx_r0.label(key_r19), " ");
} }
function RaffleAuctionJourneyComponent_ng_container_7_section_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 24)(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, RaffleAuctionJourneyComponent_ng_container_7_section_4_article_3_Template, 5, 3, "article", 23)(4, RaffleAuctionJourneyComponent_ng_container_7_section_4_p_4_Template, 2, 1, "p", 12)(5, RaffleAuctionJourneyComponent_ng_container_7_section_4_button_5_Template, 2, 2, "button", 16);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const key_r19 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.label(key_r19));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.rows(key_r19));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r0.rows(key_r19).length);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r0.completed);
} }
function RaffleAuctionJourneyComponent_ng_container_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtemplate(1, RaffleAuctionJourneyComponent_ng_container_7_section_1_Template, 13, 6, "section", 20);
    i0.ɵɵelementStart(2, "div", 21);
    i0.ɵɵtemplate(3, RaffleAuctionJourneyComponent_ng_container_7_label_3_Template, 5, 3, "label", 22);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(4, RaffleAuctionJourneyComponent_ng_container_7_section_4_Template, 6, 4, "section", 23);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.channel === "workshop");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r0.fields);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.collections);
} }
function RaffleAuctionJourneyComponent_div_8_button_17_Template(rf, ctx) { if (rf & 1) {
    const _r21 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 58);
    i0.ɵɵlistener("click", function RaffleAuctionJourneyComponent_div_8_button_17_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r21); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.openEditor()); });
    i0.ɵɵelement(1, "i", 59);
    i0.ɵɵtext(2, " Edit");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy || !!ctx_r0.editor);
} }
function RaffleAuctionJourneyComponent_div_8_p_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p")(1, "strong");
    i0.ɵɵtext(2, "Drawing:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.values["suggested_draw_date"] || "To be confirmed");
} }
function RaffleAuctionJourneyComponent_div_8_ng_container_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "p")(2, "strong");
    i0.ɵɵtext(3, "Type:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p")(6, "strong");
    i0.ɵɵtext(7, "Start:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "p")(10, "strong");
    i0.ɵɵtext(11, "End:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.values["auction_type"]);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.values["start_date"] || "To be confirmed");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.values["end_date"] || "To be confirmed");
} }
function RaffleAuctionJourneyComponent_div_8_p_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p")(1, "strong");
    i0.ɵɵtext(2, "Duration:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.values["suggested_duration_weeks"], " weeks");
} }
function RaffleAuctionJourneyComponent_div_8_ng_container_33_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function RaffleAuctionJourneyComponent_div_8_ng_container_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtemplate(1, RaffleAuctionJourneyComponent_div_8_ng_container_33_ng_container_1_Template, 1, 0, "ng-container", 60);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    i0.ɵɵnextContext(2);
    const inlineEditor_r22 = i0.ɵɵreference(10);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngTemplateOutlet", inlineEditor_r22);
} }
function RaffleAuctionJourneyComponent_div_8_section_35_p_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Add and review your ", ctx_r0.channel === "raffle" ? "raffle prizes" : "auction items", " here before publishing.");
} }
function RaffleAuctionJourneyComponent_div_8_section_35_ng_container_7_img_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 68);
} if (rf & 2) {
    const row_r23 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", row_r23["image_url"] || row_r23["icon_url"], i0.ɵɵsanitizeUrl);
} }
function RaffleAuctionJourneyComponent_div_8_section_35_ng_container_7_ng_template_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "i", 11);
} }
function RaffleAuctionJourneyComponent_div_8_section_35_ng_container_7_small_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const row_r23 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.benefits(row_r23));
} }
function RaffleAuctionJourneyComponent_div_8_section_35_ng_container_7_span_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "currency");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const row_r23 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Starting bid: ", i0.ɵɵpipeBind1(2, 1, row_r23["starting_bid"] || 0));
} }
function RaffleAuctionJourneyComponent_div_8_section_35_ng_container_7_div_18_Template(rf, ctx) { if (rf & 1) {
    const _r24 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 69)(1, "button", 42);
    i0.ɵɵlistener("click", function RaffleAuctionJourneyComponent_div_8_section_35_ng_container_7_div_18_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r24); const index_r25 = i0.ɵɵnextContext().index; const key_r26 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.openEditor(key_r26, index_r25)); });
    i0.ɵɵelement(2, "i", 59);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 42);
    i0.ɵɵlistener("click", function RaffleAuctionJourneyComponent_div_8_section_35_ng_container_7_div_18_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r24); const index_r25 = i0.ɵɵnextContext().index; const key_r26 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.remove(key_r26, index_r25)); });
    i0.ɵɵelement(4, "i", 43);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const row_r23 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy || !!ctx_r0.editor);
    i0.ɵɵattribute("aria-label", "Edit " + row_r23["name"]);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy || !!ctx_r0.editor);
    i0.ɵɵattribute("aria-label", "Remove " + row_r23["name"]);
} }
function RaffleAuctionJourneyComponent_div_8_section_35_ng_container_7_ng_container_19_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function RaffleAuctionJourneyComponent_div_8_section_35_ng_container_7_ng_container_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtemplate(1, RaffleAuctionJourneyComponent_div_8_section_35_ng_container_7_ng_container_19_ng_container_1_Template, 1, 0, "ng-container", 60);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    i0.ɵɵnextContext(4);
    const inlineEditor_r22 = i0.ɵɵreference(10);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngTemplateOutlet", inlineEditor_r22);
} }
function RaffleAuctionJourneyComponent_div_8_section_35_ng_container_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "article", 63);
    i0.ɵɵtemplate(2, RaffleAuctionJourneyComponent_div_8_section_35_ng_container_7_img_2_Template, 1, 1, "img", 64)(3, RaffleAuctionJourneyComponent_div_8_section_35_ng_container_7_ng_template_3_Template, 1, 0, "ng-template", null, 5, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementStart(5, "div", 65)(6, "strong");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "p");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(10, RaffleAuctionJourneyComponent_div_8_section_35_ng_container_7_small_10_Template, 2, 1, "small", 12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div", 66)(12, "strong");
    i0.ɵɵtext(13);
    i0.ɵɵpipe(14, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "span");
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(17, RaffleAuctionJourneyComponent_div_8_section_35_ng_container_7_span_17_Template, 3, 3, "span", 12)(18, RaffleAuctionJourneyComponent_div_8_section_35_ng_container_7_div_18_Template, 5, 4, "div", 67);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(19, RaffleAuctionJourneyComponent_div_8_section_35_ng_container_7_ng_container_19_Template, 2, 1, "ng-container", 12);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const row_r23 = ctx.$implicit;
    const index_r25 = ctx.index;
    const itemIcon_r27 = i0.ɵɵreference(4);
    const key_r26 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", row_r23["image_url"] || row_r23["icon_url"])("ngIfElse", itemIcon_r27);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(row_r23["name"]);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(row_r23["description"]);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", key_r26 === "sponsorships");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(14, 10, row_r23["price"] ?? row_r23["estimated_value"] ?? 0));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("Quantity: ", row_r23["quantity"] ?? 1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", key_r26 === "items");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r0.completed);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.editor?.key === key_r26 && ctx_r0.editor?.index === index_r25);
} }
function RaffleAuctionJourneyComponent_div_8_section_35_p_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const key_r26 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("No ", ctx_r0.collectionTitle(key_r26).toLowerCase(), " added yet.");
} }
function RaffleAuctionJourneyComponent_div_8_section_35_ng_container_9_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function RaffleAuctionJourneyComponent_div_8_section_35_ng_container_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtemplate(1, RaffleAuctionJourneyComponent_div_8_section_35_ng_container_9_ng_container_1_Template, 1, 0, "ng-container", 60);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    i0.ɵɵnextContext(3);
    const inlineEditor_r22 = i0.ɵɵreference(10);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngTemplateOutlet", inlineEditor_r22);
} }
function RaffleAuctionJourneyComponent_div_8_section_35_button_10_Template(rf, ctx) { if (rf & 1) {
    const _r28 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 44);
    i0.ɵɵlistener("click", function RaffleAuctionJourneyComponent_div_8_section_35_button_10_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r28); const key_r26 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.openEditor(key_r26)); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const key_r26 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy || !!ctx_r0.editor);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Add ", key_r26 === "prizes" ? "Prize" : key_r26 === "items" ? "Auction Item" : key_r26 === "ticket_levels" ? "Ticket" : "Sponsorship");
} }
function RaffleAuctionJourneyComponent_div_8_section_35_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 61)(1, "header")(2, "span", 62);
    i0.ɵɵelement(3, "i");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "h4");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(6, RaffleAuctionJourneyComponent_div_8_section_35_p_6_Template, 2, 1, "p", 12)(7, RaffleAuctionJourneyComponent_div_8_section_35_ng_container_7_Template, 20, 12, "ng-container", 22)(8, RaffleAuctionJourneyComponent_div_8_section_35_p_8_Template, 2, 1, "p", 12)(9, RaffleAuctionJourneyComponent_div_8_section_35_ng_container_9_Template, 2, 1, "ng-container", 12)(10, RaffleAuctionJourneyComponent_div_8_section_35_button_10_Template, 2, 2, "button", 16);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const key_r26 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵclassProp("ai-journey-inventory", key_r26 === ctx_r0.inventoryKey);
    i0.ɵɵadvance(3);
    i0.ɵɵclassMap(key_r26 === "prizes" ? "bi bi-gift" : key_r26 === "items" ? "bi bi-box-seam" : key_r26 === "ticket_levels" ? "bi bi-ticket-perforated" : "bi bi-bookmark-star");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.collectionTitle(key_r26));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", key_r26 === ctx_r0.inventoryKey);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.rows(key_r26));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r0.rows(key_r26).length);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.editor?.key === key_r26 && ctx_r0.editor?.index === null);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r0.completed);
} }
function RaffleAuctionJourneyComponent_div_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 45)(1, "div", 46)(2, "section", 47)(3, "div", 48)(4, "div")(5, "span", 49);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "h3");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "p");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "p");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(13, "section", 50)(14, "header")(15, "h4");
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(17, RaffleAuctionJourneyComponent_div_8_button_17_Template, 3, 1, "button", 51);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(18, RaffleAuctionJourneyComponent_div_8_p_18_Template, 4, 1, "p", 12)(19, RaffleAuctionJourneyComponent_div_8_ng_container_19_Template, 13, 3, "ng-container", 12)(20, RaffleAuctionJourneyComponent_div_8_p_20_Template, 4, 1, "p", 12);
    i0.ɵɵelementStart(21, "p");
    i0.ɵɵtext(22);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(23, "aside", 52)(24, "div", 53)(25, "span", 54);
    i0.ɵɵelement(26, "i", 55);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "div")(28, "small");
    i0.ɵɵtext(29, "Fundraising Goal");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "strong");
    i0.ɵɵtext(31);
    i0.ɵɵpipe(32, "currency");
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵtemplate(33, RaffleAuctionJourneyComponent_div_8_ng_container_33_Template, 2, 1, "ng-container", 12);
    i0.ɵɵelementStart(34, "div", 56);
    i0.ɵɵtemplate(35, RaffleAuctionJourneyComponent_div_8_section_35_Template, 11, 10, "section", 57);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r0.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.values["name"] || ctx_r0.heading);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.values["tagline"]);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.values["description"]);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", ctx_r0.title, " Details");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r0.completed);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.channel === "raffle");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.channel === "auction");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.values["suggested_duration_weeks"]);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.values["call_to_action"]);
    i0.ɵɵadvance(9);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(32, 13, ctx_r0.values["goal_amount"] || 0));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.editor && !ctx_r0.editor.key);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r0.collections);
} }
function RaffleAuctionJourneyComponent_ng_template_9_section_0_label_4_ejs_numerictextbox_2_Template(rf, ctx) { if (rf & 1) {
    const _r30 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-numerictextbox", 38);
    i0.ɵɵtwoWayListener("ngModelChange", function RaffleAuctionJourneyComponent_ng_template_9_section_0_label_4_ejs_numerictextbox_2_Template_ejs_numerictextbox_ngModelChange_0_listener($event) { i0.ɵɵrestoreView(_r30); const field_r31 = i0.ɵɵnextContext().$implicit; const edit_r32 = i0.ɵɵnextContext().ngIf; i0.ɵɵtwoWayBindingSet(edit_r32.values[field_r31], $event) || (edit_r32.values[field_r31] = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const field_r31 = i0.ɵɵnextContext().$implicit;
    const edit_r32 = i0.ɵɵnextContext().ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵtwoWayProperty("ngModel", edit_r32.values[field_r31]);
    i0.ɵɵproperty("min", 0)("enabled", !ctx_r0.busy);
    i0.ɵɵcontrol();
} }
function RaffleAuctionJourneyComponent_ng_template_9_section_0_label_4_ng_template_3_ejs_dropdownlist_0_Template(rf, ctx) { if (rf & 1) {
    const _r33 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dropdownlist", 25);
    i0.ɵɵtwoWayListener("ngModelChange", function RaffleAuctionJourneyComponent_ng_template_9_section_0_label_4_ng_template_3_ejs_dropdownlist_0_Template_ejs_dropdownlist_ngModelChange_0_listener($event) { i0.ɵɵrestoreView(_r33); const field_r31 = i0.ɵɵnextContext(2).$implicit; const edit_r32 = i0.ɵɵnextContext().ngIf; i0.ɵɵtwoWayBindingSet(edit_r32.values[field_r31], $event) || (edit_r32.values[field_r31] = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const field_r31 = i0.ɵɵnextContext(2).$implicit;
    const edit_r32 = i0.ɵɵnextContext().ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("dataSource", ctx_r0.auctionTypes);
    i0.ɵɵtwoWayProperty("ngModel", edit_r32.values[field_r31]);
    i0.ɵɵproperty("enabled", !ctx_r0.busy);
    i0.ɵɵcontrol();
} }
function RaffleAuctionJourneyComponent_ng_template_9_section_0_label_4_ng_template_3_ng_template_1_ejs_textbox_0_Template(rf, ctx) { if (rf & 1) {
    const _r34 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-textbox", 41);
    i0.ɵɵlistener("ngModelChange", function RaffleAuctionJourneyComponent_ng_template_9_section_0_label_4_ng_template_3_ng_template_1_ejs_textbox_0_Template_ejs_textbox_ngModelChange_0_listener($event) { i0.ɵɵrestoreView(_r34); const edit_r32 = i0.ɵɵnextContext(4).ngIf; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.setBenefits(edit_r32.values, $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const edit_r32 = i0.ɵɵnextContext(4).ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngModel", ctx_r0.benefits(edit_r32.values))("multiline", true)("enabled", !ctx_r0.busy);
    i0.ɵɵcontrol();
} }
function RaffleAuctionJourneyComponent_ng_template_9_section_0_label_4_ng_template_3_ng_template_1_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    const _r35 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-textbox", 41);
    i0.ɵɵtwoWayListener("ngModelChange", function RaffleAuctionJourneyComponent_ng_template_9_section_0_label_4_ng_template_3_ng_template_1_ng_template_1_Template_ejs_textbox_ngModelChange_0_listener($event) { i0.ɵɵrestoreView(_r35); const field_r31 = i0.ɵɵnextContext(3).$implicit; const edit_r32 = i0.ɵɵnextContext().ngIf; i0.ɵɵtwoWayBindingSet(edit_r32.values[field_r31], $event) || (edit_r32.values[field_r31] = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const field_r31 = i0.ɵɵnextContext(3).$implicit;
    const edit_r32 = i0.ɵɵnextContext().ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵtwoWayProperty("ngModel", edit_r32.values[field_r31]);
    i0.ɵɵproperty("multiline", field_r31 === "description")("enabled", !ctx_r0.busy);
    i0.ɵɵcontrol();
} }
function RaffleAuctionJourneyComponent_ng_template_9_section_0_label_4_ng_template_3_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, RaffleAuctionJourneyComponent_ng_template_9_section_0_label_4_ng_template_3_ng_template_1_ejs_textbox_0_Template, 1, 3, "ejs-textbox", 73)(1, RaffleAuctionJourneyComponent_ng_template_9_section_0_label_4_ng_template_3_ng_template_1_ng_template_1_Template, 1, 3, "ng-template", null, 8, i0.ɵɵtemplateRefExtractor);
} if (rf & 2) {
    const editPlain_r36 = i0.ɵɵreference(2);
    const field_r31 = i0.ɵɵnextContext(2).$implicit;
    i0.ɵɵproperty("ngIf", field_r31 === "benefits")("ngIfElse", editPlain_r36);
} }
function RaffleAuctionJourneyComponent_ng_template_9_section_0_label_4_ng_template_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, RaffleAuctionJourneyComponent_ng_template_9_section_0_label_4_ng_template_3_ejs_dropdownlist_0_Template, 1, 3, "ejs-dropdownlist", 32)(1, RaffleAuctionJourneyComponent_ng_template_9_section_0_label_4_ng_template_3_ng_template_1_Template, 3, 2, "ng-template", null, 7, i0.ɵɵtemplateRefExtractor);
} if (rf & 2) {
    const editScalar_r37 = i0.ɵɵreference(2);
    const field_r31 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("ngIf", field_r31 === "auction_type")("ngIfElse", editScalar_r37);
} }
function RaffleAuctionJourneyComponent_ng_template_9_section_0_label_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1);
    i0.ɵɵtemplate(2, RaffleAuctionJourneyComponent_ng_template_9_section_0_label_4_ejs_numerictextbox_2_Template, 1, 3, "ejs-numerictextbox", 37)(3, RaffleAuctionJourneyComponent_ng_template_9_section_0_label_4_ng_template_3_Template, 3, 2, "ng-template", null, 6, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const field_r31 = ctx.$implicit;
    const editText_r38 = i0.ɵɵreference(4);
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", ctx_r0.label(field_r31), " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.numeric(field_r31))("ngIfElse", editText_r38);
} }
function RaffleAuctionJourneyComponent_ng_template_9_section_0_Template(rf, ctx) { if (rf & 1) {
    const _r29 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 71)(1, "h4");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 21);
    i0.ɵɵtemplate(4, RaffleAuctionJourneyComponent_ng_template_9_section_0_label_4_Template, 5, 3, "label", 22);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 15)(6, "button", 72);
    i0.ɵɵlistener("click", function RaffleAuctionJourneyComponent_ng_template_9_section_0_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r29); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.saveEditor()); });
    i0.ɵɵtext(7, "Update");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "button", 44);
    i0.ɵɵlistener("click", function RaffleAuctionJourneyComponent_ng_template_9_section_0_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r29); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.cancelEditor()); });
    i0.ɵɵtext(9, "Cancel");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const edit_r32 = ctx.ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(edit_r32.key ? ctx_r0.collectionTitle(edit_r32.key) : ctx_r0.title + " Details");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", edit_r32.key ? ctx_r0.collectionFields(edit_r32.key) : ctx_r0.fields);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy);
} }
function RaffleAuctionJourneyComponent_ng_template_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, RaffleAuctionJourneyComponent_ng_template_9_section_0_Template, 10, 4, "section", 70);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngIf", ctx_r0.editor);
} }
function RaffleAuctionJourneyComponent_button_12_Template(rf, ctx) { if (rf & 1) {
    const _r39 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 44);
    i0.ɵɵlistener("click", function RaffleAuctionJourneyComponent_button_12_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r39); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.undo()); });
    i0.ɵɵtext(1, " Undo Unsaved Changes ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("disabled", ctx_r0.busy);
} }
function RaffleAuctionJourneyComponent_button_13_Template(rf, ctx) { if (rf & 1) {
    const _r40 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 74);
    i0.ɵɵlistener("click", function RaffleAuctionJourneyComponent_button_13_Template_button_click_0_listener() { const item_r41 = i0.ɵɵrestoreView(_r40).$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.submit(item_r41)); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r41 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("disabled", ctx_r0.busy);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", item_r41["label"] || ctx_r0.label(item_r41["action_type"]), " ");
} }
function RaffleAuctionJourneyComponent_a_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 75);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("routerLink", ctx_r0.channel === "workshop" ? "/class" : ctx_r0.channel === "raffle" ? "/raffle" : "/auction");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Open ", ctx_r0.title, " Management");
} }
const record = (value) => value && typeof value === 'object' && !Array.isArray(value) ? value : {};
const clone = (value) => JSON.parse(JSON.stringify(value));
export class RaffleAuctionJourneyComponent {
    data = {};
    type = '';
    busy = false;
    action = new EventEmitter();
    values = {};
    original = {};
    error = '';
    editor = null;
    formats = ['in_person', 'online', 'hybrid'];
    frequencies = ['onetime', 'DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'];
    auctionTypes = ['silent', 'live', 'online'];
    get channel() {
        return this.type.startsWith('workshop')
            ? 'workshop'
            : this.type.startsWith('auction')
                ? 'auction'
                : 'raffle';
    }
    get title() {
        return this.channel === 'workshop'
            ? 'Class / Workshop'
            : this.channel === 'raffle'
                ? 'Raffle'
                : 'Auction';
    }
    get completed() {
        return this.type.endsWith('_created');
    }
    get review() {
        return this.type.includes('draft') && !this.completed;
    }
    get failed() {
        return this.type.endsWith('_failed');
    }
    get dirty() {
        return JSON.stringify(this.values) !== JSON.stringify(this.original);
    }
    get heading() {
        return `${this.title} ${this.failed ? 'Recommendation Failed' : this.completed ? 'Draft Saved' : this.review ? 'Draft Review' : 'Recommendation'}`;
    }
    get actions() {
        const result = record(this.data['result']);
        const explicit = this.data['actions'] || result['actions'];
        if (Array.isArray(explicit) && explicit.length)
            return explicit;
        return (this.data['available_actions'] || []).map((type) => ({
            action_type: type,
            label: this.label(type),
        }));
    }
    ngOnChanges(changes) {
        if (!changes['data'] && !changes['type'])
            return;
        const result = record(this.data['result']);
        const draft = record(this.data['draft']);
        this.values = clone({
            ...record(this.data['parameters']),
            ...draft,
            ...record(result['recommended_values'] || this.data['recommended_values']),
        });
        if (this.channel === 'workshop')
            this.values['time_zone'] =
                record(this.data['parameters'])['organization_time_zone'] ||
                    record(this.data['parameters'])['time_zone'] ||
                    this.values['time_zone'] ||
                    '';
        this.editor = null;
        this.original = clone(this.values);
        this.error = '';
    }
    label(key) {
        return key.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
    }
    get fields() {
        if (this.channel === 'workshop')
            return [
                'name',
                'tagline',
                'description',
                'workshop_topic',
                'format',
                'instructor',
                'location',
                'start_date',
                'duration_minutes',
                'capacity',
                'goal_amount',
                'call_to_action',
            ];
        return [
            'name',
            'tagline',
            'description',
            'goal_amount',
            ...(this.channel === 'raffle'
                ? ['suggested_draw_date']
                : ['auction_type', 'start_date', 'end_date']),
            'suggested_duration_weeks',
            'call_to_action',
        ];
    }
    get collections() {
        if (this.channel === 'workshop')
            return ['ticket_levels', 'session_outline', 'sponsorships'];
        return [
            ...(this.channel === 'raffle' ? ['ticket_levels', 'prizes'] : ['items']),
            'sponsorships',
        ];
    }
    collectionFields(key) {
        if (key === 'session_outline')
            return ['section', 'activity'];
        if (key === 'ticket_levels')
            return ['name', 'quantity', 'price'];
        if (key === 'sponsorships')
            return [
                'name',
                'description',
                'price',
                'quantity',
                'included_admissions',
                'benefits',
                'display_order',
            ];
        return [
            'name',
            'description',
            'quantity',
            'estimated_value',
            ...(key === 'items'
                ? ['category', 'starting_bid', 'reserve_price', 'bid_increment', 'donor_name']
                : []),
            'display_order',
        ];
    }
    numeric(key) {
        return [
            'goal_amount',
            'duration_minutes',
            'capacity',
            'suggested_duration_weeks',
            'quantity',
            'price',
            'estimated_value',
            'included_admissions',
            'starting_bid',
            'reserve_price',
            'bid_increment',
            'display_order',
        ].includes(key);
    }
    rows(key) {
        return Array.isArray(this.values[key]) ? this.values[key] : [];
    }
    add(key) {
        this.values[key] = [
            ...this.rows(key),
            {
                name: '',
                quantity: 1,
                ...(key === 'ticket_levels' || key === 'sponsorships'
                    ? { price: 0 }
                    : { estimated_value: 0 }),
                ...(key === 'sponsorships' ? { benefits: [], included_admissions: 0 } : {}),
                ...(key === 'items' ? { bid_increment: 1 } : {}),
            },
        ];
    }
    remove(key, index) {
        this.values[key] = this.rows(key).filter((_, i) => i !== index);
    }
    undo() {
        this.values = clone(this.original);
        this.error = '';
    }
    get inventoryKey() { return this.channel === 'raffle' ? 'prizes' : 'items'; }
    collectionTitle(key) {
        return key === 'prizes' ? 'Raffle Prizes' : key === 'items' ? 'Auction Items' :
            key === 'ticket_levels' ? 'Tickets' : 'Sponsorship Opportunities';
    }
    openEditor(key = '', index = null) {
        if (this.busy || this.completed)
            return;
        const source = !key ? this.values : index === null ? {
            name: '', quantity: 1,
            ...(key === 'ticket_levels' || key === 'sponsorships' ? { price: 0 } : { estimated_value: 0 }),
            ...(key === 'items' ? { bid_increment: 1 } : {}),
            ...(key === 'sponsorships' ? { benefits: [], included_admissions: 0 } : {}),
        } : this.rows(key)[index];
        this.editor = { key, index, values: clone(source) };
        this.error = '';
    }
    cancelEditor() { this.editor = null; this.error = ''; }
    saveEditor() {
        if (!this.editor || this.busy)
            return;
        const { key, index, values } = this.editor;
        const fields = key ? this.collectionFields(key) : this.fields;
        if (!String(values['name'] || '').trim() || fields.some(field => this.numeric(field) && values[field] != null &&
            (!Number.isFinite(Number(values[field])) || Number(values[field]) < 0)) ||
            (key && key !== 'sponsorships' && Number(values['quantity']) < 1) ||
            (key === 'ticket_levels' && Number(values['price']) <= 0) ||
            (key === 'items' && Number(values['bid_increment']) <= 0)) {
            this.error = 'Enter a name and valid amounts and quantities before updating.';
            return;
        }
        if (!key)
            this.values = clone(values);
        else if (index === null)
            this.values[key] = [...this.rows(key), clone(values)];
        else
            this.values[key] = this.rows(key).map((row, i) => i === index ? clone(values) : row);
        this.cancelEditor();
    }
    benefits(row) {
        return Array.isArray(row['benefits']) ? row['benefits'].join('\n') : '';
    }
    setBenefits(row, value) {
        row['benefits'] = value
            .split('\n')
            .map((item) => item.trim())
            .filter(Boolean);
    }
    rulePart(key) {
        return (String(this.values['recurrence_rule'] || '')
            .replace(/^RRULE:/i, '')
            .split(';')
            .find((part) => part.startsWith(key + '='))
            ?.split('=')[1] || '');
    }
    setRulePart(key, value) {
        const parts = String(this.values['recurrence_rule'] || '')
            .replace(/^RRULE:/i, '')
            .split(';')
            .filter((part) => part && !part.startsWith(key + '='));
        if (value !== null && String(value).trim())
            parts.push(key + '=' + String(value).trim().toUpperCase());
        if (key === 'COUNT')
            this.values['recurrence_rule'] = parts.filter((part) => !part.startsWith('UNTIL=')).join(';');
        else if (key === 'UNTIL')
            this.values['recurrence_rule'] = parts.filter((part) => !part.startsWith('COUNT=')).join(';');
        else
            this.values['recurrence_rule'] = parts.join(';');
    }
    setFrequency(value) {
        this.values['is_recurring'] = value !== 'onetime';
        this.values['workshop_frequency'] = value.toLowerCase();
        this.values['recurrence_rule'] = value === 'onetime' ? null : `FREQ=${value};INTERVAL=1`;
    }
    submit(action) {
        if (this.busy)
            return;
        if (this.editor) {
            this.error = 'Update or cancel the open editor before continuing.';
            return;
        }
        const type = String(action['action_type'] || action['actionType'] || action['type'] || '');
        if (!type) {
            this.error = 'This action is unavailable. Reload the conversation and try again.';
            return;
        }
        if (type.startsWith('approve_') && this.dirty) {
            this.error = 'Update Changes and review the refreshed draft before saving.';
            return;
        }
        const editing = type === `modify_${this.channel}_recommendation` || type === `generate_${this.channel}_draft`;
        if (editing && this.channel === 'workshop') {
            if (!this.values['name']?.trim()) {
                this.error = 'Enter a class name.';
                return;
            }
            if (this.values['is_recurring'] &&
                (!this.values['recurrence_rule'] || !this.values['time_zone'])) {
                this.error = 'Enter a recurrence rule and configure the organization time zone.';
                return;
            }
            if (!this.values['is_recurring'])
                this.values['recurrence_rule'] = null;
        }
        if (editing && this.channel !== 'workshop') {
            if (!String(this.values['name'] || '').trim() ||
                Number(this.values['goal_amount'] || 0) < 0) {
                this.error = 'Enter a name and a nonnegative fundraising goal.';
                return;
            }
            for (const key of this.collections) {
                for (const row of this.rows(key)) {
                    if (!String(row['name'] || '').trim() ||
                        this.collectionFields(key).some((field) => this.numeric(field) &&
                            row[field] != null &&
                            (!Number.isFinite(Number(row[field])) || Number(row[field]) < 0)) ||
                        (key !== 'sponsorships' && Number(row['quantity']) < 1) ||
                        (key === 'ticket_levels' && Number(row['price']) <= 0) ||
                        (key === 'items' && row['bid_increment'] != null && Number(row['bid_increment']) <= 0)) {
                        this.error = `Check ${this.label(key)}: names, valid quantities and prices are required.`;
                        return;
                    }
                }
            }
        }
        this.error = '';
        this.action.emit({
            ...action,
            action_type: type,
            payload: {
                journey_instance_id: this.data['journey_instance_id'],
                conversation_id: this.data['conversation_id'],
                ...record(action['payload']),
                ...(editing ? { 'channel-data-updates': clone(this.values) } : {}),
            },
        });
    }
    static ɵfac = function RaffleAuctionJourneyComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || RaffleAuctionJourneyComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: RaffleAuctionJourneyComponent, selectors: [["app-raffle-auction-journey"]], inputs: { data: "data", type: "type", busy: "busy" }, outputs: { action: "action" }, features: [i0.ɵɵNgOnChangesFeature], decls: 15, vars: 8, consts: [["inlineEditor", ""], ["textField", ""], ["plainText", ""], ["itemText", ""], ["scalar", ""], ["itemIcon", ""], ["editText", ""], ["editScalar", ""], ["editPlain", ""], [1, "ai-structured-card", "ai-event-response", "ai-raffle-auction-journey"], [1, "ai-recommendation-label"], ["aria-hidden", "true", 1, "bi", "bi-stars"], [4, "ngIf"], ["role", "alert", "class", "home-config-status error", 4, "ngIf"], ["class", "ai-event-recommendation ai-branded-event", 4, "ngIf"], [1, "ai-action-row"], ["ejs-button", "", "type", "button", "class", "btn custom-btn lightBtn", 3, "disabled", "click", 4, "ngIf"], ["ejs-button", "", "type", "button", "class", "btn custom-btn addstoreBtn py-2", 3, "disabled", "click", 4, "ngFor", "ngForOf"], ["ejs-button", "", "class", "btn custom-btn addstoreBtn py-2", 3, "routerLink", 4, "ngIf"], ["role", "alert", 1, "home-config-status", "error"], ["class", "platform-panel", 4, "ngIf"], [1, "account-form-grid"], [4, "ngFor", "ngForOf"], ["class", "platform-panel", 4, "ngFor", "ngForOf"], [1, "platform-panel"], [3, "ngModelChange", "dataSource", "ngModel", "enabled"], ["placeholder", "Configure in organization settings", 3, "ngModel", "enabled"], [3, "ngModelChange", "ngModel", "min", "decimals", "enabled"], [3, "ngModelChange", "ngModel", "enabled"], ["placeholder", "20271231T235959Z", 3, "ngModelChange", "ngModel", "enabled"], [3, "ngModel", "min", "enabled", "placeholder", "ngModelChange", 4, "ngIf", "ngIfElse"], [3, "ngModelChange", "ngModel", "min", "enabled", "placeholder"], [3, "dataSource", "ngModel", "enabled", "ngModelChange", 4, "ngIf", "ngIfElse"], [3, "ngModelChange", "ngModel", "multiline", "enabled", "placeholder"], ["width", "96", "height", "96", 3, "src", "alt", 4, "ngIf"], ["ejs-button", "", "type", "button", 3, "disabled", "click", 4, "ngIf"], ["width", "96", "height", "96", 3, "src", "alt"], [3, "ngModel", "min", "enabled", "ngModelChange", 4, "ngIf", "ngIfElse"], [3, "ngModelChange", "ngModel", "min", "enabled"], ["placeholder", "One benefit per line", 3, "ngModel", "multiline", "enabled", "ngModelChange", 4, "ngIf", "ngIfElse"], ["placeholder", "One benefit per line", 3, "ngModelChange", "ngModel", "multiline", "enabled"], [3, "ngModelChange", "ngModel", "multiline", "enabled"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", 3, "click", "disabled"], [1, "ai-event-recommendation", "ai-branded-event"], [1, "ai-event-hero"], [1, "ai-event-overview"], [1, "ai-event-heading"], [1, "campaign-kind"], [1, "ai-event-summary-details"], ["ejs-button", "", "type", "button", "class", "ai-event-edit-main", 3, "disabled", "click", 4, "ngIf"], [1, "ai-event-goal"], [1, "ai-event-goal-heading"], [1, "ai-event-target"], ["aria-hidden", "true", 1, "bi", "bi-bullseye"], [1, "ai-event-columns"], ["class", "ai-event-panel", 3, "ai-journey-inventory", 4, "ngFor", "ngForOf"], ["ejs-button", "", "type", "button", 1, "ai-event-edit-main", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], [4, "ngTemplateOutlet"], [1, "ai-event-panel"], ["aria-hidden", "true"], [1, "ai-event-line-item"], ["alt", "", 3, "src", 4, "ngIf", "ngIfElse"], [1, "ai-event-item-copy"], [1, "ai-event-item-meta"], ["class", "ai-event-item-actions", 4, "ngIf"], ["alt", "", 3, "src"], [1, "ai-event-item-actions"], ["class", "ai-journey-inline-editor", "aria-label", "Recommendation editor", 4, "ngIf"], ["aria-label", "Recommendation editor", 1, "ai-journey-inline-editor"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", 3, "click", "disabled"], [3, "ngModel", "multiline", "enabled", "ngModelChange", 4, "ngIf", "ngIfElse"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "click", "disabled"], ["ejs-button", "", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "routerLink"]], template: function RaffleAuctionJourneyComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 9)(1, "header", 10);
            i0.ɵɵelement(2, "i", 11);
            i0.ɵɵelementStart(3, "h2");
            i0.ɵɵtext(4);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(5, RaffleAuctionJourneyComponent_p_5_Template, 2, 1, "p", 12)(6, RaffleAuctionJourneyComponent_p_6_Template, 2, 1, "p", 13)(7, RaffleAuctionJourneyComponent_ng_container_7_Template, 5, 3, "ng-container", 12)(8, RaffleAuctionJourneyComponent_div_8_Template, 36, 15, "div", 14)(9, RaffleAuctionJourneyComponent_ng_template_9_Template, 1, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementStart(11, "div", 15);
            i0.ɵɵtemplate(12, RaffleAuctionJourneyComponent_button_12_Template, 2, 1, "button", 16)(13, RaffleAuctionJourneyComponent_button_13_Template, 2, 2, "button", 17)(14, RaffleAuctionJourneyComponent_a_14_Template, 2, 2, "a", 18);
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.heading);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.data["message"] || ctx.data["text"]);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.error);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.failed && ctx.channel === "workshop");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.failed && ctx.channel !== "workshop");
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("ngIf", ctx.dirty && !ctx.completed);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.actions);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.completed);
        } }, dependencies: [CommonModule, i1.NgForOf, i1.NgIf, i1.NgTemplateOutlet, FormsModule, i2.NgControlStatus, i2.NgModel, RouterLink,
            ButtonModule, i3.ButtonComponent, TextBoxModule, i4.TextBoxComponent, NumericTextBoxModule, i4.NumericTextBoxComponent, DropDownListModule, i5.DropDownListComponent, i1.CurrencyPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(RaffleAuctionJourneyComponent, [{
        type: Component,
        args: [{ selector: 'app-raffle-auction-journey', imports: [
                    CommonModule,
                    FormsModule,
                    RouterLink,
                    ButtonModule,
                    TextBoxModule,
                    NumericTextBoxModule,
                    DropDownListModule,
                ], template: "<section class=\"ai-structured-card ai-event-response ai-raffle-auction-journey\">\r\n  <header class=\"ai-recommendation-label\">\r\n    <i class=\"bi bi-stars\" aria-hidden=\"true\"></i>\r\n    <h2>{{ heading }}</h2>\r\n  </header>\r\n  <p *ngIf=\"data['message'] || data['text']\">{{ data['message'] || data['text'] }}</p>\r\n  <p *ngIf=\"error\" role=\"alert\" class=\"home-config-status error\">{{ error }}</p>\r\n  <ng-container *ngIf=\"!failed && channel === 'workshop'\">\r\n    <section *ngIf=\"channel === 'workshop'\" class=\"platform-panel\">\r\n      <h3>Class schedule</h3>\r\n      <div class=\"account-form-grid\">\r\n        <label\r\n          >Repeat\r\n          <ejs-dropdownlist\r\n            [dataSource]=\"frequencies\"\r\n            [ngModel]=\"values['is_recurring'] ? rulePart('FREQ') : 'onetime'\"\r\n            (ngModelChange)=\"setFrequency($event)\"\r\n            [enabled]=\"!busy && !completed\"\r\n          />\r\n        </label>\r\n        <label\r\n          >Organization time zone\r\n          <ejs-textbox\r\n            [ngModel]=\"values['time_zone']\"\r\n            placeholder=\"Configure in organization settings\"\r\n            [enabled]=\"false\"\r\n          />\r\n        </label>\r\n        <ng-container *ngIf=\"values['is_recurring']\">\r\n          <label\r\n            >Repeat every\r\n            <ejs-numerictextbox\r\n              [ngModel]=\"+rulePart('INTERVAL') || 1\"\r\n              (ngModelChange)=\"setRulePart('INTERVAL', $event)\"\r\n              [min]=\"1\"\r\n              [decimals]=\"0\"\r\n              [enabled]=\"!busy && !completed\"\r\n          /></label>\r\n          <label\r\n            >Weekdays (MO,TU,WE,TH,FR,SA,SU)\r\n            <ejs-textbox\r\n              [ngModel]=\"rulePart('BYDAY')\"\r\n              (ngModelChange)=\"setRulePart('BYDAY', $event)\"\r\n              [enabled]=\"!busy && !completed\"\r\n          /></label>\r\n          <label\r\n            >Day of month (1\u201331, or -1 for last day)\r\n            <ejs-textbox\r\n              [ngModel]=\"rulePart('BYMONTHDAY')\"\r\n              (ngModelChange)=\"setRulePart('BYMONTHDAY', $event)\"\r\n              [enabled]=\"!busy && !completed\"\r\n          /></label>\r\n          <label\r\n            >End after occurrences (optional)\r\n            <ejs-numerictextbox\r\n              [ngModel]=\"+rulePart('COUNT') || null\"\r\n              (ngModelChange)=\"setRulePart('COUNT', $event)\"\r\n              [min]=\"1\"\r\n              [decimals]=\"0\"\r\n              [enabled]=\"!busy && !completed\"\r\n          /></label>\r\n          <label\r\n            >Or end by UTC date-time\r\n            <ejs-textbox\r\n              [ngModel]=\"rulePart('UNTIL')\"\r\n              (ngModelChange)=\"setRulePart('UNTIL', $event)\"\r\n              placeholder=\"20271231T235959Z\"\r\n              [enabled]=\"!busy && !completed\"\r\n          /></label>\r\n          <label\r\n            >iCalendar recurrence rule\r\n            <ejs-textbox [(ngModel)]=\"values['recurrence_rule']\" [enabled]=\"!busy && !completed\"\r\n          /></label>\r\n        </ng-container>\r\n      </div>\r\n      <p>\r\n        Start Date is the first session in the organization time zone. Duration is the length of\r\n        each session. Leave both recurrence endings empty for an ongoing class.\r\n      </p>\r\n    </section>\r\n\r\n    <div class=\"account-form-grid\">\r\n      <label *ngFor=\"let field of fields\"\r\n        >{{ label(field) }}\r\n        <ejs-numerictextbox\r\n          *ngIf=\"numeric(field); else textField\"\r\n          [(ngModel)]=\"values[field]\"\r\n          [min]=\"0\"\r\n          [enabled]=\"!busy && !completed\"\r\n          [placeholder]=\"label(field)\"\r\n        />\r\n        <ng-template #textField>\r\n          <ejs-dropdownlist\r\n            *ngIf=\"field === 'auction_type'; else plainText\"\r\n            [dataSource]=\"auctionTypes\"\r\n            [(ngModel)]=\"values[field]\"\r\n            [enabled]=\"!busy && !completed\"\r\n          />\r\n          <ng-template #plainText\r\n            ><ejs-textbox\r\n              [(ngModel)]=\"values[field]\"\r\n              [multiline]=\"field === 'description'\"\r\n              [enabled]=\"!busy && !completed\"\r\n              [placeholder]=\"label(field)\"\r\n          /></ng-template>\r\n        </ng-template>\r\n      </label>\r\n    </div>\r\n    <section *ngFor=\"let key of collections\" class=\"platform-panel\">\r\n      <h3>{{ label(key) }}</h3>\r\n      <article *ngFor=\"let row of rows(key); let index = index\" class=\"platform-panel\">\r\n        <img\r\n          *ngIf=\"row['image_url'] || row['icon_url']\"\r\n          [src]=\"row['image_url'] || row['icon_url']\"\r\n          [alt]=\"row['name']\"\r\n          width=\"96\"\r\n          height=\"96\"\r\n        />\r\n        <div class=\"account-form-grid\">\r\n          <label *ngFor=\"let field of collectionFields(key)\"\r\n            >{{ label(field) }}\r\n            <ejs-numerictextbox\r\n              *ngIf=\"numeric(field); else itemText\"\r\n              [(ngModel)]=\"row[field]\"\r\n              [min]=\"0\"\r\n              [enabled]=\"!busy && !completed\"\r\n            />\r\n            <ng-template #itemText>\r\n              <ejs-textbox\r\n                *ngIf=\"field === 'benefits'; else scalar\"\r\n                [ngModel]=\"benefits(row)\"\r\n                (ngModelChange)=\"setBenefits(row, $event)\"\r\n                [multiline]=\"true\"\r\n                placeholder=\"One benefit per line\"\r\n                [enabled]=\"!busy && !completed\"\r\n              />\r\n              <ng-template #scalar\r\n                ><ejs-textbox\r\n                  [(ngModel)]=\"row[field]\"\r\n                  [multiline]=\"field === 'description'\"\r\n                  [enabled]=\"!busy && !completed\"\r\n              /></ng-template>\r\n            </ng-template>\r\n          </label>\r\n        </div>\r\n        <button\r\n          *ngIf=\"!completed\"\r\n          ejs-button\r\n          type=\"button\"\r\n          [disabled]=\"busy\"\r\n          (click)=\"remove(key, index)\"\r\n          [attr.aria-label]=\"'Remove ' + (row['name'] || label(key))\"\r\n        >\r\n          <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i> Remove\r\n        </button>\r\n      </article>\r\n      <p *ngIf=\"!rows(key).length\">No {{ label(key).toLowerCase() }} included.</p>\r\n      <button\r\n        *ngIf=\"!completed\"\r\n        ejs-button\r\n        type=\"button\"\r\n        class=\"btn custom-btn lightBtn\"\r\n        [disabled]=\"busy\"\r\n        (click)=\"add(key)\"\r\n      >\r\n        Add {{ label(key) }}\r\n      </button>\r\n    </section>\r\n  </ng-container>\r\n  <div *ngIf=\"!failed && channel !== 'workshop'\" class=\"ai-event-recommendation ai-branded-event\">\r\n    <div class=\"ai-event-hero\">\r\n      <section class=\"ai-event-overview\">\r\n        <div class=\"ai-event-heading\"><div>\r\n          <span class=\"campaign-kind\">{{ title }}</span>\r\n          <h3>{{ values['name'] || heading }}</h3>\r\n          <p>{{ values['tagline'] }}</p><p>{{ values['description'] }}</p>\r\n        </div></div>\r\n      </section>\r\n      <section class=\"ai-event-summary-details\">\r\n        <header><h4>{{ title }} Details</h4>\r\n          <button *ngIf=\"!completed\" ejs-button type=\"button\" class=\"ai-event-edit-main\" [disabled]=\"busy || !!editor\" (click)=\"openEditor()\"><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i> Edit</button>\r\n        </header>\r\n        <p *ngIf=\"channel === 'raffle'\"><strong>Drawing:</strong> {{ values['suggested_draw_date'] || 'To be confirmed' }}</p>\r\n        <ng-container *ngIf=\"channel === 'auction'\"><p><strong>Type:</strong> {{ values['auction_type'] }}</p><p><strong>Start:</strong> {{ values['start_date'] || 'To be confirmed' }}</p><p><strong>End:</strong> {{ values['end_date'] || 'To be confirmed' }}</p></ng-container>\r\n        <p *ngIf=\"values['suggested_duration_weeks']\"><strong>Duration:</strong> {{ values['suggested_duration_weeks'] }} weeks</p>\r\n        <p>{{ values['call_to_action'] }}</p>\r\n      </section>\r\n      <aside class=\"ai-event-goal\"><div class=\"ai-event-goal-heading\"><span class=\"ai-event-target\"><i class=\"bi bi-bullseye\" aria-hidden=\"true\"></i></span><div><small>Fundraising Goal</small><strong>{{ values['goal_amount'] || 0 | currency }}</strong></div></div></aside>\r\n    </div>\r\n    <ng-container *ngIf=\"editor && !editor.key\"><ng-container *ngTemplateOutlet=\"inlineEditor\" /></ng-container>\r\n    <div class=\"ai-event-columns\">\r\n      <section *ngFor=\"let key of collections\" class=\"ai-event-panel\" [class.ai-journey-inventory]=\"key === inventoryKey\">\r\n        <header><span aria-hidden=\"true\"><i [class]=\"key === 'prizes' ? 'bi bi-gift' : key === 'items' ? 'bi bi-box-seam' : key === 'ticket_levels' ? 'bi bi-ticket-perforated' : 'bi bi-bookmark-star'\"></i></span><h4>{{ collectionTitle(key) }}</h4></header>\r\n        <p *ngIf=\"key === inventoryKey\">Add and review your {{ channel === 'raffle' ? 'raffle prizes' : 'auction items' }} here before publishing.</p>\r\n        <ng-container *ngFor=\"let row of rows(key); let index = index\">\r\n          <article class=\"ai-event-line-item\">\r\n            <img *ngIf=\"row['image_url'] || row['icon_url']; else itemIcon\" [src]=\"row['image_url'] || row['icon_url']\" alt=\"\" />\r\n            <ng-template #itemIcon><i class=\"bi bi-stars\" aria-hidden=\"true\"></i></ng-template>\r\n            <div class=\"ai-event-item-copy\"><strong>{{ row['name'] }}</strong><p>{{ row['description'] }}</p><small *ngIf=\"key === 'sponsorships'\">{{ benefits(row) }}</small></div>\r\n            <div class=\"ai-event-item-meta\"><strong>{{ (row['price'] ?? row['estimated_value'] ?? 0) | currency }}</strong><span>Quantity: {{ row['quantity'] ?? 1 }}</span>\r\n              <span *ngIf=\"key === 'items'\">Starting bid: {{ row['starting_bid'] || 0 | currency }}</span>\r\n              <div class=\"ai-event-item-actions\" *ngIf=\"!completed\">\r\n                <button ejs-button type=\"button\" [disabled]=\"busy || !!editor\" [attr.aria-label]=\"'Edit ' + row['name']\" (click)=\"openEditor(key, index)\"><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i></button>\r\n                <button ejs-button type=\"button\" [disabled]=\"busy || !!editor\" [attr.aria-label]=\"'Remove ' + row['name']\" (click)=\"remove(key, index)\"><i class=\"bi bi-trash2\" aria-hidden=\"true\"></i></button>\r\n              </div>\r\n            </div>\r\n          </article>\r\n          <ng-container *ngIf=\"editor?.key === key && editor?.index === index\"><ng-container *ngTemplateOutlet=\"inlineEditor\" /></ng-container>\r\n        </ng-container>\r\n        <p *ngIf=\"!rows(key).length\">No {{ collectionTitle(key).toLowerCase() }} added yet.</p>\r\n        <ng-container *ngIf=\"editor?.key === key && editor?.index === null\"><ng-container *ngTemplateOutlet=\"inlineEditor\" /></ng-container>\r\n        <button *ngIf=\"!completed\" ejs-button type=\"button\" class=\"btn custom-btn lightBtn\" [disabled]=\"busy || !!editor\" (click)=\"openEditor(key)\">Add {{ key === 'prizes' ? 'Prize' : key === 'items' ? 'Auction Item' : key === 'ticket_levels' ? 'Ticket' : 'Sponsorship' }}</button>\r\n      </section>\r\n    </div>\r\n  </div>\r\n  <ng-template #inlineEditor>\r\n    <section *ngIf=\"editor as edit\" class=\"ai-journey-inline-editor\" aria-label=\"Recommendation editor\">\r\n      <h4>{{ edit.key ? collectionTitle(edit.key) : title + ' Details' }}</h4>\r\n      <div class=\"account-form-grid\"><label *ngFor=\"let field of edit.key ? collectionFields(edit.key) : fields\">{{ label(field) }}\r\n        <ejs-numerictextbox *ngIf=\"numeric(field); else editText\" [(ngModel)]=\"edit.values[field]\" [min]=\"0\" [enabled]=\"!busy\" />\r\n        <ng-template #editText>\r\n          <ejs-dropdownlist *ngIf=\"field === 'auction_type'; else editScalar\" [dataSource]=\"auctionTypes\" [(ngModel)]=\"edit.values[field]\" [enabled]=\"!busy\" />\r\n          <ng-template #editScalar>\r\n            <ejs-textbox *ngIf=\"field === 'benefits'; else editPlain\" [ngModel]=\"benefits(edit.values)\" (ngModelChange)=\"setBenefits(edit.values, $event)\" [multiline]=\"true\" [enabled]=\"!busy\" />\r\n            <ng-template #editPlain><ejs-textbox [(ngModel)]=\"edit.values[field]\" [multiline]=\"field === 'description'\" [enabled]=\"!busy\" /></ng-template>\r\n          </ng-template>\r\n        </ng-template>\r\n      </label></div>\r\n      <div class=\"ai-action-row\"><button ejs-button type=\"button\" class=\"btn custom-btn addstoreBtn\" [disabled]=\"busy\" (click)=\"saveEditor()\">Update</button><button ejs-button type=\"button\" class=\"btn custom-btn lightBtn\" [disabled]=\"busy\" (click)=\"cancelEditor()\">Cancel</button></div>\r\n    </section>\r\n  </ng-template>\r\n  <div class=\"ai-action-row\">\r\n    <button\r\n      *ngIf=\"dirty && !completed\"\r\n      ejs-button\r\n      type=\"button\"\r\n      class=\"btn custom-btn lightBtn\"\r\n      [disabled]=\"busy\"\r\n      (click)=\"undo()\"\r\n    >\r\n      Undo Unsaved Changes\r\n    </button>\r\n    <button\r\n      *ngFor=\"let item of actions\"\r\n      ejs-button\r\n      type=\"button\"\r\n      class=\"btn custom-btn addstoreBtn py-2\"\r\n      [disabled]=\"busy\"\r\n      (click)=\"submit(item)\"\r\n    >\r\n      {{ item['label'] || label(item['action_type']) }}\r\n    </button>\r\n    <a\r\n      *ngIf=\"completed\"\r\n      ejs-button\r\n      [routerLink]=\"\r\n        channel === 'workshop' ? '/class' : channel === 'raffle' ? '/raffle' : '/auction'\r\n      \"\r\n      class=\"btn custom-btn addstoreBtn py-2\"\r\n      >Open {{ title }} Management</a\r\n    >\r\n  </div>\r\n</section>\r\n", styles: ["/* Uses shared global platform and assistant styles. */\r\n"] }]
    }], null, { data: [{
            type: Input
        }], type: [{
            type: Input
        }], busy: [{
            type: Input
        }], action: [{
            type: Output
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(RaffleAuctionJourneyComponent, { className: "RaffleAuctionJourneyComponent", filePath: "src/app/features/ai-assistant/raffle-auction-journey.component.ts", lineNumber: 28 }); })();
