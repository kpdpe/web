import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { catchError, combineLatest, distinctUntilChanged, finalize, of, switchMap, throwError, } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { MyAccountService } from '../my-account/my-account.service';
import { IndividualService } from '../individual/individual.service';
import { isSecureOnboardingUrl } from './nonprofit-info.component';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
function StripeVerificationComponent_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 1);
    i0.ɵɵtext(1, "Verifying onboarding\u2026");
    i0.ɵɵelementEnd();
} }
function StripeVerificationComponent_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 2)(1, "p", 4);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 5);
    i0.ɵɵlistener("click", function StripeVerificationComponent_Conditional_2_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.retry()); });
    i0.ɵɵtext(4, "Retry");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.errorMessage());
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.isLoading());
} }
function StripeVerificationComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 3)(1, "section", 6)(2, "div", 7);
    i0.ɵɵelement(3, "img", 8);
    i0.ɵɵelementStart(4, "h1");
    i0.ɵɵtext(5, "Congratulations!!");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(6, "div", 2)(7, "section", 9)(8, "article", 2)(9, "div", 10)(10, "div", 11)(11, "h3", 12);
    i0.ɵɵtext(12, " You can start collecting donations for your General Fund and Campaigns through multiple channels ");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(13, "div", 10)(14, "div", 13)(15, "div", 14);
    i0.ɵɵelement(16, "img", 15);
    i0.ɵɵelementStart(17, "h1", 16);
    i0.ɵɵtext(18, "QR Code");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(19, "div", 17);
    i0.ɵɵelementStart(20, "p", 18);
    i0.ɵɵtext(21, "Everywhere");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(22, "div", 13)(23, "div", 14);
    i0.ɵɵelement(24, "img", 19);
    i0.ɵɵelementStart(25, "h1", 16);
    i0.ɵɵtext(26, "Web Donation");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(27, "div", 20);
    i0.ɵɵelementStart(28, "p", 18);
    i0.ɵɵtext(29, "Pages");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(30, "div", 13)(31, "div", 14);
    i0.ɵɵelement(32, "img", 21);
    i0.ɵɵelementStart(33, "h1", 16);
    i0.ɵɵtext(34, "GiveAnywhere Solutions");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(35, "div", 22);
    i0.ɵɵelementStart(36, "p", 18);
    i0.ɵɵtext(37, "Store.Events.Auction.Raffles");
    i0.ɵɵelementEnd()()()()()();
    i0.ɵɵelementStart(38, "div", 23);
    i0.ɵɵelement(39, "div", 24);
    i0.ɵɵelementStart(40, "div", 25)(41, "div", 26)(42, "button", 27);
    i0.ɵɵlistener("click", function StripeVerificationComponent_Conditional_3_Template_button_click_42_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.goToManagementConsole()); });
    i0.ɵɵelementStart(43, "span");
    i0.ɵɵelement(44, "i", 28);
    i0.ɵɵtext(45, "Management Console");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(46, "i", 29);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(47, "div", 26)(48, "button", 30);
    i0.ɵɵlistener("click", function StripeVerificationComponent_Conditional_3_Template_button_click_48_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.goToHomePage()); });
    i0.ɵɵelementStart(49, "span");
    i0.ɵɵelement(50, "i", 31);
    i0.ɵɵtext(51, "Home Page");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(52, "i", 29);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(53, "div", 26)(54, "button", 32);
    i0.ɵɵlistener("click", function StripeVerificationComponent_Conditional_3_Template_button_click_54_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.downloadPoster()); });
    i0.ɵɵelementStart(55, "span");
    i0.ɵɵelement(56, "i", 33);
    i0.ɵɵtext(57, "Download Poster");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(58, "i", 29);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(59, "div", 26)(60, "button", 32);
    i0.ɵɵlistener("click", function StripeVerificationComponent_Conditional_3_Template_button_click_60_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.downloadQrCode()); });
    i0.ɵɵelementStart(61, "span");
    i0.ɵɵelement(62, "i", 34);
    i0.ɵɵtext(63, "Download QR Code");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(64, "i", 29);
    i0.ɵɵelementEnd()()()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(54);
    i0.ɵɵproperty("disabled", !ctx_r1.posterUrl());
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("disabled", !ctx_r1.qrCodeUrl());
} }
export class StripeVerificationComponent {
    accounts = inject(MyAccountService);
    individual = inject(IndividualService);
    sessions = inject(AuthSessionService);
    sessionChanges = toObservable(this.sessions.session).pipe(distinctUntilChanged((previous, current) => previous?.accountId === current?.accountId &&
        previous?.organizationId === current?.organizationId &&
        previous?.accountType === current?.accountType &&
        previous?.token === current?.token));
    destroyRef = inject(DestroyRef);
    router = inject(Router);
    route = inject(ActivatedRoute);
    refreshVersion = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "refreshVersion" }] : /* istanbul ignore next */ []));
    refreshChanges = toObservable(this.refreshVersion);
    isLoading = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isLoading" }] : /* istanbul ignore next */ []));
    isReady = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isReady" }] : /* istanbul ignore next */ []));
    errorMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
    posterUrl = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "posterUrl" }] : /* istanbul ignore next */ []));
    qrCodeUrl = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "qrCodeUrl" }] : /* istanbul ignore next */ []));
    isIndividual = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isIndividual" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        combineLatest([this.sessionChanges, this.refreshChanges])
            .pipe(switchMap(([session]) => {
            this.isReady.set(false);
            this.posterUrl.set('');
            this.qrCodeUrl.set('');
            this.errorMessage.set('');
            this.isIndividual.set(['individual', 'user'].includes(session?.accountType ?? ''));
            if (!session || (!this.isIndividual() && session.accountType !== 'organization')) {
                this.isLoading.set(false);
                this.errorMessage.set('Sign in to the account being onboarded to continue.');
                return of(false);
            }
            this.isLoading.set(true);
            // Source's active flow refreshes status; its embedded Connect mount is commented out.
            // Recheck the server after bank setup instead of trusting the public ps=true flag.
            return this.accounts.getOnboardingAccountSession(session).pipe(switchMap(() => {
                if (!this.isCurrentSession(session))
                    return throwError(() => new Error('Account changed.'));
                return this.isIndividual()
                    ? this.accounts.completeIndividualOnboarding(session)
                    : this.accounts.completeOrganizationOnboarding(session);
            }), switchMap((result) => {
                if (!this.isCurrentSession(session))
                    return of(false);
                if (!result || typeof result !== 'object')
                    return throwError(() => new Error('Invalid onboarding response.'));
                if (typeof result.status === 'string')
                    this.sessions.setSession({
                        ...this.sessions.session(),
                        statusOfAccount: result.status,
                    });
                if (this.isIndividual())
                    return of(true);
                if (isSecureOnboardingUrl(result.poster_url))
                    this.posterUrl.set(result.poster_url);
                if (isSecureOnboardingUrl(result.qrcode_url))
                    this.qrCodeUrl.set(result.qrcode_url);
                if (result.require_upload_determination_letter === true) {
                    void this.router.navigate(['/signup/uploaddeterminationletter'], {
                        queryParams: this.route.snapshot.queryParams,
                    });
                    return of(false);
                }
                return this.accounts.getSubscription(session).pipe(switchMap((subscription) => {
                    if (!this.isCurrentSession(session))
                        return of(false);
                    if (!subscription?.['current_subscription_info'])
                        return throwError(() => new Error('Subscription information is missing.'));
                    this.sessions.setSession({
                        ...this.sessions.session(),
                        subscriptionInfo: subscription['current_subscription_info'],
                    });
                    const paymentSource = subscription['default_payment_source'];
                    if (paymentSource?.['wallet_id'])
                        return of(true);
                    return this.individual.getWallet(session).pipe(switchMap((wallet) => {
                        if (!this.isCurrentSession(session))
                            return of(false);
                        if (!wallet)
                            return throwError(() => new Error('Unable to check payment sources.'));
                        if (Array.isArray(wallet['bank_accounts']) && wallet['bank_accounts'].length)
                            return of(true);
                        void this.router.navigate(['/addbank'], {
                            queryParams: {
                                ...this.route.snapshot.queryParams,
                                onboarding: true,
                                issignup: true,
                            },
                        });
                        return of(false);
                    }));
                }));
            }), catchError(() => {
                if (this.isCurrentSession(session))
                    this.errorMessage.set('Unable to verify onboarding. Please retry.');
                return of(false);
            }), finalize(() => this.isLoading.set(false)));
        }), takeUntilDestroyed(this.destroyRef))
            .subscribe((ready) => this.isReady.set(ready));
    }
    retry() {
        this.refreshVersion.update((value) => value + 1);
    }
    goToManagementConsole() {
        if (this.isReady())
            void this.router.navigate([this.isIndividual() ? '/individualdashboard' : '/dashboard']);
    }
    goToHomePage() {
        if (this.isReady())
            void this.router.navigate([
                this.isIndividual() ? '/individualdashboard' : '/organization-dashboard',
            ]);
    }
    downloadPoster() {
        this.openDownload(this.posterUrl());
    }
    downloadQrCode() {
        this.openDownload(this.qrCodeUrl());
    }
    openDownload(url) {
        if (this.isReady() && isSecureOnboardingUrl(url))
            window.open(url, '_blank', 'noopener,noreferrer');
    }
    isCurrentSession(expected) {
        const current = this.sessions.session();
        return (current?.accountId === expected.accountId &&
            current.organizationId === expected.organizationId &&
            current.accountType === expected.accountType &&
            current.token === expected.token);
    }
    static ɵfac = function StripeVerificationComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || StripeVerificationComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: StripeVerificationComponent, selectors: [["app-stripe-verification"]], hostAttrs: [1, "web-source-page"], decls: 4, vars: 3, consts: [["rel", "stylesheet", "href", i0.ɵɵtrustConstantResourceUrl `/assets/web-source/css/public-pages.css`], ["role", "status", 1, "container-new"], [1, "container-new"], [1, "pb-5", "completion-panel"], ["role", "alert", 1, "e-error"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], [1, "platform-onboarding-banner"], [1, "container-new", "platform-onboarding-banner-content"], ["loading", "lazy", "decoding", "async", "src", "/assets/web-source/onboarding/congrts.png", "alt", "congrts", 1, "congrs-banner", "img-fluid", "mx-auto", "mb-2"], [1, "features-sections-list", "pt-5", "pb-3"], [1, "row"], [1, "col-lg-12", "col-md-12", "col-12"], ["data-aos", "zoom-in", "data-aos-offset", "0", "data-aos-anchor", ".features-sections-list", 1, "fs-4", "fw-normal", "text-center", "mb-5"], [1, "col-lg-4", "col-md-4", "col-sm-12", "col-12", "features-box-column"], ["data-aos", "fade-up", "data-aos-offset", "0", "data-aos-anchor", ".features-sections-list", 1, "features-card-box", "rounded", "shadow-sm", "d-block", "bg-white", "text-center"], ["loading", "lazy", "decoding", "async", "src", "/assets/web-source/onboarding/QR Code Every where.png", "alt", "mail-inbox", 1, "img-fluid", "mx-auto", "my-4"], [1, "section-title", "fs-4", "text-center"], [1, "w-50", "mx-auto", "my-3", "py-1", "rounded", "voilet-bg"], [1, "para", "text-center"], ["loading", "lazy", "decoding", "async", "src", "/assets/web-source/onboarding/Web DonationPages.png", "alt", "email", 1, "img-fluid", "mx-auto", "my-4"], [1, "w-50", "mx-auto", "my-3", "py-1", "rounded", "blue-bg"], ["loading", "lazy", "decoding", "async", "src", "/assets/web-source/onboarding/Go_Give_anywhere_Solutions.png", "alt", "reporting", 1, "img-fluid", "mx-auto", "my-4"], [1, "w-50", "mx-auto", "my-3", "py-1", "rounded", "green-bg"], [1, "onboarding-button"], ["id", "onboardingAccount"], [1, "row", "justify-content-center", "mt-4", "p-3", "rounded", "bg-white", "border"], [1, "col-lg-3", "col-md-6", "col-sm-6", "col-12"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "d-flex", "justify-content-between", "align-items-center", "whiteBtn", "mb-lg-0", "mb-md-2", "mb-sm-2", "mb-2", "w-100", "px-3", "px-2", 3, "click"], [1, "bi", "bi-columns-gap", "me-2"], [1, "bi", "bi-chevron-right"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "d-flex", "justify-content-between", "align-items-center", "mb-lg-0", "mb-md-2", "mb-sm-2", "mb-2", "whiteBtn", "w-100", "px-3", "px-2", 3, "click"], [1, "bi", "bi-house", "me-2"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "d-flex", "justify-content-between", "align-items-center", "mb-lg-0", "mb-md-2", "mb-sm-2", "mb-2", "whiteBtn", "w-100", "px-3", "px-2", 3, "click", "disabled"], [1, "bi", "bi-file-arrow-down", "me-2"], [1, "bi", "bi-qr-code", "me-2"]], template: function StripeVerificationComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "link", 0);
            i0.ɵɵconditionalCreate(1, StripeVerificationComponent_Conditional_1_Template, 2, 0, "p", 1);
            i0.ɵɵconditionalCreate(2, StripeVerificationComponent_Conditional_2_Template, 5, 2, "div", 2);
            i0.ɵɵconditionalCreate(3, StripeVerificationComponent_Conditional_3_Template, 65, 2, "div", 3);
        } if (rf & 2) {
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.isLoading() ? 1 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.errorMessage() ? 2 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.isReady() ? 3 : -1);
        } }, dependencies: [ButtonModule, i1.ButtonComponent], styles: [".my-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  margin-bottom: 15px;\n}\n\n.my-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 5px;\n}\n\n.my-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n\n.text-center[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n}\n\n.custom-btn[_ngcontent-%COMP%] {\n  padding: 15px 40px;\n  font-size: clamp(0.8125rem, 0.7128rem + 0.3191vw, 1rem);\n  color: #ffffff;\n  background-color: #502488;\n}\n\n.custom-btn.pinkBtn[_ngcontent-%COMP%] {\n  background-color: #f7545f;\n}\n\n.custom-btn[_ngcontent-%COMP%]:hover, \n.custom-btn[_ngcontent-%COMP%]:focus {\n  color: #ffffff;\n  background-color: #c70039 !important;\n  box-shadow: none;\n}\n\n.btn[_ngcontent-%COMP%] {\n  border-radius: 10px;\n}\n\n.features-card-icon[_ngcontent-%COMP%] {\n  max-width: 70px;\n  min-width: 350px;\n  min-height: 70px;\n  max-height: 70px;\n  object-fit: contain;\n  object-position: center;\n}\n\n.section-para[_ngcontent-%COMP%] {\n  font-size: clamp(0.875rem, 0.6786rem + 0.3571vw, 1rem);\n  color: var(--%NS%text-color);\n  line-height: 29px;\n  margin: 30px 0px;\n  text-align: center;\n}\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.completion-panel[_ngcontent-%COMP%] {\n  background: #f8f4fd;\n}\n.congrs-banner[_ngcontent-%COMP%], \n.features-card-box[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  max-width: 200px;\n}\n.features-card-box[_ngcontent-%COMP%]   img[src*='Go_Give_anywhere_Solutions'][_ngcontent-%COMP%] {\n  max-width: 300px;\n  min-height: 197px;\n  object-fit: contain;\n}\n.onboarding-button[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%] {\n  text-align: center;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(StripeVerificationComponent, [{
        type: Component,
        args: [{ selector: 'app-stripe-verification', imports: [ButtonModule], host: { class: 'web-source-page' }, template: "<link rel=\"stylesheet\" href=\"/assets/web-source/css/public-pages.css\" />\n@if (isLoading()) {\n  <p class=\"container-new\" role=\"status\">Verifying onboarding\u2026</p>\n}\n@if (errorMessage()) {\n  <div class=\"container-new\">\n    <p role=\"alert\" class=\"e-error\">{{ errorMessage() }}</p>\n    <button ejs-button type=\"button\" (click)=\"retry()\" [disabled]=\"isLoading()\">Retry</button>\n  </div>\n}\n@if (isReady()) {\n  <div class=\"pb-5 completion-panel\">\n    <section class=\"platform-onboarding-banner\">\n      <div class=\"container-new platform-onboarding-banner-content\">\n        <img\n          loading=\"lazy\"\n          decoding=\"async\"\n          class=\"congrs-banner img-fluid mx-auto mb-2\"\n          src=\"/assets/web-source/onboarding/congrts.png\"\n          alt=\"congrts\"\n        />\n        <h1>Congratulations!!</h1>\n      </div>\n    </section>\n\n    <div class=\"container-new\">\n      <section class=\"features-sections-list pt-5 pb-3\">\n        <article class=\"container-new\">\n          <div class=\"row\">\n            <div class=\"col-lg-12 col-md-12 col-12\">\n              <h3\n                class=\"fs-4 fw-normal text-center mb-5\"\n                data-aos=\"zoom-in\"\n                data-aos-offset=\"0\"\n                data-aos-anchor=\".features-sections-list\"\n              >\n                You can start collecting donations for your General Fund and Campaigns through\n                multiple channels\n              </h3>\n            </div>\n          </div>\n          <div class=\"row\">\n            <div class=\"col-lg-4 col-md-4 col-sm-12 col-12 features-box-column\">\n              <div\n                class=\"features-card-box rounded shadow-sm d-block bg-white text-center\"\n                data-aos=\"fade-up\"\n                data-aos-offset=\"0\"\n                data-aos-anchor=\".features-sections-list\"\n              >\n                <img\n                  loading=\"lazy\"\n                  decoding=\"async\"\n                  src=\"/assets/web-source/onboarding/QR Code Every where.png\"\n                  class=\"img-fluid mx-auto my-4\"\n                  alt=\"mail-inbox\"\n                />\n                <h1 class=\"section-title fs-4 text-center\">QR Code</h1>\n                <div class=\"w-50 mx-auto my-3 py-1 rounded voilet-bg\"></div>\n                <p class=\"para text-center\">Everywhere</p>\n              </div>\n            </div>\n\n            <div class=\"col-lg-4 col-md-4 col-sm-12 col-12 features-box-column\">\n              <div\n                class=\"features-card-box rounded shadow-sm d-block bg-white text-center\"\n                data-aos=\"fade-up\"\n                data-aos-offset=\"0\"\n                data-aos-anchor=\".features-sections-list\"\n              >\n                <img\n                  loading=\"lazy\"\n                  decoding=\"async\"\n                  src=\"/assets/web-source/onboarding/Web DonationPages.png\"\n                  class=\"img-fluid mx-auto my-4\"\n                  alt=\"email\"\n                />\n                <h1 class=\"section-title fs-4 text-center\">Web Donation</h1>\n                <div class=\"w-50 mx-auto my-3 py-1 rounded blue-bg\"></div>\n                <p class=\"para text-center\">Pages</p>\n              </div>\n            </div>\n\n            <div class=\"col-lg-4 col-md-4 col-sm-12 col-12 features-box-column\">\n              <div\n                class=\"features-card-box rounded shadow-sm d-block bg-white text-center\"\n                data-aos=\"fade-up\"\n                data-aos-offset=\"0\"\n                data-aos-anchor=\".features-sections-list\"\n              >\n                <img\n                  loading=\"lazy\"\n                  decoding=\"async\"\n                  src=\"/assets/web-source/onboarding/Go_Give_anywhere_Solutions.png\"\n                  class=\"img-fluid mx-auto my-4\"\n                  alt=\"reporting\"\n                />\n                <h1 class=\"section-title fs-4 text-center\">GiveAnywhere Solutions</h1>\n                <div class=\"w-50 mx-auto my-3 py-1 rounded green-bg\"></div>\n                <p class=\"para text-center\">Store.Events.Auction.Raffles</p>\n              </div>\n            </div>\n          </div>\n        </article>\n      </section>\n\n      <div class=\"onboarding-button\">\n        <div id=\"onboardingAccount\"></div>\n\n        <div class=\"row justify-content-center mt-4 p-3 rounded bg-white border\">\n          <div class=\"col-lg-3 col-md-6 col-sm-6 col-12\">\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"btn custom-btn d-flex justify-content-between align-items-center whiteBtn mb-lg-0 mb-md-2 mb-sm-2 mb-2 w-100 px-3 px-2\"\n              (click)=\"goToManagementConsole()\"\n            >\n              <span><i class=\"bi bi-columns-gap me-2\"></i>Management Console</span\n              ><i class=\"bi bi-chevron-right\"></i>\n            </button>\n          </div>\n          <div class=\"col-lg-3 col-md-6 col-sm-6 col-12\">\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"btn custom-btn d-flex justify-content-between align-items-center mb-lg-0 mb-md-2 mb-sm-2 mb-2 whiteBtn w-100 px-3 px-2\"\n              (click)=\"goToHomePage()\"\n            >\n              <span><i class=\"bi bi-house me-2\"></i>Home Page</span\n              ><i class=\"bi bi-chevron-right\"></i>\n            </button>\n          </div>\n          <div class=\"col-lg-3 col-md-6 col-sm-6 col-12\">\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"btn custom-btn d-flex justify-content-between align-items-center mb-lg-0 mb-md-2 mb-sm-2 mb-2 whiteBtn w-100 px-3 px-2\"\n              (click)=\"downloadPoster()\"\n              [disabled]=\"!posterUrl()\"\n            >\n              <span><i class=\"bi bi-file-arrow-down me-2\"></i>Download Poster</span\n              ><i class=\"bi bi-chevron-right\"></i>\n            </button>\n          </div>\n          <div class=\"col-lg-3 col-md-6 col-sm-6 col-12\">\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"btn custom-btn d-flex justify-content-between align-items-center mb-lg-0 mb-md-2 mb-sm-2 mb-2 whiteBtn w-100 px-3 px-2\"\n              (click)=\"downloadQrCode()\"\n              [disabled]=\"!qrCodeUrl()\"\n            >\n              <span><i class=\"bi bi-qr-code me-2\"></i>Download QR Code</span\n              ><i class=\"bi bi-chevron-right\"></i>\n            </button>\n          </div>\n        </div>\n      </div>\n    </div>\n  </div>\n}\n", styles: [".my-form .form-group {\n  margin-bottom: 15px;\n}\n\n.my-form label {\n  display: block;\n  margin-bottom: 5px;\n}\n\n.my-form {\n  display: flex;\n  flex-direction: column;\n}\n\n.text-center {\n  display: flex;\n  justify-content: center;\n}\n\n.custom-btn {\n  padding: 15px 40px;\n  font-size: clamp(0.8125rem, 0.7128rem + 0.3191vw, 1rem);\n  color: #ffffff;\n  background-color: #502488;\n}\n\n.custom-btn.pinkBtn {\n  background-color: #f7545f;\n}\n\n.custom-btn:hover,\n.custom-btn:focus {\n  color: #ffffff;\n  background-color: #c70039 !important;\n  box-shadow: none;\n}\n\n.btn {\n  border-radius: 10px;\n}\n\n.features-card-icon {\n  max-width: 70px;\n  min-width: 350px;\n  min-height: 70px;\n  max-height: 70px;\n  object-fit: contain;\n  object-position: center;\n}\n\n.section-para {\n  font-size: clamp(0.875rem, 0.6786rem + 0.3571vw, 1rem);\n  color: var(--text-color);\n  line-height: 29px;\n  margin: 30px 0px;\n  text-align: center;\n}\n\n:host {\n  display: block;\n}\n.completion-panel {\n  background: #f8f4fd;\n}\n.congrs-banner,\n.features-card-box img {\n  max-width: 200px;\n}\n.features-card-box img[src*='Go_Give_anywhere_Solutions'] {\n  max-width: 300px;\n  min-height: 197px;\n  object-fit: contain;\n}\n.onboarding-button .row {\n  text-align: center;\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(StripeVerificationComponent, { className: "StripeVerificationComponent", filePath: "src/app/features/auth/stripe-verification.component.ts", lineNumber: 26 }); })();
