import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass, NgFor, NgIf, NgTemplateOutlet, UpperCasePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule, DropDownTreeModule } from '@syncfusion/ej2-angular-dropdowns';
import { ColorPickerModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { finalize } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { appEnvironment } from '../../core/config/app-environment';
import { SafeResourceUrlPipe } from '../../shared/pipes/safe-resource-url.pipe';
import { TabSectionHeadingComponent } from '../../shared/ui/tab-section-heading/tab-section-heading.component';
import { PersonalizationService, } from './personalization.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-inputs";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@angular/forms";
const _c0 = a0 => ({ active: a0 });
function PersonalizationPage_ng_container_34_button_3_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 34);
    i0.ɵɵlistener("click", function PersonalizationPage_ng_container_34_button_3_Template_button_click_0_listener() { const tab_r2 = i0.ɵɵrestoreView(_r1).$implicit; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.selectTab(tab_r2.id)); });
    i0.ɵɵelement(1, "img", 35);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const tab_r2 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(3, _c0, ctx_r2.activeTab() === tab_r2.id));
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", tab_r2.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(tab_r2.label);
} }
function PersonalizationPage_ng_container_34_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 32);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, PersonalizationPage_ng_container_34_button_3_Template, 4, 5, "button", 33);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const section_r4 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(section_r4.label);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r2.tabsForSection(section_r4.id));
} }
function PersonalizationPage_div_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 36);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.errorMessage());
} }
function PersonalizationPage_div_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 37);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.successMessage());
} }
function PersonalizationPage_div_39_div_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 51)(1, "label", 42);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 52);
    i0.ɵɵelement(4, "input", 53);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(5, "span", 54);
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "uppercase");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "p", 55);
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const color_r6 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(color_r6.label);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("formControlName", color_r6.control)("enableOpacity", false);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(7, 5, ctx_r2.brandingForm.get(color_r6.control)?.value));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(color_r6.note);
} }
function PersonalizationPage_div_39_ng_container_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function PersonalizationPage_div_39_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 38)(1, "form", 39)(2, "div", 40)(3, "div", 41)(4, "label", 42);
    i0.ɵɵtext(5, "Theme Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(6, "ejs-textbox", 43);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 41)(8, "label", 42);
    i0.ɵɵtext(9, "Select Available Themes");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "ejs-dropdowntree", 44);
    i0.ɵɵlistener("select", function PersonalizationPage_div_39_Template_ejs_dropdowntree_select_10_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.onThemeSelect($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "h3", 45);
    i0.ɵɵtext(12, "Select Color");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(13, PersonalizationPage_div_39_div_13_Template, 10, 7, "div", 46);
    i0.ɵɵelementStart(14, "div", 47)(15, "button", 48);
    i0.ɵɵlistener("click", function PersonalizationPage_div_39_Template_button_click_15_listener() { i0.ɵɵrestoreView(_r5); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.saveBranding()); });
    i0.ɵɵtext(16, " Save And Preview ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "button", 49);
    i0.ɵɵlistener("click", function PersonalizationPage_div_39_Template_button_click_17_listener() { i0.ɵɵrestoreView(_r5); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.resetBranding()); });
    i0.ɵɵtext(18, " Reset To Default ");
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(19, PersonalizationPage_div_39_ng_container_19_Template, 1, 0, "ng-container", 50);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    const previewPanel_r7 = i0.ɵɵreference(45);
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r2.brandingForm);
    i0.ɵɵadvance(5);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("fields", ctx_r2.themeTreeFields())("showClearButton", false);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngForOf", ctx_r2.colorControls);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r2.loading());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r2.loading());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngTemplateOutlet", previewPanel_r7);
} }
function PersonalizationPage_div_40_div_15_li_4_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "li", 67)(1, "button", 68);
    i0.ɵɵlistener("click", function PersonalizationPage_div_40_div_15_li_4_Template_button_click_1_listener() { const i_r10 = i0.ɵɵrestoreView(_r9).index; const ctx_r2 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r2.selectedFooterColumn.set(i_r10)); });
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const i_r10 = ctx.index;
    const ctx_r2 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(2, _c0, ctx_r2.selectedFooterColumn() === i_r10));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" Column ", i_r10 + 1, " ");
} }
function PersonalizationPage_div_40_div_15_div_5_div_6_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 74)(1, "div", 75)(2, "label", 42);
    i0.ɵɵtext(3, "Display Text");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "ejs-textbox", 76);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 75)(6, "label", 42);
    i0.ɵɵtext(7, "URL");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(8, "ejs-textbox", 77);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "button", 78);
    i0.ɵɵlistener("click", function PersonalizationPage_div_40_div_15_div_5_div_6_Template_button_click_9_listener() { const j_r13 = i0.ɵɵrestoreView(_r12).index; const i_r14 = i0.ɵɵnextContext().index; const ctx_r2 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r2.removeFooterLink(i_r14, j_r13)); });
    i0.ɵɵelement(10, "i", 79);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const j_r13 = ctx.index;
    i0.ɵɵproperty("formGroupName", j_r13);
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
} }
function PersonalizationPage_div_40_div_15_div_5_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 69)(1, "div", 56)(2, "label", 42);
    i0.ɵɵtext(3, "Column Header Text");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "ejs-textbox", 70);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 71);
    i0.ɵɵtemplate(6, PersonalizationPage_div_40_div_15_div_5_div_6_Template, 11, 1, "div", 72);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "button", 73);
    i0.ɵɵlistener("click", function PersonalizationPage_div_40_div_15_div_5_Template_button_click_7_listener() { const i_r14 = i0.ɵɵrestoreView(_r11).index; const ctx_r2 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r2.addFooterLink(i_r14)); });
    i0.ɵɵtext(8, " Add Column Item ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const i_r14 = ctx.index;
    const ctx_r2 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("formGroupName", i_r14)("hidden", ctx_r2.selectedFooterColumn() !== i_r14);
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r2.footerLinkForms(i_r14).controls);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r2.footerLinkForms(i_r14).length >= 3);
} }
function PersonalizationPage_div_40_div_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 61)(1, "div", 62)(2, "div", 63)(3, "ul", 64);
    i0.ɵɵtemplate(4, PersonalizationPage_div_40_div_15_li_4_Template, 3, 4, "li", 65);
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(5, PersonalizationPage_div_40_div_15_div_5_Template, 9, 4, "div", 66);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngForOf", ctx_r2.footerColumnForms.controls);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r2.footerColumnForms.controls);
} }
function PersonalizationPage_div_40_div_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 80);
    i0.ɵɵtext(1, " Default footer layout will be used. No custom columns are configured. ");
    i0.ɵɵelementEnd();
} }
function PersonalizationPage_div_40_ng_container_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function PersonalizationPage_div_40_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 38)(1, "form", 39)(2, "div", 40)(3, "h3", 45);
    i0.ɵɵtext(4, "Header");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 56)(6, "label", 42);
    i0.ɵɵtext(7, "Select Header Style");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(8, "ejs-dropdownlist", 57);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "h3", 45);
    i0.ɵɵtext(10, "Footer");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div", 56)(12, "label", 42);
    i0.ɵɵtext(13, "Select Footer Style");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "ejs-dropdownlist", 58);
    i0.ɵɵlistener("change", function PersonalizationPage_div_40_Template_ejs_dropdownlist_change_14_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.onFooterStyleChange($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(15, PersonalizationPage_div_40_div_15_Template, 6, 2, "div", 59)(16, PersonalizationPage_div_40_div_16_Template, 2, 0, "div", 60);
    i0.ɵɵelementStart(17, "div", 47)(18, "button", 48);
    i0.ɵɵlistener("click", function PersonalizationPage_div_40_Template_button_click_18_listener() { i0.ɵɵrestoreView(_r8); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.savePageLayout()); });
    i0.ɵɵtext(19, " Save And Preview ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "button", 49);
    i0.ɵɵlistener("click", function PersonalizationPage_div_40_Template_button_click_20_listener() { i0.ɵɵrestoreView(_r8); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.resetPageLayout()); });
    i0.ɵɵtext(21, " Reset To Default ");
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(22, PersonalizationPage_div_40_ng_container_22_Template, 1, 0, "ng-container", 50);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    const previewPanel_r7 = i0.ɵɵreference(45);
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r2.pageLayoutForm);
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("dataSource", ctx_r2.pageStyleOptions())("fields", ctx_r2.optionFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("dataSource", ctx_r2.footerStyleOptions())("fields", ctx_r2.optionFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r2.footerColumnForms.length);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r2.footerColumnForms.length);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r2.loading());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r2.loading());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngTemplateOutlet", previewPanel_r7);
} }
function PersonalizationPage_div_41_ng_container_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function PersonalizationPage_div_41_Template(rf, ctx) { if (rf & 1) {
    const _r15 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 38)(1, "form", 39)(2, "div", 40)(3, "div", 56)(4, "label", 42);
    i0.ɵɵtext(5, "Select Channel Style");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(6, "ejs-dropdownlist", 81);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 56)(8, "label", 42);
    i0.ɵɵtext(9, "Select Contact Style");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(10, "ejs-dropdownlist", 82);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div", 47)(12, "button", 48);
    i0.ɵɵlistener("click", function PersonalizationPage_div_41_Template_button_click_12_listener() { i0.ɵɵrestoreView(_r15); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.saveContentBlock()); });
    i0.ɵɵtext(13, " Save And Preview ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "button", 49);
    i0.ɵɵlistener("click", function PersonalizationPage_div_41_Template_button_click_14_listener() { i0.ɵɵrestoreView(_r15); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.resetContentBlock()); });
    i0.ɵɵtext(15, " Reset To Default ");
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(16, PersonalizationPage_div_41_ng_container_16_Template, 1, 0, "ng-container", 50);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    const previewPanel_r7 = i0.ɵɵreference(45);
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r2.contentBlockForm);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("dataSource", ctx_r2.contentStyleOptions())("fields", ctx_r2.optionFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r2.contactStyleOptions())("fields", ctx_r2.optionFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r2.loading());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r2.loading());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngTemplateOutlet", previewPanel_r7);
} }
function PersonalizationPage_div_42_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 38)(1, "div", 83)(2, "div", 84)(3, "div", 85);
    i0.ɵɵelement(4, "img", 86);
    i0.ɵɵelementStart(5, "div");
    i0.ɵɵelement(6, "img", 87);
    i0.ɵɵelementStart(7, "strong");
    i0.ɵɵtext(8, "Download QR Code");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(9, "div", 88)(10, "h3");
    i0.ɵɵtext(11, "QR Code Download");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "p");
    i0.ɵɵtext(13, "It will enable you to create Scan To Donate experiences Anywhere!!!");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "a", 89);
    i0.ɵɵtext(15, "Download QR Code");
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(14);
    i0.ɵɵproperty("href", ctx_r2.whiteLabelUrl(), i0.ɵɵsanitizeUrl);
} }
function PersonalizationPage_div_43_Template(rf, ctx) { if (rf & 1) {
    const _r16 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 38)(1, "form", 39)(2, "div", 40)(3, "div", 41)(4, "label", 42);
    i0.ɵɵtext(5, "Notification Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(6, "ejs-textbox", 90);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 41)(8, "label", 42);
    i0.ɵɵtext(9, "Select Available Notifications");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "ejs-dropdowntree", 91);
    i0.ɵɵlistener("select", function PersonalizationPage_div_43_Template_ejs_dropdowntree_select_10_listener($event) { i0.ɵɵrestoreView(_r16); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.onNotificationSelect($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div", 41)(12, "label", 42);
    i0.ɵɵtext(13, "Subject");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(14, "ejs-textbox", 92);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "div", 41)(16, "label", 42);
    i0.ɵɵtext(17, "Content");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(18, "ejs-textbox", 93);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "div", 47)(20, "button", 48);
    i0.ɵɵlistener("click", function PersonalizationPage_div_43_Template_button_click_20_listener() { i0.ɵɵrestoreView(_r16); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.saveNotification()); });
    i0.ɵɵtext(21, " Save And Preview ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "button", 49);
    i0.ɵɵlistener("click", function PersonalizationPage_div_43_Template_button_click_22_listener() { i0.ɵɵrestoreView(_r16); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.resetNotification()); });
    i0.ɵɵtext(23, " Reset To Default ");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(24, "div", 94)(25, "h3", 45);
    i0.ɵɵtext(26, "Notification Preview");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "p", 95);
    i0.ɵɵtext(28);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "pre");
    i0.ɵɵtext(30);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r2.notificationForm);
    i0.ɵɵadvance(5);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("fields", ctx_r2.notificationTreeFields())("showClearButton", false);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r2.loading());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r2.loading() || ctx_r2.selectedNotificationMode() === "default");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate1(" ", ctx_r2.notificationForm.get("subject")?.value || "Subject", " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r2.notificationForm.get("content")?.value || "Select a notification template to preview its content.");
} }
function PersonalizationPage_ng_template_44_div_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 100);
    i0.ɵɵelement(1, "div", 101);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3, "Reloading preview...");
    i0.ɵɵelementEnd()();
} }
function PersonalizationPage_ng_template_44_Template(rf, ctx) { if (rf & 1) {
    const _r17 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 96)(1, "div", 97);
    i0.ɵɵtemplate(2, PersonalizationPage_ng_template_44_div_2_Template, 4, 0, "div", 98);
    i0.ɵɵelementStart(3, "iframe", 99);
    i0.ɵɵpipe(4, "safeResourceUrl");
    i0.ɵɵlistener("load", function PersonalizationPage_ng_template_44_Template_iframe_load_3_listener() { i0.ɵɵrestoreView(_r17); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.previewReloading.set(false)); });
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r2.previewReloading());
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", i0.ɵɵpipeBind1(4, 2, ctx_r2.previewUrl()), i0.ɵɵsanitizeResourceUrl);
} }
export class PersonalizationPage {
    fb = inject(FormBuilder);
    session = inject(AuthSessionService);
    personalization = inject(PersonalizationService);
    tabSections = [
        { id: 'branding', label: 'Branding' },
        { id: 'content', label: 'Content' },
        { id: 'settings', label: 'Settings' },
    ];
    tabs = [
        { id: 'branding', label: 'Branding', icon: PLATFORM_ICONS.branding, section: 'branding' },
        { id: 'pageFooter', label: 'Page Footer', icon: PLATFORM_ICONS.pageFooter, section: 'content' },
        {
            id: 'contentBlock',
            label: 'Content Block Style',
            icon: PLATFORM_ICONS.contentBlockStyle,
            section: 'content',
        },
        { id: 'downloads', label: 'Downloads', icon: PLATFORM_ICONS.downloads, section: 'settings' },
        {
            id: 'notification',
            label: 'Notification',
            icon: PLATFORM_ICONS.notification,
            section: 'settings',
        },
    ];
    tabsForSection(section) {
        return this.tabs.filter((tab) => tab.section === section);
    }
    colorControls = [
        {
            control: 'headerBackground',
            label: 'Header Background Color',
            note: 'Note: Affects the header background.',
        },
        { control: 'headerText', label: 'Header Text Color', note: 'Note: Affects the header text.' },
        {
            control: 'ribbonBackground',
            label: 'QR Code Ribbon Background Color',
            note: 'Note: Affects the ribbon background.',
        },
        {
            control: 'ribbonText',
            label: 'QR Code Ribbon Text Color',
            note: 'Note: Affects the ribbon text.',
        },
        {
            control: 'accentBackground',
            label: 'Accent Background Color',
            note: 'Note: Affects the accent background.',
        },
        {
            control: 'activeButtonBackground',
            label: 'Active Button Background Color',
            note: 'Note: Affects the active button background.',
        },
        {
            control: 'inactiveButtonBackground',
            label: 'Inactive Button Background Color',
            note: 'Note: Affects the inactive button background.',
        },
        {
            control: 'activeButtonText',
            label: 'Active Button Text Color',
            note: 'Note: Affects the active button text color.',
        },
        {
            control: 'socialButtonBackground',
            label: 'Social Media Button Background Color',
            note: 'Note: Affects the social media button background.',
        },
        {
            control: 'footerBackground',
            label: 'Footer Background Color',
            note: 'Note: Affects the footer background.',
        },
        {
            control: 'footerText',
            label: 'Footer Text Color',
            note: 'Note: Affects the footer text color.',
        },
    ];
    optionFields = { text: 'text', value: 'value' };
    activeTab = signal('branding', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    errorMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
    successMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "successMessage" }] : /* istanbul ignore next */ []));
    data = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "data" }] : /* istanbul ignore next */ []));
    previewReloading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "previewReloading" }] : /* istanbul ignore next */ []));
    previewVersion = signal(Date.now(), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "previewVersion" }] : /* istanbul ignore next */ []));
    selectedFooterColumn = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedFooterColumn" }] : /* istanbul ignore next */ []));
    selectedThemeKey = signal('default', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedThemeKey" }] : /* istanbul ignore next */ []));
    selectedNotificationKey = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedNotificationKey" }] : /* istanbul ignore next */ []));
    selectedNotificationMode = signal('default', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedNotificationMode" }] : /* istanbul ignore next */ []));
    whiteLabelUrl = computed(() => {
        const organizationId = this.organizationId();
        return `${appEnvironment.campaignSiteUrl}/campaign?organizationid=${organizationId}`;
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "whiteLabelUrl" }] : /* istanbul ignore next */ []));
    previewUrl = computed(() => `${this.whiteLabelUrl()}&timestamp=${this.previewVersion()}`, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "previewUrl" }] : /* istanbul ignore next */ []));
    activeTabLabel = computed(() => this.tabs.find((tab) => tab.id === this.activeTab())?.label ?? 'Personalization', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTabLabel" }] : /* istanbul ignore next */ []));
    heroTitle = computed(() => {
        const label = this.activeTabLabel();
        if (this.activeTab() === 'branding') {
            return { strong: 'Personalization', light: '' };
        }
        const parts = label.split(' ');
        return { strong: parts[0] ?? label, light: parts.slice(1).join(' ') };
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "heroTitle" }] : /* istanbul ignore next */ []));
    themeTreeFields = computed(() => ({
        dataSource: this.themeTree(),
        value: 'id',
        text: 'name',
        child: 'nodeChild',
    }), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "themeTreeFields" }] : /* istanbul ignore next */ []));
    notificationTreeFields = computed(() => ({
        dataSource: this.notificationTree(),
        value: 'id',
        text: 'name',
        child: 'nodeChild',
    }), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "notificationTreeFields" }] : /* istanbul ignore next */ []));
    pageStyleOptions = computed(() => this.options(this.data().layouts?.page, 'Default'), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pageStyleOptions" }] : /* istanbul ignore next */ []));
    footerStyleOptions = computed(() => this.options(this.data().layouts?.footer, 'Default'), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "footerStyleOptions" }] : /* istanbul ignore next */ []));
    contentStyleOptions = computed(() => this.options(this.data().layouts?.content, 'Default'), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "contentStyleOptions" }] : /* istanbul ignore next */ []));
    contactStyleOptions = computed(() => this.options(this.data().layouts?.contact, 'Default'), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "contactStyleOptions" }] : /* istanbul ignore next */ []));
    themeTree = computed(() => {
        const brandThemes = this.data().brand_themes ?? {};
        const customThemes = this.settings().custom_brand_themes ?? {};
        return [
            {
                id: 'platform',
                name: 'Default',
                nodeChild: Object.entries(brandThemes).map(([id, theme]) => ({
                    id,
                    name: theme.name || id,
                    data: theme,
                })),
            },
            {
                id: 'custom',
                name: 'Customized',
                nodeChild: Object.entries(customThemes)
                    .filter(([id]) => !brandThemes[id])
                    .map(([id, theme]) => ({ id, name: theme.name || id, data: theme })),
            },
        ];
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "themeTree" }] : /* istanbul ignore next */ []));
    notificationTree = computed(() => [
        {
            id: 'default',
            name: 'Default',
            nodeChild: Object.entries(this.data().notification_emails ?? {}).map(([id, email]) => ({
                id: `p_${id}`,
                name: email.name || id,
                data: email,
            })),
        },
        {
            id: 'custom',
            name: 'Customized',
            nodeChild: Object.entries(this.settings().custom_notification_emails ?? {}).map(([id, email]) => ({ id: `c_${id}`, name: email.name || id, data: email })),
        },
    ], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "notificationTree" }] : /* istanbul ignore next */ []));
    brandingForm = this.fb.group({
        themeName: ['', Validators.required],
        selectedTheme: [['default'], Validators.required],
        headerBackground: ['#663399'],
        headerText: ['#FFFFFF'],
        ribbonBackground: ['#0DB95D'],
        ribbonText: ['#FFFFFF'],
        accentBackground: ['#FAFAFA'],
        activeButtonBackground: ['#502488'],
        inactiveButtonBackground: ['#502488'],
        activeButtonText: ['#FFFFFF'],
        socialButtonBackground: ['#663399'],
        footerBackground: ['#663399'],
        footerText: ['#FFFFFF'],
    });
    pageLayoutForm = this.fb.group({
        pageLayoutStyle: ['Default', Validators.required],
        footerLayoutStyle: ['Default'],
        columns: this.fb.array([]),
    });
    contentBlockForm = this.fb.group({
        channelStyle: ['Default', Validators.required],
        contactStyle: ['Default', Validators.required],
    });
    notificationForm = this.fb.group({
        notificationName: ['', Validators.required],
        selectedNotification: [[], Validators.required],
        subject: [''],
        content: [''],
    });
    ngOnInit() {
        this.load();
    }
    get footerColumnForms() {
        return this.pageLayoutForm.get('columns');
    }
    footerLinkForms(index) {
        return this.footerColumnForms.at(index).get('links');
    }
    selectTab(tab) {
        this.activeTab.set(tab);
    }
    onThemeSelect(event) {
        const id = this.eventId(event);
        if (!id || id === 'platform' || id === 'custom') {
            return;
        }
        this.applyTheme(id, this.findTheme(id));
    }
    onNotificationSelect(event) {
        const id = this.eventId(event);
        if (!id || id === 'default' || id === 'custom') {
            return;
        }
        this.applyNotification(id);
    }
    onFooterStyleChange(event) {
        const value = this.eventValue(event) || 'Default';
        this.buildFooterColumns(this.footerColumnCount(value), {});
    }
    addFooterLink(columnIndex) {
        const links = this.footerLinkForms(columnIndex);
        if (links.length < 3) {
            links.push(this.createFooterLink(columnIndex, links.length));
        }
    }
    removeFooterLink(columnIndex, linkIndex) {
        const links = this.footerLinkForms(columnIndex);
        if (links.length > 1) {
            links.removeAt(linkIndex);
        }
    }
    saveBranding() {
        if (this.brandingForm.invalid) {
            this.brandingForm.markAllAsTouched();
            return;
        }
        const form = this.brandingForm.getRawValue();
        const theme = {
            name: form.themeName ?? '',
            header_background_color: form.headerBackground ?? '#663399',
            header_text_color: form.headerText ?? '#FFFFFF',
            ribbon_background_color: form.ribbonBackground ?? '#0DB95D',
            ribbon_text_color: form.ribbonText ?? '#FFFFFF',
            accent_background_color: form.accentBackground ?? '#FAFAFA',
            active_button_background_color: form.activeButtonBackground ?? '#502488',
            inactive_button_text_color: form.inactiveButtonBackground ?? '#502488',
            active_button_text_color: form.activeButtonText ?? '#FFFFFF',
            social_media_button_background_color: form.socialButtonBackground ?? '#663399',
            footer_background_color: form.footerBackground ?? '#663399',
            footer_text_color: form.footerText ?? '#FFFFFF',
            type: this.themeWasModified() ? 'custom' : this.findTheme(this.selectedThemeKey())?.type,
        };
        const customThemes = { ...(this.settings().custom_brand_themes ?? {}) };
        if (this.themeWasModified()) {
            customThemes[theme.name || this.selectedThemeKey()] = theme;
        }
        this.update({
            selected_theme: theme,
            custom_brand_themes: customThemes,
        }, 'Update personalization successfully');
    }
    resetBranding() {
        const theme = this.data().brand_themes?.['default'];
        if (!theme) {
            return;
        }
        this.applyTheme('default', theme);
        this.update({ selected_theme: theme }, 'Brand theme reset to default successfully!');
    }
    savePageLayout() {
        if (this.pageLayoutForm.invalid) {
            this.pageLayoutForm.markAllAsTouched();
            this.errorMessage.set('Please fill in all footer column headers and link details.');
            return;
        }
        const form = this.pageLayoutForm.getRawValue();
        this.update({
            selected_page_layout: form.pageLayoutStyle || 'Default',
            selected_footer_layout: form.footerLayoutStyle || 'Default',
            footer_columns: this.footerColumnsPayload(),
        }, 'Page layout saved successfully');
    }
    resetPageLayout() {
        this.pageLayoutForm.patchValue({ pageLayoutStyle: 'Default', footerLayoutStyle: 'Default' });
        this.buildFooterColumns(0, {});
        this.update({ selected_page_layout: 'Default', selected_footer_layout: 'Default', footer_columns: {} }, 'Page Layout reset to default successfully!');
    }
    saveContentBlock() {
        if (this.contentBlockForm.invalid) {
            this.contentBlockForm.markAllAsTouched();
            return;
        }
        const form = this.contentBlockForm.getRawValue();
        this.update({
            selected_content_layout: form.channelStyle || 'Default',
            selected_contactt_layout: form.contactStyle || 'Default',
        }, 'Content block style updated successfully');
    }
    resetContentBlock() {
        const channelStyle = this.contentStyleOptions()[0]?.value ?? 'Default';
        const contactStyle = this.contactStyleOptions()[0]?.value ?? 'Default';
        this.contentBlockForm.patchValue({ channelStyle, contactStyle });
        this.update({ selected_content_layout: channelStyle, selected_contactt_layout: contactStyle }, 'Content block style reset to default successfully!');
    }
    saveNotification() {
        if (this.notificationForm.invalid) {
            this.notificationForm.markAllAsTouched();
            return;
        }
        const form = this.notificationForm.getRawValue();
        const key = this.selectedNotificationKey();
        const customEmails = { ...(this.settings().custom_notification_emails ?? {}) };
        customEmails[key] = {
            name: form.notificationName || key,
            subject: form.subject || '',
            email_content: form.content || '',
            customize: true,
        };
        this.update({ custom_notification_emails: customEmails }, 'Notification customized successfully', () => this.applyNotification(`c_${key}`));
    }
    resetNotification() {
        const key = this.selectedNotificationKey();
        const customEmails = { ...(this.settings().custom_notification_emails ?? {}) };
        delete customEmails[key];
        this.update({ custom_notification_emails: customEmails }, 'Notification reset to default successfully!', () => this.applyNotification(`p_${key}`));
    }
    load() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.errorMessage.set('Organization session is not available.');
            return;
        }
        this.loading.set(true);
        this.personalization
            .getPersonalizationData(organizationId)
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe({
            next: (response) => {
                this.data.set(response.organization_personalization ?? {});
                this.hydrateForms();
            },
            error: () => this.errorMessage.set('Unable to load personalization settings.'),
        });
    }
    hydrateForms() {
        const settings = this.settings();
        const selectedTheme = this.resolveSelectedTheme(settings.selected_theme);
        this.applyTheme(selectedTheme.key, selectedTheme.theme);
        this.pageLayoutForm.patchValue({
            pageLayoutStyle: settings.selected_page_layout || 'Default',
            footerLayoutStyle: settings.selected_footer_layout || 'Default',
        });
        this.buildFooterColumns(this.footerColumnCount(settings.selected_footer_layout || 'Default'), settings.footer_columns ?? {});
        this.contentBlockForm.patchValue({
            channelStyle: settings.selected_content_layout || this.contentStyleOptions()[0]?.value || 'Default',
            contactStyle: settings.selected_contactt_layout || this.contactStyleOptions()[0]?.value || 'Default',
        });
        const firstNotification = Object.keys(this.data().notification_emails ?? {})[0];
        if (firstNotification) {
            this.applyNotification(`p_${firstNotification}`);
        }
    }
    update(settingsPatch, success, afterSave) {
        this.errorMessage.set('');
        this.successMessage.set('');
        const nextData = {
            ...this.data(),
            personalization_settings: {
                ...this.settings(),
                ...settingsPatch,
            },
        };
        this.loading.set(true);
        this.personalization
            .updatePersonalization(this.organizationId(), nextData)
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe({
            next: () => {
                this.data.set(nextData);
                this.successMessage.set(success);
                this.previewVersion.set(Date.now());
                this.previewReloading.set(true);
                afterSave?.();
            },
            error: () => this.errorMessage.set('Unable to save personalization settings.'),
        });
    }
    settings() {
        return this.data().personalization_settings ?? {};
    }
    organizationId() {
        const current = this.session.session();
        return organizationIdFor(current);
    }
    applyTheme(key, theme) {
        if (!theme) {
            return;
        }
        this.selectedThemeKey.set(key);
        this.brandingForm.patchValue({
            themeName: theme.name || key,
            selectedTheme: [key],
            headerBackground: this.color(theme.header_background_color, '#663399'),
            headerText: this.color(theme.header_text_color, '#FFFFFF'),
            ribbonBackground: this.color(theme.ribbon_background_color, '#0DB95D'),
            ribbonText: this.color(theme.ribbon_text_color, '#FFFFFF'),
            accentBackground: this.color(theme.accent_background_color, '#FAFAFA'),
            activeButtonBackground: this.color(theme.active_button_background_color, '#502488'),
            inactiveButtonBackground: this.color(theme.inactive_button_text_color, '#502488'),
            activeButtonText: this.color(theme.active_button_text_color, '#FFFFFF'),
            socialButtonBackground: this.color(theme.social_media_button_background_color, '#663399'),
            footerBackground: this.color(theme.footer_background_color, '#663399'),
            footerText: this.color(theme.footer_text_color, '#FFFFFF'),
        });
    }
    resolveSelectedTheme(selectedTheme) {
        const themes = {
            ...(this.data().brand_themes ?? {}),
            ...(this.settings().custom_brand_themes ?? {}),
        };
        if (typeof selectedTheme === 'string' && themes[selectedTheme]) {
            return { key: selectedTheme, theme: themes[selectedTheme] };
        }
        const selectedName = typeof selectedTheme === 'object' ? selectedTheme.name : undefined;
        const key = Object.keys(themes).find((themeKey) => themes[themeKey].name?.toLowerCase() === selectedName?.toLowerCase()) || 'default';
        return { key, theme: typeof selectedTheme === 'object' ? selectedTheme : themes[key] };
    }
    findTheme(key) {
        return this.data().brand_themes?.[key] ?? this.settings().custom_brand_themes?.[key];
    }
    themeWasModified() {
        const original = this.findTheme(this.selectedThemeKey());
        if (!original) {
            return true;
        }
        const form = this.brandingForm.getRawValue();
        return ((form.themeName || '').trim() !== (original.name || this.selectedThemeKey()).trim() ||
            this.color(original.header_background_color, '') !== form.headerBackground ||
            this.color(original.header_text_color, '') !== form.headerText ||
            this.color(original.ribbon_background_color, '') !== form.ribbonBackground ||
            this.color(original.ribbon_text_color, '') !== form.ribbonText ||
            this.color(original.accent_background_color, '') !== form.accentBackground ||
            this.color(original.active_button_background_color, '') !== form.activeButtonBackground ||
            this.color(original.inactive_button_text_color, '') !== form.inactiveButtonBackground ||
            this.color(original.active_button_text_color, '') !== form.activeButtonText ||
            this.color(original.social_media_button_background_color, '') !==
                form.socialButtonBackground ||
            this.color(original.footer_background_color, '') !== form.footerBackground ||
            this.color(original.footer_text_color, '') !== form.footerText);
    }
    applyNotification(treeId) {
        const isCustom = treeId.startsWith('c_');
        const key = treeId.substring(2);
        const email = isCustom
            ? this.settings().custom_notification_emails?.[key]
            : this.data().notification_emails?.[key];
        if (!email) {
            return;
        }
        this.selectedNotificationKey.set(key);
        this.selectedNotificationMode.set(isCustom ? 'custom' : 'default');
        this.notificationForm.patchValue({
            selectedNotification: [treeId],
            notificationName: email.name || key,
            subject: email.subject || '',
            content: email.email_content || '',
        });
    }
    buildFooterColumns(count, existing) {
        this.footerColumnForms.clear();
        for (let i = 0; i < count; i += 1) {
            const data = existing[String(i + 1)] ?? {};
            const links = this.fb.array((data.items?.length ? data.items : [{}]).map((item, index) => this.createFooterLink(i, index, item)));
            this.footerColumnForms.push(this.fb.group({
                columnTitle: [data.header || '', Validators.required],
                links,
            }));
        }
        this.selectedFooterColumn.set(0);
    }
    createFooterLink(columnIndex, rowIndex, item = {}) {
        return this.fb.group({
            label: [item.label || '', Validators.required],
            link: [item.link || ''],
            column: [columnIndex + 1],
            row: [rowIndex + 1],
        });
    }
    footerColumnsPayload() {
        const payload = {};
        this.footerColumnForms.controls.forEach((column, index) => {
            const value = column.getRawValue();
            payload[String(index + 1)] = {
                header: value.columnTitle,
                items: (value.links ?? []).map((link, rowIndex) => ({
                    label: link.label || '',
                    link: link.link || '',
                    column: index + 1,
                    row: rowIndex + 1,
                })),
            };
        });
        return payload;
    }
    footerColumnCount(style) {
        if (style === 'Mega') {
            return 3;
        }
        if (style === 'Hybrid') {
            return 2;
        }
        if (style === 'Call To Action') {
            return 1;
        }
        return 0;
    }
    options(values, fallback) {
        const next = values?.length ? values : [fallback];
        return next.map((value) => ({ text: value, value }));
    }
    color(value, fallback) {
        return value?.trim() || fallback;
    }
    eventId(event) {
        const record = event;
        return String(record.itemData?.['id'] ?? record.itemData?.['value'] ?? '');
    }
    eventValue(event) {
        const record = event;
        return String(record.value ?? record.itemData?.['value'] ?? '');
    }
    static ɵfac = function PersonalizationPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || PersonalizationPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: PersonalizationPage, selectors: [["app-personalization"]], decls: 46, vars: 15, consts: [["previewPanel", ""], [1, "inside-body-content", "campaign-admin", "personalization-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "Breadcrumb", 2, "--bs-breadcrumb-divider", "'>'"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/management-console/painting.webp", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "personalization-guide-image"], [1, "guide-me-label", "platform-guide-trigger"], ["aria-hidden", "true", 1, "web-guide-camera"], [1, "terms-sections-list", "accounts-tabs", "personalization-workspace"], [1, "container-new", "w-100"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/dashboard", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3"], ["ejs-button", "", "target", "_blank", "rel", "noopener", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3", 3, "href"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100"], ["aria-label", "Personalization sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "personalization-sidebar"], [4, "ngFor", "ngForOf"], [1, "tab-content", "flex-auto", "w-100", "profileSetting-list-Content", "personalization-content"], [3, "title"], ["class", "alert alert-danger", 4, "ngIf"], ["class", "alert alert-success", 4, "ngIf"], ["class", "profile-settings", 4, "ngIf"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "class", "web-campaign-menu-item", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "click", "ngClass"], ["alt", "", "aria-hidden", "true", 3, "src"], [1, "alert", "alert-danger"], [1, "alert", "alert-success"], [1, "profile-settings"], [1, "personalization-grid", 3, "formGroup"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid", "personalization-form-panel"], [1, "form-group", "mb-2"], [1, "form-lable-update"], ["formControlName", "themeName", "placeholder", "Enter Theme Name", "cssClass", "custom-form-control"], ["formControlName", "selectedTheme", "placeholder", "Select Theme", "cssClass", "selector-custom-class custom-form-control", 3, "select", "fields", "showClearButton"], [1, "personalization-section-title"], ["class", "form-group mb-2 personalization-color-row", 4, "ngFor", "ngForOf"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4"], ["ejs-button", "", "type", "button", "cssClass", "btn custom-btn greenBtn p-2 me-lg-3 me-md-0 me-sm-0 me-0 mb-3", 3, "click", "disabled"], ["ejs-button", "", "type", "button", "cssClass", "btn custom-btn pinkBtn p-2 mb-3", 3, "click", "disabled"], [4, "ngTemplateOutlet"], [1, "form-group", "mb-2", "personalization-color-row"], [1, "home-config-color-field", "personalization-color-field"], ["ejs-colorpicker", "", "type", "color", "mode", "Palette", 3, "formControlName", "enableOpacity"], [1, "home-config-color-value"], [1, "noteAdditional"], [1, "form-group", "mb-3"], ["formControlName", "pageLayoutStyle", "placeholder", "Select header style", "cssClass", "custom-form-control", 3, "dataSource", "fields"], ["formControlName", "footerLayoutStyle", "placeholder", "Select footer style", "cssClass", "custom-form-control", 3, "change", "dataSource", "fields"], ["formArrayName", "columns", "class", "personalization-column-editor", 4, "ngIf"], ["class", "personalization-default-note", 4, "ngIf"], ["formArrayName", "columns", 1, "personalization-column-editor"], [1, "tab-btns-tracks", "mb-3"], [1, "allTabs_actions"], ["role", "tablist", 1, "nav", "nav-tabs"], ["class", "numbers-addon", 4, "ngFor", "ngForOf"], [3, "formGroupName", "hidden", 4, "ngFor", "ngForOf"], [1, "numbers-addon"], ["ejs-button", "", "type", "button", 1, "nav-link", 3, "click", "ngClass"], [3, "formGroupName", "hidden"], ["formControlName", "columnTitle", "placeholder", "e.g., Quick Links", "cssClass", "custom-form-control"], ["formArrayName", "links"], ["class", "personalization-link-row", 3, "formGroupName", 4, "ngFor", "ngForOf"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mt-2", 3, "click", "disabled"], [1, "personalization-link-row", 3, "formGroupName"], [1, "form-group"], ["formControlName", "label", "placeholder", "Enter Display Text", "cssClass", "custom-form-control"], ["formControlName", "link", "placeholder", "Enter URL", "cssClass", "custom-form-control"], ["ejs-button", "", "type", "button", "title", "Remove item", "aria-label", "Remove item", 1, "web-icon-action", "delete", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], [1, "personalization-default-note"], ["formControlName", "channelStyle", "placeholder", "Select Channel Style", "cssClass", "custom-form-control", 3, "dataSource", "fields"], ["formControlName", "contactStyle", "placeholder", "Select Contact Style", "cssClass", "custom-form-control", 3, "dataSource", "fields"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid", "personalization-download-panel"], [1, "home-download-card"], [1, "home-download-hero"], ["src", "/assets/home-page-configuration/download-qr-code.png", "alt", ""], ["src", "/assets/giveanywhere-logo.png", "alt", "GiveAnywhere", 1, "home-download-logo"], [1, "home-download-body"], ["target", "_blank", "rel", "noopener", 1, "home-download-link", 3, "href"], ["formControlName", "notificationName", "placeholder", "Enter Notification Name", "cssClass", "custom-form-control"], ["formControlName", "selectedNotification", "placeholder", "Select Notification", "cssClass", "selector-custom-class custom-form-control", 3, "select", "fields", "showClearButton"], ["formControlName", "subject", "cssClass", "custom-form-control"], ["formControlName", "content", "cssClass", "custom-form-control personalization-email-content", "multiline", "true"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid", "personalization-notification-preview"], [1, "personalization-subtle"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid", "personalization-preview-panel"], [1, "iframe-view-of-page", "bg-dark", "position-relative"], ["class", "preview-reloading-overlay", 4, "ngIf"], ["title", "White label preview", 3, "load", "src"], [1, "preview-reloading-overlay"], ["role", "status", 1, "spinner-border", "text-light"]], template: function PersonalizationPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 1)(2, "section", 2)(3, "article", 3)(4, "div", 4)(5, "div", 5)(6, "div", 6)(7, "h1", 7);
            i0.ɵɵtext(8);
            i0.ɵɵelementStart(9, "span", 8);
            i0.ɵɵtext(10);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 9)(12, "ol", 10)(13, "li", 11)(14, "a", 12);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 13);
            i0.ɵɵtext(17);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(18, "div", 5)(19, "div", 14)(20, "div", 15);
            i0.ɵɵelement(21, "img", 16);
            i0.ɵɵelementStart(22, "span", 17);
            i0.ɵɵelement(23, "span", 18);
            i0.ɵɵtext(24, " Guide Me");
            i0.ɵɵelementEnd()()()()()()();
            i0.ɵɵelementStart(25, "section", 19)(26, "article", 20)(27, "div", 21)(28, "a", 22);
            i0.ɵɵtext(29, "Go Back");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "a", 23);
            i0.ɵɵtext(31, "Go To Home Page");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(32, "div", 24)(33, "aside", 25);
            i0.ɵɵtemplate(34, PersonalizationPage_ng_container_34_Template, 4, 2, "ng-container", 26);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(35, "section", 27);
            i0.ɵɵelement(36, "app-tab-section-heading", 28);
            i0.ɵɵtemplate(37, PersonalizationPage_div_37_Template, 2, 1, "div", 29)(38, PersonalizationPage_div_38_Template, 2, 1, "div", 30)(39, PersonalizationPage_div_39_Template, 20, 7, "div", 31)(40, PersonalizationPage_div_40_Template, 23, 10, "div", 31)(41, PersonalizationPage_div_41_Template, 17, 8, "div", 31)(42, PersonalizationPage_div_42_Template, 16, 1, "div", 31)(43, PersonalizationPage_div_43_Template, 31, 7, "div", 31);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵtemplate(44, PersonalizationPage_ng_template_44_Template, 5, 4, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
        } if (rf & 2) {
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.heroTitle().strong, " ");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.heroTitle().light);
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate(ctx.activeTabLabel());
            i0.ɵɵadvance(13);
            i0.ɵɵproperty("href", ctx.whiteLabelUrl(), i0.ɵɵsanitizeUrl);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("ngForOf", ctx.tabSections);
            i0.ɵɵadvance();
            i0.ɵɵclassProp("is-loading", ctx.loading());
            i0.ɵɵadvance();
            i0.ɵɵproperty("title", ctx.activeTabLabel());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.errorMessage());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.successMessage());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "branding");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "pageFooter");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "contentBlock");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "downloads");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "notification");
        } }, dependencies: [AccountWorkspaceHeaderComponent,
            ButtonModule, i1.ButtonComponent, ColorPickerModule, i2.ColorPickerComponent, DropDownListModule, i3.DropDownListComponent, DropDownTreeModule, i3.DropDownTreeComponent, NgClass,
            NgFor,
            NgIf,
            NgTemplateOutlet,
            ReactiveFormsModule, i4.ɵNgNoValidate, i4.DefaultValueAccessor, i4.NgControlStatus, i4.NgControlStatusGroup, i4.FormGroupDirective, i4.FormControlName, i4.FormGroupName, i4.FormArrayName, RouterLink,
            SwitchModule,
            TabSectionHeadingComponent,
            TextBoxModule, i2.TextBoxComponent, SafeResourceUrlPipe,
            UpperCasePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PersonalizationPage, [{
        type: Component,
        args: [{ selector: 'app-personalization', imports: [
                    AccountWorkspaceHeaderComponent,
                    ButtonModule,
                    ColorPickerModule,
                    DropDownListModule,
                    DropDownTreeModule,
                    NgClass,
                    NgFor,
                    NgIf,
                    NgTemplateOutlet,
                    ReactiveFormsModule,
                    RouterLink,
                    SafeResourceUrlPipe,
                    SwitchModule,
                    TabSectionHeadingComponent,
                    TextBoxModule,
                    UpperCasePipe,
                ], template: "<app-account-workspace-header />\n\n<main class=\"inside-body-content campaign-admin personalization-admin-page\">\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              {{ heroTitle().strong }} <span class=\"light-text\">{{ heroTitle().light }}</span>\n            </h1>\n            <nav aria-label=\"Breadcrumb\" style=\"--bs-breadcrumb-divider: '>'\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">{{ activeTabLabel() }}</li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/management-console/painting.webp\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 personalization-guide-image\"\n              />\n              <span class=\"guide-me-label platform-guide-trigger\"><span class=\"web-guide-camera\" aria-hidden=\"true\"></span> Guide Me</span>\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list accounts-tabs personalization-workspace\">\n    <article class=\"container-new w-100\">\n      <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n        <a\n          ejs-button\n          routerLink=\"/dashboard\"\n          class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3\"\n          >Go Back</a\n        >\n        <a\n          ejs-button\n          class=\"btn custom-btn addstoreBtn py-2 mb-3\"\n          [href]=\"whiteLabelUrl()\"\n          target=\"_blank\"\n          rel=\"noopener\"\n          >Go To Home Page</a\n        >\n      </div>\n\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu personalization-sidebar\"\n          aria-label=\"Personalization sections\"\n        >\n          <ng-container *ngFor=\"let section of tabSections\">\n            <div class=\"web-menu-section-heading\">{{ section.label }}</div>\n            <button\n              *ngFor=\"let tab of tabsForSection(section.id)\"\n              ejs-button\n              type=\"button\"\n              class=\"web-campaign-menu-item\"\n              [ngClass]=\"{ active: activeTab() === tab.id }\"\n              (click)=\"selectTab(tab.id)\"\n            >\n              <img [src]=\"tab.icon\" alt=\"\" aria-hidden=\"true\" />\n              <span>{{ tab.label }}</span>\n            </button>\n          </ng-container>\n        </aside>\n\n        <section\n          class=\"tab-content flex-auto w-100 profileSetting-list-Content personalization-content\"\n          [class.is-loading]=\"loading()\"\n        >\n          <app-tab-section-heading [title]=\"activeTabLabel()\" />\n          <div *ngIf=\"errorMessage()\" class=\"alert alert-danger\">{{ errorMessage() }}</div>\n          <div *ngIf=\"successMessage()\" class=\"alert alert-success\">{{ successMessage() }}</div>\n\n          <div *ngIf=\"activeTab() === 'branding'\" class=\"profile-settings\">\n            <form [formGroup]=\"brandingForm\" class=\"personalization-grid\">\n              <div class=\"crm-data-imp-box bg-light p-3 border-solid personalization-form-panel\">\n                <div class=\"form-group mb-2\">\n                  <label class=\"form-lable-update\">Theme Name</label>\n                  <ejs-textbox\n                    formControlName=\"themeName\"\n                    placeholder=\"Enter Theme Name\"\n                    cssClass=\"custom-form-control\"\n                  ></ejs-textbox>\n                </div>\n                <div class=\"form-group mb-2\">\n                  <label class=\"form-lable-update\">Select Available Themes</label>\n                  <ejs-dropdowntree\n                    [fields]=\"themeTreeFields()\"\n                    formControlName=\"selectedTheme\"\n                    placeholder=\"Select Theme\"\n                    cssClass=\"selector-custom-class custom-form-control\"\n                    [showClearButton]=\"false\"\n                    (select)=\"onThemeSelect($event)\"\n                  ></ejs-dropdowntree>\n                </div>\n                <h3 class=\"personalization-section-title\">Select Color</h3>\n                <div\n                  *ngFor=\"let color of colorControls\"\n                  class=\"form-group mb-2 personalization-color-row\"\n                >\n                  <label class=\"form-lable-update\">{{ color.label }}</label>\n                  <div class=\"home-config-color-field personalization-color-field\">\n                    <input\n                      ejs-colorpicker\n                      type=\"color\"\n                      [formControlName]=\"color.control\"\n                      mode=\"Palette\"\n                      [enableOpacity]=\"false\"\n                    />\n                    <span class=\"home-config-color-value\">{{\n                      brandingForm.get(color.control)?.value | uppercase\n                    }}</span>\n                  </div>\n                  <p class=\"noteAdditional\">{{ color.note }}</p>\n                </div>\n                <div\n                  class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4\"\n                >\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    cssClass=\"btn custom-btn greenBtn p-2 me-lg-3 me-md-0 me-sm-0 me-0 mb-3\"\n                    [disabled]=\"loading()\"\n                    (click)=\"saveBranding()\"\n                  >\n                    Save And Preview\n                  </button>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    cssClass=\"btn custom-btn pinkBtn p-2 mb-3\"\n                    [disabled]=\"loading()\"\n                    (click)=\"resetBranding()\"\n                  >\n                    Reset To Default\n                  </button>\n                </div>\n              </div>\n              <ng-container *ngTemplateOutlet=\"previewPanel\"></ng-container>\n            </form>\n          </div>\n\n          <div *ngIf=\"activeTab() === 'pageFooter'\" class=\"profile-settings\">\n            <form [formGroup]=\"pageLayoutForm\" class=\"personalization-grid\">\n              <div class=\"crm-data-imp-box bg-light p-3 border-solid personalization-form-panel\">\n                <h3 class=\"personalization-section-title\">Header</h3>\n                <div class=\"form-group mb-3\">\n                  <label class=\"form-lable-update\">Select Header Style</label>\n                  <ejs-dropdownlist\n                    [dataSource]=\"pageStyleOptions()\"\n                    [fields]=\"optionFields\"\n                    formControlName=\"pageLayoutStyle\"\n                    placeholder=\"Select header style\"\n                    cssClass=\"custom-form-control\"\n                  ></ejs-dropdownlist>\n                </div>\n                <h3 class=\"personalization-section-title\">Footer</h3>\n                <div class=\"form-group mb-3\">\n                  <label class=\"form-lable-update\">Select Footer Style</label>\n                  <ejs-dropdownlist\n                    [dataSource]=\"footerStyleOptions()\"\n                    [fields]=\"optionFields\"\n                    formControlName=\"footerLayoutStyle\"\n                    placeholder=\"Select footer style\"\n                    cssClass=\"custom-form-control\"\n                    (change)=\"onFooterStyleChange($event)\"\n                  ></ejs-dropdownlist>\n                </div>\n                <div\n                  formArrayName=\"columns\"\n                  *ngIf=\"footerColumnForms.length\"\n                  class=\"personalization-column-editor\"\n                >\n                  <div class=\"tab-btns-tracks mb-3\">\n                    <div class=\"allTabs_actions\">\n                      <ul class=\"nav nav-tabs\" role=\"tablist\">\n                        <li\n                          class=\"numbers-addon\"\n                          *ngFor=\"let column of footerColumnForms.controls; let i = index\"\n                        >\n                          <button\n                            ejs-button\n                            type=\"button\"\n                            class=\"nav-link\"\n                            [ngClass]=\"{ active: selectedFooterColumn() === i }\"\n                            (click)=\"selectedFooterColumn.set(i)\"\n                          >\n                            Column {{ i + 1 }}\n                          </button>\n                        </li>\n                      </ul>\n                    </div>\n                  </div>\n                  <div\n                    *ngFor=\"let column of footerColumnForms.controls; let i = index\"\n                    [formGroupName]=\"i\"\n                    [hidden]=\"selectedFooterColumn() !== i\"\n                  >\n                    <div class=\"form-group mb-3\">\n                      <label class=\"form-lable-update\">Column Header Text</label>\n                      <ejs-textbox\n                        formControlName=\"columnTitle\"\n                        placeholder=\"e.g., Quick Links\"\n                        cssClass=\"custom-form-control\"\n                      ></ejs-textbox>\n                    </div>\n                    <div formArrayName=\"links\">\n                      <div\n                        *ngFor=\"let link of footerLinkForms(i).controls; let j = index\"\n                        [formGroupName]=\"j\"\n                        class=\"personalization-link-row\"\n                      >\n                        <div class=\"form-group\">\n                          <label class=\"form-lable-update\">Display Text</label>\n                          <ejs-textbox\n                            formControlName=\"label\"\n                            placeholder=\"Enter Display Text\"\n                            cssClass=\"custom-form-control\"\n                          ></ejs-textbox>\n                        </div>\n                        <div class=\"form-group\">\n                          <label class=\"form-lable-update\">URL</label>\n                          <ejs-textbox\n                            formControlName=\"link\"\n                            placeholder=\"Enter URL\"\n                            cssClass=\"custom-form-control\"\n                          ></ejs-textbox>\n                        </div>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"web-icon-action delete\"\n                          title=\"Remove item\"\n                          aria-label=\"Remove item\"\n                          (click)=\"removeFooterLink(i, j)\"\n                        >\n                          <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                        </button>\n                      </div>\n                    </div>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn addstoreBtn py-2 mt-2\"\n                      [disabled]=\"footerLinkForms(i).length >= 3\"\n                      (click)=\"addFooterLink(i)\"\n                    >\n                      Add Column Item\n                    </button>\n                  </div>\n                </div>\n                <div *ngIf=\"!footerColumnForms.length\" class=\"personalization-default-note\">\n                  Default footer layout will be used. No custom columns are configured.\n                </div>\n                <div\n                  class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4\"\n                >\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    cssClass=\"btn custom-btn greenBtn p-2 me-lg-3 me-md-0 me-sm-0 me-0 mb-3\"\n                    [disabled]=\"loading()\"\n                    (click)=\"savePageLayout()\"\n                  >\n                    Save And Preview\n                  </button>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    cssClass=\"btn custom-btn pinkBtn p-2 mb-3\"\n                    [disabled]=\"loading()\"\n                    (click)=\"resetPageLayout()\"\n                  >\n                    Reset To Default\n                  </button>\n                </div>\n              </div>\n              <ng-container *ngTemplateOutlet=\"previewPanel\"></ng-container>\n            </form>\n          </div>\n\n          <div *ngIf=\"activeTab() === 'contentBlock'\" class=\"profile-settings\">\n            <form [formGroup]=\"contentBlockForm\" class=\"personalization-grid\">\n              <div class=\"crm-data-imp-box bg-light p-3 border-solid personalization-form-panel\">\n                <div class=\"form-group mb-3\">\n                  <label class=\"form-lable-update\">Select Channel Style</label>\n                  <ejs-dropdownlist\n                    formControlName=\"channelStyle\"\n                    [dataSource]=\"contentStyleOptions()\"\n                    [fields]=\"optionFields\"\n                    placeholder=\"Select Channel Style\"\n                    cssClass=\"custom-form-control\"\n                  ></ejs-dropdownlist>\n                </div>\n                <div class=\"form-group mb-3\">\n                  <label class=\"form-lable-update\">Select Contact Style</label>\n                  <ejs-dropdownlist\n                    formControlName=\"contactStyle\"\n                    [dataSource]=\"contactStyleOptions()\"\n                    [fields]=\"optionFields\"\n                    placeholder=\"Select Contact Style\"\n                    cssClass=\"custom-form-control\"\n                  ></ejs-dropdownlist>\n                </div>\n                <div\n                  class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4\"\n                >\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    cssClass=\"btn custom-btn greenBtn p-2 me-lg-3 me-md-0 me-sm-0 me-0 mb-3\"\n                    [disabled]=\"loading()\"\n                    (click)=\"saveContentBlock()\"\n                  >\n                    Save And Preview\n                  </button>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    cssClass=\"btn custom-btn pinkBtn p-2 mb-3\"\n                    [disabled]=\"loading()\"\n                    (click)=\"resetContentBlock()\"\n                  >\n                    Reset To Default\n                  </button>\n                </div>\n              </div>\n              <ng-container *ngTemplateOutlet=\"previewPanel\"></ng-container>\n            </form>\n          </div>\n\n          <div *ngIf=\"activeTab() === 'downloads'\" class=\"profile-settings\">\n            <div class=\"crm-data-imp-box bg-light p-3 border-solid personalization-download-panel\">\n              <div class=\"home-download-card\">\n                <div class=\"home-download-hero\">\n                  <img src=\"/assets/home-page-configuration/download-qr-code.png\" alt=\"\" />\n                  <div>\n                    <img\n                      src=\"/assets/giveanywhere-logo.png\"\n                      alt=\"GiveAnywhere\"\n                      class=\"home-download-logo\"\n                    />\n                    <strong>Download QR Code</strong>\n                  </div>\n                </div>\n                <div class=\"home-download-body\">\n                  <h3>QR Code Download</h3>\n                  <p>It will enable you to create Scan To Donate experiences Anywhere!!!</p>\n                  <a\n                    [href]=\"whiteLabelUrl()\"\n                    target=\"_blank\"\n                    rel=\"noopener\"\n                    class=\"home-download-link\"\n                    >Download QR Code</a\n                  >\n                </div>\n              </div>\n            </div>\n          </div>\n\n          <div *ngIf=\"activeTab() === 'notification'\" class=\"profile-settings\">\n            <form [formGroup]=\"notificationForm\" class=\"personalization-grid\">\n              <div class=\"crm-data-imp-box bg-light p-3 border-solid personalization-form-panel\">\n                <div class=\"form-group mb-2\">\n                  <label class=\"form-lable-update\">Notification Name</label>\n                  <ejs-textbox\n                    formControlName=\"notificationName\"\n                    placeholder=\"Enter Notification Name\"\n                    cssClass=\"custom-form-control\"\n                  ></ejs-textbox>\n                </div>\n                <div class=\"form-group mb-2\">\n                  <label class=\"form-lable-update\">Select Available Notifications</label>\n                  <ejs-dropdowntree\n                    [fields]=\"notificationTreeFields()\"\n                    formControlName=\"selectedNotification\"\n                    placeholder=\"Select Notification\"\n                    cssClass=\"selector-custom-class custom-form-control\"\n                    [showClearButton]=\"false\"\n                    (select)=\"onNotificationSelect($event)\"\n                  ></ejs-dropdowntree>\n                </div>\n                <div class=\"form-group mb-2\">\n                  <label class=\"form-lable-update\">Subject</label>\n                  <ejs-textbox\n                    formControlName=\"subject\"\n                    cssClass=\"custom-form-control\"\n                  ></ejs-textbox>\n                </div>\n                <div class=\"form-group mb-2\">\n                  <label class=\"form-lable-update\">Content</label>\n                  <ejs-textbox\n                    formControlName=\"content\"\n                    cssClass=\"custom-form-control personalization-email-content\"\n                    multiline=\"true\"\n                  ></ejs-textbox>\n                </div>\n                <div\n                  class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4\"\n                >\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    cssClass=\"btn custom-btn greenBtn p-2 me-lg-3 me-md-0 me-sm-0 me-0 mb-3\"\n                    [disabled]=\"loading()\"\n                    (click)=\"saveNotification()\"\n                  >\n                    Save And Preview\n                  </button>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    cssClass=\"btn custom-btn pinkBtn p-2 mb-3\"\n                    [disabled]=\"loading() || selectedNotificationMode() === 'default'\"\n                    (click)=\"resetNotification()\"\n                  >\n                    Reset To Default\n                  </button>\n                </div>\n              </div>\n              <div\n                class=\"crm-data-imp-box bg-light p-3 border-solid personalization-notification-preview\"\n              >\n                <h3 class=\"personalization-section-title\">Notification Preview</h3>\n                <p class=\"personalization-subtle\">\n                  {{ notificationForm.get('subject')?.value || 'Subject' }}\n                </p>\n                <pre>{{\n                  notificationForm.get('content')?.value ||\n                    'Select a notification template to preview its content.'\n                }}</pre>\n              </div>\n            </form>\n          </div>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n\n<ng-template #previewPanel>\n  <div class=\"crm-data-imp-box bg-light p-3 border-solid personalization-preview-panel\">\n    <div class=\"iframe-view-of-page bg-dark position-relative\">\n      <div *ngIf=\"previewReloading()\" class=\"preview-reloading-overlay\">\n        <div class=\"spinner-border text-light\" role=\"status\"></div>\n        <span>Reloading preview...</span>\n      </div>\n      <iframe\n        [src]=\"previewUrl() | safeResourceUrl\"\n        title=\"White label preview\"\n        (load)=\"previewReloading.set(false)\"\n      ></iframe>\n    </div>\n  </div>\n</ng-template>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(PersonalizationPage, { className: "PersonalizationPage", filePath: "src/app/features/personalization/personalization.page.ts", lineNumber: 71 }); })();
