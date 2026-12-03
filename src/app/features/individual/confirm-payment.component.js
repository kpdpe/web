import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { loadStripe } from '@stripe/stripe-js';
import { firstValueFrom } from 'rxjs';
import { appEnvironment } from '../../core/config/app-environment';
import { IndividualService } from './individual.service';
import * as i0 from "@angular/core";
function ConfirmPaymentComponent_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "h1");
    i0.ɵɵtext(1, "Confirming your payment");
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(2, "p", 3);
    i0.ɵɵtext(3, "Please wait\u2026");
    i0.ɵɵdomElementEnd();
} }
function ConfirmPaymentComponent_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "div", 1)(1, "div", 4)(2, "div", 5);
    i0.ɵɵtext(3, "\u2713");
    i0.ɵɵdomElementEnd()();
    i0.ɵɵdomElementStart(4, "div", 6)(5, "h1");
    i0.ɵɵtext(6, "Success");
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(7, "p");
    i0.ɵɵtext(8, "We have processed your payment successfully.");
    i0.ɵɵdomElement(9, "br");
    i0.ɵɵtext(10, "Thank you!");
    i0.ɵɵdomElementEnd()()();
} }
function ConfirmPaymentComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "div", 2)(1, "div", 7)(2, "div", 8);
    i0.ɵɵtext(3, "\u2715");
    i0.ɵɵdomElementEnd()();
    i0.ɵɵdomElementStart(4, "div", 6)(5, "h1");
    i0.ɵɵtext(6, "Unable to confirm payment");
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(7, "p", 9);
    i0.ɵɵtext(8);
    i0.ɵɵdomElementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
export class ConfirmPaymentComponent {
    route = inject(ActivatedRoute);
    individual = inject(IndividualService);
    active = true;
    busy = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    success = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "success" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    async ngOnInit() {
        const params = this.route.snapshot.paramMap;
        const intentId = params.get('intentid') ?? params.get('intentId');
        const secret = params.get('intentsecretkey');
        const transactionId = this.route.snapshot.queryParamMap.get('transactionid');
        try {
            if (!intentId || !secret || !transactionId)
                throw new Error('This payment confirmation link is incomplete.');
            const stripe = await loadStripe(appEnvironment.stripePublishableKey);
            if (!stripe)
                throw new Error('Unable to load payment confirmation.');
            if (!this.active)
                return;
            const result = await stripe.retrievePaymentIntent(secret);
            if (!this.active)
                return;
            if (result.error || !result.paymentIntent)
                throw new Error(result.error?.message || 'Unable to retrieve this payment.');
            if (result.paymentIntent.id !== intentId)
                throw new Error('This payment confirmation link does not match the payment.');
            const status = String(result.paymentIntent.status);
            if (status === 'succeeded') {
                this.success.set(true);
                return;
            }
            if (status === 'requires_action' || status === 'requires_source_action') {
                const action = await stripe.handleCardAction(secret);
                if (!this.active)
                    return;
                if (action.error)
                    throw new Error(action.error.message || 'Payment authentication was not completed.');
            }
            else if (status !== 'requires_confirmation') {
                throw new Error(status === 'processing'
                    ? 'Your payment is still processing. Please check its status later.'
                    : 'This payment could not be confirmed.');
            }
            if (!this.active)
                return;
            const response = await firstValueFrom(this.individual.confirmPayment(transactionId, intentId));
            if (!this.active)
                return;
            if (response.status !== 'succeeded')
                throw new Error('This payment could not be confirmed.');
            this.success.set(true);
        }
        catch (error) {
            if (this.active)
                this.error.set(error instanceof Error ? error.message : 'Unable to confirm this payment.');
        }
        finally {
            if (this.active)
                this.busy.set(false);
        }
    }
    ngOnDestroy() {
        this.active = false;
    }
    static ɵfac = function ConfirmPaymentComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ConfirmPaymentComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ConfirmPaymentComponent, selectors: [["app-confirm-payment"]], decls: 4, vars: 1, consts: [["aria-live", "polite", 1, "container", "payment-confirmation"], [1, "payment", "success"], [1, "payment", "failed"], ["role", "status"], [1, "payment_header", "success"], ["aria-hidden", "true", 1, "success_check"], [1, "content"], [1, "payment_header", "failed"], ["aria-hidden", "true", 1, "failed_cross"], ["role", "alert"]], template: function ConfirmPaymentComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "section", 0);
            i0.ɵɵconditionalCreate(1, ConfirmPaymentComponent_Conditional_1_Template, 4, 0)(2, ConfirmPaymentComponent_Conditional_2_Template, 11, 0, "div", 1)(3, ConfirmPaymentComponent_Conditional_3_Template, 9, 1, "div", 2);
            i0.ɵɵdomElementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.busy() ? 1 : ctx.success() ? 2 : 3);
        } }, styles: [".payment-confirmation[_ngcontent-%COMP%] {\n  padding: 3rem 1rem;\n}\n.payment[_ngcontent-%COMP%] {\n  max-width: 570px;\n  min-height: 280px;\n  margin: 0 auto;\n  border-radius: 20px;\n  background: #fff;\n}\n.payment.failed[_ngcontent-%COMP%] {\n  border: 1px solid #d14545;\n}\n.payment.success[_ngcontent-%COMP%] {\n  border: 1px solid #9abc66;\n}\n.payment_header[_ngcontent-%COMP%] {\n  padding: 20px;\n  border-radius: 20px 20px 0 0;\n}\n.payment_header.failed[_ngcontent-%COMP%] {\n  background: #d14545;\n}\n.payment_header.success[_ngcontent-%COMP%] {\n  background: #9abc66;\n}\n.success_check[_ngcontent-%COMP%], \n.failed_cross[_ngcontent-%COMP%] {\n  border-radius: 50%;\n  height: 50px;\n  width: 50px;\n  margin: 0 auto;\n  background: #f8faf5;\n  font-size: 42px;\n  line-height: 50px;\n  text-align: center;\n}\n.success_check[_ngcontent-%COMP%] {\n  color: #9abc66;\n}\n.failed_cross[_ngcontent-%COMP%] {\n  color: #d14545;\n}\n.content[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 1.5rem 1rem;\n  overflow-wrap: anywhere;\n}\n.content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 25px;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ConfirmPaymentComponent, [{
        type: Component,
        args: [{ selector: 'app-confirm-payment', template: "<section class=\"container payment-confirmation\" aria-live=\"polite\">\n  @if (busy()) {\n    <h1>Confirming your payment</h1>\n    <p role=\"status\">Please wait\u2026</p>\n  } @else if (success()) {\n    <div class=\"payment success\">\n      <div class=\"payment_header success\">\n        <div class=\"success_check\" aria-hidden=\"true\">\u2713</div>\n      </div>\n      <div class=\"content\">\n        <h1>Success</h1>\n        <p>We have processed your payment successfully.<br />Thank you!</p>\n      </div>\n    </div>\n  } @else {\n    <div class=\"payment failed\">\n      <div class=\"payment_header failed\"><div class=\"failed_cross\" aria-hidden=\"true\">\u2715</div></div>\n      <div class=\"content\">\n        <h1>Unable to confirm payment</h1>\n        <p role=\"alert\">{{ error() }}</p>\n      </div>\n    </div>\n  }\n</section>\n", styles: [".payment-confirmation {\n  padding: 3rem 1rem;\n}\n.payment {\n  max-width: 570px;\n  min-height: 280px;\n  margin: 0 auto;\n  border-radius: 20px;\n  background: #fff;\n}\n.payment.failed {\n  border: 1px solid #d14545;\n}\n.payment.success {\n  border: 1px solid #9abc66;\n}\n.payment_header {\n  padding: 20px;\n  border-radius: 20px 20px 0 0;\n}\n.payment_header.failed {\n  background: #d14545;\n}\n.payment_header.success {\n  background: #9abc66;\n}\n.success_check,\n.failed_cross {\n  border-radius: 50%;\n  height: 50px;\n  width: 50px;\n  margin: 0 auto;\n  background: #f8faf5;\n  font-size: 42px;\n  line-height: 50px;\n  text-align: center;\n}\n.success_check {\n  color: #9abc66;\n}\n.failed_cross {\n  color: #d14545;\n}\n.content {\n  text-align: center;\n  padding: 1.5rem 1rem;\n  overflow-wrap: anywhere;\n}\n.content h1 {\n  font-size: 25px;\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ConfirmPaymentComponent, { className: "ConfirmPaymentComponent", filePath: "src/app/features/individual/confirm-payment.component.ts", lineNumber: 13 }); })();
