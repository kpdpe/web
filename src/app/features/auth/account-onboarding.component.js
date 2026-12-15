import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { catchError, combineLatest, distinctUntilChanged, filter, finalize, forkJoin, of, switchMap, takeUntil, throwError, } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { MyAccountService } from '../my-account/my-account.service';
import { IndividualService } from '../individual/individual.service';
import { isSecureOnboardingUrl } from './nonprofit-info.component';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
function AccountOnboardingComponent_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 7);
    i0.ɵɵtext(1, "Checking onboarding status\u2026");
    i0.ɵɵelementEnd();
} }
function AccountOnboardingComponent_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 7);
    i0.ɵɵtext(1, "Please wait\u2026");
    i0.ɵɵelementEnd();
} }
function AccountOnboardingComponent_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "p", 9);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 10);
    i0.ɵɵlistener("click", function AccountOnboardingComponent_Conditional_12_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.retry()); });
    i0.ɵɵtext(3, " Retry ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.errorMessage());
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.isLoading() || ctx_r1.isSubmitting());
} }
function AccountOnboardingComponent_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 8);
    i0.ɵɵtext(1, "Sign Up is a simple 2 steps process");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "ol", 11)(3, "li", 12);
    i0.ɵɵelement(4, "i", 13);
    i0.ɵɵelementStart(5, "span", 14);
    i0.ɵɵtext(6, "1. Identity Verification");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "li");
    i0.ɵɵelement(8, "span", 15);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "li", 12);
    i0.ɵɵelement(10, "i", 16);
    i0.ɵɵelementStart(11, "span", 14);
    i0.ɵɵtext(12, "2. Banking Setup");
    i0.ɵɵelementEnd()()();
} }
function AccountOnboardingComponent_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 8);
    i0.ɵɵtext(1, "Your onboarding is complete! You can now access your dashboard.");
    i0.ɵɵelementEnd();
} }
function AccountOnboardingComponent_Conditional_15_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "h5", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 18);
    i0.ɵɵlistener("click", function AccountOnboardingComponent_Conditional_15_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.continue()); });
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.isOnboardingComplete() ? "You're All Set!" : "Let's Get Started", " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.isLoading() || ctx_r1.isSubmitting());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.isOnboardingComplete() ? "Go to Dashboard" : "Complete Onboarding", " ");
} }
export class AccountOnboardingComponent {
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
    hasOrganizationTypes = false;
    isLoading = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isLoading" }] : /* istanbul ignore next */ []));
    isSubmitting = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isSubmitting" }] : /* istanbul ignore next */ []));
    isOnboardingComplete = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isOnboardingComplete" }] : /* istanbul ignore next */ []));
    errorMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        combineLatest([this.sessionChanges, this.refreshChanges])
            .pipe(switchMap(([session]) => {
            this.isOnboardingComplete.set(null);
            this.hasOrganizationTypes = false;
            this.errorMessage.set('');
            if (!session || session.accountType !== 'organization') {
                this.isLoading.set(false);
                this.errorMessage.set('Sign in as your nonprofit organization to continue.');
                return of(null);
            }
            this.isLoading.set(true);
            return forkJoin({
                status: this.accounts.getOnboardingStatus(session),
                profile: this.accounts.getProfile(session),
            }).pipe(catchError(() => {
                this.errorMessage.set('Unable to check onboarding status. Please retry.');
                return of(null);
            }), finalize(() => this.isLoading.set(false)));
        }), takeUntilDestroyed(this.destroyRef))
            .subscribe((result) => {
            if (!result)
                return;
            if (typeof result.status !== 'boolean') {
                this.errorMessage.set('The server returned an invalid onboarding status. Please retry.');
                return;
            }
            this.isOnboardingComplete.set(result.status);
            this.hasOrganizationTypes =
                Array.isArray(result.profile['types']) && result.profile['types'].length > 0;
        });
    }
    retry() {
        this.refreshVersion.update((value) => value + 1);
    }
    continue() {
        const session = this.sessions.session();
        if (!session ||
            session.accountType !== 'organization' ||
            this.isLoading() ||
            this.isSubmitting() ||
            this.isOnboardingComplete() === null)
            return;
        if (!this.isOnboardingComplete() && !this.hasOrganizationTypes) {
            void this.router.navigate(['/signup/nonprofitinfo'], {
                queryParams: this.route.snapshot.queryParams,
            });
            return;
        }
        this.errorMessage.set('');
        this.isSubmitting.set(true);
        if (!this.isOnboardingComplete()) {
            this.accounts
                .getOnboardingUrl(session)
                .pipe(takeUntil(this.sessionChanges.pipe(filter((current) => !this.isCurrentSession(session, current)))), takeUntilDestroyed(this.destroyRef), finalize(() => this.isSubmitting.set(false)))
                .subscribe({
                next: (url) => {
                    if (!this.isCurrentSession(session))
                        return;
                    if (isSecureOnboardingUrl(url))
                        this.redirectToOnboarding(url);
                    else
                        this.errorMessage.set('The server did not return a valid secure onboarding link.');
                },
                error: () => this.errorMessage.set('Unable to start onboarding. Please retry.'),
            });
            return;
        }
        this.accounts
            .completeOrganizationOnboarding(session)
            .pipe(switchMap((result) => {
            if (!this.isCurrentSession(session))
                return throwError(() => new Error('Account changed.'));
            if (typeof result?.status === 'string')
                this.sessions.setSession({
                    ...this.sessions.session(),
                    statusOfAccount: result.status,
                });
            if (result?.require_upload_determination_letter === true) {
                void this.router.navigate(['/signup/uploaddeterminationletter'], {
                    queryParams: { ...this.route.snapshot.queryParams, flow: 'signup-onboarding' },
                });
                return of(null);
            }
            return this.accounts.getSubscription(session);
        }), switchMap((subscription) => {
            if (!subscription || !this.isCurrentSession(session))
                return of(null);
            const plan = subscription['current_subscription_info'];
            if (!plan || typeof plan['subscription'] !== 'string')
                return throwError(() => new Error('Subscription information is missing.'));
            this.sessions.setSession({ ...this.sessions.session(), subscriptionInfo: plan });
            const needsPayment = !plan['bypass_payment'] &&
                plan['subscription'] !== 'start' &&
                subscription['default_payment_source'] == null;
            if (!needsPayment)
                return of(false);
            return this.individual.getWallet(session).pipe(switchMap((wallet) => {
                if (!wallet)
                    return throwError(() => new Error('Unable to check payment sources.'));
                return of(!(Array.isArray(wallet['bank_accounts']) && wallet['bank_accounts'].length > 0));
            }));
        }), takeUntil(this.sessionChanges.pipe(filter((current) => !this.isCurrentSession(session, current)))), takeUntilDestroyed(this.destroyRef), finalize(() => this.isSubmitting.set(false)))
            .subscribe({
            next: (needsBank) => {
                if (needsBank === null || !this.isCurrentSession(session))
                    return;
                void this.router.navigate([needsBank ? '/addbank' : '/dashboard'], {
                    queryParams: needsBank
                        ? { ...this.route.snapshot.queryParams, onboarding: true, issignup: true }
                        : this.route.snapshot.queryParams,
                });
            },
            error: () => this.errorMessage.set('Unable to finish onboarding. Please retry; your account has not been marked complete here.'),
        });
    }
    redirectToOnboarding(url) {
        window.location.assign(url);
    }
    isCurrentSession(expected, current = this.sessions.session()) {
        return (current?.accountId === expected.accountId &&
            current.organizationId === expected.organizationId &&
            current.accountType === expected.accountType &&
            current.token === expected.token);
    }
    static ɵfac = function AccountOnboardingComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AccountOnboardingComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AccountOnboardingComponent, selectors: [["app-stripe"]], hostAttrs: [1, "web-source-page"], decls: 16, vars: 6, consts: [["rel", "stylesheet", "href", i0.ɵɵtrustConstantResourceUrl `/assets/web-source/css/public-pages.css`], [1, "platform-onboarding-banner"], [1, "container-new"], [1, "light-text"], [1, "py-5", "px-1", "onboarding-panel"], [1, "container-new", "p-3", "m-auto"], [1, "inner-boxes-thankyou"], ["role", "status"], [1, "para", "mb-3"], ["role", "alert", 1, "e-error"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], [1, "flowsteps-process", "d-flex", "flex-wrap", "align-items-center"], [1, "iconcircleone", "text-center"], ["aria-hidden", "true", 1, "bi", "bi-shield"], [1, "introtitleText"], [1, "line-divider-setup"], ["aria-hidden", "true", 1, "bi", "bi-bank"], [1, "min-titles"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "mx-auto", "mt-2", "mb-2", "px-3", "py-2", 3, "click", "disabled"]], template: function AccountOnboardingComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "link", 0);
            i0.ɵɵelementStart(1, "section", 1)(2, "div", 2)(3, "h1");
            i0.ɵɵtext(4, "Thank You For Choosing ");
            i0.ɵɵelementStart(5, "span", 3);
            i0.ɵɵtext(6, "GiveAnywhere");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(7, "section", 4)(8, "div", 5)(9, "div", 6);
            i0.ɵɵconditionalCreate(10, AccountOnboardingComponent_Conditional_10_Template, 2, 0, "p", 7);
            i0.ɵɵconditionalCreate(11, AccountOnboardingComponent_Conditional_11_Template, 2, 0, "p", 7);
            i0.ɵɵconditionalCreate(12, AccountOnboardingComponent_Conditional_12_Template, 4, 2);
            i0.ɵɵconditionalCreate(13, AccountOnboardingComponent_Conditional_13_Template, 13, 0);
            i0.ɵɵconditionalCreate(14, AccountOnboardingComponent_Conditional_14_Template, 2, 0, "p", 8);
            i0.ɵɵconditionalCreate(15, AccountOnboardingComponent_Conditional_15_Template, 4, 3);
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(10);
            i0.ɵɵconditional(ctx.isLoading() ? 10 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.isSubmitting() ? 11 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.errorMessage() ? 12 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.isOnboardingComplete() === false ? 13 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.isOnboardingComplete() === true ? 14 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.isOnboardingComplete() !== null ? 15 : -1);
        } }, dependencies: [ButtonModule, i1.ButtonComponent], styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n.onboarding-panel[_ngcontent-%COMP%] {\n  height: 100%;\n  box-shadow: none;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AccountOnboardingComponent, [{
        type: Component,
        args: [{ selector: 'app-stripe', imports: [ButtonModule], host: { class: 'web-source-page' }, template: "<link rel=\"stylesheet\" href=\"/assets/web-source/css/public-pages.css\" />\n<section class=\"platform-onboarding-banner\">\n  <div class=\"container-new\">\n    <h1>Thank You For Choosing <span class=\"light-text\">GiveAnywhere</span></h1>\n  </div>\n</section>\n<section class=\"py-5 px-1 onboarding-panel\">\n  <div class=\"container-new p-3 m-auto\">\n    <div class=\"inner-boxes-thankyou\">\n      @if (isLoading()) {\n        <p role=\"status\">Checking onboarding status\u2026</p>\n      }\n      @if (isSubmitting()) {\n        <p role=\"status\">Please wait\u2026</p>\n      }\n      @if (errorMessage()) {\n        <p role=\"alert\" class=\"e-error\">{{ errorMessage() }}</p>\n        <button\n          ejs-button\n          type=\"button\"\n          (click)=\"retry()\"\n          [disabled]=\"isLoading() || isSubmitting()\"\n        >\n          Retry\n        </button>\n      }\n      @if (isOnboardingComplete() === false) {\n        <p class=\"para mb-3\">Sign Up is a simple 2 steps process</p>\n        <ol class=\"flowsteps-process d-flex flex-wrap align-items-center\">\n          <li class=\"iconcircleone text-center\">\n            <i class=\"bi bi-shield\" aria-hidden=\"true\"></i\n            ><span class=\"introtitleText\">1. Identity Verification</span>\n          </li>\n          <li><span class=\"line-divider-setup\"></span></li>\n          <li class=\"iconcircleone text-center\">\n            <i class=\"bi bi-bank\" aria-hidden=\"true\"></i\n            ><span class=\"introtitleText\">2. Banking Setup</span>\n          </li>\n        </ol>\n      }\n      @if (isOnboardingComplete() === true) {\n        <p class=\"para mb-3\">Your onboarding is complete! You can now access your dashboard.</p>\n      }\n      @if (isOnboardingComplete() !== null) {\n        <h5 class=\"min-titles\">\n          {{ isOnboardingComplete() ? \"You're All Set!\" : \"Let's Get Started\" }}\n        </h5>\n        <button\n          ejs-button\n          type=\"button\"\n          class=\"btn custom-btn mx-auto mt-2 mb-2 px-3 py-2\"\n          (click)=\"continue()\"\n          [disabled]=\"isLoading() || isSubmitting()\"\n        >\n          {{ isOnboardingComplete() ? 'Go to Dashboard' : 'Complete Onboarding' }}\n        </button>\n      }\n    </div>\n  </div>\n</section>\n", styles: [":host {\n  display: block;\n}\n.onboarding-panel {\n  height: 100%;\n  box-shadow: none;\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AccountOnboardingComponent, { className: "AccountOnboardingComponent", filePath: "src/app/features/auth/account-onboarding.component.ts", lineNumber: 29 }); })();
