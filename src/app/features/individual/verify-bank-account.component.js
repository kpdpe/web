import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { loadStripe } from '@stripe/stripe-js';
import { firstValueFrom } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { appEnvironment } from '../../core/config/app-environment';
import { IndividualService } from './individual.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-inputs";
import * as i3 from "@angular/forms";
function VerifyBankAccountComponent_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 1)(1, "h3");
    i0.ɵɵtext(2, "Bank verification required");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p");
    i0.ɵɵtext(7, "It may take up to 24 hours for micro-deposits to appear in your bank account.");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" Please verify your bank account before ", i0.ɵɵpipeBind2(5, 1, ctx_r0.verificationExpiresAt(), "EEEE - MMMM d, y h:mm a"), ". ");
} }
function VerifyBankAccountComponent_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h3");
    i0.ɵɵtext(1, "Bank verification locked");
    i0.ɵɵelementEnd();
} }
function VerifyBankAccountComponent_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h3");
    i0.ɵɵtext(1, "Bank verification expired");
    i0.ɵɵelementEnd();
} }
function VerifyBankAccountComponent_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Bank verification succeeded. Choose Verify Bank to finish saving it to your wallet.");
    i0.ɵɵelementEnd();
} }
function VerifyBankAccountComponent_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function VerifyBankAccountComponent_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 3);
    i0.ɵɵtext(1, "Please wait\u2026");
    i0.ɵɵelementEnd();
} }
function VerifyBankAccountComponent_Conditional_11_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Descriptor Code");
    i0.ɵɵelement(2, "ejs-textbox", 8);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵcontrol();
} }
function VerifyBankAccountComponent_Conditional_11_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "First micro-deposit (cents)");
    i0.ɵɵelement(2, "ejs-numerictextbox", 9);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "label");
    i0.ɵɵtext(4, "Second micro-deposit (cents)");
    i0.ɵɵelement(5, "ejs-numerictextbox", 10);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("decimals", 0)("min", 1)("max", 99);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("decimals", 0)("min", 1)("max", 99);
    i0.ɵɵcontrol();
} }
function VerifyBankAccountComponent_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Bank Name");
    i0.ɵɵelement(2, "ejs-textbox", 7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "label");
    i0.ɵɵtext(4, "Account Type");
    i0.ɵɵelement(5, "ejs-textbox", 7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "label");
    i0.ɵɵtext(7, "Account Number");
    i0.ɵɵelement(8, "ejs-textbox", 7);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(9, VerifyBankAccountComponent_Conditional_11_Conditional_9_Template, 3, 0, "label")(10, VerifyBankAccountComponent_Conditional_11_Conditional_10_Template, 6, 6);
} if (rf & 2) {
    const account_r2 = ctx;
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("value", account_r2.bank_name)("readonly", true);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("value", account_r2.account_type)("readonly", true);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("value", "XXXX-" + account_r2.last_four)("readonly", true);
    i0.ɵɵadvance();
    i0.ɵɵconditional(account_r2.micro_deposit_verify_type === "descriptor_code" ? 9 : 10);
} }
export class VerifyBankAccountComponent {
    sessions = inject(AuthSessionService);
    individual = inject(IndividualService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    stripe = null;
    walletId = '';
    accountId = '';
    active = true;
    completedIntent = null;
    bank = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "bank" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    disabled = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    verificationExpiresAt = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "verificationExpiresAt" }] : /* istanbul ignore next */ []));
    verificationState = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "verificationState" }] : /* istanbul ignore next */ []));
    form = inject(FormBuilder).group({
        descriptorCode: [''],
        amount1: [null],
        amount2: [null],
    });
    async ngOnInit() {
        this.busy.set(true);
        try {
            const session = this.sessions.session();
            const methodId = this.route.snapshot.paramMap.get('paymethodId');
            if (!session?.accountId || !methodId)
                throw new Error('Sign in and select a bank account to verify.');
            const wallet = await firstValueFrom(this.individual.getWallet(session));
            if (!this.active)
                return;
            this.walletId = String(wallet?.['wallet_id'] ?? '');
            this.accountId = String(wallet?.['account_id'] ?? session.accountId);
            if (!this.walletId || this.accountId !== session.accountId)
                throw new Error('Unable to load your wallet.');
            const banks = wallet?.['bank_accounts'];
            const bank = banks?.find((item) => item.payment_method_id?.toLowerCase() === methodId.toLowerCase());
            if (!bank ||
                bank.status_state?.toLowerCase() !== 'pending' ||
                !['descriptor_code', 'amounts'].includes(bank.micro_deposit_verify_type) ||
                !bank.client_secret) {
                throw new Error('This bank account is not awaiting micro-deposit verification.');
            }
            this.bank.set(bank);
            this.stripe = await loadStripe(appEnvironment.stripePublishableKey);
            if (!this.stripe)
                throw new Error('Unable to load bank verification. Please try again.');
            await this.refreshIntent();
        }
        catch (error) {
            this.showError(error);
        }
        finally {
            this.busy.set(false);
        }
    }
    ngOnDestroy() {
        this.active = false;
    }
    async refreshIntent() {
        const bank = this.bank();
        if (!this.stripe || !bank || !this.active)
            return;
        const { setupIntent, error } = await this.stripe.retrieveSetupIntent(bank.client_secret);
        if (!this.active)
            return;
        if (error || !setupIntent)
            throw new Error(error?.message || 'Unable to retrieve bank verification.');
        if (setupIntent.status === 'succeeded') {
            // A previous verification may have succeeded before the wallet save failed.
            this.completedIntent = setupIntent;
            this.verificationState.set('verified');
            this.disabled.set(false);
            return;
        }
        if (setupIntent.status === 'requires_payment_method') {
            this.disabled.set(true);
            this.verificationState.set(setupIntent.last_setup_error?.code ===
                'payment_method_microdeposit_verification_attempts_exceeded'
                ? 'locked'
                : '');
            throw new Error(setupIntent.last_setup_error?.message || 'Please add the bank account again.');
        }
        if (Date.now() > (setupIntent.created + 10 * 24 * 60 * 60) * 1000) {
            this.disabled.set(true);
            this.verificationState.set('expired');
            throw new Error('The 10-day verification period has ended. Please add the bank account again.');
        }
        this.verificationExpiresAt.set(new Date((setupIntent.created + 10 * 24 * 60 * 60) * 1000));
        this.verificationState.set('required');
        this.disabled.set(false);
    }
    async verify() {
        const bank = this.bank();
        if (this.busy() || this.disabled() || !bank || !this.stripe || !this.active)
            return;
        if (this.sessions.session()?.accountId !== this.accountId) {
            this.disabled.set(true);
            this.error.set('Your account changed. Reopen bank verification from your wallet.');
            return;
        }
        const values = this.form.getRawValue();
        const descriptorCode = values.descriptorCode?.trim() ?? '';
        const amounts = [values.amount1, values.amount2];
        if (!this.completedIntent &&
            (bank.micro_deposit_verify_type === 'descriptor_code'
                ? !descriptorCode
                : amounts.some((amount) => amount === null || !Number.isInteger(amount) || amount <= 0 || amount > 99))) {
            this.error.set(bank.micro_deposit_verify_type === 'descriptor_code'
                ? 'Enter the descriptor code.'
                : 'Enter both micro-deposit amounts in cents (1–99).');
            return;
        }
        this.busy.set(true);
        this.error.set('');
        try {
            if (!this.completedIntent) {
                const result = await this.stripe.verifyMicrodepositsForSetup(bank.client_secret, bank.micro_deposit_verify_type === 'descriptor_code'
                    ? { descriptor_code: descriptorCode }
                    : { amounts: [values.amount1, values.amount2] });
                if (!this.active)
                    return;
                if (result.error || result.setupIntent?.status !== 'succeeded') {
                    await this.refreshIntent();
                    throw new Error(result.error?.message || 'Bank verification is not complete. Please try again.');
                }
                this.completedIntent = result.setupIntent;
            }
            if (!this.active || this.sessions.session()?.accountId !== this.accountId)
                return;
            const response = await firstValueFrom(this.individual.addPaymentSource(this.walletId, {
                account_id: this.accountId,
                wallet_id: this.walletId,
                payment_method: 'ach',
                payload: JSON.stringify(this.completedIntent),
            }));
            if (!response)
                throw new Error('Bank verification succeeded, but saving failed. Please try again.');
            if (this.active)
                this.cancel();
        }
        catch (error) {
            this.showError(error);
        }
        finally {
            this.busy.set(false);
        }
    }
    cancel() {
        this.active = false;
        const individual = ['individual', 'user'].includes(this.sessions.session()?.accountType.toLowerCase() ?? '');
        void this.router.navigate([individual ? '/individualdashboard/settings' : '/paymentsources']);
    }
    showError(error) {
        if (this.active)
            this.error.set(error instanceof Error ? error.message : 'Unable to verify this bank account.');
    }
    static ɵfac = function VerifyBankAccountComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || VerifyBankAccountComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: VerifyBankAccountComponent, selectors: [["app-verify-bank-account"]], decls: 17, vars: 6, consts: [[1, "individual-form-panel", "individual-wallet-form", 3, "ngSubmit", "formGroup"], ["aria-live", "polite", 1, "alert", "alert-info"], ["role", "alert"], ["role", "status"], [1, "individual-actions"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "disabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", "py-2", 3, "click"], [3, "value", "readonly"], ["formControlName", "descriptorCode", "placeholder", "SM11AA"], ["formControlName", "amount1", "format", "n0", 3, "decimals", "min", "max"], ["formControlName", "amount2", "format", "n0", 3, "decimals", "min", "max"]], template: function VerifyBankAccountComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "form", 0);
            i0.ɵɵlistener("ngSubmit", function VerifyBankAccountComponent_Template_form_ngSubmit_0_listener() { return ctx.verify(); });
            i0.ɵɵelementStart(1, "h1");
            i0.ɵɵtext(2, "Verify Bank Account");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "h2");
            i0.ɵɵtext(4, "Bank Account Information");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(5, VerifyBankAccountComponent_Conditional_5_Template, 8, 4, "section", 1)(6, VerifyBankAccountComponent_Conditional_6_Template, 2, 0, "h3")(7, VerifyBankAccountComponent_Conditional_7_Template, 2, 0, "h3")(8, VerifyBankAccountComponent_Conditional_8_Template, 2, 0, "p");
            i0.ɵɵconditionalCreate(9, VerifyBankAccountComponent_Conditional_9_Template, 2, 1, "p", 2);
            i0.ɵɵconditionalCreate(10, VerifyBankAccountComponent_Conditional_10_Template, 2, 0, "p", 3);
            i0.ɵɵconditionalCreate(11, VerifyBankAccountComponent_Conditional_11_Template, 11, 7);
            i0.ɵɵelementStart(12, "div", 4)(13, "button", 5);
            i0.ɵɵtext(14, " Verify Bank ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "button", 6);
            i0.ɵɵlistener("click", function VerifyBankAccountComponent_Template_button_click_15_listener() { return ctx.cancel(); });
            i0.ɵɵtext(16, " Cancel ");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            let tmp_4_0;
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(5);
            i0.ɵɵconditional(ctx.verificationState() === "required" ? 5 : ctx.verificationState() === "locked" ? 6 : ctx.verificationState() === "expired" ? 7 : ctx.verificationState() === "verified" ? 8 : -1);
            i0.ɵɵadvance(4);
            i0.ɵɵconditional(ctx.error() ? 9 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.busy() ? 10 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_4_0 = ctx.bank()) ? 11 : -1, tmp_4_0);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.busy() || ctx.disabled());
        } }, dependencies: [ButtonModule, i1.ButtonComponent, NumericTextBoxModule, i2.NumericTextBoxComponent, TextBoxModule, i2.TextBoxComponent, ReactiveFormsModule, i3.ɵNgNoValidate, i3.NgControlStatus, i3.NgControlStatusGroup, i3.FormGroupDirective, i3.FormControlName, DatePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(VerifyBankAccountComponent, [{
        type: Component,
        args: [{ selector: 'app-verify-bank-account', imports: [DatePipe, ButtonModule, NumericTextBoxModule, TextBoxModule, ReactiveFormsModule], template: "<form class=\"individual-form-panel individual-wallet-form\" [formGroup]=\"form\" (ngSubmit)=\"verify()\">\n  <h1>Verify Bank Account</h1>\n  <h2>Bank Account Information</h2>\n  @if (verificationState() === 'required') {\n    <section class=\"alert alert-info\" aria-live=\"polite\">\n      <h3>Bank verification required</h3>\n      <p>\n        Please verify your bank account before\n        {{ verificationExpiresAt() | date: 'EEEE - MMMM d, y h:mm a' }}.\n      </p>\n      <p>It may take up to 24 hours for micro-deposits to appear in your bank account.</p>\n    </section>\n  } @else if (verificationState() === 'locked') {\n    <h3>Bank verification locked</h3>\n  } @else if (verificationState() === 'expired') {\n    <h3>Bank verification expired</h3>\n  } @else if (verificationState() === 'verified') {\n    <p>Bank verification succeeded. Choose Verify Bank to finish saving it to your wallet.</p>\n  }\n  @if (error()) {\n    <p role=\"alert\">{{ error() }}</p>\n  }\n  @if (busy()) {\n    <p role=\"status\">Please wait\u2026</p>\n  }\n  @if (bank(); as account) {\n    <label>Bank Name<ejs-textbox [value]=\"account.bank_name\" [readonly]=\"true\" /></label>\n    <label>Account Type<ejs-textbox [value]=\"account.account_type\" [readonly]=\"true\" /></label>\n    <label\n      >Account Number<ejs-textbox [value]=\"'XXXX-' + account.last_four\" [readonly]=\"true\"\n    /></label>\n    @if (account.micro_deposit_verify_type === 'descriptor_code') {\n      <label\n        >Descriptor Code<ejs-textbox formControlName=\"descriptorCode\" placeholder=\"SM11AA\"\n      /></label>\n    } @else {\n      <label\n        >First micro-deposit (cents)<ejs-numerictextbox\n          formControlName=\"amount1\"\n          format=\"n0\"\n          [decimals]=\"0\"\n          [min]=\"1\"\n          [max]=\"99\"\n      /></label>\n      <label\n        >Second micro-deposit (cents)<ejs-numerictextbox\n          formControlName=\"amount2\"\n          format=\"n0\"\n          [decimals]=\"0\"\n          [min]=\"1\"\n          [max]=\"99\"\n      /></label>\n    }\n  }\n  <div class=\"individual-actions\">\n    <button\n      ejs-button\n      type=\"submit\"\n      class=\"btn custom-btn addstoreBtn py-2\"\n      [disabled]=\"busy() || disabled()\"\n    >\n      Verify Bank\n    </button>\n    <button ejs-button type=\"button\" class=\"btn custom-btn lightBtn py-2\" (click)=\"cancel()\">\n      Cancel\n    </button>\n  </div>\n</form>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(VerifyBankAccountComponent, { className: "VerifyBankAccountComponent", filePath: "src/app/features/individual/verify-bank-account.component.ts", lineNumber: 29 }); })();
