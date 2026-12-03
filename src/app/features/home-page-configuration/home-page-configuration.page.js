import { IntakeBankAccountComponent, } from '../../shared/ui/intake-bank-account.component';
import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { CodeSnippetDialogComponent, } from '../../shared/downloads/code-snippet-dialog.component';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { IndividualTeamCaptainComponent } from '../individual/individual-team-captain.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { confirmAction } from '../../shared/ui/confirm-action';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component, DestroyRef, computed, effect, inject, signal, untracked } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonModule, RadioButtonModule, SwitchModule, CheckBoxModule, } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule, MultiSelectAllModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { ColorPickerModule, NumericTextBoxModule, TextBoxModule, } from '@syncfusion/ej2-angular-inputs';
import { AccordionModule, TabModule } from '@syncfusion/ej2-angular-navigations';
import { EMPTY, Subject, catchError, finalize, switchMap, takeUntil } from 'rxjs';
import { appEnvironment } from '../../core/config/app-environment';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { SafeResourceUrlPipe } from '../../shared/pipes/safe-resource-url.pipe';
import { HomePageConfigurationService, } from './home-page-configuration.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-navigations";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-inputs";
import * as i4 from "@syncfusion/ej2-angular-dropdowns";
import * as i5 from "@syncfusion/ej2-angular-grids";
import * as i6 from "@angular/forms";
const _c0 = a0 => ({ active: a0 });
const _c1 = a0 => ({ expanded: a0 });
const _c2 = () => ({ field: "create_date", direction: "Descending" });
const _c3 = a0 => [a0];
const _c4 = a0 => ({ columns: a0 });
const _c5 = () => ({ field: "create_date_str", direction: "Descending" });
const _c6 = () => ({ text: "Information", iconCss: "bi bi-info-circle" });
const _c7 = () => ({ text: "Manage Members", iconCss: "bi bi-people" });
function HomePageConfigurationPage_span_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 43);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.heroTitle().light);
} }
function HomePageConfigurationPage_ng_container_16_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "button", 44);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_ng_container_16_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectTab("organization")); });
    i0.ɵɵtext(2, " Home Page ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span", 24);
    i0.ɵɵtext(4, ">");
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} }
function HomePageConfigurationPage_Conditional_30_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 34);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusKind());
    i0.ɵɵattribute("role", ctx_r0.statusKind() === "error" ? "alert" : "status");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function HomePageConfigurationPage_div_33_ng_container_3_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 48);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_div_33_ng_container_3_button_1_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r3); const item_r4 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectTab(item_r4.id)); });
    i0.ɵɵelement(1, "img", 49);
    i0.ɵɵelementStart(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r4 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(3, _c0, ctx_r0.activeTab() === item_r4.id));
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", item_r4.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r4.label);
} }
function HomePageConfigurationPage_div_33_ng_container_3_ng_template_2_div_6_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 55);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_div_33_ng_container_3_ng_template_2_div_6_button_1_Template_button_click_0_listener() { const child_r7 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r0 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r0.selectTab(child_r7.id)); });
    i0.ɵɵelement(1, "img", 49);
    i0.ɵɵelementStart(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const child_r7 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(3, _c0, ctx_r0.activeTab() === child_r7.id));
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", child_r7.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(child_r7.label);
} }
function HomePageConfigurationPage_div_33_ng_container_3_ng_template_2_div_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 53);
    i0.ɵɵtemplate(1, HomePageConfigurationPage_div_33_ng_container_3_ng_template_2_div_6_button_1_Template, 4, 5, "button", 54);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r4 = i0.ɵɵnextContext(2).$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.groupChildren(item_r4));
} }
function HomePageConfigurationPage_div_33_ng_container_3_ng_template_2_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 50)(1, "button", 51);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_div_33_ng_container_3_ng_template_2_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r5); const item_r4 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.toggleNavigationGroup(item_r4)); });
    i0.ɵɵelement(2, "img", 49);
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(5, "span", 24);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(6, HomePageConfigurationPage_div_33_ng_container_3_ng_template_2_div_6_Template, 2, 1, "div", 52);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r4 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(5, _c1, ctx_r0.isGroupExpanded(item_r4)));
    i0.ɵɵadvance();
    i0.ɵɵattribute("aria-expanded", ctx_r0.isGroupExpanded(item_r4));
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", item_r4.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r4.label);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.isGroupExpanded(item_r4));
} }
function HomePageConfigurationPage_div_33_ng_container_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtemplate(1, HomePageConfigurationPage_div_33_ng_container_3_button_1_Template, 4, 5, "button", 47)(2, HomePageConfigurationPage_div_33_ng_container_3_ng_template_2_Template, 7, 7, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const item_r4 = ctx.$implicit;
    const navigationGroup_r8 = i0.ɵɵreference(3);
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.isTab(item_r4))("ngIfElse", navigationGroup_r8);
} }
function HomePageConfigurationPage_div_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 45)(1, "h2");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, HomePageConfigurationPage_div_33_ng_container_3_Template, 4, 2, "ng-container", 46);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const section_r9 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(section_r9.heading);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", section_r9.items);
} }
function HomePageConfigurationPage_section_34_img_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 86);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("src", ctx_r0.imagePreview(), i0.ɵɵsanitizeUrl);
} }
function HomePageConfigurationPage_section_34_ng_template_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 87);
    i0.ɵɵelement(1, "img", 88);
    i0.ɵɵtext(2, " Upload image or Drag image here ");
    i0.ɵɵelementEnd();
} }
function HomePageConfigurationPage_section_34_button_29_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 89);
    i0.ɵɵlistener("keydown", function HomePageConfigurationPage_section_34_button_29_Template_button_keydown_0_listener($event) { return $event.stopPropagation(); })("click", function HomePageConfigurationPage_section_34_button_29_Template_button_click_0_listener($event) { i0.ɵɵrestoreView(_r12); const ctx_r0 = i0.ɵɵnextContext(2); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r0.removeImage()); });
    i0.ɵɵelement(1, "i", 90);
    i0.ɵɵelementEnd();
} }
function HomePageConfigurationPage_section_34_img_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 91);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("src", ctx_r0.logoPreview(), i0.ɵɵsanitizeUrl);
} }
function HomePageConfigurationPage_section_34_ng_template_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 87);
    i0.ɵɵelement(1, "img", 88);
    i0.ɵɵtext(2, " Upload image or Drag image here ");
    i0.ɵɵelementEnd();
} }
function HomePageConfigurationPage_section_34_button_41_Template(rf, ctx) { if (rf & 1) {
    const _r14 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 92);
    i0.ɵɵlistener("keydown", function HomePageConfigurationPage_section_34_button_41_Template_button_keydown_0_listener($event) { return $event.stopPropagation(); })("click", function HomePageConfigurationPage_section_34_button_41_Template_button_click_0_listener($event) { i0.ɵɵrestoreView(_r14); const ctx_r0 = i0.ɵɵnextContext(2); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r0.removeLogo()); });
    i0.ɵɵelement(1, "i", 90);
    i0.ɵɵelementEnd();
} }
function HomePageConfigurationPage_section_34_span_66_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 34);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngClass", ctx_r0.statusKind());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.statusMessage());
} }
function HomePageConfigurationPage_section_34_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 56)(1, "form", 57);
    i0.ɵɵlistener("ngSubmit", function HomePageConfigurationPage_section_34_Template_form_ngSubmit_1_listener() { i0.ɵɵrestoreView(_r10); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.save()); });
    i0.ɵɵelementStart(2, "section", 58)(3, "h2");
    i0.ɵɵtext(4, "Home Page Details");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "label");
    i0.ɵɵtext(6, " Display Name ");
    i0.ɵɵelement(7, "ejs-textbox", 59);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "label");
    i0.ɵɵtext(9, " Tagline ");
    i0.ɵɵelement(10, "ejs-textbox", 60);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "label", 61);
    i0.ɵɵtext(12, " Description ");
    i0.ɵɵelement(13, "ejs-textbox", 62);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "section", 63)(15, "h2");
    i0.ɵɵtext(16, "Media & Visibility");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "label");
    i0.ɵɵtext(18, " Introduction Video ");
    i0.ɵɵelement(19, "ejs-textbox", 64);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "div", 65)(21, "div", 66)(22, "label", 67);
    i0.ɵɵtext(23, "Image");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(24, "div", 68)(25, "button", 69);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_34_Template_button_click_25_listener() { i0.ɵɵrestoreView(_r10); const orgImageInput_r11 = i0.ɵɵreference(31); return i0.ɵɵresetView(orgImageInput_r11.click()); })("keydown.enter", function HomePageConfigurationPage_section_34_Template_button_keydown_enter_25_listener() { i0.ɵɵrestoreView(_r10); const orgImageInput_r11 = i0.ɵɵreference(31); return i0.ɵɵresetView(orgImageInput_r11.click()); });
    i0.ɵɵtemplate(26, HomePageConfigurationPage_section_34_img_26_Template, 1, 1, "img", 70)(27, HomePageConfigurationPage_section_34_ng_template_27_Template, 3, 0, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(29, HomePageConfigurationPage_section_34_button_29_Template, 2, 0, "button", 71);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "app-file-picker", 72, 3);
    i0.ɵɵlistener("selected", function HomePageConfigurationPage_section_34_Template_app_file_picker_selected_30_listener($event) { i0.ɵɵrestoreView(_r10); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectFile($event, "image")); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(32, "div", 65)(33, "div", 66)(34, "label", 73);
    i0.ɵɵtext(35, "Logo");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(36, "div", 68)(37, "button", 74);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_34_Template_button_click_37_listener() { i0.ɵɵrestoreView(_r10); const orgLogoInput_r13 = i0.ɵɵreference(43); return i0.ɵɵresetView(orgLogoInput_r13.click()); })("keydown.enter", function HomePageConfigurationPage_section_34_Template_button_keydown_enter_37_listener() { i0.ɵɵrestoreView(_r10); const orgLogoInput_r13 = i0.ɵɵreference(43); return i0.ɵɵresetView(orgLogoInput_r13.click()); });
    i0.ɵɵtemplate(38, HomePageConfigurationPage_section_34_img_38_Template, 1, 1, "img", 75)(39, HomePageConfigurationPage_section_34_ng_template_39_Template, 3, 0, "ng-template", null, 4, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(41, HomePageConfigurationPage_section_34_button_41_Template, 2, 0, "button", 76);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(42, "app-file-picker", 77, 5);
    i0.ɵɵlistener("selected", function HomePageConfigurationPage_section_34_Template_app_file_picker_selected_42_listener($event) { i0.ɵɵrestoreView(_r10); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectFile($event, "logo")); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(44, "fieldset", 78)(45, "legend");
    i0.ɵɵtext(46, "Call To Action Buttons");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(47, "label")(48, "span");
    i0.ɵɵtext(49, "Give Now");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(50, "ejs-switch", 79);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(51, "label")(52, "span");
    i0.ɵɵtext(53, "Recurring Donation");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(54, "ejs-switch", 80);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(55, "label")(56, "span");
    i0.ɵɵtext(57, "Pledge Future Donation");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(58, "ejs-switch", 81);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(59, "label")(60, "span");
    i0.ɵɵtext(61, "Sponsor");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(62, "ejs-switch", 82);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(63, "p");
    i0.ɵɵtext(64, "Turn off all buttons if you want donors to use the QR code only.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(65, "div", 83);
    i0.ɵɵtemplate(66, HomePageConfigurationPage_section_34_span_66_Template, 2, 2, "span", 84);
    i0.ɵɵelementStart(67, "button", 85);
    i0.ɵɵtext(68);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const imagePlaceholder_r15 = i0.ɵɵreference(28);
    const logoPlaceholder_r16 = i0.ɵɵreference(40);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r0.form);
    i0.ɵɵadvance(6);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(6);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("ngIf", ctx_r0.imagePreview())("ngIfElse", imagePlaceholder_r15);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r0.imagePreview());
    i0.ɵɵadvance(9);
    i0.ɵɵproperty("ngIf", ctx_r0.logoPreview())("ngIfElse", logoPlaceholder_r16);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r0.logoPreview());
    i0.ɵɵadvance(9);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngIf", ctx_r0.statusMessage());
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.form.invalid || ctx_r0.isSaving());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.isSaving() ? "Saving..." : "Save", " ");
} }
function HomePageConfigurationPage_section_35_form_10_Template(rf, ctx) { if (rf & 1) {
    const _r18 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 106);
    i0.ɵɵlistener("ngSubmit", function HomePageConfigurationPage_section_35_form_10_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r18); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.saveUpdate()); });
    i0.ɵɵelementStart(1, "label");
    i0.ɵɵtext(2, " Name ");
    i0.ɵɵelement(3, "ejs-textbox", 107);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "label");
    i0.ɵɵtext(5, " Description ");
    i0.ɵɵelement(6, "ejs-textbox", 108);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 109)(8, "button", 85);
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "button", 110);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_35_form_10_Template_button_click_10_listener() { i0.ɵɵrestoreView(_r18); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.toggleUpdateForm()); });
    i0.ɵɵtext(11, " Cancel ");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("formGroup", ctx_r0.updateForm);
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.updateForm.invalid || ctx_r0.isSaving());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.isSaving() ? "Saving\u2026" : ctx_r0.editingUpdateId() ? "Update" : "Save Update", " ");
} }
function HomePageConfigurationPage_section_35_ng_template_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const data_r19 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵtextInterpolate(ctx_r0.formatDate(data_r19.create_date));
} }
function HomePageConfigurationPage_section_35_ng_template_21_Template(rf, ctx) { if (rf & 1) {
    const _r20 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 111);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_35_ng_template_21_Template_button_click_0_listener() { const data_r21 = i0.ɵɵrestoreView(_r20).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.editUpdate(data_r21)); });
    i0.ɵɵelement(1, "i", 112);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 113);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_35_ng_template_21_Template_button_click_2_listener() { const data_r21 = i0.ɵɵrestoreView(_r20).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.deleteUpdate(data_r21)); });
    i0.ɵɵelement(3, "i", 90);
    i0.ɵɵelementEnd();
} }
function HomePageConfigurationPage_section_35_Template(rf, ctx) { if (rf & 1) {
    const _r17 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 93)(1, "div", 94)(2, "div", 95)(3, "label", 96)(4, "span", 97);
    i0.ɵɵtext(5, "Search organization updates");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "ejs-textbox", 98);
    i0.ɵɵlistener("input", function HomePageConfigurationPage_section_35_Template_ejs_textbox_input_6_listener($event) { i0.ɵɵrestoreView(_r17); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.onUpdateSearch($event.event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelement(7, "span", 24);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "button", 33);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_35_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r17); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.toggleUpdateForm()); });
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(10, HomePageConfigurationPage_section_35_form_10_Template, 12, 4, "form", 99);
    i0.ɵɵelementStart(11, "div", 100)(12, "ejs-grid", 101, 6)(14, "e-columns")(15, "e-column", 102);
    i0.ɵɵtemplate(16, HomePageConfigurationPage_section_35_ng_template_16_Template, 1, 1, "ng-template", null, 7, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(18, "e-column", 103)(19, "e-column", 104);
    i0.ɵɵelementStart(20, "e-column", 105);
    i0.ɵɵtemplate(21, HomePageConfigurationPage_section_35_ng_template_21_Template, 4, 0, "ng-template", null, 7, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()()()();
} if (rf & 2) {
    const platformDateGrid1_r22 = i0.ɵɵreference(13);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("value", ctx_r0.updateSearch())("showClearButton", true);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.showUpdateForm() ? "Close" : "Add Updates", " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showUpdateForm());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(15, _c4, i0.ɵɵpureFunction1(13, _c3, i0.ɵɵpureFunction0(12, _c2))))("dataSource", ctx_r0.filteredUpdates())("allowPaging", true)("allowSorting", true)("pageSettings", ctx_r0.updatesPageSettings)("enableHover", false)("allowSelection", false);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid1_r22, "create_date"));
} }
function HomePageConfigurationPage_section_36_span_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 136);
    i0.ɵɵtext(1, "No selected campaign");
    i0.ɵɵelementEnd();
} }
function HomePageConfigurationPage_section_36_ng_template_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtext(1, "Color");
    i0.ɵɵelementEnd();
} }
function HomePageConfigurationPage_section_36_ng_template_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 137)(1, "div", 138)(2, "label");
    i0.ɵɵtext(3, "Background Color");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 139);
    i0.ɵɵelement(5, "input", 140);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(6, "span", 141);
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "p");
    i0.ɵɵtext(9, "Note: Affects the background.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "div", 138)(11, "label");
    i0.ɵɵtext(12, "Primary Color");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "div", 139);
    i0.ɵɵelement(14, "input", 142);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(15, "span", 141);
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(17, "p");
    i0.ɵɵtext(18, "Note: Affects the header and interactive elements.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "div", 138)(20, "label");
    i0.ɵɵtext(21, "Button Color");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "div", 139);
    i0.ɵɵelement(23, "input", 143);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(24, "span", 141);
    i0.ɵɵtext(25);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(26, "p");
    i0.ɵɵtext(27, "Note: Affects the buttons on your form.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(28, "div", 138)(29, "label");
    i0.ɵɵtext(30, "Button Text Color");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(31, "div", 139);
    i0.ɵɵelement(32, "input", 144);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(33, "span", 141);
    i0.ɵɵtext(34);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(35, "p");
    i0.ɵɵtext(36, "Note: Affects the buttons on your form.");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(5);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.intakeForm.controls.backgroundColor.value);
    i0.ɵɵadvance(7);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.intakeForm.controls.primaryColor.value);
    i0.ɵɵadvance(7);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.intakeForm.controls.buttonColor.value);
    i0.ɵɵadvance(7);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.intakeForm.controls.buttonTextColor.value);
} }
function HomePageConfigurationPage_section_36_ng_template_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtext(1, "Layout");
    i0.ɵɵelementEnd();
} }
function HomePageConfigurationPage_section_36_ng_template_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 137)(1, "label", 145)(2, "span");
    i0.ɵɵtext(3, "Display Campaign Image");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "ejs-switch", 146);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "label");
    i0.ɵɵtext(6, "Call To Action ");
    i0.ɵɵelement(7, "ejs-textbox", 147);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div")(9, "label");
    i0.ɵɵtext(10, "Change \"Donate\" labels to:");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div", 148);
    i0.ɵɵelement(12, "ejs-radiobutton", 149);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelement(13, "ejs-radiobutton", 150);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelement(14, "ejs-radiobutton", 151);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(5);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵcontrol();
} }
function HomePageConfigurationPage_section_36_ng_template_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtext(1, "Intervals");
    i0.ɵɵelementEnd();
} }
function HomePageConfigurationPage_section_36_ng_template_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 137)(1, "label");
    i0.ɵɵtext(2, " Donation Intervals ");
    i0.ɵɵelement(3, "ejs-multiselect", 152);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "label");
    i0.ɵɵtext(5, " Set as Default ");
    i0.ɵɵelement(6, "ejs-dropdownlist", 153);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "label");
    i0.ɵɵtext(8, " Recommended Interval ");
    i0.ɵɵelement(9, "ejs-dropdownlist", 154);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.recurringFrequencies)("fields", ctx_r0.recurringFrequencyFields)("showDropDownIcon", true)("showSelectAll", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.recurringFrequencies)("fields", ctx_r0.recurringFrequencyFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.recommendedFrequencies)("fields", ctx_r0.recurringFrequencyFields);
    i0.ɵɵcontrol();
} }
function HomePageConfigurationPage_section_36_ng_template_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtext(1, "Amounts");
    i0.ɵɵelementEnd();
} }
function HomePageConfigurationPage_section_36_ng_template_28_For_5_Template(rf, ctx) { if (rf & 1) {
    const _r25 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 156)(1, "label");
    i0.ɵɵtext(2, "Amount ");
    i0.ɵɵelement(3, "ejs-numerictextbox", 160);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "label");
    i0.ɵɵtext(5, "Description ");
    i0.ɵɵelement(6, "ejs-textbox", 161);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "button", 162);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_36_ng_template_28_For_5_Template_button_click_7_listener() { const ɵ$index_504_r26 = i0.ɵɵrestoreView(_r25).$index; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.removeDonationAmount(ɵ$index_504_r26)); });
    i0.ɵɵelement(8, "i", 90);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ɵ$index_504_r26 = ctx.$index;
    i0.ɵɵproperty("formGroupName", ɵ$index_504_r26);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("min", 1);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
} }
function HomePageConfigurationPage_section_36_ng_template_28_Template(rf, ctx) { if (rf & 1) {
    const _r24 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 137)(1, "div", 155)(2, "h4");
    i0.ɵɵtext(3, "Predefined Amounts");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(4, HomePageConfigurationPage_section_36_ng_template_28_For_5_Template, 9, 2, "div", 156, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementStart(6, "button", 157);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_36_ng_template_28_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r24); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.addDonationAmount()); });
    i0.ɵɵtext(7, " Add Amount ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "label", 145)(9, "span");
    i0.ɵɵtext(10, "Allow Custom Donation");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(11, "ejs-switch", 158);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "label");
    i0.ɵɵtext(13, "Minimum Donation Amount ");
    i0.ɵɵelement(14, "ejs-numerictextbox", 159);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵrepeater(ctx_r0.intakeForm.controls.predefinedAmounts.controls);
    i0.ɵɵadvance(7);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("min", 1);
    i0.ɵɵcontrol();
} }
function HomePageConfigurationPage_section_36_ng_template_31_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtext(1, "Payments");
    i0.ɵɵelementEnd();
} }
function HomePageConfigurationPage_section_36_ng_template_33_label_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Tracking Label ");
    i0.ɵɵelement(2, "ejs-textbox", 165);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵcontrol();
} }
function HomePageConfigurationPage_section_36_ng_template_33_label_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Tracking Code ");
    i0.ɵɵelement(2, "ejs-textbox", 166);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵcontrol();
} }
function HomePageConfigurationPage_section_36_ng_template_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 137)(1, "label", 145)(2, "span");
    i0.ɵɵtext(3, "Donors cover fees");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "ejs-switch", 163);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "label", 145)(6, "span");
    i0.ɵɵtext(7, "Allow to Use Tracking Code");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(8, "ejs-switch", 164);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(9, HomePageConfigurationPage_section_36_ng_template_33_label_9_Template, 3, 0, "label", 25)(10, HomePageConfigurationPage_section_36_ng_template_33_label_10_Template, 3, 0, "label", 25);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.intakeForm.controls.allowTrackingCode.value);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.intakeForm.controls.allowTrackingCode.value);
} }
function HomePageConfigurationPage_section_36_ng_template_36_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtext(1, "Bank Account");
    i0.ɵɵelementEnd();
} }
function HomePageConfigurationPage_section_36_ng_template_38_Template(rf, ctx) { if (rf & 1) {
    const _r27 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 137)(1, "app-intake-bank-account", 167);
    i0.ɵɵlistener("selectedChange", function HomePageConfigurationPage_section_36_ng_template_38_Template_app_intake_bank_account_selectedChange_1_listener($event) { i0.ɵɵrestoreView(_r27); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.intakeBankAccount.set($event)); });
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("organizationId", ctx_r0.organizationId())("selected", ctx_r0.intakeBankAccount());
} }
function HomePageConfigurationPage_section_36_ng_template_41_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtext(1, "Payment Methods");
    i0.ɵɵelementEnd();
} }
function HomePageConfigurationPage_section_36_ng_template_43_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 137)(1, "label", 145)(2, "span");
    i0.ɵɵtext(3, "Google and Apple Pay");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "ejs-switch", 168);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "label", 145)(6, "span");
    i0.ɵɵtext(7, "Ach (US Bank Account)");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(8, "ejs-switch", 169);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "label", 145)(10, "span");
    i0.ɵɵtext(11, "Crypto - Stablecoin");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(12, "ejs-switch", 170);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "label", 145)(14, "span");
    i0.ɵɵtext(15, "Allow PayPal Commerce PayPal");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(16, "ejs-switch", 171);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "label", 145)(18, "span");
    i0.ɵɵtext(19, "Allow PayPal Commerce Venmo");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(20, "ejs-switch", 172);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
} }
function HomePageConfigurationPage_section_36_Template(rf, ctx) { if (rf & 1) {
    const _r23 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 93)(1, "div", 94)(2, "div", 114)(3, "h2");
    i0.ɵɵtext(4, "Donation Intake");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(5, HomePageConfigurationPage_section_36_span_5_Template, 2, 0, "span", 115);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "form", 116);
    i0.ɵɵlistener("ngSubmit", function HomePageConfigurationPage_section_36_Template_form_ngSubmit_6_listener() { i0.ɵɵrestoreView(_r23); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.saveIntake()); });
    i0.ɵɵelementStart(7, "div", 117)(8, "ejs-accordion", 118)(9, "e-accordionitems")(10, "e-accordionitem", 119);
    i0.ɵɵtemplate(11, HomePageConfigurationPage_section_36_ng_template_11_Template, 2, 0, "ng-template", null, 8, i0.ɵɵtemplateRefExtractor)(13, HomePageConfigurationPage_section_36_ng_template_13_Template, 37, 4, "ng-template", null, 9, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "e-accordionitem");
    i0.ɵɵtemplate(16, HomePageConfigurationPage_section_36_ng_template_16_Template, 2, 0, "ng-template", null, 8, i0.ɵɵtemplateRefExtractor)(18, HomePageConfigurationPage_section_36_ng_template_18_Template, 15, 0, "ng-template", null, 9, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "e-accordionitem");
    i0.ɵɵtemplate(21, HomePageConfigurationPage_section_36_ng_template_21_Template, 2, 0, "ng-template", null, 8, i0.ɵɵtemplateRefExtractor)(23, HomePageConfigurationPage_section_36_ng_template_23_Template, 10, 8, "ng-template", null, 9, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "e-accordionitem");
    i0.ɵɵtemplate(26, HomePageConfigurationPage_section_36_ng_template_26_Template, 2, 0, "ng-template", null, 8, i0.ɵɵtemplateRefExtractor)(28, HomePageConfigurationPage_section_36_ng_template_28_Template, 15, 1, "ng-template", null, 9, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "e-accordionitem");
    i0.ɵɵtemplate(31, HomePageConfigurationPage_section_36_ng_template_31_Template, 2, 0, "ng-template", null, 8, i0.ɵɵtemplateRefExtractor)(33, HomePageConfigurationPage_section_36_ng_template_33_Template, 11, 2, "ng-template", null, 9, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(35, "e-accordionitem");
    i0.ɵɵtemplate(36, HomePageConfigurationPage_section_36_ng_template_36_Template, 2, 0, "ng-template", null, 8, i0.ɵɵtemplateRefExtractor)(38, HomePageConfigurationPage_section_36_ng_template_38_Template, 2, 2, "ng-template", null, 9, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(40, "e-accordionitem");
    i0.ɵɵtemplate(41, HomePageConfigurationPage_section_36_ng_template_41_Template, 2, 0, "ng-template", null, 8, i0.ɵɵtemplateRefExtractor)(43, HomePageConfigurationPage_section_36_ng_template_43_Template, 21, 0, "ng-template", null, 9, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(45, "div", 120)(46, "div", 121)(47, "div", 122);
    i0.ɵɵtext(48);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(49, "div", 123)(50, "span");
    i0.ɵɵtext(51, "Contact Info & Amount Frequency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(52, "strong");
    i0.ɵɵtext(53, "1 / 2");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(54, "div", 124)(55, "h3");
    i0.ɵɵtext(56);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(57, "p")(58, "strong");
    i0.ɵɵtext(59, "i");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(60, " You can log in to edit your recurring donation any time.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(61, "label", 125)(62, "span");
    i0.ɵɵtext(63, "$");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(64, "ejs-textbox", 126);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(65, "div", 127)(66, "h4");
    i0.ɵɵtext(67, "Contact & Account Details");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(68, "span");
    i0.ɵɵtext(69, "Login");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(70, "label");
    i0.ɵɵtext(71, "Name:");
    i0.ɵɵelement(72, "ejs-textbox", 128);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(73, "label");
    i0.ɵɵtext(74, "Email:");
    i0.ɵɵelement(75, "ejs-textbox", 129);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(76, "label", 130);
    i0.ɵɵelement(77, "ejs-checkbox", 131);
    i0.ɵɵtext(78, " I want to create an account to manage my donations.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(79, "button", 132);
    i0.ɵɵtext(80, " CONTINUE TO PAYMENT ");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(81, "div", 133);
    i0.ɵɵtext(82, " Powered By | ");
    i0.ɵɵelement(83, "img", 134);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(84, "div", 83)(85, "button", 85);
    i0.ɵɵtext(86, " Save And Preview ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(87, "button", 135);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_36_Template_button_click_87_listener() { i0.ɵɵrestoreView(_r23); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.resetIntakeDefaults()); });
    i0.ɵɵtext(88, " Reset To Default ");
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("ngIf", !ctx_r0.qrcodeId());
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r0.intakeForm);
    i0.ɵɵadvance(39);
    i0.ɵɵstyleProp("background", ctx_r0.intakeForm.controls.backgroundColor.value);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.session()?.username || "joe-orgtest555", " ");
    i0.ɵɵadvance();
    i0.ɵɵstyleProp("background", ctx_r0.intakeForm.controls.primaryColor.value);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.intakeForm.controls.callToAction.value || "Enter Donation Amount", " ");
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("readonly", true);
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("readonly", true);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("readonly", true);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", true);
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("background", ctx_r0.intakeForm.controls.buttonColor.value)("color", ctx_r0.intakeForm.controls.buttonTextColor.value);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("disabled", !ctx_r0.qrcodeId() || ctx_r0.intakeForm.invalid || ctx_r0.isSaving());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.isSaving());
} }
function HomePageConfigurationPage_section_37_Template(rf, ctx) { if (rf & 1) {
    const _r28 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 173)(1, "div", 174)(2, "div", 114)(3, "h2");
    i0.ɵɵtext(4, "Offline Contribution");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "form", 175);
    i0.ɵɵlistener("ngSubmit", function HomePageConfigurationPage_section_37_Template_form_ngSubmit_5_listener() { i0.ɵɵrestoreView(_r28); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.saveContribution()); });
    i0.ɵɵelementStart(6, "label");
    i0.ɵɵtext(7, " Source ");
    i0.ɵɵelement(8, "ejs-dropdownlist", 176);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "label");
    i0.ɵɵtext(10, "Amount ");
    i0.ɵɵelement(11, "ejs-numerictextbox", 177);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "label");
    i0.ɵɵtext(13, "Name ");
    i0.ɵɵelement(14, "ejs-textbox", 178);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "label");
    i0.ɵɵtext(16, "Email ");
    i0.ɵɵelement(17, "ejs-textbox", 179);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "div", 180)(19, "button", 85);
    i0.ɵɵtext(20, " Submit ");
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("formGroup", ctx_r0.contributionForm);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.outsideContributionSources)("fields", ctx_r0.selectFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("min", 0.01);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", !ctx_r0.qrcodeId() || ctx_r0.contributionForm.invalid || ctx_r0.isSaving());
} }
function HomePageConfigurationPage_section_38_Conditional_10_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    const _r31 = i0.ɵɵgetCurrentView();
    i0.ɵɵelement(0, "app-individual-team-captain", 189);
    i0.ɵɵelementStart(1, "button", 157);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_38_Conditional_10_Conditional_4_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r31); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.cancelTeamEdit()); });
    i0.ɵɵtext(2, "Back to Teams");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("embedded", true)("memberCampaignId", ctx_r0.qrcodeId())("memberTeamId", ctx_r0.editingTeamId());
} }
function HomePageConfigurationPage_section_38_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    const _r30 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-tab", 186);
    i0.ɵɵlistener("selected", function HomePageConfigurationPage_section_38_Conditional_10_Template_ejs_tab_selected_0_listener($event) { i0.ɵɵrestoreView(_r30); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.teamEditorTab.set($event.selectedIndex)); });
    i0.ɵɵelementStart(1, "e-tabitems");
    i0.ɵɵelement(2, "e-tabitem", 187)(3, "e-tabitem", 188);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(4, HomePageConfigurationPage_section_38_Conditional_10_Conditional_4_Template, 3, 3);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("selectedItem", ctx_r0.teamEditorTab());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("header", i0.ɵɵpureFunction0(5, _c6));
    i0.ɵɵadvance();
    i0.ɵɵproperty("header", i0.ɵɵpureFunction0(6, _c7))("disabled", !ctx_r0.editingTeamId().trim() || !ctx_r0.qrcodeId().trim());
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.teamEditorTab() === 1 && ctx_r0.editingTeamId().trim() && ctx_r0.qrcodeId().trim() ? 4 : -1);
} }
function HomePageConfigurationPage_section_38_form_11_Template(rf, ctx) { if (rf & 1) {
    const _r32 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 106);
    i0.ɵɵlistener("ngSubmit", function HomePageConfigurationPage_section_38_form_11_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r32); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.saveTeam()); });
    i0.ɵɵelementStart(1, "label");
    i0.ɵɵtext(2, "Team Name ");
    i0.ɵɵelement(3, "ejs-textbox", 190);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "label");
    i0.ɵɵtext(5, "Team Captain ");
    i0.ɵɵelement(6, "ejs-textbox", 191);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "label");
    i0.ɵɵtext(8, "Team Captain Email ");
    i0.ɵɵelement(9, "ejs-textbox", 192);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "label", 145)(11, "span");
    i0.ɵɵtext(12, "Target Goal");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(13, "ejs-switch", 193);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "label");
    i0.ɵɵtext(15, "Goal Amount ");
    i0.ɵɵelement(16, "ejs-numerictextbox", 194);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "label");
    i0.ɵɵtext(18, "Team Tag Line ");
    i0.ɵɵelement(19, "ejs-textbox", 195);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "label");
    i0.ɵɵtext(21, "Team Message ");
    i0.ɵɵelement(22, "ejs-textbox", 196);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "div", 109)(24, "button", 85);
    i0.ɵɵtext(25, " Save Team ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "button", 110);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_38_form_11_Template_button_click_26_listener() { i0.ɵɵrestoreView(_r32); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.cancelTeamEdit()); });
    i0.ɵɵtext(27, " Cancel ");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("formGroup", ctx_r0.teamForm);
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("min", 0);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", !ctx_r0.qrcodeId() || ctx_r0.teamForm.invalid || ctx_r0.isSaving() || ctx_r0.teamLoading() || ctx_r0.teamLoadFailed());
} }
function HomePageConfigurationPage_section_38_ng_template_20_Template(rf, ctx) { if (rf & 1) {
    const _r33 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 197);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_38_ng_template_20_Template_button_click_0_listener() { const data_r34 = i0.ɵɵrestoreView(_r33).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.editTeam(data_r34)); });
    i0.ɵɵelement(1, "i", 112);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 113);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_38_ng_template_20_Template_button_click_2_listener() { const data_r34 = i0.ɵɵrestoreView(_r33).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.deleteTeam(data_r34)); });
    i0.ɵɵelement(3, "i", 90);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 198);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_38_ng_template_20_Template_button_click_4_listener() { const data_r34 = i0.ɵɵrestoreView(_r33).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.openTeamHome(data_r34)); });
    i0.ɵɵelement(5, "i", 199);
    i0.ɵɵelementEnd();
} }
function HomePageConfigurationPage_section_38_Template(rf, ctx) { if (rf & 1) {
    const _r29 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 181)(1, "div", 94)(2, "div", 95)(3, "label", 96)(4, "span", 97);
    i0.ɵɵtext(5, "Search teams");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "ejs-textbox", 98);
    i0.ɵɵlistener("input", function HomePageConfigurationPage_section_38_Template_ejs_textbox_input_6_listener($event) { i0.ɵɵrestoreView(_r29); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.onTeamSearch($event.event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelement(7, "span", 24);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "button", 33);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_38_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r29); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.showTeamForm.set(!ctx_r0.showTeamForm())); });
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(10, HomePageConfigurationPage_section_38_Conditional_10_Template, 5, 7);
    i0.ɵɵtemplate(11, HomePageConfigurationPage_section_38_form_11_Template, 28, 4, "form", 99);
    i0.ɵɵelementStart(12, "div", 100)(13, "ejs-grid", 101, 10)(15, "e-columns");
    i0.ɵɵelement(16, "e-column", 182)(17, "e-column", 183)(18, "e-column", 184);
    i0.ɵɵelementStart(19, "e-column", 185);
    i0.ɵɵtemplate(20, HomePageConfigurationPage_section_38_ng_template_20_Template, 6, 0, "ng-template", null, 7, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()()()();
} if (rf & 2) {
    const platformDateGrid2_r35 = i0.ɵɵreference(14);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("value", ctx_r0.teamSearch())("showClearButton", true);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.showTeamForm() ? "Close" : "Add Team", " ");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.showTeamForm() ? 10 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showTeamForm() && ctx_r0.teamEditorTab() === 0);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(16, _c4, i0.ɵɵpureFunction1(14, _c3, i0.ɵɵpureFunction0(13, _c5))))("dataSource", ctx_r0.filteredTeams())("allowPaging", true)("allowSorting", true)("pageSettings", ctx_r0.communityPageSettings)("enableHover", false)("allowSelection", false);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid2_r35, "create_date_str"));
} }
function HomePageConfigurationPage_section_39_ng_template_12_button_0_Template(rf, ctx) { if (rf & 1) {
    const _r37 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 207);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_39_ng_template_12_button_0_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r37); const data_r38 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.optOutCommunity(data_r38)); });
    i0.ɵɵtext(1, " Opt Out ");
    i0.ɵɵelementEnd();
} }
function HomePageConfigurationPage_section_39_ng_template_12_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    const _r39 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-checkbox", 208);
    i0.ɵɵlistener("change", function HomePageConfigurationPage_section_39_ng_template_12_ng_template_1_Template_ejs_checkbox_change_0_listener($event) { i0.ɵɵrestoreView(_r39); const data_r38 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.toggleCommunitySelection(data_r38, $event.checked === true)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r38 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("checked", ctx_r0.isCommunitySelected(data_r38));
} }
function HomePageConfigurationPage_section_39_ng_template_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, HomePageConfigurationPage_section_39_ng_template_12_button_0_Template, 2, 0, "button", 206)(1, HomePageConfigurationPage_section_39_ng_template_12_ng_template_1_Template, 1, 1, "ng-template", null, 11, i0.ɵɵtemplateRefExtractor);
} if (rf & 2) {
    const data_r38 = ctx.$implicit;
    const joinCommunityCheck_r40 = i0.ɵɵreference(2);
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngIf", ctx_r0.isCommunityJoined(data_r38))("ngIfElse", joinCommunityCheck_r40);
} }
function HomePageConfigurationPage_section_39_ng_template_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 209)(1, "span", 210);
    i0.ɵɵtext(2, "i");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r41 = ctx.$implicit;
    i0.ɵɵproperty("title", data_r41.description || data_r41.name);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", data_r41.name, " ");
} }
function HomePageConfigurationPage_section_39_Template(rf, ctx) { if (rf & 1) {
    const _r36 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 93)(1, "div", 94)(2, "div", 95)(3, "label", 96)(4, "span", 97);
    i0.ɵɵtext(5, "Search communities");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "ejs-textbox", 98);
    i0.ɵɵlistener("input", function HomePageConfigurationPage_section_39_Template_ejs_textbox_input_6_listener($event) { i0.ɵɵrestoreView(_r36); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.onCommunitySearch($event.event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelement(7, "span", 24);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "div", 100)(9, "ejs-grid", 200)(10, "e-columns")(11, "e-column", 201);
    i0.ɵɵtemplate(12, HomePageConfigurationPage_section_39_ng_template_12_Template, 3, 2, "ng-template", null, 7, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "e-column", 202);
    i0.ɵɵtemplate(15, HomePageConfigurationPage_section_39_ng_template_15_Template, 4, 2, "ng-template", null, 7, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(17, "e-column", 203)(18, "e-column", 204);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(19, "div", 180)(20, "button", 205);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_39_Template_button_click_20_listener() { i0.ɵɵrestoreView(_r36); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.joinSelectedCommunities()); });
    i0.ɵɵtext(21, " Send Request ");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("value", ctx_r0.communitySearch())("showClearButton", true);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.filteredCommunityRows())("allowPaging", true)("allowSorting", true)("pageSettings", ctx_r0.communityPageSettings)("enableHover", false)("allowSelection", false);
    i0.ɵɵadvance(11);
    i0.ɵɵproperty("disabled", ctx_r0.selectedCommunityIds().length === 0 || ctx_r0.isSaving());
} }
function HomePageConfigurationPage_section_40_form_5_Template(rf, ctx) { if (rf & 1) {
    const _r43 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 106);
    i0.ɵɵlistener("ngSubmit", function HomePageConfigurationPage_section_40_form_5_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r43); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.saveVideo()); });
    i0.ɵɵelementStart(1, "label");
    i0.ɵɵtext(2, "Video URL ");
    i0.ɵɵelement(3, "ejs-textbox", 64);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "label");
    i0.ɵɵtext(5, "Description ");
    i0.ɵɵelement(6, "ejs-textbox", 215);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "label");
    i0.ɵɵtext(8, "Name ");
    i0.ɵɵelement(9, "ejs-textbox", 216);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "div", 109)(11, "button", 85);
    i0.ɵɵtext(12, " Save Video ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "button", 110);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_40_form_5_Template_button_click_13_listener() { i0.ɵɵrestoreView(_r43); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.showVideoForm.set(false)); });
    i0.ɵɵtext(14, " Cancel ");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("formGroup", ctx_r0.videoForm);
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.videoForm.invalid || ctx_r0.isSaving());
} }
function HomePageConfigurationPage_section_40_article_7_iframe_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "iframe", 222);
    i0.ɵɵpipe(1, "safeResourceUrl");
} if (rf & 2) {
    const video_r45 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", i0.ɵɵpipeBind1(1, 1, video_r45.video_url), i0.ɵɵsanitizeResourceUrl);
} }
function HomePageConfigurationPage_section_40_article_7_Template(rf, ctx) { if (rf & 1) {
    const _r44 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 217)(1, "div", 218);
    i0.ɵɵtemplate(2, HomePageConfigurationPage_section_40_article_7_iframe_2_Template, 2, 3, "iframe", 219);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 220)(4, "button", 221);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_40_article_7_Template_button_click_4_listener() { const video_r45 = i0.ɵɵrestoreView(_r44).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.editVideo(video_r45)); });
    i0.ɵɵtext(5, " Edit ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 207);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_40_article_7_Template_button_click_6_listener() { const video_r45 = i0.ɵɵrestoreView(_r44).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.deleteVideo(video_r45)); });
    i0.ɵɵtext(7, " Delete ");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const video_r45 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", video_r45.video_url);
} }
function HomePageConfigurationPage_section_40_p_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 223);
    i0.ɵɵtext(1, " No Stories & Highlights videos found. ");
    i0.ɵɵelementEnd();
} }
function HomePageConfigurationPage_section_40_Template(rf, ctx) { if (rf & 1) {
    const _r42 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 93)(1, "div", 94)(2, "div", 211)(3, "button", 33);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_40_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r42); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.startNewVideo()); });
    i0.ɵɵtext(4, " Add Stories & Highlights Video ");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(5, HomePageConfigurationPage_section_40_form_5_Template, 15, 3, "form", 99);
    i0.ɵɵelementStart(6, "div", 212);
    i0.ɵɵtemplate(7, HomePageConfigurationPage_section_40_article_7_Template, 8, 1, "article", 213)(8, HomePageConfigurationPage_section_40_p_8_Template, 2, 0, "p", 214);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("ngIf", ctx_r0.showVideoForm());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r0.videos());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.videos().length === 0);
} }
function HomePageConfigurationPage_section_41_div_7_Template(rf, ctx) { if (rf & 1) {
    const _r48 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 226);
    i0.ɵɵelement(1, "img", 227);
    i0.ɵɵelementStart(2, "div", 220)(3, "button", 205);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_41_div_7_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r48); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.uploadBulletinImage()); });
    i0.ɵɵtext(4, " Upload Image ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "button", 228);
    i0.ɵɵlistener("keydown", function HomePageConfigurationPage_section_41_div_7_Template_button_keydown_5_listener($event) { return $event.stopPropagation(); })("click", function HomePageConfigurationPage_section_41_div_7_Template_button_click_5_listener($event) { i0.ɵɵrestoreView(_r48); const ctx_r0 = i0.ɵɵnextContext(2); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r0.clearBulletinImage()); });
    i0.ɵɵelement(6, "i", 90);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", ctx_r0.bulletinImagePreview(), i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.isSaving());
} }
function HomePageConfigurationPage_section_41_article_9_Template(rf, ctx) { if (rf & 1) {
    const _r49 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 217);
    i0.ɵɵelement(1, "img", 229)(2, "div", 220);
    i0.ɵɵelementStart(3, "button", 230);
    i0.ɵɵlistener("keydown", function HomePageConfigurationPage_section_41_article_9_Template_button_keydown_3_listener($event) { return $event.stopPropagation(); })("click", function HomePageConfigurationPage_section_41_article_9_Template_button_click_3_listener($event) { const image_r50 = i0.ɵɵrestoreView(_r49).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r0.deleteBulletinImage(image_r50)); });
    i0.ɵɵelement(4, "i", 90);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const image_r50 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", image_r50.Url, i0.ɵɵsanitizeUrl);
} }
function HomePageConfigurationPage_section_41_p_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 223);
    i0.ɵɵtext(1, " No Community in Action images found. ");
    i0.ɵɵelementEnd();
} }
function HomePageConfigurationPage_section_41_Template(rf, ctx) { if (rf & 1) {
    const _r46 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 93)(1, "div", 94)(2, "div", 211)(3, "button", 33);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_41_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r46); const bulletinImageInput_r47 = i0.ɵɵreference(6); return i0.ɵɵresetView(bulletinImageInput_r47.click()); });
    i0.ɵɵtext(4, " Add Community in Action Image ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "app-file-picker", 224, 12);
    i0.ɵɵlistener("selected", function HomePageConfigurationPage_section_41_Template_app_file_picker_selected_5_listener($event) { i0.ɵɵrestoreView(_r46); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectBulletinImage($event)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(7, HomePageConfigurationPage_section_41_div_7_Template, 7, 2, "div", 225);
    i0.ɵɵelementStart(8, "div", 212);
    i0.ɵɵtemplate(9, HomePageConfigurationPage_section_41_article_9_Template, 5, 1, "article", 213)(10, HomePageConfigurationPage_section_41_p_10_Template, 2, 0, "p", 214);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("ngIf", ctx_r0.bulletinImagePreview());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r0.bulletinImages());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.bulletinImages().length === 0);
} }
function HomePageConfigurationPage_section_42_Template(rf, ctx) { if (rf & 1) {
    const _r51 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 93)(1, "div", 94)(2, "div", 231)(3, "div")(4, "h2");
    i0.ɵɵtext(5, "Download QR Code/Scan & Give");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 232)(7, "article", 233);
    i0.ɵɵelement(8, "img", 234);
    i0.ɵɵelementStart(9, "div")(10, "h3");
    i0.ɵɵtext(11, "Poster Download");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "p");
    i0.ɵɵtext(13, "Download a ready-to-print Scan To Donate poster.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "button", 235);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_42_Template_button_click_14_listener() { i0.ɵɵrestoreView(_r51); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.downloadAsset("campaign_poster", "poster")); });
    i0.ɵɵtext(15, " Download Poster ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "article", 233);
    i0.ɵɵelement(17, "img", 236);
    i0.ɵɵelementStart(18, "div")(19, "h3");
    i0.ɵɵtext(20, "QR Code Download");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "p");
    i0.ɵɵtext(22, "Create Scan To Donate experiences anywhere.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(23, "button", 235);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_42_Template_button_click_23_listener() { i0.ɵɵrestoreView(_r51); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.downloadAsset("campaign_qrcode", "qrcode")); });
    i0.ɵɵtext(24, " Download QR Code ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(25, "article", 233);
    i0.ɵɵelement(26, "img", 237);
    i0.ɵɵelementStart(27, "div")(28, "h3");
    i0.ɵɵtext(29, "Contact QRCode");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "p");
    i0.ɵɵtext(31, "It will enable you to quickly add contacts.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(32, "button", 235);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_42_Template_button_click_32_listener() { i0.ɵɵrestoreView(_r51); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.downloadAsset("contact_qrcode", "qrcode")); });
    i0.ɵɵtext(33, " Download QR Code ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(34, "article", 233);
    i0.ɵɵelement(35, "img", 238);
    i0.ɵɵelementStart(36, "div")(37, "h3");
    i0.ɵɵtext(38, "HTML General Fund Block");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(39, "p");
    i0.ɵɵtext(40, "Place on your page to iframe White Label General Fund Page.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(41, "button", 235);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_42_Template_button_click_41_listener() { i0.ɵɵrestoreView(_r51); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.downloadAsset("donate_block", "iframe")); });
    i0.ɵɵtext(42, " Download General Fund Iframe ");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(43, "div")(44, "h2");
    i0.ɵɵtext(45, "Intake Customizations");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(46, "div", 232)(47, "article", 233);
    i0.ɵɵelement(48, "img", 239);
    i0.ɵɵelementStart(49, "div")(50, "h3");
    i0.ɵɵtext(51, "HTML Button");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(52, "p");
    i0.ɵɵtext(53, "Copy or download the button code for the customized donation page.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(54, "button", 235);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_42_Template_button_click_54_listener() { i0.ɵɵrestoreView(_r51); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.downloadAsset("donate_button", "donate_button")); });
    i0.ɵɵtext(55, " Download Button ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(56, "article", 233);
    i0.ɵɵelement(57, "img", 240);
    i0.ɵɵelementStart(58, "div")(59, "h3");
    i0.ɵɵtext(60, "HTML Donation Page");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(61, "p");
    i0.ɵɵtext(62, "Copy or download the iframe code for the donation page.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(63, "button", 235);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_42_Template_button_click_63_listener() { i0.ɵɵrestoreView(_r51); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.downloadAsset("donate_page", "iframe")); });
    i0.ɵɵtext(64, " Download iFrame Donation Page ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(65, "article", 233);
    i0.ɵɵelement(66, "img", 241);
    i0.ɵɵelementStart(67, "div")(68, "h3");
    i0.ɵɵtext(69, "HTML Contact Block");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(70, "p");
    i0.ɵɵtext(71, "Place on your page to iframe the contact experience.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(72, "button", 235);
    i0.ɵɵlistener("click", function HomePageConfigurationPage_section_42_Template_button_click_72_listener() { i0.ɵɵrestoreView(_r51); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.downloadAsset("contact_block", "iframe")); });
    i0.ɵɵtext(73, " Download Contact Iframe ");
    i0.ɵɵelementEnd()()()()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(14);
    i0.ɵɵproperty("disabled", ctx_r0.downloadingAsset());
    i0.ɵɵadvance(9);
    i0.ɵɵproperty("disabled", ctx_r0.downloadingAsset());
    i0.ɵɵadvance(9);
    i0.ɵɵproperty("disabled", ctx_r0.downloadingAsset());
    i0.ɵɵadvance(9);
    i0.ɵɵproperty("disabled", ctx_r0.downloadingAsset());
    i0.ɵɵadvance(13);
    i0.ɵɵproperty("disabled", ctx_r0.downloadingAsset());
    i0.ɵɵadvance(9);
    i0.ɵɵproperty("disabled", ctx_r0.downloadingAsset());
    i0.ɵɵadvance(9);
    i0.ɵɵproperty("disabled", ctx_r0.downloadingAsset());
} }
function HomePageConfigurationPage_ng_template_43_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 242)(1, "p", 243);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "h2");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6, "This Home Page Configuration section is available from the left menu.");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.activeTabTitle());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.activeTabTitle());
} }
function HomePageConfigurationPage_Conditional_45_Template(rf, ctx) { if (rf & 1) {
    const _r52 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-code-snippet-dialog", 244);
    i0.ɵɵlistener("closed", function HomePageConfigurationPage_Conditional_45_Template_app_code_snippet_dialog_closed_0_listener() { i0.ɵɵrestoreView(_r52); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.downloadSnippet.set(null)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("snippet", ctx);
} }
export class HomePageConfigurationPage {
    downloadSnippet = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "downloadSnippet" }] : /* istanbul ignore next */ []));
    compareGridDates = compareGridDates;
    fb = inject(FormBuilder);
    sessions = inject(AuthSessionService);
    homePage = inject(HomePageConfigurationService);
    downloadRoute = inject(ActivatedRoute, { optional: true });
    assetDownloads = inject(AssetDownloadService);
    downloadDestroyRef = inject(DestroyRef);
    cancelDownloads = new Subject();
    downloadSession = this.sessions.session();
    downloadCampaign = '';
    downloadingAsset = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "downloadingAsset" }] : /* istanbul ignore next */ []));
    tabs = [
        {
            id: 'organization',
            label: 'Organization Profile',
            icon: '/assets/home-page-configuration/dashboard.png',
        },
        {
            id: 'updates',
            label: 'Organization Updates',
            icon: '/assets/home-page-configuration/event-sideimage.png',
        },
        {
            id: 'intake',
            label: 'Donation Intake',
            icon: PLATFORM_ICONS.donationIntake,
        },
        {
            id: 'outside',
            label: 'Record Offline Donations',
            icon: '/assets/home-page-configuration/add-outsider-contributor.png',
        },
        {
            id: 'teams',
            label: 'Team Fundraising',
            icon: PLATFORM_ICONS.teamFundraising,
        },
        {
            id: 'community',
            label: 'Community',
            icon: '/assets/home-page-configuration/audience.png',
        },
        {
            id: 'videos',
            label: 'Stories & Highlights',
            icon: '/assets/home-page-configuration/videos-media.png',
        },
        {
            id: 'images',
            label: 'Community in Action',
            icon: '/assets/home-page-configuration/images.png',
        },
        { id: 'downloads', label: 'Downloads', icon: PLATFORM_ICONS.downloads },
    ];
    navigationSections = [
        {
            heading: 'Organization',
            items: [this.tabById('organization'), this.tabById('updates')],
        },
        {
            heading: 'Fundraising',
            items: [this.tabById('intake'), this.tabById('outside'), this.tabById('teams')],
        },
        {
            heading: 'Community',
            items: [this.tabById('community')],
        },
        {
            heading: 'Resources',
            items: [
                {
                    label: 'Bulletin',
                    icon: '/assets/home-page-configuration/videos-media.png',
                    children: [this.tabById('videos'), this.tabById('images')],
                },
                this.tabById('downloads'),
            ],
        },
    ];
    activeTab = signal('organization', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
    expandedNavigationGroups = signal(['Bulletin'], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "expandedNavigationGroups" }] : /* istanbul ignore next */ []));
    session = computed(() => this.sessions.session(), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "session" }] : /* istanbul ignore next */ []));
    isSaving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isSaving" }] : /* istanbul ignore next */ []));
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusKind = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusKind" }] : /* istanbul ignore next */ []));
    imagePreview = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "imagePreview" }] : /* istanbul ignore next */ []));
    logoPreview = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "logoPreview" }] : /* istanbul ignore next */ []));
    updates = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "updates" }] : /* istanbul ignore next */ []));
    bulletinImages = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "bulletinImages" }] : /* istanbul ignore next */ []));
    videos = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "videos" }] : /* istanbul ignore next */ []));
    teams = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "teams" }] : /* istanbul ignore next */ []));
    communityRows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "communityRows" }] : /* istanbul ignore next */ []));
    joinedCommunityIds = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "joinedCommunityIds" }] : /* istanbul ignore next */ []));
    selectedCommunityIds = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedCommunityIds" }] : /* istanbul ignore next */ []));
    showUpdateForm = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "showUpdateForm" }] : /* istanbul ignore next */ []));
    showVideoForm = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "showVideoForm" }] : /* istanbul ignore next */ []));
    showTeamForm = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "showTeamForm" }] : /* istanbul ignore next */ []));
    bulletinImagePreview = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "bulletinImagePreview" }] : /* istanbul ignore next */ []));
    downloadButtonHtml = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "downloadButtonHtml" }] : /* istanbul ignore next */ []));
    copyingDownloadCode = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "copyingDownloadCode" }] : /* istanbul ignore next */ []));
    downloadIframeHtml = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "downloadIframeHtml" }] : /* istanbul ignore next */ []));
    editingUpdateId = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editingUpdateId" }] : /* istanbul ignore next */ []));
    editingTeamId = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editingTeamId" }] : /* istanbul ignore next */ []));
    teamLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "teamLoading" }] : /* istanbul ignore next */ []));
    teamLoadFailed = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "teamLoadFailed" }] : /* istanbul ignore next */ []));
    teamLoadVersion = 0;
    teamEditorTab = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "teamEditorTab" }] : /* istanbul ignore next */ []));
    updateSearch = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "updateSearch" }] : /* istanbul ignore next */ []));
    teamSearch = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "teamSearch" }] : /* istanbul ignore next */ []));
    communitySearch = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "communitySearch" }] : /* istanbul ignore next */ []));
    qrcodeId = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "qrcodeId" }] : /* istanbul ignore next */ []));
    uploadedImage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "uploadedImage" }] : /* istanbul ignore next */ []));
    uploadedLogo = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "uploadedLogo" }] : /* istanbul ignore next */ []));
    deleteImage = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "deleteImage" }] : /* istanbul ignore next */ []));
    deleteLogo = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "deleteLogo" }] : /* istanbul ignore next */ []));
    uploadedBulletinImage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "uploadedBulletinImage" }] : /* istanbul ignore next */ []));
    editingVideoId = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editingVideoId" }] : /* istanbul ignore next */ []));
    recurringFrequencies = [
        { name: 'One-Time', value: 'onetime' },
        { name: 'Daily', value: 'daily' },
        { name: 'Weekly', value: 'weekly' },
        { name: 'Bi-Weekly', value: 'bi-weekly' },
        { name: '1st and 16th', value: '1st and 16th' },
        { name: 'Monthly', value: 'monthly' },
        { name: 'Quarterly', value: 'quarterly' },
        { name: 'Annually', value: 'annually' },
    ];
    recommendedFrequencies = [
        { name: 'Not Selected', value: '' },
        ...this.recurringFrequencies,
    ];
    recurringFrequencyFields = { text: 'name', value: 'value' };
    selectFields = { text: 'label', value: 'value' };
    gridPageSettings = { pageSize: 8 };
    communityPageSettings = {
        pageSize: 20,
        pageSizes: [20, 50, 100, 200],
        pageCount: 1,
    };
    updatesPageSettings = {
        pageSize: 20,
        pageSizes: [20, 50, 100],
        pageCount: 1,
    };
    outsideContributionSources = [
        { label: 'Grant', value: 'OC1' },
        { label: 'Individual', value: 'OC2' },
        { label: 'Nonprofit Religious', value: 'OC3' },
        { label: 'Nonprofit', value: 'OC4' },
        { label: 'Organization', value: 'OC5' },
    ];
    activeTabTitle = computed(() => this.tabs.find((tab) => tab.id === this.activeTab())?.label ?? 'Home Page', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTabTitle" }] : /* istanbul ignore next */ []));
    heroTitle = computed(() => {
        switch (this.activeTab()) {
            case 'intake':
                return { strong: 'Donation', light: 'Intake' };
            case 'outside':
                return { strong: 'Record Offline', light: 'Donations' };
            case 'videos':
                return { strong: 'Stories & Highlights', light: '' };
            case 'images':
                return { strong: 'Community in Action', light: '' };
            case 'downloads':
                return { strong: 'Downloads', light: '' };
            case 'updates':
                return { strong: 'Organization', light: 'Updates' };
            case 'community':
                return { strong: 'Community', light: '' };
            case 'teams':
                return { strong: 'Team', light: 'Fundraising' };
            case 'organization':
            default:
                return { strong: 'Organization', light: 'Profile' };
        }
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "heroTitle" }] : /* istanbul ignore next */ []));
    breadcrumbTitle = computed(() => {
        if (this.activeTab() === 'organization') {
            return 'Organization Profile';
        }
        return this.activeTabTitle();
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "breadcrumbTitle" }] : /* istanbul ignore next */ []));
    filteredUpdates = computed(() => {
        const search = this.updateSearch().trim().toLowerCase();
        if (!search) {
            return this.updates();
        }
        return this.updates().filter((update) => {
            const haystack = `${update.name ?? ''} ${update.description ?? ''} ${this.formatDate(update.create_date)}`.toLowerCase();
            return haystack.includes(search);
        });
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "filteredUpdates" }] : /* istanbul ignore next */ []));
    filteredTeams = computed(() => {
        const search = this.teamSearch().trim().toLowerCase();
        if (!search) {
            return this.teams();
        }
        return this.teams().filter((team) => {
            const haystack = `${team.name ?? ''} ${team.campaign_name ?? ''} ${team.captain_name ?? ''} ${team.captain_email ?? ''}`.toLowerCase();
            return haystack.includes(search);
        });
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "filteredTeams" }] : /* istanbul ignore next */ []));
    filteredCommunityRows = computed(() => {
        const search = this.communitySearch().trim().toLowerCase();
        if (!search) {
            return this.communityRows();
        }
        return this.communityRows().filter((community) => {
            const haystack = `${community.name} ${community.organization} ${community.ein} ${community.description}`.toLowerCase();
            return haystack.includes(search);
        });
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "filteredCommunityRows" }] : /* istanbul ignore next */ []));
    form = this.fb.group({
        displayName: [''],
        tagLine: [''],
        videoUrl: [''],
        description: ['', Validators.required],
        callToActionButtons: this.fb.group({
            giveNow: [true],
            recurringDonation: [true],
            pledgeFutureDonation: [true],
            sponsor: [true],
        }),
    });
    updateForm = this.fb.group({
        name: ['', Validators.required],
        description: ['', Validators.required],
    });
    intakeLoaded = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "intakeLoaded" }] : /* istanbul ignore next */ []));
    intakeBankAccount = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "intakeBankAccount" }] : /* istanbul ignore next */ []));
    intakeForm = this.fb.group({
        backgroundColor: ['#502488', Validators.required],
        primaryColor: ['#3AB04C', Validators.required],
        buttonColor: ['#3AB04C', Validators.required],
        buttonTextColor: ['#FFFFFF', Validators.required],
        displayImage: [false],
        callToAction: [''],
        buttonLabel: ['donate', Validators.required],
        recurringFrequencies: [['onetime']],
        defaultFrequency: ['onetime', Validators.required],
        recommendedFrequency: [''],
        predefinedAmounts: this.fb.array([
            this.donationAmount(25),
            this.donationAmount(50),
            this.donationAmount(100),
        ]),
        allowCustomDonation: [true],
        minimumDonationAmount: [1, [Validators.required, Validators.min(1)]],
        payerCoverFee: [true],
        allowTrackingCode: [false],
        trackingLabel: [''],
        trackingCodes: [''],
        allowSwiftPayments: [false],
        allowAchPayment: [false],
        allowCryptoPayment: [false],
        allowVenmoPayment: [false],
        allowPaypalPayment: [false],
        allowPaypalCommercePaypalPayment: [false],
        allowPaypalCommerceVenmoPayment: [false],
    });
    contributionForm = this.fb.group({
        source: ['', Validators.required],
        amount: [0, [Validators.required, Validators.min(0.01)]],
        giver_name: ['', Validators.required],
        giver_email: ['', [Validators.required, Validators.email]],
    });
    videoForm = this.fb.group({
        videoUrl: ['', Validators.required],
        name: ['', Validators.required],
        description: ['', Validators.required],
    });
    teamForm = this.fb.group({
        name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(20)]],
        captain_name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(20)]],
        captain_email: ['', [Validators.required, Validators.email]],
        has_target_goal: [false],
        goal_amount: [0],
        tagline: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(20)]],
        message: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(65)]],
    });
    tabById(id) {
        const tab = this.tabs.find((item) => item.id === id);
        if (!tab) {
            throw new Error(`Unknown home page configuration tab: ${id}`);
        }
        return tab;
    }
    constructor() {
        this.syncTeamGoal();
        this.teamForm.controls.has_target_goal.valueChanges
            .pipe(takeUntilDestroyed(this.downloadDestroyRef))
            .subscribe(() => this.syncTeamGoal());
        effect(() => {
            const session = this.sessions.session();
            const campaign = this.qrcodeId();
            if (session !== this.downloadSession || campaign !== this.downloadCampaign) {
                this.downloadSession = session;
                this.downloadCampaign = campaign;
                untracked(() => {
                    this.cancelDownloads.next();
                    this.downloadButtonHtml.set('');
                    this.downloadSnippet.set(null);
                    this.downloadIframeHtml.set('');
                });
            }
        });
        if (this.sessions.session()?.accountType.toLowerCase() === 'organization' &&
            localStorage.getItem('communityId')?.trim()) {
            this.activeTab.set('community');
            // Consume only the navigation hint; membership still requires the user's action.
            localStorage.removeItem('communityId');
        }
        else if (this.downloadRoute?.snapshot.queryParamMap.get('tab') === 'downloads') {
            this.activeTab.set('downloads');
        }
        this.load();
    }
    save() {
        if (this.isSaving())
            return;
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.setStatus('error', 'Organization id is missing. Please sign in again.');
            return;
        }
        this.isSaving.set(true);
        this.setStatus('info', 'Saving changes...');
        this.homePage
            .updateProfile(organizationId, this.toProfileUpdate())
            .pipe(finalize(() => this.isSaving.set(false)))
            .subscribe({
            next: () => {
                this.setStatus('success', 'Saved.');
                this.uploadedImage.set('');
                this.uploadedLogo.set('');
                this.deleteImage.set(false);
                this.deleteLogo.set(false);
                this.loadProfile(organizationId, false);
            },
            error: () => this.setStatus('error', 'Unable to save changes.'),
        });
    }
    selectTab(tabId) {
        this.activeTab.set(tabId);
        if (tabId === 'videos' || tabId === 'images') {
            this.expandNavigationGroup('Bulletin');
        }
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        if (tabId === 'updates') {
            this.loadUpdates();
        }
        else if (tabId === 'intake') {
            this.loadIntake();
        }
        else if (tabId === 'videos') {
            this.loadVideos();
        }
        else if (tabId === 'images') {
            this.loadBulletinImages();
        }
        else if (tabId === 'downloads') {
            this.loadDownloads();
        }
        else if (tabId === 'teams') {
            this.loadTeams();
        }
        else if (tabId === 'community') {
            this.loadCommunities();
        }
    }
    isTab(item) {
        return 'id' in item;
    }
    isGroupExpanded(item) {
        if (this.isTab(item)) {
            return false;
        }
        return (this.expandedNavigationGroups().includes(item.label) ||
            item.children.some((child) => child.id === this.activeTab()));
    }
    toggleNavigationGroup(item) {
        if (this.isTab(item)) {
            return;
        }
        const expanded = new Set(this.expandedNavigationGroups());
        if (expanded.has(item.label)) {
            expanded.delete(item.label);
        }
        else {
            expanded.add(item.label);
        }
        this.expandedNavigationGroups.set([...expanded]);
    }
    groupChildren(item) {
        return this.isTab(item) ? [] : item.children;
    }
    expandNavigationGroup(label) {
        if (this.expandedNavigationGroups().includes(label)) {
            return;
        }
        this.expandedNavigationGroups.set([...this.expandedNavigationGroups(), label]);
    }
    saveUpdate() {
        if (this.isSaving())
            return;
        const campaignId = this.qrcodeId();
        if (!campaignId || this.updateForm.invalid) {
            this.updateForm.markAllAsTouched();
            return;
        }
        const updateId = this.editingUpdateId();
        const updatePayload = {
            ...this.updateForm.getRawValue(),
            source_type: 'offering',
            method: '',
        };
        const save$ = updateId
            ? this.homePage.updateCampaignUpdate(campaignId, updateId, updatePayload)
            : this.homePage.saveCampaignUpdate(campaignId, updatePayload);
        this.isSaving.set(true);
        save$.pipe(finalize(() => this.isSaving.set(false))).subscribe({
            next: () => {
                this.setStatus('success', updateId
                    ? 'Organization update updated successfully.'
                    : 'Organization update created successfully.');
                this.updateForm.reset();
                this.editingUpdateId.set('');
                this.showUpdateForm.set(false);
                this.loadUpdates();
            },
            error: () => this.setStatus('error', 'Unable to save organization update.'),
        });
    }
    toggleUpdateForm() {
        const show = !this.showUpdateForm();
        this.showUpdateForm.set(show);
        if (!show) {
            this.editingUpdateId.set('');
            this.updateForm.reset();
        }
    }
    editUpdate(update) {
        this.editingUpdateId.set(update.update_id ?? '');
        this.updateForm.patchValue({
            name: update.name ?? '',
            description: update.description ?? '',
        });
        this.showUpdateForm.set(true);
    }
    onUpdateSearch(event) {
        this.updateSearch.set(event.target.value);
    }
    onTeamSearch(event) {
        this.teamSearch.set(event.target.value);
    }
    onCommunitySearch(event) {
        this.communitySearch.set(event.target.value);
    }
    async deleteUpdate(update) {
        const campaignId = this.qrcodeId();
        const updateId = update.update_id ?? '';
        if (!campaignId || !updateId || !(await confirmAction('Delete this organization update?'))) {
            return;
        }
        this.homePage.deleteCampaignUpdate(campaignId, updateId).subscribe({
            next: () => {
                this.setStatus('success', 'Organization update deleted.');
                this.loadUpdates();
            },
            error: () => this.setStatus('error', 'Unable to delete organization update.'),
        });
    }
    saveIntake() {
        if (!this.intakeLoaded()) {
            this.setStatus('error', 'Load the saved intake settings before saving. Reopen the Intake tab to retry.');
            return;
        }
        const settings = this.intakeForm.getRawValue();
        if ((!settings.allowCustomDonation && settings.predefinedAmounts.length === 0) ||
            !(settings.recurringFrequencies ?? []).includes(settings.defaultFrequency ?? '') ||
            (settings.recommendedFrequency &&
                !(settings.recurringFrequencies ?? []).includes(settings.recommendedFrequency))) {
            this.setStatus('error', 'Provide a donation amount or allow custom donations, and choose default and recommended intervals from the enabled intervals.');
            return;
        }
        if (this.isSaving())
            return;
        const campaignId = this.qrcodeId();
        if (!campaignId || this.intakeForm.invalid) {
            this.intakeForm.markAllAsTouched();
            return;
        }
        this.isSaving.set(true);
        this.homePage
            .updateIntakeSettings(campaignId, this.intakePayload())
            .pipe(finalize(() => this.isSaving.set(false)))
            .subscribe({
            next: () => this.setStatus('success', 'Intake page settings updated.'),
            error: () => this.setStatus('error', 'Unable to update intake settings.'),
        });
    }
    async resetIntakeDefaults() {
        if (this.isSaving() ||
            !(await confirmAction('Reset intake settings to their defaults?')) ||
            this.isSaving())
            return;
        if (this.isSaving() || !this.qrcodeId())
            return;
        this.isSaving.set(true);
        this.homePage
            .resetIntakeSettings(this.qrcodeId())
            .pipe(finalize(() => this.isSaving.set(false)))
            .subscribe({
            next: () => {
                this.loadIntake();
                this.setStatus('success', 'Intake page settings reset to default.');
            },
            error: () => this.setStatus('error', 'Unable to reset intake settings.'),
        });
    }
    saveContribution() {
        if (this.isSaving())
            return;
        const campaignId = this.qrcodeId();
        if (!campaignId || this.contributionForm.invalid) {
            this.contributionForm.markAllAsTouched();
            return;
        }
        const value = this.contributionForm.getRawValue();
        this.isSaving.set(true);
        this.homePage
            .addOutsideContribution(campaignId, value)
            .pipe(finalize(() => this.isSaving.set(false)))
            .subscribe({
            next: () => {
                this.setStatus('success', 'Contributor added successfully.');
                this.contributionForm.reset({
                    source: '',
                    amount: 0,
                    giver_name: '',
                    giver_email: '',
                });
            },
            error: () => this.setStatus('error', 'Unable to add offline contribution.'),
        });
    }
    startNewVideo() {
        this.editingVideoId.set('');
        this.videoForm.reset({ videoUrl: '', name: '', description: '' });
        this.showVideoForm.set(true);
    }
    editVideo(video) {
        this.editingVideoId.set(video.video_link_id ?? '');
        this.videoForm.patchValue({
            videoUrl: video.video_url ?? '',
            name: video.name ?? '',
            description: video.description ?? '',
        });
        this.showVideoForm.set(true);
    }
    saveVideo() {
        if (this.isSaving())
            return;
        const organizationId = this.organizationId();
        if (!organizationId || this.videoForm.invalid) {
            this.videoForm.markAllAsTouched();
            return;
        }
        const value = this.videoForm.getRawValue();
        const request = {
            video_url: value.videoUrl,
            name: value.name,
            description: value.description,
            type: 'bulletin',
            video_link_id: this.editingVideoId(),
        };
        const save$ = this.editingVideoId()
            ? this.homePage.updateBulletinVideo(organizationId, this.editingVideoId(), request)
            : this.homePage.uploadBulletinVideo(organizationId, request);
        this.isSaving.set(true);
        save$.pipe(finalize(() => this.isSaving.set(false))).subscribe({
            next: () => {
                this.setStatus('success', 'Video details saved successfully.');
                this.showVideoForm.set(false);
                this.loadVideos();
            },
            error: () => this.setStatus('error', 'Unable to save Stories & Highlights video.'),
        });
    }
    async deleteVideo(video) {
        const organizationId = this.organizationId();
        const videoId = video.video_link_id ?? '';
        if (!organizationId ||
            !videoId ||
            !(await confirmAction('Delete this Stories & Highlights video?'))) {
            return;
        }
        this.homePage.deleteBulletinVideo(organizationId, videoId).subscribe({
            next: () => {
                this.setStatus('success', 'Video deleted successfully.');
                this.loadVideos();
            },
            error: () => this.setStatus('error', 'Unable to delete Stories & Highlights video.'),
        });
    }
    selectBulletinImage(file) {
        if (!file) {
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            const dataUrl = String(reader.result ?? '');
            this.bulletinImagePreview.set(dataUrl);
            this.uploadedBulletinImage.set(dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl);
        };
        reader.readAsDataURL(file);
    }
    uploadBulletinImage() {
        if (this.isSaving())
            return;
        const organizationId = this.organizationId();
        if (!organizationId || !this.uploadedBulletinImage()) {
            return;
        }
        this.isSaving.set(true);
        this.homePage
            .uploadBulletinImage(organizationId, {
            account_id: this.sessions.session()?.accountId ?? organizationId,
            image: this.uploadedBulletinImage(),
            image_stream: null,
            type: 'bulletin',
        })
            .pipe(finalize(() => this.isSaving.set(false)))
            .subscribe({
            next: () => {
                this.setStatus('success', 'Image uploaded successfully.');
                this.clearBulletinImage();
                this.loadBulletinImages();
            },
            error: () => this.setStatus('error', 'Unable to upload Community in Action image.'),
        });
    }
    clearBulletinImage() {
        this.bulletinImagePreview.set('');
        this.uploadedBulletinImage.set('');
    }
    async deleteBulletinImage(image) {
        const organizationId = this.organizationId();
        const imageId = image.ImageID ?? '';
        if (!organizationId ||
            !imageId ||
            !(await confirmAction('Delete this Community in Action image?'))) {
            return;
        }
        this.homePage.deleteBulletinImage(organizationId, imageId).subscribe({
            next: () => {
                this.setStatus('success', 'Image deleted successfully.');
                this.loadBulletinImages();
            },
            error: () => this.setStatus('error', 'Unable to delete Community in Action image.'),
        });
    }
    syncTeamGoal() {
        const goal = this.teamForm.controls.goal_amount;
        if (this.teamForm.controls.has_target_goal.value) {
            goal.setValidators([Validators.required, Validators.min(1)]);
            goal.enable({ emitEvent: false });
        }
        else {
            goal.clearValidators();
            goal.setValue(0, { emitEvent: false });
            goal.disable({ emitEvent: false });
        }
        goal.updateValueAndValidity({ emitEvent: false });
    }
    saveTeam() {
        if (this.teamLoading() || this.teamLoadFailed())
            return;
        this.syncTeamGoal();
        const campaignId = this.qrcodeId();
        const goal = this.teamForm.controls.goal_amount;
        goal.setValidators(this.teamForm.controls.has_target_goal.value ? [Validators.required, Validators.min(1)] : []);
        goal.updateValueAndValidity();
        if (this.isSaving() || !campaignId || this.teamForm.invalid) {
            this.teamForm.markAllAsTouched();
            if (this.teamForm.invalid)
                this.setStatus('error', 'Complete the required team fields: names and tag line up to 20 characters, message up to 65, and a target goal of at least $1 when enabled.');
            return;
        }
        const value = this.teamForm.getRawValue();
        const teamId = this.editingTeamId();
        const session = this.sessions.session();
        const organizationId = organizationIdFor(session);
        if (!session?.accountId || !organizationId)
            return;
        const request = {
            team: {
                name: value.name?.trim(),
                captain_name: value.captain_name?.trim(),
                captain_email: value.captain_email?.trim(),
                has_target_goal: value.has_target_goal,
                goal_amount: value.has_target_goal ? value.goal_amount : 0,
                tagline: value.tagline?.trim(),
                message: value.message?.trim(),
            },
            ...(!teamId
                ? {
                    account_id: session.accountId,
                    ...(session.accountType.toLowerCase() === 'staff'
                        ? { owner_account_id: organizationId }
                        : {}),
                }
                : {}),
        };
        const save$ = teamId
            ? this.homePage.updateCampaignTeam(campaignId, teamId, request)
            : this.homePage.saveCampaignTeam(campaignId, request);
        this.isSaving.set(true);
        save$.pipe(finalize(() => this.isSaving.set(false))).subscribe({
            next: () => {
                this.setStatus('success', teamId ? 'Team updated successfully.' : 'Team created successfully.');
                this.cancelTeamEdit();
                this.loadTeams();
            },
            error: () => this.setStatus('error', 'Unable to save team.'),
        });
    }
    editTeam(team) {
        if (this.isSaving())
            return;
        const teamId = team.team_id?.trim();
        const campaignId = this.qrcodeId();
        if (!teamId || !campaignId) {
            this.setStatus('error', 'Team or campaign identifier is missing. Reload the team list.');
            return;
        }
        const version = ++this.teamLoadVersion;
        this.editingTeamId.set(teamId);
        this.teamEditorTab.set(0);
        this.showTeamForm.set(true);
        this.teamLoadFailed.set(false);
        this.teamLoading.set(true);
        this.setStatus('info', 'Loading team details…');
        this.homePage.getCampaignTeamDetails(campaignId, teamId).subscribe({
            next: (details) => {
                if (version !== this.teamLoadVersion)
                    return;
                this.teamLoading.set(false);
                if (!details?.name) {
                    this.teamLoadFailed.set(true);
                    this.setStatus('error', 'Team details were not returned. Close and reopen the team editor.');
                    return;
                }
                this.teamForm.patchValue({
                    name: details.name ?? '',
                    captain_name: details.captain_name ?? '',
                    captain_email: details.captain_email ?? '',
                    has_target_goal: details.has_target_goal === true,
                    goal_amount: details.has_target_goal ? (details.goal_amount ?? 0) : 0,
                    tagline: details.tagline ?? '',
                    message: details.message ?? details.description ?? '',
                });
                this.syncTeamGoal();
                this.setStatus('info', '');
            },
            error: () => {
                if (version !== this.teamLoadVersion)
                    return;
                this.teamLoading.set(false);
                this.teamLoadFailed.set(true);
                this.setStatus('error', 'Unable to load team details. Close and reopen the team editor.');
            },
        });
    }
    cancelTeamEdit() {
        ++this.teamLoadVersion;
        this.teamLoading.set(false);
        this.teamLoadFailed.set(false);
        this.teamEditorTab.set(0);
        this.editingTeamId.set('');
        this.teamForm.reset({
            name: '',
            captain_name: '',
            captain_email: '',
            has_target_goal: false,
            goal_amount: 0,
            tagline: '',
            message: '',
        });
        this.showTeamForm.set(false);
    }
    openTeamHome(team) {
        const teamId = team.team_id ?? '';
        const campaignId = team.campaign_id ?? this.qrcodeId();
        const organizationId = team.account_id ?? this.organizationId();
        if (!teamId || !campaignId || !organizationId) {
            return;
        }
        window.open(`${appEnvironment.campaignSiteUrl}/team?teamid=${teamId}&qrcode_id=${campaignId}&organizationid=${organizationId}`, '_blank');
    }
    async deleteTeam(team) {
        const campaignId = this.qrcodeId();
        const teamId = team.team_id ?? '';
        if (!campaignId || !teamId || !(await confirmAction('Delete this team?'))) {
            return;
        }
        this.homePage.deleteCampaignTeam(campaignId, teamId).subscribe({
            next: () => {
                this.setStatus('success', 'Team deleted successfully.');
                this.loadTeams();
            },
            error: () => this.setStatus('error', 'Unable to delete team.'),
        });
    }
    toggleCommunitySelection(community, checked) {
        const communityId = community.community_id;
        if (!communityId) {
            return;
        }
        const selected = new Set(this.selectedCommunityIds());
        if (checked) {
            selected.add(communityId);
        }
        else {
            selected.delete(communityId);
        }
        this.selectedCommunityIds.set([...selected]);
    }
    isCommunitySelected(community) {
        return this.selectedCommunityIds().includes(community.community_id);
    }
    isCommunityJoined(community) {
        return this.joinedCommunityIds().includes(community.community_id);
    }
    joinSelectedCommunities() {
        const organizationId = this.organizationId();
        const communityIds = this.selectedCommunityIds();
        if (!organizationId || communityIds.length === 0) {
            return;
        }
        this.isSaving.set(true);
        this.homePage
            .joinCommunityRequestForCommunity(organizationId, {
            community_ids: communityIds,
        })
            .pipe(finalize(() => this.isSaving.set(false)))
            .subscribe({
            next: () => {
                this.setStatus('success', 'Community join request sent.');
                this.selectedCommunityIds.set([]);
                this.loadCommunities();
            },
            error: () => this.setStatus('error', 'Unable to send community join request.'),
        });
    }
    async optOutCommunity(community) {
        const memberOrganizationId = this.organizationId();
        const ownerOrganizationId = community.account_id;
        const communityId = community.community_id;
        if (!memberOrganizationId ||
            !ownerOrganizationId ||
            !communityId ||
            !(await confirmAction('Opt out of this community?'))) {
            return;
        }
        this.isSaving.set(true);
        this.homePage
            .optOutOfCommunity(ownerOrganizationId, communityId, memberOrganizationId)
            .pipe(finalize(() => this.isSaving.set(false)))
            .subscribe({
            next: () => {
                this.setStatus('success', 'Opted out of the community.');
                this.loadCommunities();
            },
            error: () => this.setStatus('error', 'Unable to opt out of the community.'),
        });
    }
    loadDownloads() {
        this.cancelDownloads.next();
        this.downloadSession = this.sessions.session();
        this.downloadCampaign = this.qrcodeId();
        const organizationId = this.organizationId();
        const campaignId = this.qrcodeId();
        if (!organizationId || !campaignId) {
            return;
        }
        this.downloadButtonHtml.set('');
        this.downloadIframeHtml.set('');
        const currentContext = () => organizationId === this.organizationId() && campaignId === this.qrcodeId();
        this.homePage
            .getDownloadButtonHtml(organizationId, campaignId)
            .pipe(takeUntil(this.cancelDownloads), takeUntilDestroyed(this.downloadDestroyRef))
            .subscribe({
            next: (response) => {
                if (!currentContext())
                    return;
                const code = this.extractDownloadHtml(response);
                this.downloadButtonHtml.set(code);
                if (!code.trim())
                    this.setStatus('error', 'The server did not return donation button HTML.');
            },
            error: () => {
                if (currentContext())
                    this.setStatus('error', 'Unable to load donation button HTML.');
            },
        });
        this.homePage
            .getDownloadIframeHtml(organizationId, campaignId)
            .pipe(takeUntil(this.cancelDownloads), takeUntilDestroyed(this.downloadDestroyRef))
            .subscribe({
            next: (response) => {
                if (!currentContext())
                    return;
                const code = this.extractDownloadHtml(response);
                this.downloadIframeHtml.set(code);
                if (!code.trim())
                    this.setStatus('error', 'The server did not return donation page HTML.');
            },
            error: () => {
                if (currentContext())
                    this.setStatus('error', 'Unable to load donation page HTML.');
            },
        });
    }
    async copyDownloadCode(kind) {
        if (this.copyingDownloadCode())
            return;
        const code = kind === 'button' ? this.downloadButtonHtml() : this.downloadIframeHtml();
        if (!code.trim()) {
            this.setStatus('error', 'Load the code snippet before copying it.');
            return;
        }
        const organizationId = this.organizationId();
        const campaignId = this.qrcodeId();
        this.copyingDownloadCode.set(true);
        try {
            await navigator.clipboard.writeText(code);
            if (organizationId === this.organizationId() && campaignId === this.qrcodeId()) {
                this.setStatus('success', 'Code snippet copied to clipboard.');
            }
        }
        catch {
            if (organizationId === this.organizationId() && campaignId === this.qrcodeId()) {
                this.setStatus('error', 'Unable to copy automatically. Select and copy the code from the read-only field.');
            }
        }
        finally {
            this.copyingDownloadCode.set(false);
        }
    }
    downloadAsset(eventType, resultType) {
        const organizationId = this.organizationId();
        const campaignId = this.qrcodeId();
        const session = this.sessions.session();
        const currentContext = () => session === this.sessions.session() && campaignId === this.qrcodeId();
        if (!organizationId || !campaignId) {
            this.setStatus('error', 'No selected campaign is available for downloads.');
            return;
        }
        this.cancelDownloads.next();
        this.downloadingAsset.set(true);
        this.downloadSession = session;
        this.downloadCampaign = campaignId;
        this.setStatus('info', 'Preparing download...');
        this.homePage
            .getOrganizationDownload(organizationId, eventType.toLowerCase(), campaignId)
            .pipe(switchMap((response) => {
            if (!currentContext())
                return EMPTY;
            const value = this.extractDownloadHtml(response);
            if (!value.trim()) {
                throw new Error('The server did not return this download. Please retry.');
            }
            if (resultType === 'poster' || resultType === 'qrcode') {
                return this.assetDownloads.fetchBlob(value).pipe(catchError((error) => {
                    if (!currentContext())
                        return EMPTY;
                    this.assetDownloads.openFallback(value);
                    this.setStatus('info', 'Opened the file link. Use your browser to save the file.');
                    return EMPTY;
                }));
            }
            if (resultType === 'donate_button') {
                this.downloadButtonHtml.set(value);
            }
            else {
                this.downloadIframeHtml.set(value);
            }
            this.downloadSnippet.set({ code: value, filename: eventType });
            this.setStatus('success', 'Code snippet ready to copy or download.');
            return EMPTY;
        }), takeUntil(this.cancelDownloads), takeUntilDestroyed(this.downloadDestroyRef), finalize(() => this.downloadingAsset.set(false)))
            .subscribe({
            next: (blob) => {
                if (!currentContext() || (resultType !== 'poster' && resultType !== 'qrcode'))
                    return;
                try {
                    this.assetDownloads.save(blob, resultType);
                    this.setStatus('success', 'Download started.');
                }
                catch {
                    this.setStatus('error', 'Unable to save this file. Please retry.');
                }
            },
            error: (error) => {
                if (currentContext()) {
                    this.setStatus('error', error instanceof Error ? error.message : 'Unable to download this asset.');
                }
            },
        });
    }
    formatDate(value) {
        if (!value) {
            return '-';
        }
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString();
    }
    formatCurrency(value) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(Number(value ?? 0));
    }
    openCampaignHome() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.setStatus('error', 'Organization id is missing. Please sign in again.');
            return;
        }
        const params = new URLSearchParams({ organizationid: organizationId });
        if (this.qrcodeId()) {
            params.set('qrcode_id', this.qrcodeId());
        }
        window.open(`${appEnvironment.campaignSiteUrl}/campaign?${params.toString()}`, '_blank');
    }
    selectFile(file, type) {
        if (!file) {
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            const dataUrl = String(reader.result ?? '');
            const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
            if (type === 'image') {
                this.imagePreview.set(dataUrl);
                this.uploadedImage.set(base64);
                this.deleteImage.set(false);
            }
            else {
                this.logoPreview.set(dataUrl);
                this.uploadedLogo.set(base64);
                this.deleteLogo.set(false);
            }
        };
        reader.readAsDataURL(file);
    }
    removeImage() {
        this.imagePreview.set('');
        this.uploadedImage.set('');
        this.deleteImage.set(true);
    }
    removeLogo() {
        this.logoPreview.set('');
        this.uploadedLogo.set('');
        this.deleteLogo.set(true);
    }
    load() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.setStatus('error', 'Organization id is missing. Please sign in again.');
            return;
        }
        this.setStatus('info', 'Loading profile...');
        this.homePage.getDashboardInfo(organizationId).subscribe({
            next: (info) => {
                this.qrcodeId.set(info?.selected_campaign?.qrcode_id ??
                    info?.selected_campaign?.campaign_id ??
                    info?.general_fund_qrcode_id ??
                    info?.qrcode_id ??
                    info?.campaign_id ??
                    '');
                this.loadTabData();
            },
            error: () => this.qrcodeId.set(''),
        });
        this.loadProfile(organizationId);
    }
    loadTabData() {
        this.loadUpdates();
        this.loadBulletinImages();
        this.loadVideos();
        this.loadTeams();
        this.loadIntake();
        this.loadDownloads();
        this.loadCommunities();
    }
    loadUpdates() {
        const campaignId = this.qrcodeId();
        if (!campaignId) {
            this.updates.set([]);
            return;
        }
        this.homePage.getCampaignUpdates(campaignId).subscribe({
            next: (updates) => this.updates.set(Array.isArray(updates) ? updates : []),
            error: () => {
                this.updates.set([]);
                this.setStatus('error', 'Unable to load updates. Please retry.');
            },
        });
    }
    loadIntake() {
        this.intakeLoaded.set(false);
        const campaignId = this.qrcodeId();
        if (!campaignId) {
            return;
        }
        this.homePage.getIntakeSettings(campaignId).subscribe({
            next: (settings) => this.patchIntakeSettings(settings ?? {}),
            error: () => this.setStatus('error', 'Unable to load intake settings. Reopen the Intake tab to retry.'),
        });
    }
    loadBulletinImages() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.bulletinImages.set([]);
            return;
        }
        this.homePage.getBulletinImages(organizationId).subscribe({
            next: (response) => this.bulletinImages.set(Array.isArray(response?.images) ? response.images : []),
            error: () => {
                this.bulletinImages.set([]);
                this.setStatus('error', 'Unable to load bulletin images. Please retry.');
            },
        });
    }
    loadVideos() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.videos.set([]);
            return;
        }
        this.homePage.getBulletinVideos(organizationId).subscribe({
            next: (videos) => this.videos.set(Array.isArray(videos) ? videos : []),
            error: () => {
                this.videos.set([]);
                this.setStatus('error', 'Unable to load bulletin videos. Please retry.');
            },
        });
    }
    loadTeams() {
        const campaignId = this.qrcodeId();
        if (!campaignId) {
            this.teams.set([]);
            return;
        }
        this.homePage.getCampaignTeams(campaignId).subscribe({
            next: (teams) => this.teams.set((Array.isArray(teams) ? teams : [])
                .map(toCampaignTeamRow)
                .sort(sortByCreateDateDescending)),
            error: () => {
                this.teams.set([]);
                this.setStatus('error', 'Unable to load teams. Please retry.');
            },
        });
    }
    loadCommunities() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.communityRows.set([]);
            this.joinedCommunityIds.set([]);
            return;
        }
        this.homePage.getAllCommunities('active').subscribe({
            next: (communities) => {
                this.communityRows.set((Array.isArray(communities) ? communities : []).map(toCommunityGridRow));
                this.homePage.getOrganizationCommunityJoinedList(organizationId).subscribe({
                    next: (joined) => this.joinedCommunityIds.set((Array.isArray(joined) ? joined : []).map(communityIdOf).filter(Boolean)),
                    error: () => this.joinedCommunityIds.set([]),
                });
            },
            error: () => this.communityRows.set([]),
        });
    }
    loadProfile(organizationId, showLoading = true) {
        if (showLoading) {
            this.setStatus('info', 'Loading profile...');
        }
        this.homePage.getProfile(organizationId).subscribe({
            next: (response) => {
                const profile = normalizeProfile(response);
                this.form.patchValue({
                    displayName: profile.display_name ?? '',
                    tagLine: profile.tag_line ?? '',
                    videoUrl: profile.video_url ?? '',
                    description: profile.description ?? '',
                    callToActionButtons: {
                        giveNow: profile.call_to_action_buttons?.give_now ?? true,
                        recurringDonation: profile.call_to_action_buttons?.recurring_donation ?? true,
                        pledgeFutureDonation: profile.call_to_action_buttons?.pledge_future_donation ?? true,
                        sponsor: profile.call_to_action_buttons?.sponsor ?? true,
                    },
                });
                this.imagePreview.set(profile.image_url ?? '');
                this.logoPreview.set(profile.logo_image_url ?? '');
                this.setStatus('success', 'Profile loaded.');
            },
            error: () => this.setStatus('error', 'Unable to load the organization profile.'),
        });
    }
    organizationId() {
        const session = this.sessions.session();
        return organizationIdFor(session);
    }
    toProfileUpdate() {
        const value = this.form.getRawValue();
        return {
            display_name: value.displayName ?? '',
            tag_line: value.tagLine ?? '',
            video_url: value.videoUrl ?? '',
            description: value.description ?? '',
            image: this.uploadedImage(),
            logo_image: this.uploadedLogo(),
            delete_image: this.deleteImage(),
            delete_logo_image: this.deleteLogo(),
            call_to_action_buttons: {
                give_now: value.callToActionButtons?.giveNow ?? true,
                recurring_donation: value.callToActionButtons?.recurringDonation ?? true,
                pledge_future_donation: value.callToActionButtons?.pledgeFutureDonation ?? true,
                sponsor: value.callToActionButtons?.sponsor ?? true,
            },
        };
    }
    donationAmount(amount = 1, description = '') {
        return this.fb.group({
            amount: [amount, [Validators.required, Validators.min(1)]],
            description: [description],
        });
    }
    addDonationAmount() {
        this.intakeForm.controls.predefinedAmounts.push(this.donationAmount());
    }
    removeDonationAmount(index) {
        this.intakeForm.controls.predefinedAmounts.removeAt(index);
    }
    patchIntakeSettings(settings) {
        this.intakeLoaded.set(true);
        this.intakeBankAccount.set(recordValue(settings['campaign_bank_account']) ?? null);
        const trackingCode = recordValue(settings['tracking_code']);
        const amounts = this.intakeForm.controls.predefinedAmounts;
        amounts.clear();
        if (Array.isArray(settings['predefined_amounts'])) {
            for (const item of settings['predefined_amounts']) {
                const amount = recordValue(item);
                amounts.push(this.donationAmount(numberValue(amount?.['amount'], 0), stringValue(amount?.['description'])));
            }
        }
        this.intakeForm.patchValue({
            backgroundColor: stringValue(settings['background_color']) || '#502488',
            primaryColor: stringValue(settings['primary_color']) || '#3AB04C',
            buttonColor: stringValue(settings['button_color']) || '#3AB04C',
            buttonTextColor: stringValue(settings['button_text_color']) || '#FFFFFF',
            displayImage: booleanValue(settings['display_image']),
            callToAction: stringValue(settings['call_to_action']),
            buttonLabel: stringValue(settings['button_label']) || 'donate',
            recurringFrequencies: arrayStringValue(settings['recurring_frequencies'], ['onetime']),
            defaultFrequency: stringValue(settings['default_frequency']) || 'onetime',
            recommendedFrequency: stringValue(settings['recommended_frequency']),
            allowCustomDonation: booleanValue(settings['allow_custom_donation']),
            minimumDonationAmount: numberValue(settings['minimum_donation_amount'], 1),
            payerCoverFee: settings['payer_cover_fee'] === undefined
                ? true
                : booleanValue(settings['payer_cover_fee']),
            allowTrackingCode: booleanValue(settings['allow_tracking_code']),
            trackingLabel: stringValue(trackingCode?.['label']),
            trackingCodes: arrayStringValue(trackingCode?.['code_list']).join(', '),
            allowSwiftPayments: booleanValue(settings['allow_swift_payments']),
            allowAchPayment: booleanValue(settings['allow_ach_payment']),
            allowCryptoPayment: booleanValue(settings['allow_crypto_payment']),
            allowVenmoPayment: booleanValue(settings['allow_venmo_payment']),
            allowPaypalPayment: booleanValue(settings['allow_paypal_payment']),
            allowPaypalCommercePaypalPayment: booleanValue(settings['allow_paypal_commerce_paypal_payment']),
            allowPaypalCommerceVenmoPayment: booleanValue(settings['allow_paypal_commerce_venmo_payment']),
        });
    }
    intakePayload() {
        const value = this.intakeForm.getRawValue();
        const trackingCodes = splitCsv(value.trackingCodes);
        return {
            campaign_bank_account: this.intakeBankAccount(),
            background_color: value.backgroundColor,
            primary_color: value.primaryColor,
            button_color: value.buttonColor,
            button_text_color: value.buttonTextColor,
            display_image: value.displayImage,
            call_to_action: value.callToAction,
            button_label: value.buttonLabel,
            recurring_frequencies: value.recurringFrequencies ?? ['onetime'],
            default_frequency: value.defaultFrequency,
            recommended_frequency: value.recommendedFrequency,
            predefined_amounts: value.predefinedAmounts,
            allow_custom_donation: value.allowCustomDonation,
            minimum_donation_amount: value.minimumDonationAmount,
            payer_cover_fee: value.payerCoverFee,
            allow_tracking_code: value.allowTrackingCode,
            tracking_code: value.allowTrackingCode
                ? {
                    label: value.trackingLabel,
                    codes: trackingCodes.join(','),
                    code_list: trackingCodes,
                }
                : undefined,
            allow_swift_payments: value.allowSwiftPayments,
            allow_ach_payment: value.allowAchPayment,
            allow_crypto_payment: value.allowCryptoPayment,
            allow_venmo_payment: value.allowVenmoPayment,
            allow_paypal_payment: value.allowPaypalPayment,
            allow_paypal_commerce_paypal_payment: value.allowPaypalCommercePaypalPayment,
            allow_paypal_commerce_venmo_payment: value.allowPaypalCommerceVenmoPayment,
        };
    }
    extractDownloadHtml(response) {
        if (typeof response === 'string') {
            return response;
        }
        if (typeof response === 'object' && response !== null) {
            const record = response;
            const value = record['html'] ?? record['content'] ?? record['data'] ?? record['url'];
            return typeof value === 'string' ? value : '';
        }
        return '';
    }
    setStatus(kind, message) {
        this.statusKind.set(kind);
        this.statusMessage.set(message);
    }
    static ɵfac = function HomePageConfigurationPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || HomePageConfigurationPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: HomePageConfigurationPage, selectors: [["app-home-page-configuration"]], features: [i0.ɵɵProvidersFeature([PageService, SortService])], decls: 46, vars: 16, consts: [["comingNext", ""], ["navigationGroup", ""], ["imagePlaceholder", ""], ["orgImageInput", ""], ["logoPlaceholder", ""], ["orgLogoInput", ""], ["platformDateGrid1", ""], ["template", ""], ["header", ""], ["content", ""], ["platformDateGrid2", ""], ["joinCommunityCheck", ""], ["bulletinImageInput", ""], [1, "inside-body-content", "home-config-page"], [1, "campaign-admin", "web-campaign-page", "home-config-banner"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], ["class", "light-text", 4, "ngIf"], ["aria-label", "Breadcrumb", 1, "home-config-banner-breadcrumb"], ["routerLink", "/dashboard"], ["aria-hidden", "true"], [4, "ngIf"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/management-console/white.webp", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image"], ["module", "home"], [1, "home-config-workspace", "web-home-config-workspace"], [1, "home-config-actions"], ["ejs-button", "", "routerLink", "/dashboard", 1, "ga-back-button", "home-config-btn", "home-config-btn-light"], ["ejs-button", "", "type", "button", 1, "home-config-btn", "home-config-btn-primary", 3, "click"], [1, "home-config-status", 3, "ngClass"], [1, "home-config-grid"], ["aria-label", "Home Page Configuration sections", 1, "home-config-tabs"], ["class", "home-config-tab-section", 4, "ngFor", "ngForOf"], ["class", "home-config-panel", 4, "ngIf"], ["class", "home-config-panel home-config-admin-panel", 4, "ngIf"], ["class", "home-config-panel home-config-admin-panel platform-offline-contribution", 4, "ngIf"], ["class", "home-config-panel home-config-admin-panel platform-team-fundraising", 4, "ngIf"], [3, "snippet"], [1, "light-text"], ["ejs-button", "", "type", "button", 1, "home-config-breadcrumb-link", 3, "click"], [1, "home-config-tab-section"], [4, "ngFor", "ngForOf"], ["ejs-button", "", "type", "button", "class", "home-config-tab-button", 3, "ngClass", "click", 4, "ngIf", "ngIfElse"], ["ejs-button", "", "type", "button", 1, "home-config-tab-button", 3, "click", "ngClass"], ["alt", "", "aria-hidden", "true", 3, "src"], [1, "home-config-tab-group", 3, "ngClass"], ["ejs-button", "", "type", "button", 1, "home-config-tab-button", "home-config-tab-parent", 3, "click"], ["class", "home-config-tab-children", 4, "ngIf"], [1, "home-config-tab-children"], ["ejs-button", "", "type", "button", "class", "home-config-tab-button home-config-tab-child", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["ejs-button", "", "type", "button", 1, "home-config-tab-button", "home-config-tab-child", 3, "click", "ngClass"], [1, "home-config-panel"], [1, "home-config-form", "platform-information-grid", "channel-information-grid", 3, "ngSubmit", "formGroup"], ["aria-label", "Home Page Details", 1, "platform-information-section", "platform-information-details"], ["formControlName", "displayName", "placeholder", "Display Name"], ["formControlName", "tagLine", "placeholder", "Tag Line"], [1, "home-config-full", "platform-information-description"], ["formControlName", "description", "placeholder", "Describe Your Organization", 3, "multiline"], ["aria-label", "Media & Visibility", 1, "platform-information-section"], ["formControlName", "videoUrl", "placeholder", "YouTube Video Link"], [1, "home-config-upload"], [1, "home-config-upload-header"], ["for", "org-main-image"], [1, "platform-image-control"], ["ejs-button", "", "type", "button", 1, "home-config-preview", 3, "click", "keydown.enter"], ["alt", "Main organization preview", 3, "src", 4, "ngIf", "ngIfElse"], ["class", "platform-image-delete", "ejs-button", "", "type", "button", "title", "Remove image", "aria-label", "Remove main organization image", 3, "keydown", "click", 4, "ngIf"], ["id", "org-main-image", "accept", ".jpg,.jpeg,.bmp,.gif,.png", "hidden", "", 3, "selected"], ["for", "org-logo-image"], ["ejs-button", "", "type", "button", 1, "home-config-preview", "logo-preview", 3, "click", "keydown.enter"], ["alt", "Organization logo preview", 3, "src", 4, "ngIf", "ngIfElse"], ["class", "platform-image-delete", "ejs-button", "", "type", "button", "title", "Remove logo", "aria-label", "Remove organization logo", 3, "keydown", "click", 4, "ngIf"], ["id", "org-logo-image", "accept", ".jpg,.jpeg,.bmp,.gif,.png", "hidden", "", 3, "selected"], ["formGroupName", "callToActionButtons", 1, "home-config-cta"], ["formControlName", "giveNow"], ["formControlName", "recurringDonation"], ["formControlName", "pledgeFutureDonation"], ["formControlName", "sponsor"], [1, "home-config-submit"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], ["ejs-button", "", "type", "submit", 1, "home-config-btn", "home-config-btn-save", 3, "disabled"], ["alt", "Main organization preview", 3, "src"], [1, "home-config-upload-placeholder"], ["src", "/assets/home-page-configuration/upload_img.svg", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "title", "Remove image", "aria-label", "Remove main organization image", 1, "platform-image-delete", 3, "keydown", "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], ["alt", "Organization logo preview", 3, "src"], ["ejs-button", "", "type", "button", "title", "Remove logo", "aria-label", "Remove organization logo", 1, "platform-image-delete", 3, "keydown", "click"], [1, "home-config-panel", "home-config-admin-panel"], [1, "home-config-admin-card"], [1, "home-config-list-toolbar"], [1, "web-search-box"], [1, "sr-only"], ["type", "text", "placeholder", "Search...", 3, "input", "value", "showClearButton"], ["class", "home-config-simple-form home-config-update-form", 3, "formGroup", "ngSubmit", 4, "ngIf"], [1, "home-config-table-wrap", "home-config-data-grid"], [1, "home-config-web-table-grid", 3, "sortSettings", "dataSource", "allowPaging", "allowSorting", "pageSettings", "enableHover", "allowSelection"], ["field", "create_date", "headerText", "Date", "width", "140", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "name", "headerText", "Name", "width", "180", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "description", "headerText", "Description", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Actions", "width", "170", "textAlign", "Center", "headerTextAlign", "Center"], [1, "home-config-simple-form", "home-config-update-form", 3, "ngSubmit", "formGroup"], ["formControlName", "name", "placeholder", "Update name"], ["formControlName", "description", "placeholder", "Update description", 3, "multiline"], [1, "home-config-update-actions"], ["ejs-button", "", "type", "button", 1, "home-config-btn", "home-config-btn-secondary", 3, "click"], ["ejs-button", "", "type", "button", "aria-label", "Edit", "title", "Edit", 1, "platform-edit-action", "home-config-icon-btn", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "aria-label", "Delete", "title", "Delete", 1, "platform-delete-action", "home-config-icon-btn", "danger", 3, "click"], [1, "home-config-admin-title-row"], ["class", "home-config-status error", 4, "ngIf"], [1, "home-config-intake-grid", "home-config-intake-customizer", 3, "ngSubmit", "formGroup"], [1, "home-config-accordion-column"], [1, "home-config-accordion"], ["expanded", "true"], [1, "home-config-intake-preview"], [1, "home-config-preview-card"], [1, "home-config-preview-org"], [1, "home-config-preview-progress"], [1, "home-config-preview-body"], [1, "home-config-preview-amount"], ["value", "Enter amount", 3, "readonly"], [1, "home-config-preview-subhead"], ["value", "Name", 3, "readonly"], ["value", "Email", 3, "readonly"], [1, "home-config-preview-checkbox"], [3, "disabled"], ["ejs-button", "", "type", "button"], [1, "home-config-preview-powered"], ["src", "/assets/giveanywhere-logo.png", "alt", "GiveAnywhere"], ["ejs-button", "", "type", "button", 1, "home-config-btn", "home-config-btn-reset", 3, "click", "disabled"], [1, "home-config-status", "error"], [1, "home-config-accordion-content"], [1, "home-config-color-setting"], [1, "home-config-color-field"], ["ejs-colorpicker", "", "type", "color", "formControlName", "backgroundColor", "mode", "Palette"], [1, "home-config-color-value"], ["ejs-colorpicker", "", "type", "color", "formControlName", "primaryColor", "mode", "Palette"], ["ejs-colorpicker", "", "type", "color", "formControlName", "buttonColor", "mode", "Palette"], ["ejs-colorpicker", "", "type", "color", "formControlName", "buttonTextColor", "mode", "Palette"], [1, "home-config-checkline"], ["formControlName", "displayImage"], ["formControlName", "callToAction", "placeholder", "Call To Action"], [1, "home-config-radio-row"], ["label", "donate", "formControlName", "buttonLabel", "value", "donate"], ["label", "give", "formControlName", "buttonLabel", "value", "give"], ["label", "pay", "formControlName", "buttonLabel", "value", "pay"], ["formControlName", "recurringFrequencies", "mode", "CheckBox", "placeholder", "Recurring Frequencies", 3, "dataSource", "fields", "showDropDownIcon", "showSelectAll"], ["formControlName", "defaultFrequency", "placeholder", "Select Default", 3, "dataSource", "fields"], ["formControlName", "recommendedFrequency", "placeholder", "Select Recommended", 3, "dataSource", "fields"], ["formArrayName", "predefinedAmounts", 1, "platform-donation-amounts"], [1, "platform-donation-amount-row", 3, "formGroupName"], ["ejs-button", "", "type", "button", 3, "click"], ["formControlName", "allowCustomDonation"], ["format", "c2", "currency", "USD", "formControlName", "minimumDonationAmount", 3, "min"], ["formControlName", "amount", "format", "c2", 3, "min"], ["formControlName", "description", "placeholder", "What this donation supports"], ["ejs-button", "", "type", "button", "aria-label", "Remove donation amount", 3, "click"], ["formControlName", "payerCoverFee"], ["formControlName", "allowTrackingCode"], ["formControlName", "trackingLabel", "placeholder", "Tracking Label"], ["formControlName", "trackingCodes", "placeholder", "Enter Tracking Code"], [3, "selectedChange", "organizationId", "selected"], ["formControlName", "allowSwiftPayments"], ["formControlName", "allowAchPayment"], ["formControlName", "allowCryptoPayment"], ["formControlName", "allowPaypalCommercePaypalPayment"], ["formControlName", "allowPaypalCommerceVenmoPayment"], [1, "home-config-panel", "home-config-admin-panel", "platform-offline-contribution"], [1, "home-config-admin-card", "home-config-form-card"], [1, "home-config-simple-form", "home-config-outside-form", 3, "ngSubmit", "formGroup"], ["formControlName", "source", "placeholder", "Select the source", "popupHeight", "220px", 3, "dataSource", "fields"], ["format", "c2", "currency", "USD", "decimals", "2", "formControlName", "amount", 3, "min"], ["formControlName", "giver_name", "placeholder", "Name of the contributor"], ["formControlName", "giver_email", "placeholder", "Email of the contributor"], [1, "home-config-form-actions"], [1, "home-config-panel", "home-config-admin-panel", "platform-team-fundraising"], ["field", "name", "headerText", "Name", "width", "150", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "campaign_name", "headerText", "Campaign Association", "width", "150", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "create_date_str", "headerText", "Date Time", "width", "150", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["headerText", "Action", "width", "120", "textAlign", "Center", "headerTextAlign", "Center"], [3, "selected", "selectedItem"], [3, "header"], [3, "header", "disabled"], [3, "embedded", "memberCampaignId", "memberTeamId"], ["formControlName", "name", "placeholder", "Team name"], ["formControlName", "captain_name", "placeholder", "Team Captain"], ["formControlName", "captain_email", "placeholder", "Team Captain Email"], ["formControlName", "has_target_goal"], ["format", "c2", "currency", "USD", "formControlName", "goal_amount", 3, "min"], ["formControlName", "tagline", "placeholder", "Team Tag Line"], ["formControlName", "message", "placeholder", "Message", 3, "multiline"], ["ejs-button", "", "type", "button", "title", "Edit Team", "aria-label", "Edit", 1, "platform-edit-action", "home-config-icon-btn", 3, "click"], ["ejs-button", "", "type", "button", "title", "Open team page", "aria-label", "Open team page", 1, "home-config-icon-btn", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-globe"], [1, "home-config-community-grid", 3, "dataSource", "allowPaging", "allowSorting", "pageSettings", "enableHover", "allowSelection"], ["headerText", "Action", "width", "110", "textAlign", "Center", "headerTextAlign", "Center"], ["field", "name", "headerText", "Community", "width", "260", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "organization", "headerText", "Nonprofit Name", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "ein", "headerText", "EIN", "width", "130", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["ejs-button", "", "type", "button", 1, "home-config-btn", "home-config-btn-save", 3, "click", "disabled"], ["ejs-button", "", "type", "button", "class", "home-config-icon-btn danger", 3, "click", 4, "ngIf", "ngIfElse"], ["ejs-button", "", "type", "button", 1, "home-config-icon-btn", "danger", 3, "click"], ["aria-label", "Select community", 3, "change", "checked"], [1, "home-config-community-name", 3, "title"], ["aria-hidden", "true", 1, "home-config-info-icon"], [1, "home-config-list-toolbar", "home-config-toolbar-end"], [1, "home-config-media-grid", "home-config-web-media-grid"], ["class", "home-config-media-card", 4, "ngFor", "ngForOf"], ["class", "home-config-empty-note", 4, "ngIf"], ["formControlName", "description", "placeholder", "Video description", 3, "multiline"], ["formControlName", "name", "placeholder", "Video name"], [1, "home-config-media-card"], [1, "home-config-video-frame"], ["title", "Stories & Highlights video", "allowfullscreen", "", 3, "src", 4, "ngIf"], [1, "home-config-card-actions"], ["ejs-button", "", "type", "button", 1, "home-config-icon-btn", 3, "click"], ["title", "Stories & Highlights video", "allowfullscreen", "", 3, "src"], [1, "home-config-empty-note"], ["accept", ".jpg,.jpeg,.bmp,.gif,.png", "hidden", "", 3, "selected"], ["class", "home-config-bulletin-preview", 4, "ngIf"], [1, "home-config-bulletin-preview"], ["alt", "Community in Action image preview", 3, "src"], ["title", "Delete image", "aria-label", "Delete image", "ejs-button", "", "type", "button", 1, "home-config-btn", "home-config-btn-light", "platform-image-delete", 3, "keydown", "click"], ["alt", "Community in Action image", 3, "src"], ["title", "Delete image", "aria-label", "Delete image", "ejs-button", "", "type", "button", 1, "home-config-icon-btn", "danger", "platform-image-delete", 3, "keydown", "click"], [1, "home-config-downloads-layout"], [1, "home-config-download-list"], [1, "home-config-download-card"], ["src", "/assets/home-page-configuration/download-poster-ftr.png", "alt", ""], ["ejs-button", "", "type", "button", 1, "home-config-btn", "home-config-btn-primary", 3, "click", "disabled"], ["src", "/assets/home-page-configuration/download-qr-code.png", "alt", ""], ["src", "/assets/home-page-configuration/contactQR.png", "alt", ""], ["src", "/assets/home-page-configuration/general-fund-block.png", "alt", ""], ["src", "/assets/home-page-configuration/donate-button-download.png", "alt", ""], ["src", "/assets/home-page-configuration/donwload-html.png", "alt", ""], ["src", "/assets/home-page-configuration/download-contact.png", "alt", ""], [1, "home-config-panel", "home-config-empty"], [1, "home-config-eyebrow"], [3, "closed", "snippet"]], template: function HomePageConfigurationPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 13)(2, "div", 14)(3, "section", 15)(4, "article", 16)(5, "div", 17)(6, "div", 18)(7, "div", 19)(8, "h1", 20);
            i0.ɵɵtext(9);
            i0.ɵɵtemplate(10, HomePageConfigurationPage_span_10_Template, 2, 1, "span", 21);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "nav", 22)(12, "a", 23);
            i0.ɵɵtext(13, "Management Console");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "span", 24);
            i0.ɵɵtext(15, ">");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(16, HomePageConfigurationPage_ng_container_16_Template, 5, 0, "ng-container", 25);
            i0.ɵɵelementStart(17, "strong");
            i0.ɵɵtext(18);
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(19, "div", 18)(20, "div", 26)(21, "div", 27);
            i0.ɵɵelement(22, "img", 28)(23, "app-module-guide", 29);
            i0.ɵɵelementEnd()()()()()()();
            i0.ɵɵelementStart(24, "section", 30)(25, "div", 31)(26, "a", 32);
            i0.ɵɵtext(27, "Go Back");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(28, "button", 33);
            i0.ɵɵlistener("click", function HomePageConfigurationPage_Template_button_click_28_listener() { return ctx.openCampaignHome(); });
            i0.ɵɵtext(29, " Go To Home Page ");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(30, HomePageConfigurationPage_Conditional_30_Template, 2, 3, "p", 34);
            i0.ɵɵelementStart(31, "div", 35)(32, "aside", 36);
            i0.ɵɵtemplate(33, HomePageConfigurationPage_div_33_Template, 4, 2, "div", 37);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(34, HomePageConfigurationPage_section_34_Template, 69, 11, "section", 38)(35, HomePageConfigurationPage_section_35_Template, 23, 17, "section", 39)(36, HomePageConfigurationPage_section_36_Template, 89, 18, "section", 39)(37, HomePageConfigurationPage_section_37_Template, 21, 5, "section", 40)(38, HomePageConfigurationPage_section_38_Template, 22, 18, "section", 41)(39, HomePageConfigurationPage_section_39_Template, 22, 9, "section", 39)(40, HomePageConfigurationPage_section_40_Template, 9, 3, "section", 39)(41, HomePageConfigurationPage_section_41_Template, 11, 3, "section", 39)(42, HomePageConfigurationPage_section_42_Template, 74, 7, "section", 39)(43, HomePageConfigurationPage_ng_template_43_Template, 7, 2, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(45, HomePageConfigurationPage_Conditional_45_Template, 1, 1, "app-code-snippet-dialog", 42);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            let tmp_16_0;
            i0.ɵɵadvance(9);
            i0.ɵɵtextInterpolate1(" ", ctx.heroTitle().strong, " ");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.heroTitle().light);
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("ngIf", ctx.activeTab() !== "organization");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.breadcrumbTitle());
            i0.ɵɵadvance(12);
            i0.ɵɵconditional(ctx.activeTab() !== "organization" && ctx.statusMessage() ? 30 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngForOf", ctx.navigationSections);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "organization");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "updates");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "intake");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "outside");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "teams");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "community");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "videos");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "images");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "downloads");
            i0.ɵɵadvance(3);
            i0.ɵɵconditional((tmp_16_0 = ctx.downloadSnippet()) ? 45 : -1, tmp_16_0);
        } }, dependencies: [ModuleGuideComponent,
            IntakeBankAccountComponent,
            CodeSnippetDialogComponent,
            IndividualTeamCaptainComponent,
            TabModule, i1.TabComponent, i1.TabItemDirective, i1.TabItemsDirective, AccountWorkspaceHeaderComponent,
            CheckBoxModule, i2.CheckBoxComponent, FilePickerComponent,
            AccordionModule, i1.AccordionComponent, i1.AccordionItemDirective, i1.AccordionItemsDirective, ButtonModule, i2.ButtonComponent, ColorPickerModule, i3.ColorPickerComponent, DropDownListModule, i4.DropDownListComponent, GridModule, i5.GridComponent, i5.ColumnDirective, i5.ColumnsDirective, i5.AggregateColumnDirective, i5.AggregateColumnsDirective, MultiSelectAllModule, i4.MultiSelectComponent, NgClass,
            NgFor,
            NgIf,
            NumericTextBoxModule, i3.NumericTextBoxComponent, RadioButtonModule, i2.RadioButtonComponent, ReactiveFormsModule, i6.ɵNgNoValidate, i6.DefaultValueAccessor, i6.NgControlStatus, i6.NgControlStatusGroup, i6.FormGroupDirective, i6.FormControlName, i6.FormGroupName, i6.FormArrayName, RouterLink,
            SwitchModule, i2.SwitchComponent, TextBoxModule, i3.TextBoxComponent, SafeResourceUrlPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(HomePageConfigurationPage, [{
        type: Component,
        args: [{ selector: 'app-home-page-configuration', imports: [
                    ModuleGuideComponent,
                    IntakeBankAccountComponent,
                    CodeSnippetDialogComponent,
                    IndividualTeamCaptainComponent,
                    TabModule,
                    AccountWorkspaceHeaderComponent,
                    CheckBoxModule,
                    FilePickerComponent,
                    AccordionModule,
                    ButtonModule,
                    ColorPickerModule,
                    DropDownListModule,
                    GridModule,
                    MultiSelectAllModule,
                    NgClass,
                    NgFor,
                    NgIf,
                    NumericTextBoxModule,
                    RadioButtonModule,
                    ReactiveFormsModule,
                    RouterLink,
                    SafeResourceUrlPipe,
                    SwitchModule,
                    TextBoxModule,
                ], providers: [PageService, SortService], template: "<app-account-workspace-header />\n\n<main class=\"inside-body-content home-config-page\">\n  <div class=\"campaign-admin web-campaign-page home-config-banner\">\n    <section class=\"features-hero-section purple-block-background\">\n      <article class=\"container-new topheader-feature-relative\">\n        <div class=\"row\">\n          <div class=\"align-self-center\">\n            <div class=\"features-content position-relative\">\n              <h1 class=\"banner-title mb-4 text-white\">\n                {{ heroTitle().strong }}\n                <span class=\"light-text\" *ngIf=\"heroTitle().light\">{{ heroTitle().light }}</span>\n              </h1>\n              <nav class=\"home-config-banner-breadcrumb\" aria-label=\"Breadcrumb\">\n                <a routerLink=\"/dashboard\">Management Console</a>\n                <span aria-hidden=\"true\">&gt;</span>\n                <ng-container *ngIf=\"activeTab() !== 'organization'\">\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"home-config-breadcrumb-link\"\n                    (click)=\"selectTab('organization')\"\n                  >\n                    Home Page\n                  </button>\n                  <span aria-hidden=\"true\">&gt;</span>\n                </ng-container>\n                <strong>{{ breadcrumbTitle() }}</strong>\n              </nav>\n            </div>\n          </div>\n          <div class=\"align-self-center\">\n            <div\n              class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n            >\n              <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n                <img\n                  src=\"/assets/management-console/white.webp\"\n                  alt=\"\"\n                  aria-hidden=\"true\"\n                  class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image\"\n                />\n                <app-module-guide module=\"home\" />\n              </div>\n            </div>\n          </div>\n        </div>\n      </article>\n    </section>\n  </div>\n\n  <section class=\"home-config-workspace web-home-config-workspace\">\n    <div class=\"home-config-actions\">\n      <a\n        ejs-button\n        routerLink=\"/dashboard\"\n        class=\"ga-back-button home-config-btn home-config-btn-light\"\n        >Go Back</a\n      >\n      <button\n        ejs-button\n        type=\"button\"\n        class=\"home-config-btn home-config-btn-primary\"\n        (click)=\"openCampaignHome()\"\n      >\n        Go To Home Page\n      </button>\n    </div>\n\n    @if (activeTab() !== 'organization' && statusMessage()) {\n      <p\n        class=\"home-config-status\"\n        [ngClass]=\"statusKind()\"\n        [attr.role]=\"statusKind() === 'error' ? 'alert' : 'status'\"\n      >\n        {{ statusMessage() }}\n      </p>\n    }\n    <div class=\"home-config-grid\">\n      <aside class=\"home-config-tabs\" aria-label=\"Home Page Configuration sections\">\n        <div *ngFor=\"let section of navigationSections\" class=\"home-config-tab-section\">\n          <h2>{{ section.heading }}</h2>\n          <ng-container *ngFor=\"let item of section.items\">\n            <button\n              ejs-button\n              *ngIf=\"isTab(item); else navigationGroup\"\n              type=\"button\"\n              class=\"home-config-tab-button\"\n              [ngClass]=\"{ active: activeTab() === item.id }\"\n              (click)=\"selectTab(item.id)\"\n            >\n              <img [src]=\"item.icon\" alt=\"\" aria-hidden=\"true\" />\n              <strong>{{ item.label }}</strong>\n            </button>\n            <ng-template #navigationGroup>\n              <div class=\"home-config-tab-group\" [ngClass]=\"{ expanded: isGroupExpanded(item) }\">\n                <button\n                  ejs-button\n                  type=\"button\"\n                  class=\"home-config-tab-button home-config-tab-parent\"\n                  [attr.aria-expanded]=\"isGroupExpanded(item)\"\n                  (click)=\"toggleNavigationGroup(item)\"\n                >\n                  <img [src]=\"item.icon\" alt=\"\" aria-hidden=\"true\" />\n                  <strong>{{ item.label }}</strong>\n                  <span aria-hidden=\"true\"></span>\n                </button>\n                <div class=\"home-config-tab-children\" *ngIf=\"isGroupExpanded(item)\">\n                  <button\n                    ejs-button\n                    *ngFor=\"let child of groupChildren(item)\"\n                    type=\"button\"\n                    class=\"home-config-tab-button home-config-tab-child\"\n                    [ngClass]=\"{ active: activeTab() === child.id }\"\n                    (click)=\"selectTab(child.id)\"\n                  >\n                    <img [src]=\"child.icon\" alt=\"\" aria-hidden=\"true\" />\n                    <strong>{{ child.label }}</strong>\n                  </button>\n                </div>\n              </div>\n            </ng-template>\n          </ng-container>\n        </div>\n      </aside>\n\n      <section class=\"home-config-panel\" *ngIf=\"activeTab() === 'organization'\">\n        <form\n          [formGroup]=\"form\"\n          (ngSubmit)=\"save()\"\n          class=\"home-config-form platform-information-grid channel-information-grid\"\n        >\n          <section\n            class=\"platform-information-section platform-information-details\"\n            aria-label=\"Home Page Details\"\n          >\n            <h2>Home Page Details</h2>\n            <label>\n              Display Name\n              <ejs-textbox formControlName=\"displayName\" placeholder=\"Display Name\"></ejs-textbox>\n            </label>\n\n            <label>\n              Tagline\n              <ejs-textbox formControlName=\"tagLine\" placeholder=\"Tag Line\"></ejs-textbox>\n            </label>\n\n            <label class=\"home-config-full platform-information-description\">\n              Description\n              <ejs-textbox\n                [multiline]=\"true\"\n                formControlName=\"description\"\n                placeholder=\"Describe Your Organization\"\n              ></ejs-textbox>\n            </label>\n          </section>\n          <section class=\"platform-information-section\" aria-label=\"Media &amp; Visibility\">\n            <h2>Media &amp; Visibility</h2>\n            <label>\n              Introduction Video\n              <ejs-textbox\n                formControlName=\"videoUrl\"\n                placeholder=\"YouTube Video Link\"\n              ></ejs-textbox>\n            </label>\n            <div class=\"home-config-upload\">\n              <div class=\"home-config-upload-header\">\n                <label for=\"org-main-image\">Image</label>\n              </div>\n              <div class=\"platform-image-control\">\n                <button\n                  ejs-button\n                  type=\"button\"\n                  class=\"home-config-preview\"\n                  (click)=\"orgImageInput.click()\"\n                  (keydown.enter)=\"orgImageInput.click()\"\n                >\n                  <img\n                    *ngIf=\"imagePreview(); else imagePlaceholder\"\n                    [src]=\"imagePreview()\"\n                    alt=\"Main organization preview\"\n                  />\n                  <ng-template #imagePlaceholder>\n                    <span class=\"home-config-upload-placeholder\">\n                      <img\n                        src=\"/assets/home-page-configuration/upload_img.svg\"\n                        alt=\"\"\n                        aria-hidden=\"true\"\n                      />\n                      Upload image or Drag image here\n                    </span>\n                  </ng-template></button\n                ><button\n                  (keydown)=\"$event.stopPropagation()\"\n                  class=\"platform-image-delete\"\n                  ejs-button\n                  type=\"button\"\n                  *ngIf=\"imagePreview()\"\n                  (click)=\"$event.stopPropagation(); removeImage()\"\n                  title=\"Remove image\"\n                  aria-label=\"Remove main organization image\"\n                >\n                  <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                </button>\n              </div>\n              <app-file-picker\n                #orgImageInput\n                id=\"org-main-image\"\n                accept=\".jpg,.jpeg,.bmp,.gif,.png\"\n                hidden\n                (selected)=\"selectFile($event, 'image')\"\n              ></app-file-picker>\n            </div>\n\n            <div class=\"home-config-upload\">\n              <div class=\"home-config-upload-header\">\n                <label for=\"org-logo-image\">Logo</label>\n              </div>\n              <div class=\"platform-image-control\">\n                <button\n                  ejs-button\n                  type=\"button\"\n                  class=\"home-config-preview logo-preview\"\n                  (click)=\"orgLogoInput.click()\"\n                  (keydown.enter)=\"orgLogoInput.click()\"\n                >\n                  <img\n                    *ngIf=\"logoPreview(); else logoPlaceholder\"\n                    [src]=\"logoPreview()\"\n                    alt=\"Organization logo preview\"\n                  />\n                  <ng-template #logoPlaceholder>\n                    <span class=\"home-config-upload-placeholder\">\n                      <img\n                        src=\"/assets/home-page-configuration/upload_img.svg\"\n                        alt=\"\"\n                        aria-hidden=\"true\"\n                      />\n                      Upload image or Drag image here\n                    </span>\n                  </ng-template></button\n                ><button\n                  (keydown)=\"$event.stopPropagation()\"\n                  class=\"platform-image-delete\"\n                  ejs-button\n                  type=\"button\"\n                  *ngIf=\"logoPreview()\"\n                  (click)=\"$event.stopPropagation(); removeLogo()\"\n                  title=\"Remove logo\"\n                  aria-label=\"Remove organization logo\"\n                >\n                  <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                </button>\n              </div>\n              <app-file-picker\n                #orgLogoInput\n                id=\"org-logo-image\"\n                accept=\".jpg,.jpeg,.bmp,.gif,.png\"\n                hidden\n                (selected)=\"selectFile($event, 'logo')\"\n              ></app-file-picker>\n            </div>\n\n            <fieldset formGroupName=\"callToActionButtons\" class=\"home-config-cta\">\n              <legend>Call To Action Buttons</legend>\n              <label>\n                <span>Give Now</span>\n                <ejs-switch formControlName=\"giveNow\"></ejs-switch>\n              </label>\n              <label>\n                <span>Recurring Donation</span>\n                <ejs-switch formControlName=\"recurringDonation\"></ejs-switch>\n              </label>\n              <label>\n                <span>Pledge Future Donation</span>\n                <ejs-switch formControlName=\"pledgeFutureDonation\"></ejs-switch>\n              </label>\n              <label>\n                <span>Sponsor</span>\n                <ejs-switch formControlName=\"sponsor\"></ejs-switch>\n              </label>\n              <p>Turn off all buttons if you want donors to use the QR code only.</p>\n            </fieldset>\n          </section>\n\n          <div class=\"home-config-submit\">\n            <span *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusKind()\">{{\n              statusMessage()\n            }}</span>\n            <button\n              ejs-button\n              type=\"submit\"\n              class=\"home-config-btn home-config-btn-save\"\n              [disabled]=\"form.invalid || isSaving()\"\n            >\n              {{ isSaving() ? 'Saving...' : 'Save' }}\n            </button>\n          </div>\n        </form>\n      </section>\n\n      <section class=\"home-config-panel home-config-admin-panel\" *ngIf=\"activeTab() === 'updates'\">\n        <div class=\"home-config-admin-card\">\n          <div class=\"home-config-list-toolbar\">\n            <label class=\"web-search-box\">\n              <span class=\"sr-only\">Search organization updates</span>\n              <ejs-textbox\n                type=\"text\"\n                placeholder=\"Search...\"\n                [value]=\"updateSearch()\"\n                (input)=\"onUpdateSearch($any($event.event))\"\n                [showClearButton]=\"true\"\n              ></ejs-textbox>\n              <span aria-hidden=\"true\"></span>\n            </label>\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"home-config-btn home-config-btn-primary\"\n              (click)=\"toggleUpdateForm()\"\n            >\n              {{ showUpdateForm() ? 'Close' : 'Add Updates' }}\n            </button>\n          </div>\n\n          <form\n            *ngIf=\"showUpdateForm()\"\n            [formGroup]=\"updateForm\"\n            (ngSubmit)=\"saveUpdate()\"\n            class=\"home-config-simple-form home-config-update-form\"\n          >\n            <label>\n              Name\n              <ejs-textbox formControlName=\"name\" placeholder=\"Update name\"></ejs-textbox>\n            </label>\n            <label>\n              Description\n              <ejs-textbox\n                [multiline]=\"true\"\n                formControlName=\"description\"\n                placeholder=\"Update description\"\n              ></ejs-textbox>\n            </label>\n            <div class=\"home-config-update-actions\">\n              <button\n                ejs-button\n                class=\"home-config-btn home-config-btn-save\"\n                type=\"submit\"\n                [disabled]=\"updateForm.invalid || isSaving()\"\n              >\n                {{ isSaving() ? 'Saving\u2026' : editingUpdateId() ? 'Update' : 'Save Update' }}\n              </button>\n              <button\n                ejs-button\n                class=\"home-config-btn home-config-btn-secondary\"\n                type=\"button\"\n                (click)=\"toggleUpdateForm()\"\n              >\n                Cancel\n              </button>\n            </div>\n          </form>\n\n          <div class=\"home-config-table-wrap home-config-data-grid\">\n            <ejs-grid\n              #platformDateGrid1\n              [sortSettings]=\"{ columns: [{ field: 'create_date', direction: 'Descending' }] }\"\n              class=\"home-config-web-table-grid\"\n              [dataSource]=\"filteredUpdates()\"\n              [allowPaging]=\"true\"\n              [allowSorting]=\"true\"\n              [pageSettings]=\"updatesPageSettings\"\n              [enableHover]=\"false\"\n              [allowSelection]=\"false\"\n            >\n              <e-columns>\n                <e-column\n                  [sortComparer]=\"compareGridDates(platformDateGrid1, 'create_date')\"\n                  field=\"create_date\"\n                  headerText=\"Date\"\n                  width=\"140\"\n                  textAlign=\"Left\"\n                  headerTextAlign=\"Left\"\n                >\n                  <ng-template #template let-data>{{ formatDate(data.create_date) }}</ng-template>\n                </e-column>\n                <e-column\n                  field=\"name\"\n                  headerText=\"Name\"\n                  width=\"180\"\n                  clipMode=\"EllipsisWithTooltip\"\n                  textAlign=\"Left\"\n                  headerTextAlign=\"Left\"\n                ></e-column>\n                <e-column\n                  field=\"description\"\n                  headerText=\"Description\"\n                  clipMode=\"EllipsisWithTooltip\"\n                  textAlign=\"Left\"\n                  headerTextAlign=\"Left\"\n                ></e-column>\n                <e-column\n                  headerText=\"Actions\"\n                  width=\"170\"\n                  textAlign=\"Center\"\n                  headerTextAlign=\"Center\"\n                >\n                  <ng-template #template let-data>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"platform-edit-action home-config-icon-btn\"\n                      (click)=\"editUpdate(data)\"\n                      aria-label=\"Edit\"\n                      title=\"Edit\"\n                    >\n                      <i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i>\n                    </button>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"platform-delete-action home-config-icon-btn danger\"\n                      (click)=\"deleteUpdate(data)\"\n                      aria-label=\"Delete\"\n                      title=\"Delete\"\n                    >\n                      <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                    </button>\n                  </ng-template>\n                </e-column>\n              </e-columns>\n            </ejs-grid>\n          </div>\n        </div>\n      </section>\n\n      <section class=\"home-config-panel home-config-admin-panel\" *ngIf=\"activeTab() === 'intake'\">\n        <div class=\"home-config-admin-card\">\n          <div class=\"home-config-admin-title-row\">\n            <h2>Donation Intake</h2>\n            <span *ngIf=\"!qrcodeId()\" class=\"home-config-status error\">No selected campaign</span>\n          </div>\n          <form\n            [formGroup]=\"intakeForm\"\n            (ngSubmit)=\"saveIntake()\"\n            class=\"home-config-intake-grid home-config-intake-customizer\"\n          >\n            <div class=\"home-config-accordion-column\">\n              <ejs-accordion class=\"home-config-accordion\">\n                <e-accordionitems>\n                  <e-accordionitem expanded=\"true\">\n                    <ng-template #header><div>Color</div></ng-template>\n                    <ng-template #content>\n                      <div class=\"home-config-accordion-content\">\n                        <div class=\"home-config-color-setting\">\n                          <label>Background Color</label>\n                          <div class=\"home-config-color-field\">\n                            <input\n                              ejs-colorpicker\n                              type=\"color\"\n                              formControlName=\"backgroundColor\"\n                              mode=\"Palette\"\n                            />\n                            <span class=\"home-config-color-value\">{{\n                              intakeForm.controls.backgroundColor.value\n                            }}</span>\n                          </div>\n                          <p>Note: Affects the background.</p>\n                        </div>\n                        <div class=\"home-config-color-setting\">\n                          <label>Primary Color</label>\n                          <div class=\"home-config-color-field\">\n                            <input\n                              ejs-colorpicker\n                              type=\"color\"\n                              formControlName=\"primaryColor\"\n                              mode=\"Palette\"\n                            />\n                            <span class=\"home-config-color-value\">{{\n                              intakeForm.controls.primaryColor.value\n                            }}</span>\n                          </div>\n                          <p>Note: Affects the header and interactive elements.</p>\n                        </div>\n                        <div class=\"home-config-color-setting\">\n                          <label>Button Color</label>\n                          <div class=\"home-config-color-field\">\n                            <input\n                              ejs-colorpicker\n                              type=\"color\"\n                              formControlName=\"buttonColor\"\n                              mode=\"Palette\"\n                            />\n                            <span class=\"home-config-color-value\">{{\n                              intakeForm.controls.buttonColor.value\n                            }}</span>\n                          </div>\n                          <p>Note: Affects the buttons on your form.</p>\n                        </div>\n                        <div class=\"home-config-color-setting\">\n                          <label>Button Text Color</label>\n                          <div class=\"home-config-color-field\">\n                            <input\n                              ejs-colorpicker\n                              type=\"color\"\n                              formControlName=\"buttonTextColor\"\n                              mode=\"Palette\"\n                            />\n                            <span class=\"home-config-color-value\">{{\n                              intakeForm.controls.buttonTextColor.value\n                            }}</span>\n                          </div>\n                          <p>Note: Affects the buttons on your form.</p>\n                        </div>\n                      </div>\n                    </ng-template>\n                  </e-accordionitem>\n                  <e-accordionitem>\n                    <ng-template #header><div>Layout</div></ng-template>\n                    <ng-template #content>\n                      <div class=\"home-config-accordion-content\">\n                        <label class=\"home-config-checkline\"\n                          ><span>Display Campaign Image</span\n                          ><ejs-switch formControlName=\"displayImage\"></ejs-switch\n                        ></label>\n                        <label\n                          >Call To Action\n                          <ejs-textbox\n                            formControlName=\"callToAction\"\n                            placeholder=\"Call To Action\"\n                          ></ejs-textbox\n                        ></label>\n                        <div>\n                          <label>Change \"Donate\" labels to:</label>\n                          <div class=\"home-config-radio-row\">\n                            <ejs-radiobutton\n                              label=\"donate\"\n                              formControlName=\"buttonLabel\"\n                              value=\"donate\"\n                            ></ejs-radiobutton>\n                            <ejs-radiobutton\n                              label=\"give\"\n                              formControlName=\"buttonLabel\"\n                              value=\"give\"\n                            ></ejs-radiobutton>\n                            <ejs-radiobutton\n                              label=\"pay\"\n                              formControlName=\"buttonLabel\"\n                              value=\"pay\"\n                            ></ejs-radiobutton>\n                          </div>\n                        </div>\n                      </div>\n                    </ng-template>\n                  </e-accordionitem>\n                  <e-accordionitem>\n                    <ng-template #header><div>Intervals</div></ng-template>\n                    <ng-template #content>\n                      <div class=\"home-config-accordion-content\">\n                        <label>\n                          Donation Intervals\n                          <ejs-multiselect\n                            [dataSource]=\"recurringFrequencies\"\n                            [fields]=\"recurringFrequencyFields\"\n                            formControlName=\"recurringFrequencies\"\n                            mode=\"CheckBox\"\n                            [showDropDownIcon]=\"true\"\n                            [showSelectAll]=\"true\"\n                            placeholder=\"Recurring Frequencies\"\n                          ></ejs-multiselect>\n                        </label>\n                        <label>\n                          Set as Default\n                          <ejs-dropdownlist\n                            [dataSource]=\"recurringFrequencies\"\n                            [fields]=\"recurringFrequencyFields\"\n                            formControlName=\"defaultFrequency\"\n                            placeholder=\"Select Default\"\n                          ></ejs-dropdownlist>\n                        </label>\n                        <label>\n                          Recommended Interval\n                          <ejs-dropdownlist\n                            [dataSource]=\"recommendedFrequencies\"\n                            [fields]=\"recurringFrequencyFields\"\n                            formControlName=\"recommendedFrequency\"\n                            placeholder=\"Select Recommended\"\n                          ></ejs-dropdownlist>\n                        </label>\n                      </div>\n                    </ng-template>\n                  </e-accordionitem>\n                  <e-accordionitem>\n                    <ng-template #header><div>Amounts</div></ng-template>\n                    <ng-template #content>\n                      <div class=\"home-config-accordion-content\">\n                        <div formArrayName=\"predefinedAmounts\" class=\"platform-donation-amounts\">\n                          <h4>Predefined Amounts</h4>\n                          @for (\n                            amount of intakeForm.controls.predefinedAmounts.controls;\n                            track amount;\n                            let index = $index\n                          ) {\n                            <div [formGroupName]=\"index\" class=\"platform-donation-amount-row\">\n                              <label\n                                >Amount\n                                <ejs-numerictextbox\n                                  formControlName=\"amount\"\n                                  [min]=\"1\"\n                                  format=\"c2\"\n                                ></ejs-numerictextbox\n                              ></label>\n                              <label\n                                >Description\n                                <ejs-textbox\n                                  formControlName=\"description\"\n                                  placeholder=\"What this donation supports\"\n                                ></ejs-textbox\n                              ></label>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                (click)=\"removeDonationAmount(index)\"\n                                aria-label=\"Remove donation amount\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          }\n                          <button ejs-button type=\"button\" (click)=\"addDonationAmount()\">\n                            Add Amount\n                          </button>\n                        </div>\n                        <label class=\"home-config-checkline\"\n                          ><span>Allow Custom Donation</span\n                          ><ejs-switch formControlName=\"allowCustomDonation\"></ejs-switch\n                        ></label>\n                        <label\n                          >Minimum Donation Amount\n                          <ejs-numerictextbox\n                            format=\"c2\"\n                            currency=\"USD\"\n                            [min]=\"1\"\n                            formControlName=\"minimumDonationAmount\"\n                          ></ejs-numerictextbox\n                        ></label>\n                      </div>\n                    </ng-template>\n                  </e-accordionitem>\n                  <e-accordionitem>\n                    <ng-template #header><div>Payments</div></ng-template>\n                    <ng-template #content>\n                      <div class=\"home-config-accordion-content\">\n                        <label class=\"home-config-checkline\"\n                          ><span>Donors cover fees</span\n                          ><ejs-switch formControlName=\"payerCoverFee\"></ejs-switch\n                        ></label>\n                        <label class=\"home-config-checkline\"\n                          ><span>Allow to Use Tracking Code</span\n                          ><ejs-switch formControlName=\"allowTrackingCode\"></ejs-switch\n                        ></label>\n                        <label *ngIf=\"intakeForm.controls.allowTrackingCode.value\"\n                          >Tracking Label\n                          <ejs-textbox\n                            formControlName=\"trackingLabel\"\n                            placeholder=\"Tracking Label\"\n                          ></ejs-textbox\n                        ></label>\n                        <label *ngIf=\"intakeForm.controls.allowTrackingCode.value\"\n                          >Tracking Code\n                          <ejs-textbox\n                            formControlName=\"trackingCodes\"\n                            placeholder=\"Enter Tracking Code\"\n                          ></ejs-textbox\n                        ></label>\n                      </div>\n                    </ng-template>\n                  </e-accordionitem>\n                  <e-accordionitem>\n                    <ng-template #header><div>Bank Account</div></ng-template>\n                    <ng-template #content>\n                      <div class=\"home-config-accordion-content\">\n                        <app-intake-bank-account\n                          [organizationId]=\"organizationId()\"\n                          [selected]=\"intakeBankAccount()\"\n                          (selectedChange)=\"intakeBankAccount.set($event)\"\n                        />\n                      </div>\n                    </ng-template>\n                  </e-accordionitem>\n                  <e-accordionitem>\n                    <ng-template #header><div>Payment Methods</div></ng-template>\n                    <ng-template #content>\n                      <div class=\"home-config-accordion-content\">\n                        <label class=\"home-config-checkline\"\n                          ><span>Google and Apple Pay</span\n                          ><ejs-switch formControlName=\"allowSwiftPayments\"></ejs-switch\n                        ></label>\n                        <label class=\"home-config-checkline\"\n                          ><span>Ach (US Bank Account)</span\n                          ><ejs-switch formControlName=\"allowAchPayment\"></ejs-switch\n                        ></label>\n                        <label class=\"home-config-checkline\"\n                          ><span>Crypto - Stablecoin</span\n                          ><ejs-switch formControlName=\"allowCryptoPayment\"></ejs-switch\n                        ></label>\n                        <label class=\"home-config-checkline\"\n                          ><span>Allow PayPal Commerce PayPal</span\n                          ><ejs-switch\n                            formControlName=\"allowPaypalCommercePaypalPayment\"\n                          ></ejs-switch\n                        ></label>\n                        <label class=\"home-config-checkline\"\n                          ><span>Allow PayPal Commerce Venmo</span\n                          ><ejs-switch\n                            formControlName=\"allowPaypalCommerceVenmoPayment\"\n                          ></ejs-switch\n                        ></label>\n                      </div>\n                    </ng-template>\n                  </e-accordionitem>\n                </e-accordionitems>\n              </ejs-accordion>\n            </div>\n            <div\n              class=\"home-config-intake-preview\"\n              [style.background]=\"intakeForm.controls.backgroundColor.value\"\n            >\n              <div class=\"home-config-preview-card\">\n                <div class=\"home-config-preview-org\">\n                  {{ session()?.username || 'joe-orgtest555' }}\n                </div>\n                <div\n                  class=\"home-config-preview-progress\"\n                  [style.background]=\"intakeForm.controls.primaryColor.value\"\n                >\n                  <span>Contact Info &amp; Amount Frequency</span>\n                  <strong>1 / 2</strong>\n                </div>\n                <div class=\"home-config-preview-body\">\n                  <h3>\n                    {{\n                      intakeForm.controls.callToAction.value ||\n                        'Enter Donation\n                    Amount'\n                    }}\n                  </h3>\n                  <p><strong>i</strong> You can log in to edit your recurring donation any time.</p>\n                  <label class=\"home-config-preview-amount\"\n                    ><span>$</span><ejs-textbox value=\"Enter amount\" [readonly]=\"true\"\n                  /></label>\n                  <div class=\"home-config-preview-subhead\">\n                    <h4>Contact &amp; Account Details</h4>\n                    <span>Login</span>\n                  </div>\n                  <label>Name:<ejs-textbox value=\"Name\" [readonly]=\"true\" /></label>\n                  <label>Email:<ejs-textbox value=\"Email\" [readonly]=\"true\" /></label>\n                  <label class=\"home-config-preview-checkbox\"\n                    ><ejs-checkbox [disabled]=\"true\"></ejs-checkbox> I want to create an account to\n                    manage my donations.</label\n                  >\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    [style.background]=\"intakeForm.controls.buttonColor.value\"\n                    [style.color]=\"intakeForm.controls.buttonTextColor.value\"\n                  >\n                    CONTINUE TO PAYMENT\n                  </button>\n                </div>\n              </div>\n              <div class=\"home-config-preview-powered\">\n                Powered By |\n                <img src=\"/assets/giveanywhere-logo.png\" alt=\"GiveAnywhere\" />\n              </div>\n            </div>\n            <div class=\"home-config-submit\">\n              <button\n                ejs-button\n                class=\"home-config-btn home-config-btn-save\"\n                type=\"submit\"\n                [disabled]=\"!qrcodeId() || intakeForm.invalid || isSaving()\"\n              >\n                Save And Preview\n              </button>\n              <button\n                ejs-button\n                class=\"home-config-btn home-config-btn-reset\"\n                type=\"button\"\n                (click)=\"resetIntakeDefaults()\"\n                [disabled]=\"isSaving()\"\n              >\n                Reset To Default\n              </button>\n            </div>\n          </form>\n        </div>\n      </section>\n\n      <section\n        class=\"home-config-panel home-config-admin-panel platform-offline-contribution\"\n        *ngIf=\"activeTab() === 'outside'\"\n      >\n        <div class=\"home-config-admin-card home-config-form-card\">\n          <div class=\"home-config-admin-title-row\">\n            <h2>Offline Contribution</h2>\n          </div>\n          <form\n            [formGroup]=\"contributionForm\"\n            (ngSubmit)=\"saveContribution()\"\n            class=\"home-config-simple-form home-config-outside-form\"\n          >\n            <label>\n              Source\n              <ejs-dropdownlist\n                [dataSource]=\"outsideContributionSources\"\n                [fields]=\"selectFields\"\n                formControlName=\"source\"\n                placeholder=\"Select the source\"\n                popupHeight=\"220px\"\n              ></ejs-dropdownlist>\n            </label>\n            <label\n              >Amount\n              <ejs-numerictextbox\n                format=\"c2\"\n                currency=\"USD\"\n                decimals=\"2\"\n                [min]=\"0.01\"\n                formControlName=\"amount\"\n              ></ejs-numerictextbox\n            ></label>\n            <label\n              >Name\n              <ejs-textbox\n                formControlName=\"giver_name\"\n                placeholder=\"Name of the contributor\"\n              ></ejs-textbox\n            ></label>\n            <label\n              >Email\n              <ejs-textbox\n                formControlName=\"giver_email\"\n                placeholder=\"Email of the contributor\"\n              ></ejs-textbox\n            ></label>\n            <div class=\"home-config-form-actions\">\n              <button\n                ejs-button\n                class=\"home-config-btn home-config-btn-save\"\n                type=\"submit\"\n                [disabled]=\"!qrcodeId() || contributionForm.invalid || isSaving()\"\n              >\n                Submit\n              </button>\n            </div>\n          </form>\n        </div>\n      </section>\n\n      <section\n        class=\"home-config-panel home-config-admin-panel platform-team-fundraising\"\n        *ngIf=\"activeTab() === 'teams'\"\n      >\n        <div class=\"home-config-admin-card\">\n          <div class=\"home-config-list-toolbar\">\n            <label class=\"web-search-box\">\n              <span class=\"sr-only\">Search teams</span>\n              <ejs-textbox\n                type=\"text\"\n                placeholder=\"Search...\"\n                [value]=\"teamSearch()\"\n                (input)=\"onTeamSearch($any($event.event))\"\n                [showClearButton]=\"true\"\n              ></ejs-textbox>\n              <span aria-hidden=\"true\"></span>\n            </label>\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"home-config-btn home-config-btn-primary\"\n              (click)=\"showTeamForm.set(!showTeamForm())\"\n            >\n              {{ showTeamForm() ? 'Close' : 'Add Team' }}\n            </button>\n          </div>\n          @if (showTeamForm()) {\n            <ejs-tab\n              [selectedItem]=\"teamEditorTab()\"\n              (selected)=\"teamEditorTab.set($event.selectedIndex)\"\n            >\n              <e-tabitems>\n                <e-tabitem [header]=\"{ text: 'Information', iconCss: 'bi bi-info-circle' }\" />\n                <e-tabitem\n                  [header]=\"{ text: 'Manage Members', iconCss: 'bi bi-people' }\"\n                  [disabled]=\"!editingTeamId().trim() || !qrcodeId().trim()\"\n                />\n              </e-tabitems>\n            </ejs-tab>\n            @if (teamEditorTab() === 1 && editingTeamId().trim() && qrcodeId().trim()) {\n              <app-individual-team-captain\n                [embedded]=\"true\"\n                [memberCampaignId]=\"qrcodeId()\"\n                [memberTeamId]=\"editingTeamId()\"\n              />\n              <button ejs-button type=\"button\" (click)=\"cancelTeamEdit()\">Back to Teams</button>\n            }\n          }\n          <form\n            *ngIf=\"showTeamForm() && teamEditorTab() === 0\"\n            [formGroup]=\"teamForm\"\n            (ngSubmit)=\"saveTeam()\"\n            class=\"home-config-simple-form home-config-update-form\"\n          >\n            <label\n              >Team Name <ejs-textbox formControlName=\"name\" placeholder=\"Team name\"></ejs-textbox\n            ></label>\n            <label\n              >Team Captain\n              <ejs-textbox formControlName=\"captain_name\" placeholder=\"Team Captain\"></ejs-textbox\n            ></label>\n            <label\n              >Team Captain Email\n              <ejs-textbox\n                formControlName=\"captain_email\"\n                placeholder=\"Team Captain Email\"\n              ></ejs-textbox\n            ></label>\n            <label class=\"home-config-checkline\"\n              ><span>Target Goal</span><ejs-switch formControlName=\"has_target_goal\"></ejs-switch\n            ></label>\n            <label\n              >Goal Amount\n              <ejs-numerictextbox\n                format=\"c2\"\n                currency=\"USD\"\n                [min]=\"0\"\n                formControlName=\"goal_amount\"\n              ></ejs-numerictextbox\n            ></label>\n            <label\n              >Team Tag Line\n              <ejs-textbox formControlName=\"tagline\" placeholder=\"Team Tag Line\"></ejs-textbox\n            ></label>\n            <label\n              >Team Message\n              <ejs-textbox\n                [multiline]=\"true\"\n                formControlName=\"message\"\n                placeholder=\"Message\"\n              ></ejs-textbox\n            ></label>\n            <div class=\"home-config-update-actions\">\n              <button\n                ejs-button\n                class=\"home-config-btn home-config-btn-save\"\n                type=\"submit\"\n                [disabled]=\"\n                  !qrcodeId() || teamForm.invalid || isSaving() || teamLoading() || teamLoadFailed()\n                \"\n              >\n                Save Team\n              </button>\n              <button\n                ejs-button\n                class=\"home-config-btn home-config-btn-secondary\"\n                type=\"button\"\n                (click)=\"cancelTeamEdit()\"\n              >\n                Cancel\n              </button>\n            </div>\n          </form>\n          <div class=\"home-config-table-wrap home-config-data-grid\">\n            <ejs-grid\n              #platformDateGrid2\n              [sortSettings]=\"{ columns: [{ field: 'create_date_str', direction: 'Descending' }] }\"\n              class=\"home-config-web-table-grid\"\n              [dataSource]=\"filteredTeams()\"\n              [allowPaging]=\"true\"\n              [allowSorting]=\"true\"\n              [pageSettings]=\"communityPageSettings\"\n              [enableHover]=\"false\"\n              [allowSelection]=\"false\"\n            >\n              <e-columns>\n                <e-column\n                  field=\"name\"\n                  headerText=\"Name\"\n                  width=\"150\"\n                  clipMode=\"EllipsisWithTooltip\"\n                  textAlign=\"Left\"\n                  headerTextAlign=\"Left\"\n                ></e-column>\n                <e-column\n                  field=\"campaign_name\"\n                  headerText=\"Campaign Association\"\n                  width=\"150\"\n                  clipMode=\"EllipsisWithTooltip\"\n                  textAlign=\"Left\"\n                  headerTextAlign=\"Left\"\n                ></e-column>\n                <e-column\n                  [sortComparer]=\"compareGridDates(platformDateGrid2, 'create_date_str')\"\n                  field=\"create_date_str\"\n                  headerText=\"Date Time\"\n                  width=\"150\"\n                  clipMode=\"EllipsisWithTooltip\"\n                  textAlign=\"Left\"\n                  headerTextAlign=\"Left\"\n                ></e-column>\n                <e-column\n                  headerText=\"Action\"\n                  width=\"120\"\n                  textAlign=\"Center\"\n                  headerTextAlign=\"Center\"\n                >\n                  <ng-template #template let-data>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"platform-edit-action home-config-icon-btn\"\n                      title=\"Edit Team\"\n                      (click)=\"editTeam(data)\"\n                      aria-label=\"Edit\"\n                    >\n                      <i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i>\n                    </button>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"platform-delete-action home-config-icon-btn danger\"\n                      (click)=\"deleteTeam(data)\"\n                      aria-label=\"Delete\"\n                      title=\"Delete\"\n                    >\n                      <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                    </button>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"home-config-icon-btn\"\n                      title=\"Open team page\"\n                      aria-label=\"Open team page\"\n                      (click)=\"openTeamHome(data)\"\n                    >\n                      <i class=\"bi bi-globe\" aria-hidden=\"true\"></i>\n                    </button>\n                  </ng-template>\n                </e-column>\n              </e-columns>\n            </ejs-grid>\n          </div>\n        </div>\n      </section>\n\n      <section\n        class=\"home-config-panel home-config-admin-panel\"\n        *ngIf=\"activeTab() === 'community'\"\n      >\n        <div class=\"home-config-admin-card\">\n          <div class=\"home-config-list-toolbar\">\n            <label class=\"web-search-box\">\n              <span class=\"sr-only\">Search communities</span>\n              <ejs-textbox\n                type=\"text\"\n                placeholder=\"Search...\"\n                [value]=\"communitySearch()\"\n                (input)=\"onCommunitySearch($any($event.event))\"\n                [showClearButton]=\"true\"\n              ></ejs-textbox>\n              <span aria-hidden=\"true\"></span>\n            </label>\n          </div>\n          <div class=\"home-config-table-wrap home-config-data-grid\">\n            <ejs-grid\n              class=\"home-config-community-grid\"\n              [dataSource]=\"filteredCommunityRows()\"\n              [allowPaging]=\"true\"\n              [allowSorting]=\"true\"\n              [pageSettings]=\"communityPageSettings\"\n              [enableHover]=\"false\"\n              [allowSelection]=\"false\"\n            >\n              <e-columns>\n                <e-column\n                  headerText=\"Action\"\n                  width=\"110\"\n                  textAlign=\"Center\"\n                  headerTextAlign=\"Center\"\n                >\n                  <ng-template #template let-data>\n                    <button\n                      *ngIf=\"isCommunityJoined(data); else joinCommunityCheck\"\n                      ejs-button\n                      type=\"button\"\n                      class=\"home-config-icon-btn danger\"\n                      (click)=\"optOutCommunity(data)\"\n                    >\n                      Opt Out\n                    </button>\n                    <ng-template #joinCommunityCheck>\n                      <ejs-checkbox\n                        [checked]=\"isCommunitySelected(data)\"\n                        (change)=\"toggleCommunitySelection(data, $event.checked === true)\"\n                        aria-label=\"Select community\"\n                      ></ejs-checkbox>\n                    </ng-template>\n                  </ng-template>\n                </e-column>\n                <e-column\n                  field=\"name\"\n                  headerText=\"Community\"\n                  width=\"260\"\n                  clipMode=\"EllipsisWithTooltip\"\n                  textAlign=\"Left\"\n                  headerTextAlign=\"Left\"\n                >\n                  <ng-template #template let-data>\n                    <span\n                      class=\"home-config-community-name\"\n                      [title]=\"data.description || data.name\"\n                    >\n                      <span class=\"home-config-info-icon\" aria-hidden=\"true\">i</span>\n                      {{ data.name }}\n                    </span>\n                  </ng-template>\n                </e-column>\n                <e-column\n                  field=\"organization\"\n                  headerText=\"Nonprofit Name\"\n                  clipMode=\"EllipsisWithTooltip\"\n                  textAlign=\"Left\"\n                  headerTextAlign=\"Left\"\n                ></e-column>\n                <e-column\n                  field=\"ein\"\n                  headerText=\"EIN\"\n                  width=\"130\"\n                  clipMode=\"EllipsisWithTooltip\"\n                  textAlign=\"Left\"\n                  headerTextAlign=\"Left\"\n                ></e-column>\n              </e-columns>\n            </ejs-grid>\n          </div>\n          <div class=\"home-config-form-actions\">\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"home-config-btn home-config-btn-save\"\n              [disabled]=\"selectedCommunityIds().length === 0 || isSaving()\"\n              (click)=\"joinSelectedCommunities()\"\n            >\n              Send Request\n            </button>\n          </div>\n        </div>\n      </section>\n\n      <section class=\"home-config-panel home-config-admin-panel\" *ngIf=\"activeTab() === 'videos'\">\n        <div class=\"home-config-admin-card\">\n          <div class=\"home-config-list-toolbar home-config-toolbar-end\">\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"home-config-btn home-config-btn-primary\"\n              (click)=\"startNewVideo()\"\n            >\n              Add Stories &amp; Highlights Video\n            </button>\n          </div>\n          <form\n            *ngIf=\"showVideoForm()\"\n            [formGroup]=\"videoForm\"\n            (ngSubmit)=\"saveVideo()\"\n            class=\"home-config-simple-form home-config-update-form\"\n          >\n            <label\n              >Video URL\n              <ejs-textbox formControlName=\"videoUrl\" placeholder=\"YouTube Video Link\"></ejs-textbox\n            ></label>\n            <label\n              >Description\n              <ejs-textbox\n                [multiline]=\"true\"\n                formControlName=\"description\"\n                placeholder=\"Video description\"\n              ></ejs-textbox\n            ></label>\n            <label\n              >Name <ejs-textbox formControlName=\"name\" placeholder=\"Video name\"></ejs-textbox\n            ></label>\n            <div class=\"home-config-update-actions\">\n              <button\n                ejs-button\n                class=\"home-config-btn home-config-btn-save\"\n                type=\"submit\"\n                [disabled]=\"videoForm.invalid || isSaving()\"\n              >\n                Save Video\n              </button>\n              <button\n                ejs-button\n                class=\"home-config-btn home-config-btn-secondary\"\n                type=\"button\"\n                (click)=\"showVideoForm.set(false)\"\n              >\n                Cancel\n              </button>\n            </div>\n          </form>\n          <div class=\"home-config-media-grid home-config-web-media-grid\">\n            <article *ngFor=\"let video of videos()\" class=\"home-config-media-card\">\n              <div class=\"home-config-video-frame\">\n                <iframe\n                  *ngIf=\"video.video_url\"\n                  [src]=\"video.video_url | safeResourceUrl\"\n                  title=\"Stories &amp; Highlights video\"\n                  allowfullscreen\n                ></iframe>\n              </div>\n              <div class=\"home-config-card-actions\">\n                <button\n                  ejs-button\n                  type=\"button\"\n                  class=\"home-config-icon-btn\"\n                  (click)=\"editVideo(video)\"\n                >\n                  Edit\n                </button>\n                <button\n                  ejs-button\n                  type=\"button\"\n                  class=\"home-config-icon-btn danger\"\n                  (click)=\"deleteVideo(video)\"\n                >\n                  Delete\n                </button>\n              </div>\n            </article>\n            <p *ngIf=\"videos().length === 0\" class=\"home-config-empty-note\">\n              No Stories &amp; Highlights videos found.\n            </p>\n          </div>\n        </div>\n      </section>\n\n      <section class=\"home-config-panel home-config-admin-panel\" *ngIf=\"activeTab() === 'images'\">\n        <div class=\"home-config-admin-card\">\n          <div class=\"home-config-list-toolbar home-config-toolbar-end\">\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"home-config-btn home-config-btn-primary\"\n              (click)=\"bulletinImageInput.click()\"\n            >\n              Add Community in Action Image\n            </button>\n            <app-file-picker\n              #bulletinImageInput\n              accept=\".jpg,.jpeg,.bmp,.gif,.png\"\n              hidden\n              (selected)=\"selectBulletinImage($event)\"\n            ></app-file-picker>\n          </div>\n          <div *ngIf=\"bulletinImagePreview()\" class=\"home-config-bulletin-preview\">\n            <img [src]=\"bulletinImagePreview()\" alt=\"Community in Action image preview\" />\n            <div class=\"home-config-card-actions\">\n              <button\n                ejs-button\n                type=\"button\"\n                class=\"home-config-btn home-config-btn-save\"\n                (click)=\"uploadBulletinImage()\"\n                [disabled]=\"isSaving()\"\n              >\n                Upload Image\n              </button>\n            </div>\n            <button\n              (keydown)=\"$event.stopPropagation()\"\n              title=\"Delete image\"\n              aria-label=\"Delete image\"\n              ejs-button\n              type=\"button\"\n              class=\"home-config-btn home-config-btn-light platform-image-delete\"\n              (click)=\"$event.stopPropagation(); clearBulletinImage()\"\n            >\n              <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n            </button>\n          </div>\n          <div class=\"home-config-media-grid home-config-web-media-grid\">\n            <article *ngFor=\"let image of bulletinImages()\" class=\"home-config-media-card\">\n              <img [src]=\"image.Url\" alt=\"Community in Action image\" />\n              <div class=\"home-config-card-actions\"></div>\n              <button\n                (keydown)=\"$event.stopPropagation()\"\n                title=\"Delete image\"\n                aria-label=\"Delete image\"\n                ejs-button\n                type=\"button\"\n                class=\"home-config-icon-btn danger platform-image-delete\"\n                (click)=\"$event.stopPropagation(); deleteBulletinImage(image)\"\n              >\n                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n              </button>\n            </article>\n            <p *ngIf=\"bulletinImages().length === 0\" class=\"home-config-empty-note\">\n              No Community in Action images found.\n            </p>\n          </div>\n        </div>\n      </section>\n\n      <section\n        class=\"home-config-panel home-config-admin-panel\"\n        *ngIf=\"activeTab() === 'downloads'\"\n      >\n        <div class=\"home-config-admin-card\">\n          <div class=\"home-config-downloads-layout\">\n            <div>\n              <h2>Download QR Code/Scan &amp; Give</h2>\n              <div class=\"home-config-download-list\">\n                <article class=\"home-config-download-card\">\n                  <img src=\"/assets/home-page-configuration/download-poster-ftr.png\" alt=\"\" />\n                  <div>\n                    <h3>Poster Download</h3>\n                    <p>Download a ready-to-print Scan To Donate poster.</p>\n                  </div>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"home-config-btn home-config-btn-primary\"\n                    [disabled]=\"downloadingAsset()\"\n                    (click)=\"downloadAsset('campaign_poster', 'poster')\"\n                  >\n                    Download Poster\n                  </button>\n                </article>\n                <article class=\"home-config-download-card\">\n                  <img src=\"/assets/home-page-configuration/download-qr-code.png\" alt=\"\" />\n                  <div>\n                    <h3>QR Code Download</h3>\n                    <p>Create Scan To Donate experiences anywhere.</p>\n                  </div>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"home-config-btn home-config-btn-primary\"\n                    [disabled]=\"downloadingAsset()\"\n                    (click)=\"downloadAsset('campaign_qrcode', 'qrcode')\"\n                  >\n                    Download QR Code\n                  </button>\n                </article>\n                <article class=\"home-config-download-card\">\n                  <img src=\"/assets/home-page-configuration/contactQR.png\" alt=\"\" />\n                  <div>\n                    <h3>Contact QRCode</h3>\n                    <p>It will enable you to quickly add contacts.</p>\n                  </div>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"home-config-btn home-config-btn-primary\"\n                    [disabled]=\"downloadingAsset()\"\n                    (click)=\"downloadAsset('contact_qrcode', 'qrcode')\"\n                  >\n                    Download QR Code\n                  </button>\n                </article>\n                <article class=\"home-config-download-card\">\n                  <img src=\"/assets/home-page-configuration/general-fund-block.png\" alt=\"\" />\n                  <div>\n                    <h3>HTML General Fund Block</h3>\n                    <p>Place on your page to iframe White Label General Fund Page.</p>\n                  </div>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"home-config-btn home-config-btn-primary\"\n                    [disabled]=\"downloadingAsset()\"\n                    (click)=\"downloadAsset('donate_block', 'iframe')\"\n                  >\n                    Download General Fund Iframe\n                  </button>\n                </article>\n              </div>\n            </div>\n            <div>\n              <h2>Intake Customizations</h2>\n              <div class=\"home-config-download-list\">\n                <article class=\"home-config-download-card\">\n                  <img src=\"/assets/home-page-configuration/donate-button-download.png\" alt=\"\" />\n                  <div>\n                    <h3>HTML Button</h3>\n                    <p>Copy or download the button code for the customized donation page.</p>\n                  </div>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"home-config-btn home-config-btn-primary\"\n                    [disabled]=\"downloadingAsset()\"\n                    (click)=\"downloadAsset('donate_button', 'donate_button')\"\n                  >\n                    Download Button\n                  </button>\n                </article>\n                <article class=\"home-config-download-card\">\n                  <img src=\"/assets/home-page-configuration/donwload-html.png\" alt=\"\" />\n                  <div>\n                    <h3>HTML Donation Page</h3>\n                    <p>Copy or download the iframe code for the donation page.</p>\n                  </div>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"home-config-btn home-config-btn-primary\"\n                    [disabled]=\"downloadingAsset()\"\n                    (click)=\"downloadAsset('donate_page', 'iframe')\"\n                  >\n                    Download iFrame Donation Page\n                  </button>\n                </article>\n                <article class=\"home-config-download-card\">\n                  <img src=\"/assets/home-page-configuration/download-contact.png\" alt=\"\" />\n                  <div>\n                    <h3>HTML Contact Block</h3>\n                    <p>Place on your page to iframe the contact experience.</p>\n                  </div>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"home-config-btn home-config-btn-primary\"\n                    [disabled]=\"downloadingAsset()\"\n                    (click)=\"downloadAsset('contact_block', 'iframe')\"\n                  >\n                    Download Contact Iframe\n                  </button>\n                </article>\n              </div>\n            </div>\n          </div>\n        </div>\n      </section>\n\n      <ng-template #comingNext>\n        <section class=\"home-config-panel home-config-empty\">\n          <p class=\"home-config-eyebrow\">{{ activeTabTitle() }}</p>\n          <h2>{{ activeTabTitle() }}</h2>\n          <p>This Home Page Configuration section is available from the left menu.</p>\n        </section>\n      </ng-template>\n    </div>\n  </section>\n  @if (downloadSnippet(); as snippet) {\n    <app-code-snippet-dialog [snippet]=\"snippet\" (closed)=\"downloadSnippet.set(null)\" />\n  }\n</main>\n" }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(HomePageConfigurationPage, { className: "HomePageConfigurationPage", filePath: "src/app/features/home-page-configuration/home-page-configuration.page.ts", lineNumber: 128 }); })();
function recordValue(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value)
        ? value
        : undefined;
}
function normalizeProfile(value) {
    const record = recordValue(value) ?? {};
    return (recordValue(record['organization_profile']) ??
        recordValue(record['profile']) ??
        record);
}
function toCommunityGridRow(community) {
    return {
        account_id: stringValue(community.account_id),
        community_id: communityIdOf(community),
        name: stringValue(community.name ?? community.community_name ?? community.display_name),
        organization: stringValue(community.organization_name ?? community.nonprofit_name ?? community.display_name),
        ein: stringValue(community.ein ?? community.EIN),
        description: stringValue(community.description),
    };
}
function toCampaignTeamRow(team) {
    return {
        ...team,
        create_date_str: formatDateTime(team.create_date),
    };
}
function sortByCreateDateDescending(left, right) {
    return new Date(right.create_date ?? '').getTime() - new Date(left.create_date ?? '').getTime();
}
function communityIdOf(community) {
    return stringValue(community.community_id ?? community.id);
}
function formatDateTime(value) {
    if (!value) {
        return '';
    }
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? value
        : date.toLocaleString([], {
            month: '2-digit',
            day: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
}
function stringValue(value) {
    return typeof value === 'string'
        ? value
        : value === null || value === undefined
            ? ''
            : String(value);
}
function booleanValue(value) {
    return value === true || value === 'true';
}
function numberValue(value, fallback = 0) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
}
function arrayStringValue(value, fallback = []) {
    return Array.isArray(value) ? value.map((item) => stringValue(item)).filter(Boolean) : fallback;
}
function splitCsv(value) {
    return String(value ?? '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);
}
