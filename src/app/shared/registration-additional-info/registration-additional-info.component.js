import { StoreService } from '../../features/store/store.service';
import { AuctionService } from '../../features/auction/auction.service';
import { RaffleService } from '../../features/raffle/raffle.service';
import { Component, DestroyRef, Input, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DatePickerModule, TimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { finalize } from 'rxjs';
import { arrayFromApi } from '../../core/api/api-response';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { EventService } from '../../features/event/event.service';
import { ClassService } from '../../features/class/class.service';
import { confirmAction } from '../ui/confirm-action';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-calendars";
import * as i4 from "@syncfusion/ej2-angular-dropdowns";
import * as i5 from "@syncfusion/ej2-angular-grids";
import * as i6 from "@syncfusion/ej2-angular-inputs";
import * as i7 from "@syncfusion/ej2-angular-popups";
const _c0 = a0 => ({ "aria-label": a0 });
function RegistrationAdditionalInfoComponent_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 6);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" Save this ", ctx_r0.source, " first, then open Edit to add information to collect at checkout. ");
} }
function RegistrationAdditionalInfoComponent_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 6);
    i0.ɵɵtext(1, "Loading data requests\u2026");
    i0.ɵɵelementEnd();
} }
function RegistrationAdditionalInfoComponent_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "p", 15);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 5);
    i0.ɵɵlistener("click", function RegistrationAdditionalInfoComponent_Conditional_8_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.load()); });
    i0.ɵɵtext(3, " Retry ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.loading() || ctx_r0.busy());
} }
function RegistrationAdditionalInfoComponent_ng_template_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const field_r3 = ctx.$implicit;
    i0.ɵɵtextInterpolate(field_r3.required ? "Yes" : "No");
} }
function RegistrationAdditionalInfoComponent_ng_template_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const field_r4 = ctx.$implicit;
    i0.ɵɵtextInterpolate(field_r4.display_order === 2147483647 ? "\u2014" : field_r4.display_order);
} }
function RegistrationAdditionalInfoComponent_ng_template_21_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 16);
    i0.ɵɵlistener("click", function RegistrationAdditionalInfoComponent_ng_template_21_Conditional_0_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r5); const field_r6 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.openEditor(field_r6)); });
    i0.ɵɵelement(1, "i", 17);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 18);
    i0.ɵɵlistener("click", function RegistrationAdditionalInfoComponent_ng_template_21_Conditional_0_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r5); const field_r6 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.deleteField(field_r6)); });
    i0.ɵɵelement(3, "i", 19);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const field_r6 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("disabled", ctx_r0.busy() || ctx_r0.loading());
    i0.ɵɵattribute("aria-label", "Edit " + field_r6.label);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy() || ctx_r0.loading());
    i0.ɵɵattribute("aria-label", "Delete " + field_r6.label);
} }
function RegistrationAdditionalInfoComponent_ng_template_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, RegistrationAdditionalInfoComponent_ng_template_21_Conditional_0_Template, 4, 4);
} if (rf & 2) {
    const field_r6 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵconditional(ctx_r0.canEdit(field_r6) ? 0 : -1);
} }
function RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 22);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.fieldError());
} }
function RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Conditional_18_Case_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 26)(1, "label", 37);
    i0.ɵɵtext(2, "Minimum Length");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-numerictextbox", 38);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 26)(5, "label", 39);
    i0.ɵɵtext(6, "Maximum Length");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(7, "ejs-numerictextbox", 40);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div", 23)(9, "label", 41);
    i0.ɵɵtext(10, "Default Text");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(11, "ejs-textbox", 42);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("min", 0)("decimals", 0);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("min", 1)("decimals", 0);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
} }
function RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Conditional_18_Case_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 43)(1, "label", 44);
    i0.ɵɵtext(2, "Minimum Number");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-numerictextbox", 45);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 43)(5, "label", 46);
    i0.ɵɵtext(6, "Maximum Number");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(7, "ejs-numerictextbox", 47);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div", 43)(9, "label", 48);
    i0.ɵɵtext(10, "Default Number");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(11, "ejs-numerictextbox", 49);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
} }
function RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Conditional_18_Case_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 43)(1, "label", 50);
    i0.ɵɵtext(2, "Minimum Date");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-datepicker", 51);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 43)(5, "label", 52);
    i0.ɵɵtext(6, "Maximum Date");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(7, "ejs-datepicker", 53);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div", 43)(9, "label", 54);
    i0.ɵɵtext(10, "Default Date");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(11, "ejs-datepicker", 55);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
} }
function RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Conditional_18_Case_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 43)(1, "label", 56);
    i0.ɵɵtext(2, "Minimum Time");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-timepicker", 57);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 43)(5, "label", 58);
    i0.ɵɵtext(6, "Maximum Time");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(7, "ejs-timepicker", 59);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div", 43)(9, "label", 60);
    i0.ɵɵtext(10, "Default Time");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(11, "ejs-timepicker", 61);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
} }
function RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Conditional_18_Case_4_For_7_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 65)(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ejs-dropdownlist", 66);
    i0.ɵɵlistener("change", function RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Conditional_18_Case_4_For_7_Template_ejs_dropdownlist_change_3_listener($event) { const $index_r11 = i0.ɵɵrestoreView(_r10).$index; const ctx_r0 = i0.ɵɵnextContext(5); return i0.ɵɵresetView($event.isInteracted && ctx_r0.setOptionPromo($index_r11, $event.value || "")); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 67);
    i0.ɵɵlistener("click", function RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Conditional_18_Case_4_For_7_Template_button_click_4_listener() { const $index_r11 = i0.ɵɵrestoreView(_r10).$index; const ctx_r0 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r0.removeOption($index_r11)); });
    i0.ɵɵelement(5, "i", 19);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const option_r12 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(option_r12.list_item_text);
    i0.ɵɵadvance();
    i0.ɵɵproperty("placeholder", "Promo Code (optional)")("dataSource", ctx_r0.promoCodes())("showClearButton", true)("enabled", !ctx_r0.busy() && !ctx_r0.loadingPromoCodes())("value", option_r12.data_ext || "")("htmlAttributes", i0.ɵɵpureFunction1(9, _c0, "Promo code for " + option_r12.list_item_text));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵattribute("aria-label", "Delete option " + option_r12.list_item_text);
} }
function RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Conditional_18_Case_4_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 23)(1, "label", 62);
    i0.ɵɵtext(2, "Option Text");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-textbox", 63);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(4, "button", 64);
    i0.ɵɵlistener("click", function RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Conditional_18_Case_4_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.addOption()); });
    i0.ɵɵtext(5, " Add Option Value ");
    i0.ɵɵelementEnd()();
    i0.ɵɵrepeaterCreate(6, RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Conditional_18_Case_4_For_7_Template, 6, 11, "div", 65, i0.ɵɵrepeaterTrackByIndex);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("formControl", ctx_r0.optionText);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.options());
} }
function RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Conditional_18_Case_0_Template, 12, 4)(1, RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Conditional_18_Case_1_Template, 12, 0)(2, RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Conditional_18_Case_2_Template, 12, 0)(3, RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Conditional_18_Case_3_Template, 12, 0)(4, RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Conditional_18_Case_4_Template, 8, 2);
} if (rf & 2) {
    let tmp_7_0;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵconditional((tmp_7_0 = ctx_r0.form.controls.type.value) === "Text" ? 0 : tmp_7_0 === "Numeric" ? 1 : tmp_7_0 === "Date" ? 2 : tmp_7_0 === "Time" ? 3 : tmp_7_0 === "List" ? 4 : -1);
} }
function RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 21);
    i0.ɵɵconditionalCreate(1, RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Conditional_1_Template, 2, 1, "p", 22);
    i0.ɵɵelementStart(2, "div", 23)(3, "label", 24);
    i0.ɵɵtext(4, "Field Label");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(5, "ejs-textbox", 25);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 26)(7, "label", 27);
    i0.ɵɵtext(8, "Field Type");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "ejs-dropdownlist", 28);
    i0.ɵɵlistener("change", function RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Template_ejs_dropdownlist_change_9_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView($event.value === "List" && ctx_r0.loadPromoCodes()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "div", 26)(11, "label", 29);
    i0.ɵɵtext(12, "Display Order");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(13, "ejs-numerictextbox", 30);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "div", 31)(15, "label", 32);
    i0.ɵɵtext(16, "Required");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(17, "ejs-switch", 33);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(18, RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Conditional_18_Template, 5, 1);
    i0.ɵɵelementStart(19, "div", 34)(20, "button", 35);
    i0.ɵɵlistener("click", function RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Template_button_click_20_listener() { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.saveField()); });
    i0.ɵɵtext(21, " Save Data Request ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "button", 36);
    i0.ɵɵlistener("click", function RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Template_button_click_22_listener() { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.closeEditor()); });
    i0.ɵɵtext(23, " Cancel ");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("formGroup", ctx_r0.form);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.fieldError() ? 1 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("enabled", !ctx_r0.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("fields", ctx_r0.typeFields)("dataSource", ctx_r0.source === "class" ? ctx_r0.classFieldTypes : ctx_r0.fieldTypes)("enabled", !ctx_r0.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("decimals", 0)("min", ctx_r0.minimumOrder)("max", ctx_r0.fields().length + (ctx_r0.isEditing ? 0 : 1))("enabled", !ctx_r0.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.source === "class" ? 18 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
} }
function RegistrationAdditionalInfoComponent_Conditional_23_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 20);
    i0.ɵɵlistener("close", function RegistrationAdditionalInfoComponent_Conditional_23_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.closeEditor()); });
    i0.ɵɵtemplate(1, RegistrationAdditionalInfoComponent_Conditional_23_ng_template_1_Template, 24, 14, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("visible", true)("isModal", true)("showCloseIcon", !ctx_r0.busy())("closeOnEscape", !ctx_r0.busy())("header", ctx_r0.isEditing ? "Edit Data Request" : "Add Request");
} }
export class RegistrationAdditionalInfoComponent {
    source = 'event';
    moduleId = '';
    enabled = false;
    heading = 'Attendee Information Request';
    raffle = inject(RaffleService);
    auction = inject(AuctionService);
    store = inject(StoreService);
    events = inject(EventService);
    classes = inject(ClassService);
    sessions = inject(AuthSessionService);
    destroyRef = inject(DestroyRef);
    fb = inject(FormBuilder);
    loadedContext = '';
    requestVersion = 0;
    editingField = null;
    fields = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "fields" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    editorOpen = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editorOpen" }] : /* istanbul ignore next */ []));
    fieldError = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "fieldError" }] : /* istanbul ignore next */ []));
    options = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "options" }] : /* istanbul ignore next */ []));
    promoCodes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "promoCodes" }] : /* istanbul ignore next */ []));
    loadingPromoCodes = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loadingPromoCodes" }] : /* istanbul ignore next */ []));
    optionText = this.fb.nonNullable.control('');
    pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
    sortSettings = {
        columns: [{ field: 'display_order', direction: 'Ascending' }],
    };
    typeFields = { text: 'name', value: 'type' };
    fieldTypes = [
        { type: 'Text', name: 'Text' },
        { type: 'Date', name: 'Date' },
        { type: 'Phone', name: 'Phone' },
        { type: 'Boolean', name: 'Yes/No' },
        { type: 'Email', name: 'Email' },
        { type: 'Numeric', name: 'Number' },
        { type: 'Time', name: 'Time' },
    ];
    classFieldTypes = [...this.fieldTypes, { type: 'List', name: 'Options' }];
    form = this.fb.nonNullable.group({
        label: ['', [Validators.required, Validators.pattern(/\S/)]],
        type: ['Text', Validators.required],
        required: [false],
        display_order: [1, [Validators.required, Validators.min(1)]],
        min_len: [null],
        max_len: [null],
        default_text: [''],
        min_number: [null],
        max_number: [null],
        default_number: [null],
        min_date: [null],
        max_date: [null],
        default_date: [null],
        min_timeofday: [null],
        max_timeofday: [null],
        default_timeofday: [null],
    });
    get organizationId() {
        return organizationIdFor(this.sessions.session()) || '';
    }
    get service() {
        if (this.source === 'raffle')
            return this.raffle;
        if (this.source === 'auction')
            return this.auction;
        if (this.source === 'store')
            return this.store;
        return this.source === 'class' ? this.classes : this.events;
    }
    get isEditing() {
        return this.editingField !== null;
    }
    get minimumOrder() {
        return this.fields().filter((field) => !this.canEdit(field)).length + 1;
    }
    ngOnChanges() {
        const context = `${this.source}:${this.organizationId}:${this.moduleId}`;
        if (context !== this.loadedContext) {
            this.requestVersion++;
            this.fields.set([]);
            this.error.set('');
            this.editorOpen.set(false);
            this.loadedContext = '';
        }
        if (this.enabled && this.moduleId && this.organizationId && context !== this.loadedContext) {
            this.load();
        }
    }
    load() {
        if (!this.moduleId || !this.organizationId)
            return;
        const version = ++this.requestVersion;
        this.loading.set(true);
        this.error.set('');
        this.service
            .getRegistrationFields(this.organizationId, this.moduleId)
            .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => {
            if (version === this.requestVersion)
                this.loading.set(false);
        }))
            .subscribe({
            next: (response) => {
                if (version !== this.requestVersion)
                    return;
                this.fields.set([...arrayFromApi(response, 'datafields', 'fields')]);
                this.loadedContext = `${this.source}:${this.organizationId}:${this.moduleId}`;
            },
            error: () => {
                if (version === this.requestVersion)
                    this.error.set('Unable to load data requests. Please retry.');
            },
        });
    }
    canEdit(field) {
        return !field.private_id?.trim() && (!field.privacy_state || field.privacy_state === 'public');
    }
    openEditor(field) {
        if (this.busy() || this.loading() || !this.moduleId || (field && !this.canEdit(field)))
            return;
        this.editingField = field ? structuredClone(field) : null;
        this.fieldError.set('');
        this.options.set(structuredClone(field?.list_items ?? []));
        this.optionText.reset();
        this.form.reset({
            label: field?.label ?? '',
            type: field?.type ?? 'Text',
            required: field?.required ?? false,
            display_order: field && field.display_order !== 2147483647
                ? field.display_order
                : this.fields().length + (field ? 0 : 1),
            min_len: this.number(field?.['min_len']),
            max_len: this.number(field?.['max_len']),
            default_text: String(field?.['default_text'] ?? '').trim(),
            min_number: this.number(field?.['min_number']),
            max_number: this.number(field?.['max_number']),
            default_number: this.number(field?.['default_number']),
            min_date: this.date(field?.['min_date']),
            max_date: this.date(field?.['max_date']),
            default_date: this.date(field?.['default_date']),
            min_timeofday: this.date(field?.['min_timeofday']),
            max_timeofday: this.date(field?.['max_timeofday']),
            default_timeofday: this.date(field?.['default_timeofday']),
        });
        this.editorOpen.set(true);
        if (field?.type === 'List')
            this.loadPromoCodes();
    }
    closeEditor() {
        if (!this.busy())
            this.editorOpen.set(false);
    }
    addOption() {
        const text = this.optionText.value.trim();
        if (!text ||
            this.options().some((option) => option.list_item_text.toLowerCase() === text.toLowerCase())) {
            this.fieldError.set('Enter a unique, non-empty option.');
            return;
        }
        this.options.update((options) => [...options, { list_item_text: text }]);
        this.optionText.reset();
        this.fieldError.set('');
    }
    removeOption(index) {
        this.options.update((options) => options.filter((_, i) => i !== index));
    }
    setOptionPromo(index, value) {
        this.options.update((options) => options.map((option, i) => i === index
            ? {
                ...option,
                data_ext: value.trim(),
                data_ext_type: value.trim() ? 'promocode' : '',
            }
            : option));
    }
    loadPromoCodes() {
        if (this.source !== 'class' || !this.moduleId || this.loadingPromoCodes())
            return;
        this.loadingPromoCodes.set(true);
        this.classes
            .getOrganizationPromoCodes(this.organizationId)
            .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.loadingPromoCodes.set(false)))
            .subscribe({
            next: (response) => {
                const codes = arrayFromApi(response, 'promocodes', 'promo_codes');
                this.promoCodes.set(codes
                    .filter((code) => code.category?.toLowerCase() === 'class' &&
                    code.category_items?.some((item) => item.category_id === this.moduleId))
                    .map((code) => code.code));
            },
            error: () => this.fieldError.set('Unable to load class promo codes. Existing option selections are preserved.'),
        });
    }
    saveField() {
        if (this.busy() || !this.moduleId || !this.organizationId)
            return;
        this.form.markAllAsTouched();
        if (this.form.invalid) {
            this.fieldError.set('Complete the field label, type, and display order.');
            return;
        }
        const value = this.form.getRawValue();
        if (!Number.isInteger(value.display_order) ||
            value.display_order < this.minimumOrder ||
            value.display_order > this.fields().length + (this.isEditing ? 0 : 1)) {
            this.fieldError.set('Display order must be a whole number within the available fields.');
            return;
        }
        const field = {
            ...this.editingField,
            datafield_id: this.editingField?.datafield_id ?? '',
            label: value.label.trim(),
            type: value.type,
            required: value.required,
            display_order: value.display_order,
            source: this.source,
            source_id: this.moduleId,
        };
        if (this.source === 'class') {
            const ranges = {
                Text: ['min_len', 'max_len', 'default_text'],
                Numeric: ['min_number', 'max_number', 'default_number'],
                Date: ['min_date', 'max_date', 'default_date'],
                Time: ['min_timeofday', 'max_timeofday', 'default_timeofday'],
            };
            const range = ranges[value.type];
            if (range) {
                const values = value;
                const [minKey, maxKey, defaultKey] = range;
                const minimum = values[minKey];
                const maximum = values[maxKey];
                const fallback = values[defaultKey];
                const comparableDefault = value.type === 'Text' ? String(fallback).length : fallback;
                if ((minimum !== null && maximum !== null && minimum > maximum) ||
                    (fallback !== null &&
                        fallback !== '' &&
                        comparableDefault !== null &&
                        ((minimum !== null && comparableDefault < minimum) ||
                            (maximum !== null && comparableDefault > maximum)))) {
                    this.fieldError.set('Minimum must not exceed maximum, and the default must be within that range.');
                    return;
                }
                if (value.type === 'Text' &&
                    ((minimum !== null && Number(minimum) < 0) || (maximum !== null && Number(maximum) < 1))) {
                    this.fieldError.set('Text lengths must be non-negative, with a maximum of at least one.');
                    return;
                }
                for (const key of range)
                    field[key] = values[key];
            }
            if (value.type === 'List') {
                if (!this.options().length) {
                    this.fieldError.set('Add at least one option.');
                    return;
                }
                field.list_items = this.options();
            }
        }
        const request = this.isEditing
            ? this.service.updateRegistrationFields(this.organizationId, this.moduleId, {
                source_id: this.moduleId,
                datafields: this.reorderedFields(field),
            })
            : this.service.saveRegistrationField(this.organizationId, this.moduleId, {
                source_id: this.moduleId,
                source: this.source,
                datafield: field,
            });
        this.busy.set(true);
        this.fieldError.set('');
        request
            .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.busy.set(false)))
            .subscribe({
            next: () => {
                this.editorOpen.set(false);
                this.load();
            },
            error: () => this.fieldError.set('Unable to save this data request. Your changes are still here; please retry.'),
        });
    }
    reorderedFields(field) {
        const previousOrder = this.editingField?.display_order ?? field.display_order;
        const changes = [field];
        for (const sibling of this.fields()) {
            if (sibling.datafield_id === field.datafield_id || !this.canEdit(sibling))
                continue;
            let order = sibling.display_order;
            if (previousOrder < field.display_order &&
                order > previousOrder &&
                order <= field.display_order)
                order--;
            if (previousOrder > field.display_order &&
                order >= field.display_order &&
                order < previousOrder)
                order++;
            if (order !== sibling.display_order)
                changes.push({ ...sibling, display_order: order });
        }
        return changes;
    }
    async deleteField(field) {
        if (this.busy() || !this.canEdit(field) || !field.datafield_id)
            return;
        if (!(await confirmAction(`Delete the data request “${field.label}”?`)))
            return;
        this.busy.set(true);
        this.service
            .deleteRegistrationField(this.organizationId, this.moduleId, field.datafield_id)
            .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.busy.set(false)))
            .subscribe({
            next: () => this.load(),
            error: () => this.error.set('Unable to delete this data request. Please retry.'),
        });
    }
    number(value) {
        return typeof value === 'number' ? value : null;
    }
    date(value) {
        if (!value)
            return null;
        const date = new Date(String(value));
        return Number.isNaN(date.getTime()) ? null : date;
    }
    static ɵfac = function RegistrationAdditionalInfoComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || RegistrationAdditionalInfoComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: RegistrationAdditionalInfoComponent, selectors: [["app-registration-additional-info"]], inputs: { source: "source", moduleId: "moduleId", enabled: "enabled", heading: "heading" }, features: [i0.ɵɵProvidersFeature([PageService, SortService]), i0.ɵɵNgOnChangesFeature], decls: 24, vars: 13, consts: [["template", ""], ["content", ""], [1, "platform-panel", "p-3", "mt-4"], [1, "d-flex", "justify-content-between", "align-items-center", "flex-wrap", "gap-3", "mb-3"], [1, "platform-section-title", "mb-0"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", 3, "click", "disabled"], ["role", "status"], [1, "table-responsive"], ["width", "100%", 1, "table", "table-striped", "table-bordered", 3, "dataSource", "allowPaging", "allowSorting", "allowSelection", "pageSettings", "sortSettings"], ["field", "label", "headerText", "Field Label", "width", "200", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "type", "headerText", "Field Type", "width", "140", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "required", "headerText", "Required", "width", "110", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "display_order", "headerText", "Display Order", "width", "145", "textAlign", "Right", "headerTextAlign", "Right"], ["headerText", "Action", "width", "130", "textAlign", "Center"], ["width", "640px", 3, "visible", "isModal", "showCloseIcon", "closeOnEscape", "header"], ["role", "alert", 1, "e-error"], ["ejs-button", "", "type", "button", "title", "Edit Data Request", 1, "btn", "btn-apply", "editbtn", "btn-trash-action", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "title", "Delete Data Request", 1, "btn", "btn-apply", "deleteBtnList", "btn-trash-action", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], ["width", "640px", 3, "close", "visible", "isModal", "showCloseIcon", "closeOnEscape", "header"], [1, "row", "g-3", 3, "formGroup"], ["role", "alert", 1, "e-error", "col-12"], [1, "col-12"], ["for", "data-request-label", 1, "form-lable-update"], ["id", "data-request-label", "formControlName", "label", 3, "enabled"], [1, "col-md-6"], ["for", "data-request-type", 1, "form-lable-update"], ["id", "data-request-type", "formControlName", "type", 3, "change", "fields", "dataSource", "enabled"], ["for", "data-request-order", 1, "form-lable-update"], ["id", "data-request-order", "formControlName", "display_order", "format", "n0", 3, "decimals", "min", "max", "enabled"], [1, "col-12", "d-flex", "align-items-center", "gap-3"], ["for", "data-request-required", 1, "form-lable-update", "mb-0"], ["id", "data-request-required", "formControlName", "required", 3, "disabled"], [1, "col-12", "d-flex", "justify-content-end", "flex-wrap", "gap-2", "mt-4"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", 3, "click", "disabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", 3, "click", "disabled"], ["for", "data-min-length"], ["id", "data-min-length", "formControlName", "min_len", "format", "n0", 3, "min", "decimals"], ["for", "data-max-length"], ["id", "data-max-length", "formControlName", "max_len", "format", "n0", 3, "min", "decimals"], ["for", "data-default-text"], ["id", "data-default-text", "formControlName", "default_text"], [1, "col-md-4"], ["for", "data-min-number"], ["id", "data-min-number", "formControlName", "min_number"], ["for", "data-max-number"], ["id", "data-max-number", "formControlName", "max_number"], ["for", "data-default-number"], ["id", "data-default-number", "formControlName", "default_number"], ["for", "data-min-date"], ["id", "data-min-date", "formControlName", "min_date", "format", "MM/dd/yyyy"], ["for", "data-max-date"], ["id", "data-max-date", "formControlName", "max_date", "format", "MM/dd/yyyy"], ["for", "data-default-date"], ["id", "data-default-date", "formControlName", "default_date", "format", "MM/dd/yyyy"], ["for", "data-min-time"], ["id", "data-min-time", "formControlName", "min_timeofday"], ["for", "data-max-time"], ["id", "data-max-time", "formControlName", "max_timeofday"], ["for", "data-default-time"], ["id", "data-default-time", "formControlName", "default_timeofday"], ["for", "data-option-text"], ["id", "data-option-text", 3, "formControl"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "mt-2", 3, "click", "disabled"], [1, "col-12", "d-flex", "align-items-center", "flex-wrap", "gap-2"], [3, "change", "placeholder", "dataSource", "showClearButton", "enabled", "value", "htmlAttributes"], ["ejs-button", "", "type", "button", 1, "btn", "deleteBtnList", "btn-trash-action", 3, "click", "disabled"]], template: function RegistrationAdditionalInfoComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 2)(1, "div", 3)(2, "h2", 4);
            i0.ɵɵtext(3);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "button", 5);
            i0.ɵɵlistener("click", function RegistrationAdditionalInfoComponent_Template_button_click_4_listener() { return ctx.openEditor(); });
            i0.ɵɵtext(5, " Add Request ");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(6, RegistrationAdditionalInfoComponent_Conditional_6_Template, 2, 1, "p", 6);
            i0.ɵɵconditionalCreate(7, RegistrationAdditionalInfoComponent_Conditional_7_Template, 2, 0, "p", 6);
            i0.ɵɵconditionalCreate(8, RegistrationAdditionalInfoComponent_Conditional_8_Template, 4, 2);
            i0.ɵɵelementStart(9, "div", 7)(10, "ejs-grid", 8)(11, "e-columns");
            i0.ɵɵelement(12, "e-column", 9)(13, "e-column", 10);
            i0.ɵɵelementStart(14, "e-column", 11);
            i0.ɵɵtemplate(15, RegistrationAdditionalInfoComponent_ng_template_15_Template, 1, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "e-column", 12);
            i0.ɵɵtemplate(18, RegistrationAdditionalInfoComponent_ng_template_18_Template, 1, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(20, "e-column", 13);
            i0.ɵɵtemplate(21, RegistrationAdditionalInfoComponent_ng_template_21_Template, 1, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵconditionalCreate(23, RegistrationAdditionalInfoComponent_Conditional_23_Template, 3, 5, "ejs-dialog", 14);
        } if (rf & 2) {
            i0.ɵɵattribute("aria-label", ctx.heading);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.heading);
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", !ctx.moduleId || ctx.loading() || ctx.busy() || !!ctx.error());
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(!ctx.moduleId ? 6 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.loading() ? 7 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.error() ? 8 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("dataSource", ctx.fields())("allowPaging", true)("allowSorting", true)("allowSelection", false)("pageSettings", ctx.pageSettings)("sortSettings", ctx.sortSettings);
            i0.ɵɵadvance(13);
            i0.ɵɵconditional(ctx.editorOpen() ? 23 : -1);
        } }, dependencies: [ReactiveFormsModule, i1.NgControlStatus, i1.NgControlStatusGroup, i1.FormControlDirective, i1.FormGroupDirective, i1.FormControlName, ButtonModule, i2.ButtonComponent, SwitchModule, i2.SwitchComponent, DatePickerModule, i3.DatePickerComponent, TimePickerModule, i3.TimePickerComponent, DropDownListModule, i4.DropDownListComponent, GridModule, i5.GridComponent, i5.ColumnDirective, i5.ColumnsDirective, i5.AggregateColumnDirective, i5.AggregateColumnsDirective, NumericTextBoxModule, i6.NumericTextBoxComponent, TextBoxModule, i6.TextBoxComponent, DialogModule, i7.DialogComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(RegistrationAdditionalInfoComponent, [{
        type: Component,
        args: [{ selector: 'app-registration-additional-info', imports: [
                    ReactiveFormsModule,
                    ButtonModule,
                    SwitchModule,
                    DatePickerModule,
                    TimePickerModule,
                    DropDownListModule,
                    GridModule,
                    NumericTextBoxModule,
                    TextBoxModule,
                    DialogModule,
                ], providers: [PageService, SortService], template: "<section class=\"platform-panel p-3 mt-4\" [attr.aria-label]=\"heading\">\n  <div class=\"d-flex justify-content-between align-items-center flex-wrap gap-3 mb-3\">\n    <h2 class=\"platform-section-title mb-0\">{{ heading }}</h2>\n    <button\n      ejs-button\n      type=\"button\"\n      class=\"btn custom-btn\"\n      (click)=\"openEditor()\"\n      [disabled]=\"!moduleId || loading() || busy() || !!error()\"\n    >\n      Add Request\n    </button>\n  </div>\n  @if (!moduleId) {\n    <p role=\"status\">\n      Save this {{ source }} first, then open Edit to add information to collect at checkout.\n    </p>\n  }\n  @if (loading()) {\n    <p role=\"status\">Loading data requests\u2026</p>\n  }\n  @if (error()) {\n    <p role=\"alert\" class=\"e-error\">{{ error() }}</p>\n    <button\n      ejs-button\n      type=\"button\"\n      class=\"btn custom-btn\"\n      (click)=\"load()\"\n      [disabled]=\"loading() || busy()\"\n    >\n      Retry\n    </button>\n  }\n  <div class=\"table-responsive\">\n    <ejs-grid\n      [dataSource]=\"fields()\"\n      [allowPaging]=\"true\"\n      [allowSorting]=\"true\"\n      [allowSelection]=\"false\"\n      [pageSettings]=\"pageSettings\"\n      [sortSettings]=\"sortSettings\"\n      class=\"table table-striped table-bordered\"\n      width=\"100%\"\n    >\n      <e-columns>\n        <e-column\n          field=\"label\"\n          headerText=\"Field Label\"\n          width=\"200\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          field=\"type\"\n          headerText=\"Field Type\"\n          width=\"140\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          field=\"required\"\n          headerText=\"Required\"\n          width=\"110\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        >\n          <ng-template #template let-field>{{ field.required ? 'Yes' : 'No' }}</ng-template>\n        </e-column>\n        <e-column\n          field=\"display_order\"\n          headerText=\"Display Order\"\n          width=\"145\"\n          textAlign=\"Right\"\n          headerTextAlign=\"Right\"\n        >\n          <ng-template #template let-field>{{\n            field.display_order === 2147483647 ? '\u2014' : field.display_order\n          }}</ng-template>\n        </e-column>\n        <e-column headerText=\"Action\" width=\"130\" textAlign=\"Center\">\n          <ng-template #template let-field>\n            @if (canEdit(field)) {\n              <button\n                ejs-button\n                type=\"button\"\n                class=\"btn btn-apply editbtn btn-trash-action\"\n                [attr.aria-label]=\"'Edit ' + field.label\"\n                title=\"Edit Data Request\"\n                [disabled]=\"busy() || loading()\"\n                (click)=\"openEditor(field)\"\n              >\n                <i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i>\n              </button>\n              <button\n                ejs-button\n                type=\"button\"\n                class=\"btn btn-apply deleteBtnList btn-trash-action\"\n                [attr.aria-label]=\"'Delete ' + field.label\"\n                title=\"Delete Data Request\"\n                [disabled]=\"busy() || loading()\"\n                (click)=\"deleteField(field)\"\n              >\n                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n              </button>\n            }\n          </ng-template>\n        </e-column>\n      </e-columns>\n    </ejs-grid>\n  </div>\n</section>\n\n@if (editorOpen()) {\n  <ejs-dialog\n    [visible]=\"true\"\n    [isModal]=\"true\"\n    width=\"640px\"\n    [showCloseIcon]=\"!busy()\"\n    [closeOnEscape]=\"!busy()\"\n    [header]=\"isEditing ? 'Edit Data Request' : 'Add Request'\"\n    (close)=\"closeEditor()\"\n  >\n    <ng-template #content>\n      <div [formGroup]=\"form\" class=\"row g-3\">\n        @if (fieldError()) {\n          <p class=\"e-error col-12\" role=\"alert\">{{ fieldError() }}</p>\n        }\n        <div class=\"col-12\">\n          <label for=\"data-request-label\" class=\"form-lable-update\">Field Label</label>\n          <ejs-textbox id=\"data-request-label\" formControlName=\"label\" [enabled]=\"!busy()\" />\n        </div>\n        <div class=\"col-md-6\">\n          <label for=\"data-request-type\" class=\"form-lable-update\">Field Type</label>\n          <ejs-dropdownlist\n            id=\"data-request-type\"\n            formControlName=\"type\"\n            [fields]=\"typeFields\"\n            [dataSource]=\"source === 'class' ? classFieldTypes : fieldTypes\"\n            [enabled]=\"!busy()\"\n            (change)=\"$event.value === 'List' && loadPromoCodes()\"\n          />\n        </div>\n        <div class=\"col-md-6\">\n          <label for=\"data-request-order\" class=\"form-lable-update\">Display Order</label>\n          <ejs-numerictextbox\n            id=\"data-request-order\"\n            formControlName=\"display_order\"\n            format=\"n0\"\n            [decimals]=\"0\"\n            [min]=\"minimumOrder\"\n            [max]=\"fields().length + (isEditing ? 0 : 1)\"\n            [enabled]=\"!busy()\"\n          />\n        </div>\n        <div class=\"col-12 d-flex align-items-center gap-3\">\n          <label for=\"data-request-required\" class=\"form-lable-update mb-0\">Required</label>\n          <ejs-switch id=\"data-request-required\" formControlName=\"required\" [disabled]=\"busy()\" />\n        </div>\n        @if (source === 'class') {\n          @switch (form.controls.type.value) {\n            @case ('Text') {\n              <div class=\"col-md-6\">\n                <label for=\"data-min-length\">Minimum Length</label>\n                <ejs-numerictextbox\n                  id=\"data-min-length\"\n                  formControlName=\"min_len\"\n                  [min]=\"0\"\n                  [decimals]=\"0\"\n                  format=\"n0\"\n                />\n              </div>\n              <div class=\"col-md-6\">\n                <label for=\"data-max-length\">Maximum Length</label>\n                <ejs-numerictextbox\n                  id=\"data-max-length\"\n                  formControlName=\"max_len\"\n                  [min]=\"1\"\n                  [decimals]=\"0\"\n                  format=\"n0\"\n                />\n              </div>\n              <div class=\"col-12\">\n                <label for=\"data-default-text\">Default Text</label>\n                <ejs-textbox id=\"data-default-text\" formControlName=\"default_text\" />\n              </div>\n            }\n            @case ('Numeric') {\n              <div class=\"col-md-4\">\n                <label for=\"data-min-number\">Minimum Number</label>\n                <ejs-numerictextbox id=\"data-min-number\" formControlName=\"min_number\" />\n              </div>\n              <div class=\"col-md-4\">\n                <label for=\"data-max-number\">Maximum Number</label>\n                <ejs-numerictextbox id=\"data-max-number\" formControlName=\"max_number\" />\n              </div>\n              <div class=\"col-md-4\">\n                <label for=\"data-default-number\">Default Number</label>\n                <ejs-numerictextbox id=\"data-default-number\" formControlName=\"default_number\" />\n              </div>\n            }\n            @case ('Date') {\n              <div class=\"col-md-4\">\n                <label for=\"data-min-date\">Minimum Date</label>\n                <ejs-datepicker id=\"data-min-date\" formControlName=\"min_date\" format=\"MM/dd/yyyy\" />\n              </div>\n              <div class=\"col-md-4\">\n                <label for=\"data-max-date\">Maximum Date</label>\n                <ejs-datepicker id=\"data-max-date\" formControlName=\"max_date\" format=\"MM/dd/yyyy\" />\n              </div>\n              <div class=\"col-md-4\">\n                <label for=\"data-default-date\">Default Date</label>\n                <ejs-datepicker\n                  id=\"data-default-date\"\n                  formControlName=\"default_date\"\n                  format=\"MM/dd/yyyy\"\n                />\n              </div>\n            }\n            @case ('Time') {\n              <div class=\"col-md-4\">\n                <label for=\"data-min-time\">Minimum Time</label>\n                <ejs-timepicker id=\"data-min-time\" formControlName=\"min_timeofday\" />\n              </div>\n              <div class=\"col-md-4\">\n                <label for=\"data-max-time\">Maximum Time</label>\n                <ejs-timepicker id=\"data-max-time\" formControlName=\"max_timeofday\" />\n              </div>\n              <div class=\"col-md-4\">\n                <label for=\"data-default-time\">Default Time</label>\n                <ejs-timepicker id=\"data-default-time\" formControlName=\"default_timeofday\" />\n              </div>\n            }\n            @case ('List') {\n              <div class=\"col-12\">\n                <label for=\"data-option-text\">Option Text</label>\n                <ejs-textbox id=\"data-option-text\" [formControl]=\"optionText\" />\n                <button\n                  ejs-button\n                  type=\"button\"\n                  class=\"btn custom-btn mt-2\"\n                  (click)=\"addOption()\"\n                  [disabled]=\"busy()\"\n                >\n                  Add Option Value\n                </button>\n              </div>\n              @for (option of options(); track $index) {\n                <div class=\"col-12 d-flex align-items-center flex-wrap gap-2\">\n                  <span>{{ option.list_item_text }}</span>\n                  <ejs-dropdownlist\n                    [placeholder]=\"'Promo Code (optional)'\"\n                    [dataSource]=\"promoCodes()\"\n                    [showClearButton]=\"true\"\n                    [enabled]=\"!busy() && !loadingPromoCodes()\"\n                    [value]=\"option.data_ext || ''\"\n                    [htmlAttributes]=\"{\n                      'aria-label': 'Promo code for ' + option.list_item_text,\n                    }\"\n                    (change)=\"$event.isInteracted && setOptionPromo($index, $event.value || '')\"\n                  />\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"btn deleteBtnList btn-trash-action\"\n                    [attr.aria-label]=\"'Delete option ' + option.list_item_text\"\n                    (click)=\"removeOption($index)\"\n                    [disabled]=\"busy()\"\n                  >\n                    <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                  </button>\n                </div>\n              }\n            }\n          }\n        }\n        <div class=\"col-12 d-flex justify-content-end flex-wrap gap-2 mt-4\">\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"btn custom-btn greenBtn\"\n            [disabled]=\"busy()\"\n            (click)=\"saveField()\"\n          >\n            Save Data Request\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"btn custom-btn lightBtn\"\n            [disabled]=\"busy()\"\n            (click)=\"closeEditor()\"\n          >\n            Cancel\n          </button>\n        </div>\n      </div>\n    </ng-template>\n  </ejs-dialog>\n}\n", styles: ["/* Shared presentation is provided by platform-ui.css. */\n"] }]
    }], null, { source: [{
            type: Input
        }], moduleId: [{
            type: Input
        }], enabled: [{
            type: Input
        }], heading: [{
            type: Input
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(RegistrationAdditionalInfoComponent, { className: "RegistrationAdditionalInfoComponent", filePath: "src/app/shared/registration-additional-info/registration-additional-info.component.ts", lineNumber: 56 }); })();
