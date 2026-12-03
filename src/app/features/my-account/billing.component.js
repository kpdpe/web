import { CurrencyPipe } from '@angular/common';
import { Component, DestroyRef, computed, effect, inject, signal, untracked } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { Subject, finalize, takeUntil } from 'rxjs';
import { AuthSessionService, organizationIdFor, } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { MyAccountService } from './my-account.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-inputs";
import * as i4 from "@syncfusion/ej2-angular-popups";
const _c0 = () => ({ maxlength: "24" });
const _forTrack0 = ($index, $item) => $item.id;
const _forTrack1 = ($index, $item) => $item.label;
function BillingComponent_Conditional_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 8);
    i0.ɵɵtext(1, " Current plan: ");
    i0.ɵɵelementStart(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const currentInfo_r1 = ctx;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(currentInfo_r1["subscription"]);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" \u00B7 ", currentInfo_r1["billing_cycle"], " ");
} }
function BillingComponent_Conditional_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 15);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("error", ctx_r1.error());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.message());
} }
function BillingComponent_For_27_Conditional_4_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "currency");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const basePrice_r4 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind2(2, 1, basePrice_r4 / 12, "USD"), "/month \u00B7 billed annually");
} }
function BillingComponent_For_27_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 18);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "currency");
    i0.ɵɵelementStart(3, "small");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(5, BillingComponent_For_27_Conditional_4_Conditional_5_Template, 3, 4, "p");
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind2(2, 3, ctx, "USD"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("/", ctx_r1.cycle() === "monthly" ? "Month" : "Year");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.cycle() === "annually" ? 5 : -1);
} }
function BillingComponent_For_27_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 18);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "currency");
    i0.ɵɵelementStart(3, "small");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind2(2, 2, 0, "USD"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("/", ctx_r1.cycle() === "monthly" ? "Month" : "Year");
} }
function BillingComponent_For_27_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 19);
    i0.ɵɵtext(1, "Price unavailable");
    i0.ɵɵelementEnd();
} }
function BillingComponent_For_27_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 27);
    i0.ɵɵlistener("click", function BillingComponent_For_27_Conditional_13_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r6); const plan_r5 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openPromo(plan_r5.id)); });
    i0.ɵɵtext(1, " Use Promo Code ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r1.saving() || !!ctx_r1.confirmation());
} }
function BillingComponent_For_27_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 24)(1, "p");
    i0.ɵɵtext(2, " Promo Code: ");
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 4);
    i0.ɵɵlistener("click", function BillingComponent_For_27_Conditional_14_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r7); const plan_r5 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.removePromo(plan_r5.id)); });
    i0.ɵɵtext(6, " Remove ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "p", 28);
    i0.ɵɵtext(8);
    i0.ɵɵpipe(9, "currency");
    i0.ɵɵelement(10, "br");
    i0.ɵɵtext(11);
    i0.ɵɵpipe(12, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "p");
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "small");
    i0.ɵɵtext(16, "Quote only. This discount may not be applied by billing.");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const quote_r8 = ctx;
    const plan_r5 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(quote_r8.code);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.saving() || !!ctx_r1.confirmation());
    i0.ɵɵattribute("aria-label", "Remove promo code for " + plan_r5.name);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" Quoted discount: ", i0.ɵɵpipeBind2(9, 6, quote_r8.discount, "USD"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("Estimated plan price: ", i0.ɵɵpipeBind2(12, 9, quote_r8.price - quote_r8.discount, "USD"), " ");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(quote_r8.description);
} }
function BillingComponent_For_27_For_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div")(1, "dt");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "dd");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const feature_r9 = ctx.$implicit;
    const ɵ$index_53_r10 = i0.ɵɵnextContext().$index;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(feature_r9.label);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(feature_r9.values[ɵ$index_53_r10]);
} }
function BillingComponent_For_27_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 16)(1, "div", 17)(2, "h2");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(4, BillingComponent_For_27_Conditional_4_Template, 6, 6)(5, BillingComponent_For_27_Conditional_5_Template, 5, 5, "p", 18)(6, BillingComponent_For_27_Conditional_6_Template, 2, 0, "p", 19);
    i0.ɵɵelementStart(7, "strong", 20);
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "p", 21);
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "button", 22);
    i0.ɵɵlistener("click", function BillingComponent_For_27_Template_button_click_11_listener() { const plan_r5 = i0.ɵɵrestoreView(_r3).$implicit; const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.requestPlanChange(plan_r5.id)); });
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(13, BillingComponent_For_27_Conditional_13_Template, 2, 1, "button", 23);
    i0.ɵɵconditionalCreate(14, BillingComponent_For_27_Conditional_14_Template, 17, 12, "div", 24);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "div", 25)(16, "dl")(17, "div")(18, "dt");
    i0.ɵɵtext(19, "CRM Contacts");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "dd");
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(22, "div")(23, "dt");
    i0.ɵɵtext(24, "Emails / Month");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "dd");
    i0.ɵɵtext(26);
    i0.ɵɵelementEnd()();
    i0.ɵɵrepeaterCreate(27, BillingComponent_For_27_For_28_Template, 5, 2, "div", null, _forTrack1);
    i0.ɵɵelementStart(29, "div")(30, "dt");
    i0.ɵɵtext(31, "SMS/Text Messages/Month");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "dd");
    i0.ɵɵtext(33);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(34, "div")(35, "dt");
    i0.ɵɵtext(36, "Platform & Processing Fees");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(37, "dd")(38, "a", 26);
    i0.ɵɵtext(39, "See fees by channel and payment method");
    i0.ɵɵelementEnd()()()()()();
} if (rf & 2) {
    let tmp_15_0;
    let tmp_21_0;
    const plan_r5 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("most-popular", plan_r5.id === "grow")("start-plan", plan_r5.id === "start")("impact-plan", plan_r5.id === "impact");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(plan_r5.name);
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_15_0 = ctx_r1.price(plan_r5.id)) ? 4 : ctx_r1.price(plan_r5.id) === 0 ? 5 : 6, tmp_15_0);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(plan_r5.tagline);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(plan_r5.description);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", !!ctx_r1.unavailableReason(plan_r5.id) || ctx_r1.saving() || !!ctx_r1.confirmation());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.unavailableReason(plan_r5.id) || "Upgrade Now", " ");
    i0.ɵɵadvance();
    i0.ɵɵconditional(!ctx_r1.unavailableReason(plan_r5.id) ? 13 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_21_0 = ctx_r1.quotes()[plan_r5.id]) ? 14 : -1, tmp_21_0);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(ctx_r1.allowance(plan_r5.id, "contact_allowance"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.allowance(plan_r5.id, "monthly_email_allowance"));
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.features);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate1("", ctx_r1.allowance(plan_r5.id, "monthly_sms_credits_allowance"), " included credits");
} }
function BillingComponent_Conditional_30_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 33);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.message());
} }
function BillingComponent_Conditional_30_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 29);
    i0.ɵɵlistener("close", function BillingComponent_Conditional_30_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.closePromo()); });
    i0.ɵɵelementStart(1, "form", 30);
    i0.ɵɵlistener("submit", function BillingComponent_Conditional_30_Template_form_submit_1_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(); $event.preventDefault(); return i0.ɵɵresetView(ctx_r1.applyPromo()); });
    i0.ɵɵelementStart(2, "label", 31);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "ejs-textbox", 32);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "p");
    i0.ɵɵtext(9, "A valid response provides a discount quote, not a guaranteed charge amount.");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(10, BillingComponent_Conditional_30_Conditional_10_Template, 2, 1, "p", 33);
    i0.ɵɵelementStart(11, "div", 34)(12, "button", 35);
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "button", 36);
    i0.ɵɵlistener("click", function BillingComponent_Conditional_30_Template_button_click_14_listener() { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.closePromo()); });
    i0.ɵɵtext(15, "Cancel");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const plan_r12 = ctx;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("visible", true)("isModal", true)("showCloseIcon", true);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("Promo Code for ", plan_r12, " \u00B7 ", ctx_r1.cycle());
    i0.ɵɵadvance();
    i0.ɵɵproperty("formControl", ctx_r1.promoCode)("enabled", !ctx_r1.checkingPromo())("htmlAttributes", i0.ɵɵpureFunction0(15, _c0));
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Plan price: ", i0.ɵɵpipeBind2(7, 12, ctx_r1.price(plan_r12), "USD"));
    i0.ɵɵadvance(4);
    i0.ɵɵconditional(ctx_r1.error() ? 10 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.checkingPromo());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.checkingPromo() ? "Checking..." : "Apply", " ");
} }
function BillingComponent_Conditional_31_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "currency");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const quote_r14 = ctx;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2(" Promo ", quote_r14.code, " quoted ", i0.ɵɵpipeBind2(2, 2, quote_r14.discount, "USD"), " off. This discount is not guaranteed to be applied. ");
} }
function BillingComponent_Conditional_31_Template(rf, ctx) { if (rf & 1) {
    const _r13 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 37);
    i0.ɵɵlistener("close", function BillingComponent_Conditional_31_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r13); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.cancelPlanChange()); });
    i0.ɵɵelementStart(1, "p");
    i0.ɵɵtext(2, " Upgrade to ");
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(5);
    i0.ɵɵelementStart(6, "strong");
    i0.ɵɵtext(7);
    i0.ɵɵpipe(8, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(9, " before discounts or proration? ");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(10, BillingComponent_Conditional_31_Conditional_10_Template, 3, 5, "p");
    i0.ɵɵelementStart(11, "p");
    i0.ɵɵtext(12, " Your default payment method may be charged immediately. The final charge is determined by billing and may differ from this plan price or promo estimate. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "div", 34)(14, "button", 4);
    i0.ɵɵlistener("click", function BillingComponent_Conditional_31_Template_button_click_14_listener() { i0.ɵɵrestoreView(_r13); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.confirmPlanChange()); });
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "button", 4);
    i0.ɵɵlistener("click", function BillingComponent_Conditional_31_Template_button_click_16_listener() { i0.ɵɵrestoreView(_r13); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.cancelPlanChange()); });
    i0.ɵɵtext(17, " Cancel ");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    let tmp_9_0;
    const selection_r15 = ctx;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("visible", true)("isModal", true)("showCloseIcon", !ctx_r1.saving())("closeOnEscape", !ctx_r1.saving());
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(selection_r15.plan);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(", billed ", selection_r15.cycle, " at ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(8, 11, selection_r15.price, "USD"));
    i0.ɵɵadvance(3);
    i0.ɵɵconditional((tmp_9_0 = selection_r15.quote) ? 10 : -1, tmp_9_0);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("disabled", ctx_r1.saving());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.saving() ? "Updating..." : "Confirm Upgrade", " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.saving());
} }
export class BillingComponent {
    sessions = inject(AuthSessionService);
    accounts = inject(MyAccountService);
    destroyRef = inject(DestroyRef);
    cancelContext = new Subject();
    cancelPromo = new Subject();
    reloadVersion = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "reloadVersion" }] : /* istanbul ignore next */ []));
    subscription = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "subscription" }] : /* istanbul ignore next */ []));
    current = computed(() => record(this.subscription()?.['current_subscription_info']), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "current" }] : /* istanbul ignore next */ []));
    cycle = signal('monthly', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "cycle" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    checkingPromo = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "checkingPromo" }] : /* istanbul ignore next */ []));
    refreshRequired = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "refreshRequired" }] : /* istanbul ignore next */ []));
    message = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []));
    error = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    promoPlan = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "promoPlan" }] : /* istanbul ignore next */ []));
    quotes = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "quotes" }] : /* istanbul ignore next */ []));
    confirmation = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "confirmation" }] : /* istanbul ignore next */ []));
    promoCode = new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.maxLength(24)],
    });
    plans = [
        {
            id: 'start',
            name: 'Start',
            tagline: 'Start simple',
            description: 'Perfect for small nonprofits launching their first campaign.',
        },
        {
            id: 'grow',
            name: 'Grow',
            tagline: 'Most Popular',
            description: 'For growing nonprofits ready to scale donor engagement.',
        },
        {
            id: 'impact',
            name: 'Impact',
            tagline: 'Enterprise Power',
            description: 'Enterprise-grade fundraising with advanced insights and AI.',
        },
    ];
    features = [
        {
            label: 'Email Features',
            values: [
                'Basic Delivery Metrics',
                'Automated, Segmented, Scheduled',
                'AI-powered Assist + Advanced Automation',
            ],
        },
        {
            label: 'Fundraising Channels',
            values: [
                'Donations and peer-to-peer; events, raffles, auctions, classes, shops',
                'All Channels',
                'All Channels + Multichapter/Community Support',
            ],
        },
        {
            label: 'Reporting',
            values: [
                'Donation, Campaign, Donor Summaries',
                'Start + Donor Retention Reporting',
                'Advanced BI Analytics + Offline Export',
            ],
        },
        {
            label: 'Dashboards',
            values: ['Financial Overview', 'Start + Operational Dashboards', 'Advanced BI Dashboards'],
        },
        {
            label: 'AI Features',
            values: ['Not included', 'Not included', 'AI Monitoring + AI Email Assist'],
        },
        {
            label: 'White-label Branding',
            values: ['Not included', 'Not included', 'Custom Domain, No GGA Branding'],
        },
        {
            label: 'Multi-account Banking Support',
            values: ['Not included', 'Not included', 'Multiple Bank Accounts Per Org/Campaign'],
        },
        {
            label: 'Support',
            values: [
                '24×7 Standard',
                '24×7 Priority support',
                '24×7 Priority + Dedicated Success Manager',
            ],
        },
        { label: 'Donor Fee Cover', values: ['Optional', 'Optional', 'Optional'] },
    ];
    constructor() {
        effect((onCleanup) => {
            const session = this.sessions.session();
            const authenticated = this.sessions.isAuthenticated();
            this.reloadVersion();
            untracked(() => {
                this.cancelContext.next();
                this.cancelPromo.next();
                this.subscription.set(null);
                this.quotes.set({});
                this.confirmation.set(null);
                this.promoPlan.set(null);
                if (!authenticated ||
                    !session ||
                    !this.isOrganizationAccount(session) ||
                    !organizationIdFor(session)) {
                    this.setMessage('Sign in with an organization account to manage billing.', true);
                    return;
                }
                this.loadSubscription(session);
            });
            onCleanup(() => this.cancelContext.next());
        });
    }
    refresh() {
        if (!this.saving())
            this.reloadVersion.update((value) => value + 1);
    }
    loadSubscription(session) {
        if (!this.isCurrent(session)) {
            this.setMessage('Sign in with an organization account to manage billing.', true);
            return;
        }
        this.loading.set(true);
        this.setMessage('Loading subscription plans...');
        this.accounts
            .getSubscription(session)
            .pipe(takeUntil(this.cancelContext), takeUntilDestroyed(this.destroyRef), finalize(() => this.loading.set(false)))
            .subscribe({
            next: (response) => {
                if (!this.isCurrent(session))
                    return;
                const value = record(response);
                this.subscription.set(value);
                const cycle = this.current()?.['billing_cycle'];
                if (cycle === 'monthly' || cycle === 'annually')
                    this.cycle.set(cycle);
                this.refreshRequired.set(false);
                this.setMessage(this.current() ? '' : 'Current subscription information is unavailable.', !this.current());
            },
            error: () => {
                if (this.isCurrent(session))
                    this.setMessage('Unable to load billing. Refresh to try again.', true);
            },
        });
    }
    price(plan, cycle = this.cycle()) {
        const plans = record(this.subscription()?.['available_subscriptions']);
        return amount(record(record(plans?.[plan])?.['prices'])?.[cycle]);
    }
    allowance(plan, field) {
        const plans = record(this.subscription()?.['available_subscriptions']);
        const value = amount(record(plans?.[plan])?.[field]);
        return value === null
            ? 'Not provided'
            : value >= Number.MAX_SAFE_INTEGER
                ? 'Unlimited'
                : value.toLocaleString('en-US');
    }
    unavailableReason(plan) {
        if (this.loading())
            return 'Loading prices';
        if (this.refreshRequired())
            return 'Refresh billing status before trying again';
        const current = this.current();
        if (!current)
            return 'Current subscription unavailable';
        const currentPlan = typeof current['subscription'] === 'string' ? current['subscription'].toLowerCase() : '';
        if (plan === currentPlan)
            return 'Current plan';
        const currentCycle = current['billing_cycle'];
        if (currentCycle !== 'monthly' && currentCycle !== 'annually')
            return 'Current billing cycle unavailable';
        const price = this.price(plan);
        const currentPrice = this.price(currentPlan, currentCycle);
        if (price === null || currentPrice === null)
            return 'Price unavailable';
        if (current['billing_id'] &&
            current['subscription_status'] !== 'canceled' &&
            currentCycle === 'annually' &&
            this.cycle() === 'monthly')
            return 'Annual plans cannot switch to monthly';
        const comparablePrice = currentCycle === this.cycle()
            ? currentPrice
            : this.cycle() === 'annually'
                ? currentPrice * 12
                : currentPrice / 12;
        if (price <= comparablePrice)
            return 'Upgrade unavailable';
        if (typeof current['billing_id'] !== 'string' ||
            !(typeof current['create_date'] === 'string' || current['create_date'] === null))
            return 'Billing information unavailable';
        return '';
    }
    switchCycle(cycle) {
        if (this.saving() || this.confirmation())
            return;
        this.cancelPromo.next();
        this.promoPlan.set(null);
        this.quotes.set({});
        this.cycle.set(cycle);
    }
    openPromo(plan) {
        if (this.saving() || this.confirmation() || this.unavailableReason(plan))
            return;
        this.cancelPromo.next();
        this.promoCode.reset('');
        this.promoPlan.set(plan);
    }
    closePromo() {
        this.cancelPromo.next();
        this.promoPlan.set(null);
    }
    removePromo(plan) {
        if (this.saving() || this.confirmation())
            return;
        this.quotes.update((quotes) => ({ ...quotes, [plan]: undefined }));
    }
    applyPromo() {
        const session = this.sessions.session();
        const plan = this.promoPlan();
        const code = this.promoCode.value.trim();
        const cycle = this.cycle();
        if (!session ||
            !this.isCurrent(session) ||
            !plan ||
            this.checkingPromo() ||
            this.saving() ||
            this.unavailableReason(plan))
            return;
        if (!code || code.length > 24) {
            this.promoCode.markAsTouched();
            this.setMessage('Enter a promo code of up to 24 characters.', true);
            return;
        }
        const price = this.price(plan);
        this.checkingPromo.set(true);
        this.accounts
            .checkSubscriptionPromoCode(session, code, price)
            .pipe(takeUntil(this.cancelPromo), takeUntil(this.cancelContext), takeUntilDestroyed(this.destroyRef), finalize(() => this.checkingPromo.set(false)))
            .subscribe({
            next: (response) => {
                if (!this.isCurrent(session) ||
                    this.cycle() !== cycle ||
                    this.promoPlan() !== plan ||
                    this.promoCode.value.trim() !== code)
                    return;
                const discount = amount(response['discount_amount']);
                if (discount === null || discount <= 0 || discount > price) {
                    this.setMessage('The promo response did not contain a valid discount quote.', true);
                    return;
                }
                this.quotes.update((quotes) => ({
                    ...quotes,
                    [plan]: {
                        code,
                        price,
                        discount,
                        description: typeof response['promo_description'] === 'string'
                            ? response['promo_description']
                            : '',
                    },
                }));
                this.closePromo();
                this.setMessage('Promo quote received. The discount is not guaranteed at billing.');
            },
            error: () => {
                if (this.isCurrent(session))
                    this.setMessage('Unable to validate this promo code. Check the code and try again.', true);
            },
        });
    }
    requestPlanChange(plan) {
        const session = this.sessions.session();
        const response = this.subscription();
        if (!session ||
            !this.isCurrent(session) ||
            !response ||
            this.saving() ||
            this.checkingPromo() ||
            this.confirmation() ||
            this.unavailableReason(plan))
            return;
        this.closePromo();
        this.confirmation.set({
            session,
            response,
            plan,
            cycle: this.cycle(),
            price: this.price(plan),
            quote: this.quotes()[plan] ?? null,
        });
    }
    cancelPlanChange() {
        if (!this.saving())
            this.confirmation.set(null);
    }
    confirmPlanChange() {
        const selection = this.confirmation();
        if (!selection || this.saving())
            return;
        if (!this.isCurrent(selection.session) ||
            this.subscription() !== selection.response ||
            this.cycle() !== selection.cycle ||
            this.price(selection.plan) !== selection.price ||
            this.unavailableReason(selection.plan)) {
            this.confirmation.set(null);
            this.setMessage('Billing context changed. Refresh and review your plan again.', true);
            return;
        }
        const current = this.current();
        this.saving.set(true);
        this.setMessage('Updating subscription...');
        this.accounts
            .updateSubscriptionPlan(selection.session, {
            create_date: current['create_date'],
            subscription: selection.plan,
            billing_cycle: selection.cycle,
            billing_id: current['billing_id'],
        }, selection.quote?.code ?? '')
            .pipe(takeUntil(this.cancelContext), takeUntilDestroyed(this.destroyRef), finalize(() => this.saving.set(false)))
            .subscribe({
            next: () => {
                if (!this.isCurrent(selection.session))
                    return;
                this.confirmation.set(null);
                this.refreshRequired.set(true);
                // PUT returns an acknowledgement, not the new subscription or charged amount.
                this.reloadVersion.update((value) => value + 1);
            },
            error: () => {
                if (!this.isCurrent(selection.session))
                    return;
                this.confirmation.set(null);
                this.refreshRequired.set(true);
                this.setMessage('The subscription change could not be confirmed. Refresh billing status before trying again; a charge may already have been processed.', true);
            },
        });
    }
    isCurrent(session) {
        return (!this.destroyRef.destroyed &&
            this.sessions.session() === session &&
            this.sessions.isAuthenticated() &&
            this.isOrganizationAccount(session) &&
            Boolean(organizationIdFor(session)));
    }
    isOrganizationAccount(session) {
        const type = session.accountType.toLowerCase();
        return type === 'organization' || type === 'staff';
    }
    setMessage(message, error = false) {
        this.message.set(message);
        this.error.set(error);
    }
    static ɵfac = function BillingComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || BillingComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: BillingComponent, selectors: [["app-billing"]], decls: 32, vars: 14, consts: [[1, "inside-body-content", "price-tabsbuttons", "billing-page"], [1, "about-hero-section", "solidbg"], [1, "container-new", "billing-hero"], ["role", "group", "aria-label", "Billing cycle", 1, "banner-switch-btn"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], ["aria-label", "Subscription plans", 1, "container-new", "billing-content"], [1, "billing-toolbar"], ["ejs-button", "", "routerLink", "/account/subscription"], [1, "current-plan"], ["role", "status", 1, "billing-message", 3, "error"], [1, "billing-cards"], [1, "price-list-card", 3, "most-popular", "start-plan", "impact-plan"], [1, "billing-note"], ["header", "Promo Code", "width", "460px", 3, "visible", "isModal", "showCloseIcon"], ["header", "Confirm subscription upgrade", "width", "520px", 3, "visible", "isModal", "showCloseIcon", "closeOnEscape"], ["role", "status", 1, "billing-message"], [1, "price-list-card"], [1, "price-listcard-header"], [1, "cardOffer-price"], [1, "price-unavailable"], [1, "plan-tagline"], [1, "cardOffer-para"], ["ejs-button", "", "type", "button", 1, "upgrade-button", 3, "click", "disabled"], ["ejs-button", "", "type", "button", 1, "promo-button", 3, "disabled"], [1, "applied-code-successfully"], [1, "price-list-card-body"], ["routerLink", "/pricing", "fragment", "feesSection"], ["ejs-button", "", "type", "button", 1, "promo-button", 3, "click", "disabled"], [1, "prommoDisct"], ["header", "Promo Code", "width", "460px", 3, "close", "visible", "isModal", "showCloseIcon"], [1, "promo-form", 3, "submit"], ["for", "billing-promo"], ["id", "billing-promo", "placeholder", "Enter Promo Code", 3, "formControl", "enabled", "htmlAttributes"], ["role", "alert", 1, "billing-message", "error"], [1, "dialog-actions"], ["ejs-button", "", "type", "submit", "cssClass", "platform-popup-apply", 3, "disabled"], ["ejs-button", "", "type", "button", 3, "click"], ["header", "Confirm subscription upgrade", "width", "520px", 3, "close", "visible", "isModal", "showCloseIcon", "closeOnEscape"]], template: function BillingComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 0)(2, "section", 1)(3, "div", 2)(4, "h1")(5, "span");
            i0.ɵɵtext(6, "Simple,");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(7, " Transparent Pricing.");
            i0.ɵɵelementStart(8, "span");
            i0.ɵɵtext(9, " No Hidden Fees.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "p");
            i0.ɵɵtext(11, "From grassroots nonprofits to enterprise-scale missions, GoGiveAnywhere grows with you.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "div", 3)(13, "button", 4);
            i0.ɵɵlistener("click", function BillingComponent_Template_button_click_13_listener() { return ctx.switchCycle("monthly"); });
            i0.ɵɵtext(14, " Monthly ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "button", 4);
            i0.ɵɵlistener("click", function BillingComponent_Template_button_click_15_listener() { return ctx.switchCycle("annually"); });
            i0.ɵɵtext(16, " Annual ");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(17, "section", 5)(18, "div", 6)(19, "a", 7);
            i0.ɵɵtext(20, "Back to Subscription & Payment Settings");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "button", 4);
            i0.ɵɵlistener("click", function BillingComponent_Template_button_click_21_listener() { return ctx.refresh(); });
            i0.ɵɵtext(22, " Refresh Billing Status ");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(23, BillingComponent_Conditional_23_Template, 5, 2, "p", 8);
            i0.ɵɵconditionalCreate(24, BillingComponent_Conditional_24_Template, 2, 3, "p", 9);
            i0.ɵɵelementStart(25, "div", 10);
            i0.ɵɵrepeaterCreate(26, BillingComponent_For_27_Template, 40, 17, "article", 11, _forTrack0);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(28, "p", 12);
            i0.ɵɵtext(29, " Plan prices are before any applicable discount or proration. Upgrading may immediately charge your default payment method. Manage payment details through the existing Subscription & Payment Settings. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(30, BillingComponent_Conditional_30_Template, 16, 16, "ejs-dialog", 13);
            i0.ɵɵconditionalCreate(31, BillingComponent_Conditional_31_Template, 18, 14, "ejs-dialog", 14);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            let tmp_8_0;
            let tmp_11_0;
            let tmp_12_0;
            i0.ɵɵadvance(13);
            i0.ɵɵclassProp("selected", ctx.cycle() === "monthly");
            i0.ɵɵproperty("disabled", ctx.saving() || !!ctx.confirmation());
            i0.ɵɵattribute("aria-pressed", ctx.cycle() === "monthly");
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("selected", ctx.cycle() === "annually");
            i0.ɵɵproperty("disabled", ctx.saving() || !!ctx.confirmation());
            i0.ɵɵattribute("aria-pressed", ctx.cycle() === "annually");
            i0.ɵɵadvance(2);
            i0.ɵɵattribute("aria-busy", ctx.loading() || ctx.saving());
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("disabled", ctx.loading() || ctx.saving());
            i0.ɵɵadvance(2);
            i0.ɵɵconditional((tmp_8_0 = ctx.current()) ? 23 : -1, tmp_8_0);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.message() ? 24 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(ctx.plans);
            i0.ɵɵadvance(4);
            i0.ɵɵconditional((tmp_11_0 = ctx.promoPlan()) ? 30 : -1, tmp_11_0);
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_12_0 = ctx.confirmation()) ? 31 : -1, tmp_12_0);
        } }, dependencies: [AccountWorkspaceHeaderComponent,
            RouterLink,
            ReactiveFormsModule, i1.ɵNgNoValidate, i1.NgControlStatus, i1.NgControlStatusGroup, i1.FormControlDirective, ButtonModule, i2.ButtonComponent, TextBoxModule, i3.TextBoxComponent, DialogModule, i4.DialogComponent, CurrencyPipe], styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n.solidbg[_ngcontent-%COMP%] {\n  background: #502488;\n  color: white;\n}\n.billing-hero[_ngcontent-%COMP%] {\n  padding: 54px 24px 45px;\n  text-align: center;\n}\n.billing-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: clamp(28px, 3.5vw, 44px);\n  line-height: 1.25;\n  margin: 0 0 16px;\n  font-weight: 700;\n}\n.billing-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-weight: 300;\n}\n.billing-hero[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 18px;\n  line-height: 1.6;\n}\n.banner-switch-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  gap: 4px;\n  padding: 5px;\n  background: #fff;\n  border-radius: 8px;\n}\n.banner-switch-btn[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  color: #502488;\n  background: white;\n  border: 0;\n  padding: 12px 26px;\n}\n.banner-switch-btn[_ngcontent-%COMP%]   button.selected[_ngcontent-%COMP%] {\n  color: white;\n  background: #502488;\n}\n.billing-content[_ngcontent-%COMP%] {\n  padding: 32px 20px 56px;\n}\n.billing-toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  margin-bottom: 22px;\n}\n.current-plan[_ngcontent-%COMP%] {\n  text-transform: capitalize;\n}\n.billing-message[_ngcontent-%COMP%] {\n  padding: 14px;\n  background: #f3ecfa;\n  border-radius: 6px;\n}\n.billing-message.error[_ngcontent-%COMP%] {\n  background: #fff0f0;\n  color: #912631;\n}\n.billing-cards[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 24px;\n  margin-top: 30px;\n}\n.price-list-card[_ngcontent-%COMP%] {\n  border: 1px solid #ddd;\n  border-radius: 10px;\n  overflow: hidden;\n  background: #fff;\n  min-width: 0;\n}\n.most-popular[_ngcontent-%COMP%] {\n  border: 2px solid #502488;\n  box-shadow: 0 7px 24px #50248818;\n}\n.price-listcard-header[_ngcontent-%COMP%] {\n  padding: 28px 22px 24px;\n  text-align: center;\n  background: #f8f8f8;\n}\n.price-listcard-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #252525;\n  font-size: 27px;\n  margin: 0 0 18px;\n}\n.cardOffer-price[_ngcontent-%COMP%] {\n  color: #502488;\n  font-size: clamp(28px, 3vw, 40px);\n  font-weight: 700;\n  margin: 0 0 8px;\n  overflow-wrap: anywhere;\n}\n.cardOffer-price[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 400;\n}\n.start-plan[_ngcontent-%COMP%]   .cardOffer-price[_ngcontent-%COMP%] {\n  color: #288c3a;\n}\n.impact-plan[_ngcontent-%COMP%]   .cardOffer-price[_ngcontent-%COMP%] {\n  color: #b85d00;\n}\n.plan-tagline[_ngcontent-%COMP%] {\n  display: block;\n  margin: 16px 0 10px;\n}\n.cardOffer-para[_ngcontent-%COMP%] {\n  min-height: 64px;\n  line-height: 1.5;\n}\n.upgrade-button[_ngcontent-%COMP%] {\n  width: 100%;\n  white-space: normal;\n  min-height: 44px;\n  color: #502488;\n  background: #eee5f6;\n  border-color: transparent;\n  font-weight: 600;\n}\n.start-plan[_ngcontent-%COMP%]   .upgrade-button[_ngcontent-%COMP%] {\n  background: #ecffef;\n  color: #287a34;\n}\n.impact-plan[_ngcontent-%COMP%]   .upgrade-button[_ngcontent-%COMP%] {\n  background: #fff0df;\n  color: #985100;\n}\n.promo-button[_ngcontent-%COMP%] {\n  margin-top: 14px;\n  color: #502488;\n  background: transparent;\n  border: 0;\n  text-decoration: underline;\n}\n.price-list-card-body[_ngcontent-%COMP%] {\n  padding: 0 22px;\n}\ndl[_ngcontent-%COMP%] {\n  margin: 0;\n}\ndl[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  padding: 15px 0;\n  border-top: 1px solid #ececec;\n}\ndt[_ngcontent-%COMP%] {\n  font-weight: 600;\n  margin-bottom: 5px;\n}\ndd[_ngcontent-%COMP%] {\n  margin: 0;\n  line-height: 1.5;\n  color: #515151;\n}\n.applied-code-successfully[_ngcontent-%COMP%] {\n  font-size: 14px;\n  overflow-wrap: anywhere;\n  margin-top: 16px;\n}\n.prommoDisct[_ngcontent-%COMP%] {\n  color: #256d28;\n  background: #e9f8e8;\n  padding: 10px;\n}\n.billing-note[_ngcontent-%COMP%] {\n  line-height: 1.7;\n  margin-top: 26px;\n  color: #555;\n}\n.promo-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 10px;\n}\n.dialog-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-top: 24px;\n}\n.dialog-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:first-child {\n  background: #502488;\n  color: white;\n}\nbutton[_ngcontent-%COMP%]:disabled {\n  opacity: 0.65;\n  cursor: not-allowed;\n}\n@media (max-width: 800px) {\n  .billing-cards[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .billing-hero[_ngcontent-%COMP%] {\n    padding: 36px 18px;\n  }\n  .cardOffer-para[_ngcontent-%COMP%] {\n    min-height: 0;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(BillingComponent, [{
        type: Component,
        args: [{ selector: 'app-billing', imports: [
                    AccountWorkspaceHeaderComponent,
                    CurrencyPipe,
                    RouterLink,
                    ReactiveFormsModule,
                    ButtonModule,
                    TextBoxModule,
                    DialogModule,
                ], template: "<app-account-workspace-header />\n<main class=\"inside-body-content price-tabsbuttons billing-page\">\n  <section class=\"about-hero-section solidbg\">\n    <div class=\"container-new billing-hero\">\n      <h1><span>Simple,</span> Transparent Pricing.<span> No Hidden Fees.</span></h1>\n      <p>From grassroots nonprofits to enterprise-scale missions, GoGiveAnywhere grows with you.</p>\n      <div class=\"banner-switch-btn\" role=\"group\" aria-label=\"Billing cycle\">\n        <button\n          ejs-button\n          type=\"button\"\n          [class.selected]=\"cycle() === 'monthly'\"\n          [attr.aria-pressed]=\"cycle() === 'monthly'\"\n          [disabled]=\"saving() || !!confirmation()\"\n          (click)=\"switchCycle('monthly')\"\n        >\n          Monthly\n        </button>\n        <button\n          ejs-button\n          type=\"button\"\n          [class.selected]=\"cycle() === 'annually'\"\n          [attr.aria-pressed]=\"cycle() === 'annually'\"\n          [disabled]=\"saving() || !!confirmation()\"\n          (click)=\"switchCycle('annually')\"\n        >\n          Annual\n        </button>\n      </div>\n    </div>\n  </section>\n\n  <section\n    class=\"container-new billing-content\"\n    aria-label=\"Subscription plans\"\n    [attr.aria-busy]=\"loading() || saving()\"\n  >\n    <div class=\"billing-toolbar\">\n      <a ejs-button routerLink=\"/account/subscription\"\n        >Back to Subscription &amp; Payment Settings</a\n      >\n      <button ejs-button type=\"button\" [disabled]=\"loading() || saving()\" (click)=\"refresh()\">\n        Refresh Billing Status\n      </button>\n    </div>\n    @if (current(); as currentInfo) {\n      <p class=\"current-plan\">\n        Current plan: <strong>{{ currentInfo['subscription'] }}</strong> \u00B7\n        {{ currentInfo['billing_cycle'] }}\n      </p>\n    }\n    @if (message()) {\n      <p class=\"billing-message\" [class.error]=\"error()\" role=\"status\">{{ message() }}</p>\n    }\n    <div class=\"billing-cards\">\n      @for (plan of plans; track plan.id; let index = $index) {\n        <article\n          class=\"price-list-card\"\n          [class.most-popular]=\"plan.id === 'grow'\"\n          [class.start-plan]=\"plan.id === 'start'\"\n          [class.impact-plan]=\"plan.id === 'impact'\"\n        >\n          <div class=\"price-listcard-header\">\n            <h2>{{ plan.name }}</h2>\n            @if (price(plan.id); as basePrice) {\n              <p class=\"cardOffer-price\">\n                {{ basePrice | currency: 'USD'\n                }}<small>/{{ cycle() === 'monthly' ? 'Month' : 'Year' }}</small>\n              </p>\n              @if (cycle() === 'annually') {\n                <p>{{ basePrice / 12 | currency: 'USD' }}/month \u00B7 billed annually</p>\n              }\n            } @else if (price(plan.id) === 0) {\n              <p class=\"cardOffer-price\">\n                {{ 0 | currency: 'USD'\n                }}<small>/{{ cycle() === 'monthly' ? 'Month' : 'Year' }}</small>\n              </p>\n            } @else {\n              <p class=\"price-unavailable\">Price unavailable</p>\n            }\n            <strong class=\"plan-tagline\">{{ plan.tagline }}</strong>\n            <p class=\"cardOffer-para\">{{ plan.description }}</p>\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"upgrade-button\"\n              [disabled]=\"!!unavailableReason(plan.id) || saving() || !!confirmation()\"\n              (click)=\"requestPlanChange(plan.id)\"\n            >\n              {{ unavailableReason(plan.id) || 'Upgrade Now' }}\n            </button>\n            @if (!unavailableReason(plan.id)) {\n              <button\n                ejs-button\n                type=\"button\"\n                class=\"promo-button\"\n                [disabled]=\"saving() || !!confirmation()\"\n                (click)=\"openPromo(plan.id)\"\n              >\n                Use Promo Code\n              </button>\n            }\n            @if (quotes()[plan.id]; as quote) {\n              <div class=\"applied-code-successfully\">\n                <p>\n                  Promo Code: <strong>{{ quote.code }}</strong>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    [disabled]=\"saving() || !!confirmation()\"\n                    (click)=\"removePromo(plan.id)\"\n                    [attr.aria-label]=\"'Remove promo code for ' + plan.name\"\n                  >\n                    Remove\n                  </button>\n                </p>\n                <p class=\"prommoDisct\">\n                  Quoted discount: {{ quote.discount | currency: 'USD' }}<br />Estimated plan price:\n                  {{ quote.price - quote.discount | currency: 'USD' }}\n                </p>\n                <p>{{ quote.description }}</p>\n                <small>Quote only. This discount may not be applied by billing.</small>\n              </div>\n            }\n          </div>\n          <div class=\"price-list-card-body\">\n            <dl>\n              <div>\n                <dt>CRM Contacts</dt>\n                <dd>{{ allowance(plan.id, 'contact_allowance') }}</dd>\n              </div>\n              <div>\n                <dt>Emails / Month</dt>\n                <dd>{{ allowance(plan.id, 'monthly_email_allowance') }}</dd>\n              </div>\n              @for (feature of features; track feature.label) {\n                <div>\n                  <dt>{{ feature.label }}</dt>\n                  <dd>{{ feature.values[index] }}</dd>\n                </div>\n              }\n              <div>\n                <dt>SMS/Text Messages/Month</dt>\n                <dd>{{ allowance(plan.id, 'monthly_sms_credits_allowance') }} included credits</dd>\n              </div>\n              <div>\n                <dt>Platform &amp; Processing Fees</dt>\n                <dd>\n                  <a routerLink=\"/pricing\" fragment=\"feesSection\"\n                    >See fees by channel and payment method</a\n                  >\n                </dd>\n              </div>\n            </dl>\n          </div>\n        </article>\n      }\n    </div>\n    <p class=\"billing-note\">\n      Plan prices are before any applicable discount or proration. Upgrading may immediately charge\n      your default payment method. Manage payment details through the existing Subscription &amp;\n      Payment Settings.\n    </p>\n  </section>\n\n  @if (promoPlan(); as plan) {\n    <ejs-dialog\n      header=\"Promo Code\"\n      [visible]=\"true\"\n      [isModal]=\"true\"\n      [showCloseIcon]=\"true\"\n      width=\"460px\"\n      (close)=\"closePromo()\"\n    >\n      <form (submit)=\"$event.preventDefault(); applyPromo()\" class=\"promo-form\">\n        <label for=\"billing-promo\">Promo Code for {{ plan }} \u00B7 {{ cycle() }}</label>\n        <ejs-textbox\n          id=\"billing-promo\"\n          [formControl]=\"promoCode\"\n          [enabled]=\"!checkingPromo()\"\n          [htmlAttributes]=\"{ maxlength: '24' }\"\n          placeholder=\"Enter Promo Code\"\n        />\n        <p>Plan price: {{ price(plan) | currency: 'USD' }}</p>\n        <p>A valid response provides a discount quote, not a guaranteed charge amount.</p>\n        @if (error()) {\n          <p class=\"billing-message error\" role=\"alert\">{{ message() }}</p>\n        }\n        <div class=\"dialog-actions\">\n          <button ejs-button type=\"submit\" cssClass=\"platform-popup-apply\" [disabled]=\"checkingPromo()\">\n            {{ checkingPromo() ? 'Checking...' : 'Apply' }}\n          </button>\n          <button ejs-button type=\"button\" (click)=\"closePromo()\">Cancel</button>\n        </div>\n      </form>\n    </ejs-dialog>\n  }\n  @if (confirmation(); as selection) {\n    <ejs-dialog\n      header=\"Confirm subscription upgrade\"\n      [visible]=\"true\"\n      [isModal]=\"true\"\n      [showCloseIcon]=\"!saving()\"\n      [closeOnEscape]=\"!saving()\"\n      width=\"520px\"\n      (close)=\"cancelPlanChange()\"\n    >\n      <p>\n        Upgrade to <strong>{{ selection.plan }}</strong\n        >, billed {{ selection.cycle }} at\n        <strong>{{ selection.price | currency: 'USD' }}</strong> before discounts or proration?\n      </p>\n      @if (selection.quote; as quote) {\n        <p>\n          Promo {{ quote.code }} quoted {{ quote.discount | currency: 'USD' }} off. This discount is\n          not guaranteed to be applied.\n        </p>\n      }\n      <p>\n        Your default payment method may be charged immediately. The final charge is determined by\n        billing and may differ from this plan price or promo estimate.\n      </p>\n      <div class=\"dialog-actions\">\n        <button ejs-button type=\"button\" [disabled]=\"saving()\" (click)=\"confirmPlanChange()\">\n          {{ saving() ? 'Updating...' : 'Confirm Upgrade' }}\n        </button>\n        <button ejs-button type=\"button\" [disabled]=\"saving()\" (click)=\"cancelPlanChange()\">\n          Cancel\n        </button>\n      </div>\n    </ejs-dialog>\n  }\n</main>\n", styles: [":host {\n  display: block;\n}\n.solidbg {\n  background: #502488;\n  color: white;\n}\n.billing-hero {\n  padding: 54px 24px 45px;\n  text-align: center;\n}\n.billing-hero h1 {\n  font-size: clamp(28px, 3.5vw, 44px);\n  line-height: 1.25;\n  margin: 0 0 16px;\n  font-weight: 700;\n}\n.billing-hero h1 span {\n  font-weight: 300;\n}\n.billing-hero p {\n  font-size: 18px;\n  line-height: 1.6;\n}\n.banner-switch-btn {\n  display: inline-flex;\n  gap: 4px;\n  padding: 5px;\n  background: #fff;\n  border-radius: 8px;\n}\n.banner-switch-btn button {\n  color: #502488;\n  background: white;\n  border: 0;\n  padding: 12px 26px;\n}\n.banner-switch-btn button.selected {\n  color: white;\n  background: #502488;\n}\n.billing-content {\n  padding: 32px 20px 56px;\n}\n.billing-toolbar {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  margin-bottom: 22px;\n}\n.current-plan {\n  text-transform: capitalize;\n}\n.billing-message {\n  padding: 14px;\n  background: #f3ecfa;\n  border-radius: 6px;\n}\n.billing-message.error {\n  background: #fff0f0;\n  color: #912631;\n}\n.billing-cards {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 24px;\n  margin-top: 30px;\n}\n.price-list-card {\n  border: 1px solid #ddd;\n  border-radius: 10px;\n  overflow: hidden;\n  background: #fff;\n  min-width: 0;\n}\n.most-popular {\n  border: 2px solid #502488;\n  box-shadow: 0 7px 24px #50248818;\n}\n.price-listcard-header {\n  padding: 28px 22px 24px;\n  text-align: center;\n  background: #f8f8f8;\n}\n.price-listcard-header h2 {\n  color: #252525;\n  font-size: 27px;\n  margin: 0 0 18px;\n}\n.cardOffer-price {\n  color: #502488;\n  font-size: clamp(28px, 3vw, 40px);\n  font-weight: 700;\n  margin: 0 0 8px;\n  overflow-wrap: anywhere;\n}\n.cardOffer-price small {\n  font-size: 15px;\n  font-weight: 400;\n}\n.start-plan .cardOffer-price {\n  color: #288c3a;\n}\n.impact-plan .cardOffer-price {\n  color: #b85d00;\n}\n.plan-tagline {\n  display: block;\n  margin: 16px 0 10px;\n}\n.cardOffer-para {\n  min-height: 64px;\n  line-height: 1.5;\n}\n.upgrade-button {\n  width: 100%;\n  white-space: normal;\n  min-height: 44px;\n  color: #502488;\n  background: #eee5f6;\n  border-color: transparent;\n  font-weight: 600;\n}\n.start-plan .upgrade-button {\n  background: #ecffef;\n  color: #287a34;\n}\n.impact-plan .upgrade-button {\n  background: #fff0df;\n  color: #985100;\n}\n.promo-button {\n  margin-top: 14px;\n  color: #502488;\n  background: transparent;\n  border: 0;\n  text-decoration: underline;\n}\n.price-list-card-body {\n  padding: 0 22px;\n}\ndl {\n  margin: 0;\n}\ndl div {\n  padding: 15px 0;\n  border-top: 1px solid #ececec;\n}\ndt {\n  font-weight: 600;\n  margin-bottom: 5px;\n}\ndd {\n  margin: 0;\n  line-height: 1.5;\n  color: #515151;\n}\n.applied-code-successfully {\n  font-size: 14px;\n  overflow-wrap: anywhere;\n  margin-top: 16px;\n}\n.prommoDisct {\n  color: #256d28;\n  background: #e9f8e8;\n  padding: 10px;\n}\n.billing-note {\n  line-height: 1.7;\n  margin-top: 26px;\n  color: #555;\n}\n.promo-form label {\n  display: block;\n  margin-bottom: 10px;\n}\n.dialog-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-top: 24px;\n}\n.dialog-actions button:first-child {\n  background: #502488;\n  color: white;\n}\nbutton:disabled {\n  opacity: 0.65;\n  cursor: not-allowed;\n}\n@media (max-width: 800px) {\n  .billing-cards {\n    grid-template-columns: 1fr;\n  }\n  .billing-hero {\n    padding: 36px 18px;\n  }\n  .cardOffer-para {\n    min-height: 0;\n  }\n}\n"] }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(BillingComponent, { className: "BillingComponent", filePath: "src/app/features/my-account/billing.component.ts", lineNumber: 49 }); })();
function record(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value)
        ? value
        : null;
}
function amount(value) {
    return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : null;
}
