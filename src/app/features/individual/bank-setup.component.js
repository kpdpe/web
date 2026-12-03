import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { loadStripe } from '@stripe/stripe-js';
import { firstValueFrom } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { appEnvironment } from '../../core/config/app-environment';
import { IndividualService } from './individual.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-inputs";
import * as i3 from "@angular/forms";
function BankSetupComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 1);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function BankSetupComponent_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1, "Please wait\u2026");
    i0.ɵɵelementEnd();
} }
function BankSetupComponent_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 4);
    i0.ɵɵtext(1, "Name is required.");
    i0.ɵɵelementEnd();
} }
function BankSetupComponent_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 4);
    i0.ɵɵtext(1, "Enter a valid email address.");
    i0.ɵɵelementEnd();
} }
function BankSetupComponent_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Account Holder Type");
    i0.ɵɵelement(2, "ejs-textbox", 9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "label");
    i0.ɵɵtext(4, "Account Type");
    i0.ɵɵelement(5, "ejs-textbox", 9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "label");
    i0.ɵɵtext(7, "Bank Name");
    i0.ɵɵelement(8, "ejs-textbox", 9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "label");
    i0.ɵɵtext(10, "Account Number");
    i0.ɵɵelement(11, "ejs-textbox", 9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "label");
    i0.ɵɵtext(13, "Routing Number");
    i0.ɵɵelement(14, "ejs-textbox", 9);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("value", ctx_r0.bank()?.account_holder_type || "")("readonly", true);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("value", ctx_r0.bank()?.account_type || "")("readonly", true);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("value", ctx_r0.bank()?.bank_name || "")("readonly", true);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("value", "\u2022\u2022\u2022\u2022 " + (ctx_r0.bank()?.last4 || ""))("readonly", true);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("value", ctx_r0.bank()?.routing_number || "")("readonly", true);
} }
export class BankSetupComponent {
    sessions = inject(AuthSessionService);
    individual = inject(IndividualService);
    router = inject(Router);
    route = inject(ActivatedRoute);
    stripe = null;
    wallet = null;
    walletOwner = null;
    secret = '';
    active = true;
    saved = false;
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    step = signal(1, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "step" }] : /* istanbul ignore next */ []));
    bank = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "bank" }] : /* istanbul ignore next */ []));
    form = inject(FormBuilder).nonNullable.group({
        name: ['', [Validators.required, Validators.pattern(/\S/)]],
        email: ['', [Validators.required, Validators.email]],
    });
    async ngOnInit() {
        await this.initialize();
    }
    ngOnDestroy() {
        this.active = false;
    }
    async initialize() {
        this.busy.set(true);
        this.error.set('');
        try {
            const session = this.sessions.session();
            if (!session)
                throw new Error('Please sign in to add a bank account.');
            this.walletOwner = session;
            this.wallet = await firstValueFrom(this.individual.getWallet(session));
            this.requireCurrentAccount();
            if (!this.wallet?.['wallet_id'])
                throw new Error('Unable to load your wallet. Please try again.');
            const setup = await firstValueFrom(this.individual.getWalletSetup(session));
            this.requireCurrentAccount();
            const payload = setup?.payload ? JSON.parse(setup.payload) : null;
            this.secret = payload?.bank_client_secret || '';
            if (!this.secret)
                throw new Error('Unable to initialize bank setup. Please try again.');
            this.stripe = await loadStripe(appEnvironment.stripePublishableKey);
            this.requireCurrentAccount();
            if (!this.stripe)
                throw new Error('Unable to load bank verification. Please try again.');
        }
        catch (error) {
            this.showError(error);
        }
        finally {
            this.busy.set(false);
        }
    }
    async continue() {
        this.form.markAllAsTouched();
        if (this.busy() || this.form.invalid || !this.active)
            return;
        if (!this.stripe || !this.secret)
            await this.initialize();
        if (!this.stripe || !this.secret || !this.active)
            return;
        this.busy.set(true);
        this.error.set('');
        try {
            this.requireCurrentAccount();
            const result = this.step() === 2
                ? await this.stripe.confirmUsBankAccountSetup(this.secret)
                : await this.stripe.collectBankAccountForSetup({
                    clientSecret: this.secret,
                    params: {
                        payment_method_type: 'us_bank_account',
                        payment_method_data: { billing_details: this.form.getRawValue() },
                    },
                    expand: ['payment_method'],
                });
            if (!this.active)
                return;
            this.requireCurrentAccount();
            if (result.error)
                throw new Error(result.error.message || 'Bank verification failed. Please try again.');
            const intent = result.setupIntent;
            if (!intent || intent.status === 'requires_payment_method')
                throw new Error('Bank setup was canceled or incomplete. Please select a bank account to continue.');
            if (intent.status === 'requires_confirmation') {
                const method = intent.payment_method;
                this.bank.set(typeof method === 'object' ? method?.us_bank_account || null : null);
                this.step.set(2);
            }
            else if (intent.status === 'succeeded' ||
                intent.next_action?.type === 'verify_with_microdeposits') {
                await this.save(intent);
            }
            else {
                throw new Error('Bank verification is not complete. Please try again.');
            }
        }
        catch (error) {
            this.showError(error);
        }
        finally {
            this.busy.set(false);
        }
    }
    async save(intent) {
        const session = this.walletOwner;
        if (!session || !this.wallet || !this.active || this.saved)
            return;
        this.requireCurrentAccount();
        const walletId = String(this.wallet['wallet_id']);
        const response = await firstValueFrom(this.individual.addPaymentSource(walletId, {
            account_id: this.wallet['account_id'] || session.accountId || session.organizationId,
            wallet_id: walletId,
            payment_method: 'ach',
            payload: JSON.stringify(intent),
            signup: this.route.snapshot.queryParamMap.get('issignup') === 'true',
        }));
        if (!response)
            throw new Error('Unable to save your bank account. Please try again.');
        this.saved = true;
        if (!this.active)
            return;
        this.requireCurrentAccount();
        if (response['payment_method'] === 'ach' && response['payload']) {
            try {
                const bank = JSON.parse(String(response['payload']));
                await firstValueFrom(this.individual.updateDefaultPaymentSource(session, walletId, {
                    default_payment_source: {
                        wallet_id: walletId,
                        payment_method_id: bank.payment_method_id,
                        payment_source_type: 'ach',
                        payment_source_id: bank.bank_id,
                        status_state: bank.status_state,
                    },
                }));
            }
            catch {
                /* The bank is saved even if setting the default fails, as in Web. */
            }
        }
        if (!this.active)
            return;
        this.requireCurrentAccount();
        if (this.route.snapshot.queryParamMap.get('onboarding') === 'true') {
            this.active = false;
            void this.router.navigate(['/signup/stripe-verification'], {
                queryParams: { ...this.route.snapshot.queryParams, onboarding: 'true', ps: 'true' },
            });
        }
        else {
            this.cancel();
        }
    }
    cancel() {
        this.active = false;
        const session = this.sessions.session();
        if (['individual', 'user'].includes(session?.accountType.toLowerCase() || '')) {
            const query = this.route.snapshot.queryParamMap;
            const givingKind = query.get('givingKind');
            const selectedCampaign = query.get('qrcode_id');
            if (selectedCampaign && (givingKind === 'recurring' || givingKind === 'pledge')) {
                const commands = [givingKind === 'pledge' ? '/individual/pledgedonation' : '/individual/recuringsetup', selectedCampaign];
                const scheduleId = query.get('schedulePaymentId');
                if (scheduleId)
                    commands.push(scheduleId);
                void this.router.navigate(commands, {
                    queryParams: { emailid: query.get('emailid'), actionid: query.get('actionid') },
                });
                return;
            }
            let campaignId = '';
            try {
                campaignId =
                    JSON.parse(localStorage.getItem('whitelabelrecurringdata') || 'null')?.campaignId || '';
            }
            catch {
                /* No saved return context. */
            }
            if (campaignId) {
                void this.router.navigate(['/individual/recuringsetup', campaignId], {
                    queryParams: {
                        emailid: this.route.snapshot.queryParamMap.get('emailid'),
                        actionid: this.route.snapshot.queryParamMap.get('actionid'),
                    },
                });
            }
            else {
                void this.router.navigate(['/individualdashboard/settings']);
            }
        }
        else if (this.route.snapshot.queryParamMap.get('onboarding') === 'true') {
            // The onboarding page rechecks server status; cancellation is not completion.
            void this.router.navigate(['/signup/account-onboarding'], {
                queryParams: this.route.snapshot.queryParams,
            });
        }
        else {
            void this.router.navigate(['/paymentsources']);
        }
    }
    showError(error) {
        if (this.active)
            this.error.set(error instanceof Error ? error.message : 'Unable to complete bank setup. Please try again.');
    }
    requireCurrentAccount() {
        const current = this.sessions.session();
        const owner = this.walletOwner;
        if (!this.active ||
            !owner ||
            !current ||
            current.accountId !== owner.accountId ||
            current.organizationId !== owner.organizationId ||
            current.accountType !== owner.accountType ||
            current.token !== owner.token) {
            throw new Error('Your account changed. Reopen bank setup for the current account.');
        }
    }
    static ɵfac = function BankSetupComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || BankSetupComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: BankSetupComponent, selectors: [["app-bank-setup"]], decls: 19, vars: 10, consts: [[1, "individual-form-panel", "individual-wallet-form", 3, "ngSubmit", "formGroup"], ["role", "alert"], ["role", "status"], ["formControlName", "name", "placeholder", "Full Name", 3, "readonly"], [1, "e-error"], ["formControlName", "email", "placeholder", "Email address", 3, "readonly"], [1, "individual-actions"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "disabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", "py-2", 3, "click"], [3, "value", "readonly"]], template: function BankSetupComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "form", 0);
            i0.ɵɵlistener("ngSubmit", function BankSetupComponent_Template_form_ngSubmit_0_listener() { return ctx.continue(); });
            i0.ɵɵelementStart(1, "h3");
            i0.ɵɵtext(2, "Bank Account Information");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(3, BankSetupComponent_Conditional_3_Template, 2, 1, "p", 1);
            i0.ɵɵconditionalCreate(4, BankSetupComponent_Conditional_4_Template, 2, 0, "p", 2);
            i0.ɵɵelementStart(5, "label");
            i0.ɵɵtext(6, "Name");
            i0.ɵɵelement(7, "ejs-textbox", 3);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(8, BankSetupComponent_Conditional_8_Template, 2, 0, "small", 4);
            i0.ɵɵelementStart(9, "label");
            i0.ɵɵtext(10, "Email");
            i0.ɵɵelement(11, "ejs-textbox", 5);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(12, BankSetupComponent_Conditional_12_Template, 2, 0, "small", 4);
            i0.ɵɵconditionalCreate(13, BankSetupComponent_Conditional_13_Template, 15, 10);
            i0.ɵɵelementStart(14, "div", 6)(15, "button", 7);
            i0.ɵɵtext(16);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "button", 8);
            i0.ɵɵlistener("click", function BankSetupComponent_Template_button_click_17_listener() { return ctx.cancel(); });
            i0.ɵɵtext(18, " Cancel ");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.error() ? 3 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.busy() ? 4 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("readonly", ctx.step() === 2);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.form.controls.name.touched && ctx.form.controls.name.invalid ? 8 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("readonly", ctx.step() === 2);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.form.controls.email.touched && ctx.form.controls.email.invalid ? 12 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.step() === 2 ? 13 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.busy());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.step() === 2 ? "Confirm" : "Continue", " ");
        } }, dependencies: [ButtonModule, i1.ButtonComponent, TextBoxModule, i2.TextBoxComponent, ReactiveFormsModule, i3.ɵNgNoValidate, i3.NgControlStatus, i3.NgControlStatusGroup, i3.FormGroupDirective, i3.FormControlName], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(BankSetupComponent, [{
        type: Component,
        args: [{ selector: 'app-bank-setup', imports: [ButtonModule, TextBoxModule, ReactiveFormsModule], template: "<form\n  class=\"individual-form-panel individual-wallet-form\"\n  [formGroup]=\"form\"\n  (ngSubmit)=\"continue()\"\n>\n  <h3>Bank Account Information</h3>\n  @if (error()) {\n    <p role=\"alert\">{{ error() }}</p>\n  }\n  @if (busy()) {\n    <p role=\"status\">Please wait\u2026</p>\n  }\n  <label\n    >Name<ejs-textbox formControlName=\"name\" [readonly]=\"step() === 2\" placeholder=\"Full Name\"\n  /></label>\n  @if (form.controls.name.touched && form.controls.name.invalid) {\n    <small class=\"e-error\">Name is required.</small>\n  }\n  <label\n    >Email<ejs-textbox\n      formControlName=\"email\"\n      [readonly]=\"step() === 2\"\n      placeholder=\"Email address\"\n  /></label>\n  @if (form.controls.email.touched && form.controls.email.invalid) {\n    <small class=\"e-error\">Enter a valid email address.</small>\n  }\n  @if (step() === 2) {\n    <label\n      >Account Holder Type<ejs-textbox\n        [value]=\"bank()?.account_holder_type || ''\"\n        [readonly]=\"true\"\n    /></label>\n    <label\n      >Account Type<ejs-textbox [value]=\"bank()?.account_type || ''\" [readonly]=\"true\"\n    /></label>\n    <label>Bank Name<ejs-textbox [value]=\"bank()?.bank_name || ''\" [readonly]=\"true\" /></label>\n    <label\n      >Account Number<ejs-textbox [value]=\"'\u2022\u2022\u2022\u2022 ' + (bank()?.last4 || '')\" [readonly]=\"true\"\n    /></label>\n    <label\n      >Routing Number<ejs-textbox [value]=\"bank()?.routing_number || ''\" [readonly]=\"true\"\n    /></label>\n  }\n  <div class=\"individual-actions\">\n    <button ejs-button type=\"submit\" [disabled]=\"busy()\" class=\"btn custom-btn addstoreBtn py-2\">\n      {{ step() === 2 ? 'Confirm' : 'Continue' }}\n    </button>\n    <button ejs-button type=\"button\" (click)=\"cancel()\" class=\"btn custom-btn lightBtn py-2\">\n      Cancel\n    </button>\n  </div>\n</form>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(BankSetupComponent, { className: "BankSetupComponent", filePath: "src/app/features/individual/bank-setup.component.ts", lineNumber: 18 }); })();
