import { toSignal } from '@angular/core/rxjs-interop';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { Component, Input, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule, CheckBoxModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { GridModule, PageService, SearchService, SortService, } from '@syncfusion/ej2-angular-grids';
import { firstValueFrom } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { confirmAction } from '../ui/confirm-action';
import { SponsorshipService } from './sponsorship.service';
import { arrayFromApi, objectFromApi } from '../../core/api/api-response';
import { normalizePackage, packageRequest, } from './sponsorship-package.model';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "@angular/forms";
import * as i3 from "@syncfusion/ej2-angular-buttons";
import * as i4 from "@syncfusion/ej2-angular-inputs";
import * as i5 from "@syncfusion/ej2-angular-grids";
const _c0 = () => ({ "aria-label": "Package Name" });
const _c1 = (a0, a1) => ({ "is-invalid": a0, "is-valid": a1 });
const _c2 = () => ({ "aria-label": "Display Name" });
const _c3 = () => ({ "aria-label": "Description" });
const _c4 = () => ({ "aria-label": "Price (USD)" });
const _c5 = () => ({ "aria-label": "Quantity Available" });
const _c6 = () => ({ "aria-label": "Display Order" });
const _c7 = () => ({ "aria-label": "Available" });
const _c8 = () => ({ "aria-label": "Included Admissions (Tickets)" });
const _c9 = a0 => ({ "is-invalid": a0 });
const _c10 = a0 => ({ "aria-label": a0 });
function SponsorshipPackagesComponent_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 4);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("e-error", ctx_r0.failed());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.message());
} }
function SponsorshipPackagesComponent_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 4);
    i0.ɵɵtext(1, "Loading or saving packages\u2026");
    i0.ɵɵelementEnd();
} }
function SponsorshipPackagesComponent_Conditional_2_small_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 83);
    i0.ɵɵtext(1, " Package Name is required ");
    i0.ɵɵelementEnd();
} }
function SponsorshipPackagesComponent_Conditional_2_small_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 83);
    i0.ɵɵtext(1, " Display Name is required ");
    i0.ɵɵelementEnd();
} }
function SponsorshipPackagesComponent_Conditional_2_img_41_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 84);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("src", ctx_r0.formValue().icon, i0.ɵɵsanitizeUrl);
} }
function SponsorshipPackagesComponent_Conditional_2_div_46_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 87);
    i0.ɵɵlistener("click", function SponsorshipPackagesComponent_Conditional_2_div_46_button_1_Template_button_click_0_listener() { const icon_r4 = i0.ɵɵrestoreView(_r3).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.selectIcon(icon_r4)); });
    i0.ɵɵelement(1, "img", 88);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const icon_r4 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵclassProp("active", ctx_r0.formValue().icon === icon_r4.Url);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵattribute("aria-label", icon_r4.ImageTypeID)("aria-pressed", ctx_r0.formValue().icon === icon_r4.Url);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", icon_r4.Url, i0.ɵɵsanitizeUrl)("alt", icon_r4.ImageTypeID);
} }
function SponsorshipPackagesComponent_Conditional_2_div_46_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 85);
    i0.ɵɵtemplate(1, SponsorshipPackagesComponent_Conditional_2_div_46_button_1_Template, 2, 7, "button", 86);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.icons());
} }
function SponsorshipPackagesComponent_Conditional_2_small_47_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 83);
    i0.ɵɵtext(1, " Icon is required ");
    i0.ɵɵelementEnd();
} }
function SponsorshipPackagesComponent_Conditional_2_div_54_small_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 83);
    i0.ɵɵtext(1, " Description is required ");
    i0.ɵɵelementEnd();
} }
function SponsorshipPackagesComponent_Conditional_2_div_54_small_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 83);
    i0.ɵɵtext(1, " Description cannot exceed 500 characters ");
    i0.ɵɵelementEnd();
} }
function SponsorshipPackagesComponent_Conditional_2_div_54_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtemplate(1, SponsorshipPackagesComponent_Conditional_2_div_54_small_1_Template, 2, 0, "small", 26)(2, SponsorshipPackagesComponent_Conditional_2_div_54_small_2_Template, 2, 0, "small", 26);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.form.get("description")?.errors?.["required"] || ctx_r0.form.get("description")?.errors?.["whitespace"]);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.form.get("description")?.errors?.["maxlength"]);
} }
function SponsorshipPackagesComponent_Conditional_2_div_73_small_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 83);
    i0.ɵɵtext(1, " Price is required ");
    i0.ɵɵelementEnd();
} }
function SponsorshipPackagesComponent_Conditional_2_div_73_small_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 83);
    i0.ɵɵtext(1, " Price cannot be negative ");
    i0.ɵɵelementEnd();
} }
function SponsorshipPackagesComponent_Conditional_2_div_73_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtemplate(1, SponsorshipPackagesComponent_Conditional_2_div_73_small_1_Template, 2, 0, "small", 26)(2, SponsorshipPackagesComponent_Conditional_2_div_73_small_2_Template, 2, 0, "small", 26);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.form.get("price")?.errors?.["required"]);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.form.get("price")?.errors?.["min"]);
} }
function SponsorshipPackagesComponent_Conditional_2_div_80_small_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 83);
    i0.ɵɵtext(1, "Quantity Available is required");
    i0.ɵɵelementEnd();
} }
function SponsorshipPackagesComponent_Conditional_2_div_80_small_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 83);
    i0.ɵɵtext(1, "Quantity Available cannot be negative");
    i0.ɵɵelementEnd();
} }
function SponsorshipPackagesComponent_Conditional_2_div_80_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtemplate(1, SponsorshipPackagesComponent_Conditional_2_div_80_small_1_Template, 2, 0, "small", 26)(2, SponsorshipPackagesComponent_Conditional_2_div_80_small_2_Template, 2, 0, "small", 26);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.form.get("quantity_available")?.errors?.["required"]);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.form.get("quantity_available")?.errors?.["min"]);
} }
function SponsorshipPackagesComponent_Conditional_2_div_89_small_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 83);
    i0.ɵɵtext(1, "Display Order is required");
    i0.ɵɵelementEnd();
} }
function SponsorshipPackagesComponent_Conditional_2_div_89_small_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 83);
    i0.ɵɵtext(1, "Display Order must be at least 1");
    i0.ɵɵelementEnd();
} }
function SponsorshipPackagesComponent_Conditional_2_div_89_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtemplate(1, SponsorshipPackagesComponent_Conditional_2_div_89_small_1_Template, 2, 0, "small", 26)(2, SponsorshipPackagesComponent_Conditional_2_div_89_small_2_Template, 2, 0, "small", 26);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.form.get("display_order")?.errors?.["required"]);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.form.get("display_order")?.errors?.["min"]);
} }
function SponsorshipPackagesComponent_Conditional_2_div_130_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 94);
    i0.ɵɵlistener("click", function SponsorshipPackagesComponent_Conditional_2_div_130_Conditional_3_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r6); const i_r7 = i0.ɵɵnextContext().index; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.moveBenefit(i_r7, -1)); });
    i0.ɵɵelement(1, "i", 95);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 94);
    i0.ɵɵlistener("click", function SponsorshipPackagesComponent_Conditional_2_div_130_Conditional_3_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r6); const i_r7 = i0.ɵɵnextContext().index; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.moveBenefit(i_r7, 1)); });
    i0.ɵɵelement(3, "i", 96);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const i_r7 = i0.ɵɵnextContext().index;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy() || i_r7 === 0);
    i0.ɵɵattribute("aria-label", "Move benefit " + (i_r7 + 1) + " up");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy() || i_r7 === ctx_r0.form.controls.benefits.length - 1);
    i0.ɵɵattribute("aria-label", "Move benefit " + (i_r7 + 1) + " down");
} }
function SponsorshipPackagesComponent_Conditional_2_div_130_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 89)(1, "span", 51);
    i0.ɵɵelement(2, "i", 90);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(3, SponsorshipPackagesComponent_Conditional_2_div_130_Conditional_3_Template, 4, 4);
    i0.ɵɵelement(4, "ejs-textbox", 91);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(5, "button", 92);
    i0.ɵɵlistener("click", function SponsorshipPackagesComponent_Conditional_2_div_130_Template_button_click_5_listener() { const i_r7 = i0.ɵɵrestoreView(_r5).index; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.removeBenefit(i_r7)); });
    i0.ɵɵelement(6, "i", 93);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const i_r7 = ctx.index;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r0.packageId ? 3 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("id", "benefit_" + i_r7)("htmlAttributes", i0.ɵɵpureFunction1(8, _c10, "Benefit " + (i_r7 + 1)))("formControlName", i_r7)("placeholder", ctx_r0.benefitPlaceholders[i_r7] || "Enter package benefit");
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy() || ctx_r0.form.controls.benefits.length <= 1);
    i0.ɵɵattribute("aria-label", "Remove benefit " + (i_r7 + 1))("title", "Remove benefit " + (i_r7 + 1));
} }
function SponsorshipPackagesComponent_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainer(0, 5);
    i0.ɵɵelementStart(1, "div", 6)(2, "div", 7)(3, "div", 8)(4, "div", 9)(5, "a", 10);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 11)(8, "button", 12);
    i0.ɵɵlistener("click", function SponsorshipPackagesComponent_Conditional_2_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.save()); });
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(10, "div", 13)(11, "div", 14)(12, "form", 15);
    i0.ɵɵlistener("ngSubmit", function SponsorshipPackagesComponent_Conditional_2_Template_form_ngSubmit_12_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.save()); });
    i0.ɵɵelementStart(13, "div", 16)(14, "div", 17)(15, "div", 18)(16, "div", 19)(17, "h5", 20);
    i0.ɵɵtext(18, " Package Details ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "div", 21)(20, "div", 22)(21, "label", 23);
    i0.ɵɵtext(22, " Package Name");
    i0.ɵɵelementStart(23, "span", 24);
    i0.ɵɵtext(24, "*");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(25, "ejs-textbox", 25);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(26, SponsorshipPackagesComponent_Conditional_2_small_26_Template, 2, 0, "small", 26);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "div", 22)(28, "label", 27);
    i0.ɵɵtext(29, " Display Name ");
    i0.ɵɵelementStart(30, "span", 24);
    i0.ɵɵtext(31, "*");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(32, "ejs-textbox", 28);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(33, SponsorshipPackagesComponent_Conditional_2_small_33_Template, 2, 0, "small", 26);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "div", 29)(35, "label", 30);
    i0.ɵɵtext(36, " Icon ");
    i0.ɵɵelementStart(37, "span", 24);
    i0.ɵɵtext(38, "*");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(39, "div", 31)(40, "div", 32);
    i0.ɵɵtemplate(41, SponsorshipPackagesComponent_Conditional_2_img_41_Template, 1, 1, "img", 33);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(42, "div", 34)(43, "button", 35);
    i0.ɵɵlistener("click", function SponsorshipPackagesComponent_Conditional_2_Template_button_click_43_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.showIcons.set(!ctx_r0.showIcons())); });
    i0.ɵɵelement(44, "i", 36);
    i0.ɵɵtext(45, " Change Icon ");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(46, SponsorshipPackagesComponent_Conditional_2_div_46_Template, 2, 1, "div", 37);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(47, SponsorshipPackagesComponent_Conditional_2_small_47_Template, 2, 0, "small", 26);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(48, "div", 38)(49, "label", 39);
    i0.ɵɵtext(50, " Description ");
    i0.ɵɵelementStart(51, "span", 24);
    i0.ɵɵtext(52, "*");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(53, "ejs-textbox", 40);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(54, SponsorshipPackagesComponent_Conditional_2_div_54_Template, 3, 2, "div", 41);
    i0.ɵɵelementStart(55, "div", 42);
    i0.ɵɵtext(56);
    i0.ɵɵelementEnd()()()()()();
    i0.ɵɵelementStart(57, "div", 17)(58, "div", 18)(59, "div", 19)(60, "h5", 20);
    i0.ɵɵtext(61, " Pricing & Availability ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(62, "div", 21)(63, "div", 43)(64, "label", 44);
    i0.ɵɵtext(65, " Price (USD) ");
    i0.ɵɵelementStart(66, "span", 24);
    i0.ɵɵtext(67, "*");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(68, "div", 45)(69, "span", 46);
    i0.ɵɵtext(70, "$");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(71, "div", 47);
    i0.ɵɵelement(72, "ejs-numerictextbox", 48);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(73, SponsorshipPackagesComponent_Conditional_2_div_73_Template, 3, 2, "div", 41);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(74, "div", 43)(75, "label", 49);
    i0.ɵɵtext(76, " Quantity Available ");
    i0.ɵɵelementStart(77, "span", 24);
    i0.ɵɵtext(78, "*");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(79, "ejs-numerictextbox", 50);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(80, SponsorshipPackagesComponent_Conditional_2_div_80_Template, 3, 2, "div", 41);
    i0.ɵɵelementStart(81, "small", 51);
    i0.ɵɵtext(82, " Enter 0 for unlimited ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(83, "div", 43)(84, "label", 52);
    i0.ɵɵtext(85, " Display Order ");
    i0.ɵɵelementStart(86, "span", 24);
    i0.ɵɵtext(87, "*");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(88, "ejs-numerictextbox", 53);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(89, SponsorshipPackagesComponent_Conditional_2_div_89_Template, 3, 2, "div", 41);
    i0.ɵɵelementStart(90, "small", 51);
    i0.ɵɵtext(91, " Lower numbers appear first ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(92, "div", 43)(93, "label", 54);
    i0.ɵɵtext(94, " Available ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(95, "div", 55);
    i0.ɵɵelement(96, "ejs-switch", 56);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(97, "label", 57);
    i0.ɵɵtext(98, " Show this package on the event page ");
    i0.ɵɵelementEnd()()()()()()();
    i0.ɵɵelementStart(99, "div", 17)(100, "div", 18)(101, "div", 19)(102, "h5", 20);
    i0.ɵɵtext(103, " Included Benefits / Entitlements ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(104, "div", 21)(105, "div", 58)(106, "div", 21)(107, "div", 59)(108, "label", 60);
    i0.ɵɵtext(109, " Included Admissions (Tickets) ");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(110, "ejs-numerictextbox", 61);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(111, "small", 51);
    i0.ɵɵtext(112, " Number of event tickets included (0 if none) ");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(113, "div", 58)(114, "div", 62)(115, "h6", 63);
    i0.ɵɵelement(116, "i", 64);
    i0.ɵɵtext(117, " About Entitlements ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(118, "p", 65);
    i0.ɵɵtext(119, " Entitlements are delivered to the sponsor after purchase. You can manage them from the sponsor details page. ");
    i0.ɵɵelementEnd()()()()()()();
    i0.ɵɵelementStart(120, "div", 17)(121, "div", 18)(122, "div", 19)(123, "h5", 20);
    i0.ɵɵtext(124, " Package Benefits ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(125, "p", 66);
    i0.ɵɵtext(126, " List the benefits included with this sponsorship package. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(127, "div", 21)(128, "div", 67)(129, "div", 68);
    i0.ɵɵtemplate(130, SponsorshipPackagesComponent_Conditional_2_div_130_Template, 7, 10, "div", 69);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(131, "button", 70);
    i0.ɵɵlistener("click", function SponsorshipPackagesComponent_Conditional_2_Template_button_click_131_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.addBenefit()); });
    i0.ɵɵelement(132, "i", 71);
    i0.ɵɵtext(133, " Add Benefit ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(134, "div", 72)(135, "div", 62)(136, "h6", 63);
    i0.ɵɵelement(137, "i", 73);
    i0.ɵɵtext(138, " Tips ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(139, "ul", 74)(140, "li");
    i0.ɵɵtext(141, " Be clear and specific about the recognition. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(142, "li");
    i0.ɵɵtext(143, "List the most valuable benefits first.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(144, "li");
    i0.ɵɵtext(145, "You can reorder benefits after saving.");
    i0.ɵɵelementEnd()()()()()()()();
    i0.ɵɵelementStart(146, "div", 17)(147, "div", 18)(148, "div", 19)(149, "h5", 20);
    i0.ɵɵtext(150, " Additional Information Collection ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(151, "p", 66);
    i0.ɵɵtext(152, " Select information you would like to collect from sponsors during checkout. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(153, "div", 21)(154, "div", 75)(155, "div", 76);
    i0.ɵɵelement(156, "ejs-checkbox", 77);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(157, "div", 75)(158, "div", 76);
    i0.ɵɵelement(159, "ejs-checkbox", 78);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(160, "div", 75)(161, "div", 76);
    i0.ɵɵelement(162, "ejs-checkbox", 79);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(163, "div", 75)(164, "div", 76);
    i0.ɵɵelement(165, "ejs-checkbox", 80);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(166, "div", 75)(167, "div", 76);
    i0.ɵɵelement(168, "ejs-checkbox", 81);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(169, "div", 75)(170, "div", 76);
    i0.ɵɵelement(171, "ejs-checkbox", 82);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()()()()()()()()()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngTemplateOutlet", ctx_r0.eventSelector);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.packageId ? "Edit Sponsorship Package" : "Add Sponsorship Package", " ");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.packageId ? "Update Sponsorship Package" : "Save Sponsorship Package", " ");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("formGroup", ctx_r0.form);
    i0.ɵɵadvance(13);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(46, _c0))("ngClass", i0.ɵɵpureFunction2(47, _c1, ctx_r0.form.get("name")?.touched && ctx_r0.form.get("name")?.errors, ctx_r0.form.get("name")?.valid));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.form.get("name")?.invalid && (ctx_r0.form.get("name")?.touched || ctx_r0.form.get("name")?.dirty));
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(50, _c2))("ngClass", i0.ɵɵpureFunction2(51, _c1, ctx_r0.form.get("label")?.touched && ctx_r0.form.get("label")?.errors, ctx_r0.form.get("label")?.valid));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.form.get("label")?.invalid && (ctx_r0.form.get("label")?.touched || ctx_r0.form.get("label")?.dirty));
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("ngIf", ctx_r0.formValue().icon);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r0.showIcons());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.form.get("icon")?.invalid && (ctx_r0.form.get("icon")?.touched || ctx_r0.form.get("icon")?.dirty));
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("multiline", true)("htmlAttributes", i0.ɵɵpureFunction0(54, _c3))("ngClass", i0.ɵɵpureFunction2(55, _c1, ctx_r0.form.get("description")?.touched && ctx_r0.form.get("description")?.errors, ctx_r0.form.get("description")?.valid));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.form.get("description")?.invalid && (ctx_r0.form.get("description")?.touched || ctx_r0.form.get("description")?.dirty));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.formValue().description?.length ?? 0, "/500 ");
    i0.ɵɵadvance(16);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(58, _c4))("min", 0)("decimals", 2)("showSpinButton", false)("ngClass", i0.ɵɵpureFunction2(59, _c1, ctx_r0.form.get("price")?.touched && ctx_r0.form.get("price")?.errors, ctx_r0.form.get("price")?.valid));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.form.get("price")?.invalid && (ctx_r0.form.get("price")?.touched || ctx_r0.form.get("price")?.dirty));
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(62, _c5))("min", 0)("decimals", 0)("showSpinButton", false)("ngClass", i0.ɵɵpureFunction2(63, _c1, ctx_r0.form.get("quantity_available")?.touched && ctx_r0.form.get("quantity_available")?.errors, ctx_r0.form.get("quantity_available")?.valid));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.form.get("quantity_available")?.invalid && (ctx_r0.form.get("quantity_available")?.touched || ctx_r0.form.get("quantity_available")?.dirty));
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(66, _c6))("min", 1)("decimals", 0)("showSpinButton", false)("ngClass", i0.ɵɵpureFunction2(67, _c1, ctx_r0.form.get("display_order")?.touched && ctx_r0.form.get("display_order")?.errors, ctx_r0.form.get("display_order")?.valid));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.form.get("display_order")?.invalid && (ctx_r0.form.get("display_order")?.touched || ctx_r0.form.get("display_order")?.dirty));
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(70, _c7));
    i0.ɵɵcontrol();
    i0.ɵɵadvance(14);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(71, _c8))("min", 0)("decimals", 0)("showSpinButton", false)("ngClass", i0.ɵɵpureFunction1(72, _c9, ctx_r0.isInvalid("included_admissions")));
    i0.ɵɵcontrol();
    i0.ɵɵadvance(20);
    i0.ɵɵproperty("ngForOf", ctx_r0.form.controls.benefits.controls);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance(25);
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
} }
function SponsorshipPackagesComponent_Conditional_3_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 4);
    i0.ɵɵtext(1, "Select or save an event before adding sponsorship packages.");
    i0.ɵɵelementEnd();
} }
function SponsorshipPackagesComponent_Conditional_3_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0, 5);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngTemplateOutlet", ctx_r0.eventSelector);
} }
function SponsorshipPackagesComponent_Conditional_3_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 100)(1, "div", 111)(2, "ejs-textbox", 112, 2);
    i0.ɵɵlistener("input", function SponsorshipPackagesComponent_Conditional_3_Conditional_7_Template_ejs_textbox_input_2_listener($event) { i0.ɵɵrestoreView(_r9); i0.ɵɵnextContext(); const packageGrid_r10 = i0.ɵɵreference(12); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.searchPackages(packageGrid_r10, $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 113);
    i0.ɵɵlistener("click", function SponsorshipPackagesComponent_Conditional_3_Conditional_7_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r9); i0.ɵɵnextContext(); const packageGrid_r10 = i0.ɵɵreference(12); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(packageGrid_r10.search(ctx_r0.searchTerm())); });
    i0.ɵɵelement(5, "i", 114);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("showClearButton", true);
} }
function SponsorshipPackagesComponent_Conditional_3_ng_template_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r11 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(data_r11.available ? "Available" : "Unavailable");
} }
function SponsorshipPackagesComponent_Conditional_3_ng_template_22_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-numerictextbox", 115);
    i0.ɵɵlistener("change", function SponsorshipPackagesComponent_Conditional_3_ng_template_22_Template_ejs_numerictextbox_change_0_listener($event) { const data_r13 = i0.ɵɵrestoreView(_r12).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.reorder(data_r13, $event.value)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r13 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction1(6, _c10, "Display order for " + data_r13.name))("value", data_r13.display_order)("min", 1)("max", ctx_r0.packages().length)("decimals", 0)("enabled", !ctx_r0.busy());
} }
function SponsorshipPackagesComponent_Conditional_3_ng_template_25_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r14 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 116)(1, "button", 117);
    i0.ɵɵlistener("click", function SponsorshipPackagesComponent_Conditional_3_ng_template_25_Conditional_0_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r14); const data_r15 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.edit(data_r15)); });
    i0.ɵɵelement(2, "i", 118);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 119);
    i0.ɵɵlistener("click", function SponsorshipPackagesComponent_Conditional_3_ng_template_25_Conditional_0_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r14); const data_r15 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.remove(data_r15)); });
    i0.ɵɵelement(4, "i", 120);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
} }
function SponsorshipPackagesComponent_Conditional_3_ng_template_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, SponsorshipPackagesComponent_Conditional_3_ng_template_25_Conditional_0_Template, 5, 2, "div", 116);
} if (rf & 2) {
    const data_r15 = ctx.$implicit;
    i0.ɵɵconditional(!data_r15.default ? 0 : -1);
} }
function SponsorshipPackagesComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "h2", 97);
    i0.ɵɵtext(1, " Manage Sponsorship Packages ");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(2, SponsorshipPackagesComponent_Conditional_3_Conditional_2_Template, 2, 0, "p", 4);
    i0.ɵɵelementStart(3, "div", 98)(4, "div", 14)(5, "div", 99);
    i0.ɵɵconditionalCreate(6, SponsorshipPackagesComponent_Conditional_3_Conditional_6_Template, 1, 1, "ng-container", 5)(7, SponsorshipPackagesComponent_Conditional_3_Conditional_7_Template, 6, 1, "div", 100);
    i0.ɵɵelementStart(8, "button", 101);
    i0.ɵɵlistener("click", function SponsorshipPackagesComponent_Conditional_3_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.startNew()); });
    i0.ɵɵtext(9, " Add Sponsorship Package ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "div", 102)(11, "ejs-grid", 103, 0)(13, "e-columns");
    i0.ɵɵelement(14, "e-column", 104)(15, "e-column", 105)(16, "e-column", 106)(17, "e-column", 107);
    i0.ɵɵelementStart(18, "e-column", 108);
    i0.ɵɵtemplate(19, SponsorshipPackagesComponent_Conditional_3_ng_template_19_Template, 2, 1, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "e-column", 109);
    i0.ɵɵtemplate(22, SponsorshipPackagesComponent_Conditional_3_ng_template_22_Template, 1, 8, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "e-column", 110);
    i0.ɵɵtemplate(25, SponsorshipPackagesComponent_Conditional_3_ng_template_25_Template, 1, 1, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(!ctx_r0.eventId ? 2 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵclassProp("package-event-toolbar", !!ctx_r0.eventSelector);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.eventSelector ? 6 : 7);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy() || !ctx_r0.eventId);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.packages())("allowPaging", true)("allowSorting", true)("allowSelection", false)("enableHover", false)("pageSettings", ctx_r0.pageSettings)("searchSettings", ctx_r0.searchSettings);
} }
export class SponsorshipPackagesComponent {
    eventId = '';
    eventType = 'event';
    initialPackageId = '';
    initialAdd = false;
    eventSelector = null;
    service = inject(SponsorshipService);
    sessions = inject(AuthSessionService);
    fb = inject(FormBuilder);
    packages = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "packages" }] : /* istanbul ignore next */ []));
    icons = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "icons" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    editing = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editing" }] : /* istanbul ignore next */ []));
    message = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []));
    failed = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "failed" }] : /* istanbul ignore next */ []));
    showIcons = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "showIcons" }] : /* istanbul ignore next */ []));
    packageId = '';
    searchTerm = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "searchTerm" }] : /* istanbul ignore next */ []));
    searchSettings = { fields: ['name', 'description'], ignoreCase: true };
    searchPackages(grid, event) {
        const input = event;
        const value = input.target?.value ?? input.value;
        if (typeof value !== 'string')
            return;
        this.searchTerm.set(value);
        grid.search(value);
    }
    pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
    benefitPlaceholders = [
        'e.g., Logo on event website',
        'e.g., Recognition during the event',
        'e.g., Social media shout-out',
    ];
    isInvalid(key) {
        const control = this.form.get(key);
        return !!control?.invalid && !!(control.touched || control.dirty);
    }
    loadedPackage;
    form = this.fb.nonNullable.group({
        name: ['', [Validators.required, Validators.pattern(/\S/)]],
        label: ['', [Validators.required, Validators.pattern(/\S/)]],
        description: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(500)]],
        icon: ['', Validators.required],
        price: [0, [Validators.required, Validators.min(0)]],
        quantity_available: [0, [Validators.required, Validators.min(0), Validators.pattern(/^\d+$/)]],
        display_order: [1, [Validators.required, Validators.min(1), Validators.pattern(/^\d+$/)]],
        included_admissions: [0, [Validators.min(0), Validators.pattern(/^\d+$/)]],
        available: [true],
        collect_organization_name: [true],
        collect_contact_person_name: [true],
        collect_email_address: [true],
        collect_phone_number: [false],
        collect_upload_logo: [false],
        collect_additional_notes: [false],
        benefits: this.fb.nonNullable.array([]),
    });
    formValue = toSignal(this.form.valueChanges, { initialValue: this.form.getRawValue() });
    numberFields = [
        { key: 'price', label: 'Price', min: 0, decimals: 2, format: 'c2' },
        { key: 'quantity_available', label: 'Quantity Available', min: 0, decimals: 0, format: 'n0' },
        { key: 'display_order', label: 'Display Order', min: 1, decimals: 0, format: 'n0' },
        {
            key: 'included_admissions',
            label: 'Included Admissions (Tickets)',
            min: 0,
            decimals: 0,
            format: 'n0',
        },
    ];
    collectionFields = [
        { key: 'collect_organization_name', label: 'Organization / Company Name' },
        { key: 'collect_contact_person_name', label: 'Contact Person Name' },
        { key: 'collect_email_address', label: 'Email Address' },
        { key: 'collect_phone_number', label: 'Phone Number' },
        { key: 'collect_upload_logo', label: 'Upload Logo' },
        { key: 'collect_additional_notes', label: 'Additional Notes' },
    ];
    async ngOnChanges() {
        this.packages.set([]);
        this.editing.set(false);
        if (!this.eventId)
            return;
        await this.load();
        if (this.initialPackageId) {
            const pkg = this.packages().find((p) => p.sponsorship_package_id === this.initialPackageId);
            if (pkg)
                await this.edit(pkg);
        }
        else if (this.initialAdd)
            await this.startNew();
    }
    organizationId() {
        const s = this.sessions.session();
        return organizationIdFor(s);
    }
    async load() {
        if (!this.organizationId())
            return this.error('No organization context is available.');
        this.busy.set(true);
        try {
            const response = await firstValueFrom(this.service.getOrganizationSponsorshipPackages(this.organizationId()));
            this.packages.set(arrayFromApi(response, 'sponsorship_packages', 'items')
                .map(normalizePackage)
                .filter((p) => p.event_id === this.eventId && p.event_type === this.eventType)
                .sort((a, b) => a.display_order - b.display_order));
        }
        catch {
            this.error('Unable to load sponsorship packages. Please retry.');
        }
        finally {
            this.busy.set(false);
        }
    }
    async startNew() {
        if (this.busy() || !this.eventId)
            return;
        this.packageId = '';
        this.loadedPackage = undefined;
        this.form.reset({ display_order: this.packages().length + 1 });
        this.setBenefits(['', '', '']);
        this.editing.set(true);
        this.message.set('');
        await this.loadIcons();
        if (!this.form.controls.icon.value && this.icons().length)
            this.form.controls.icon.setValue(this.icons()[0].Url.trim());
    }
    async edit(pkg) {
        if (this.busy() || !pkg.sponsorship_package_id)
            return;
        this.busy.set(true);
        this.message.set('');
        try {
            const response = await firstValueFrom(this.service.getOrganizationSponsorshipPackage(this.organizationId(), pkg.sponsorship_package_id));
            const value = normalizePackage(objectFromApi(response, 'sponsorship_package'));
            if (value.event_id !== this.eventId || value.event_type !== this.eventType)
                throw new Error('Package belongs to another event.');
            this.packageId = pkg.sponsorship_package_id;
            this.loadedPackage = value;
            this.form.reset({
                ...value,
                collect_contact_person_name: value.collect_contact_info,
                collect_email_address: value.collect_contact_info,
                collect_phone_number: value.collect_contact_info,
                collect_upload_logo: value.collect_logo,
                collect_additional_notes: value.require_additional_info,
            });
            this.setBenefits(value.benefits.length ? value.benefits : ['']);
            this.editing.set(true);
            await this.loadIcons();
        }
        catch {
            this.error('Unable to load this sponsorship package. Please retry.');
        }
        finally {
            this.busy.set(false);
        }
    }
    async loadIcons() {
        try {
            this.icons.set([
                ...arrayFromApi(await firstValueFrom(this.service.getSponsorshipIcons()), 'images'),
            ].sort((a, b) => a.ImageTypeID.localeCompare(b.ImageTypeID)));
        }
        catch {
            this.error('Unable to load package icons. Please retry.');
        }
    }
    async retryIcons() {
        await this.loadIcons();
    }
    selectIcon(icon) {
        this.form.controls.icon.setValue(icon.Url.trim());
        this.showIcons.set(false);
    }
    addBenefit(value = '') {
        this.form.controls.benefits.push(this.fb.nonNullable.control(value));
    }
    moveBenefit(index, offset) {
        const benefits = this.form.controls.benefits;
        const next = index + offset;
        if (this.busy() ||
            !this.packageId ||
            index < 0 ||
            index >= benefits.length ||
            next < 0 ||
            next >= benefits.length)
            return;
        const benefit = benefits.at(index);
        benefits.removeAt(index);
        benefits.insert(next, benefit);
        benefits.markAsDirty();
    }
    removeBenefit(index) {
        if (this.form.controls.benefits.length > 1)
            this.form.controls.benefits.removeAt(index);
    }
    setBenefits(values) {
        this.form.controls.benefits.clear();
        values.forEach((v) => this.addBenefit(v));
    }
    cancel() {
        if (!this.busy())
            this.editing.set(false);
    }
    async save() {
        if (this.busy())
            return;
        if (this.form.invalid || !this.eventId || !this.organizationId()) {
            this.form.markAllAsTouched();
            return this.error('Complete the required package fields with valid values.');
        }
        const v = this.form.getRawValue();
        const pkg = {
            ...this.loadedPackage,
            event_id: this.eventId,
            event_type: this.eventType,
            ...(this.packageId ? { sponsorship_package_id: this.packageId } : {}),
            name: v.name.trim(),
            label: v.label.trim(),
            description: v.description.trim(),
            icon: v.icon.trim(),
            price: v.price,
            quantity_available: v.quantity_available,
            included_admissions: v.included_admissions || 0,
            display_order: v.display_order,
            available: v.available,
            benefits: v.benefits.map((b) => b.trim()).filter(Boolean),
            collect_organization_name: v.collect_organization_name,
            collect_contact_info: v.collect_contact_person_name || v.collect_email_address || v.collect_phone_number,
            collect_logo: v.collect_upload_logo,
            require_additional_info: v.collect_additional_notes,
        };
        this.busy.set(true);
        try {
            const request = packageRequest(this.organizationId(), pkg);
            await firstValueFrom(this.packageId
                ? this.service.updateOrganizationSponsorshipPackage(this.organizationId(), this.packageId, request)
                : this.service.saveOrganizationSponsorshipPackage(this.organizationId(), request));
            this.editing.set(false);
            this.failed.set(false);
            this.message.set('Sponsorship package saved.');
            await this.load();
        }
        catch {
            this.error('Unable to save the sponsorship package. Your changes are retained; please retry.');
        }
        finally {
            this.busy.set(false);
        }
    }
    async remove(pkg) {
        if (this.busy() ||
            !pkg.sponsorship_package_id ||
            !(await confirmAction('Delete sponsorship package "' + pkg.name + '"?')))
            return;
        this.busy.set(true);
        try {
            await firstValueFrom(this.service.deleteOrganizationSponsorshipPackage(this.organizationId(), pkg.sponsorship_package_id));
            await this.load();
        }
        catch {
            this.error('Unable to delete the sponsorship package. Please retry.');
        }
        finally {
            this.busy.set(false);
        }
    }
    async reorder(pkg, order) {
        if (this.busy() || order == null || !Number.isFinite(order))
            return;
        const sorted = [...this.packages()];
        const previous = sorted.findIndex((p) => p.sponsorship_package_id === pkg.sponsorship_package_id);
        const next = Math.max(0, Math.min(sorted.length - 1, Math.trunc(order) - 1));
        if (previous < 0 || previous === next)
            return;
        sorted.splice(previous, 1);
        sorted.splice(next, 0, pkg);
        this.busy.set(true);
        try {
            for (const [index, value] of sorted.entries()) {
                if (value.display_order === index + 1 || !value.sponsorship_package_id)
                    continue;
                await firstValueFrom(this.service.updateOrganizationSponsorshipPackage(this.organizationId(), value.sponsorship_package_id, packageRequest(this.organizationId(), { ...value, display_order: index + 1 })));
            }
        }
        catch {
            this.error('Some display-order changes could not be saved. Reloaded saved order; please retry.');
        }
        finally {
            await this.load();
            this.busy.set(false);
        }
    }
    error(message) {
        this.failed.set(true);
        this.message.set(message);
    }
    static ɵfac = function SponsorshipPackagesComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SponsorshipPackagesComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SponsorshipPackagesComponent, selectors: [["app-sponsorship-packages"]], inputs: { eventId: "eventId", eventType: "eventType", initialPackageId: "initialPackageId", initialAdd: "initialAdd", eventSelector: "eventSelector" }, features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService]), i0.ɵɵNgOnChangesFeature], decls: 4, vars: 3, consts: [["packageGrid", ""], ["template", ""], ["packageSearch", ""], ["role", "status", 3, "e-error"], ["role", "status"], [3, "ngTemplateOutlet"], [1, "row", "package-editor"], [1, "col-lg-12", "col-md-12", "col-sm-12", "col-12"], [1, "data-entries-store-lists"], [1, "package-editor-toolbar", "d-flex", "align-items-center", "justify-content-between", "mb-2"], ["role", "text", 1, "lightBtnText", "boldtext", "px-0"], [1, "package-save-action"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "py-2", "px-3", 3, "click", "disabled"], [1, "form-group", "col-12", "bg-light", "innter-tb1-box"], [1, "tabel-data", "table-preview-box"], ["autocomplete", "off", 1, "edit-store-form-update", 3, "ngSubmit", "formGroup"], [1, "form-row", "row", "w-100", "m-0", "package-sections"], [1, "col-12", "mb-3"], [1, "card", "border", "rounded-3"], [1, "card-body"], [1, "sub-title", "ps-maintitle", "mt-20"], [1, "row", "g-3"], [1, "col-lg-4", "col-md-6", "col-12"], ["for", "package_name", 1, "form-lable-update"], [1, "text-danger"], ["type", "text", "name", "package_name", "id", "package_name", "formControlName", "name", "placeholder", "e.g., Presenting Sponsor", 1, "e-control", 3, "htmlAttributes", "ngClass"], ["class", "e-error", 4, "ngIf"], ["for", "display_name", 1, "form-lable-update"], ["type", "text", "name", "display_name", "id", "display_name", "formControlName", "label", "placeholder", "e.g., Presenting Sponsor", 1, "e-control", 3, "htmlAttributes", "ngClass"], [1, "col-lg-4", "col-md-12", "col-12"], ["for", "icon", 1, "form-lable-update"], [1, "d-flex", "align-items-center", "gap-2", "position-relative"], [1, "w-25", "flex-shrink-0", "d-flex", "align-items-center", "justify-content-center", "icon-preview", "px-2"], ["alt", "Selected package icon", "width", "40", "height", "40", 3, "src", 4, "ngIf"], [1, "ps-2", "flex-grow-1"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "w-auto", "py-2", "px-3", 3, "click", "disabled"], [1, "bi", "bi-image", "me-1"], ["class", "icon-picker custom-choose-icon mt-2 position-absolute b-0 l-0", 4, "ngIf"], [1, "col-12"], ["for", "description", 1, "form-lable-update"], ["type", "text", "name", "description", "id", "description", "rows", "4", "maxlength", "500", "formControlName", "description", "placeholder", "Describe the sponsorship package and the recognition/benefits included.", 1, "e-control", 3, "multiline", "htmlAttributes", "ngClass"], [4, "ngIf"], [1, "text-end", "small", "text-muted"], [1, "col-lg-3", "col-md-6", "col-12"], ["for", "price", 1, "form-lable-update"], [1, "input-group", "flex-nowrap", "package-price"], [1, "input-group-text"], [1, "flex-grow-1"], ["name", "price", "id", "price", "formControlName", "price", "placeholder", "0.00", "format", "n2", 1, "e-control", "w-100", 3, "htmlAttributes", "min", "decimals", "showSpinButton", "ngClass"], ["for", "quantity_available", 1, "form-lable-update"], ["name", "quantity_available", "id", "quantity_available", "formControlName", "quantity_available", "placeholder", "e.g., 1", "format", "n0", 1, "e-control", 3, "htmlAttributes", "min", "decimals", "showSpinButton", "ngClass"], [1, "text-muted"], ["for", "display_order", 1, "form-lable-update"], ["name", "display_order", "id", "display_order", "formControlName", "display_order", "placeholder", "e.g., 1", "format", "n0", 1, "e-control", 3, "htmlAttributes", "min", "decimals", "showSpinButton", "ngClass"], ["for", "available", 1, "form-lable-update"], [1, "form-check", "form-switch", "mt-2", "p-0"], ["id", "available", "name", "available", "formControlName", "available", "cssClass", "sponsorship-ejs-switch", 3, "htmlAttributes"], ["for", "available", 1, "form-check-label"], [1, "col-lg-6", "col-12"], [1, "col-md-10", "col-12"], ["for", "included_admissions", 1, "form-lable-update"], ["name", "included_admissions", "id", "included_admissions", "formControlName", "included_admissions", "placeholder", "e.g., 8", "format", "n0", 1, "e-control", 3, "htmlAttributes", "min", "decimals", "showSpinButton", "ngClass"], [1, "alert", "alert-light", "border", "h-100", "mb-0", "text-dark", "bg-warning", "bg-opacity-10", "border-warning"], [1, "fw-semibold"], [1, "bi", "bi-info-circle", "me-2"], [1, "small", "mb-0"], [1, "text-muted", "small"], [1, "col-lg-8", "col-12"], ["formArrayName", "benefits"], ["class", "d-flex align-items-center gap-2 mb-2", 4, "ngFor", "ngForOf"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "py-2", "mt-2", 3, "click", "disabled"], [1, "bi", "bi-plus-lg", "me-1"], [1, "col-lg-4", "col-12"], [1, "bi", "bi-lightbulb", "me-2"], [1, "small", "mb-0", "ps-3"], [1, "col-xl-3", "col-lg-4", "col-md-6", "col-12", "collection-field"], [1, "form-check", "second-checknock"], ["id", "organizationName", "name", "collect_organization_name", "label", "Organization / Company Name", "formControlName", "collect_organization_name"], ["id", "contactPerson", "name", "collect_contact_person_name", "label", "Contact Person Name", "formControlName", "collect_contact_person_name"], ["id", "emailAddress", "name", "collect_email_address", "label", "Email Address", "formControlName", "collect_email_address"], ["id", "phoneNumber", "name", "collect_phone_number", "label", "Phone Number", "formControlName", "collect_phone_number"], ["id", "uploadLogo", "name", "collect_upload_logo", "label", "Upload Logo", "formControlName", "collect_upload_logo"], ["id", "additionalNotes", "name", "collect_additional_notes", "label", "Additional Notes", "formControlName", "collect_additional_notes"], [1, "e-error"], ["alt", "Selected package icon", "width", "40", "height", "40", 3, "src"], [1, "icon-picker", "custom-choose-icon", "mt-2", "position-absolute", "b-0", "l-0"], ["ejs-button", "", "type", "button", "class", "btn btn-light me-1 mb-1", 3, "disabled", "active", "click", 4, "ngFor", "ngForOf"], ["ejs-button", "", "type", "button", 1, "btn", "btn-light", "me-1", "mb-1", 3, "click", "disabled"], ["width", "32", "height", "32", 3, "src", "alt"], [1, "d-flex", "align-items-center", "gap-2", "mb-2"], [1, "bi", "bi-grip-vertical"], ["type", "text", 1, "e-control", "flex-grow-1", 3, "id", "htmlAttributes", "formControlName", "placeholder"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", "p-2", 3, "click", "disabled"], [1, "bi", "bi-trash2-fill"], ["ejs-button", "", "type", "button", 1, "benefit-move", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-arrow-up"], ["aria-hidden", "true", 1, "bi", "bi-arrow-down"], [1, "lightBtnText", "boldtext", "px-0", "package-heading"], [1, "form-group", "col-12", "bg-light", "innter-tbl-box", "p-3"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-wrap", "gap-3"], [1, "form-search-grid"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3", 3, "click", "disabled"], ["tabindex", "0", "role", "region", "aria-label", "Sponsorship packages, scroll horizontally for all columns", 1, "package-grid", "table-responsive", "w-100", "mt-3"], ["width", "100%", 1, "campaign-sync-grid", "table", "table-striped", "table-bordered", "w-100", 3, "dataSource", "allowPaging", "allowSorting", "allowSelection", "enableHover", "pageSettings", "searchSettings"], ["field", "name", "headerText", "Package Name", "width", "130", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "description", "headerText", "Description", "width", "160", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "price", "headerText", "Price", "format", "C2", "width", "90", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "included_admissions", "headerText", "Included Admissions", "width", "130", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "available", "headerText", "Available", "width", "90", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "display_order", "headerText", "Display Order", "width", "160", "textAlign", "Right", "headerTextAlign", "Right"], ["headerText", "Action", "width", "90", "textAlign", "Center", "headerTextAlign", "Center"], [1, "input-search-box", "position-relative"], ["placeholder", "Search...", "aria-label", "Search sponsorship packages", 3, "input", "showClearButton"], ["ejs-button", "", "type", "button", "aria-label", "Search sponsorship packages", 1, "btn", "btn-search-icon", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-search"], ["format", "n0", 3, "change", "htmlAttributes", "value", "min", "max", "decimals", "enabled"], [1, "package-actions"], ["ejs-button", "", "type", "button", "title", "Edit Sponsorship Package", "aria-label", "Edit Sponsorship Package", 1, "btn-apply", "editbtn", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "title", "Delete Sponsorship Package", "aria-label", "Delete Sponsorship Package", 1, "btn", "btn-apply", "deleteBtnList", "btn-trash-action", "p-0", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-trash2"]], template: function SponsorshipPackagesComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵconditionalCreate(0, SponsorshipPackagesComponent_Conditional_0_Template, 2, 3, "p", 3);
            i0.ɵɵconditionalCreate(1, SponsorshipPackagesComponent_Conditional_1_Template, 2, 0, "p", 4);
            i0.ɵɵconditionalCreate(2, SponsorshipPackagesComponent_Conditional_2_Template, 172, 74)(3, SponsorshipPackagesComponent_Conditional_3_Template, 27, 12);
        } if (rf & 2) {
            i0.ɵɵconditional(ctx.message() ? 0 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.busy() ? 1 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.editing() ? 2 : 3);
        } }, dependencies: [CommonModule, i1.NgClass, i1.NgForOf, i1.NgIf, i1.NgTemplateOutlet, ReactiveFormsModule, i2.ɵNgNoValidate, i2.NgControlStatus, i2.NgControlStatusGroup, i2.MaxLengthValidator, i2.FormGroupDirective, i2.FormControlName, i2.FormArrayName, ButtonModule, i3.ButtonComponent, CheckBoxModule, i3.CheckBoxComponent, SwitchModule, i3.SwitchComponent, NumericTextBoxModule, i4.NumericTextBoxComponent, TextBoxModule, i4.TextBoxComponent, GridModule, i5.GridComponent, i5.ColumnDirective, i5.ColumnsDirective, i5.AggregateColumnDirective, i5.AggregateColumnsDirective], styles: [".custom-choose-icon[_ngcontent-%COMP%] {\n  top: 100%;\n  z-index: 1;\n  background: #fcfcfc;\n  justify-content: center;\n  display: flex;\n  flex-wrap: wrap;\n  padding: 10px;\n  box-shadow: 0 0px 12px -7px black;\n  border-radius: 10px;\n}\n.custom-choose-icon[_ngcontent-%COMP%]   button.btn.btn-light.active[_ngcontent-%COMP%] {\n  background: #f2e8ff;\n}\n.e-switch-wrapper[_ngcontent-%COMP%]   .e-switch-inner.e-switch-active[_ngcontent-%COMP%], \n.e-switch-wrapper[_ngcontent-%COMP%]   .e-switch-inner.e-switch-active[_ngcontent-%COMP%]:hover, \n.form-check.second-checknock[_ngcontent-%COMP%]   .e-check[_ngcontent-%COMP%] {\n  background-color: var(--%NS%bs-form-valid-color);\n  border-color: var(--%NS%bs-form-valid-color);\n}\n.edit-store-form-update[_ngcontent-%COMP%]   small.text-muted[_ngcontent-%COMP%], \n.edit-store-form-update[_ngcontent-%COMP%]   .form-check[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 12px;\n}\n.form-check.second-checknock[_ngcontent-%COMP%] {\n  padding: 0px;\n}\n.form-check.second-checknock[_ngcontent-%COMP%]   .e-label[_ngcontent-%COMP%] {\n  word-break: keep-all;\n  display: inline-flex;\n}\n[_nghost-%COMP%] {\n  display: block;\n  min-width: 0;\n}\n.package-heading[_ngcontent-%COMP%] {\n  font-size: 20px;\n  margin: 16px 0;\n}\n.package-editor-toolbar[_ngcontent-%COMP%] {\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.package-editor-toolbar[_ngcontent-%COMP%]    > a[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.package-grid[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.package-grid[_ngcontent-%COMP%]   ejs-grid[_ngcontent-%COMP%] {\n  display: block;\n  min-width: 850px;\n}\n.package-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 12px;\n}\n.package-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  border: 0;\n  background: transparent;\n  color: #63359b;\n  padding: 0;\n  min-width: 24px;\n}\n.package-actions[_ngcontent-%COMP%]   .deleteBtnList[_ngcontent-%COMP%] {\n  color: #dc3545;\n}\n.card[_ngcontent-%COMP%] {\n  background: #fff;\n}\n.sub-title[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: #593681;\n  margin-bottom: 20px;\n}\n.form-lable-update[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 8px;\n}\n.custom-choose-icon[_ngcontent-%COMP%] {\n  max-width: min(360px, 80vw);\n  z-index: 5;\n}\n.icon-preview[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  object-fit: contain;\n}\n.custom-choose-icon[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  object-fit: contain;\n}\n.e-error[_ngcontent-%COMP%] {\n  display: block;\n}\n.btn-search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0;\n  top: 0;\n  border: 0;\n  background: transparent;\n}\n.input-search-box[_ngcontent-%COMP%] {\n  max-width: 240px;\n}\n.availability-icon[_ngcontent-%COMP%] {\n  vertical-align: middle;\n}\n@media (max-width: 767px) {\n  .card-body[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n  .package-editor-toolbar[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .package-editor-toolbar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    white-space: normal;\n  }\n  .innter-tb1-box[_ngcontent-%COMP%] {\n    padding: 0;\n  }\n  .form-row[_ngcontent-%COMP%] {\n    padding: 0;\n  }\n  .package-grid[_ngcontent-%COMP%] {\n    max-width: 100%;\n  }\n}\n\n\n[_nghost-%COMP%]   .row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  margin-left: -12px;\n  margin-right: -12px;\n  row-gap: 16px;\n}\n[_nghost-%COMP%]   .row[_ngcontent-%COMP%]    > [class*='col-'][_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n  width: 100%;\n  min-width: 0;\n  padding: 0 12px;\n}\n[_nghost-%COMP%]   .form-row.row[_ngcontent-%COMP%] {\n  margin: 0 !important;\n  width: 100%;\n}\n.card[_ngcontent-%COMP%] {\n  padding: 0;\n  border: 1px solid #dee2e6;\n  border-radius: 8px;\n  box-shadow: none;\n}\n.card[_ngcontent-%COMP%]::before {\n  display: none;\n}\n.card-body[_ngcontent-%COMP%] {\n  padding: 16px;\n}\n.ps-maintitle[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #dfdfdf;\n  padding-bottom: 14px;\n  margin: 4px 0 20px;\n}\n.form-lable-update[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-style: italic;\n}\n.flex-grow-1[_ngcontent-%COMP%] {\n  flex: 1 1 0;\n  min-width: 0;\n}\n.flex-shrink-0[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.gap-2[_ngcontent-%COMP%] {\n  gap: 8px;\n}\n.w-25[_ngcontent-%COMP%] {\n  width: 25%;\n}\n.position-relative[_ngcontent-%COMP%] {\n  position: relative;\n}\n.position-absolute[_ngcontent-%COMP%] {\n  position: absolute;\n}\n.icon-preview[_ngcontent-%COMP%] {\n  min-width: 48px;\n}\n.custom-choose-icon[_ngcontent-%COMP%] {\n  left: 0;\n}\n.form-search-grid[_ngcontent-%COMP%] {\n  flex: 0 1 240px;\n  min-width: 160px;\n  width: 240px;\n  margin-bottom: 16px;\n}\n.input-search-box[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.input-search-box[_ngcontent-%COMP%]   ejs-textbox[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.btn-search-icon[_ngcontent-%COMP%] {\n  height: 42px;\n  box-shadow: none;\n  min-width: 36px;\n}\n.edit-store-form-update[_ngcontent-%COMP%]   ejs-textbox[_ngcontent-%COMP%], \n.edit-store-form-update[_ngcontent-%COMP%]   ejs-numerictextbox[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  min-width: 0;\n}\n.custom-btn[_ngcontent-%COMP%] {\n  background: #502488;\n  color: #fff;\n  text-transform: capitalize;\n  border: 1px solid transparent;\n  box-shadow: none;\n  padding: 8px 16px;\n  border-radius: 4px;\n}\n.custom-btn.lightBtn[_ngcontent-%COMP%] {\n  background: #f2f2f2 !important;\n  color: #070b1c !important;\n  border-color: currentColor;\n}\n.custom-btn.pinkBtn[_ngcontent-%COMP%] {\n  background: #f7545f;\n  padding: 8px;\n}\n.custom-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n}\n.custom-choose-icon[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 8px;\n  background: #f8f9fa;\n  border: 1px solid #ddd;\n}\n.custom-choose-icon[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  background: #f2e8ff;\n}\n.text-danger[_ngcontent-%COMP%] {\n  color: #dc3545;\n}\n.text-muted[_ngcontent-%COMP%] {\n  color: #6c757d;\n}\n.small[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n.text-end[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.mb-2[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n}\n.mt-2[_ngcontent-%COMP%] {\n  margin-top: 8px;\n}\n.p-0[_ngcontent-%COMP%] {\n  padding: 0;\n}\n.ps-2[_ngcontent-%COMP%] {\n  padding-left: 8px;\n}\n.me-1[_ngcontent-%COMP%] {\n  margin-right: 4px;\n}\n.me-2[_ngcontent-%COMP%] {\n  margin-right: 8px;\n}\n.alert[_ngcontent-%COMP%] {\n  padding: 16px;\n  border: 1px solid #ffc107;\n  border-radius: 6px;\n  background: #fff9e6;\n}\n.alert[_ngcontent-%COMP%]   h6[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin: 0 0 12px;\n}\n.alert[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], \n.alert[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  font-size: 13px;\n  margin: 0;\n}\n.h-100[_ngcontent-%COMP%] {\n  height: 100%;\n}\n.form-check[_ngcontent-%COMP%] {\n  gap: 8px;\n}\n[_nghost-%COMP%]     ejs-textbox .e-input-group, \n[_nghost-%COMP%]     ejs-numerictextbox .e-input-group {\n  font-size: 14px;\n  padding: 5px 15px;\n  background: #fdfdfd;\n  border: 1px solid #ebebeb !important;\n  border-radius: 5px;\n  min-height: 40px;\n  width: 100%;\n}\n[_nghost-%COMP%]     .e-input-group::before, \n[_nghost-%COMP%]     .e-input-group::after {\n  display: none;\n}\n[_nghost-%COMP%]     .e-switch-wrapper {\n  flex-shrink: 0;\n}\n[_nghost-%COMP%]     .e-checkbox-wrapper .e-label {\n  white-space: normal;\n  font-size: 13px;\n}\n@media (min-width: 768px) {\n  [_nghost-%COMP%]   .row[_ngcontent-%COMP%]    > .col-md-6[_ngcontent-%COMP%] {\n    width: 50%;\n  }\n  [_nghost-%COMP%]   .row[_ngcontent-%COMP%]    > .col-md-10[_ngcontent-%COMP%] {\n    width: 83.3333%;\n  }\n  [_nghost-%COMP%]   .row[_ngcontent-%COMP%]    > .col-md-12[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n@media (min-width: 992px) {\n  [_nghost-%COMP%]   .row[_ngcontent-%COMP%]    > .col-lg-3[_ngcontent-%COMP%] {\n    width: 25%;\n  }\n  [_nghost-%COMP%]   .row[_ngcontent-%COMP%]    > .col-lg-4[_ngcontent-%COMP%] {\n    width: 33.3333%;\n  }\n  [_nghost-%COMP%]   .row[_ngcontent-%COMP%]    > .col-lg-6[_ngcontent-%COMP%] {\n    width: 50%;\n  }\n  [_nghost-%COMP%]   .row[_ngcontent-%COMP%]    > .col-lg-8[_ngcontent-%COMP%] {\n    width: 66.6667%;\n  }\n  [_nghost-%COMP%]   .row[_ngcontent-%COMP%]    > .col-lg-12[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n@media (min-width: 1200px) {\n  [_nghost-%COMP%]   .row[_ngcontent-%COMP%]    > .col-xl-3[_ngcontent-%COMP%] {\n    width: 25%;\n  }\n}\n\n\n.package-editor[_ngcontent-%COMP%] {\n  container-type: inline-size;\n  color: #070b1c;\n}\n.package-editor[_ngcontent-%COMP%]   .package-editor-toolbar[_ngcontent-%COMP%] {\n  margin: 0 0 8px;\n}\n.package-editor[_ngcontent-%COMP%]   .innter-tb1-box[_ngcontent-%COMP%] {\n  padding: 10px 20px 24px;\n  background: #f6f6f6;\n}\n[_nghost-%COMP%]   .package-sections[_ngcontent-%COMP%] {\n  gap: 14px;\n}\n[_nghost-%COMP%]   .package-sections[_ngcontent-%COMP%]    > .col-12[_ngcontent-%COMP%] {\n  padding: 0;\n  margin: 0 !important;\n}\n.package-editor[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  margin: 0;\n  border-color: #d9dfe5;\n}\n.package-editor[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%] {\n  padding: 20px 14px 16px;\n}\n.package-editor[_ngcontent-%COMP%]   .ps-maintitle[_ngcontent-%COMP%] {\n  color: #212529;\n  font-size: 19px;\n  font-weight: 600;\n  line-height: 1.5;\n  margin: 10px 0 32px;\n  padding: 0 0 10px;\n}\n.package-editor[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%]    > .row[_ngcontent-%COMP%] {\n  margin-inline: 0;\n  row-gap: 16px;\n}\n.package-editor[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%]    > .row[_ngcontent-%COMP%]    > [class*='col-'][_ngcontent-%COMP%] {\n  padding-inline: 7px;\n}\n.package-editor[_ngcontent-%COMP%]   .form-lable-update[_ngcontent-%COMP%] {\n  color: #070b1c;\n  font-size: 13px;\n  font-weight: 400;\n  font-style: italic;\n  margin-bottom: 6px;\n}\n.package-editor[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] {\n  margin: -16px 0 28px;\n  font-size: 13px;\n}\n.package-editor[_ngcontent-%COMP%]   small.text-muted[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 4px;\n  font-size: 11px;\n}\n.package-editor[_ngcontent-%COMP%]   .form-switch[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 4px;\n}\n.package-editor[_ngcontent-%COMP%]   .form-switch[_ngcontent-%COMP%]   .form-check-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-style: italic;\n  line-height: 1.5;\n}\n.package-editor[_ngcontent-%COMP%]   .package-price[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: nowrap;\n  align-items: stretch;\n}\n.package-price[_ngcontent-%COMP%]   .input-group-text[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 0 12px;\n  background: #f8f9fa;\n  border: 1px solid #ccc;\n  border-right: 0;\n  border-radius: 4px 0 0 4px;\n}\n.package-editor[_ngcontent-%COMP%]   .alert[_ngcontent-%COMP%] {\n  color: #070b1c;\n  padding: 14px;\n  line-height: 1.5;\n}\n.package-editor[_ngcontent-%COMP%]   .alert[_ngcontent-%COMP%]   h6[_ngcontent-%COMP%] {\n  margin-bottom: 6px;\n  font-size: 15px;\n}\n.package-editor[_ngcontent-%COMP%]   .alert[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  padding-left: 14px;\n}\n.package-editor[_ngcontent-%COMP%]   .pinkBtn[_ngcontent-%COMP%] {\n  flex: 0 0 29px;\n  width: 29px;\n  min-width: 29px;\n  height: 36px;\n  padding: 6px;\n}\n.package-editor[_ngcontent-%COMP%]   .second-checknock[_ngcontent-%COMP%] {\n  display: block;\n  padding: 0;\n}\n[_nghost-%COMP%]     .package-editor .e-input-group {\n  min-height: 38px;\n  border: 1px solid #c8c8c8 !important;\n  border-radius: 4px;\n  padding: 5px 12px;\n  box-shadow: none;\n}\n[_nghost-%COMP%]     .package-editor .e-input-group.e-multi-line-input {\n  min-height: 90px;\n}\n[_nghost-%COMP%]     .package-editor .e-input-group textarea.e-input {\n  min-height: 76px;\n}\n[_nghost-%COMP%]     .package-price .e-input-group {\n  border-radius: 0 4px 4px 0;\n}\n[_nghost-%COMP%]     .package-editor .e-checkbox-wrapper {\n  display: inline-flex;\n  align-items: center;\n  max-width: 100%;\n}\n[_nghost-%COMP%]     .package-editor .e-checkbox-wrapper .e-frame {\n  flex-shrink: 0;\n}\n[_nghost-%COMP%]     .package-editor .e-checkbox-wrapper .e-label {\n  margin-left: 8px;\n  font-size: 12px;\n  line-height: 18px;\n  white-space: normal;\n}\n[_nghost-%COMP%]     .package-editor .e-checkbox-wrapper .e-frame.e-check {\n  background: #198754;\n  border-color: #198754;\n}\n[_nghost-%COMP%]     .package-editor .e-switch-wrapper .e-switch-inner.e-switch-active {\n  background: #198754;\n  border-color: #198754;\n}\n@container (min-width: 700px) {\n  [_nghost-%COMP%]   .package-editor[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]    > .col-lg-3[_ngcontent-%COMP%], \n   [_nghost-%COMP%]   .package-editor[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]    > .collection-field[_ngcontent-%COMP%] {\n    width: 25%;\n  }\n  [_nghost-%COMP%]   .package-editor[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]    > .col-lg-4[_ngcontent-%COMP%] {\n    width: 33.3333%;\n  }\n  [_nghost-%COMP%]   .package-editor[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]    > .col-lg-6[_ngcontent-%COMP%] {\n    width: 50%;\n  }\n  [_nghost-%COMP%]   .package-editor[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]    > .col-lg-8[_ngcontent-%COMP%] {\n    width: 66.6667%;\n  }\n  [_nghost-%COMP%]   .package-editor[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]    > .collection-field[_ngcontent-%COMP%] {\n    width: 25%;\n  }\n}\n@container (max-width: 699px) {\n  [_nghost-%COMP%]   .package-editor[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]    > [class*='col-'][_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .package-editor[_ngcontent-%COMP%]   .innter-tb1-box[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n  .package-editor[_ngcontent-%COMP%]   .package-editor-toolbar[_ngcontent-%COMP%] {\n    align-items: flex-start;\n  }\n}\n\n.package-editor-toolbar[_ngcontent-%COMP%]   .package-save-action[_ngcontent-%COMP%] {\n  margin-left: auto;\n  width: auto;\n  display: flex;\n  justify-content: flex-end;\n  max-width: 100%;\n}\n\n.package-editor[_ngcontent-%COMP%]   .benefit-move[_ngcontent-%COMP%] {\n  flex: 0 0 24px;\n  min-width: 24px;\n  padding: 4px;\n  background: transparent;\n  color: #502488;\n  border: 0;\n  box-shadow: none;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SponsorshipPackagesComponent, [{
        type: Component,
        args: [{ selector: 'app-sponsorship-packages', imports: [
                    CommonModule,
                    ReactiveFormsModule,
                    ButtonModule,
                    CheckBoxModule,
                    SwitchModule,
                    NumericTextBoxModule,
                    TextBoxModule,
                    GridModule,
                ], providers: [PageService, SearchService, SortService], template: "@if (message()) {\n  <p role=\"status\" [class.e-error]=\"failed()\">{{ message() }}</p>\n}\n@if (busy()) {\n  <p role=\"status\">Loading or saving packages\u2026</p>\n}\n@if (editing()) {\n  <ng-container [ngTemplateOutlet]=\"eventSelector\" />\n  <div class=\"row package-editor\">\n    <div class=\"col-lg-12 col-md-12 col-sm-12 col-12\">\n      <div class=\"data-entries-store-lists\">\n        <div\n          class=\"package-editor-toolbar d-flex align-items-center justify-content-between mb-2\"\n        >\n          <a role=\"text\" class=\"lightBtnText boldtext px-0\">\n            {{\n              packageId ? \"Edit Sponsorship Package\" : \"Add Sponsorship Package\"\n            }}\n          </a>\n          <div class=\"package-save-action\">\n            <button\n              ejs-button\n              [disabled]=\"busy()\"\n              type=\"button\"\n              class=\"btn custom-btn py-2 px-3\"\n              (click)=\"save()\"\n            >\n              {{\n                packageId\n                  ? \"Update Sponsorship Package\"\n                  : \"Save Sponsorship Package\"\n              }}\n            </button>\n          </div>\n        </div>\n      </div>\n      <div class=\"form-group col-12 bg-light innter-tb1-box\">\n        <div class=\"tabel-data table-preview-box\">\n          <form\n            (ngSubmit)=\"save()\"\n            [formGroup]=\"form\"\n            class=\"edit-store-form-update\"\n            autocomplete=\"off\"\n          >\n            <div class=\"form-row row w-100 m-0 package-sections\">\n              <div class=\"col-12 mb-3\">\n                <div class=\"card border rounded-3\">\n                  <div class=\"card-body\">\n                    <h5 class=\"sub-title ps-maintitle mt-20\">\n                      Package Details\n                    </h5>\n\n                    <div class=\"row g-3\">\n                      <div class=\"col-lg-4 col-md-6 col-12\">\n                        <label for=\"package_name\" class=\"form-lable-update\">\n                          Package Name<span class=\"text-danger\">*</span>\n                        </label>\n                        <ejs-textbox\n                          type=\"text\"\n                          name=\"package_name\"\n                          id=\"package_name\"\n                          class=\"e-control\"\n                          [htmlAttributes]=\"{ 'aria-label': 'Package Name' }\"\n                          formControlName=\"name\"\n                          placeholder=\"e.g., Presenting Sponsor\"\n                          [ngClass]=\"{\n                            'is-invalid':\n                              form.get('name')?.touched &&\n                              form.get('name')?.errors,\n                            'is-valid': form.get('name')?.valid,\n                          }\"\n                        >\n                        </ejs-textbox>\n                        <small\n                          class=\"e-error\"\n                          *ngIf=\"\n                            form.get('name')?.invalid &&\n                            (form.get('name')?.touched ||\n                              form.get('name')?.dirty)\n                          \"\n                        >\n                          Package Name is required\n                        </small>\n                      </div>\n\n                      <div class=\"col-lg-4 col-md-6 col-12\">\n                        <label for=\"display_name\" class=\"form-lable-update\">\n                          Display Name\n                          <span class=\"text-danger\">*</span>\n                        </label>\n\n                        <ejs-textbox\n                          type=\"text\"\n                          name=\"display_name\"\n                          id=\"display_name\"\n                          class=\"e-control\"\n                          [htmlAttributes]=\"{ 'aria-label': 'Display Name' }\"\n                          formControlName=\"label\"\n                          placeholder=\"e.g., Presenting Sponsor\"\n                          [ngClass]=\"{\n                            'is-invalid':\n                              form.get('label')?.touched &&\n                              form.get('label')?.errors,\n                            'is-valid': form.get('label')?.valid,\n                          }\"\n                        >\n                        </ejs-textbox>\n                        <small\n                          class=\"e-error\"\n                          *ngIf=\"\n                            form.get('label')?.invalid &&\n                            (form.get('label')?.touched ||\n                              form.get('label')?.dirty)\n                          \"\n                        >\n                          Display Name is required\n                        </small>\n                      </div>\n\n                      <div class=\"col-lg-4 col-md-12 col-12\">\n                        <label for=\"icon\" class=\"form-lable-update\">\n                          Icon <span class=\"text-danger\">*</span>\n                        </label>\n\n                        <div\n                          class=\"d-flex align-items-center gap-2 position-relative\"\n                        >\n                          <div\n                            class=\"w-25 flex-shrink-0 d-flex align-items-center justify-content-center icon-preview px-2\"\n                          >\n                            <img\n                              *ngIf=\"formValue().icon\"\n                              [src]=\"formValue().icon\"\n                              alt=\"Selected package icon\"\n                              width=\"40\"\n                              height=\"40\"\n                            />\n                          </div>\n\n                          <div class=\"ps-2 flex-grow-1\">\n                            <button\n                              ejs-button\n                              [disabled]=\"busy()\"\n                              type=\"button\"\n                              class=\"btn custom-btn w-auto py-2 px-3\"\n                              (click)=\"showIcons.set(!showIcons())\"\n                            >\n                              <i class=\"bi bi-image me-1\"></i>\n                              Change Icon\n                            </button>\n                          </div>\n\n                          <div\n                            class=\"icon-picker custom-choose-icon mt-2 position-absolute b-0 l-0\"\n                            *ngIf=\"showIcons()\"\n                          >\n                            <button\n                              ejs-button\n                              [disabled]=\"busy()\"\n                              type=\"button\"\n                              class=\"btn btn-light me-1 mb-1\"\n                              *ngFor=\"let icon of icons()\"\n                              [class.active]=\"formValue().icon === icon.Url\"\n                              [attr.aria-label]=\"icon.ImageTypeID\"\n                              [attr.aria-pressed]=\"\n                                formValue().icon === icon.Url\n                              \"\n                              (click)=\"selectIcon(icon)\"\n                            >\n                              <img\n                                [src]=\"icon.Url\"\n                                [alt]=\"icon.ImageTypeID\"\n                                width=\"32\"\n                                height=\"32\"\n                              />\n                            </button>\n                          </div>\n                        </div>\n\n                        <small\n                          class=\"e-error\"\n                          *ngIf=\"\n                            form.get('icon')?.invalid &&\n                            (form.get('icon')?.touched ||\n                              form.get('icon')?.dirty)\n                          \"\n                        >\n                          Icon is required\n                        </small>\n                      </div>\n\n                      <div class=\"col-12\">\n                        <label for=\"description\" class=\"form-lable-update\">\n                          Description\n                          <span class=\"text-danger\">*</span>\n                        </label>\n\n                        <ejs-textbox\n                          type=\"text\"\n                          name=\"description\"\n                          id=\"description\"\n                          class=\"e-control\"\n                          [multiline]=\"true\"\n                          rows=\"4\"\n                          maxlength=\"500\"\n                          [htmlAttributes]=\"{ 'aria-label': 'Description' }\"\n                          formControlName=\"description\"\n                          placeholder=\"Describe the sponsorship package and the recognition/benefits included.\"\n                          [ngClass]=\"{\n                            'is-invalid':\n                              form.get('description')?.touched &&\n                              form.get('description')?.errors,\n                            'is-valid': form.get('description')?.valid,\n                          }\"\n                        >\n                        </ejs-textbox>\n                        <div\n                          *ngIf=\"\n                            form.get('description')?.invalid &&\n                            (form.get('description')?.touched ||\n                              form.get('description')?.dirty)\n                          \"\n                        >\n                          <small\n                            class=\"e-error\"\n                            *ngIf=\"\n                              form.get('description')?.errors?.['required'] ||\n                              form.get('description')?.errors?.['whitespace']\n                            \"\n                          >\n                            Description is required\n                          </small>\n                          <small\n                            class=\"e-error\"\n                            *ngIf=\"\n                              form.get('description')?.errors?.['maxlength']\n                            \"\n                          >\n                            Description cannot exceed 500 characters\n                          </small>\n                        </div>\n\n                        <div class=\"text-end small text-muted\">\n                          {{ formValue().description?.length ?? 0 }}/500\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n              </div>\n\n              <div class=\"col-12 mb-3\">\n                <div class=\"card border rounded-3\">\n                  <div class=\"card-body\">\n                    <h5 class=\"sub-title ps-maintitle mt-20\">\n                      Pricing &amp; Availability\n                    </h5>\n\n                    <div class=\"row g-3\">\n                      <div class=\"col-lg-3 col-md-6 col-12\">\n                        <label for=\"price\" class=\"form-lable-update\">\n                          Price (USD)\n                          <span class=\"text-danger\">*</span>\n                        </label>\n\n                        <div class=\"input-group flex-nowrap package-price\">\n                          <span class=\"input-group-text\">$</span>\n\n                          <div class=\"flex-grow-1\">\n                            <ejs-numerictextbox\n                              name=\"price\"\n                              id=\"price\"\n                              class=\"e-control w-100\"\n                              [htmlAttributes]=\"{ 'aria-label': 'Price (USD)' }\"\n                              formControlName=\"price\"\n                              placeholder=\"0.00\"\n                              [min]=\"0\"\n                              [decimals]=\"2\"\n                              format=\"n2\"\n                              [showSpinButton]=\"false\"\n                              [ngClass]=\"{\n                                'is-invalid':\n                                  form.get('price')?.touched &&\n                                  form.get('price')?.errors,\n                                'is-valid': form.get('price')?.valid,\n                              }\"\n                            >\n                            </ejs-numerictextbox>\n                          </div>\n                        </div>\n\n                        <div\n                          *ngIf=\"\n                            form.get('price')?.invalid &&\n                            (form.get('price')?.touched ||\n                              form.get('price')?.dirty)\n                          \"\n                        >\n                          <small\n                            class=\"e-error\"\n                            *ngIf=\"form.get('price')?.errors?.['required']\"\n                          >\n                            Price is required\n                          </small>\n\n                          <small\n                            class=\"e-error\"\n                            *ngIf=\"form.get('price')?.errors?.['min']\"\n                          >\n                            Price cannot be negative\n                          </small>\n                        </div>\n                      </div>\n\n                      <div class=\"col-lg-3 col-md-6 col-12\">\n                        <label\n                          for=\"quantity_available\"\n                          class=\"form-lable-update\"\n                        >\n                          Quantity Available\n                          <span class=\"text-danger\">*</span>\n                        </label>\n\n                        <ejs-numerictextbox\n                          name=\"quantity_available\"\n                          id=\"quantity_available\"\n                          class=\"e-control\"\n                          [htmlAttributes]=\"{\n                            'aria-label': 'Quantity Available',\n                          }\"\n                          formControlName=\"quantity_available\"\n                          placeholder=\"e.g., 1\"\n                          [min]=\"0\"\n                          [decimals]=\"0\"\n                          format=\"n0\"\n                          [showSpinButton]=\"false\"\n                          [ngClass]=\"{\n                            'is-invalid':\n                              form.get('quantity_available')?.touched &&\n                              form.get('quantity_available')?.errors,\n                            'is-valid': form.get('quantity_available')?.valid,\n                          }\"\n                        >\n                        </ejs-numerictextbox>\n                        <div\n                          *ngIf=\"\n                            form.get('quantity_available')?.invalid &&\n                            (form.get('quantity_available')?.touched ||\n                              form.get('quantity_available')?.dirty)\n                          \"\n                        >\n                          <small\n                            class=\"e-error\"\n                            *ngIf=\"\n                              form.get('quantity_available')?.errors?.[\n                                'required'\n                              ]\n                            \"\n                            >Quantity Available is required</small\n                          >\n                          <small\n                            class=\"e-error\"\n                            *ngIf=\"\n                              form.get('quantity_available')?.errors?.['min']\n                            \"\n                            >Quantity Available cannot be negative</small\n                          >\n                        </div>\n\n                        <small class=\"text-muted\">\n                          Enter 0 for unlimited\n                        </small>\n                      </div>\n\n                      <div class=\"col-lg-3 col-md-6 col-12\">\n                        <label for=\"display_order\" class=\"form-lable-update\">\n                          Display Order\n                          <span class=\"text-danger\">*</span>\n                        </label>\n\n                        <ejs-numerictextbox\n                          name=\"display_order\"\n                          id=\"display_order\"\n                          class=\"e-control\"\n                          [htmlAttributes]=\"{ 'aria-label': 'Display Order' }\"\n                          formControlName=\"display_order\"\n                          placeholder=\"e.g., 1\"\n                          [min]=\"1\"\n                          [decimals]=\"0\"\n                          format=\"n0\"\n                          [showSpinButton]=\"false\"\n                          [ngClass]=\"{\n                            'is-invalid':\n                              form.get('display_order')?.touched &&\n                              form.get('display_order')?.errors,\n                            'is-valid': form.get('display_order')?.valid,\n                          }\"\n                        >\n                        </ejs-numerictextbox>\n                        <div\n                          *ngIf=\"\n                            form.get('display_order')?.invalid &&\n                            (form.get('display_order')?.touched ||\n                              form.get('display_order')?.dirty)\n                          \"\n                        >\n                          <small\n                            class=\"e-error\"\n                            *ngIf=\"\n                              form.get('display_order')?.errors?.['required']\n                            \"\n                            >Display Order is required</small\n                          >\n                          <small\n                            class=\"e-error\"\n                            *ngIf=\"form.get('display_order')?.errors?.['min']\"\n                            >Display Order must be at least 1</small\n                          >\n                        </div>\n\n                        <small class=\"text-muted\">\n                          Lower numbers appear first\n                        </small>\n                      </div>\n\n                      <div class=\"col-lg-3 col-md-6 col-12\">\n                        <label for=\"available\" class=\"form-lable-update\">\n                          Available\n                        </label>\n\n                        <div class=\"form-check form-switch mt-2 p-0\">\n                          <ejs-switch\n                            id=\"available\"\n                            name=\"available\"\n                            formControlName=\"available\"\n                            [htmlAttributes]=\"{ 'aria-label': 'Available' }\"\n                            cssClass=\"sponsorship-ejs-switch\"\n                          >\n                          </ejs-switch>\n\n                          <label class=\"form-check-label\" for=\"available\">\n                            Show this package on the event page\n                          </label>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n              </div>\n\n              <div class=\"col-12 mb-3\">\n                <div class=\"card border rounded-3\">\n                  <div class=\"card-body\">\n                    <h5 class=\"sub-title ps-maintitle mt-20\">\n                      Included Benefits / Entitlements\n                    </h5>\n\n                    <div class=\"row g-3\">\n                      <div class=\"col-lg-6 col-12\">\n                        <div class=\"row g-3\">\n                          <div class=\"col-md-10 col-12\">\n                            <label\n                              for=\"included_admissions\"\n                              class=\"form-lable-update\"\n                            >\n                              Included Admissions (Tickets)\n                            </label>\n\n                            <ejs-numerictextbox\n                              name=\"included_admissions\"\n                              id=\"included_admissions\"\n                              class=\"e-control\"\n                              [htmlAttributes]=\"{\n                                'aria-label': 'Included Admissions (Tickets)',\n                              }\"\n                              formControlName=\"included_admissions\"\n                              placeholder=\"e.g., 8\"\n                              [min]=\"0\"\n                              [decimals]=\"0\"\n                              format=\"n0\"\n                              [showSpinButton]=\"false\"\n                              [ngClass]=\"{\n                                'is-invalid': isInvalid('included_admissions'),\n                              }\"\n                            >\n                            </ejs-numerictextbox>\n\n                            <small class=\"text-muted\">\n                              Number of event tickets included (0 if none)\n                            </small>\n                          </div>\n                        </div>\n                      </div>\n\n                      <div class=\"col-lg-6 col-12\">\n                        <div\n                          class=\"alert alert-light border h-100 mb-0 text-dark bg-warning bg-opacity-10 border-warning\"\n                        >\n                          <h6 class=\"fw-semibold\">\n                            <i class=\"bi bi-info-circle me-2\"></i>\n                            About Entitlements\n                          </h6>\n\n                          <p class=\"small mb-0\">\n                            Entitlements are delivered to the sponsor after\n                            purchase. You can manage them from the sponsor\n                            details page.\n                          </p>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n              </div>\n\n              <div class=\"col-12 mb-3\">\n                <div class=\"card border rounded-3\">\n                  <div class=\"card-body\">\n                    <h5 class=\"sub-title ps-maintitle mt-20\">\n                      Package Benefits\n                    </h5>\n\n                    <p class=\"text-muted small\">\n                      List the benefits included with this sponsorship package.\n                    </p>\n\n                    <div class=\"row g-3\">\n                      <div class=\"col-lg-8 col-12\">\n                        <div formArrayName=\"benefits\">\n                          <div\n                            class=\"d-flex align-items-center gap-2 mb-2\"\n                            *ngFor=\"\n                              let benefit of form.controls.benefits.controls;\n                              let i = index\n                            \"\n                          >\n                            <span class=\"text-muted\">\n                              <i class=\"bi bi-grip-vertical\"></i>\n                            </span>\n\n                            @if (packageId) {\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                class=\"benefit-move\"\n                                [disabled]=\"busy() || i === 0\"\n                                [attr.aria-label]=\"\n                                  'Move benefit ' + (i + 1) + ' up'\n                                \"\n                                (click)=\"moveBenefit(i, -1)\"\n                              >\n                                <i\n                                  class=\"bi bi-arrow-up\"\n                                  aria-hidden=\"true\"\n                                ></i>\n                              </button>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                class=\"benefit-move\"\n                                [disabled]=\"\n                                  busy() ||\n                                  i === form.controls.benefits.length - 1\n                                \"\n                                [attr.aria-label]=\"\n                                  'Move benefit ' + (i + 1) + ' down'\n                                \"\n                                (click)=\"moveBenefit(i, 1)\"\n                              >\n                                <i\n                                  class=\"bi bi-arrow-down\"\n                                  aria-hidden=\"true\"\n                                ></i>\n                              </button>\n                            }\n                            <ejs-textbox\n                              type=\"text\"\n                              [id]=\"'benefit_' + i\"\n                              class=\"e-control flex-grow-1\"\n                              [htmlAttributes]=\"{\n                                'aria-label': 'Benefit ' + (i + 1),\n                              }\"\n                              [formControlName]=\"i\"\n                              [placeholder]=\"\n                                benefitPlaceholders[i] ||\n                                'Enter package benefit'\n                              \"\n                            >\n                            </ejs-textbox>\n\n                            <button\n                              ejs-button\n                              [disabled]=\"\n                                busy() || form.controls.benefits.length <= 1\n                              \"\n                              type=\"button\"\n                              class=\"btn custom-btn pinkBtn p-2\"\n                              [attr.aria-label]=\"'Remove benefit ' + (i + 1)\"\n                              [attr.title]=\"'Remove benefit ' + (i + 1)\"\n                              (click)=\"removeBenefit(i)\"\n                            >\n                              <i class=\"bi bi-trash2-fill\"></i>\n                            </button>\n                          </div>\n                        </div>\n\n                        <button\n                          ejs-button\n                          [disabled]=\"busy()\"\n                          type=\"button\"\n                          class=\"btn custom-btn py-2 mt-2\"\n                          (click)=\"addBenefit()\"\n                        >\n                          <i class=\"bi bi-plus-lg me-1\"></i>\n                          Add Benefit\n                        </button>\n                      </div>\n\n                      <div class=\"col-lg-4 col-12\">\n                        <div\n                          class=\"alert alert-light border h-100 mb-0 text-dark bg-warning bg-opacity-10 border-warning\"\n                        >\n                          <h6 class=\"fw-semibold\">\n                            <i class=\"bi bi-lightbulb me-2\"></i>\n                            Tips\n                          </h6>\n\n                          <ul class=\"small mb-0 ps-3\">\n                            <li>\n                              Be clear and specific about the recognition.\n                            </li>\n                            <li>List the most valuable benefits first.</li>\n                            <li>You can reorder benefits after saving.</li>\n                          </ul>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n              </div>\n\n              <div class=\"col-12 mb-3\">\n                <div class=\"card border rounded-3\">\n                  <div class=\"card-body\">\n                    <h5 class=\"sub-title ps-maintitle mt-20\">\n                      Additional Information Collection\n                    </h5>\n\n                    <p class=\"text-muted small\">\n                      Select information you would like to collect from sponsors\n                      during checkout.\n                    </p>\n\n                    <div class=\"row g-3\">\n                      <div\n                        class=\"col-xl-3 col-lg-4 col-md-6 col-12 collection-field\"\n                      >\n                        <div class=\"form-check second-checknock\">\n                          <ejs-checkbox\n                            id=\"organizationName\"\n                            name=\"collect_organization_name\"\n                            label=\"Organization / Company Name\"\n                            formControlName=\"collect_organization_name\"\n                          >\n                          </ejs-checkbox>\n                        </div>\n                      </div>\n\n                      <div\n                        class=\"col-xl-3 col-lg-4 col-md-6 col-12 collection-field\"\n                      >\n                        <div class=\"form-check second-checknock\">\n                          <ejs-checkbox\n                            id=\"contactPerson\"\n                            name=\"collect_contact_person_name\"\n                            label=\"Contact Person Name\"\n                            formControlName=\"collect_contact_person_name\"\n                          >\n                          </ejs-checkbox>\n                        </div>\n                      </div>\n\n                      <div\n                        class=\"col-xl-3 col-lg-4 col-md-6 col-12 collection-field\"\n                      >\n                        <div class=\"form-check second-checknock\">\n                          <ejs-checkbox\n                            id=\"emailAddress\"\n                            name=\"collect_email_address\"\n                            label=\"Email Address\"\n                            formControlName=\"collect_email_address\"\n                          >\n                          </ejs-checkbox>\n                        </div>\n                      </div>\n\n                      <div\n                        class=\"col-xl-3 col-lg-4 col-md-6 col-12 collection-field\"\n                      >\n                        <div class=\"form-check second-checknock\">\n                          <ejs-checkbox\n                            id=\"phoneNumber\"\n                            name=\"collect_phone_number\"\n                            label=\"Phone Number\"\n                            formControlName=\"collect_phone_number\"\n                          >\n                          </ejs-checkbox>\n                        </div>\n                      </div>\n\n                      <div\n                        class=\"col-xl-3 col-lg-4 col-md-6 col-12 collection-field\"\n                      >\n                        <div class=\"form-check second-checknock\">\n                          <ejs-checkbox\n                            id=\"uploadLogo\"\n                            name=\"collect_upload_logo\"\n                            label=\"Upload Logo\"\n                            formControlName=\"collect_upload_logo\"\n                          >\n                          </ejs-checkbox>\n                        </div>\n                      </div>\n\n                      <div\n                        class=\"col-xl-3 col-lg-4 col-md-6 col-12 collection-field\"\n                      >\n                        <div class=\"form-check second-checknock\">\n                          <ejs-checkbox\n                            id=\"additionalNotes\"\n                            name=\"collect_additional_notes\"\n                            label=\"Additional Notes\"\n                            formControlName=\"collect_additional_notes\"\n                          >\n                          </ejs-checkbox>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </form>\n        </div>\n      </div>\n    </div>\n  </div>\n} @else {\n  <h2 class=\"lightBtnText boldtext px-0 package-heading\">\n    Manage Sponsorship Packages\n  </h2>\n  @if (!eventId) {\n    <p role=\"status\">Select or save an event before adding sponsorship packages.</p>\n  }\n  <div class=\"form-group col-12 bg-light innter-tbl-box p-3\">\n    <div class=\"tabel-data table-preview-box\">\n      <div class=\"table-top-btns d-flex justify-content-start flex-wrap gap-3\" [class.package-event-toolbar]=\"!!eventSelector\">\n        @if (eventSelector) {\n          <ng-container [ngTemplateOutlet]=\"eventSelector\" />\n        } @else {\n        <div class=\"form-search-grid\">\n          <div class=\"input-search-box position-relative\">\n            <ejs-textbox\n              #packageSearch\n              placeholder=\"Search...\"\n              aria-label=\"Search sponsorship packages\"\n              (input)=\"searchPackages(packageGrid, $event)\"\n              [showClearButton]=\"true\"\n            />\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"btn btn-search-icon\"\n              aria-label=\"Search sponsorship packages\"\n              (click)=\"packageGrid.search(searchTerm())\"\n            >\n              <i class=\"bi bi-search\" aria-hidden=\"true\"></i>\n            </button>\n          </div>\n        </div>\n        }\n        <button\n          ejs-button\n          type=\"button\"\n          class=\"btn custom-btn addstoreBtn py-2 mb-3\"\n          [disabled]=\"busy() || !eventId\"\n          (click)=\"startNew()\"\n        >\n          Add Sponsorship Package\n        </button>\n      </div>\n      <div\n        class=\"package-grid table-responsive w-100 mt-3\"\n        tabindex=\"0\"\n        role=\"region\"\n        aria-label=\"Sponsorship packages, scroll horizontally for all columns\"\n      >\n        <ejs-grid\n          #packageGrid\n          class=\"campaign-sync-grid table table-striped table-bordered w-100\"\n          [dataSource]=\"packages()\"\n          [allowPaging]=\"true\"\n          [allowSorting]=\"true\"\n          [allowSelection]=\"false\"\n          [enableHover]=\"false\"\n          [pageSettings]=\"pageSettings\"\n          [searchSettings]=\"searchSettings\"\n          width=\"100%\"\n        >\n          <e-columns>\n            <e-column\n              field=\"name\"\n              headerText=\"Package Name\"\n              width=\"130\"\n              clipMode=\"EllipsisWithTooltip\"\n              textAlign=\"Left\"\n              headerTextAlign=\"Left\"\n            />\n            <e-column\n              field=\"description\"\n              headerText=\"Description\"\n              width=\"160\"\n              clipMode=\"EllipsisWithTooltip\"\n              textAlign=\"Left\"\n              headerTextAlign=\"Left\"\n            />\n            <e-column\n              field=\"price\"\n              headerText=\"Price\"\n              format=\"C2\"\n              width=\"90\"\n              textAlign=\"Right\"\n              headerTextAlign=\"Right\"\n            />\n            <e-column\n              field=\"included_admissions\"\n              headerText=\"Included Admissions\"\n              width=\"130\"\n              textAlign=\"Right\"\n              headerTextAlign=\"Right\"\n            />\n            <e-column\n              field=\"available\"\n              headerText=\"Available\"\n              width=\"90\"\n              textAlign=\"Left\"\n              headerTextAlign=\"Left\"\n              ><ng-template #template let-data\n                ><span>{{\n                  data.available ? \"Available\" : \"Unavailable\"\n                }}</span></ng-template\n              ></e-column\n            >\n            <e-column\n              field=\"display_order\"\n              headerText=\"Display Order\"\n              width=\"160\"\n              textAlign=\"Right\"\n              headerTextAlign=\"Right\"\n              ><ng-template #template let-data\n                ><ejs-numerictextbox\n                  [htmlAttributes]=\"{\n                    'aria-label': 'Display order for ' + data.name,\n                  }\"\n                  [value]=\"data.display_order\"\n                  [min]=\"1\"\n                  [max]=\"packages().length\"\n                  [decimals]=\"0\"\n                  format=\"n0\"\n                  [enabled]=\"!busy()\"\n                  (change)=\"reorder(data, $event.value)\" /></ng-template\n            ></e-column>\n            <e-column\n              headerText=\"Action\"\n              width=\"90\"\n              textAlign=\"Center\"\n              headerTextAlign=\"Center\"\n              ><ng-template #template let-data>\n                @if (!data.default) {\n                  <div class=\"package-actions\">\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn-apply editbtn\"\n                      title=\"Edit Sponsorship Package\"\n                      aria-label=\"Edit Sponsorship Package\"\n                      [disabled]=\"busy()\"\n                      (click)=\"edit(data)\"\n                    >\n                      <i\n                        class=\"bi bi-pencil-square\"\n                        aria-hidden=\"true\"\n                      ></i></button\n                    ><button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn btn-apply deleteBtnList btn-trash-action p-0\"\n                      title=\"Delete Sponsorship Package\"\n                      aria-label=\"Delete Sponsorship Package\"\n                      [disabled]=\"busy()\"\n                      (click)=\"remove(data)\"\n                    >\n                      <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                    </button>\n                  </div>\n                }</ng-template\n            ></e-column>\n          </e-columns>\n        </ejs-grid>\n      </div>\n    </div>\n  </div>\n}\n", styles: [".custom-choose-icon {\n  top: 100%;\n  z-index: 1;\n  background: #fcfcfc;\n  justify-content: center;\n  display: flex;\n  flex-wrap: wrap;\n  padding: 10px;\n  box-shadow: 0 0px 12px -7px black;\n  border-radius: 10px;\n}\n.custom-choose-icon button.btn.btn-light.active {\n  background: #f2e8ff;\n}\n.e-switch-wrapper .e-switch-inner.e-switch-active,\n.e-switch-wrapper .e-switch-inner.e-switch-active:hover,\n.form-check.second-checknock .e-check {\n  background-color: var(--bs-form-valid-color);\n  border-color: var(--bs-form-valid-color);\n}\n.edit-store-form-update small.text-muted,\n.edit-store-form-update .form-check label {\n  font-size: 12px;\n}\n.form-check.second-checknock {\n  padding: 0px;\n}\n.form-check.second-checknock .e-label {\n  word-break: keep-all;\n  display: inline-flex;\n}\n:host {\n  display: block;\n  min-width: 0;\n}\n.package-heading {\n  font-size: 20px;\n  margin: 16px 0;\n}\n.package-editor-toolbar {\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.package-editor-toolbar > a {\n  font-size: 20px;\n}\n.package-grid {\n  overflow-x: auto;\n}\n.package-grid ejs-grid {\n  display: block;\n  min-width: 850px;\n}\n.package-actions {\n  display: flex;\n  justify-content: center;\n  gap: 12px;\n}\n.package-actions button {\n  border: 0;\n  background: transparent;\n  color: #63359b;\n  padding: 0;\n  min-width: 24px;\n}\n.package-actions .deleteBtnList {\n  color: #dc3545;\n}\n.card {\n  background: #fff;\n}\n.sub-title {\n  font-size: 18px;\n  color: #593681;\n  margin-bottom: 20px;\n}\n.form-lable-update {\n  display: block;\n  margin-bottom: 8px;\n}\n.custom-choose-icon {\n  max-width: min(360px, 80vw);\n  z-index: 5;\n}\n.icon-preview img {\n  object-fit: contain;\n}\n.custom-choose-icon img {\n  object-fit: contain;\n}\n.e-error {\n  display: block;\n}\n.btn-search-icon {\n  position: absolute;\n  right: 0;\n  top: 0;\n  border: 0;\n  background: transparent;\n}\n.input-search-box {\n  max-width: 240px;\n}\n.availability-icon {\n  vertical-align: middle;\n}\n@media (max-width: 767px) {\n  .card-body {\n    padding: 16px;\n  }\n  .package-editor-toolbar > div {\n    width: 100%;\n  }\n  .package-editor-toolbar button {\n    white-space: normal;\n  }\n  .innter-tb1-box {\n    padding: 0;\n  }\n  .form-row {\n    padding: 0;\n  }\n  .package-grid {\n    max-width: 100%;\n  }\n}\n\n/* Bootstrap layout primitives and web newstyle.css, scoped to this port. */\n:host .row {\n  display: flex;\n  flex-wrap: wrap;\n  margin-left: -12px;\n  margin-right: -12px;\n  row-gap: 16px;\n}\n:host .row > [class*='col-'] {\n  flex: 0 0 auto;\n  width: 100%;\n  min-width: 0;\n  padding: 0 12px;\n}\n:host .form-row.row {\n  margin: 0 !important;\n  width: 100%;\n}\n.card {\n  padding: 0;\n  border: 1px solid #dee2e6;\n  border-radius: 8px;\n  box-shadow: none;\n}\n.card::before {\n  display: none;\n}\n.card-body {\n  padding: 16px;\n}\n.ps-maintitle {\n  border-bottom: 1px solid #dfdfdf;\n  padding-bottom: 14px;\n  margin: 4px 0 20px;\n}\n.form-lable-update {\n  font-size: 13px;\n  font-style: italic;\n}\n.flex-grow-1 {\n  flex: 1 1 0;\n  min-width: 0;\n}\n.flex-shrink-0 {\n  flex-shrink: 0;\n}\n.gap-2 {\n  gap: 8px;\n}\n.w-25 {\n  width: 25%;\n}\n.position-relative {\n  position: relative;\n}\n.position-absolute {\n  position: absolute;\n}\n.icon-preview {\n  min-width: 48px;\n}\n.custom-choose-icon {\n  left: 0;\n}\n.form-search-grid {\n  flex: 0 1 240px;\n  min-width: 160px;\n  width: 240px;\n  margin-bottom: 16px;\n}\n.input-search-box {\n  width: 100%;\n}\n.input-search-box ejs-textbox {\n  display: block;\n  width: 100%;\n}\n.btn-search-icon {\n  height: 42px;\n  box-shadow: none;\n  min-width: 36px;\n}\n.edit-store-form-update ejs-textbox,\n.edit-store-form-update ejs-numerictextbox {\n  display: block;\n  width: 100%;\n  min-width: 0;\n}\n.custom-btn {\n  background: #502488;\n  color: #fff;\n  text-transform: capitalize;\n  border: 1px solid transparent;\n  box-shadow: none;\n  padding: 8px 16px;\n  border-radius: 4px;\n}\n.custom-btn.lightBtn {\n  background: #f2f2f2 !important;\n  color: #070b1c !important;\n  border-color: currentColor;\n}\n.custom-btn.pinkBtn {\n  background: #f7545f;\n  padding: 8px;\n}\n.custom-btn:disabled {\n  opacity: 0.55;\n}\n.custom-choose-icon button {\n  padding: 8px;\n  background: #f8f9fa;\n  border: 1px solid #ddd;\n}\n.custom-choose-icon button.active {\n  background: #f2e8ff;\n}\n.text-danger {\n  color: #dc3545;\n}\n.text-muted {\n  color: #6c757d;\n}\n.small {\n  font-size: 13px;\n}\n.text-end {\n  text-align: right;\n}\n.mb-2 {\n  margin-bottom: 8px;\n}\n.mt-2 {\n  margin-top: 8px;\n}\n.p-0 {\n  padding: 0;\n}\n.ps-2 {\n  padding-left: 8px;\n}\n.me-1 {\n  margin-right: 4px;\n}\n.me-2 {\n  margin-right: 8px;\n}\n.alert {\n  padding: 16px;\n  border: 1px solid #ffc107;\n  border-radius: 6px;\n  background: #fff9e6;\n}\n.alert h6 {\n  font-size: 14px;\n  margin: 0 0 12px;\n}\n.alert p,\n.alert ul {\n  font-size: 13px;\n  margin: 0;\n}\n.h-100 {\n  height: 100%;\n}\n.form-check {\n  gap: 8px;\n}\n:host ::ng-deep ejs-textbox .e-input-group,\n:host ::ng-deep ejs-numerictextbox .e-input-group {\n  font-size: 14px;\n  padding: 5px 15px;\n  background: #fdfdfd;\n  border: 1px solid #ebebeb !important;\n  border-radius: 5px;\n  min-height: 40px;\n  width: 100%;\n}\n:host ::ng-deep .e-input-group::before,\n:host ::ng-deep .e-input-group::after {\n  display: none;\n}\n:host ::ng-deep .e-switch-wrapper {\n  flex-shrink: 0;\n}\n:host ::ng-deep .e-checkbox-wrapper .e-label {\n  white-space: normal;\n  font-size: 13px;\n}\n@media (min-width: 768px) {\n  :host .row > .col-md-6 {\n    width: 50%;\n  }\n  :host .row > .col-md-10 {\n    width: 83.3333%;\n  }\n  :host .row > .col-md-12 {\n    width: 100%;\n  }\n}\n@media (min-width: 992px) {\n  :host .row > .col-lg-3 {\n    width: 25%;\n  }\n  :host .row > .col-lg-4 {\n    width: 33.3333%;\n  }\n  :host .row > .col-lg-6 {\n    width: 50%;\n  }\n  :host .row > .col-lg-8 {\n    width: 66.6667%;\n  }\n  :host .row > .col-lg-12 {\n    width: 100%;\n  }\n}\n@media (min-width: 1200px) {\n  :host .row > .col-xl-3 {\n    width: 25%;\n  }\n}\n\n/* Match Web's five-card editor while isolating it from global card/form rules. */\n.package-editor {\n  container-type: inline-size;\n  color: #070b1c;\n}\n.package-editor .package-editor-toolbar {\n  margin: 0 0 8px;\n}\n.package-editor .innter-tb1-box {\n  padding: 10px 20px 24px;\n  background: #f6f6f6;\n}\n:host .package-sections {\n  gap: 14px;\n}\n:host .package-sections > .col-12 {\n  padding: 0;\n  margin: 0 !important;\n}\n.package-editor .card {\n  display: block;\n  width: 100%;\n  margin: 0;\n  border-color: #d9dfe5;\n}\n.package-editor .card-body {\n  padding: 20px 14px 16px;\n}\n.package-editor .ps-maintitle {\n  color: #212529;\n  font-size: 19px;\n  font-weight: 600;\n  line-height: 1.5;\n  margin: 10px 0 32px;\n  padding: 0 0 10px;\n}\n.package-editor .card-body > .row {\n  margin-inline: 0;\n  row-gap: 16px;\n}\n.package-editor .card-body > .row > [class*='col-'] {\n  padding-inline: 7px;\n}\n.package-editor .form-lable-update {\n  color: #070b1c;\n  font-size: 13px;\n  font-weight: 400;\n  font-style: italic;\n  margin-bottom: 6px;\n}\n.package-editor .card-body > p {\n  margin: -16px 0 28px;\n  font-size: 13px;\n}\n.package-editor small.text-muted {\n  display: block;\n  margin-top: 4px;\n  font-size: 11px;\n}\n.package-editor .form-switch {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 4px;\n}\n.package-editor .form-switch .form-check-label {\n  font-size: 11px;\n  font-style: italic;\n  line-height: 1.5;\n}\n.package-editor .package-price {\n  display: flex;\n  flex-wrap: nowrap;\n  align-items: stretch;\n}\n.package-price .input-group-text {\n  display: flex;\n  align-items: center;\n  padding: 0 12px;\n  background: #f8f9fa;\n  border: 1px solid #ccc;\n  border-right: 0;\n  border-radius: 4px 0 0 4px;\n}\n.package-editor .alert {\n  color: #070b1c;\n  padding: 14px;\n  line-height: 1.5;\n}\n.package-editor .alert h6 {\n  margin-bottom: 6px;\n  font-size: 15px;\n}\n.package-editor .alert ul {\n  padding-left: 14px;\n}\n.package-editor .pinkBtn {\n  flex: 0 0 29px;\n  width: 29px;\n  min-width: 29px;\n  height: 36px;\n  padding: 6px;\n}\n.package-editor .second-checknock {\n  display: block;\n  padding: 0;\n}\n:host ::ng-deep .package-editor .e-input-group {\n  min-height: 38px;\n  border: 1px solid #c8c8c8 !important;\n  border-radius: 4px;\n  padding: 5px 12px;\n  box-shadow: none;\n}\n:host ::ng-deep .package-editor .e-input-group.e-multi-line-input {\n  min-height: 90px;\n}\n:host ::ng-deep .package-editor .e-input-group textarea.e-input {\n  min-height: 76px;\n}\n:host ::ng-deep .package-price .e-input-group {\n  border-radius: 0 4px 4px 0;\n}\n:host ::ng-deep .package-editor .e-checkbox-wrapper {\n  display: inline-flex;\n  align-items: center;\n  max-width: 100%;\n}\n:host ::ng-deep .package-editor .e-checkbox-wrapper .e-frame {\n  flex-shrink: 0;\n}\n:host ::ng-deep .package-editor .e-checkbox-wrapper .e-label {\n  margin-left: 8px;\n  font-size: 12px;\n  line-height: 18px;\n  white-space: normal;\n}\n:host ::ng-deep .package-editor .e-checkbox-wrapper .e-frame.e-check {\n  background: #198754;\n  border-color: #198754;\n}\n:host ::ng-deep .package-editor .e-switch-wrapper .e-switch-inner.e-switch-active {\n  background: #198754;\n  border-color: #198754;\n}\n@container (min-width: 700px) {\n  :host .package-editor .row > .col-lg-3,\n  :host .package-editor .row > .collection-field {\n    width: 25%;\n  }\n  :host .package-editor .row > .col-lg-4 {\n    width: 33.3333%;\n  }\n  :host .package-editor .row > .col-lg-6 {\n    width: 50%;\n  }\n  :host .package-editor .row > .col-lg-8 {\n    width: 66.6667%;\n  }\n  :host .package-editor .row > .collection-field {\n    width: 25%;\n  }\n}\n@container (max-width: 699px) {\n  :host .package-editor .row > [class*='col-'] {\n    width: 100%;\n  }\n  .package-editor .innter-tb1-box {\n    padding: 12px;\n  }\n  .package-editor .package-editor-toolbar {\n    align-items: flex-start;\n  }\n}\n\n.package-editor-toolbar .package-save-action {\n  margin-left: auto;\n  width: auto;\n  display: flex;\n  justify-content: flex-end;\n  max-width: 100%;\n}\n\n.package-editor .benefit-move {\n  flex: 0 0 24px;\n  min-width: 24px;\n  padding: 4px;\n  background: transparent;\n  color: #502488;\n  border: 0;\n  box-shadow: none;\n}\n"] }]
    }], null, { eventId: [{
            type: Input
        }], eventType: [{
            type: Input
        }], initialPackageId: [{
            type: Input
        }], initialAdd: [{
            type: Input
        }], eventSelector: [{
            type: Input
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SponsorshipPackagesComponent, { className: "SponsorshipPackagesComponent", filePath: "src/app/shared/sponsorship/sponsorship-packages.component.ts", lineNumber: 43 }); })();
