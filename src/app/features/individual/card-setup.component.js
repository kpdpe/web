import { Location } from '@angular/common';
import { Component, ViewChild, inject, signal, } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { loadStripe, } from '@stripe/stripe-js';
import { firstValueFrom } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { appEnvironment } from '../../core/config/app-environment';
import { IndividualService } from './individual.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-inputs";
const _c0 = ["numberHost"];
const _c1 = ["expiryHost"];
const _c2 = ["cvcHost"];
function CardSetupComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 4);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function CardSetupComponent_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 5);
    i0.ɵɵtext(1, "Please wait\u2026");
    i0.ɵɵelementEnd();
} }
function CardSetupComponent_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 7);
    i0.ɵɵtext(1, "Enter the cardholder name.");
    i0.ɵɵelementEnd();
} }
function CardSetupComponent_Conditional_24_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 13);
    i0.ɵɵlistener("click", function CardSetupComponent_Conditional_24_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.initialize()); });
    i0.ɵɵtext(1, "Retry");
    i0.ɵɵelementEnd();
} }
export class CardSetupComponent {
    numberHost;
    expiryHost;
    cvcHost;
    sessions = inject(AuthSessionService);
    individual = inject(IndividualService);
    router = inject(Router);
    location = inject(Location);
    route = inject(ActivatedRoute);
    form = inject(FormBuilder).nonNullable.group({
        name: ['', [Validators.required, Validators.pattern(/\S/)]],
    });
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    ready = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "ready" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    stripe = null;
    card;
    expiry;
    cvc;
    wallet = null;
    secret = '';
    active = true;
    confirmed;
    persistenceAttempted = false;
    setupAccountId = '';
    complete = { number: false, expiry: false, cvc: false };
    async ngAfterViewInit() {
        await this.initialize();
    }
    ngOnDestroy() {
        this.active = false;
        this.destroyFields();
    }
    destroyFields() {
        this.card?.destroy();
        this.expiry?.destroy();
        this.cvc?.destroy();
        this.card = undefined;
        this.expiry = undefined;
        this.cvc = undefined;
    }
    async initialize() {
        if (this.busy())
            return;
        this.busy.set(true);
        this.error.set('');
        this.ready.set(false);
        try {
            const session = this.sessions.session();
            if (!session)
                throw new Error('Please sign in to add a card.');
            this.setupAccountId = session.accountId;
            this.wallet = await firstValueFrom(this.individual.getWallet(session));
            if (!this.wallet?.['wallet_id'])
                throw new Error('Unable to load your wallet. Please retry.');
            const setup = await firstValueFrom(this.individual.getWalletSetup(session));
            this.secret = setup?.payload ? JSON.parse(setup.payload)?.card_client_secret || '' : '';
            if (!this.secret)
                throw new Error('Card setup is unavailable. Please retry.');
            this.stripe = await loadStripe(appEnvironment.stripePublishableKey);
            if (!this.stripe)
                throw new Error('Unable to load secure card entry. Please retry.');
            if (!this.active)
                return;
            if (session.accountId !== this.sessions.session()?.accountId) {
                throw new Error('Your signed-in account changed. Reopen Add Card before continuing.');
            }
            this.destroyFields();
            this.confirmed = undefined;
            this.persistenceAttempted = false;
            this.complete = { number: false, expiry: false, cvc: false };
            const elements = this.stripe.elements();
            const style = { base: { fontSize: '16px', color: '#142369' } };
            this.card = elements.create('cardNumber', {
                style,
                showIcon: true,
                placeholder: '1234 1234 1234 1234',
            });
            this.expiry = elements.create('cardExpiry', { style });
            this.cvc = elements.create('cardCvc', { style });
            this.card.on('change', (e) => {
                this.complete.number = e.complete;
                this.error.set(e.error?.message || '');
            });
            this.expiry.on('change', (e) => {
                this.complete.expiry = e.complete;
                this.error.set(e.error?.message || '');
            });
            this.cvc.on('change', (e) => {
                this.complete.cvc = e.complete;
                this.error.set(e.error?.message || '');
            });
            this.card.mount(this.numberHost.nativeElement);
            this.expiry.mount(this.expiryHost.nativeElement);
            this.cvc.mount(this.cvcHost.nativeElement);
            this.ready.set(true);
        }
        catch (error) {
            if (this.active)
                this.error.set(error instanceof Error ? error.message : 'Unable to initialize card entry.');
        }
        finally {
            if (this.active)
                this.busy.set(false);
        }
    }
    async save() {
        if (this.busy() || !this.ready() || !this.stripe || !this.card)
            return;
        this.form.markAllAsTouched();
        if (this.form.invalid)
            return;
        if (!this.confirmed && !Object.values(this.complete).every(Boolean)) {
            this.error.set('Complete the card number, expiration, and CVC.');
            return;
        }
        const session = this.sessions.session();
        if (!session || !this.wallet)
            return;
        if ((this.setupAccountId && this.setupAccountId !== session.accountId) ||
            (this.wallet['account_id'] && this.wallet['account_id'] !== session.accountId)) {
            this.error.set('Your wallet does not match the signed-in account. Reopen Add Card.');
            return;
        }
        this.busy.set(true);
        this.error.set('');
        try {
            if (!this.confirmed) {
                const result = await this.stripe.confirmCardSetup(this.secret, {
                    payment_method: {
                        card: this.card,
                        billing_details: { name: this.form.getRawValue().name.trim() },
                    },
                });
                if (result.error)
                    throw new Error(result.error.message || 'Card verification failed.');
                if (result.setupIntent?.status !== 'succeeded')
                    throw new Error('Card setup is incomplete. Please try again.');
                this.confirmed = result.setupIntent;
            }
            if (!this.active)
                return;
            const walletId = String(this.wallet['wallet_id']);
            if (session.accountId !== this.sessions.session()?.accountId) {
                throw new Error('Your signed-in account changed. Reopen Add Card before continuing.');
            }
            if (!this.confirmed.payment_method) {
                throw new Error('Card verification did not return a payment method. Reopen Add Card to retry.');
            }
            // A lost HTTP response may follow a successful database write. Reconcile
            // the provider payment-method ID before retrying wallet persistence.
            if (this.persistenceAttempted) {
                const wallet = await firstValueFrom(this.individual.getWallet(session));
                if (!wallet ||
                    String(wallet['wallet_id']) !== walletId ||
                    (wallet['account_id'] && wallet['account_id'] !== session.accountId)) {
                    throw new Error('Unable to verify whether the card was saved. Reload your wallet before retrying.');
                }
                if (session.accountId !== this.sessions.session()?.accountId) {
                    throw new Error('Your signed-in account changed. Reopen Add Card before continuing.');
                }
                const paymentMethod = typeof this.confirmed.payment_method === 'string'
                    ? this.confirmed.payment_method
                    : this.confirmed.payment_method.id;
                const cards = wallet['charge_cards'];
                if (Array.isArray(cards) &&
                    cards.some((card) => card['payment_method_id'] === paymentMethod)) {
                    this.cancel();
                    return;
                }
            }
            this.persistenceAttempted = true;
            const saved = await firstValueFrom(this.individual.addPaymentSource(walletId, {
                account_id: this.wallet['account_id'] || session.accountId,
                wallet_id: walletId,
                payment_method: 'charge_card',
                processor: 'stripe',
                payload: JSON.stringify(this.confirmed),
                signup: this.route.snapshot.queryParamMap.get('issignup') === 'true',
            }));
            if (!saved ||
                saved['success'] === false ||
                Number(saved['Status'] ?? saved['status']) >= 400 ||
                saved['errorMessage'] ||
                saved['errorType'])
                throw new Error('Unable to save the verified card. Please retry Setup Card.');
            if (this.active)
                this.cancel();
        }
        catch (error) {
            if (this.active)
                this.error.set(error instanceof Error ? error.message : 'Unable to save card.');
        }
        finally {
            if (this.active)
                this.busy.set(false);
        }
    }
    cancel() {
        const individual = ['individual', 'user'].includes(this.sessions.session()?.accountType.toLowerCase() || '');
        if (individual) {
            const query = this.route.snapshot.queryParamMap;
            const givingKind = query.get('givingKind');
            const selectedCampaign = query.get('qrcode_id');
            if (selectedCampaign && (givingKind === 'recurring' || givingKind === 'pledge')) {
                const commands = [
                    givingKind === 'pledge' ? '/individual/pledgedonation' : '/individual/recuringsetup',
                    selectedCampaign,
                ];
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
                /* No return context. */
            }
            if (campaignId) {
                void this.router.navigate(['/individual/recuringsetup', campaignId], {
                    queryParams: {
                        emailid: this.route.snapshot.queryParamMap.get('emailid'),
                        actionid: this.route.snapshot.queryParamMap.get('actionid'),
                    },
                });
                return;
            }
        }
        if (!individual && this.route.snapshot.queryParamMap.get('onboarding') === 'true') {
            void this.router.navigate(['/signup/stripe-verification'], {
                queryParams: { onboarding: true, ps: true },
                queryParamsHandling: 'merge',
            });
            return;
        }
        if (!individual) {
            this.location.back();
            return;
        }
        void this.router.navigateByUrl('/individualdashboard/settings');
    }
    static ɵfac = function CardSetupComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CardSetupComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CardSetupComponent, selectors: [["app-card-setup"]], viewQuery: function CardSetupComponent_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5)(_c1, 5)(_c2, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.numberHost = _t.first);
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.expiryHost = _t.first);
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.cvcHost = _t.first);
        } }, decls: 27, vars: 8, consts: [["numberHost", ""], ["expiryHost", ""], ["cvcHost", ""], [1, "individual-form-panel", "individual-wallet-form", 3, "ngSubmit", "formGroup"], ["role", "alert", 1, "e-error"], ["role", "status"], ["cssClass", "e-outline", "formControlName", "name", "placeholder", "Name on card", 3, "readonly"], [1, "e-error"], [1, "stripe-field"], [1, "individual-actions"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "disabled"], ["ejs-button", "", "type", "button"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", "py-2", 3, "click", "disabled"], ["ejs-button", "", "type", "button", 3, "click"]], template: function CardSetupComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "form", 3);
            i0.ɵɵlistener("ngSubmit", function CardSetupComponent_Template_form_ngSubmit_0_listener() { return ctx.save(); });
            i0.ɵɵelementStart(1, "h3");
            i0.ɵɵtext(2, "Card Information");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(3, CardSetupComponent_Conditional_3_Template, 2, 1, "p", 4);
            i0.ɵɵconditionalCreate(4, CardSetupComponent_Conditional_4_Template, 2, 0, "p", 5);
            i0.ɵɵelementStart(5, "label");
            i0.ɵɵtext(6, "Cardholder Name");
            i0.ɵɵelement(7, "ejs-textbox", 6);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(8, CardSetupComponent_Conditional_8_Template, 2, 0, "small", 7);
            i0.ɵɵelementStart(9, "label");
            i0.ɵɵtext(10, "Card Number ");
            i0.ɵɵelement(11, "div", 8, 0);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "label");
            i0.ɵɵtext(14, "Expiration ");
            i0.ɵɵelement(15, "div", 8, 1);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "label");
            i0.ɵɵtext(18, "CVC ");
            i0.ɵɵelement(19, "div", 8, 2);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "div", 9)(22, "button", 10);
            i0.ɵɵtext(23, " Setup Card ");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(24, CardSetupComponent_Conditional_24_Template, 2, 0, "button", 11);
            i0.ɵɵelementStart(25, "button", 12);
            i0.ɵɵlistener("click", function CardSetupComponent_Template_button_click_25_listener() { return ctx.cancel(); });
            i0.ɵɵtext(26, " Cancel ");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.error() ? 3 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.busy() ? 4 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("readonly", ctx.busy());
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.form.controls.name.touched && ctx.form.controls.name.invalid ? 8 : -1);
            i0.ɵɵadvance(14);
            i0.ɵɵproperty("disabled", ctx.busy() || !ctx.ready());
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(!ctx.ready() && !ctx.busy() ? 24 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.busy());
        } }, dependencies: [ReactiveFormsModule, i1.ɵNgNoValidate, i1.NgControlStatus, i1.NgControlStatusGroup, i1.FormGroupDirective, i1.FormControlName, ButtonModule, i2.ButtonComponent, TextBoxModule, i3.TextBoxComponent], styles: [".stripe-field[_ngcontent-%COMP%] {\n  min-height: 44px;\n  border: 1px solid #b8bfd0;\n  border-radius: 5px;\n  padding: 12px;\n  background: #fff;\n  margin-top: 8px;\n}\n.stripe-field.StripeElement--focus[_ngcontent-%COMP%] {\n  border-color: #542488;\n  box-shadow: 0 0 0 1px #542488;\n}\n.stripe-field.StripeElement--invalid[_ngcontent-%COMP%] {\n  border-color: #b42318;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CardSetupComponent, [{
        type: Component,
        args: [{ selector: 'app-card-setup', imports: [ReactiveFormsModule, ButtonModule, TextBoxModule], template: "<form class=\"individual-form-panel individual-wallet-form\" [formGroup]=\"form\" (ngSubmit)=\"save()\">\n  <h3>Card Information</h3>\n  @if (error()) {\n    <p class=\"e-error\" role=\"alert\">{{ error() }}</p>\n  }\n  @if (busy()) {\n    <p role=\"status\">Please wait\u2026</p>\n  }\n  <label\n    >Cardholder Name<ejs-textbox\n      cssClass=\"e-outline\"\n      formControlName=\"name\"\n      placeholder=\"Name on card\"\n      [readonly]=\"busy()\"\n  /></label>\n  @if (form.controls.name.touched && form.controls.name.invalid) {\n    <small class=\"e-error\">Enter the cardholder name.</small>\n  }\n  <label\n    >Card Number\n    <div #numberHost class=\"stripe-field\"></div\n  ></label>\n  <label\n    >Expiration\n    <div #expiryHost class=\"stripe-field\"></div\n  ></label>\n  <label\n    >CVC\n    <div #cvcHost class=\"stripe-field\"></div\n  ></label>\n  <div class=\"individual-actions\">\n    <button\n      ejs-button\n      type=\"submit\"\n      class=\"btn custom-btn addstoreBtn py-2\"\n      [disabled]=\"busy() || !ready()\"\n    >\n      Setup Card\n    </button>\n    @if (!ready() && !busy()) {\n      <button ejs-button type=\"button\" (click)=\"initialize()\">Retry</button>\n    }\n    <button\n      ejs-button\n      type=\"button\"\n      class=\"btn custom-btn lightBtn py-2\"\n      [disabled]=\"busy()\"\n      (click)=\"cancel()\"\n    >\n      Cancel\n    </button>\n  </div>\n</form>\n", styles: [".stripe-field {\n  min-height: 44px;\n  border: 1px solid #b8bfd0;\n  border-radius: 5px;\n  padding: 12px;\n  background: #fff;\n  margin-top: 8px;\n}\n.stripe-field.StripeElement--focus {\n  border-color: #542488;\n  box-shadow: 0 0 0 1px #542488;\n}\n.stripe-field.StripeElement--invalid {\n  border-color: #b42318;\n}\n"] }]
    }], null, { numberHost: [{
            type: ViewChild,
            args: ['numberHost']
        }], expiryHost: [{
            type: ViewChild,
            args: ['expiryHost']
        }], cvcHost: [{
            type: ViewChild,
            args: ['cvcHost']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CardSetupComponent, { className: "CardSetupComponent", filePath: "src/app/features/individual/card-setup.component.ts", lineNumber: 34 }); })();
