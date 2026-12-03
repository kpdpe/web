import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/auth/auth.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-inputs";
const _c0 = () => ({ "aria-label": "Signup password", autocomplete: "new-password" });
function EinCheckComponent_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 6);
    i0.ɵɵtext(1, "Your signup details have expired. Return to signup to continue.");
    i0.ɵɵelementEnd();
} }
function EinCheckComponent_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 7);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.errorMessage());
} }
function EinCheckComponent_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 6);
    i0.ɵɵtext(1, "Creating your organization\u2026");
    i0.ɵɵelementEnd();
} }
function EinCheckComponent_Conditional_34_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 20);
    i0.ɵɵtext(1, "Enter your password of at least 8 characters.");
    i0.ɵɵelementEnd();
} }
export class EinCheckComponent {
    auth = inject(AuthService);
    router = inject(Router);
    route = inject(ActivatedRoute);
    destroyRef = inject(DestroyRef);
    draft = this.auth.getOrganizationSignupDraft();
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    accountCreated = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "accountCreated" }] : /* istanbul ignore next */ []));
    errorMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
    form = inject(FormBuilder).nonNullable.group({
        password: ['', [Validators.required, Validators.minLength(8)]],
    });
    correctEin() {
        if (this.busy())
            return;
        void this.router.navigate(['/signup/organizationsignup'], {
            queryParams: this.route.snapshot.queryParams,
        });
    }
    continueNewOrganization() {
        if (this.busy() || this.accountCreated())
            return;
        this.form.markAllAsTouched();
        if (!this.draft) {
            this.errorMessage.set('Your signup details have expired. Return to signup to continue.');
            return;
        }
        if (this.form.invalid)
            return;
        this.busy.set(true);
        this.errorMessage.set('');
        this.auth
            .registerOrganization({
            ...this.draft,
            password: this.form.controls.password.value,
            ignoreEin: true,
        })
            .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.busy.set(false)))
            .subscribe({
            next: (response) => {
                if (response?.status === 'failed_ein') {
                    this.errorMessage.set('The EIN is still not accepted. Correct the EIN or contact support.');
                    return;
                }
                if (typeof response?.account_id !== 'string' || !response.account_id.trim()) {
                    this.errorMessage.set('The server did not return an account ID. Sign in or contact support before repeating signup.');
                    return;
                }
                this.accountCreated.set(true);
                this.form.reset();
                this.auth.clearOrganizationSignupDraft();
                try {
                    this.auth.prepareEmailVerification(response.account_id, 'organization');
                }
                catch {
                    this.errorMessage.set('Your account was created, but verification context could not be saved. Sign in to continue; do not repeat signup.');
                    return;
                }
                void this.router.navigate(['/auth/emailverification'], {
                    queryParams: this.route.snapshot.queryParams,
                });
            },
            error: () => this.errorMessage.set('Unable to create your organization. Please check your details and retry.'),
        });
    }
    static ɵfac = function EinCheckComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || EinCheckComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: EinCheckComponent, selectors: [["app-eincheck"]], hostAttrs: [1, "web-source-page"], decls: 37, vars: 9, consts: [["rel", "stylesheet", "href", i0.ɵɵtrustConstantResourceUrl `/assets/web-source/css/public-pages.css`], [1, "inner-enpin-section"], [1, "container-new"], [1, "modal-dialog", "modal-dialog-centered", "epinoption-modal"], [1, "modal-content"], [1, "modal-body"], ["role", "status"], ["role", "alert"], [1, "row", "m-0", "w-100"], [1, "col-lg-5", "col-md-5", "col-sm-5", "col-12", "align-self-center"], [1, "modalLeftContentEPIN"], ["src", "/assets/web-source/onboarding/epin-fnd.png", "alt", "EIN not found", 1, "img-fluid", "epinNotFind"], [1, "epinInfo"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "verfiyBtnEPIN", 3, "click", "disabled"], [1, "col-lg-2", "col-md-2", "col-sm-2", "col-12"], [1, "divider_OR"], [1, "modalRightContentEpin"], ["src", "/assets/web-source/onboarding/new_login_1.png", "alt", "New organization", 1, "img-fluid", "epinNotFind"], [3, "ngSubmit", "formGroup"], ["type", "password", "formControlName", "password", "placeholder", "Signup password", 3, "htmlAttributes"], [1, "e-error"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "anotherEpinOption", 3, "disabled"]], template: function EinCheckComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "link", 0);
            i0.ɵɵelementStart(1, "section", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "h1");
            i0.ɵɵtext(7, "Verify your organization's EIN");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(8, EinCheckComponent_Conditional_8_Template, 2, 0, "p", 6);
            i0.ɵɵconditionalCreate(9, EinCheckComponent_Conditional_9_Template, 2, 1, "p", 7);
            i0.ɵɵconditionalCreate(10, EinCheckComponent_Conditional_10_Template, 2, 0, "p", 6);
            i0.ɵɵelementStart(11, "div", 8)(12, "div", 9)(13, "div", 10);
            i0.ɵɵelement(14, "img", 11);
            i0.ɵɵelementStart(15, "p", 12);
            i0.ɵɵtext(16, "Verify EIN is correctly entered.");
            i0.ɵɵelement(17, "br");
            i0.ɵɵtext(18, "If EIN is incorrect");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "button", 13);
            i0.ɵɵlistener("click", function EinCheckComponent_Template_button_click_19_listener() { return ctx.correctEin(); });
            i0.ɵɵtext(20, " Correct EIN ");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(21, "div", 14)(22, "div", 15)(23, "span");
            i0.ɵɵtext(24, "OR");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(25, "div", 9)(26, "div", 16);
            i0.ɵɵelement(27, "img", 17);
            i0.ɵɵelementStart(28, "p", 12);
            i0.ɵɵtext(29, "If this is a newly created organization");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "form", 18);
            i0.ɵɵlistener("ngSubmit", function EinCheckComponent_Template_form_ngSubmit_30_listener() { return ctx.continueNewOrganization(); });
            i0.ɵɵelementStart(31, "p");
            i0.ɵɵtext(32, "Re-enter your password to continue. We do not store signup passwords.");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(33, "ejs-textbox", 19);
            i0.ɵɵcontrolCreate();
            i0.ɵɵconditionalCreate(34, EinCheckComponent_Conditional_34_Template, 2, 0, "p", 20);
            i0.ɵɵelementStart(35, "button", 21);
            i0.ɵɵtext(36, " Continue as a new organization ");
            i0.ɵɵelementEnd()()()()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(8);
            i0.ɵɵconditional(!ctx.draft ? 8 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.errorMessage() ? 9 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.busy() ? 10 : -1);
            i0.ɵɵadvance(9);
            i0.ɵɵproperty("disabled", ctx.busy());
            i0.ɵɵadvance(11);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(8, _c0));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.form.controls.password.touched && ctx.form.controls.password.invalid ? 34 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.busy() || ctx.accountCreated() || !ctx.draft);
        } }, dependencies: [ReactiveFormsModule, i1.ɵNgNoValidate, i1.NgControlStatus, i1.NgControlStatusGroup, i1.FormGroupDirective, i1.FormControlName, ButtonModule, i2.ButtonComponent, TextBoxModule, i3.TextBoxComponent], styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n.row[_ngcontent-%COMP%] {\n  gap: 0;\n}\n.inner-enpin-section[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-light);\n  background-size: cover;\n  padding: 70px 20px;\n}\n.epinoption-modal[_ngcontent-%COMP%] {\n  max-width: 700px;\n  margin: auto;\n  text-align: center;\n  padding: 20px;\n  background: #f7f7f7;\n  border: 2px dashed #e7e7e7;\n}\n.img-fluid.imageEpin[_ngcontent-%COMP%] {\n  max-width: 150px;\n  margin: auto;\n  margin-bottom: 20px;\n  width: 100%;\n}\n.divider_OR[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 100%;\n  position: relative;\n}\n.divider_OR[_ngcontent-%COMP%]:after {\n  content: '';\n  border: 1px dashed #c5c5c5;\n  height: 100%;\n  width: 1px;\n  left: 50%;\n  transform: translateX(-50%);\n  position: absolute;\n  top: 0%;\n}\n.divider_OR[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  background: #f7f7f7;\n  position: relative;\n  z-index: 1;\n}\n.verfiyBtnEPIN[_ngcontent-%COMP%], \n.anotherEpinOption[_ngcontent-%COMP%] {\n  background: no-repeat;\n  border: none;\n  padding: 0px;\n  font-weight: 600;\n  color: #502488;\n}\n.verfiyBtnEPIN[_ngcontent-%COMP%]:hover, \n.verfiyBtnEPIN[_ngcontent-%COMP%]:focus, \n.anotherEpinOption[_ngcontent-%COMP%]:hover, \n.anotherEpinOption[_ngcontent-%COMP%]:focus {\n  background: transparent;\n  border: none !important;\n  outline: none;\n  color: #c70039 !important;\n}\n.epinInfo[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-style: italic;\n  padding: 5px 10px;\n  margin: 10px 0px;\n}\n.epinNotFind[_ngcontent-%COMP%] {\n  max-width: 200px;\n  max-height: 200px;\n  object-fit: contain;\n  min-height: 200px;\n}\n.epin-title-under[_ngcontent-%COMP%] {\n  font-size: 13px;\n  background: var(--%NS%bg-light);\n  padding: 10px;\n  border: 1px solid #efefef;\n  font-style: italic;\n  border-left: 3px solid #c7c7c7;\n  margin-bottom: 0px !important;\n}\n.modal.fade.show[_ngcontent-%COMP%] {\n  backdrop-filter: blur(2px);\n}\n\n@media screen and (max-width: 768px) {\n  .epinNotFind[_ngcontent-%COMP%] {\n    max-width: 200px;\n    max-height: 160px;\n    object-fit: contain;\n    min-height: 160px;\n  }\n}\n\n@media screen and (max-width: 569px) {\n  .divider_OR[_ngcontent-%COMP%]:after {\n    content: '';\n    border: 1px dashed #c5c5c5;\n    height: 1px;\n    width: 100%;\n    left: 50%;\n    transform: translate(-50%);\n    position: absolute;\n    top: 45%;\n  }\n  .divider_OR[_ngcontent-%COMP%] {\n    margin: 20px 0px;\n  }\n  .modalRightContentEpin[_ngcontent-%COMP%] {\n    padding: 30px 0px;\n  }\n  .divider_OR[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n    padding: 0px 20px;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(EinCheckComponent, [{
        type: Component,
        args: [{ selector: 'app-eincheck', imports: [ReactiveFormsModule, ButtonModule, TextBoxModule], host: { class: 'web-source-page' }, template: "<link rel=\"stylesheet\" href=\"/assets/web-source/css/public-pages.css\" />\n<section class=\"inner-enpin-section\">\n  <div class=\"container-new\">\n    <div class=\"modal-dialog modal-dialog-centered epinoption-modal\">\n      <div class=\"modal-content\">\n        <div class=\"modal-body\">\n          <h1>Verify your organization's EIN</h1>\n          @if (!draft) {\n            <p role=\"status\">Your signup details have expired. Return to signup to continue.</p>\n          }\n          @if (errorMessage()) {\n            <p role=\"alert\">{{ errorMessage() }}</p>\n          }\n          @if (busy()) {\n            <p role=\"status\">Creating your organization\u2026</p>\n          }\n          <div class=\"row m-0 w-100\">\n            <div class=\"col-lg-5 col-md-5 col-sm-5 col-12 align-self-center\">\n              <div class=\"modalLeftContentEPIN\">\n                <img\n                  src=\"/assets/web-source/onboarding/epin-fnd.png\"\n                  class=\"img-fluid epinNotFind\"\n                  alt=\"EIN not found\"\n                />\n                <p class=\"epinInfo\">Verify EIN is correctly entered.<br />If EIN is incorrect</p>\n                <button\n                  ejs-button\n                  type=\"button\"\n                  class=\"btn custom-btn verfiyBtnEPIN\"\n                  [disabled]=\"busy()\"\n                  (click)=\"correctEin()\"\n                >\n                  Correct EIN\n                </button>\n              </div>\n            </div>\n            <div class=\"col-lg-2 col-md-2 col-sm-2 col-12\">\n              <div class=\"divider_OR\"><span>OR</span></div>\n            </div>\n            <div class=\"col-lg-5 col-md-5 col-sm-5 col-12 align-self-center\">\n              <div class=\"modalRightContentEpin\">\n                <img\n                  src=\"/assets/web-source/onboarding/new_login_1.png\"\n                  class=\"img-fluid epinNotFind\"\n                  alt=\"New organization\"\n                />\n                <p class=\"epinInfo\">If this is a newly created organization</p>\n                <form [formGroup]=\"form\" (ngSubmit)=\"continueNewOrganization()\">\n                  <p>Re-enter your password to continue. We do not store signup passwords.</p>\n                  <ejs-textbox\n                    type=\"password\"\n                    formControlName=\"password\"\n                    placeholder=\"Signup password\"\n                    [htmlAttributes]=\"{\n                      'aria-label': 'Signup password',\n                      autocomplete: 'new-password',\n                    }\"\n                  />\n                  @if (form.controls.password.touched && form.controls.password.invalid) {\n                    <p class=\"e-error\">Enter your password of at least 8 characters.</p>\n                  }\n                  <button\n                    ejs-button\n                    type=\"submit\"\n                    class=\"btn custom-btn anotherEpinOption\"\n                    [disabled]=\"busy() || accountCreated() || !draft\"\n                  >\n                    Continue as a new organization\n                  </button>\n                </form>\n              </div>\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>\n  </div>\n</section>\n", styles: [":host {\n  display: block;\n}\n.row {\n  gap: 0;\n}\n.inner-enpin-section {\n  background: var(--bg-light);\n  background-size: cover;\n  padding: 70px 20px;\n}\n.epinoption-modal {\n  max-width: 700px;\n  margin: auto;\n  text-align: center;\n  padding: 20px;\n  background: #f7f7f7;\n  border: 2px dashed #e7e7e7;\n}\n.img-fluid.imageEpin {\n  max-width: 150px;\n  margin: auto;\n  margin-bottom: 20px;\n  width: 100%;\n}\n.divider_OR {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 100%;\n  position: relative;\n}\n.divider_OR:after {\n  content: '';\n  border: 1px dashed #c5c5c5;\n  height: 100%;\n  width: 1px;\n  left: 50%;\n  transform: translateX(-50%);\n  position: absolute;\n  top: 0%;\n}\n.divider_OR span {\n  background: #f7f7f7;\n  position: relative;\n  z-index: 1;\n}\n.verfiyBtnEPIN,\n.anotherEpinOption {\n  background: no-repeat;\n  border: none;\n  padding: 0px;\n  font-weight: 600;\n  color: #502488;\n}\n.verfiyBtnEPIN:hover,\n.verfiyBtnEPIN:focus,\n.anotherEpinOption:hover,\n.anotherEpinOption:focus {\n  background: transparent;\n  border: none !important;\n  outline: none;\n  color: #c70039 !important;\n}\n.epinInfo {\n  font-size: 14px;\n  font-style: italic;\n  padding: 5px 10px;\n  margin: 10px 0px;\n}\n.epinNotFind {\n  max-width: 200px;\n  max-height: 200px;\n  object-fit: contain;\n  min-height: 200px;\n}\n.epin-title-under {\n  font-size: 13px;\n  background: var(--bg-light);\n  padding: 10px;\n  border: 1px solid #efefef;\n  font-style: italic;\n  border-left: 3px solid #c7c7c7;\n  margin-bottom: 0px !important;\n}\n.modal.fade.show {\n  backdrop-filter: blur(2px);\n}\n\n@media screen and (max-width: 768px) {\n  .epinNotFind {\n    max-width: 200px;\n    max-height: 160px;\n    object-fit: contain;\n    min-height: 160px;\n  }\n}\n\n@media screen and (max-width: 569px) {\n  .divider_OR:after {\n    content: '';\n    border: 1px dashed #c5c5c5;\n    height: 1px;\n    width: 100%;\n    left: 50%;\n    transform: translate(-50%);\n    position: absolute;\n    top: 45%;\n  }\n  .divider_OR {\n    margin: 20px 0px;\n  }\n  .modalRightContentEpin {\n    padding: 30px 0px;\n  }\n  .divider_OR span {\n    padding: 0px 20px;\n  }\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(EinCheckComponent, { className: "EinCheckComponent", filePath: "src/app/features/auth/ein-check.component.ts", lineNumber: 17 }); })();
