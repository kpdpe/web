import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/auth/auth.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-inputs";
const _c0 = () => ({ "aria-label": "Verification code", "aria-describedby": "verification-help verification-status", autocomplete: "one-time-code" });
function EmailVerificationComponent_Conditional_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 15);
    i0.ɵɵtext(1, "A verification code is required.");
    i0.ɵɵelementEnd();
} }
function EmailVerificationComponent_Conditional_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 15);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.errorMessage());
} }
export class EmailVerificationComponent {
    auth = inject(AuthService);
    sessions = inject(AuthSessionService);
    router = inject(Router);
    route = inject(ActivatedRoute);
    destroyRef = inject(DestroyRef);
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    errorMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
    statusMessage = signal('Enter the verification code sent to your email address.', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    form = inject(FormBuilder).nonNullable.group({
        code: ['', [Validators.required, Validators.pattern(/\S/)]],
    });
    verify() {
        this.form.markAllAsTouched();
        if (this.busy() || this.form.invalid)
            return;
        const pending = this.auth.pendingEmailVerification();
        const session = this.sessions.session();
        const accountId = pending?.accountId || session?.accountId;
        if (!accountId) {
            this.errorMessage.set('Your verification context is missing. Return to signup or sign in to recover your account.');
            return;
        }
        this.busy.set(true);
        this.errorMessage.set('');
        this.auth
            .verifyEmail(accountId, this.form.controls.code.value.trim())
            .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.busy.set(false)))
            .subscribe({
            next: () => {
                const currentPending = this.auth.pendingEmailVerification();
                const currentSession = this.sessions.session();
                if ((currentPending?.accountId || currentSession?.accountId) !== accountId) {
                    this.errorMessage.set('Your account changed. Reopen verification for the current account.');
                    return;
                }
                this.auth.clearPendingEmailVerification();
                this.form.reset();
                this.statusMessage.set('Your email is verified.');
                const accountType = pending?.accountType || session?.accountType;
                const requestedReturn = this.route.snapshot.queryParamMap.get('returnUrl');
                const safeReturn = requestedReturn?.startsWith('/') &&
                    !requestedReturn.startsWith('//') &&
                    !requestedReturn.includes('\\') &&
                    !/[\r\n]/.test(requestedReturn)
                    ? requestedReturn
                    : null;
                const destination = safeReturn ||
                    (accountType === 'organization'
                        ? '/signup/account-onboarding'
                        : '/individualdashboard');
                // Email verification is not authentication. Never fabricate a token or session.
                if (currentSession?.accountId === accountId) {
                    if (safeReturn) {
                        void this.router.navigateByUrl(safeReturn);
                        return;
                    }
                    void this.router.navigate([destination], {
                        queryParams: this.route.snapshot.queryParams,
                    });
                }
                else {
                    const returnUrl = safeReturn ||
                        this.router
                            .createUrlTree([destination], { queryParams: this.route.snapshot.queryParams })
                            .toString();
                    void this.router.navigate(['/auth/login'], { queryParams: { returnUrl } });
                }
            },
            error: () => this.errorMessage.set('Unable to verify that code. Check the latest email and try again.'),
        });
    }
    resend() {
        if (this.busy())
            return;
        const accountId = this.auth.pendingEmailVerification()?.accountId || this.sessions.session()?.accountId;
        const username = this.route.snapshot.queryParamMap.get('username')?.trim();
        if (!accountId && !username) {
            this.errorMessage.set('Return to signup or sign in to recover your verification context.');
            return;
        }
        this.busy.set(true);
        this.errorMessage.set('');
        const request = username
            ? this.auth.sendPendingEmailVerification(username)
            : this.auth.resendEmailVerification(accountId);
        request
            .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.busy.set(false)))
            .subscribe({
            next: () => this.statusMessage.set('A new verification code has been requested. Check your email.'),
            error: () => this.errorMessage.set('Unable to resend the code. Please try again.'),
        });
    }
    static ɵfac = function EmailVerificationComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || EmailVerificationComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: EmailVerificationComponent, selectors: [["app-newui-otp"]], hostAttrs: [1, "web-source-page"], decls: 37, vars: 10, consts: [[1, "email-verification-page", "platform-page"], [1, "platform-onboarding-banner"], [1, "container-new"], [1, "light-text"], [1, "email-verification-subtitle"], [1, "email-verification-workspace"], ["aria-labelledby", "verification-heading", 1, "platform-panel", "email-verification-card"], ["aria-hidden", "true", 1, "bi", "bi-envelope-check", "email-verification-icon"], ["id", "verification-heading"], ["id", "verification-status", "role", "status", "aria-live", "polite"], [3, "ngSubmit", "formGroup"], [1, "email-verification-field"], ["for", "verification-code"], ["id", "verification-code", "formControlName", "code", "placeholder", "Enter your code", 3, "htmlAttributes"], ["id", "verification-help", 1, "email-verification-help"], ["role", "alert", 1, "e-error"], ["ejs-button", "", "type", "submit", 1, "email-verification-submit", 3, "disabled"], [1, "email-verification-resend"], ["ejs-button", "", "type", "button", 1, "email-verification-resend-button", 3, "click", "disabled"], [1, "email-verification-help"], ["routerLink", "/auth/login", 1, "email-verification-signin"], ["aria-hidden", "true", 1, "bi", "bi-arrow-left"]], template: function EmailVerificationComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "section", 1)(2, "div", 2)(3, "h1");
            i0.ɵɵtext(4, "Email ");
            i0.ɵɵelementStart(5, "span", 3);
            i0.ɵɵtext(6, "Verification");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "p", 4);
            i0.ɵɵtext(8, "One quick step to confirm your email address.");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(9, "div", 5)(10, "section", 6);
            i0.ɵɵelement(11, "i", 7);
            i0.ɵɵelementStart(12, "h2", 8);
            i0.ɵɵtext(13, "Check your inbox");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "p", 9);
            i0.ɵɵtext(15);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "form", 10);
            i0.ɵɵlistener("ngSubmit", function EmailVerificationComponent_Template_form_ngSubmit_16_listener() { return ctx.verify(); });
            i0.ɵɵelementStart(17, "div", 11)(18, "label", 12);
            i0.ɵɵtext(19, "Verification code");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(20, "ejs-textbox", 13);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(21, "p", 14);
            i0.ɵɵtext(22, "Use the code from your most recent email.");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(23, EmailVerificationComponent_Conditional_23_Template, 2, 0, "p", 15);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(24, EmailVerificationComponent_Conditional_24_Template, 2, 1, "p", 15);
            i0.ɵɵelementStart(25, "button", 16);
            i0.ɵɵtext(26);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(27, "div", 17)(28, "span");
            i0.ɵɵtext(29, "Didn't receive a code?");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "button", 18);
            i0.ɵɵlistener("click", function EmailVerificationComponent_Template_button_click_30_listener() { return ctx.resend(); });
            i0.ɵɵtext(31, " Resend code ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(32, "p", 19);
            i0.ɵɵtext(33, "Check your spam or junk folder, too.");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(34, "a", 20);
            i0.ɵɵelement(35, "i", 21);
            i0.ɵɵtext(36, " Return to sign in ");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(15);
            i0.ɵɵtextInterpolate(ctx.statusMessage());
            i0.ɵɵadvance();
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵattribute("aria-busy", ctx.busy());
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(9, _c0));
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.form.controls.code.touched && ctx.form.controls.code.invalid ? 23 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.errorMessage() ? 24 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.busy() || ctx.form.invalid);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.busy() ? "Please wait\u2026" : "Verify email", " ");
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("disabled", ctx.busy());
        } }, dependencies: [ReactiveFormsModule, i1.ɵNgNoValidate, i1.NgControlStatus, i1.NgControlStatusGroup, i1.FormGroupDirective, i1.FormControlName, RouterLink, ButtonModule, i2.ButtonComponent, TextBoxModule, i3.TextBoxComponent], styles: ["[_nghost-%COMP%] { display: block; }"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(EmailVerificationComponent, [{
        type: Component,
        args: [{ selector: 'app-newui-otp', imports: [ReactiveFormsModule, RouterLink, ButtonModule, TextBoxModule], host: { class: 'web-source-page' }, template: "<div class=\"email-verification-page platform-page\">\n  <section class=\"platform-onboarding-banner\">\n    <div class=\"container-new\">\n      <h1>Email <span class=\"light-text\">Verification</span></h1>\n      <p class=\"email-verification-subtitle\">One quick step to confirm your email address.</p>\n    </div>\n  </section>\n  <div class=\"email-verification-workspace\">\n    <section class=\"platform-panel email-verification-card\" aria-labelledby=\"verification-heading\">\n      <i class=\"bi bi-envelope-check email-verification-icon\" aria-hidden=\"true\"></i>\n      <h2 id=\"verification-heading\">Check your inbox</h2>\n      <p id=\"verification-status\" role=\"status\" aria-live=\"polite\">{{ statusMessage() }}</p>\n      <form [formGroup]=\"form\" (ngSubmit)=\"verify()\" [attr.aria-busy]=\"busy()\">\n        <div class=\"email-verification-field\">\n          <label for=\"verification-code\">Verification code</label>\n          <ejs-textbox\n            id=\"verification-code\"\n            formControlName=\"code\"\n            placeholder=\"Enter your code\"\n            [htmlAttributes]=\"{\n              'aria-label': 'Verification code',\n              'aria-describedby': 'verification-help verification-status',\n              autocomplete: 'one-time-code',\n            }\"\n          />\n          <p id=\"verification-help\" class=\"email-verification-help\">Use the code from your most recent email.</p>\n          @if (form.controls.code.touched && form.controls.code.invalid) {\n            <p class=\"e-error\" role=\"alert\">A verification code is required.</p>\n          }\n        </div>\n        @if (errorMessage()) {\n          <p class=\"e-error\" role=\"alert\">{{ errorMessage() }}</p>\n        }\n        <button\n          ejs-button\n          type=\"submit\"\n          class=\"email-verification-submit\"\n          [disabled]=\"busy() || form.invalid\"\n        >\n          {{ busy() ? 'Please wait\u2026' : 'Verify email' }}\n        </button>\n        <div class=\"email-verification-resend\">\n          <span>Didn't receive a code?</span>\n          <button ejs-button type=\"button\" class=\"email-verification-resend-button\" [disabled]=\"busy()\" (click)=\"resend()\">\n            Resend code\n          </button>\n        </div>\n        <p class=\"email-verification-help\">Check your spam or junk folder, too.</p>\n      </form>\n    </section>\n    <a routerLink=\"/auth/login\" class=\"email-verification-signin\">\n      <i class=\"bi bi-arrow-left\" aria-hidden=\"true\"></i> Return to sign in\n    </a>\n  </div>\n</div>\n", styles: [":host { display: block; }\r\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(EmailVerificationComponent, { className: "EmailVerificationComponent", filePath: "src/app/features/auth/email-verification.component.ts", lineNumber: 18 }); })();
