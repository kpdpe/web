import { Component, DestroyRef, inject, signal } from '@angular/core';
import { AI_PURPOSE_MIN_CHARACTERS, aiPurposeMinLength } from '../../core/config/ai-purpose-settings';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { catchError, distinctUntilChanged, filter, finalize, of, switchMap, takeUntil, throwError, } from 'rxjs';
import { AuthSessionService, organizationIdFor, } from '../../core/auth/auth-session.service';
import { MyAccountService } from '../my-account/my-account.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@syncfusion/ej2-angular-inputs";
const _c0 = () => ({ rows: "3", maxlength: "500" });
function NonprofitInfoComponent_Conditional_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 10);
    i0.ɵɵtext(1, "Loading organization types\u2026");
    i0.ɵɵelementEnd();
} }
function NonprofitInfoComponent_Conditional_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 10);
    i0.ɵɵtext(1, "Preparing your organization profile and secure onboarding\u2026");
    i0.ɵɵelementEnd();
} }
function NonprofitInfoComponent_Conditional_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 11);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.errorMessage());
} }
function NonprofitInfoComponent_Conditional_29_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 16);
    i0.ɵɵtext(1, "Organization type is required");
    i0.ɵɵelementEnd();
} }
function NonprofitInfoComponent_Conditional_38_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 16);
    i0.ɵɵtext(1, "A brief mission statement is required");
    i0.ɵɵelementEnd();
} }
function NonprofitInfoComponent_Conditional_38_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 16);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Please enter at least ", ctx_r0.purposeMinimum, " characters so we can generate a meaningful organization description.");
} }
function NonprofitInfoComponent_Conditional_38_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 16);
    i0.ɵɵtext(1, "Please keep your mission statement under 500 characters.");
    i0.ɵɵelementEnd();
} }
function NonprofitInfoComponent_Conditional_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, NonprofitInfoComponent_Conditional_38_Conditional_0_Template, 2, 0, "small", 16);
    i0.ɵɵconditionalCreate(1, NonprofitInfoComponent_Conditional_38_Conditional_1_Template, 2, 1, "small", 16);
    i0.ɵɵconditionalCreate(2, NonprofitInfoComponent_Conditional_38_Conditional_2_Template, 2, 0, "small", 16);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵconditional(ctx_r0.form.controls.causeStatement.hasError("required") ? 0 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.form.controls.causeStatement.hasError("minlength") ? 1 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.form.controls.causeStatement.hasError("maxlength") ? 2 : -1);
} }
export class NonprofitInfoComponent {
    purposeMinimum = AI_PURPOSE_MIN_CHARACTERS;
    accounts = inject(MyAccountService);
    sessions = inject(AuthSessionService);
    sessionChanges = toObservable(this.sessions.session);
    destroyRef = inject(DestroyRef);
    organizationTypes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "organizationTypes" }] : /* istanbul ignore next */ []));
    categoryFields = { text: 'name', value: 'category_id' };
    isLoading = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isLoading" }] : /* istanbul ignore next */ []));
    isSubmitting = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isSubmitting" }] : /* istanbul ignore next */ []));
    errorMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
    form = inject(FormBuilder).nonNullable.group({
        organizationType: ['', Validators.required],
        causeStatement: [
            '',
            [Validators.required, aiPurposeMinLength, Validators.maxLength(500)],
        ],
    });
    ngOnInit() {
        this.sessionChanges
            .pipe(distinctUntilChanged(sameAccountContext), switchMap((session) => {
            this.organizationTypes.set([]);
            this.errorMessage.set('');
            this.form.reset({
                organizationType: session?.organizationType ?? '',
                causeStatement: session?.causeStatement ?? '',
            });
            if (!session || session.accountType !== 'organization' || !organizationIdFor(session)) {
                this.isLoading.set(false);
                this.errorMessage.set('Sign in as the nonprofit organization to continue onboarding.');
                return of([]);
            }
            this.isLoading.set(true);
            return this.accounts.getOrganizationTypes(session).pipe(catchError(() => {
                this.errorMessage.set('Organization types could not be loaded. Please retry.');
                return of([]);
            }), finalize(() => this.isLoading.set(false)));
        }), takeUntilDestroyed(this.destroyRef))
            .subscribe((categories) => {
            this.organizationTypes.set(Array.isArray(categories)
                ? categories
                    .filter((category) => typeof category['category_id'] === 'string' &&
                    typeof category['name'] === 'string')
                    .map((category) => ({
                    category_id: String(category['category_id']),
                    name: String(category['name']),
                }))
                : []);
            if (!this.organizationTypes().length && !this.errorMessage()) {
                this.errorMessage.set('No organization types are available. Please retry later.');
            }
        });
    }
    submit() {
        if (this.isSubmitting() || this.isLoading())
            return;
        this.form.markAllAsTouched();
        if (this.form.invalid)
            return;
        const session = this.sessions.session();
        if (!session || session.accountType !== 'organization' || !organizationIdFor(session))
            return;
        const { organizationType, causeStatement } = this.form.getRawValue();
        const selectedType = this.organizationTypes().find((category) => category.category_id === organizationType);
        if (!selectedType) {
            this.errorMessage.set('Select an available organization type.');
            return;
        }
        this.isSubmitting.set(true);
        this.errorMessage.set('');
        this.accounts
            .generateOrganizationProfileRecommendation(session, organizationType, causeStatement)
            .pipe(switchMap((recommendation) => {
            if (!sameAccountContext(session, this.sessions.session())) {
                return throwError(() => new Error('The signed-in account changed.'));
            }
            if (!recommendation ||
                typeof recommendation.recommendation_id !== 'string' ||
                !recommendation.recommendation_id.trim()) {
                return throwError(() => new Error('The recommendation response did not include an ID.'));
            }
            return this.accounts.updateProfile(session, {
                types: [{ category_id: selectedType.category_id, category_name: selectedType.name }],
                ai_recommendation_id: recommendation.recommendation_id,
            });
        }), switchMap(() => {
            // A response from the previous organization must never update the new session.
            if (!sameAccountContext(session, this.sessions.session())) {
                return throwError(() => new Error('The signed-in account changed.'));
            }
            this.sessions.setSession({
                ...this.sessions.session(),
                organizationType,
                causeStatement,
            });
            return this.accounts.getOnboardingUrl(session);
        }), takeUntil(this.sessionChanges.pipe(filter((current) => !sameAccountContext(session, current)))), takeUntilDestroyed(this.destroyRef), finalize(() => this.isSubmitting.set(false)))
            .subscribe({
            next: (url) => {
                if (!sameAccountContext(session, this.sessions.session()))
                    return;
                if (!isSecureOnboardingUrl(url)) {
                    this.errorMessage.set('The server did not return a valid secure onboarding link. Please retry.');
                    return;
                }
                this.redirectToOnboarding(url);
            },
            error: () => this.errorMessage.set('Unable to complete nonprofit setup. Your information is retained; please retry.'),
        });
    }
    redirectToOnboarding(url) {
        window.location.assign(url);
    }
    static ɵfac = function NonprofitInfoComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || NonprofitInfoComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: NonprofitInfoComponent, selectors: [["app-nonprofit-info"]], hostAttrs: [1, "web-source-page"], decls: 43, vars: 21, consts: [["rel", "stylesheet", "href", i0.ɵɵtrustConstantResourceUrl `/assets/web-source/css/public-pages.css`], [1, "platform-onboarding-banner"], [1, "container-new"], [1, "light-text"], [1, "contact-form-section"], [1, "row"], [1, "col-lg-5", "col-md-5", "col-sm-12", "col-12", "nonprofit-introduction"], [1, "information"], [1, "col-lg-7", "col-md-7", "col-sm-12", "col-12", "align-self-center", "nonprofit-form-column"], [1, "query-send-form", 3, "ngSubmit", "formGroup"], ["role", "status"], ["role", "alert", 1, "e-error"], [1, "row", "mt-3", "d-flex", "justify-content-center"], [1, "col-lg-10", "col-md-10", "col-sm-10", "col-12", "nonprofit-field"], ["for", "organization_type"], ["id", "organization_type", "formControlName", "organizationType", "placeholder", "Select organization type", 1, "custom-form-control", 3, "fields", "dataSource", "readonly"], [1, "e-error"], ["for", "cause_statement"], ["id", "cause_statement", "cssClass", "platform-purpose-editor", "formControlName", "causeStatement", 3, "multiline", "htmlAttributes", "readonly", "placeholder"], [1, "text-end"], [1, "col-lg-10", "col-md-12", "col-sm-12", "col-12"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "submitRequestBtn", "pinkBtn", "w-100", 3, "disabled"]], template: function NonprofitInfoComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "link", 0);
            i0.ɵɵelementStart(1, "section", 1)(2, "div", 2)(3, "h1");
            i0.ɵɵtext(4, "Tell Us About Your ");
            i0.ɵɵelementStart(5, "span", 3);
            i0.ɵɵtext(6, "Nonprofit");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(7, "section", 4)(8, "div", 2)(9, "div", 5)(10, "div", 6)(11, "div", 7)(12, "h4")(13, "strong");
            i0.ɵɵtext(14, "Help donors understand your mission.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(15, "h4")(16, "strong");
            i0.ɵɵtext(17, "We'll use this to generate a polished, ready-to-use description for your organization page.");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(18, "div", 8)(19, "form", 9);
            i0.ɵɵlistener("ngSubmit", function NonprofitInfoComponent_Template_form_ngSubmit_19_listener() { return ctx.submit(); });
            i0.ɵɵconditionalCreate(20, NonprofitInfoComponent_Conditional_20_Template, 2, 0, "p", 10);
            i0.ɵɵconditionalCreate(21, NonprofitInfoComponent_Conditional_21_Template, 2, 0, "p", 10);
            i0.ɵɵconditionalCreate(22, NonprofitInfoComponent_Conditional_22_Template, 2, 1, "p", 11);
            i0.ɵɵelementStart(23, "div", 12)(24, "div", 13)(25, "label", 14)(26, "strong");
            i0.ɵɵtext(27, "Organization Type*");
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(28, "ejs-dropdownlist", 15);
            i0.ɵɵcontrolCreate();
            i0.ɵɵconditionalCreate(29, NonprofitInfoComponent_Conditional_29_Template, 2, 0, "small", 16);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(30, "div", 12)(31, "div", 13)(32, "label", 17)(33, "strong");
            i0.ɵɵtext(34, "Mission / Purpose*");
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(35, "ejs-textbox", 18);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(36, "div", 19);
            i0.ɵɵtext(37);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(38, NonprofitInfoComponent_Conditional_38_Template, 3, 3);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(39, "div", 12)(40, "div", 20)(41, "button", 21);
            i0.ɵɵtext(42, " Continue ");
            i0.ɵɵelementEnd()()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(19);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵattribute("aria-busy", ctx.isSubmitting() || ctx.isLoading());
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.isLoading() ? 20 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.isSubmitting() ? 21 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.errorMessage() ? 22 : -1);
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("fields", ctx.categoryFields)("dataSource", ctx.organizationTypes())("readonly", ctx.isLoading() || ctx.isSubmitting());
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.form.controls.organizationType.touched && ctx.form.controls.organizationType.invalid ? 29 : -1);
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("multiline", true)("htmlAttributes", i0.ɵɵpureFunction0(20, _c0))("readonly", ctx.isSubmitting())("placeholder", "Describe your nonprofit\u2019s mission (minimum " + ctx.purposeMinimum + " characters).");
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵclassProp("text-danger", ctx.form.controls.causeStatement.value.trim().length < ctx.purposeMinimum)("text-success", ctx.form.controls.causeStatement.value.trim().length >= ctx.purposeMinimum);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" Enter at least ", ctx.purposeMinimum, " characters. ");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.form.controls.causeStatement.touched ? 38 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("disabled", ctx.form.invalid || ctx.isSubmitting() || ctx.isLoading() || !ctx.organizationTypes().length);
        } }, dependencies: [ReactiveFormsModule, i1.ɵNgNoValidate, i1.NgControlStatus, i1.NgControlStatusGroup, i1.FormGroupDirective, i1.FormControlName, ButtonModule, i2.ButtonComponent, DropDownListModule, i3.DropDownListComponent, TextBoxModule, i4.TextBoxComponent], styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n.nonprofit-introduction[_ngcontent-%COMP%] {\n  color: var(--%NS%dark-blue);\n  padding: 2%;\n}\n.information[_ngcontent-%COMP%] {\n  margin-top: 5%;\n  margin-bottom: 23px;\n}\n.information[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]:first-child {\n  margin-bottom: 23px;\n}\n.nonprofit-form-column[_ngcontent-%COMP%] {\n  padding: 2%;\n}\n.query-send-form[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-family);\n}\n.nonprofit-field[_ngcontent-%COMP%] {\n  margin-bottom: 13px;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(NonprofitInfoComponent, [{
        type: Component,
        args: [{ selector: 'app-nonprofit-info', imports: [ReactiveFormsModule, ButtonModule, DropDownListModule, TextBoxModule], host: { class: 'web-source-page' }, template: "<link rel=\"stylesheet\" href=\"/assets/web-source/css/public-pages.css\" />\n<section class=\"platform-onboarding-banner\">\n  <div class=\"container-new\">\n    <h1>Tell Us About Your <span class=\"light-text\">Nonprofit</span></h1>\n  </div>\n</section>\n<section class=\"contact-form-section\">\n  <div class=\"container-new\">\n    <div class=\"row\">\n      <div class=\"col-lg-5 col-md-5 col-sm-12 col-12 nonprofit-introduction\">\n        <div class=\"information\">\n          <h4><strong>Help donors understand your mission.</strong></h4>\n          <h4>\n            <strong\n              >We'll use this to generate a polished, ready-to-use description for your organization\n              page.</strong\n            >\n          </h4>\n        </div>\n      </div>\n      <div class=\"col-lg-7 col-md-7 col-sm-12 col-12 align-self-center nonprofit-form-column\">\n        <form\n          class=\"query-send-form\"\n          [formGroup]=\"form\"\n          (ngSubmit)=\"submit()\"\n          [attr.aria-busy]=\"isSubmitting() || isLoading()\"\n        >\n          @if (isLoading()) {\n            <p role=\"status\">Loading organization types\u2026</p>\n          }\n          @if (isSubmitting()) {\n            <p role=\"status\">Preparing your organization profile and secure onboarding\u2026</p>\n          }\n          @if (errorMessage()) {\n            <p role=\"alert\" class=\"e-error\">{{ errorMessage() }}</p>\n          }\n          <div class=\"row mt-3 d-flex justify-content-center\">\n            <div class=\"col-lg-10 col-md-10 col-sm-10 col-12 nonprofit-field\">\n              <label for=\"organization_type\"><strong>Organization Type*</strong></label>\n              <ejs-dropdownlist\n                id=\"organization_type\"\n                [fields]=\"categoryFields\"\n                [dataSource]=\"organizationTypes()\"\n                formControlName=\"organizationType\"\n                class=\"custom-form-control\"\n                placeholder=\"Select organization type\"\n                [readonly]=\"isLoading() || isSubmitting()\"\n              />\n              @if (\n                form.controls.organizationType.touched && form.controls.organizationType.invalid\n              ) {\n                <small class=\"e-error\">Organization type is required</small>\n              }\n            </div>\n          </div>\n          <div class=\"row mt-3 d-flex justify-content-center\">\n            <div class=\"col-lg-10 col-md-10 col-sm-10 col-12 nonprofit-field\">\n              <label for=\"cause_statement\"><strong>Mission / Purpose*</strong></label>\n              <ejs-textbox\n                id=\"cause_statement\"\n                cssClass=\"platform-purpose-editor\"\n                formControlName=\"causeStatement\"\n                [multiline]=\"true\"\n                [htmlAttributes]=\"{ rows: '3', maxlength: '500' }\"\n                [readonly]=\"isSubmitting()\"\n                [placeholder]=\"'Describe your nonprofit\u2019s mission (minimum ' + purposeMinimum + ' characters).'\"\n              />\n              <div\n                class=\"text-end\"\n                [class.text-danger]=\"form.controls.causeStatement.value.trim().length < purposeMinimum\"\n                [class.text-success]=\"form.controls.causeStatement.value.trim().length >= purposeMinimum\"\n              >\n                Enter at least {{ purposeMinimum }} characters.\n              </div>\n              @if (form.controls.causeStatement.touched) {\n                @if (form.controls.causeStatement.hasError('required')) {\n                  <small class=\"e-error\">A brief mission statement is required</small>\n                }\n                @if (form.controls.causeStatement.hasError('minlength')) {\n                  <small class=\"e-error\"\n                    >Please enter at least {{ purposeMinimum }} characters so we can generate a meaningful\n                    organization description.</small\n                  >\n                }\n                @if (form.controls.causeStatement.hasError('maxlength')) {\n                  <small class=\"e-error\"\n                    >Please keep your mission statement under 500 characters.</small\n                  >\n                }\n              }\n            </div>\n          </div>\n          <div class=\"row mt-3 d-flex justify-content-center\">\n            <div class=\"col-lg-10 col-md-12 col-sm-12 col-12\">\n              <button\n                ejs-button\n                type=\"submit\"\n                class=\"btn custom-btn submitRequestBtn pinkBtn w-100\"\n                [disabled]=\"\n                  form.invalid || isSubmitting() || isLoading() || !organizationTypes().length\n                \"\n              >\n                Continue\n              </button>\n            </div>\n          </div>\n        </form>\n      </div>\n    </div>\n  </div>\n</section>\n", styles: [":host {\n  display: block;\n}\n.nonprofit-introduction {\n  color: var(--dark-blue);\n  padding: 2%;\n}\n.information {\n  margin-top: 5%;\n  margin-bottom: 23px;\n}\n.information h4:first-child {\n  margin-bottom: 23px;\n}\n.nonprofit-form-column {\n  padding: 2%;\n}\n.query-send-form {\n  font-family: var(--font-family);\n}\n.nonprofit-field {\n  margin-bottom: 13px;\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(NonprofitInfoComponent, { className: "NonprofitInfoComponent", filePath: "src/app/features/auth/nonprofit-info.component.ts", lineNumber: 37 }); })();
function sameAccountContext(first, second) {
    return (first?.accountId === second?.accountId &&
        first?.organizationId === second?.organizationId &&
        first?.accountType === second?.accountType &&
        first?.token === second?.token);
}
export function isSecureOnboardingUrl(value) {
    if (typeof value !== 'string')
        return false;
    try {
        const url = new URL(value);
        return url.protocol === 'https:' && !url.username && !url.password;
    }
    catch {
        return false;
    }
}
