import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/auth/auth.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-inputs";
import * as i3 from "@angular/forms";
function AccountRecoveryPage_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Username");
    i0.ɵɵelement(2, "ejs-textbox", 10);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵcontrol();
} }
function AccountRecoveryPage_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Email");
    i0.ɵɵelement(2, "ejs-textbox", 11);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵcontrol();
} }
function AccountRecoveryPage_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Verification code");
    i0.ɵɵelement(2, "ejs-textbox", 12);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "label");
    i0.ɵɵtext(4, "New password");
    i0.ɵɵelement(5, "ejs-textbox", 13);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "label");
    i0.ɵɵtext(7, "Confirm new password");
    i0.ɵɵelement(8, "ejs-textbox", 14);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
} }
function AccountRecoveryPage_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 5);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.errorMessage);
} }
function AccountRecoveryPage_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 6);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.successMessage);
} }
export class AccountRecoveryPage {
    formBuilder = inject(FormBuilder);
    auth = inject(AuthService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    changeDetector = inject(ChangeDetectorRef);
    mode = (this.route.snapshot.data['recoveryMode'] ?? 'password');
    isSubmitting = false;
    errorMessage = '';
    successMessage = '';
    form = this.formBuilder.nonNullable.group({
        username: [''],
        email: ['', Validators.email],
        code: [''],
        password: [''],
        confirmPassword: [''],
    });
    constructor() {
        const username = this.route.snapshot.queryParamMap.get('username') ?? '';
        this.form.patchValue({ username });
    }
    get title() {
        return this.mode === 'username'
            ? 'Recover your username.'
            : this.mode === 'reset'
                ? 'Set a new password.'
                : 'Reset your password.';
    }
    get description() {
        if (this.mode === 'username')
            return 'Enter the email address associated with your account.';
        if (this.mode === 'reset')
            return 'Enter the verification code sent to your email and choose a new password.';
        return 'Enter your username to receive a verification code.';
    }
    get submitLabel() {
        return this.mode === 'username'
            ? 'Send Username'
            : this.mode === 'reset'
                ? 'Update Password'
                : 'Send Verification Code';
    }
    submit() {
        if (this.isSubmitting)
            return;
        this.errorMessage = '';
        this.successMessage = '';
        const value = this.form.getRawValue();
        if (!this.valid(value)) {
            this.form.markAllAsTouched();
            return;
        }
        this.isSubmitting = true;
        const request = this.mode === 'username'
            ? this.auth.requestUsername(value.email)
            : this.mode === 'reset'
                ? this.auth.resetPassword({
                    username: value.username,
                    password: value.password,
                    code: value.code,
                })
                : this.auth.requestPasswordReset({ username: value.username.trim() });
        request.pipe(finalize(() => {
            this.isSubmitting = false;
            this.changeDetector.markForCheck();
        })).subscribe({
            next: (response) => {
                const result = response && typeof response === 'object' ? response : {};
                if (result['errorMessage'] || result['success'] === false) {
                    this.errorMessage = String(result['errorMessage'] || result['message'] || 'We could not complete this request.');
                    return;
                }
                if (this.mode === 'password' && result['status'] === 'FORCE_CHANGE_PASSWORD') {
                    this.successMessage = 'Please log in using your username and temporary password.';
                    void this.router.navigate(['/login'], { state: { message: this.successMessage } });
                    return;
                }
                if (this.mode === 'password' &&
                    result['status'] !== 'CONFIRMED' &&
                    result['success'] !== true) {
                    this.errorMessage = 'The server did not confirm that a verification code was sent.';
                    return;
                }
                this.handleSuccess(value.username);
            },
            error: () => (this.errorMessage =
                'We could not complete this request. Verify the information and try again.'),
        });
    }
    valid(value) {
        if (this.mode === 'username') {
            if (!value.email || this.form.controls.email.invalid)
                this.errorMessage = 'Enter a valid email address.';
        }
        else if (this.mode === 'password') {
            if (!value.username.trim())
                this.errorMessage = 'Enter your username.';
        }
        else if (!value.username.trim() ||
            !value.code.trim() ||
            value.password.length < 8 ||
            value.password !== value.confirmPassword) {
            this.errorMessage =
                'Enter your username, verification code, and matching passwords of at least 8 characters.';
        }
        return !this.errorMessage;
    }
    handleSuccess(username) {
        if (this.mode === 'password') {
            void this.router.navigate(['/auth/updatepassword'], { queryParams: { username } });
            return;
        }
        if (this.mode === 'reset') {
            void this.router.navigate(['/login'], { queryParams: { passwordReset: 'success' } });
            return;
        }
        this.successMessage = 'Your username has been sent to the email address on the account.';
    }
    static ɵfac = function AccountRecoveryPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AccountRecoveryPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AccountRecoveryPage, selectors: [["app-account-recovery-page"]], decls: 19, vars: 10, consts: [[1, "auth-hero"], [1, "eyebrow"], [1, "lede"], [1, "section-block", "auth-layout", "auth-layout-single"], [1, "signup-form", "auth-card", 3, "ngSubmit", "formGroup"], [1, "form-error"], [1, "form-success"], ["ejs-button", "", "type", "submit", 1, "button", 3, "disabled"], [1, "auth-secondary-links"], ["routerLink", "/login"], ["formControlName", "username", "autocomplete", "username", "placeholder", "Username"], ["formControlName", "email", "type", "email", "autocomplete", "email", "placeholder", "you@example.org"], ["formControlName", "code", "autocomplete", "one-time-code", "inputmode", "numeric", "placeholder", "Verification code"], ["formControlName", "password", "type", "password", "autocomplete", "new-password", "placeholder", "New password"], ["formControlName", "confirmPassword", "type", "password", "autocomplete", "new-password", "placeholder", "Confirm new password"]], template: function AccountRecoveryPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "p", 1);
            i0.ɵɵtext(2, "Account Access");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "h1");
            i0.ɵɵtext(4);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p", 2);
            i0.ɵɵtext(6);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "section", 3)(8, "form", 4);
            i0.ɵɵlistener("ngSubmit", function AccountRecoveryPage_Template_form_ngSubmit_8_listener() { return ctx.submit(); });
            i0.ɵɵconditionalCreate(9, AccountRecoveryPage_Conditional_9_Template, 3, 0, "label");
            i0.ɵɵconditionalCreate(10, AccountRecoveryPage_Conditional_10_Template, 3, 0, "label");
            i0.ɵɵconditionalCreate(11, AccountRecoveryPage_Conditional_11_Template, 9, 0);
            i0.ɵɵconditionalCreate(12, AccountRecoveryPage_Conditional_12_Template, 2, 1, "p", 5);
            i0.ɵɵconditionalCreate(13, AccountRecoveryPage_Conditional_13_Template, 2, 1, "p", 6);
            i0.ɵɵelementStart(14, "button", 7);
            i0.ɵɵtext(15);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "div", 8)(17, "a", 9);
            i0.ɵɵtext(18, "Return to login");
            i0.ɵɵelementEnd()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.title);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.description);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.mode !== "username" ? 9 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.mode === "username" ? 10 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.mode === "reset" ? 11 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.errorMessage ? 12 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.successMessage ? 13 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.isSubmitting);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.isSubmitting ? "Submitting..." : ctx.submitLabel, " ");
        } }, dependencies: [ButtonModule, i1.ButtonComponent, TextBoxModule, i2.TextBoxComponent, ReactiveFormsModule, i3.ɵNgNoValidate, i3.NgControlStatus, i3.NgControlStatusGroup, i3.FormGroupDirective, i3.FormControlName, RouterLink], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AccountRecoveryPage, [{
        type: Component,
        args: [{ selector: 'app-account-recovery-page', imports: [ButtonModule, TextBoxModule, ReactiveFormsModule, RouterLink], template: "<section class=\"auth-hero\">\n  <p class=\"eyebrow\">Account Access</p>\n  <h1>{{ title }}</h1>\n  <p class=\"lede\">{{ description }}</p>\n</section>\n\n<section class=\"section-block auth-layout auth-layout-single\">\n  <form [formGroup]=\"form\" (ngSubmit)=\"submit()\" class=\"signup-form auth-card\">\n    @if (mode !== 'username') {\n      <label\n        >Username<ejs-textbox\n          formControlName=\"username\"\n          autocomplete=\"username\"\n          placeholder=\"Username\"\n        ></ejs-textbox\n      ></label>\n    }\n\n    @if (mode === 'username') {\n      <label\n        >Email<ejs-textbox\n          formControlName=\"email\"\n          type=\"email\"\n          autocomplete=\"email\"\n          placeholder=\"you@example.org\"\n        ></ejs-textbox\n      ></label>\n    }\n\n    @if (mode === 'reset') {\n      <label\n        >Verification code<ejs-textbox\n          formControlName=\"code\"\n          autocomplete=\"one-time-code\"\n          inputmode=\"numeric\"\n          placeholder=\"Verification code\"\n        ></ejs-textbox\n      ></label>\n      <label\n        >New password<ejs-textbox\n          formControlName=\"password\"\n          type=\"password\"\n          autocomplete=\"new-password\"\n          placeholder=\"New password\"\n        ></ejs-textbox\n      ></label>\n      <label\n        >Confirm new password<ejs-textbox\n          formControlName=\"confirmPassword\"\n          type=\"password\"\n          autocomplete=\"new-password\"\n          placeholder=\"Confirm new password\"\n        ></ejs-textbox\n      ></label>\n    }\n\n    @if (errorMessage) {\n      <p class=\"form-error\">{{ errorMessage }}</p>\n    }\n    @if (successMessage) {\n      <p class=\"form-success\">{{ successMessage }}</p>\n    }\n\n    <button ejs-button class=\"button\" type=\"submit\" [disabled]=\"isSubmitting\">\n      {{ isSubmitting ? 'Submitting...' : submitLabel }}\n    </button>\n    <div class=\"auth-secondary-links\"><a routerLink=\"/login\">Return to login</a></div>\n  </form>\n</section>\n" }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AccountRecoveryPage, { className: "AccountRecoveryPage", filePath: "src/app/features/auth/account-recovery.page.ts", lineNumber: 15 }); })();
