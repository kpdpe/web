import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AuthService } from '../../core/auth/auth.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { appEnvironment } from '../../core/config/app-environment';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
function WhiteLabelSignupComponent_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h4", 5);
    i0.ɵɵtext(1, " To make a pledge you must have an Individual account to ");
    i0.ɵɵelementStart(2, "span", 13);
    i0.ɵɵtext(3, "manage your pledge.");
    i0.ɵɵelementEnd()();
} }
function WhiteLabelSignupComponent_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h6", 14);
    i0.ɵɵtext(1, " Signing up for recurring giving will allow you to make recurring donations to over");
    i0.ɵɵelement(2, "br");
    i0.ɵɵtext(3, "3 million nonprofits that are supported on the GiveAnywhere platform. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "hr");
    i0.ɵɵelementStart(5, "h6", 14);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "h4", 15);
    i0.ɵɵtext(8, " Recurring Giving ");
    i0.ɵɵelementStart(9, "span", 13);
    i0.ɵɵtext(10, "Sign Up/Sign In.");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate1(" You can track and manage all your giving activity to ", ctx_r0.organizationName(), " and other nonprofits you may choose to support on your dashboard. ");
} }
function WhiteLabelSignupComponent_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 16);
    i0.ɵɵtext(1, " To participate in recurring donations Sign Up or Sign In ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "div", 16);
    i0.ɵɵtext(3, "Banking Information Is Required");
    i0.ɵɵelementEnd();
} }
function WhiteLabelSignupComponent_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.errorMessage());
} }
function WhiteLabelSignupComponent_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 11);
    i0.ɵɵtext(1, "Sign Up");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("queryParams", ctx_r0.continuationParams);
} }
export class WhiteLabelSignupComponent {
    route = inject(ActivatedRoute);
    router = inject(Router);
    auth = inject(AuthService);
    sessions = inject(AuthSessionService);
    destroyRef = inject(DestroyRef);
    isPledge = this.route.snapshot.data['givingKind'] === 'pledge';
    organizationName = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "organizationName" }] : /* istanbul ignore next */ []));
    errorMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
    ready = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "ready" }] : /* istanbul ignore next */ []));
    campaignId = '';
    organizationId = '';
    continuationParams = {};
    returnUrl = '';
    ngOnInit() {
        const params = this.route.snapshot.queryParamMap;
        const legacy = this.legacyContext();
        this.campaignId =
            params.get('campaignId') || params.get('qrcode_id') || legacy?.campaignId || '';
        this.organizationId =
            params.get('ownerId') || params.get('organizationid') || legacy?.organizationId || '';
        this.organizationName.set(this.route.snapshot.paramMap.get('name') || 'this nonprofit');
        if (!this.campaignId.trim() || !this.organizationId.trim()) {
            this.errorMessage.set('This giving link is missing its organization or campaign. Return to the nonprofit giving page and reopen signup.');
            return;
        }
        const destination = this.isPledge ? '/individual/pledgedonation' : '/individual/recuringsetup';
        const context = {
            ...this.route.snapshot.queryParams,
            ownerId: this.organizationId,
            organizationid: this.organizationId,
            iswhitelabel: 'true',
        };
        // Carry context in the URL, not credentials or a fabricated authenticated session.
        delete context['returnUrl'];
        this.returnUrl = this.router
            .createUrlTree([destination, this.campaignId], { queryParams: context })
            .toString();
        this.continuationParams = { ...context, accountType: 'individual', returnUrl: this.returnUrl };
        this.ready.set(true);
        this.auth
            .getWhiteLabelCampaignInfo(this.campaignId)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
            next: (response) => {
                const name = response?.['organization'];
                if (typeof name === 'string' && name.trim())
                    this.organizationName.set(name);
            },
            error: () => this.errorMessage.set('The organization name could not be loaded. You can still sign in using this campaign link.'),
        });
    }
    continueGiving() {
        if (!this.ready())
            return;
        const type = this.sessions.session()?.accountType.toLowerCase();
        if (!this.sessions.isAuthenticated()) {
            void this.router.navigate(['/auth/login'], { queryParams: this.continuationParams });
        }
        else if (type === 'individual' || type === 'user') {
            void this.router.navigateByUrl(this.returnUrl);
        }
        else {
            this.errorMessage.set('An individual donor account is required. Sign in with your individual account to continue.');
        }
    }
    cancel() {
        if (!this.ready())
            return;
        const url = new URL(appEnvironment.campaignSiteUrl);
        url.searchParams.set('organizationid', this.organizationId);
        url.searchParams.set('qrcode_id', this.campaignId);
        for (const key of ['emailid', 'actionid']) {
            const value = this.route.snapshot.queryParamMap.get(key);
            if (value)
                url.searchParams.set(key, value);
        }
        localStorage.removeItem(this.isPledge ? 'whitelabelpledgedata' : 'whitelabelrecurringdata');
        this.redirectToGiving(url.toString());
    }
    redirectToGiving(url) {
        window.location.assign(url);
    }
    legacyContext() {
        try {
            const value = JSON.parse(localStorage.getItem(this.isPledge ? 'whitelabelpledgedata' : 'whitelabelrecurringdata') ||
                'null');
            return typeof value?.campaignId === 'string' && typeof value?.organizationId === 'string'
                ? value
                : null;
        }
        catch {
            return null;
        }
    }
    static ɵfac = function WhiteLabelSignupComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || WhiteLabelSignupComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: WhiteLabelSignupComponent, selectors: [["app-white-label-signup"]], hostAttrs: [1, "web-source-page"], decls: 17, vars: 6, consts: [["rel", "stylesheet", "href", i0.ɵɵtrustConstantResourceUrl `/assets/web-source/css/public-pages.css`], [1, "right_lines", "pledgeredline"], [1, "pricing-container", "short-box-container", "w-100"], [1, "container", "d-flex", "align-items-center"], [1, "inside-pledge-option"], [1, "banner-title", "text-center", "text-capitalize"], [1, "card", "border-none"], [1, "card-body"], ["role", "alert"], [1, "giving-actions"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", "sign-in", 3, "click", "disabled"], ["ejs-button", "", "routerLink", "/signup/individualsignup", 1, "btn", "custom-btn", "lightBtn", 3, "queryParams"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", 3, "click", "disabled"], [1, "light-text"], [1, "sub-textnew", "text-center"], [1, "banner-title", "text-center", "text-capitalize", "recurring-title"], [1, "sm-textes", "text-center"]], template: function WhiteLabelSignupComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "link", 0);
            i0.ɵɵelementStart(1, "div", 1)(2, "div", 2)(3, "article", 3)(4, "div", 4);
            i0.ɵɵconditionalCreate(5, WhiteLabelSignupComponent_Conditional_5_Template, 4, 0, "h4", 5)(6, WhiteLabelSignupComponent_Conditional_6_Template, 11, 1);
            i0.ɵɵelementStart(7, "div", 6)(8, "div", 7);
            i0.ɵɵconditionalCreate(9, WhiteLabelSignupComponent_Conditional_9_Template, 4, 0);
            i0.ɵɵconditionalCreate(10, WhiteLabelSignupComponent_Conditional_10_Template, 2, 1, "p", 8);
            i0.ɵɵelementStart(11, "div", 9)(12, "button", 10);
            i0.ɵɵlistener("click", function WhiteLabelSignupComponent_Template_button_click_12_listener() { return ctx.continueGiving(); });
            i0.ɵɵtext(13, " Sign In / Continue ");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(14, WhiteLabelSignupComponent_Conditional_14_Template, 2, 1, "a", 11);
            i0.ɵɵelementStart(15, "button", 12);
            i0.ɵɵlistener("click", function WhiteLabelSignupComponent_Template_button_click_15_listener() { return ctx.cancel(); });
            i0.ɵɵtext(16, " Cancel ");
            i0.ɵɵelementEnd()()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(5);
            i0.ɵɵconditional(ctx.isPledge ? 5 : 6);
            i0.ɵɵadvance(4);
            i0.ɵɵconditional(!ctx.isPledge ? 9 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.errorMessage() ? 10 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", !ctx.ready());
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.ready() ? 14 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", !ctx.ready());
        } }, dependencies: [ButtonModule, i1.ButtonComponent, RouterLink], styles: [".pledgeredline[_ngcontent-%COMP%] {\n  min-height: 100vh;\n}\n.inside-pledge-option[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  max-width: 890px;\n  margin: 0 auto;\n  width: 100%;\n  align-items: center;\n  padding: 80px 20px;\n  background: #f8f8f8;\n  border-top: 5px solid;\n}\n.inside-pledge-option[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n}\n.inside-pledge-option[_ngcontent-%COMP%]   .btn.custom-btn[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 10px;\n  padding: 10px 20px;\n}\n.inside-pledge-option[_ngcontent-%COMP%]   button.btn.custom-btn[_ngcontent-%COMP%]:not(.sign-in) {\n  background: #f9521d;\n  color: white;\n}\n.inside-pledge-option[_ngcontent-%COMP%]   .btn.custom-btn[_ngcontent-%COMP%]:hover {\n  background: #000;\n  color: white;\n  border-color: #000;\n}\n.inside-pledge-option[_ngcontent-%COMP%]   .banner-title[_ngcontent-%COMP%] {\n  font-size: 30px;\n  line-height: 40px;\n  margin-bottom: 0;\n}\n.recurring-title[_ngcontent-%COMP%] {\n  margin-top: 20px;\n}\n.sm-textes[_ngcontent-%COMP%] {\n  max-width: 660px;\n  font-size: 14px;\n  line-height: 23px;\n  font-style: italic;\n  margin: auto;\n}\nhr[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 1px dashed;\n  max-width: 600px;\n}\n.giving-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 12px;\n  margin-top: 20px;\n}\n@media (max-width: 600px) {\n  .inside-pledge-option[_ngcontent-%COMP%] {\n    padding: 40px 16px;\n  }\n  .giving-actions[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(WhiteLabelSignupComponent, [{
        type: Component,
        args: [{ selector: 'app-white-label-signup', imports: [ButtonModule, RouterLink], host: { class: 'web-source-page' }, template: "<link rel=\"stylesheet\" href=\"/assets/web-source/css/public-pages.css\" />\n<div class=\"right_lines pledgeredline\">\n  <div class=\"pricing-container short-box-container w-100\">\n    <article class=\"container d-flex align-items-center\">\n      <div class=\"inside-pledge-option\">\n        @if (isPledge) {\n          <h4 class=\"banner-title text-center text-capitalize\">\n            To make a pledge you must have an Individual account to\n            <span class=\"light-text\">manage your pledge.</span>\n          </h4>\n        } @else {\n          <h6 class=\"sub-textnew text-center\">\n            Signing up for recurring giving will allow you to make recurring donations to over<br />3\n            million nonprofits that are supported on the GiveAnywhere platform.\n          </h6>\n          <hr />\n          <h6 class=\"sub-textnew text-center\">\n            You can track and manage all your giving activity to {{ organizationName() }} and other\n            nonprofits you may choose to support on your dashboard.\n          </h6>\n          <h4 class=\"banner-title text-center text-capitalize recurring-title\">\n            Recurring Giving <span class=\"light-text\">Sign Up/Sign In.</span>\n          </h4>\n        }\n        <div class=\"card border-none\">\n          <div class=\"card-body\">\n            @if (!isPledge) {\n              <div class=\"sm-textes text-center\">\n                To participate in recurring donations Sign Up or Sign In\n              </div>\n              <div class=\"sm-textes text-center\">Banking Information Is Required</div>\n            }\n            @if (errorMessage()) {\n              <p role=\"alert\">{{ errorMessage() }}</p>\n            }\n            <div class=\"giving-actions\">\n              <button\n                ejs-button\n                type=\"button\"\n                class=\"btn custom-btn lightBtn sign-in\"\n                [disabled]=\"!ready()\"\n                (click)=\"continueGiving()\"\n              >\n                Sign In / Continue\n              </button>\n              @if (ready()) {\n                <a\n                  ejs-button\n                  routerLink=\"/signup/individualsignup\"\n                  [queryParams]=\"continuationParams\"\n                  class=\"btn custom-btn lightBtn\"\n                  >Sign Up</a\n                >\n              }\n              <button\n                ejs-button\n                type=\"button\"\n                class=\"btn custom-btn\"\n                [disabled]=\"!ready()\"\n                (click)=\"cancel()\"\n              >\n                Cancel\n              </button>\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </div>\n</div>\n", styles: [".pledgeredline {\n  min-height: 100vh;\n}\n.inside-pledge-option {\n  display: flex;\n  flex-direction: column;\n  max-width: 890px;\n  margin: 0 auto;\n  width: 100%;\n  align-items: center;\n  padding: 80px 20px;\n  background: #f8f8f8;\n  border-top: 5px solid;\n}\n.inside-pledge-option .card {\n  background: transparent;\n  border: none;\n}\n.inside-pledge-option .btn.custom-btn {\n  background: white;\n  border-radius: 10px;\n  padding: 10px 20px;\n}\n.inside-pledge-option button.btn.custom-btn:not(.sign-in) {\n  background: #f9521d;\n  color: white;\n}\n.inside-pledge-option .btn.custom-btn:hover {\n  background: #000;\n  color: white;\n  border-color: #000;\n}\n.inside-pledge-option .banner-title {\n  font-size: 30px;\n  line-height: 40px;\n  margin-bottom: 0;\n}\n.recurring-title {\n  margin-top: 20px;\n}\n.sm-textes {\n  max-width: 660px;\n  font-size: 14px;\n  line-height: 23px;\n  font-style: italic;\n  margin: auto;\n}\nhr {\n  width: 100%;\n  border: 1px dashed;\n  max-width: 600px;\n}\n.giving-actions {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 12px;\n  margin-top: 20px;\n}\n@media (max-width: 600px) {\n  .inside-pledge-option {\n    padding: 40px 16px;\n  }\n  .giving-actions > * {\n    width: 100%;\n  }\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(WhiteLabelSignupComponent, { className: "WhiteLabelSignupComponent", filePath: "src/app/features/auth/white-label-signup.component.ts", lineNumber: 16 }); })();
