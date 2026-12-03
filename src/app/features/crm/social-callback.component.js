import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { CrmOutreachService } from './crm-outreach.service';
import { socialCallbackPlatform } from './social-post.model';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
function SocialCallbackComponent_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 5);
    i0.ɵɵelement(1, "div", 8);
    i0.ɵɵelementStart(2, "h4");
    i0.ɵɵtext(3, "Connecting Social Account");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p", 9);
    i0.ɵɵtext(5, "Please wait while we secure your authorization token...");
    i0.ɵɵelementEnd()();
} }
function SocialCallbackComponent_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 6);
    i0.ɵɵelement(1, "i", 10);
    i0.ɵɵelementStart(2, "h4", 11);
    i0.ɵɵtext(3, "Connection Complete!");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p", 12);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 13);
    i0.ɵɵlistener("click", function SocialCallbackComponent_Conditional_6_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.goToPlatforms()); });
    i0.ɵɵtext(7, "Return to Social Platforms");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.successMessage());
} }
function SocialCallbackComponent_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 7);
    i0.ɵɵelement(1, "i", 14);
    i0.ɵɵelementStart(2, "h4", 15);
    i0.ɵɵtext(3, "Authorization Failed");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 16);
    i0.ɵɵlistener("click", function SocialCallbackComponent_Conditional_7_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.goToPlatforms()); });
    i0.ɵɵtext(7, "Back to Social Platforms");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.errorMessage());
} }
export class SocialCallbackComponent {
    route = inject(ActivatedRoute);
    router = inject(Router);
    sessions = inject(AuthSessionService);
    outreach = inject(CrmOutreachService);
    request;
    returnTimer;
    loading = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    errorMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
    successMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "successMessage" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        const params = this.route.snapshot.queryParamMap;
        const providerError = params.get('error_description') || params.get('error') || params.get('error_message');
        if (providerError) {
            this.fail(`Social platform authorization cancelled or failed: ${providerError}`);
            return;
        }
        // Provider state must never supply the authenticated tenant identity.
        const organizationId = organizationIdFor(this.sessions.session());
        if (!organizationId) {
            this.fail('Organization context not found. Please log in as an organization admin.');
            return;
        }
        const code = params.get('code')?.trim();
        if (!code) {
            this.fail('Authorization code missing from provider callback.');
            return;
        }
        const platform = socialCallbackPlatform(params.get('state') || '', params.get('platform') || sessionStorage.getItem('connecting_social_platform') || '');
        if (!platform) {
            this.fail('Social platform is missing. Please reconnect the account.');
            return;
        }
        const redirectUri = window.location.origin + window.location.pathname;
        this.request = this.outreach.completeSocialCallback(organizationId, platform, code, redirectUri).subscribe({
            next: () => {
                sessionStorage.removeItem('connecting_social_platform');
                this.loading.set(false);
                const platformTitle = platform.charAt(0).toUpperCase() + platform.slice(1);
                this.successMessage.set(`Successfully connected your ${platformTitle} account!`);
                this.returnTimer = setTimeout(() => this.goToPlatforms(), 1200);
            },
            error: (error) => {
                this.fail(error?.error?.message || error?.message || 'Failed to complete social account connection.');
            },
        });
    }
    goToPlatforms() {
        clearTimeout(this.returnTimer);
        void this.router.navigateByUrl('/crm/socialplatforms');
    }
    ngOnDestroy() {
        clearTimeout(this.returnTimer);
        this.request?.unsubscribe();
    }
    fail(message) {
        this.loading.set(false);
        this.errorMessage.set(message);
    }
    static ɵfac = function SocialCallbackComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SocialCallbackComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SocialCallbackComponent, selectors: [["app-social-callback"]], decls: 8, vars: 1, consts: [[1, "inside-body-content", "social-callback-page"], [1, "container-new"], [1, "row", "justify-content-center"], [1, "col-lg-6", "col-md-8", "col-12"], [1, "social-callback-card"], ["role", "status", "aria-live", "polite"], ["role", "status", "aria-live", "polite", 1, "callback-result"], ["role", "alert", 1, "callback-result"], ["aria-hidden", "true", 1, "callback-spinner"], [1, "callback-muted"], ["aria-hidden", "true", 1, "bi", "bi-check-circle-fill", "callback-icon", "callback-success"], [1, "callback-success"], [1, "callback-success-message"], ["ejs-button", "", "type", "button", 1, "btn", "btn-primary", "callback-return", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-exclamation-triangle-fill", "callback-icon", "callback-error"], [1, "callback-error"], ["ejs-button", "", "type", "button", 1, "btn", "btn-outline-secondary", "callback-return", 3, "click"]], template: function SocialCallbackComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main", 0)(1, "section", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4);
            i0.ɵɵconditionalCreate(5, SocialCallbackComponent_Conditional_5_Template, 6, 0, "div", 5)(6, SocialCallbackComponent_Conditional_6_Template, 8, 1, "div", 6)(7, SocialCallbackComponent_Conditional_7_Template, 8, 1, "div", 7);
            i0.ɵɵelementEnd()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(5);
            i0.ɵɵconditional(ctx.loading() ? 5 : ctx.successMessage() ? 6 : 7);
        } }, dependencies: [ButtonModule, i1.ButtonComponent], styles: [".social-callback-page[_ngcontent-%COMP%] { padding-block: 3rem; }\n.social-callback-page[_ngcontent-%COMP%]   .container-new[_ngcontent-%COMP%] { max-width: 1320px; margin-inline: auto; padding-inline: 12px; }\n.social-callback-page[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%] { display: flex; justify-content: center; }\n.social-callback-page[_ngcontent-%COMP%]   .col-lg-6[_ngcontent-%COMP%] { width: 50%; padding-inline: 12px; }\n.social-callback-card[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] { font-size: 1.5rem; line-height: 1.2; font-weight: 500; margin: 0 0 .5rem; }\n.social-callback-card[_ngcontent-%COMP%] { padding: 1.5rem; border-radius: 12px; background: #fff; box-shadow: 0 .125rem .25rem rgb(0 0 0 / 7.5%); text-align: center; }\n.callback-result[_ngcontent-%COMP%] { padding-block: 1rem; }\n.callback-icon[_ngcontent-%COMP%] { display: block; font-size: 3.5rem; margin-bottom: 1rem; }\n.callback-success[_ngcontent-%COMP%] { color: #198754; }\n.callback-error[_ngcontent-%COMP%] { color: #dc3545; }\n.social-callback-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { color: #6c757d; overflow-wrap: anywhere; }\n.callback-success-message[_ngcontent-%COMP%] { font-size: 1.25rem; font-weight: 300; }\n.callback-return[_ngcontent-%COMP%] { margin-top: 1rem; white-space: normal; max-width: 100%; text-transform: none; padding: .375rem .75rem; border: 1px solid #6c757d; border-radius: .375rem; box-shadow: none; font-size: 1rem; color: #6c757d; background: transparent; }\n.callback-return.btn-primary[_ngcontent-%COMP%] { background: #0d6efd; border-color: #0d6efd; color: #fff; }\n.callback-spinner[_ngcontent-%COMP%] { width: 3rem; height: 3rem; margin: 1rem auto; border: .25em solid #0d6efd; border-right-color: transparent; border-radius: 50%; animation: _ngcontent-%COMP%_callback-spin .75s linear infinite; }\n@keyframes _ngcontent-%COMP%_callback-spin { to { transform: rotate(360deg); } }\n@media (prefers-reduced-motion: reduce) { .callback-spinner[_ngcontent-%COMP%] { animation: none; } }\n@media (max-width: 991px) { .social-callback-page[_ngcontent-%COMP%]   .col-lg-6[_ngcontent-%COMP%] { width: 66.666667%; } }\n@media (max-width: 767px) { .social-callback-page[_ngcontent-%COMP%]   .col-lg-6[_ngcontent-%COMP%] { width: 100%; } }"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SocialCallbackComponent, [{
        type: Component,
        args: [{ selector: 'app-social-callback', imports: [ButtonModule], template: "<main class=\"inside-body-content social-callback-page\">\n  <section class=\"container-new\">\n    <div class=\"row justify-content-center\">\n      <div class=\"col-lg-6 col-md-8 col-12\">\n        <div class=\"social-callback-card\">\n          @if (loading()) {\n            <div role=\"status\" aria-live=\"polite\">\n              <div class=\"callback-spinner\" aria-hidden=\"true\"></div>\n              <h4>Connecting Social Account</h4>\n              <p class=\"callback-muted\">Please wait while we secure your authorization token...</p>\n            </div>\n          } @else if (successMessage()) {\n            <div class=\"callback-result\" role=\"status\" aria-live=\"polite\">\n              <i class=\"bi bi-check-circle-fill callback-icon callback-success\" aria-hidden=\"true\"></i>\n              <h4 class=\"callback-success\">Connection Complete!</h4>\n              <p class=\"callback-success-message\">{{ successMessage() }}</p>\n              <button ejs-button type=\"button\" class=\"btn btn-primary callback-return\" (click)=\"goToPlatforms()\">Return to Social Platforms</button>\n            </div>\n          } @else {\n            <div class=\"callback-result\" role=\"alert\">\n              <i class=\"bi bi-exclamation-triangle-fill callback-icon callback-error\" aria-hidden=\"true\"></i>\n              <h4 class=\"callback-error\">Authorization Failed</h4>\n              <p>{{ errorMessage() }}</p>\n              <button ejs-button type=\"button\" class=\"btn btn-outline-secondary callback-return\" (click)=\"goToPlatforms()\">Back to Social Platforms</button>\n            </div>\n          }\n        </div>\n      </div>\n    </div>\n  </section>\n</main>\n", styles: [".social-callback-page { padding-block: 3rem; }\n.social-callback-page .container-new { max-width: 1320px; margin-inline: auto; padding-inline: 12px; }\n.social-callback-page .row { display: flex; justify-content: center; }\n.social-callback-page .col-lg-6 { width: 50%; padding-inline: 12px; }\n.social-callback-card h4 { font-size: 1.5rem; line-height: 1.2; font-weight: 500; margin: 0 0 .5rem; }\n.social-callback-card { padding: 1.5rem; border-radius: 12px; background: #fff; box-shadow: 0 .125rem .25rem rgb(0 0 0 / 7.5%); text-align: center; }\n.callback-result { padding-block: 1rem; }\n.callback-icon { display: block; font-size: 3.5rem; margin-bottom: 1rem; }\n.callback-success { color: #198754; }\n.callback-error { color: #dc3545; }\n.social-callback-card p { color: #6c757d; overflow-wrap: anywhere; }\n.callback-success-message { font-size: 1.25rem; font-weight: 300; }\n.callback-return { margin-top: 1rem; white-space: normal; max-width: 100%; text-transform: none; padding: .375rem .75rem; border: 1px solid #6c757d; border-radius: .375rem; box-shadow: none; font-size: 1rem; color: #6c757d; background: transparent; }\n.callback-return.btn-primary { background: #0d6efd; border-color: #0d6efd; color: #fff; }\n.callback-spinner { width: 3rem; height: 3rem; margin: 1rem auto; border: .25em solid #0d6efd; border-right-color: transparent; border-radius: 50%; animation: callback-spin .75s linear infinite; }\n@keyframes callback-spin { to { transform: rotate(360deg); } }\n@media (prefers-reduced-motion: reduce) { .callback-spinner { animation: none; } }\n@media (max-width: 991px) { .social-callback-page .col-lg-6 { width: 66.666667%; } }\n@media (max-width: 767px) { .social-callback-page .col-lg-6 { width: 100%; } }\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SocialCallbackComponent, { className: "SocialCallbackComponent", filePath: "src/app/features/crm/social-callback.component.ts", lineNumber: 15 }); })();
