import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService, LoginChallengeError } from '../../core/auth/auth.service';
import { QueryParamPreservationService } from '../../core/query-params/query-param-preservation.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-inputs";
import * as i3 from "@syncfusion/ej2-angular-buttons";
const _c0 = () => ({ "aria-label": "Username" });
const _c1 = () => ({ "aria-label": "Password" });
const _c2 = () => ({ "aria-label": "Verification code", inputmode: "numeric", pattern: "[0-9]{6}", "aria-describedby": "mfa-code-help" });
const _c3 = () => ({ "aria-label": "New password" });
const _c4 = () => ({ "aria-label": "Confirm new password" });
function LoginPage_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, " Username ");
    i0.ɵɵelement(2, "ejs-textbox", 16);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "label");
    i0.ɵɵtext(4, " Password ");
    i0.ɵɵelementStart(5, "span", 17);
    i0.ɵɵelement(6, "ejs-textbox", 18, 0);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(8, "button", 19);
    i0.ɵɵlistener("click", function LoginPage_Conditional_9_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r1); const passwordInput_r2 = i0.ɵɵreference(7); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.togglePasswordVisibility(passwordInput_r2)); });
    i0.ɵɵelement(9, "span", 20);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(7, _c0));
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(8, _c1))("type", ctx_r2.showPassword ? "text" : "password");
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵattribute("aria-pressed", ctx_r2.showPassword)("aria-label", ctx_r2.showPassword ? "Hide password" : "Show password");
    i0.ɵɵadvance();
    i0.ɵɵclassMap(ctx_r2.showPassword ? "bi bi-eye-fill" : "bi bi-eye-slash-fill");
} }
function LoginPage_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h2");
    i0.ɵɵtext(1, "Verify your identity");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "p", 21);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "label");
    i0.ɵɵtext(5, " Verification code ");
    i0.ɵɵelement(6, "ejs-textbox", 22);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r2.mfaInstructions);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(2, _c2));
    i0.ɵɵcontrol();
} }
function LoginPage_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "small", 23);
    i0.ɵɵtext(1, "Enter all six digits, including any leading zeros.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 24);
    i0.ɵɵlistener("click", function LoginPage_Conditional_11_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r4); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.restartLogin()); });
    i0.ɵɵtext(3, " Back to login ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r2.isSubmitting);
} }
function LoginPage_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, " New password ");
    i0.ɵɵelement(2, "ejs-textbox", 25);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "label");
    i0.ɵɵtext(4, " Confirm new password ");
    i0.ɵɵelement(5, "ejs-textbox", 26);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(2, _c3));
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(3, _c4));
    i0.ɵɵcontrol();
} }
function LoginPage_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 6);
    i0.ɵɵtext(1, "Enter your username and password to continue.");
    i0.ɵɵelementEnd();
} }
function LoginPage_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 7);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.errorMessage);
} }
function LoginPage_Conditional_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.successMessage);
} }
export class LoginPage {
    changeDetector = inject(ChangeDetectorRef);
    formBuilder = inject(FormBuilder);
    auth = inject(AuthService);
    router = inject(Router);
    route = inject(ActivatedRoute);
    query = inject(QueryParamPreservationService);
    submitted = false;
    isSubmitting = false;
    showPassword = false;
    togglePasswordVisibility(input) {
        this.showPassword = !this.showPassword;
        input.type = this.showPassword ? 'text' : 'password';
        input.dataBind();
    }
    errorMessage = '';
    successMessage = '';
    challengeMode = 'password';
    challenge = null;
    loginForm = this.formBuilder.nonNullable.group({
        username: ['', Validators.required],
        password: ['', Validators.required],
        otpCode: [''],
        newPassword: [''],
        confirmPassword: [''],
    });
    onSubmit() {
        if (this.isSubmitting)
            return;
        this.submitted = true;
        this.errorMessage = '';
        this.successMessage = '';
        this.loginForm.markAllAsTouched();
        if (!this.isCurrentStepValid()) {
            return;
        }
        this.isSubmitting = true;
        const rawValue = this.loginForm.getRawValue();
        if (this.challengeMode === 'mfa') {
            this.auth
                .verifyMfa({
                username: rawValue.username,
                accountId: this.stringChallengeValue('account_id'),
                code: rawValue.otpCode,
                accessToken: this.stringChallengeValue('access_token'),
                session: this.stringChallengeValue('session'),
                mfaType: this.stringChallengeValue('mfa_type'),
            })
                .pipe(finalize(() => {
                this.isSubmitting = false;
                this.changeDetector.markForCheck();
            }))
                .subscribe({
                next: (session) => this.completeLogin(session),
                error: (error) => {
                    this.loginForm.controls.otpCode.reset();
                    if (error instanceof LoginChallengeError)
                        this.handleLoginError(error);
                    else
                        this.errorMessage =
                            'We could not verify that code. Try the latest code, or go back to login to start a new verification session.';
                },
            });
            return;
        }
        if (this.challengeMode === 'new-password') {
            if (rawValue.newPassword !== rawValue.confirmPassword) {
                this.isSubmitting = false;
                this.errorMessage = 'The new passwords do not match.';
                return;
            }
            this.auth
                .login({
                username: rawValue.username,
                password: rawValue.password,
                newPassword: rawValue.newPassword,
                session: this.stringChallengeValue('session'),
            })
                .pipe(finalize(() => {
                this.isSubmitting = false;
                this.changeDetector.markForCheck();
            }))
                .subscribe({
                next: (session) => this.completeLogin(session),
                error: (error) => this.handleLoginError(error),
            });
            return;
        }
        this.auth
            .login(rawValue)
            .pipe(finalize(() => {
            this.isSubmitting = false;
            this.changeDetector.markForCheck();
        }))
            .subscribe({
            next: (session) => this.completeLogin(session),
            error: (error) => this.handleLoginError(error),
        });
    }
    get mfaInstructions() {
        const type = this.stringChallengeValue('mfa_type').toUpperCase();
        if (type.includes('SMS'))
            return 'Enter the 6-digit verification code sent to your registered phone by SMS.';
        if (type.includes('SOFTWARE_TOKEN') || type.includes('TOTP'))
            return 'Enter the current 6-digit code from your authenticator app.';
        return 'Enter the 6-digit code from your configured authenticator app or SMS verification.';
    }
    restartLogin() {
        if (this.isSubmitting)
            return;
        this.challenge = null;
        this.challengeMode = 'password';
        this.loginForm.patchValue({ password: '', otpCode: '', newPassword: '', confirmPassword: '' });
        this.submitted = false;
        this.errorMessage = '';
        this.successMessage = '';
    }
    get submitLabel() {
        if (this.isSubmitting) {
            return this.challengeMode === 'mfa' ? 'Verifying...' : 'Signing in...';
        }
        if (this.challengeMode === 'mfa') {
            return 'Verify Code';
        }
        if (this.challengeMode === 'new-password') {
            return 'Update Password';
        }
        return 'Login';
    }
    completeLogin(session) {
        this.successMessage = 'You are signed in.';
        const accountType = session.accountType.toLowerCase();
        const destination = this.returnUrl === '/dashboard' && (accountType === 'user' || accountType === 'individual')
            ? '/individualdashboard'
            : this.returnUrl;
        void this.router.navigateByUrl(destination);
    }
    handleLoginError(error) {
        if (error instanceof LoginChallengeError) {
            this.challengeMode = error.challengeType === 'mfa' ? 'mfa' : 'new-password';
            this.challenge = error.challenge;
            this.loginForm.controls.otpCode.reset();
            this.errorMessage =
                error.challengeType === 'mfa'
                    ? ''
                    : 'This account requires a new password before continuing.';
            return;
        }
        this.errorMessage = 'We could not sign you in. Please check your username and password.';
    }
    isCurrentStepValid() {
        const rawValue = this.loginForm.getRawValue();
        if (!rawValue.username || !rawValue.password) {
            this.loginForm.markAllAsTouched();
            return false;
        }
        if (this.challengeMode === 'mfa' && !/^\d{6}$/.test(rawValue.otpCode)) {
            this.errorMessage = 'Enter the 6-digit verification code.';
            return false;
        }
        if (this.challengeMode === 'new-password') {
            if (!rawValue.newPassword || !rawValue.confirmPassword) {
                this.errorMessage = 'Enter and confirm your new password.';
                return false;
            }
            if (rawValue.newPassword !== rawValue.confirmPassword) {
                this.errorMessage = 'The new passwords do not match.';
                return false;
            }
        }
        return true;
    }
    stringChallengeValue(key) {
        const value = this.challenge?.[key];
        return typeof value === 'string'
            ? value
            : value === null || value === undefined
                ? ''
                : String(value);
    }
    get returnUrl() {
        const value = this.route.snapshot.queryParamMap.get('returnUrl');
        return value?.startsWith('/') && !value.startsWith('//') ? value : '/dashboard';
    }
    static ɵfac = function LoginPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || LoginPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: LoginPage, selectors: [["app-login-page"]], decls: 32, vars: 14, consts: [["passwordInput", ""], [1, "auth-hero"], [1, "eyebrow"], [1, "lede"], [1, "section-block", "auth-layout"], [1, "signup-form", "auth-card", 3, "ngSubmit", "formGroup"], [1, "form-error"], ["role", "alert", 1, "form-error"], [1, "form-success"], ["ejs-button", "", "type", "submit", 1, "button", "login-submit", 3, "disabled"], [1, "auth-secondary-links"], ["routerLink", "/auth/forgotusername", 3, "queryParams"], ["routerLink", "/auth/forgotpassword", 3, "queryParams"], ["routerLink", "/register", 3, "queryParams"], [1, "auth-support-card"], ["routerLink", "/contact", 1, "button", "secondary", 3, "queryParams"], ["formControlName", "username", "autocomplete", "username", "placeholder", "Username", 3, "htmlAttributes"], [1, "auth-password-field"], ["formControlName", "password", "autocomplete", "current-password", "placeholder", "Password", 3, "htmlAttributes", "type"], ["ejs-button", "", "type", "button", 1, "auth-password-toggle", 3, "click"], ["aria-hidden", "true"], ["role", "status"], ["formControlName", "otpCode", "autocomplete", "one-time-code", "maxlength", "6", "placeholder", "6-digit code", 3, "htmlAttributes"], ["id", "mfa-code-help"], ["ejs-button", "", "type", "button", 1, "button", "secondary", 3, "click", "disabled"], ["formControlName", "newPassword", "type", "password", "autocomplete", "new-password", "placeholder", "New password", 3, "htmlAttributes"], ["formControlName", "confirmPassword", "type", "password", "autocomplete", "new-password", "placeholder", "Confirm new password", 3, "htmlAttributes"]], template: function LoginPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 1)(1, "p", 2);
            i0.ɵɵtext(2, "Login");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "h1");
            i0.ɵɵtext(4, "Sign in to GiveAnywhere.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p", 3);
            i0.ɵɵtext(6, " Access your fundraising workspace, supporter activity, campaigns, events, and account settings. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "section", 4)(8, "form", 5);
            i0.ɵɵlistener("ngSubmit", function LoginPage_Template_form_ngSubmit_8_listener() { return ctx.onSubmit(); });
            i0.ɵɵconditionalCreate(9, LoginPage_Conditional_9_Template, 10, 9);
            i0.ɵɵconditionalCreate(10, LoginPage_Conditional_10_Template, 7, 3);
            i0.ɵɵconditionalCreate(11, LoginPage_Conditional_11_Template, 4, 1);
            i0.ɵɵconditionalCreate(12, LoginPage_Conditional_12_Template, 6, 4);
            i0.ɵɵconditionalCreate(13, LoginPage_Conditional_13_Template, 2, 0, "p", 6);
            i0.ɵɵconditionalCreate(14, LoginPage_Conditional_14_Template, 2, 1, "p", 7);
            i0.ɵɵconditionalCreate(15, LoginPage_Conditional_15_Template, 2, 1, "p", 8);
            i0.ɵɵelementStart(16, "button", 9);
            i0.ɵɵtext(17);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(18, "div", 10)(19, "a", 11);
            i0.ɵɵtext(20, "Forgot username?");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "a", 12);
            i0.ɵɵtext(22, "Forgot password?");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "a", 13);
            i0.ɵɵtext(24, "Create an account");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(25, "aside", 14)(26, "h2");
            i0.ɵɵtext(27, "Need help accessing your account?");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(28, "p");
            i0.ɵɵtext(29, " GiveAnywhere supports nonprofit organization accounts and individual donor accounts. If you are unsure which account type you need, contact support before creating a duplicate account. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "a", 15);
            i0.ɵɵtext(31, "Contact Support");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("formGroup", ctx.loginForm);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.challengeMode !== "mfa" ? 9 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.challengeMode === "mfa" ? 10 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.challengeMode === "mfa" ? 11 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.challengeMode === "new-password" ? 12 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.submitted && ctx.loginForm.invalid ? 13 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.errorMessage ? 14 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.successMessage ? 15 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.isSubmitting);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.submitLabel, " ");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("queryParams", ctx.query.merge());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("queryParams", ctx.query.merge());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("queryParams", ctx.query.merge());
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("queryParams", ctx.query.merge());
        } }, dependencies: [ReactiveFormsModule, i1.ɵNgNoValidate, i1.NgControlStatus, i1.NgControlStatusGroup, i1.MaxLengthValidator, i1.FormGroupDirective, i1.FormControlName, RouterLink, TextBoxModule, i2.TextBoxComponent, ButtonModule, i3.ButtonComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(LoginPage, [{
        type: Component,
        args: [{ selector: 'app-login-page', imports: [ReactiveFormsModule, RouterLink, TextBoxModule, ButtonModule], template: "<section class=\"auth-hero\">\n  <p class=\"eyebrow\">Login</p>\n  <h1>Sign in to GiveAnywhere.</h1>\n  <p class=\"lede\">\n    Access your fundraising workspace, supporter activity, campaigns, events, and account settings.\n  </p>\n</section>\n\n<section class=\"section-block auth-layout\">\n  <form [formGroup]=\"loginForm\" (ngSubmit)=\"onSubmit()\" class=\"signup-form auth-card\">\n    @if (challengeMode !== 'mfa') {\n      <label>\n        Username\n        <ejs-textbox formControlName=\"username\" autocomplete=\"username\" placeholder=\"Username\" [htmlAttributes]=\"{ 'aria-label': 'Username' }\" />\n      </label>\n\n      <label>\n        Password\n        <span class=\"auth-password-field\">\n        <ejs-textbox\n          #passwordInput\n          formControlName=\"password\"\n          [htmlAttributes]=\"{ 'aria-label': 'Password' }\"\n          [type]=\"showPassword ? 'text' : 'password'\"\n          autocomplete=\"current-password\"\n          placeholder=\"Password\"\n        />\n        <button ejs-button type=\"button\" class=\"auth-password-toggle\"\n          (click)=\"togglePasswordVisibility(passwordInput)\"\n          [attr.aria-pressed]=\"showPassword\"\n          [attr.aria-label]=\"showPassword ? 'Hide password' : 'Show password'\">\n          <span [class]=\"showPassword ? 'bi bi-eye-fill' : 'bi bi-eye-slash-fill'\" aria-hidden=\"true\"></span>\n        </button>\n        </span>\n      </label>\n    }\n    @if (challengeMode === 'mfa') {\n      <h2>Verify your identity</h2>\n      <p role=\"status\">{{ mfaInstructions }}</p>\n      <label>\n        Verification code\n        <ejs-textbox\n          formControlName=\"otpCode\"\n          [htmlAttributes]=\"{ 'aria-label': 'Verification code', inputmode: 'numeric', pattern: '[0-9]{6}', 'aria-describedby': 'mfa-code-help' }\"\n          autocomplete=\"one-time-code\"\n          maxlength=\"6\"\n          placeholder=\"6-digit code\"\n        />\n      </label>\n    }\n\n    @if (challengeMode === 'mfa') {\n      <small id=\"mfa-code-help\">Enter all six digits, including any leading zeros.</small>\n      <button\n        ejs-button\n        class=\"button secondary\"\n        type=\"button\"\n        (click)=\"restartLogin()\"\n        [disabled]=\"isSubmitting\"\n      >\n        Back to login\n      </button>\n    }\n\n    @if (challengeMode === 'new-password') {\n      <label>\n        New password\n        <ejs-textbox\n          formControlName=\"newPassword\"\n          [htmlAttributes]=\"{ 'aria-label': 'New password' }\"\n          type=\"password\"\n          autocomplete=\"new-password\"\n          placeholder=\"New password\"\n        />\n      </label>\n\n      <label>\n        Confirm new password\n        <ejs-textbox\n          formControlName=\"confirmPassword\"\n          [htmlAttributes]=\"{ 'aria-label': 'Confirm new password' }\"\n          type=\"password\"\n          autocomplete=\"new-password\"\n          placeholder=\"Confirm new password\"\n        />\n      </label>\n    }\n\n    @if (submitted && loginForm.invalid) {\n      <p class=\"form-error\">Enter your username and password to continue.</p>\n    }\n\n    @if (errorMessage) {\n      <p class=\"form-error\" role=\"alert\">{{ errorMessage }}</p>\n    }\n\n    @if (successMessage) {\n      <p class=\"form-success\">{{ successMessage }}</p>\n    }\n\n    <button ejs-button class=\"button login-submit\" type=\"submit\" [disabled]=\"isSubmitting\">\n      {{ submitLabel }}\n    </button>\n\n    <div class=\"auth-secondary-links\">\n      <a routerLink=\"/auth/forgotusername\" [queryParams]=\"query.merge()\">Forgot username?</a>\n      <a routerLink=\"/auth/forgotpassword\" [queryParams]=\"query.merge()\">Forgot password?</a>\n      <a routerLink=\"/register\" [queryParams]=\"query.merge()\">Create an account</a>\n    </div>\n  </form>\n\n  <aside class=\"auth-support-card\">\n    <h2>Need help accessing your account?</h2>\n    <p>\n      GiveAnywhere supports nonprofit organization accounts and individual donor accounts. If you\n      are unsure which account type you need, contact support before creating a duplicate account.\n    </p>\n    <a class=\"button secondary\" routerLink=\"/contact\" [queryParams]=\"query.merge()\"\n      >Contact Support</a\n    >\n  </aside>\n</section>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(LoginPage, { className: "LoginPage", filePath: "src/app/features/auth/login.page.ts", lineNumber: 17 }); })();
