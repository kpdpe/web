import { compareGridDates } from "../../shared/ui/grid-date-sort";
import { PLATFORM_ICONS } from "../../shared/ui/platform-icons";
import { organizationIdFor } from "../../core/auth/auth-session.service";
import { AccountWorkspaceHeaderComponent } from "../../shared/layout/account-workspace-header.component";
import { ReferralDashboardComponent } from "./referral-dashboard.component";
import { NgClass, NgFor, NgIf, NgSwitch, NgSwitchCase } from "@angular/common";
import { Component, computed, inject, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { ButtonModule, SwitchModule } from "@syncfusion/ej2-angular-buttons";
import { DatePickerModule } from "@syncfusion/ej2-angular-calendars";
import { DropDownListModule, MultiSelectModule, } from "@syncfusion/ej2-angular-dropdowns";
import { GridModule, PageService, SearchService, SortService, } from "@syncfusion/ej2-angular-grids";
import { TextBoxModule, UploaderModule, } from "@syncfusion/ej2-angular-inputs";
import { DialogModule, DialogUtility } from "@syncfusion/ej2-angular-popups";
import { finalize, switchMap } from "rxjs";
import { AuthService } from "../../core/auth/auth.service";
import { AuthSessionService, } from "../../core/auth/auth-session.service";
import { MyAccountService } from "./my-account.service";
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-calendars";
import * as i3 from "@syncfusion/ej2-angular-popups";
import * as i4 from "@syncfusion/ej2-angular-dropdowns";
import * as i5 from "@syncfusion/ej2-angular-grids";
import * as i6 from "@angular/forms";
import * as i7 from "@syncfusion/ej2-angular-inputs";
const _c0 = a0 => ({ active: a0 });
const _c1 = () => ({ "aria-label": "Upload profile image" });
const _c2 = () => ({ field: "message_datetime_str", direction: "Descending" });
const _c3 = a0 => [a0];
const _c4 = a0 => ({ columns: a0 });
const _c5 = () => ({ field: "transactionDateStr", direction: "Descending" });
const _c6 = () => ({ sub_upg: "true" });
const _c7 = () => ({ rows: "5" });
function MyAccountPage_div_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 39)(1, "div", 40)(2, "div", 41)(3, "a", 42);
    i0.ɵɵtext(4, "Go Back");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("routerLink", ctx_r0.accountHome());
} }
function MyAccountPage_p_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 43);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function MyAccountPage_ng_container_33_button_3_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 46);
    i0.ɵɵlistener("click", function MyAccountPage_ng_container_33_button_3_Template_button_click_0_listener() { const item_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.goTo(item_r3)); });
    i0.ɵɵelement(1, "img", 47);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(3, _c0, ctx_r0.activeTab() === item_r3.id));
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", item_r3.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.menuLabel(item_r3));
} }
function MyAccountPage_ng_container_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 44);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, MyAccountPage_ng_container_33_button_3_Template, 4, 5, "button", 45);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const section_r4 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(section_r4.label);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.menuItemsForSection(section_r4.id));
} }
function MyAccountPage_section_39_img_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 70);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("src", ctx_r0.profileImagePreview(), i0.ɵɵsanitizeUrl);
} }
function MyAccountPage_section_39_ng_template_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 71);
} }
function MyAccountPage_section_39_Conditional_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 59);
    i0.ɵɵtext(1, "First Name is required.");
    i0.ɵɵelementEnd();
} }
function MyAccountPage_section_39_Conditional_30_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 59);
    i0.ɵɵtext(1, "Last Name is required.");
    i0.ɵɵelementEnd();
} }
function MyAccountPage_section_39_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 48)(1, "div", 49)(2, "div")(3, "p", 50);
    i0.ɵɵtext(4, "Account Profile");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2");
    i0.ɵɵtext(6, "Personal Information");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "span", 51);
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "form", 52);
    i0.ɵɵlistener("ngSubmit", function MyAccountPage_section_39_Template_form_ngSubmit_9_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.saveProfile()); });
    i0.ɵɵelementStart(10, "div", 53);
    i0.ɵɵtemplate(11, MyAccountPage_section_39_img_11_Template, 1, 1, "img", 54)(12, MyAccountPage_section_39_ng_template_12_Template, 1, 0, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementStart(14, "ejs-uploader", 55);
    i0.ɵɵlistener("selected", function MyAccountPage_section_39_Template_ejs_uploader_selected_14_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectProfileImage($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "p");
    i0.ɵɵtext(16, "Upload image or Drag image here");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(17, "label");
    i0.ɵɵtext(18, "Username");
    i0.ɵɵelement(19, "ejs-textbox", 56);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "label");
    i0.ɵɵtext(21, "Email");
    i0.ɵɵelement(22, "ejs-textbox", 57);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "label");
    i0.ɵɵtext(24, "First Name");
    i0.ɵɵelement(25, "ejs-textbox", 58);
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(26, MyAccountPage_section_39_Conditional_26_Template, 2, 0, "small", 59);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "label");
    i0.ɵɵtext(28, "Last Name");
    i0.ɵɵelement(29, "ejs-textbox", 60);
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(30, MyAccountPage_section_39_Conditional_30_Template, 2, 0, "small", 59);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(31, "label");
    i0.ɵɵtext(32, "Date of Birth");
    i0.ɵɵelement(33, "ejs-datepicker", 61);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "label");
    i0.ɵɵtext(35, "Phone");
    i0.ɵɵelementStart(36, "ejs-textbox", 62);
    i0.ɵɵlistener("input", function MyAccountPage_section_39_Template_ejs_textbox_input_36_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.formatProfilePhone()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(37, "label", 63);
    i0.ɵɵtext(38, "Address");
    i0.ɵɵelement(39, "ejs-textbox", 64);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(40, "label");
    i0.ɵɵtext(41, "City");
    i0.ɵɵelement(42, "ejs-textbox", 65);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(43, "label");
    i0.ɵɵtext(44, "State");
    i0.ɵɵelement(45, "ejs-dropdownlist", 66);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(46, "div", 67)(47, "button", 68);
    i0.ɵɵtext(48, " Save Profile ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(49, "button", 69);
    i0.ɵɵlistener("click", function MyAccountPage_section_39_Template_button_click_49_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.cancelProfile()); });
    i0.ɵɵtext(50, " Cancel ");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const uploadIcon_r6 = i0.ɵɵreference(13);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(ctx_r0.session()?.statusOfAccount || "confirmed");
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r0.profileForm);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.profileImagePreview())("ngIfElse", uploadIcon_r6);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("autoUpload", false)("multiple", false)("showFileList", false)("htmlAttributes", i0.ɵɵpureFunction0(13, _c1));
    i0.ɵɵadvance(5);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.profileForm.controls.firstName.touched && ctx_r0.profileForm.controls.firstName.invalid ? 26 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.profileForm.controls.lastName.touched && ctx_r0.profileForm.controls.lastName.invalid ? 30 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.states);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.loading());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.loading());
} }
function MyAccountPage_section_40_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 48)(1, "div", 49)(2, "div")(3, "p", 50);
    i0.ɵɵtext(4, "Organization");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2");
    i0.ɵɵtext(6, "Organization Profile");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(7, "form", 52);
    i0.ɵɵlistener("ngSubmit", function MyAccountPage_section_40_Template_form_ngSubmit_7_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.saveOrganizationProfile()); });
    i0.ɵɵelementStart(8, "label");
    i0.ɵɵtext(9, "EIN");
    i0.ɵɵelement(10, "ejs-textbox", 72);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "label");
    i0.ɵɵtext(12, "Public URL");
    i0.ɵɵelement(13, "ejs-textbox", 73);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "label");
    i0.ɵɵtext(15, "Email");
    i0.ɵɵelement(16, "ejs-textbox", 74);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "label");
    i0.ɵɵtext(18, "Phone");
    i0.ɵɵelementStart(19, "ejs-textbox", 75);
    i0.ɵɵlistener("input", function MyAccountPage_section_40_Template_ejs_textbox_input_19_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.formatOrganizationPhone()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "label", 63);
    i0.ɵɵtext(21, "Address");
    i0.ɵɵelement(22, "ejs-textbox", 76);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "label");
    i0.ɵɵtext(24, "City");
    i0.ɵɵelement(25, "ejs-textbox", 77);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "label");
    i0.ɵɵtext(27, "State");
    i0.ɵɵelement(28, "ejs-dropdownlist", 78);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "label", 63);
    i0.ɵɵtext(30, "Organization Type");
    i0.ɵɵelement(31, "ejs-multiselect", 79);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "div", 67)(33, "button", 80);
    i0.ɵɵtext(34, " Save Organization ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(35, "button", 81);
    i0.ɵɵlistener("click", function MyAccountPage_section_40_Template_button_click_35_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.loadProfile()); });
    i0.ɵɵtext(36, " Cancel ");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("formGroup", ctx_r0.organizationForm);
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.states);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.organizationTypes())("fields", ctx_r0.organizationTypeFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.loading());
} }
function MyAccountPage_section_41_label_42_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Phone Number");
    i0.ɵɵelementStart(2, "ejs-textbox", 99);
    i0.ɵɵlistener("input", function MyAccountPage_section_41_label_42_Template_ejs_textbox_input_2_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.formatMfaPhone()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵcontrol();
} }
function MyAccountPage_section_41_button_43_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 69);
    i0.ɵɵlistener("click", function MyAccountPage_section_41_button_43_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r10); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.sendMfaCode()); });
    i0.ɵɵtext(1, " Send Code ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r0.loading());
} }
function MyAccountPage_section_41_div_47_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 100);
    i0.ɵɵelement(1, "img", 101);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", ctx_r0.totpQrCode(), i0.ɵɵsanitizeUrl);
} }
function MyAccountPage_section_41_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 82)(1, "div", 83)(2, "div", 84)(3, "div")(4, "p", 50);
    i0.ɵɵtext(5, "Security");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "h2");
    i0.ɵɵtext(7, "Change Password");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(8, "form", 85);
    i0.ɵɵlistener("ngSubmit", function MyAccountPage_section_41_Template_form_ngSubmit_8_listener() { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.changePassword()); });
    i0.ɵɵelementStart(9, "label");
    i0.ɵɵtext(10, "Current Password");
    i0.ɵɵelement(11, "ejs-textbox", 86);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "label");
    i0.ɵɵtext(13, "New Password");
    i0.ɵɵelement(14, "ejs-textbox", 87);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "div", 88)(16, "div", 89)(17, "strong");
    i0.ɵɵtext(18, "New password requirements");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "ul")(20, "li");
    i0.ɵɵtext(21, "At least 8 characters");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "li");
    i0.ɵɵtext(23, " At least one uppercase letter and one lowercase letter ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "li");
    i0.ɵɵtext(25, "At least one number");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "li");
    i0.ɵɵtext(27, " At least one special character: $ @ ^ ! % * ? & ");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(28, "button", 90);
    i0.ɵɵtext(29, " Change Password ");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(30, "div", 83)(31, "div", 84)(32, "div")(33, "p", 50);
    i0.ɵɵtext(34, " Multi-Factor Authentication ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(35, "h2");
    i0.ɵɵtext(36, "MFA Settings");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(37, "ejs-switch", 91);
    i0.ɵɵlistener("change", function MyAccountPage_section_41_Template_ejs_switch_change_37_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.toggleMfa($event)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(38, "form", 92)(39, "label");
    i0.ɵɵtext(40, "MFA Method");
    i0.ɵɵelementStart(41, "ejs-dropdownlist", 93);
    i0.ɵɵlistener("change", function MyAccountPage_section_41_Template_ejs_dropdownlist_change_41_listener() { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.mfaMethodChanged()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(42, MyAccountPage_section_41_label_42_Template, 3, 0, "label", 94)(43, MyAccountPage_section_41_button_43_Template, 2, 1, "button", 95);
    i0.ɵɵelementStart(44, "label");
    i0.ɵɵtext(45, "Verification Code");
    i0.ɵɵelement(46, "ejs-textbox", 96);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(47, MyAccountPage_section_41_div_47_Template, 2, 1, "div", 97);
    i0.ɵɵelementStart(48, "div", 88)(49, "button", 98);
    i0.ɵɵlistener("click", function MyAccountPage_section_41_Template_button_click_49_listener() { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.verifyMfaCode()); });
    i0.ɵɵtext(50, " Verify MFA ");
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("formGroup", ctx_r0.passwordForm);
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(14);
    i0.ɵɵproperty("disabled", ctx_r0.loading());
    i0.ɵɵadvance(9);
    i0.ɵɵproperty("disabled", ctx_r0.loading())("checked", ctx_r0.mfaEnabled());
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r0.mfaForm);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.mfaMethods)("fields", ctx_r0.mfaFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.mfaForm.value.method === "SMS");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.mfaForm.value.method === "SMS");
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.totpQrCode());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.loading());
} }
function MyAccountPage_section_42_ng_template_21_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 111)(1, "button", 112);
    i0.ɵɵlistener("click", function MyAccountPage_section_42_ng_template_21_Template_button_click_1_listener() { const data_r13 = i0.ɵɵrestoreView(_r12).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.deleteMessage(data_r13)); });
    i0.ɵɵelement(2, "i", 113);
    i0.ɵɵelementEnd()();
} }
function MyAccountPage_section_42_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 48)(1, "div", 49)(2, "div")(3, "p", 50);
    i0.ɵɵtext(4, "Inbox");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2");
    i0.ɵɵtext(6, "Messages");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "div", 102)(8, "button", 81);
    i0.ɵɵlistener("click", function MyAccountPage_section_42_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.openCompose()); });
    i0.ɵɵtext(9, " Compose ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "button", 103);
    i0.ɵɵlistener("click", function MyAccountPage_section_42_Template_button_click_10_listener() { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.deleteAllMessages()); });
    i0.ɵɵtext(11, " Delete All ");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(12, "div", 104)(13, "ejs-grid", 105, 2)(15, "e-columns");
    i0.ɵɵelement(16, "e-column", 106)(17, "e-column", 107)(18, "e-column", 108)(19, "e-column", 109);
    i0.ɵɵelementStart(20, "e-column", 110);
    i0.ɵɵtemplate(21, MyAccountPage_section_42_ng_template_21_Template, 3, 0, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const platformDateGrid1_r14 = i0.ɵɵreference(14);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(13);
    i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(9, _c4, i0.ɵɵpureFunction1(7, _c3, i0.ɵɵpureFunction0(6, _c2))))("dataSource", ctx_r0.messages())("allowPaging", true)("allowSorting", true)("pageSettings", ctx_r0.pageSettings);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid1_r14, "message_datetime_str"));
} }
function MyAccountPage_section_43_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 48)(1, "app-referral-dashboard")(2, "a", 42);
    i0.ɵɵtext(3, "Go Back");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("routerLink", ctx_r0.accountHome());
} }
function MyAccountPage_section_44_Template(rf, ctx) { if (rf & 1) {
    const _r15 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 48)(1, "div", 49)(2, "div")(3, "p", 50);
    i0.ɵɵtext(4, "Payment Activity");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2");
    i0.ɵɵtext(6, "Banking Activities");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(7, "form", 114)(8, "label");
    i0.ɵɵtext(9, "Year");
    i0.ɵɵelementStart(10, "ejs-dropdownlist", 115);
    i0.ɵɵlistener("change", function MyAccountPage_section_44_Template_ejs_dropdownlist_change_10_listener() { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.loadBankingActivities()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "label");
    i0.ɵɵtext(12, "Month");
    i0.ɵɵelementStart(13, "ejs-dropdownlist", 116);
    i0.ɵɵlistener("change", function MyAccountPage_section_44_Template_ejs_dropdownlist_change_13_listener() { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.loadBankingActivities()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "div", 104)(15, "ejs-grid", 105, 4)(17, "e-columns");
    i0.ɵɵelement(18, "e-column", 117)(19, "e-column", 118)(20, "e-column", 119)(21, "e-column", 120)(22, "e-column", 121);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const platformDateGrid2_r16 = i0.ɵɵreference(16);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("formGroup", ctx_r0.bankingFilterForm);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.years);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.months)("fields", ctx_r0.monthFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(13, _c4, i0.ɵɵpureFunction1(11, _c3, i0.ɵɵpureFunction0(10, _c5))))("dataSource", ctx_r0.bankingActivities())("allowPaging", true)("allowSorting", true)("pageSettings", ctx_r0.pageSettings);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid2_r16, "transactionDateStr"));
} }
function MyAccountPage_section_45_Template(rf, ctx) { if (rf & 1) {
    const _r17 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 48)(1, "div", 49)(2, "div")(3, "p", 50);
    i0.ɵɵtext(4, "Billing");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2");
    i0.ɵɵtext(6, "Subscription");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "a", 122);
    i0.ɵɵtext(8, "View available subscription upgrades");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "button", 103);
    i0.ɵɵlistener("click", function MyAccountPage_section_45_Template_button_click_9_listener() { i0.ɵɵrestoreView(_r17); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.cancelSubscription()); });
    i0.ɵɵtext(10, " Cancel Subscription ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "div", 123)(12, "div")(13, "span");
    i0.ɵɵtext(14, "Current Plan");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "strong");
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(17, "div")(18, "span");
    i0.ɵɵtext(19, "Billing Cycle");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "strong");
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(22, "div")(23, "span");
    i0.ɵɵtext(24, "Default Payment");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "strong");
    i0.ɵɵtext(26);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(27, "div", 104)(28, "ejs-grid", 124)(29, "e-columns");
    i0.ɵɵelement(30, "e-column", 125)(31, "e-column", 126)(32, "e-column", 127);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("queryParams", i0.ɵɵpureFunction0(8, _c6));
    i0.ɵɵadvance(9);
    i0.ɵɵtextInterpolate(ctx_r0.subscriptionPlan());
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r0.subscriptionCycle());
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r0.defaultPaymentSource());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r0.subscriptionAddons())("allowPaging", true)("allowSorting", true)("pageSettings", ctx_r0.pageSettings);
} }
function MyAccountPage_section_46_div_8_Template(rf, ctx) { if (rf & 1) {
    const _r18 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 130)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 131);
    i0.ɵɵlistener("click", function MyAccountPage_section_46_div_8_Template_button_click_5_listener() { const platform_r19 = i0.ɵɵrestoreView(_r18).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.authorizeSocial(platform_r19)); });
    i0.ɵɵtext(6, " Connect ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const platform_r19 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(platform_r19);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.socialConnectionStatus(platform_r19));
} }
function MyAccountPage_section_46_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 48)(1, "div", 49)(2, "div")(3, "p", 50);
    i0.ɵɵtext(4, "Connected Accounts");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2");
    i0.ɵɵtext(6, "Social Platforms");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(7, "div", 128);
    i0.ɵɵtemplate(8, MyAccountPage_section_46_div_8_Template, 7, 2, "div", 129);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("ngForOf", ctx_r0.socialPlatforms);
} }
function MyAccountPage_ng_template_48_p_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 59);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function MyAccountPage_ng_template_48_Template(rf, ctx) { if (rf & 1) {
    const _r20 = i0.ɵɵgetCurrentView();
    i0.ɵɵtemplate(0, MyAccountPage_ng_template_48_p_0_Template, 2, 1, "p", 132);
    i0.ɵɵelementStart(1, "form", 133);
    i0.ɵɵlistener("ngSubmit", function MyAccountPage_ng_template_48_Template_form_ngSubmit_1_listener() { i0.ɵɵrestoreView(_r20); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.sendMessage()); });
    i0.ɵɵelementStart(2, "label");
    i0.ɵɵtext(3, "To");
    i0.ɵɵelement(4, "ejs-textbox", 134);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "label");
    i0.ɵɵtext(6, "Subject");
    i0.ɵɵelement(7, "ejs-textbox", 135);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "label");
    i0.ɵɵtext(9, "Message");
    i0.ɵɵelement(10, "ejs-textbox", 136);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div", 137)(12, "button", 138);
    i0.ɵɵtext(13, " Send Message ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "button", 139);
    i0.ɵɵlistener("click", function MyAccountPage_ng_template_48_Template_button_click_14_listener() { i0.ɵɵrestoreView(_r20); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.composeOpen.set(false)); });
    i0.ɵɵtext(15, " Cancel ");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngIf", ctx_r0.statusType() === "error" && ctx_r0.statusMessage());
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r0.composeForm);
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("multiline", true)("htmlAttributes", i0.ɵɵpureFunction0(7, _c7));
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.loading())("isPrimary", true);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.loading());
} }
const stateOptions = [
    "Alabama",
    "Alaska",
    "Arizona",
    "Arkansas",
    "California",
    "Colorado",
    "Connecticut",
    "Delaware",
    "Florida",
    "Georgia",
    "Hawaii",
    "Idaho",
    "Illinois",
    "Indiana",
    "Iowa",
    "Kansas",
    "Kentucky",
    "Louisiana",
    "Maine",
    "Maryland",
    "Massachusetts",
    "Michigan",
    "Minnesota",
    "Mississippi",
    "Missouri",
    "Montana",
    "Nebraska",
    "Nevada",
    "New Hampshire",
    "New Jersey",
    "New Mexico",
    "New York",
    "North Carolina",
    "North Dakota",
    "Ohio",
    "Oklahoma",
    "Oregon",
    "Pennsylvania",
    "Rhode Island",
    "South Carolina",
    "South Dakota",
    "Tennessee",
    "Texas",
    "Utah",
    "Vermont",
    "Virginia",
    "Washington",
    "West Virginia",
    "Wisconsin",
    "Wyoming",
];
export class MyAccountPage {
    compareGridDates = compareGridDates;
    accounts = inject(MyAccountService);
    auth = inject(AuthService);
    fb = inject(FormBuilder);
    route = inject(ActivatedRoute);
    router = inject(Router);
    sessions = inject(AuthSessionService);
    session = this.sessions.session;
    accountHome() {
        return !["organization", "staff"].includes(this.session()?.accountType.trim().toLowerCase() || "")
            ? "/individualdashboard"
            : "/dashboard";
    }
    accountHomeLabel() {
        return this.session()?.accountType.toLowerCase() === "individual"
            ? "My Account"
            : "Management Console";
    }
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    activeTab = signal("profile", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
    statusMessage = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal("info", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    profileImagePreview = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "profileImagePreview" }] : /* istanbul ignore next */ []));
    rawProfile = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rawProfile" }] : /* istanbul ignore next */ []));
    organizationTypes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "organizationTypes" }] : /* istanbul ignore next */ []));
    mfaSetup = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "mfaSetup" }] : /* istanbul ignore next */ []));
    messages = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "messages" }] : /* istanbul ignore next */ []));
    bankingActivities = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "bankingActivities" }] : /* istanbul ignore next */ []));
    subscription = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "subscription" }] : /* istanbul ignore next */ []));
    socialConnections = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "socialConnections" }] : /* istanbul ignore next */ []));
    composeOpen = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "composeOpen" }] : /* istanbul ignore next */ []));
    pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
    states = stateOptions;
    years = Array.from({ length: 8 }, (_, index) => new Date().getFullYear() - index);
    months = [
        { name: "All", value: 0 },
        { name: "January", value: 1 },
        { name: "February", value: 2 },
        { name: "March", value: 3 },
        { name: "April", value: 4 },
        { name: "May", value: 5 },
        { name: "June", value: 6 },
        { name: "July", value: 7 },
        { name: "August", value: 8 },
        { name: "September", value: 9 },
        { name: "October", value: 10 },
        { name: "November", value: 11 },
        { name: "December", value: 12 },
    ];
    monthFields = { text: "name", value: "value" };
    organizationTypeFields = { text: "name", value: "category_id" };
    mfaMethods = [
        { method: "SMS / Text Message", value: "SMS" },
        { method: "Authentication App", value: "TOTP" },
    ];
    mfaFields = { text: "method", value: "value" };
    socialPlatforms = ["facebook", "google"];
    menuSections = [
        { id: "organization", label: "Organization" },
        { id: "billing", label: "Billing" },
        { id: "programs", label: "Programs" },
        { id: "account", label: "Account" },
    ];
    menu = [
        {
            id: "organization",
            label: "Organization",
            route: ["/account/organizationprofile"],
            icon: PLATFORM_ICONS.organization,
            section: "organization",
            organizationOnly: true,
        },
        {
            id: "profile",
            label: "Contact Details",
            route: ["/account/profile"],
            icon: PLATFORM_ICONS.contactDetails,
            section: "organization",
        },
        {
            id: "personalization",
            label: "Personalization",
            route: ["/personalization"],
            icon: "/assets/management-console/painting.webp",
            section: "organization",
            organizationOnly: true,
        },
        {
            id: "subscription",
            label: "Subscription",
            route: ["/account/subscription"],
            icon: PLATFORM_ICONS.subscription,
            section: "billing",
            organizationOnly: true,
        },
        {
            id: "banking",
            label: "Payment Activities",
            route: ["/account/bankingactivities"],
            icon: PLATFORM_ICONS.paymentActivities,
            section: "billing",
        },
        {
            id: "referrals",
            label: "Referral",
            route: ["/account/referrals"],
            icon: PLATFORM_ICONS.referral,
            section: "programs",
        },
        {
            id: "messages",
            label: "Messages",
            route: ["/account/messages"],
            icon: PLATFORM_ICONS.messages,
            section: "account",
        },
        {
            id: "security",
            label: "Security Settings",
            route: ["/account/changepassword"],
            icon: PLATFORM_ICONS.securitySettings,
            section: "account",
        },
    ];
    visibleMenu = computed(() => {
        const session = this.session();
        const organization = this.isOrganizationAccount(session);
        return this.menu.filter((item) => (!item.organizationOnly || organization) &&
            !(item.id === "referrals" &&
                ["individual", "user"].includes(session?.accountType.trim().toLowerCase() || "")));
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "visibleMenu" }] : /* istanbul ignore next */ []));
    visibleMenuSections = computed(() => {
        const items = this.visibleMenu();
        return this.menuSections.filter((section) => items.some((item) => item.section === section.id));
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "visibleMenuSections" }] : /* istanbul ignore next */ []));
    profileForm = this.fb.nonNullable.group({
        username: [""],
        email: ["", [Validators.required, Validators.email]],
        firstName: ["", Validators.required],
        lastName: ["", Validators.required],
        dob: [null],
        phone: [""],
        address: [""],
        city: [""],
        state: [""],
        image: [""],
    });
    organizationForm = this.fb.nonNullable.group({
        ein: [""],
        url: [""],
        email: ["", [Validators.required, Validators.email]],
        phone: [""],
        address: [""],
        city: [""],
        state: [""],
        organizationTypes: [[]],
    });
    passwordForm = this.fb.nonNullable.group({
        currentPassword: ["", Validators.required],
        newPassword: [
            "",
            [
                Validators.required,
                Validators.minLength(8),
                Validators.pattern(/[A-Z]/),
                Validators.pattern(/[a-z]/),
                Validators.pattern(/[0-9]/),
                Validators.pattern(/[$@^!%*?&]/),
            ],
        ],
    });
    mfaForm = this.fb.nonNullable.group({
        method: ["SMS", Validators.required],
        phone: [""],
        code: [""],
    });
    composeForm = this.fb.nonNullable.group({
        to: ["", Validators.required],
        subject: ["", Validators.required],
        message: ["", Validators.required],
    });
    bankingFilterForm = this.fb.nonNullable.group({
        year: [new Date().getFullYear()],
        month: [0],
    });
    mfaEnabled = computed(() => {
        const setup = this.mfaSetup();
        return Boolean(setup?.["sms_enabled"] || setup?.["totp_enabled"]);
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "mfaEnabled" }] : /* istanbul ignore next */ []));
    totpQrCode = computed(() => String(this.mfaSetup()?.["totp_method_data"]?.["qrcode_url"] ?? ""), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "totpQrCode" }] : /* istanbul ignore next */ []));
    subscriptionPlan = computed(() => {
        const sub = this.subscription();
        const info = sub?.["current_subscription_info"];
        return this.titleCase(String(info?.["subscription"] ?? ""));
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "subscriptionPlan" }] : /* istanbul ignore next */ []));
    subscriptionCycle = computed(() => {
        const sub = this.subscription();
        const info = sub?.["current_subscription_info"];
        return this.titleCase(String(info?.["billing_cycle"] ?? info?.["subscription_billing_cycle"] ?? ""));
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "subscriptionCycle" }] : /* istanbul ignore next */ []));
    defaultPaymentSource = computed(() => {
        const payment = this.subscription()?.["default_payment_source"];
        return String(payment?.["brand"] ?? payment?.["payment_method_id"] ?? "Not configured");
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "defaultPaymentSource" }] : /* istanbul ignore next */ []));
    subscriptionAddons = computed(() => {
        const details = this.session()?.subscriptionDetails;
        const addOns = details?.["subscription_addons"];
        return Array.isArray(addOns) ? addOns : [];
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "subscriptionAddons" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        this.route.data.subscribe((data) => {
            this.activeTab.set(data["accountTab"] ?? "profile");
            this.loadCurrentTab();
        });
        this.loadProfile();
        this.loadMfaSetup();
        this.completeSocialCallbackIfNeeded();
    }
    goTo(item) {
        this.router.navigate(item.route);
    }
    menuItemsForSection(section) {
        return this.visibleMenu().filter((item) => item.section === section);
    }
    activeLabel() {
        return this.menuLabel(this.menu.find((item) => item.id === this.activeTab()) ?? this.menu[0]);
    }
    menuLabel(item) {
        return item.label;
    }
    pageTitle() {
        const label = this.activeLabel();
        if (label === "Payment Activities")
            return "Payment";
        if (label === "Security Settings")
            return "Account";
        if (label === "Contact Details")
            return "Account";
        return label.split(" ")[0] || "My";
    }
    pageTitleAccent() {
        const label = this.activeLabel();
        if (label === "Payment Activities")
            return "Activities";
        if (label === "Security Settings")
            return "Security";
        if (label === "Contact Details")
            return "Profile";
        const [, ...rest] = label.split(" ");
        return rest.join(" ") || "Account";
    }
    loadCurrentTab() {
        const tab = this.activeTab();
        if (tab === "messages")
            this.loadMessages();
        if (tab === "banking")
            this.loadBankingActivities();
        if (tab === "subscription")
            this.loadSubscription();
        if (tab === "social")
            this.loadSocialConnections();
    }
    loadProfile() {
        const session = this.requireSession();
        if (!session)
            return;
        this.loading.set(true);
        this.accounts
            .getProfile(session)
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe({
            next: (profile) => {
                this.rawProfile.set(profile);
                this.patchProfileForms(profile);
            },
            error: () => this.setStatus("error", "Unable to load account profile."),
        });
        if (this.isOrganizationAccount(session)) {
            this.accounts.getOrganizationTypes(session).subscribe({
                next: (types) => this.organizationTypes.set(types),
                error: () => this.organizationTypes.set([]),
            });
        }
    }
    cancelProfile() {
        void this.router.navigateByUrl(this.accountHome());
    }
    saveProfile() {
        const session = this.requireSession();
        if (!session || this.loading())
            return;
        this.profileForm.controls.firstName.setValue(this.profileForm.controls.firstName.value.trim());
        this.profileForm.controls.lastName.setValue(this.profileForm.controls.lastName.value.trim());
        this.profileForm.markAllAsTouched();
        if (this.profileForm.invalid) {
            this.setStatus("error", "Please complete the required first and last names and check the highlighted fields.");
            return;
        }
        const values = this.profileForm.getRawValue();
        const profile = {
            first_name: values.firstName.trim(),
            last_name: values.lastName.trim(),
            image: values.image || this.profileImagePreview(),
            image_url: values.image || this.profileImagePreview(),
            dob: values.dob ? this.formatDate(values.dob) : "0001-01-01T00:00:00",
            address: this.addressFromFlat(values.address, values.city, values.state),
            user_name: values.username.trim(),
            phone_number: values.phone.trim(),
        };
        // Organization contact details (including the photo) belong to care_ofs.
        // The organization-level image is separate from the account contact avatar.
        const payload = this.isOrganizationAccount(session)
            ? { care_ofs: [{ ...profile, email: values.email.trim() }] }
            : profile;
        this.saveProfilePayload(session, payload, "Profile Updated Successfully");
    }
    saveOrganizationProfile() {
        const session = this.requireSession();
        if (!session || this.loading())
            return;
        this.organizationForm.markAllAsTouched();
        if (this.organizationForm.invalid) {
            this.setStatus("error", "Enter a valid organization email address.");
            return;
        }
        const values = this.organizationForm.getRawValue();
        const selectedTypes = values.organizationTypes.map((id) => {
            const type = this.organizationTypes().find((candidate) => String(candidate["category_id"]) === String(id));
            return { category_id: id, category_name: String(type?.["name"] ?? "") };
        });
        const profile = {
            email: values.email.trim(),
            phone: values.phone.trim(),
            url: values.url.trim(),
            businesss_address: this.addressFromFlat(values.address, values.city, values.state),
            types: selectedTypes,
        };
        this.saveProfilePayload(session, profile, "Organization Details Updated Successfully");
    }
    changePassword() {
        const session = this.requireSession();
        if (!session || this.loading())
            return;
        this.passwordForm.markAllAsTouched();
        if (this.passwordForm.invalid) {
            this.setStatus("error", "Enter your current password and a new password meeting all requirements below.");
            return;
        }
        const values = this.passwordForm.getRawValue();
        this.loading.set(true);
        this.accounts
            .changePassword(session, values.currentPassword, values.newPassword)
            .pipe(finalize(() => {
            this.loading.set(false);
        }))
            .subscribe({
            next: () => {
                this.passwordForm.reset();
                this.setStatus("success", "Password Has Been Changed Successfully");
            },
            error: () => this.setStatus("error", "Unable to change password."),
        });
    }
    toggleMfa(event) {
        const session = this.requireSession();
        if (!session)
            return;
        if (this.loading())
            return;
        const enable = Boolean(event.checked);
        const method = this.mfaForm.getRawValue().method;
        const request = {
            mfa_type: method,
            access_token: session.accessToken,
        };
        if (method === "SMS") {
            request["phone_number"] = this.formatPhoneForApi(this.mfaForm.getRawValue().phone);
        }
        this.loading.set(true);
        this.accounts
            .enableMfa(session, enable, request)
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe({
            next: (response) => {
                this.mfaSetup.set(response);
                this.setStatus("success", enable
                    ? "Multi-Factor Authentication enabled."
                    : "Multi-Factor Authentication disabled.");
            },
            error: () => {
                this.loadMfaSetup();
                this.setStatus("error", "Unable to update Multi-Factor Authentication.");
            },
        });
    }
    mfaMethodChanged() {
        this.mfaForm.controls.code.reset();
    }
    sendMfaCode() {
        const session = this.requireSession();
        if (!session || this.loading())
            return;
        const phone = this.formatPhoneForApi(this.mfaForm.getRawValue().phone);
        if (!/^\+1\d{10}$/.test(phone)) {
            this.setStatus("error", "Enter a valid 10-digit phone number before requesting a code.");
            return;
        }
        this.loading.set(true);
        const setup = this.mfaSetup();
        const existingPhone = this.formatPhoneForApi(String(setup?.["phone_number"] || ""));
        const request = setup?.["sms_enabled"] &&
            setup?.["phone_number_confirmed"] &&
            existingPhone === phone
            ? this.accounts.sendMfaCode(session)
            : this.accounts
                .enableMfa(session, true, {
                mfa_type: "SMS",
                access_token: session.accessToken,
                phone_number: phone,
            })
                .pipe(switchMap(() => this.accounts.verifyMfaPhone(session, phone)));
        request.pipe(finalize(() => this.loading.set(false))).subscribe({
            next: () => this.setStatus("success", "Verification code requested for your phone number."),
            error: () => this.setStatus("error", "Unable to send MFA code. Check the phone number and try again."),
        });
    }
    verifyMfaCode() {
        const session = this.requireSession();
        if (!session || this.loading())
            return;
        const values = this.mfaForm.getRawValue();
        if (!/^\d{6}$/.test(values.code.trim())) {
            this.mfaForm.controls.code.markAsTouched();
            this.setStatus("error", "Enter the 6-digit verification code.");
            return;
        }
        this.loading.set(true);
        this.accounts
            .verifyMfaCode(session, {
            code: values.code.trim(),
            access_token: session.accessToken,
            mfa_type: values.method,
        })
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe({
            next: (response) => {
                if (response["success"] !== true) {
                    this.setStatus("error", "Verification was not confirmed. Check the code and try again.");
                    return;
                }
                this.mfaForm.controls.code.reset();
                this.setStatus("success", "Multi-Factor Authentication Verified Successfully.");
                this.loadMfaSetup();
            },
            error: () => this.setStatus("error", "Unable to verify MFA code."),
        });
    }
    loadMessages() {
        const session = this.requireSession();
        if (!session)
            return;
        this.accounts.getMessages(session).subscribe({
            next: (messages) => this.messages.set([...messages]
                .map((message) => ({
                ...message,
                message_datetime_str: message.create_date
                    ? new Date(message.create_date).toLocaleString()
                    : "",
            }))
                .sort((a, b) => String(b.create_date ?? "").localeCompare(String(a.create_date ?? "")))),
            error: () => this.setStatus("error", "Unable to load messages."),
        });
    }
    openCompose() {
        this.statusMessage.set("");
        this.composeForm.reset();
        this.composeOpen.set(true);
    }
    sendMessage() {
        const session = this.requireSession();
        if (!session || this.loading())
            return;
        for (const control of Object.values(this.composeForm.controls))
            control.setValue(control.value.trim());
        this.composeForm.markAllAsTouched();
        if (this.composeForm.invalid) {
            this.setStatus("error", "Enter a recipient, subject, and message before sending.");
            return;
        }
        this.loading.set(true);
        const values = this.composeForm.getRawValue();
        this.accounts
            .createMessage(session, {
            account_id: session.accountId,
            to_account_id: "",
            to_account_name: values.to.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
        })
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe({
            next: () => {
                this.composeOpen.set(false);
                this.setStatus("success", "New Message created successfully");
                this.loadMessages();
            },
            error: () => this.setStatus("error", "Unable to send message."),
        });
    }
    confirmAction(content) {
        return new Promise((resolve) => {
            const dialog = DialogUtility.confirm({
                title: "Confirm action",
                content,
                showCloseIcon: true,
                closeOnEscape: true,
                okButton: {
                    text: "Confirm",
                    click: () => {
                        resolve(true);
                        dialog.hide();
                    },
                },
                cancelButton: {
                    text: "Cancel",
                    click: () => {
                        resolve(false);
                        dialog.hide();
                    },
                },
                close: () => {
                    resolve(false);
                    dialog.destroy();
                },
            });
        });
    }
    async deleteMessage(message) {
        const session = this.requireSession();
        const messageId = message.message_id;
        if (!session ||
            !messageId ||
            !(await this.confirmAction("Delete Message?")))
            return;
        this.accounts
            .deleteMessage(session, messageId, {
            account_id: session.accountId,
            message_id: messageId,
        })
            .subscribe({
            next: () => {
                this.setStatus("success", "Message Deleted Successfully");
                this.loadMessages();
            },
            error: () => this.setStatus("error", "Unable to delete message."),
        });
    }
    async deleteAllMessages() {
        const session = this.requireSession();
        const messageIds = this.messages()
            .map((message) => message.message_id)
            .filter(Boolean);
        if (!session ||
            !messageIds.length ||
            !(await this.confirmAction("Delete All Messages?")))
            return;
        this.accounts
            .deleteAllMessages(session, {
            account_id: session.accountId,
            all_messages: true,
            message_ids: messageIds,
        })
            .subscribe({
            next: () => {
                this.setStatus("success", "All Messages Deleted Successfully");
                this.loadMessages();
            },
            error: () => this.setStatus("error", "Unable to delete messages."),
        });
    }
    loadBankingActivities() {
        const session = this.requireSession();
        if (!session)
            return;
        const filters = this.bankingFilterForm.getRawValue();
        this.accounts
            .getBankingActivities(session, Number(filters.year), Number(filters.month))
            .subscribe({
            next: (response) => {
                const activities = arrayValue(response["bank_activities"]).map((activity) => ({
                    transactionDateStr: activity["post_date"]
                        ? new Date(String(activity["post_date"])).toLocaleDateString()
                        : "",
                    sourceType: this.titleCase(String(activity["tranaction_type"] ?? activity["sourceType"] ?? "")),
                    amount: Number(activity["amount"] ?? 0),
                    transferType: this.titleCase(String(activity["transfer_type"] ?? activity["transferType"] ?? "")),
                    description: this.titleCase(String(activity["description"] ?? "")),
                }));
                this.bankingActivities.set(activities);
            },
            error: () => this.setStatus("error", "Unable to load banking activities."),
        });
    }
    loadSubscription() {
        const session = this.requireSession();
        if (!session || !this.isOrganizationAccount(session))
            return;
        this.accounts.getSubscription(session).subscribe({
            next: (subscription) => this.subscription.set(subscription),
            error: () => this.setStatus("error", "Unable to load subscription."),
        });
    }
    async cancelSubscription() {
        const session = this.requireSession();
        if (!session || !(await this.confirmAction("Cancel Subscription?")))
            return;
        this.accounts.cancelSubscription(session).subscribe({
            next: () => {
                this.setStatus("success", "Subscription has been canceled.");
                this.loadSubscription();
            },
            error: () => this.setStatus("error", "Unable to cancel subscription."),
        });
    }
    loadSocialConnections() {
        const session = this.requireSession();
        if (!session || !this.isOrganizationAccount(session))
            return;
        this.accounts.getSocialConnections(session).subscribe({
            next: (connections) => this.socialConnections.set(connections),
            error: () => this.setStatus("error", "Unable to load social connections."),
        });
    }
    authorizeSocial(platform) {
        const session = this.requireSession();
        if (!session)
            return;
        this.accounts
            .authorizeSocialConnection(session, platform, `${window.location.origin}/account/socialplatforms/callback`)
            .subscribe({
            next: (response) => {
                const url = String(response["authorization_url"] ?? response["url"] ?? "");
                if (url) {
                    window.location.href = url;
                    return;
                }
                this.setStatus("success", "Social platform authorization started.");
            },
            error: () => this.setStatus("error", "Unable to start social platform authorization."),
        });
    }
    signOut() {
        this.auth.logout();
        this.router.navigate(["/login"]);
    }
    selectProfileImage(event) {
        const selected = event.filesData?.[0];
        const file = selected?.rawFile;
        if (!selected || selected.statusCode === "0" || !(file instanceof Blob))
            return;
        const reader = new FileReader();
        reader.onload = () => {
            const dataUrl = String(reader.result ?? "");
            const base64 = dataUrl.includes(",") ? dataUrl.split(",")[1] : dataUrl;
            this.profileImagePreview.set(dataUrl);
            this.profileForm.patchValue({ image: base64 });
        };
        reader.readAsDataURL(file);
    }
    formatProfilePhone() {
        this.profileForm.patchValue({ phone: this.formatPhoneDisplay(this.profileForm.getRawValue().phone) }, { emitEvent: false });
    }
    formatOrganizationPhone() {
        this.organizationForm.patchValue({
            phone: this.formatPhoneDisplay(this.organizationForm.getRawValue().phone),
        }, { emitEvent: false });
    }
    formatMfaPhone() {
        this.mfaForm.patchValue({
            phone: this.formatPhoneDisplay(this.mfaForm.getRawValue().phone).replace(/[() ]/g, ""),
        }, { emitEvent: false });
    }
    socialConnectionStatus(platform) {
        return this.socialConnections().some((connection) => String(connection["platform"] ?? connection["social_platform"]).toLowerCase() === platform)
            ? "Connected"
            : "Not connected";
    }
    money(value) {
        const amount = Number(value ?? 0);
        return amount.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
        });
    }
    loadMfaSetup() {
        const session = this.requireSession();
        if (!session)
            return;
        this.accounts.setupMfa(session).subscribe({
            next: (setup) => {
                this.mfaSetup.set(setup);
                const preferred = setup.preferred_mfa === "SOFTWARE_TOKEN_MFA" ? "TOTP" : "SMS";
                this.mfaForm.patchValue({
                    method: preferred,
                    phone: this.formatPhoneForDisplay(String(setup.phone_number ?? "")),
                });
            },
            error: () => this.mfaSetup.set(null),
        });
    }
    completeSocialCallbackIfNeeded() {
        if (!this.router.url.includes("/account/socialplatforms/callback"))
            return;
        const session = this.requireSession();
        if (!session)
            return;
        const request = {
            ...this.route.snapshot.queryParams,
            organization_id: organizationIdFor(session),
            redirect_uri: `${window.location.origin}/account/socialplatforms/callback`,
        };
        this.accounts.completeSocialCallback(session, request).subscribe({
            next: () => {
                this.setStatus("success", "Social platform connected successfully.");
                this.loadSocialConnections();
            },
            error: () => this.setStatus("error", "Unable to complete social platform connection."),
        });
    }
    saveProfilePayload(session, profile, message) {
        this.loading.set(true);
        this.accounts
            .updateProfile(session, profile)
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe({
            next: () => {
                this.setStatus("success", message);
                this.loadProfile();
            },
            error: () => this.setStatus("error", "Unable to save account profile."),
        });
    }
    patchProfileForms(profile) {
        const careOf = firstRecord(profile["care_ofs"]);
        const address = recordValue(careOf?.["address"] ?? profile["businesss_address"] ?? profile["address"]);
        const imageUrl = String(careOf?.["image_url"] ?? profile["image_url"] ?? "");
        const dobValue = String(careOf?.["dob"] ?? profile["dob"] ?? "");
        this.profileImagePreview.set(imageUrl);
        this.profileForm.patchValue({
            username: String(profile["user_name"] ??
                profile["name"] ??
                this.session()?.username ??
                ""),
            email: String(careOf?.["email"] ?? profile["email"] ?? ""),
            firstName: String(careOf?.["first_name"] ?? profile["first_name"] ?? ""),
            lastName: String(careOf?.["last_name"] ?? profile["last_name"] ?? ""),
            dob: this.dateOrNull(dobValue),
            phone: this.formatPhoneForDisplay(String(careOf?.["phone_number"] ??
                profile["phone_number"] ??
                profile["phone"] ??
                "")),
            address: [address?.["street_1"], address?.["street_2"]]
                .filter(Boolean)
                .join(", "),
            city: String(address?.["city"] ?? ""),
            state: String(address?.["state"] ?? ""),
            image: "",
        });
        const typeIds = arrayValue(profile["types"]).map((type) => String(type["category_id"] ?? ""));
        this.organizationForm.patchValue({
            ein: String(profile["ein"] ?? careOf?.["ein"] ?? ""),
            url: String(profile["url"] ?? careOf?.["url"] ?? ""),
            email: String(profile["email"] ?? careOf?.["email"] ?? ""),
            phone: this.formatPhoneForDisplay(String(profile["phone"] ?? careOf?.["phone_number"] ?? "")),
            address: [address?.["street_1"], address?.["street_2"]]
                .filter(Boolean)
                .join(", "),
            city: String(address?.["city"] ?? ""),
            state: String(address?.["state"] ?? ""),
            organizationTypes: typeIds,
        });
    }
    addressFromFlat(address, city, state) {
        const [street1, ...rest] = address.split(",");
        return {
            street_1: street1?.trim() ?? "",
            street_2: rest.join(",").trim(),
            city: city.trim(),
            state: state.trim(),
        };
    }
    requireSession() {
        const session = this.session();
        if (!session?.accountId) {
            this.setStatus("error", "A valid account session is required.");
            return null;
        }
        return session;
    }
    isOrganizationAccount(session) {
        const type = String(session?.accountType ?? "").toLowerCase();
        return type === "organization" || type === "staff";
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    formatPhoneDisplay(value) {
        const digits = value.replace(/\D/g, "").slice(0, 10);
        if (digits.length > 6)
            return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
        if (digits.length > 3)
            return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
        return digits;
    }
    formatPhoneForDisplay(value) {
        const digits = value.replace(/\D/g, "").slice(-10);
        return this.formatPhoneDisplay(digits);
    }
    formatPhoneForApi(value) {
        const digits = value.replace(/\D/g, "").slice(-10);
        return digits ? `+1${digits}` : "";
    }
    formatDate(date) {
        return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
    }
    dateOrNull(value) {
        if (!value || value.startsWith("0001-01-01"))
            return null;
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? null : date;
    }
    titleCase(value) {
        return value
            .replace(/[_-]/g, " ")
            .trim()
            .replace(/\w\S*/g, (part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase());
    }
    static ɵfac = function MyAccountPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || MyAccountPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: MyAccountPage, selectors: [["app-my-account-page"]], features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService])], decls: 50, vars: 20, consts: [["content", ""], ["uploadIcon", ""], ["platformDateGrid1", ""], ["template", ""], ["platformDateGrid2", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "my-account-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], [3, "routerLink"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/management-console/profile-avatar.svg", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image", "my-account-guide-image"], ["aria-hidden", "true", 1, "web-guide-me", "platform-guide-trigger"], [1, "web-guide-camera"], [1, "terms-sections-list", "web-campaign-list-section"], [1, "container-new"], ["class", "data-entries-store-lists", 4, "ngIf"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["aria-label", "My Account sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "my-account-sidebar"], [1, "web-menu-section-heading"], [4, "ngFor", "ngForOf"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "tab-pane", "fade", "show", "active"], [1, "profile-settings"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid"], [3, "ngSwitch"], ["class", "my-account-panel", 4, "ngSwitchCase"], ["class", "my-account-panel security-grid", 4, "ngSwitchCase"], ["header", "Compose Message", "cssClass", "account-compose-dialog", "width", "560px", 3, "close", "visible", "isModal", "showCloseIcon"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3", 3, "routerLink"], [1, "home-config-status", 3, "ngClass"], [1, "my-account-menu-section"], ["ejs-button", "", "type", "button", "class", "web-campaign-menu-item", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "click", "ngClass"], ["alt", "", "aria-hidden", "true", 3, "src"], [1, "my-account-panel"], [1, "account-section-heading"], [1, "eyebrow-title"], [1, "account-status-pill"], [1, "account-form-grid", 3, "ngSubmit", "formGroup"], [1, "account-avatar-uploader"], ["alt", "Profile", 3, "src", 4, "ngIf", "ngIfElse"], ["allowedExtensions", ".jpg,.jpeg,.png,.gif,.bmp,.webp,.svg", 3, "selected", "autoUpload", "multiple", "showFileList", "htmlAttributes"], ["cssClass", "e-outline", "formControlName", "username", "placeholder", "Username", "readonly", "true"], ["cssClass", "e-outline", "formControlName", "email", "placeholder", "Email", "readonly", "true"], ["cssClass", "e-outline", "formControlName", "firstName", "placeholder", "First Name"], ["role", "alert", 1, "profile-field-error"], ["cssClass", "e-outline", "formControlName", "lastName", "placeholder", "Last Name"], ["cssClass", "e-outline", "formControlName", "dob", "placeholder", "Date of Birth", "format", "MM/dd/yyyy"], ["cssClass", "e-outline", "formControlName", "phone", "placeholder", "(999) 999-9999", 3, "input"], [1, "span-2"], ["cssClass", "e-outline", "formControlName", "address", "placeholder", "Street Address"], ["cssClass", "e-outline", "formControlName", "city", "placeholder", "City"], ["cssClass", "e-outline", "formControlName", "state", "placeholder", "Select State", 3, "dataSource"], [1, "account-form-actions", "span-2"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "account-save-profile", 3, "disabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", "py-2", 3, "click", "disabled"], ["alt", "Profile", 3, "src"], ["src", "/assets/home-page-configuration/upload_img.svg", "alt", "", "aria-hidden", "true", 1, "account-upload-placeholder"], ["formControlName", "ein", "placeholder", "EIN", "readonly", "true"], ["formControlName", "url", "placeholder", "Organization URL"], ["formControlName", "email", "placeholder", "Email", "readonly", "true"], ["formControlName", "phone", "placeholder", "(999) 999-9999", 3, "input"], ["formControlName", "address", "placeholder", "Street Address"], ["formControlName", "city", "placeholder", "City"], ["formControlName", "state", "placeholder", "Select State", 3, "dataSource"], ["formControlName", "organizationTypes", "placeholder", "Select Organization Type", 3, "dataSource", "fields"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "disabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", "py-2", 3, "click"], [1, "my-account-panel", "security-grid"], [1, "account-card"], [1, "account-section-heading", "compact"], [1, "account-form-stack", 3, "ngSubmit", "formGroup"], ["cssClass", "e-outline", "formControlName", "currentPassword", "type", "password", "placeholder", "Current Password"], ["cssClass", "e-outline", "formControlName", "newPassword", "type", "password", "placeholder", "New Password"], [1, "security-card-action"], ["id", "password-requirements", 1, "account-helper"], ["ejs-button", "", "type", "submit", "aria-describedby", "password-requirements", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "disabled"], [3, "change", "disabled", "checked"], [1, "account-form-stack", 3, "formGroup"], ["cssClass", "e-outline", "formControlName", "method", "placeholder", "Select MFA Method", 3, "change", "dataSource", "fields"], [4, "ngIf"], ["ejs-button", "", "type", "button", "class", "btn custom-btn lightBtn py-2", 3, "disabled", "click", 4, "ngIf"], ["cssClass", "e-outline", "formControlName", "code", "placeholder", "6-digit code"], ["class", "totp-preview", 4, "ngIf"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "click", "disabled"], ["cssClass", "e-outline", "formControlName", "phone", "placeholder", "999-999-9999", 3, "input"], [1, "totp-preview"], ["alt", "Authenticator QR code", 3, "src"], [1, "account-inline-actions"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "dangerBtn", "py-2", 3, "click"], [1, "table-responsive", "table-shield-box"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "sortSettings", "dataSource", "allowPaging", "allowSorting", "pageSettings"], ["field", "message_datetime_str", "headerText", "Date", "width", "140", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "from_account_name", "headerText", "From", "width", "160", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "subject", "headerText", "Subject", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "message", "headerText", "Message", "width", "260", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Actions", "width", "100", "textAlign", "Center", "headerTextAlign", "Center"], [1, "campaign-row-actions", "web-grid-actions"], ["ejs-button", "", "type", "button", "title", "Delete Message", "aria-label", "Delete Message", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], [1, "account-filter-bar", 3, "formGroup"], ["formControlName", "year", 3, "change", "dataSource"], ["formControlName", "month", 3, "change", "dataSource", "fields"], ["field", "transactionDateStr", "headerText", "Date", "width", "130", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "sourceType", "headerText", "Source Type", "width", "160", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "transferType", "headerText", "Transfer Type", "width", "160", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "amount", "headerText", "Amount", "width", "120", "format", "C2", "type", "number", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "description", "headerText", "Description", "width", "260", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["routerLink", "/billing", 3, "queryParams"], [1, "account-metrics"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "dataSource", "allowPaging", "allowSorting", "pageSettings"], ["field", "name", "headerText", "Add-On", "width", "220", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "status_state", "headerText", "Status", "width", "140", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "purchased_unit_quantity", "headerText", "Quantity", "width", "120", "textAlign", "Right", "headerTextAlign", "Right"], [1, "account-social-list"], ["class", "account-social-card", 4, "ngFor", "ngForOf"], [1, "account-social-card"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", 3, "click"], ["role", "alert", "class", "profile-field-error", 4, "ngIf"], [1, "account-form-stack", "compose-dialog", 3, "ngSubmit", "formGroup"], ["cssClass", "e-outline", "formControlName", "to", "placeholder", "Recipient account name"], ["cssClass", "e-outline", "formControlName", "subject", "placeholder", "Subject"], ["cssClass", "e-outline", "formControlName", "message", "placeholder", "Message", 3, "multiline", "htmlAttributes"], [1, "account-form-actions"], ["ejs-button", "", "type", "submit", "cssClass", "compose-send", "iconCss", "bi bi-send", 3, "disabled", "isPrimary"], ["ejs-button", "", "type", "button", "cssClass", "compose-cancel", 3, "click", "disabled"]], template: function MyAccountPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 5)(2, "section", 6)(3, "article", 7)(4, "div", 8)(5, "div", 9)(6, "div", 10)(7, "h1", 11);
            i0.ɵɵtext(8);
            i0.ɵɵelementStart(9, "span", 12);
            i0.ɵɵtext(10);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 13)(12, "ol", 14)(13, "li", 15)(14, "a", 16);
            i0.ɵɵtext(15);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 17);
            i0.ɵɵtext(17);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(18, "div", 9)(19, "div", 18)(20, "div", 19);
            i0.ɵɵelement(21, "img", 20);
            i0.ɵɵelementStart(22, "span", 21);
            i0.ɵɵelement(23, "span", 22);
            i0.ɵɵtext(24, " Guide Me");
            i0.ɵɵelementEnd()()()()()()();
            i0.ɵɵelementStart(25, "section", 23)(26, "article", 24);
            i0.ɵɵtemplate(27, MyAccountPage_div_27_Template, 5, 1, "div", 25)(28, MyAccountPage_p_28_Template, 2, 2, "p", 26);
            i0.ɵɵelementStart(29, "div", 27)(30, "aside", 28)(31, "h2", 29);
            i0.ɵɵtext(32, "Navigation");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(33, MyAccountPage_ng_container_33_Template, 4, 2, "ng-container", 30);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(34, "section", 31)(35, "div", 32)(36, "div", 33)(37, "div", 34);
            i0.ɵɵelementContainerStart(38, 35);
            i0.ɵɵtemplate(39, MyAccountPage_section_39_Template, 51, 14, "section", 36)(40, MyAccountPage_section_40_Template, 37, 5, "section", 36)(41, MyAccountPage_section_41_Template, 51, 11, "section", 37)(42, MyAccountPage_section_42_Template, 23, 11, "section", 36)(43, MyAccountPage_section_43_Template, 4, 1, "section", 36)(44, MyAccountPage_section_44_Template, 23, 15, "section", 36)(45, MyAccountPage_section_45_Template, 33, 9, "section", 36)(46, MyAccountPage_section_46_Template, 9, 1, "section", 36);
            i0.ɵɵelementContainerEnd();
            i0.ɵɵelementEnd()()()()()()()();
            i0.ɵɵelementStart(47, "ejs-dialog", 38);
            i0.ɵɵlistener("close", function MyAccountPage_Template_ejs_dialog_close_47_listener() { return ctx.composeOpen.set(false); });
            i0.ɵɵtemplate(48, MyAccountPage_ng_template_48_Template, 16, 8, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.pageTitle(), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.pageTitleAccent());
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("routerLink", ctx.accountHome());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.accountHomeLabel());
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1(" ", ctx.activeLabel(), " ");
            i0.ɵɵadvance(10);
            i0.ɵɵproperty("ngIf", ctx.activeTab() !== "referrals");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("ngForOf", ctx.visibleMenuSections());
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("ngSwitch", ctx.activeTab());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngSwitchCase", "profile");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngSwitchCase", "organization");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngSwitchCase", "security");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngSwitchCase", "messages");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngSwitchCase", "referrals");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngSwitchCase", "banking");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngSwitchCase", "subscription");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngSwitchCase", "social");
            i0.ɵɵadvance();
            i0.ɵɵproperty("visible", ctx.composeOpen())("isModal", true)("showCloseIcon", true);
        } }, dependencies: [AccountWorkspaceHeaderComponent,
            ReferralDashboardComponent,
            ButtonModule, i1.ButtonComponent, DatePickerModule, i2.DatePickerComponent, DialogModule, i3.DialogComponent, DropDownListModule, i4.DropDownListComponent, GridModule, i5.GridComponent, i5.ColumnDirective, i5.ColumnsDirective, i5.AggregateColumnDirective, i5.AggregateColumnsDirective, MultiSelectModule, i4.MultiSelectComponent, NgClass,
            NgFor,
            NgIf,
            NgSwitch,
            NgSwitchCase,
            ReactiveFormsModule, i6.ɵNgNoValidate, i6.NgControlStatus, i6.NgControlStatusGroup, i6.FormGroupDirective, i6.FormControlName, RouterLink,
            SwitchModule, i1.SwitchComponent, TextBoxModule, i7.TextBoxComponent, UploaderModule, i7.UploaderComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MyAccountPage, [{
        type: Component,
        args: [{ selector: "app-my-account-page", imports: [
                    AccountWorkspaceHeaderComponent,
                    ReferralDashboardComponent,
                    ButtonModule,
                    DatePickerModule,
                    DialogModule,
                    DropDownListModule,
                    GridModule,
                    MultiSelectModule,
                    NgClass,
                    NgFor,
                    NgIf,
                    NgSwitch,
                    NgSwitchCase,
                    ReactiveFormsModule,
                    RouterLink,
                    SwitchModule,
                    TextBoxModule,
                    UploaderModule,
                ], providers: [PageService, SearchService, SortService], template: "<app-account-workspace-header />\n\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page my-account-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              {{ pageTitle() }}\n              <span class=\"light-text\">{{ pageTitleAccent() }}</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\">\n                  <a [routerLink]=\"accountHome()\">{{ accountHomeLabel() }}</a>\n                </li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  {{ activeLabel() }}\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div\n              class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\"\n            >\n              <img\n                src=\"/assets/management-console/profile-avatar.svg\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image my-account-guide-image\"\n              />\n              <span class=\"web-guide-me platform-guide-trigger\" aria-hidden=\"true\"\n                ><span class=\"web-guide-camera\"></span> Guide Me</span\n              >\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list web-campaign-list-section\">\n    <article class=\"container-new\">\n      <div *ngIf=\"activeTab() !== 'referrals'\" class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              [routerLink]=\"accountHome()\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3\"\n              >Go Back</a\n            >\n          </div>\n        </div>\n      </div>\n\n      <p\n        *ngIf=\"statusMessage()\"\n        class=\"home-config-status\"\n        [ngClass]=\"statusType()\"\n      >\n        {{ statusMessage() }}\n      </p>\n\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu my-account-sidebar\"\n          aria-label=\"My Account sections\"\n        >\n          <h2 class=\"web-menu-section-heading\">Navigation</h2>\n          <ng-container *ngFor=\"let section of visibleMenuSections()\">\n            <div class=\"my-account-menu-section\">{{ section.label }}</div>\n            <button\n              *ngFor=\"let item of menuItemsForSection(section.id)\"\n              ejs-button\n              type=\"button\"\n              class=\"web-campaign-menu-item\"\n              [ngClass]=\"{ active: activeTab() === item.id }\"\n              (click)=\"goTo(item)\"\n            >\n              <img [src]=\"item.icon\" alt=\"\" aria-hidden=\"true\" />\n              <span>{{ menuLabel(item) }}</span>\n            </button>\n          </ng-container>\n        </aside>\n\n        <section class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"tab-pane fade show active\">\n            <div class=\"profile-settings\">\n              <div class=\"crm-data-imp-box bg-light p-3 border-solid\">\n                <ng-container [ngSwitch]=\"activeTab()\">\n                  <section *ngSwitchCase=\"'profile'\" class=\"my-account-panel\">\n                    <div class=\"account-section-heading\">\n                      <div>\n                        <p class=\"eyebrow-title\">Account Profile</p>\n                        <h2>Personal Information</h2>\n                      </div>\n                      <span class=\"account-status-pill\"\n                        >{{ session()?.statusOfAccount || 'confirmed' }}</span\n                      >\n                    </div>\n\n                    <form\n                      [formGroup]=\"profileForm\"\n                      class=\"account-form-grid\"\n                      (ngSubmit)=\"saveProfile()\"\n                    >\n                      <div class=\"account-avatar-uploader\">\n                        <img\n                          *ngIf=\"profileImagePreview(); else uploadIcon\"\n                          [src]=\"profileImagePreview()\"\n                          alt=\"Profile\"\n                        />\n                        <ng-template #uploadIcon\n                          ><img\n                            src=\"/assets/home-page-configuration/upload_img.svg\"\n                            class=\"account-upload-placeholder\"\n                            alt=\"\"\n                            aria-hidden=\"true\"\n                        /></ng-template>\n                        <ejs-uploader\n                          [autoUpload]=\"false\"\n                          [multiple]=\"false\"\n                          [showFileList]=\"false\"\n                          allowedExtensions=\".jpg,.jpeg,.png,.gif,.bmp,.webp,.svg\"\n                          (selected)=\"selectProfileImage($event)\"\n                          [htmlAttributes]=\"{ 'aria-label': 'Upload profile image' }\"\n                        />\n                        <p>Upload image or Drag image here</p>\n                      </div>\n\n                      <label\n                        >Username<ejs-textbox\n                          cssClass=\"e-outline\"\n                          formControlName=\"username\"\n                          placeholder=\"Username\"\n                          readonly=\"true\"\n                        ></ejs-textbox\n                      ></label>\n                      <label\n                        >Email<ejs-textbox\n                          cssClass=\"e-outline\"\n                          formControlName=\"email\"\n                          placeholder=\"Email\"\n                          readonly=\"true\"\n                        ></ejs-textbox\n                      ></label>\n                      <label\n                        >First Name<ejs-textbox\n                          cssClass=\"e-outline\"\n                          formControlName=\"firstName\"\n                          placeholder=\"First Name\"\n                        ></ejs-textbox>\n                        @if ( profileForm.controls.firstName.touched &&\n                        profileForm.controls.firstName.invalid ) {\n                        <small class=\"profile-field-error\" role=\"alert\"\n                          >First Name is required.</small\n                        >\n                        }\n                      </label>\n                      <label\n                        >Last Name<ejs-textbox\n                          cssClass=\"e-outline\"\n                          formControlName=\"lastName\"\n                          placeholder=\"Last Name\"\n                        ></ejs-textbox>\n                        @if ( profileForm.controls.lastName.touched &&\n                        profileForm.controls.lastName.invalid ) {\n                        <small class=\"profile-field-error\" role=\"alert\"\n                          >Last Name is required.</small\n                        >\n                        }\n                      </label>\n                      <label\n                        >Date of Birth<ejs-datepicker\n                          cssClass=\"e-outline\"\n                          formControlName=\"dob\"\n                          placeholder=\"Date of Birth\"\n                          format=\"MM/dd/yyyy\"\n                        ></ejs-datepicker\n                      ></label>\n                      <label\n                        >Phone<ejs-textbox\n                          cssClass=\"e-outline\"\n                          formControlName=\"phone\"\n                          placeholder=\"(999) 999-9999\"\n                          (input)=\"formatProfilePhone()\"\n                        ></ejs-textbox\n                      ></label>\n                      <label class=\"span-2\"\n                        >Address<ejs-textbox\n                          cssClass=\"e-outline\"\n                          formControlName=\"address\"\n                          placeholder=\"Street Address\"\n                        ></ejs-textbox\n                      ></label>\n                      <label\n                        >City<ejs-textbox\n                          cssClass=\"e-outline\"\n                          formControlName=\"city\"\n                          placeholder=\"City\"\n                        ></ejs-textbox\n                      ></label>\n                      <label\n                        >State<ejs-dropdownlist\n                          cssClass=\"e-outline\"\n                          formControlName=\"state\"\n                          [dataSource]=\"states\"\n                          placeholder=\"Select State\"\n                        ></ejs-dropdownlist\n                      ></label>\n                      <div class=\"account-form-actions span-2\">\n                        <button\n                          ejs-button\n                          type=\"submit\"\n                          class=\"btn custom-btn addstoreBtn py-2 account-save-profile\"\n                          [disabled]=\"loading()\"\n                        >\n                          Save Profile\n                        </button>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn custom-btn lightBtn py-2\"\n                          (click)=\"cancelProfile()\"\n                          [disabled]=\"loading()\"\n                        >\n                          Cancel\n                        </button>\n                      </div>\n                    </form>\n                  </section>\n\n                  <section\n                    *ngSwitchCase=\"'organization'\"\n                    class=\"my-account-panel\"\n                  >\n                    <div class=\"account-section-heading\">\n                      <div>\n                        <p class=\"eyebrow-title\">Organization</p>\n                        <h2>Organization Profile</h2>\n                      </div>\n                    </div>\n\n                    <form\n                      [formGroup]=\"organizationForm\"\n                      class=\"account-form-grid\"\n                      (ngSubmit)=\"saveOrganizationProfile()\"\n                    >\n                      <label\n                        >EIN<ejs-textbox\n                          formControlName=\"ein\"\n                          placeholder=\"EIN\"\n                          readonly=\"true\"\n                        ></ejs-textbox\n                      ></label>\n                      <label\n                        >Public URL<ejs-textbox\n                          formControlName=\"url\"\n                          placeholder=\"Organization URL\"\n                        ></ejs-textbox\n                      ></label>\n                      <label\n                        >Email<ejs-textbox\n                          formControlName=\"email\"\n                          placeholder=\"Email\"\n                          readonly=\"true\"\n                        ></ejs-textbox\n                      ></label>\n                      <label\n                        >Phone<ejs-textbox\n                          formControlName=\"phone\"\n                          placeholder=\"(999) 999-9999\"\n                          (input)=\"formatOrganizationPhone()\"\n                        ></ejs-textbox\n                      ></label>\n                      <label class=\"span-2\"\n                        >Address<ejs-textbox\n                          formControlName=\"address\"\n                          placeholder=\"Street Address\"\n                        ></ejs-textbox\n                      ></label>\n                      <label\n                        >City<ejs-textbox\n                          formControlName=\"city\"\n                          placeholder=\"City\"\n                        ></ejs-textbox\n                      ></label>\n                      <label\n                        >State<ejs-dropdownlist\n                          formControlName=\"state\"\n                          [dataSource]=\"states\"\n                          placeholder=\"Select State\"\n                        ></ejs-dropdownlist\n                      ></label>\n                      <label class=\"span-2\"\n                        >Organization Type<ejs-multiselect\n                          formControlName=\"organizationTypes\"\n                          [dataSource]=\"organizationTypes()\"\n                          [fields]=\"organizationTypeFields\"\n                          placeholder=\"Select Organization Type\"\n                        ></ejs-multiselect\n                      ></label>\n                      <div class=\"account-form-actions span-2\">\n                        <button\n                          ejs-button\n                          type=\"submit\"\n                          class=\"btn custom-btn addstoreBtn py-2\"\n                          [disabled]=\"loading()\"\n                        >\n                          Save Organization\n                        </button>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn custom-btn lightBtn py-2\"\n                          (click)=\"loadProfile()\"\n                        >\n                          Cancel\n                        </button>\n                      </div>\n                    </form>\n                  </section>\n\n                  <section\n                    *ngSwitchCase=\"'security'\"\n                    class=\"my-account-panel security-grid\"\n                  >\n                    <div class=\"account-card\">\n                      <div class=\"account-section-heading compact\">\n                        <div>\n                          <p class=\"eyebrow-title\">Security</p>\n                          <h2>Change Password</h2>\n                        </div>\n                      </div>\n                      <form\n                        [formGroup]=\"passwordForm\"\n                        class=\"account-form-stack\"\n                        (ngSubmit)=\"changePassword()\"\n                      >\n                        <label\n                          >Current Password<ejs-textbox\n                            cssClass=\"e-outline\"\n                            formControlName=\"currentPassword\"\n                            type=\"password\"\n                            placeholder=\"Current Password\"\n                          ></ejs-textbox\n                        ></label>\n                        <label\n                          >New Password<ejs-textbox\n                            cssClass=\"e-outline\"\n                            formControlName=\"newPassword\"\n                            type=\"password\"\n                            placeholder=\"New Password\"\n                          ></ejs-textbox\n                        ></label>\n                        <div class=\"security-card-action\">\n                          <div\n                            class=\"account-helper\"\n                            id=\"password-requirements\"\n                          >\n                            <strong>New password requirements</strong>\n                            <ul>\n                              <li>At least 8 characters</li>\n                              <li>\n                                At least one uppercase letter and one lowercase\n                                letter\n                              </li>\n                              <li>At least one number</li>\n                              <li>\n                                At least one special character: $ &#64; ^ ! % *\n                                ? &amp;\n                              </li>\n                            </ul>\n                          </div>\n                          <button\n                            ejs-button\n                            type=\"submit\"\n                            class=\"btn custom-btn addstoreBtn py-2\"\n                            [disabled]=\"loading()\"\n                            aria-describedby=\"password-requirements\"\n                          >\n                            Change Password\n                          </button>\n                        </div>\n                      </form>\n                    </div>\n\n                    <div class=\"account-card\">\n                      <div class=\"account-section-heading compact\">\n                        <div>\n                          <p class=\"eyebrow-title\">\n                            Multi-Factor Authentication\n                          </p>\n                          <h2>MFA Settings</h2>\n                        </div>\n                        <ejs-switch\n                          [disabled]=\"loading()\"\n                          [checked]=\"mfaEnabled()\"\n                          (change)=\"toggleMfa($event)\"\n                        ></ejs-switch>\n                      </div>\n                      <form [formGroup]=\"mfaForm\" class=\"account-form-stack\">\n                        <label\n                          >MFA Method<ejs-dropdownlist\n                            cssClass=\"e-outline\"\n                            formControlName=\"method\"\n                            [dataSource]=\"mfaMethods\"\n                            [fields]=\"mfaFields\"\n                            placeholder=\"Select MFA Method\"\n                            (change)=\"mfaMethodChanged()\"\n                          ></ejs-dropdownlist\n                        ></label>\n                        <label *ngIf=\"mfaForm.value.method === 'SMS'\"\n                          >Phone Number<ejs-textbox\n                            cssClass=\"e-outline\"\n                            formControlName=\"phone\"\n                            placeholder=\"999-999-9999\"\n                            (input)=\"formatMfaPhone()\"\n                          ></ejs-textbox\n                        ></label>\n                        <button\n                          *ngIf=\"mfaForm.value.method === 'SMS'\"\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn custom-btn lightBtn py-2\"\n                          [disabled]=\"loading()\"\n                          (click)=\"sendMfaCode()\"\n                        >\n                          Send Code\n                        </button>\n                        <label\n                          >Verification Code<ejs-textbox\n                            cssClass=\"e-outline\"\n                            formControlName=\"code\"\n                            placeholder=\"6-digit code\"\n                          ></ejs-textbox\n                        ></label>\n                        <div *ngIf=\"totpQrCode()\" class=\"totp-preview\">\n                          <img\n                            [src]=\"totpQrCode()\"\n                            alt=\"Authenticator QR code\"\n                          />\n                        </div>\n                        <div class=\"security-card-action\">\n                          <button\n                            ejs-button\n                            type=\"button\"\n                            class=\"btn custom-btn addstoreBtn py-2\"\n                            [disabled]=\"loading()\"\n                            (click)=\"verifyMfaCode()\"\n                          >\n                            Verify MFA\n                          </button>\n                        </div>\n                      </form>\n                    </div>\n                  </section>\n\n                  <section *ngSwitchCase=\"'messages'\" class=\"my-account-panel\">\n                    <div class=\"account-section-heading\">\n                      <div>\n                        <p class=\"eyebrow-title\">Inbox</p>\n                        <h2>Messages</h2>\n                      </div>\n                      <div class=\"account-inline-actions\">\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn custom-btn lightBtn py-2\"\n                          (click)=\"openCompose()\"\n                        >\n                          Compose\n                        </button>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn custom-btn dangerBtn py-2\"\n                          (click)=\"deleteAllMessages()\"\n                        >\n                          Delete All\n                        </button>\n                      </div>\n                    </div>\n                    <div class=\"table-responsive table-shield-box\">\n                      <ejs-grid #platformDateGrid1\n                        [sortSettings]=\"{ columns: [{ field: 'message_datetime_str', direction: 'Descending' }] }\"\n                        class=\"campaign-sync-grid table table-striped table-bordered\"\n                        [dataSource]=\"messages()\"\n                        [allowPaging]=\"true\"\n                        [allowSorting]=\"true\"\n                        [pageSettings]=\"pageSettings\"\n                      >\n                        <e-columns>\n                          <e-column\n                            [sortComparer]=\"compareGridDates(platformDateGrid1, 'message_datetime_str')\"\n                            field=\"message_datetime_str\"\n                            headerText=\"Date\"\n                            width=\"140\"\n                            textAlign=\"Left\"\n                            headerTextAlign=\"Left\"\n                          ></e-column>\n                          <e-column\n                            field=\"from_account_name\"\n                            headerText=\"From\"\n                            width=\"160\"\n                            clipMode=\"EllipsisWithTooltip\"\n                            textAlign=\"Left\"\n                            headerTextAlign=\"Left\"\n                          ></e-column>\n                          <e-column\n                            field=\"subject\"\n                            headerText=\"Subject\"\n                            width=\"220\"\n                            clipMode=\"EllipsisWithTooltip\"\n                            textAlign=\"Left\"\n                            headerTextAlign=\"Left\"\n                          ></e-column>\n                          <e-column\n                            field=\"message\"\n                            headerText=\"Message\"\n                            width=\"260\"\n                            clipMode=\"EllipsisWithTooltip\"\n                            textAlign=\"Left\"\n                            headerTextAlign=\"Left\"\n                          ></e-column>\n                          <e-column\n                            headerText=\"Actions\"\n                            width=\"100\"\n                            textAlign=\"Center\"\n                            headerTextAlign=\"Center\"\n                          >\n                            <ng-template #template let-data>\n                              <div\n                                class=\"campaign-row-actions web-grid-actions\"\n                              >\n                                <button\n                                  ejs-button\n                                  type=\"button\"\n                                  title=\"Delete Message\"\n                                  aria-label=\"Delete Message\"\n                                  (click)=\"deleteMessage(data)\"\n                                >\n                                  <i\n                                    class=\"bi bi-trash2\"\n                                    aria-hidden=\"true\"\n                                  ></i>\n                                </button>\n                              </div>\n                            </ng-template>\n                          </e-column>\n                        </e-columns>\n                      </ejs-grid>\n                    </div>\n                  </section>\n\n                  <section *ngSwitchCase=\"'referrals'\" class=\"my-account-panel\">\n                    <app-referral-dashboard>\n                      <a\n                        ejs-button\n                        [routerLink]=\"accountHome()\"\n                        class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3\"\n                        >Go Back</a\n                      >\n                    </app-referral-dashboard>\n                  </section>\n\n                  <section *ngSwitchCase=\"'banking'\" class=\"my-account-panel\">\n                    <div class=\"account-section-heading\">\n                      <div>\n                        <p class=\"eyebrow-title\">Payment Activity</p>\n                        <h2>Banking Activities</h2>\n                      </div>\n                    </div>\n                    <form\n                      [formGroup]=\"bankingFilterForm\"\n                      class=\"account-filter-bar\"\n                    >\n                      <label\n                        >Year<ejs-dropdownlist\n                          formControlName=\"year\"\n                          [dataSource]=\"years\"\n                          (change)=\"loadBankingActivities()\"\n                        ></ejs-dropdownlist\n                      ></label>\n                      <label\n                        >Month<ejs-dropdownlist\n                          formControlName=\"month\"\n                          [dataSource]=\"months\"\n                          [fields]=\"monthFields\"\n                          (change)=\"loadBankingActivities()\"\n                        ></ejs-dropdownlist\n                      ></label>\n                    </form>\n                    <div class=\"table-responsive table-shield-box\">\n                      <ejs-grid #platformDateGrid2\n                        [sortSettings]=\"{ columns: [{ field: 'transactionDateStr', direction: 'Descending' }] }\"\n                        class=\"campaign-sync-grid table table-striped table-bordered\"\n                        [dataSource]=\"bankingActivities()\"\n                        [allowPaging]=\"true\"\n                        [allowSorting]=\"true\"\n                        [pageSettings]=\"pageSettings\"\n                      >\n                        <e-columns>\n                          <e-column\n                            [sortComparer]=\"compareGridDates(platformDateGrid2, 'transactionDateStr')\"\n                            field=\"transactionDateStr\"\n                            headerText=\"Date\"\n                            width=\"130\"\n                            textAlign=\"Left\"\n                            headerTextAlign=\"Left\"\n                          ></e-column>\n                          <e-column\n                            field=\"sourceType\"\n                            headerText=\"Source Type\"\n                            width=\"160\"\n                            textAlign=\"Left\"\n                            headerTextAlign=\"Left\"\n                          ></e-column>\n                          <e-column\n                            field=\"transferType\"\n                            headerText=\"Transfer Type\"\n                            width=\"160\"\n                            textAlign=\"Left\"\n                            headerTextAlign=\"Left\"\n                          ></e-column>\n                          <e-column\n                            field=\"amount\"\n                            headerText=\"Amount\"\n                            width=\"120\"\n                            format=\"C2\"\n                            type=\"number\"\n                            textAlign=\"Right\"\n                            headerTextAlign=\"Right\"\n                          ></e-column>\n                          <e-column\n                            field=\"description\"\n                            headerText=\"Description\"\n                            width=\"260\"\n                            clipMode=\"EllipsisWithTooltip\"\n                            textAlign=\"Left\"\n                            headerTextAlign=\"Left\"\n                          ></e-column>\n                        </e-columns>\n                      </ejs-grid>\n                    </div>\n                  </section>\n\n                  <section\n                    *ngSwitchCase=\"'subscription'\"\n                    class=\"my-account-panel\"\n                  >\n                    <div class=\"account-section-heading\">\n                      <div>\n                        <p class=\"eyebrow-title\">Billing</p>\n                        <h2>Subscription</h2>\n                        <a\n                          routerLink=\"/billing\"\n                          [queryParams]=\"{ sub_upg: 'true' }\"\n                          >View available subscription upgrades</a\n                        >\n                      </div>\n                      <button\n                        ejs-button\n                        type=\"button\"\n                        class=\"btn custom-btn dangerBtn py-2\"\n                        (click)=\"cancelSubscription()\"\n                      >\n                        Cancel Subscription\n                      </button>\n                    </div>\n                    <div class=\"account-metrics\">\n                      <div>\n                        <span>Current Plan</span\n                        ><strong>{{ subscriptionPlan() }}</strong>\n                      </div>\n                      <div>\n                        <span>Billing Cycle</span\n                        ><strong>{{ subscriptionCycle() }}</strong>\n                      </div>\n                      <div>\n                        <span>Default Payment</span\n                        ><strong>{{ defaultPaymentSource() }}</strong>\n                      </div>\n                    </div>\n                    <div class=\"table-responsive table-shield-box\">\n                      <ejs-grid\n                        class=\"campaign-sync-grid table table-striped table-bordered\"\n                        [dataSource]=\"subscriptionAddons()\"\n                        [allowPaging]=\"true\"\n                        [allowSorting]=\"true\"\n                        [pageSettings]=\"pageSettings\"\n                      >\n                        <e-columns>\n                          <e-column\n                            field=\"name\"\n                            headerText=\"Add-On\"\n                            width=\"220\"\n                            textAlign=\"Left\"\n                            headerTextAlign=\"Left\"\n                          ></e-column>\n                          <e-column\n                            field=\"status_state\"\n                            headerText=\"Status\"\n                            width=\"140\"\n                            textAlign=\"Left\"\n                            headerTextAlign=\"Left\"\n                          ></e-column>\n                          <e-column\n                            field=\"purchased_unit_quantity\"\n                            headerText=\"Quantity\"\n                            width=\"120\"\n                            textAlign=\"Right\"\n                            headerTextAlign=\"Right\"\n                          ></e-column>\n                        </e-columns>\n                      </ejs-grid>\n                    </div>\n                  </section>\n\n                  <section *ngSwitchCase=\"'social'\" class=\"my-account-panel\">\n                    <div class=\"account-section-heading\">\n                      <div>\n                        <p class=\"eyebrow-title\">Connected Accounts</p>\n                        <h2>Social Platforms</h2>\n                      </div>\n                    </div>\n                    <div class=\"account-social-list\">\n                      <div\n                        *ngFor=\"let platform of socialPlatforms\"\n                        class=\"account-social-card\"\n                      >\n                        <strong>{{ platform }}</strong>\n                        <span>{{ socialConnectionStatus(platform) }}</span>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn custom-btn greenBtn py-2\"\n                          (click)=\"authorizeSocial(platform)\"\n                        >\n                          Connect\n                        </button>\n                      </div>\n                    </div>\n                  </section>\n                </ng-container>\n              </div>\n            </div>\n          </div>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n\n<ejs-dialog\n  header=\"Compose Message\"\n  cssClass=\"account-compose-dialog\"\n  width=\"560px\"\n  [visible]=\"composeOpen()\"\n  [isModal]=\"true\"\n  [showCloseIcon]=\"true\"\n  (close)=\"composeOpen.set(false)\"\n>\n  <ng-template #content>\n    <p\n      *ngIf=\"statusType() === 'error' && statusMessage()\"\n      role=\"alert\"\n      class=\"profile-field-error\"\n    >\n      {{ statusMessage() }}\n    </p>\n    <form\n      [formGroup]=\"composeForm\"\n      class=\"account-form-stack compose-dialog\"\n      (ngSubmit)=\"sendMessage()\"\n    >\n      <label\n        >To<ejs-textbox\n          cssClass=\"e-outline\"\n          formControlName=\"to\"\n          placeholder=\"Recipient account name\"\n        ></ejs-textbox\n      ></label>\n      <label\n        >Subject<ejs-textbox\n          cssClass=\"e-outline\"\n          formControlName=\"subject\"\n          placeholder=\"Subject\"\n        ></ejs-textbox\n      ></label>\n      <label\n        >Message<ejs-textbox\n          cssClass=\"e-outline\"\n          formControlName=\"message\"\n          [multiline]=\"true\"\n          [htmlAttributes]=\"{ rows: '5' }\"\n          placeholder=\"Message\"\n        ></ejs-textbox\n      ></label>\n      <div class=\"account-form-actions\">\n        <button\n          ejs-button\n          type=\"submit\"\n          [disabled]=\"loading()\"\n          cssClass=\"compose-send\"\n          iconCss=\"bi bi-send\"\n          [isPrimary]=\"true\"\n        >\n          Send Message\n        </button>\n        <button\n          ejs-button\n          type=\"button\"\n          [disabled]=\"loading()\"\n          cssClass=\"compose-cancel\"\n          (click)=\"composeOpen.set(false)\"\n        >\n          Cancel\n        </button>\n      </div>\n    </form>\n  </ng-template>\n</ejs-dialog>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(MyAccountPage, { className: "MyAccountPage", filePath: "src/app/features/my-account/my-account.page.ts", lineNumber: 145 }); })();
function firstRecord(value) {
    return Array.isArray(value) &&
        typeof value[0] === "object" &&
        value[0] !== null
        ? value[0]
        : null;
}
function recordValue(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value)
        ? value
        : null;
}
function arrayValue(value) {
    return Array.isArray(value)
        ? value.filter((item) => typeof item === "object" && item !== null && !Array.isArray(item))
        : [];
}
