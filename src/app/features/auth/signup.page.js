import { ChangeDetectorRef, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, NavigationEnd, NavigationStart, Router, RouterLink, } from '@angular/router';
import { finalize, filter, takeUntil } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AuthService } from '../../core/auth/auth.service';
import { QueryParamPreservationService } from '../../core/query-params/query-param-preservation.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-inputs";
import * as i4 from "@syncfusion/ej2-angular-popups";
const _c0 = () => ({ accountType: "organization" });
const _c1 = () => ({ accountType: "individual" });
const _c2 = () => ({ "aria-label": "Email", "aria-describedby": "email-error" });
const _c3 = () => ({ "aria-label": "Username", "aria-describedby": "username-error" });
const _c4 = () => ({ "aria-label": "Password", "aria-describedby": "password-rules" });
const _c5 = () => ({ "aria-label": "Organization EIN", "aria-describedby": "ein-help ein-error", maxlength: "9", inputmode: "numeric", pattern: "[0-9]{9}" });
const _c6 = a0 => ({ "aria-label": a0 });
const _forTrack0 = ($index, $item) => $item.label;
function SignupPage_Conditional_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 10)(1, "p");
    i0.ɵɵtext(2, " Selected Plan: ");
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6, " Plan Duration: ");
    i0.ɵɵelementStart(7, "strong");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "a", 33);
    i0.ɵɵtext(10, " Change Plan ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.selectedSubscription);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.selectedBillingFrequency);
    i0.ɵɵadvance();
    i0.ɵɵproperty("queryParams", ctx_r0.query.merge());
} }
function SignupPage_Conditional_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 15);
    i0.ɵɵtext(1, "Enter a valid email address.");
    i0.ɵɵelementEnd();
} }
function SignupPage_Conditional_42_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 20);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Enter a username without spaces", ctx_r0.isIndividual ? "." : ", up to 24 characters.");
} }
function SignupPage_Conditional_50_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵelement(1, "i", 25);
    i0.ɵɵelementStart(2, "span", 35);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const rule_r2 = ctx.$implicit;
    i0.ɵɵclassProp("rule-met", rule_r2.valid);
    i0.ɵɵadvance();
    i0.ɵɵclassMap(rule_r2.valid ? "bi bi-check-square-fill" : "bi bi-x-square");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(rule_r2.valid ? "Met:" : "Required:");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", rule_r2.label, " ");
} }
function SignupPage_Conditional_50_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ul", 26);
    i0.ɵɵrepeaterCreate(1, SignupPage_Conditional_50_For_2_Template, 5, 6, "li", 34, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.passwordRules);
} }
function SignupPage_Conditional_51_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 40);
    i0.ɵɵtext(1, "Enter exactly 9 numeric digits.");
    i0.ɵɵelementEnd();
} }
function SignupPage_Conditional_51_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 12)(1, "label", 36);
    i0.ɵɵtext(2, "Organization EIN");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p", 37);
    i0.ɵɵtext(4, " An Employer Identification Number (EIN) is the nine-digit federal tax ID assigned to your organization by the IRS. Enter your organization\u2019s EIN, not your personal Social Security number. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "details", 38)(6, "summary");
    i0.ɵɵtext(7, "Where can I find my EIN?");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "p");
    i0.ɵɵtext(9, " Check your IRS EIN confirmation letter or your organization\u2019s tax documents. If you need help locating it, contact your organization\u2019s administrator. ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(10, "ejs-textbox", 39);
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(11, SignupPage_Conditional_51_Conditional_11_Template, 2, 0, "small", 40);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(10);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(2, _c5));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.signupForm.controls.ein.touched && ctx_r0.signupForm.controls.ein.invalid ? 11 : -1);
} }
function SignupPage_Conditional_52_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 27);
    i0.ɵɵtext(1, " Please complete the required fields and password rules. ");
    i0.ɵɵelementEnd();
} }
function SignupPage_Conditional_53_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 27);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.errorMessage);
} }
function SignupPage_Conditional_54_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 28);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.successMessage);
} }
function SignupPage_Conditional_57_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "Promo Code: ");
    i0.ɵɵelementStart(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "button", 42);
    i0.ɵɵlistener("click", function SignupPage_Conditional_57_Conditional_2_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.signupForm.controls.promoCode.setValue("")); });
    i0.ɵɵelement(5, "i", 43);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.signupForm.controls.promoCode.value);
} }
function SignupPage_Conditional_57_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 44);
    i0.ɵɵlistener("click", function SignupPage_Conditional_57_Conditional_3_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.openCodeDialog("promoCode")); });
    i0.ɵɵtext(1, " Use Promo Code ");
    i0.ɵɵelementEnd();
} }
function SignupPage_Conditional_57_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "Referral Code: ");
    i0.ɵɵelementStart(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "button", 45);
    i0.ɵɵlistener("click", function SignupPage_Conditional_57_Conditional_5_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.signupForm.controls.referralCode.setValue("")); });
    i0.ɵɵelement(5, "i", 43);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.signupForm.controls.referralCode.value);
} }
function SignupPage_Conditional_57_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 44);
    i0.ɵɵlistener("click", function SignupPage_Conditional_57_Conditional_6_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r6); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.openCodeDialog("referralCode")); });
    i0.ɵɵtext(1, " Use Referral Code ");
    i0.ɵɵelementEnd();
} }
function SignupPage_Conditional_57_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 30)(1, "div");
    i0.ɵɵconditionalCreate(2, SignupPage_Conditional_57_Conditional_2_Template, 6, 1)(3, SignupPage_Conditional_57_Conditional_3_Template, 2, 0, "button", 41);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div");
    i0.ɵɵconditionalCreate(5, SignupPage_Conditional_57_Conditional_5_Template, 6, 1)(6, SignupPage_Conditional_57_Conditional_6_Template, 2, 0, "button", 41);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r0.signupForm.controls.promoCode.value ? 2 : 3);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r0.signupForm.controls.referralCode.value ? 5 : 6);
} }
function SignupPage_Conditional_58_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "Referral Program Code: ");
    i0.ɵɵelementStart(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "button", 46);
    i0.ɵɵlistener("click", function SignupPage_Conditional_58_Conditional_1_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.signupForm.controls.referralProgramCode.setValue("")); });
    i0.ɵɵelement(5, "i", 43);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.signupForm.controls.referralProgramCode.value);
} }
function SignupPage_Conditional_58_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 44);
    i0.ɵɵlistener("click", function SignupPage_Conditional_58_Conditional_2_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.openCodeDialog("referralProgramCode")); });
    i0.ɵɵtext(1, " Use Referral Program Code ");
    i0.ɵɵelementEnd();
} }
function SignupPage_Conditional_58_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 30);
    i0.ɵɵconditionalCreate(1, SignupPage_Conditional_58_Conditional_1_Template, 6, 1)(2, SignupPage_Conditional_58_Conditional_2_Template, 2, 0, "button", 41);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.signupForm.controls.referralProgramCode.value ? 1 : 2);
} }
function SignupPage_Conditional_63_ng_template_1_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 27);
    i0.ɵɵtext(1, "Enter a code up to 24 characters.");
    i0.ɵɵelementEnd();
} }
function SignupPage_Conditional_63_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 48);
    i0.ɵɵlistener("ngSubmit", function SignupPage_Conditional_63_ng_template_1_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r10); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.applyCode()); });
    i0.ɵɵelementStart(1, "label", 49);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-textbox", 50);
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(4, SignupPage_Conditional_63_ng_template_1_Conditional_4_Template, 2, 0, "p", 27);
    i0.ɵɵelementStart(5, "div", 51)(6, "button", 52);
    i0.ɵɵtext(7, " Apply ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "button", 53);
    i0.ɵɵlistener("click", function SignupPage_Conditional_63_ng_template_1_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r10); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.closeCodeDialog()); });
    i0.ɵɵtext(9, "Cancel");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("formGroup", ctx_r0.codeForm);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.codeDialogTitle);
    i0.ɵɵadvance();
    i0.ɵɵproperty("placeholder", "Enter " + ctx_r0.codeDialogTitle)("htmlAttributes", i0.ɵɵpureFunction1(6, _c6, ctx_r0.codeDialogTitle));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.codeForm.controls.code.touched && ctx_r0.codeForm.controls.code.invalid ? 4 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("isPrimary", true);
} }
function SignupPage_Conditional_63_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 47);
    i0.ɵɵlistener("close", function SignupPage_Conditional_63_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.closeCodeDialog()); });
    i0.ɵɵtemplate(1, SignupPage_Conditional_63_ng_template_1_Template, 10, 8, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("header", ctx_r0.codeDialogTitle)("visible", true)("isModal", true)("showCloseIcon", true);
} }
export class SignupPage {
    formBuilder = inject(FormBuilder);
    route = inject(ActivatedRoute);
    router = inject(Router);
    auth = inject(AuthService);
    destroyRef = inject(DestroyRef);
    changeDetector = inject(ChangeDetectorRef);
    query = inject(QueryParamPreservationService);
    submitted = false;
    isSubmitting = false;
    errorMessage = '';
    successMessage = '';
    showPassword = false;
    codeDialog = null;
    codeForm = this.formBuilder.nonNullable.group({
        code: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(24)]],
    });
    signupForm = this.formBuilder.nonNullable.group({
        username: ['', [Validators.required, Validators.pattern(/^\S+$/)]],
        email: ['', [Validators.required, Validators.email]],
        ein: [''],
        password: [
            '',
            [
                Validators.required,
                Validators.minLength(8),
                Validators.pattern(/^(?=.*[0-9])(?=.*[A-Z])(?=.*[a-z])(?=.*[$@^!%*?&])[\s\S]+$/),
            ],
        ],
        promoCode: [''],
        referralCode: [''],
        referralProgramCode: [''],
        subscription: ['start'],
        billingFrequency: ['annually'],
    });
    get isIndividual() {
        const accountType = this.route.snapshot.queryParamMap.get('accountType')?.toLowerCase();
        const url = this.router.url.toLowerCase();
        return (url.includes('individualsignup') || accountType === 'individual' || accountType === 'donor');
    }
    constructor() {
        if (!this.isIndividual) {
            const draft = this.auth.getOrganizationSignupDraft();
            if (draft)
                this.signupForm.patchValue(draft);
        }
        this.syncEinValidation();
        this.syncCodeValuesFromQuery();
        this.router.events
            .pipe(filter((event) => event instanceof NavigationEnd), takeUntilDestroyed(this.destroyRef))
            .subscribe(() => {
            this.syncEinValidation();
            this.syncCodeValuesFromQuery();
        });
    }
    onSubmit() {
        if (this.isSubmitting)
            return;
        this.submitted = true;
        this.errorMessage = '';
        this.successMessage = '';
        this.signupForm.markAllAsTouched();
        if (this.signupForm.invalid) {
            return;
        }
        const { username, email, ein, password, promoCode, referralCode, referralProgramCode, subscription, billingFrequency, } = this.signupForm.getRawValue();
        const requestUrl = this.router.url;
        const queryParams = { ...this.route.snapshot.queryParams };
        const accountType = this.isIndividual ? 'individual' : 'organization';
        const invitation = this.organizationInvitation;
        this.isSubmitting = true;
        if (accountType === 'organization') {
            this.auth.saveOrganizationSignupDraft({
                username,
                email,
                password,
                ein,
                subscription,
                billingFrequency,
                promoCode,
                referralCode,
                ...invitation,
            });
        }
        const request$ = accountType === 'individual'
            ? this.auth.registerIndividual({ username, email, password, referralProgramCode })
            : this.auth.registerOrganization({
                username,
                email,
                password,
                ein,
                subscription,
                billingFrequency,
                promoCode,
                referralCode,
                ...invitation,
            });
        request$
            .pipe(
        // Invalidate before a reused page receives the next route/account context.
        // Unsubscribing also prevents a late response from affecting a newer submission.
        takeUntil(this.router.events.pipe(filter((event) => event instanceof NavigationStart && event.url !== requestUrl))), takeUntilDestroyed(this.destroyRef), finalize(() => {
            this.isSubmitting = false;
            this.changeDetector.markForCheck();
        }))
            .subscribe({
            next: (response) => {
                const result = response;
                if (result?.status === 'failed_ein') {
                    this.signupForm.controls.password.reset();
                    this.errorMessage = 'The EIN could not be verified. Choose how to continue.';
                    void this.router.navigate(['/auth/eincheck'], {
                        queryParams,
                    });
                    return;
                }
                if (typeof result?.account_id !== 'string' || !result.account_id.trim()) {
                    this.errorMessage =
                        'The server did not return an account ID. Do not create another account; sign in or contact support to recover verification.';
                    return;
                }
                try {
                    this.auth.prepareEmailVerification(result.account_id, accountType);
                }
                catch {
                    this.errorMessage =
                        'Unable to save verification context in this browser. Sign in to recover your account; do not repeat signup.';
                    return;
                }
                this.signupForm.controls.password.reset();
                this.auth.clearOrganizationSignupDraft();
                if (accountType === 'organization' && invitation.communityId) {
                    try {
                        // Navigation hint only; accepting membership remains an explicit later action.
                        localStorage.setItem('communityId', invitation.communityId);
                    }
                    catch {
                        // Query parameters still carry the invitation if browser storage is unavailable.
                    }
                }
                this.successMessage = 'Your account was created. Verify your email to continue.';
                void this.router.navigate(['/auth/emailverification'], {
                    queryParams,
                });
            },
            error: () => {
                this.errorMessage =
                    'We could not create the account. Please confirm the information and try again.';
            },
        });
    }
    syncEinValidation() {
        const einControl = this.signupForm.controls.ein;
        const usernameValidators = [Validators.required, Validators.pattern(/^\S+$/)];
        if (!this.isIndividual)
            usernameValidators.push(Validators.maxLength(24));
        this.signupForm.controls.username.setValidators(usernameValidators);
        this.signupForm.controls.username.updateValueAndValidity();
        if (this.isIndividual) {
            einControl.clearValidators();
            einControl.setValue('');
        }
        else {
            einControl.setValidators([Validators.required, Validators.pattern(/^[0-9]{9}$/)]);
        }
        einControl.updateValueAndValidity();
    }
    syncCodeValuesFromQuery() {
        if (this.isIndividual) {
            const referralProgramCode = this.query.getFirst(['REFPROG']).trim();
            if (referralProgramCode && !this.signupForm.controls.referralProgramCode.value) {
                this.signupForm.controls.referralProgramCode.setValue(referralProgramCode);
            }
            this.signupForm.controls.promoCode.setValue('');
            this.signupForm.controls.referralCode.setValue('');
            this.signupForm.controls.subscription.setValue('start');
            this.signupForm.controls.billingFrequency.setValue('annually');
            return;
        }
        const promoCode = this.query.getFirst(['promo_code', 'promoCode', 'promocode']);
        const referralCode = this.query.getFirst(['referral_code', 'referralCode', 'referral', 'ref']);
        const subscription = this.query.getFirst(['subscription', 'plan']);
        const billingFrequency = this.query.getFirst(['billing_frequency', 'billingCycle']);
        if (promoCode && !this.signupForm.controls.promoCode.value) {
            this.signupForm.controls.promoCode.setValue(promoCode);
        }
        if (referralCode && !this.signupForm.controls.referralCode.value) {
            this.signupForm.controls.referralCode.setValue(referralCode);
        }
        if (subscription) {
            this.signupForm.controls.subscription.setValue(this.normalizeSubscription(subscription));
        }
        if (billingFrequency) {
            this.signupForm.controls.billingFrequency.setValue(this.normalizeBillingFrequency(billingFrequency));
        }
    }
    get selectedSubscription() {
        return this.titleCase(this.signupForm.controls.subscription.value || 'start');
    }
    get organizationInvitation() {
        const params = this.route.snapshot.queryParamMap;
        const communityId = params.get('communityid')?.trim();
        const emailId = params.get('emailid')?.trim();
        const actionId = params.get('actionid')?.trim();
        return {
            ...(communityId ? { communityId } : {}),
            ...(emailId ? { emailId } : {}),
            ...(actionId ? { actionId } : {}),
        };
    }
    get signupArtwork() {
        return this.isIndividual
            ? '/assets/web-source/onboarding/ind-register.png'
            : '/assets/web-source/onboarding/register-org.png';
    }
    get passwordRules() {
        const password = this.signupForm.controls.password.value;
        return [
            { label: 'At least 8 characters', valid: password.length >= 8 },
            { label: 'At least 1 digit', valid: /[0-9]/.test(password) },
            { label: 'At least 1 uppercase letter', valid: /[A-Z]/.test(password) },
            { label: 'At least 1 lowercase letter', valid: /[a-z]/.test(password) },
            {
                label: 'At least 1 special character: $ @ ^ ! % * ? &',
                valid: /[$@^!%*?&]/.test(password),
            },
        ];
    }
    get codeDialogTitle() {
        return this.codeDialog === 'promoCode'
            ? 'Promo Code'
            : this.codeDialog === 'referralCode'
                ? 'Referral Code'
                : 'Referral Program Code';
    }
    openCodeDialog(code) {
        this.codeDialog = code;
        this.codeForm.reset();
    }
    applyCode() {
        this.codeForm.markAllAsTouched();
        if (this.codeForm.invalid || !this.codeDialog)
            return;
        const value = this.codeForm.controls.code.value.trim();
        this.signupForm.controls[this.codeDialog].setValue(this.codeDialog === 'promoCode' ? value : value.toUpperCase());
        this.closeCodeDialog();
    }
    closeCodeDialog() {
        this.codeDialog = null;
        this.codeForm.reset();
    }
    get selectedBillingFrequency() {
        return this.titleCase(this.signupForm.controls.billingFrequency.value || 'annually');
    }
    normalizeSubscription(value) {
        const normalized = value.trim().toLowerCase();
        return ['start', 'grow', 'impact'].includes(normalized) ? normalized : 'start';
    }
    normalizeBillingFrequency(value) {
        const normalized = value.trim().toLowerCase();
        if (normalized === 'annual')
            return 'annually';
        return normalized === 'monthly' || normalized === 'annually' ? normalized : 'annually';
    }
    titleCase(value) {
        return value ? value.charAt(0).toUpperCase() + value.slice(1) : '';
    }
    static ɵfac = function SignupPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SignupPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SignupPage, selectors: [["app-signup-page"]], decls: 64, vars: 39, consts: [["content", ""], [1, "auth-hero"], [1, "eyebrow"], [1, "lede"], [1, "section-block", "signup-layout"], ["aria-label", "Account type", 1, "account-type-panel"], ["routerLink", "/signup/organizationsignup", 3, "queryParams"], ["routerLink", "/signup/individualsignup", 3, "queryParams"], [1, "signup-form"], [1, "signup-card-heading"], ["aria-label", "Selected pricing plan", 1, "selected-plan-summary"], [1, "login-form", 3, "ngSubmit", "formGroup"], [1, "signup-field"], ["for", "signup-email"], ["id", "signup-email", "type", "email", "formControlName", "email", "placeholder", "you@example.org", "autocomplete", "email", 3, "htmlAttributes"], ["id", "email-error", 1, "form-error"], [1, "signup-credentials"], [1, "signup-credentials-fields"], ["for", "signup-username"], ["id", "signup-username", "formControlName", "username", "placeholder", "Choose a username", "autocomplete", "username", 3, "htmlAttributes"], ["id", "username-error", 1, "form-error"], ["for", "signup-password"], [1, "password-field"], ["id", "signup-password", "formControlName", "password", "placeholder", "At least 8 characters", "autocomplete", "new-password", 3, "type", "htmlAttributes"], ["ejs-button", "", "type", "button", "cssClass", "e-flat", 1, "password-toggle", 3, "click"], ["aria-hidden", "true"], ["id", "password-rules", 1, "password-rules"], ["role", "alert", 1, "form-error"], ["role", "status", 1, "form-success"], ["ejs-button", "", "type", "submit", 1, "signup-submit", 3, "disabled"], [1, "signup-codes"], ["routerLink", "/auth/login", 1, "form-link", 3, "queryParams"], ["width", "440px", 3, "header", "visible", "isModal", "showCloseIcon"], ["routerLink", "/pricing", 1, "signup-change-plan", 3, "queryParams"], [3, "rule-met"], [1, "visually-hidden"], ["for", "signup-ein"], ["id", "ein-help", 1, "signup-ein-help"], [1, "signup-ein-details"], ["id", "signup-ein", "formControlName", "ein", "placeholder", "Enter 9-digit EIN", "autocomplete", "off", 3, "htmlAttributes"], ["id", "ein-error", 1, "form-error"], ["ejs-button", "", "type", "button", "cssClass", "e-flat"], ["ejs-button", "", "type", "button", "cssClass", "e-flat", "aria-label", "Remove promo code", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], ["ejs-button", "", "type", "button", "cssClass", "e-flat", 3, "click"], ["ejs-button", "", "type", "button", "cssClass", "e-flat", "aria-label", "Remove referral code", 3, "click"], ["ejs-button", "", "type", "button", "cssClass", "e-flat", "aria-label", "Remove referral program code", 3, "click"], ["width", "440px", 3, "close", "header", "visible", "isModal", "showCloseIcon"], [1, "signup-code-dialog", 3, "ngSubmit", "formGroup"], ["for", "signup-code"], ["id", "signup-code", "formControlName", "code", 3, "placeholder", "htmlAttributes"], [1, "code-dialog-actions"], ["ejs-button", "", "type", "submit", "cssClass", "platform-popup-apply", 3, "isPrimary"], ["ejs-button", "", "type", "button", 3, "click"]], template: function SignupPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 1)(1, "p", 2);
            i0.ɵɵtext(2, "Create account");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "h1");
            i0.ɵɵtext(4, "Start free with GiveAnywhere.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p", 3);
            i0.ɵɵtext(6, " Choose the account type that matches how you plan to use GiveAnywhere. Partner, referral, campaign, and promotion details stay attached as you continue. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "section", 4)(8, "aside", 5)(9, "a", 6)(10, "span");
            i0.ɵɵtext(11, "Nonprofit organization");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "strong");
            i0.ɵɵtext(13, "Create fundraising campaigns, events, giving pages, and supporter workflows.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(14, "a", 7)(15, "span");
            i0.ɵɵtext(16, "Individual donor");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "strong");
            i0.ɵɵtext(18, "Create an individual account for donor activity and supporter access.");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(19, "div", 8)(20, "div", 9)(21, "p", 2);
            i0.ɵɵtext(22);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "h2");
            i0.ɵɵtext(24);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(25, "p");
            i0.ɵɵtext(26);
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(27, SignupPage_Conditional_27_Template, 11, 3, "div", 10);
            i0.ɵɵelementStart(28, "form", 11);
            i0.ɵɵlistener("ngSubmit", function SignupPage_Template_form_ngSubmit_28_listener() { return ctx.onSubmit(); });
            i0.ɵɵelementStart(29, "div", 12)(30, "label", 13);
            i0.ɵɵtext(31, "Email");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(32, "ejs-textbox", 14);
            i0.ɵɵcontrolCreate();
            i0.ɵɵconditionalCreate(33, SignupPage_Conditional_33_Template, 2, 0, "small", 15);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(34, "fieldset", 16)(35, "legend");
            i0.ɵɵtext(36, "Choose your login details");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(37, "div", 17)(38, "div", 12)(39, "label", 18);
            i0.ɵɵtext(40, "Username");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(41, "ejs-textbox", 19);
            i0.ɵɵcontrolCreate();
            i0.ɵɵconditionalCreate(42, SignupPage_Conditional_42_Template, 2, 1, "small", 20);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(43, "div", 12)(44, "label", 21);
            i0.ɵɵtext(45, "Password");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(46, "div", 22);
            i0.ɵɵelement(47, "ejs-textbox", 23);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(48, "button", 24);
            i0.ɵɵlistener("click", function SignupPage_Template_button_click_48_listener() { return ctx.showPassword = !ctx.showPassword; });
            i0.ɵɵelement(49, "i", 25);
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(50, SignupPage_Conditional_50_Template, 3, 0, "ul", 26);
            i0.ɵɵelementEnd()()();
            i0.ɵɵconditionalCreate(51, SignupPage_Conditional_51_Template, 12, 3, "div", 12);
            i0.ɵɵconditionalCreate(52, SignupPage_Conditional_52_Template, 2, 0, "p", 27);
            i0.ɵɵconditionalCreate(53, SignupPage_Conditional_53_Template, 2, 1, "p", 27);
            i0.ɵɵconditionalCreate(54, SignupPage_Conditional_54_Template, 2, 1, "p", 28);
            i0.ɵɵelementStart(55, "button", 29);
            i0.ɵɵtext(56);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(57, SignupPage_Conditional_57_Template, 7, 2, "div", 30)(58, SignupPage_Conditional_58_Template, 3, 1, "div", 30);
            i0.ɵɵelementStart(59, "a", 31);
            i0.ɵɵtext(60, "Already have account? ");
            i0.ɵɵelementStart(61, "strong");
            i0.ɵɵtext(62, "Login");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵconditionalCreate(63, SignupPage_Conditional_63_Template, 3, 4, "ejs-dialog", 32);
        } if (rf & 2) {
            i0.ɵɵadvance(9);
            i0.ɵɵclassProp("active", !ctx.isIndividual);
            i0.ɵɵproperty("queryParams", ctx.query.merge(i0.ɵɵpureFunction0(34, _c0)));
            i0.ɵɵattribute("aria-current", !ctx.isIndividual ? "page" : null);
            i0.ɵɵadvance(5);
            i0.ɵɵclassProp("active", ctx.isIndividual);
            i0.ɵɵproperty("queryParams", ctx.query.merge(i0.ɵɵpureFunction0(35, _c1)));
            i0.ɵɵattribute("aria-current", ctx.isIndividual ? "page" : null);
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.isIndividual ? "Individual account" : "Nonprofit organization account", " ");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1(" ", ctx.isIndividual ? "Create your individual account." : "Create your nonprofit organization account.", " ");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1(" ", ctx.isIndividual ? "Start with your email, then choose a username and password." : "An EIN is required to create a nonprofit organization account.", " ");
            i0.ɵɵadvance();
            i0.ɵɵconditional(!ctx.isIndividual ? 27 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("formGroup", ctx.signupForm);
            i0.ɵɵattribute("aria-busy", ctx.isSubmitting);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(36, _c2));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.signupForm.controls.email.touched && ctx.signupForm.controls.email.invalid ? 33 : -1);
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(37, _c3));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.signupForm.controls.username.touched && ctx.signupForm.controls.username.invalid ? 42 : -1);
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("type", ctx.showPassword ? "text" : "password")("htmlAttributes", i0.ɵɵpureFunction0(38, _c4));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵattribute("aria-pressed", ctx.showPassword)("aria-label", ctx.showPassword ? "Hide password" : "Show password");
            i0.ɵɵadvance();
            i0.ɵɵclassMap(ctx.showPassword ? "bi bi-eye-fill" : "bi bi-eye-slash-fill");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.signupForm.controls.password.touched || ctx.signupForm.controls.password.value ? 50 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(!ctx.isIndividual ? 51 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.submitted && ctx.signupForm.invalid ? 52 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.errorMessage ? 53 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.successMessage ? 54 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.isSubmitting);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.isSubmitting ? "Creating account..." : "Create Account", " ");
            i0.ɵɵadvance();
            i0.ɵɵconditional(!ctx.isIndividual ? 57 : 58);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("queryParams", ctx.query.merge());
            i0.ɵɵadvance(4);
            i0.ɵɵconditional(ctx.codeDialog ? 63 : -1);
        } }, dependencies: [ReactiveFormsModule, i1.ɵNgNoValidate, i1.NgControlStatus, i1.NgControlStatusGroup, i1.FormGroupDirective, i1.FormControlName, RouterLink, ButtonModule, i2.ButtonComponent, TextBoxModule, i3.TextBoxComponent, DialogModule, i4.DialogComponent], styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n\n.signup-greeting[_ngcontent-%COMP%] {\n  width: 42px;\n  height: auto;\n  vertical-align: middle;\n}\n\n.auth-form-secrtion[_ngcontent-%COMP%] {\n  padding: 80px 20px;\n  min-height: 85vh;\n  background: url('/assets/web-source/images/new-ui-image/login-bg.png') center / cover;\n}\n\n.signup-container[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n  align-items: center;\n  gap: 40px;\n  max-width: 1240px;\n  margin: 0 auto;\n}\n\n.side-auth-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: auto;\n}\n.side-auth-form[_ngcontent-%COMP%] {\n  min-width: 0;\n  padding: 15px;\n}\n.page-main-title[_ngcontent-%COMP%] {\n  margin: 0 0 24px;\n  font-size: clamp(1.875rem, 3vw, 2.875rem);\n  color: #231849;\n}\n.page-main-title[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-weight: 400;\n}\n.account-type-links[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 24px;\n  margin-bottom: 20px;\n}\n.account-type-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #544564;\n  text-decoration: none;\n}\n.account-type-links[_ngcontent-%COMP%]   a[aria-current='page'][_ngcontent-%COMP%] {\n  color: #5b2ca0;\n  font-weight: 700;\n  text-decoration: underline;\n  text-underline-offset: 5px;\n}\n.selected-plan-summary[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n.selected-plan-summary[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 6px 0;\n}\n.signup-field[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.signup-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], \n.signup-code-dialog[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 8px;\n  font-weight: 600;\n}\n.password-field[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.password-field[_ngcontent-%COMP%]   ejs-textbox[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.password-toggle[_ngcontent-%COMP%] {\n  flex: 0 0 40px;\n}\n.password-rules[_ngcontent-%COMP%] {\n  padding: 0;\n  list-style: none;\n  font-size: 13px;\n  color: #a22132;\n  margin: 12px 0 0;\n}\n.password-rules[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  margin: 5px 0;\n}\n.password-rules[_ngcontent-%COMP%]   .rule-met[_ngcontent-%COMP%] {\n  color: #087947;\n}\n.signup-codes[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  gap: 12px;\n  margin: 20px 0;\n}\n.signup-codes[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  overflow-wrap: anywhere;\n}\n.signup-submit.e-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 0;\n  padding: 15px 20px;\n  text-transform: none;\n  font-weight: 600;\n}\n.signup-submit.e-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.65;\n}\n.form-link[_ngcontent-%COMP%] {\n  display: block;\n  text-align: center;\n  margin-top: 20px;\n  color: #231849;\n  font-size: 14px;\n  text-decoration: none;\n}\n.form-link[_ngcontent-%COMP%]:hover {\n  color: #c70039;\n}\n.form-error[_ngcontent-%COMP%] {\n  display: block;\n  color: #a22132;\n  font-size: 14px;\n  margin-top: 8px;\n}\n.form-success[_ngcontent-%COMP%] {\n  color: #087947;\n}\n.code-dialog-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  margin-top: 24px;\n}\n\n@media (max-width: 767px) {\n  .auth-form-secrtion[_ngcontent-%COMP%] {\n    padding: 30px 16px;\n  }\n  .signup-container[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n    gap: 24px;\n  }\n  .side-auth-image[_ngcontent-%COMP%] {\n    max-width: 320px;\n    margin: auto;\n  }\n  .side-auth-form[_ngcontent-%COMP%] {\n    padding: 0;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SignupPage, [{
        type: Component,
        args: [{ selector: 'app-signup-page', imports: [ReactiveFormsModule, RouterLink, ButtonModule, TextBoxModule, DialogModule], template: "<section class=\"auth-hero\">\n  <p class=\"eyebrow\">Create account</p>\n  <h1>Start free with GiveAnywhere.</h1>\n  <p class=\"lede\">\n    Choose the account type that matches how you plan to use GiveAnywhere. Partner, referral,\n    campaign, and promotion details stay attached as you continue.\n  </p>\n</section>\n<section class=\"section-block signup-layout\">\n  <aside class=\"account-type-panel\" aria-label=\"Account type\">\n    <a\n      routerLink=\"/signup/organizationsignup\"\n      [queryParams]=\"query.merge({ accountType: 'organization' })\"\n      [attr.aria-current]=\"!isIndividual ? 'page' : null\"\n      [class.active]=\"!isIndividual\"\n    >\n      <span>Nonprofit organization</span>\n      <strong>Create fundraising campaigns, events, giving pages, and supporter workflows.</strong>\n    </a>\n    <a\n      routerLink=\"/signup/individualsignup\"\n      [queryParams]=\"query.merge({ accountType: 'individual' })\"\n      [attr.aria-current]=\"isIndividual ? 'page' : null\"\n      [class.active]=\"isIndividual\"\n    >\n      <span>Individual donor</span>\n      <strong>Create an individual account for donor activity and supporter access.</strong>\n    </a>\n  </aside>\n  <div class=\"signup-form\">\n    <div class=\"signup-card-heading\">\n      <p class=\"eyebrow\">\n        {{ isIndividual ? 'Individual account' : 'Nonprofit organization account' }}\n      </p>\n      <h2>\n        {{\n          isIndividual\n            ? 'Create your individual account.'\n            : 'Create your nonprofit organization account.'\n        }}\n      </h2>\n      <p>\n        {{\n          isIndividual\n            ? 'Start with your email, then choose a username and password.'\n            : 'An EIN is required to create a nonprofit organization account.'\n        }}\n      </p>\n    </div>\n    @if (!isIndividual) {\n      <div class=\"selected-plan-summary\" aria-label=\"Selected pricing plan\">\n        <p>\n          Selected Plan: <strong>{{ selectedSubscription }}</strong>\n        </p>\n        <p>\n          Plan Duration: <strong>{{ selectedBillingFrequency }}</strong>\n        </p>\n        <a routerLink=\"/pricing\" [queryParams]=\"query.merge()\" class=\"signup-change-plan\">\n          Change Plan\n        </a>\n      </div>\n    }\n\n    <form\n      [formGroup]=\"signupForm\"\n      (ngSubmit)=\"onSubmit()\"\n      class=\"login-form\"\n      [attr.aria-busy]=\"isSubmitting\"\n    >\n      <div class=\"signup-field\">\n        <label for=\"signup-email\">Email</label>\n        <ejs-textbox\n          id=\"signup-email\"\n          type=\"email\"\n          formControlName=\"email\"\n          placeholder=\"you@example.org\"\n          autocomplete=\"email\"\n          [htmlAttributes]=\"{ 'aria-label': 'Email', 'aria-describedby': 'email-error' }\"\n        />\n        @if (signupForm.controls.email.touched && signupForm.controls.email.invalid) {\n          <small id=\"email-error\" class=\"form-error\">Enter a valid email address.</small>\n        }\n      </div>\n      <fieldset class=\"signup-credentials\">\n        <legend>Choose your login details</legend>\n        <div class=\"signup-credentials-fields\">\n          <div class=\"signup-field\">\n            <label for=\"signup-username\">Username</label>\n            <ejs-textbox\n              id=\"signup-username\"\n              formControlName=\"username\"\n              placeholder=\"Choose a username\"\n              autocomplete=\"username\"\n              [htmlAttributes]=\"{ 'aria-label': 'Username', 'aria-describedby': 'username-error' }\"\n            />\n            @if (signupForm.controls.username.touched && signupForm.controls.username.invalid) {\n              <small id=\"username-error\" class=\"form-error\"\n                >Enter a username without spaces{{\n                  isIndividual ? '.' : ', up to 24 characters.'\n                }}</small\n              >\n            }\n          </div>\n          <div class=\"signup-field\">\n            <label for=\"signup-password\">Password</label>\n            <div class=\"password-field\">\n              <ejs-textbox\n                id=\"signup-password\"\n                [type]=\"showPassword ? 'text' : 'password'\"\n                formControlName=\"password\"\n                placeholder=\"At least 8 characters\"\n                autocomplete=\"new-password\"\n                [htmlAttributes]=\"{\n                  'aria-label': 'Password',\n                  'aria-describedby': 'password-rules',\n                }\"\n              />\n              <button\n                ejs-button\n                type=\"button\"\n                cssClass=\"e-flat\"\n                class=\"password-toggle\"\n                (click)=\"showPassword = !showPassword\"\n                [attr.aria-pressed]=\"showPassword\"\n                [attr.aria-label]=\"showPassword ? 'Hide password' : 'Show password'\"\n              >\n                <i\n                  [class]=\"showPassword ? 'bi bi-eye-fill' : 'bi bi-eye-slash-fill'\"\n                  aria-hidden=\"true\"\n                ></i>\n              </button>\n            </div>\n            @if (signupForm.controls.password.touched || signupForm.controls.password.value) {\n              <ul id=\"password-rules\" class=\"password-rules\">\n                @for (rule of passwordRules; track rule.label) {\n                  <li [class.rule-met]=\"rule.valid\">\n                    <i\n                      [class]=\"rule.valid ? 'bi bi-check-square-fill' : 'bi bi-x-square'\"\n                      aria-hidden=\"true\"\n                    ></i>\n                    <span class=\"visually-hidden\">{{ rule.valid ? 'Met:' : 'Required:' }}</span>\n                    {{ rule.label }}\n                  </li>\n                }\n              </ul>\n            }\n          </div>\n        </div>\n      </fieldset>\n      @if (!isIndividual) {\n        <div class=\"signup-field\">\n          <label for=\"signup-ein\">Organization EIN</label>\n          <p id=\"ein-help\" class=\"signup-ein-help\">\n            An Employer Identification Number (EIN) is the nine-digit federal tax ID assigned to\n            your organization by the IRS. Enter your organization\u2019s EIN, not your personal Social\n            Security number.\n          </p>\n          <details class=\"signup-ein-details\">\n            <summary>Where can I find my EIN?</summary>\n            <p>\n              Check your IRS EIN confirmation letter or your organization\u2019s tax documents. If you\n              need help locating it, contact your organization\u2019s administrator.\n            </p>\n          </details>\n          <ejs-textbox\n            id=\"signup-ein\"\n            formControlName=\"ein\"\n            placeholder=\"Enter 9-digit EIN\"\n            autocomplete=\"off\"\n            [htmlAttributes]=\"{\n              'aria-label': 'Organization EIN',\n              'aria-describedby': 'ein-help ein-error',\n              maxlength: '9',\n              inputmode: 'numeric',\n              pattern: '[0-9]{9}',\n            }\"\n          />\n          @if (signupForm.controls.ein.touched && signupForm.controls.ein.invalid) {\n            <small id=\"ein-error\" class=\"form-error\">Enter exactly 9 numeric digits.</small>\n          }\n        </div>\n      }\n\n      @if (submitted && signupForm.invalid) {\n        <p class=\"form-error\" role=\"alert\">\n          Please complete the required fields and password rules.\n        </p>\n      }\n      @if (errorMessage) {\n        <p class=\"form-error\" role=\"alert\">{{ errorMessage }}</p>\n      }\n      @if (successMessage) {\n        <p class=\"form-success\" role=\"status\">{{ successMessage }}</p>\n      }\n      <button ejs-button class=\"signup-submit\" type=\"submit\" [disabled]=\"isSubmitting\">\n        {{ isSubmitting ? 'Creating account...' : 'Create Account' }}\n      </button>\n\n      @if (!isIndividual) {\n        <div class=\"signup-codes\">\n          <div>\n            @if (signupForm.controls.promoCode.value) {\n              <span\n                >Promo Code: <strong>{{ signupForm.controls.promoCode.value }}</strong></span\n              >\n              <button\n                ejs-button\n                type=\"button\"\n                cssClass=\"e-flat\"\n                aria-label=\"Remove promo code\"\n                (click)=\"signupForm.controls.promoCode.setValue('')\"\n              >\n                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n              </button>\n            } @else {\n              <button\n                ejs-button\n                type=\"button\"\n                cssClass=\"e-flat\"\n                (click)=\"openCodeDialog('promoCode')\"\n              >\n                Use Promo Code\n              </button>\n            }\n          </div>\n          <div>\n            @if (signupForm.controls.referralCode.value) {\n              <span\n                >Referral Code: <strong>{{ signupForm.controls.referralCode.value }}</strong></span\n              >\n              <button\n                ejs-button\n                type=\"button\"\n                cssClass=\"e-flat\"\n                aria-label=\"Remove referral code\"\n                (click)=\"signupForm.controls.referralCode.setValue('')\"\n              >\n                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n              </button>\n            } @else {\n              <button\n                ejs-button\n                type=\"button\"\n                cssClass=\"e-flat\"\n                (click)=\"openCodeDialog('referralCode')\"\n              >\n                Use Referral Code\n              </button>\n            }\n          </div>\n        </div>\n      } @else {\n        <div class=\"signup-codes\">\n          @if (signupForm.controls.referralProgramCode.value) {\n            <span\n              >Referral Program Code:\n              <strong>{{ signupForm.controls.referralProgramCode.value }}</strong></span\n            >\n            <button\n              ejs-button\n              type=\"button\"\n              cssClass=\"e-flat\"\n              aria-label=\"Remove referral program code\"\n              (click)=\"signupForm.controls.referralProgramCode.setValue('')\"\n            >\n              <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n            </button>\n          } @else {\n            <button\n              ejs-button\n              type=\"button\"\n              cssClass=\"e-flat\"\n              (click)=\"openCodeDialog('referralProgramCode')\"\n            >\n              Use Referral Program Code\n            </button>\n          }\n        </div>\n      }\n\n      <a routerLink=\"/auth/login\" [queryParams]=\"query.merge()\" class=\"form-link\"\n        >Already have account? <strong>Login</strong></a\n      >\n    </form>\n  </div>\n</section>\n\n@if (codeDialog) {\n  <ejs-dialog\n    [header]=\"codeDialogTitle\"\n    [visible]=\"true\"\n    [isModal]=\"true\"\n    [showCloseIcon]=\"true\"\n    width=\"440px\"\n    (close)=\"closeCodeDialog()\"\n  >\n    <ng-template #content>\n      <form [formGroup]=\"codeForm\" (ngSubmit)=\"applyCode()\" class=\"signup-code-dialog\">\n        <label for=\"signup-code\">{{ codeDialogTitle }}</label>\n        <ejs-textbox\n          id=\"signup-code\"\n          formControlName=\"code\"\n          [placeholder]=\"'Enter ' + codeDialogTitle\"\n          [htmlAttributes]=\"{ 'aria-label': codeDialogTitle }\"\n        />\n        @if (codeForm.controls.code.touched && codeForm.controls.code.invalid) {\n          <p class=\"form-error\" role=\"alert\">Enter a code up to 24 characters.</p>\n        }\n        <div class=\"code-dialog-actions\">\n          <button ejs-button type=\"submit\" [isPrimary]=\"true\" cssClass=\"platform-popup-apply\">\n            Apply\n          </button>\n          <button ejs-button type=\"button\" (click)=\"closeCodeDialog()\">Cancel</button>\n        </div>\n      </form>\n    </ng-template>\n  </ejs-dialog>\n}\n", styles: [":host {\n  display: block;\n}\n\n.signup-greeting {\n  width: 42px;\n  height: auto;\n  vertical-align: middle;\n}\n\n.auth-form-secrtion {\n  padding: 80px 20px;\n  min-height: 85vh;\n  background: url('/assets/web-source/images/new-ui-image/login-bg.png') center / cover;\n}\n\n.signup-container {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n  align-items: center;\n  gap: 40px;\n  max-width: 1240px;\n  margin: 0 auto;\n}\n\n.side-auth-image img {\n  display: block;\n  width: 100%;\n  height: auto;\n}\n.side-auth-form {\n  min-width: 0;\n  padding: 15px;\n}\n.page-main-title {\n  margin: 0 0 24px;\n  font-size: clamp(1.875rem, 3vw, 2.875rem);\n  color: #231849;\n}\n.page-main-title span {\n  font-weight: 400;\n}\n.account-type-links {\n  display: flex;\n  gap: 24px;\n  margin-bottom: 20px;\n}\n.account-type-links a {\n  color: #544564;\n  text-decoration: none;\n}\n.account-type-links a[aria-current='page'] {\n  color: #5b2ca0;\n  font-weight: 700;\n  text-decoration: underline;\n  text-underline-offset: 5px;\n}\n.selected-plan-summary {\n  margin-bottom: 24px;\n}\n.selected-plan-summary p {\n  margin: 6px 0;\n}\n.signup-field {\n  margin-bottom: 20px;\n}\n.signup-field label,\n.signup-code-dialog label {\n  display: block;\n  margin-bottom: 8px;\n  font-weight: 600;\n}\n.password-field {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.password-field ejs-textbox {\n  flex: 1;\n  min-width: 0;\n}\n.password-toggle {\n  flex: 0 0 40px;\n}\n.password-rules {\n  padding: 0;\n  list-style: none;\n  font-size: 13px;\n  color: #a22132;\n  margin: 12px 0 0;\n}\n.password-rules li {\n  margin: 5px 0;\n}\n.password-rules .rule-met {\n  color: #087947;\n}\n.signup-codes {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  gap: 12px;\n  margin: 20px 0;\n}\n.signup-codes strong {\n  overflow-wrap: anywhere;\n}\n.signup-submit.e-btn {\n  width: 100%;\n  border: 0;\n  padding: 15px 20px;\n  text-transform: none;\n  font-weight: 600;\n}\n.signup-submit.e-btn:disabled {\n  opacity: 0.65;\n}\n.form-link {\n  display: block;\n  text-align: center;\n  margin-top: 20px;\n  color: #231849;\n  font-size: 14px;\n  text-decoration: none;\n}\n.form-link:hover {\n  color: #c70039;\n}\n.form-error {\n  display: block;\n  color: #a22132;\n  font-size: 14px;\n  margin-top: 8px;\n}\n.form-success {\n  color: #087947;\n}\n.code-dialog-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  margin-top: 24px;\n}\n\n@media (max-width: 767px) {\n  .auth-form-secrtion {\n    padding: 30px 16px;\n  }\n  .signup-container {\n    grid-template-columns: minmax(0, 1fr);\n    gap: 24px;\n  }\n  .side-auth-image {\n    max-width: 320px;\n    margin: auto;\n  }\n  .side-auth-form {\n    padding: 0;\n  }\n}\n"] }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SignupPage, { className: "SignupPage", filePath: "src/app/features/auth/signup.page.ts", lineNumber: 24 }); })();
