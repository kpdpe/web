import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient, HttpBackend } from '@angular/common/http';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { catchError, of, take, timeout } from 'rxjs';
import { appEnvironment } from '../../core/config/app-environment';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
function EmailRedirectPage_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 2);
    i0.ɵɵlistener("click", function EmailRedirectPage_Conditional_5_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.continue()); });
    i0.ɵɵtext(1, "Continue");
    i0.ɵɵelementEnd();
} }
export function emailRedirectTarget(value) {
    try {
        const url = new URL(value ?? '');
        return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password
            ? url.href
            : '';
    }
    catch {
        return '';
    }
}
export class EmailRedirectPage {
    params = inject(ActivatedRoute).snapshot.queryParamMap;
    // Public email links must not require login or trigger authentication redirects on tracking errors.
    http = new HttpClient(inject(HttpBackend));
    target = emailRedirectTarget(this.params.get('targetUrl'));
    navigated = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "navigated" }] : /* istanbul ignore next */ []));
    constructor() {
        if (!this.target)
            return;
        const emailId = this.params.get('emailid');
        const actionId = this.params.get('actionid');
        if (!emailId || !actionId) {
            this.continue();
            return;
        }
        this.http
            .put(`${appEnvironment.apiBaseUrl}/organization/tracking/email/${encodeURIComponent(emailId)}/status`, {
            email_id: emailId,
            action_id: actionId,
            action_tracking: { action_id: actionId },
        })
            .pipe(timeout(3000), catchError(() => of(null)), take(1))
            .subscribe(() => this.continue());
    }
    continue() {
        if (this.target && !this.navigated()) {
            this.navigated.set(true);
            window.location.assign(this.target);
        }
    }
    static ɵfac = function EmailRedirectPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || EmailRedirectPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: EmailRedirectPage, selectors: [["app-email-redirect"]], decls: 6, vars: 3, consts: [[1, "container", "py-5"], ["ejs-button", "", "cssClass", "e-primary"], ["ejs-button", "", "cssClass", "e-primary", 3, "click"]], template: function EmailRedirectPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main", 0)(1, "h1");
            i0.ɵɵtext(2);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "p");
            i0.ɵɵtext(4);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(5, EmailRedirectPage_Conditional_5_Template, 2, 0, "button", 1);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.target ? "Opening your link" : "This link is invalid");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1(" ", ctx.target ? "You will be redirected shortly." : "Please check the original email for a valid link.", " ");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.target ? 5 : -1);
        } }, dependencies: [ButtonModule, i1.ButtonComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(EmailRedirectPage, [{
        type: Component,
        args: [{ selector: 'app-email-redirect', imports: [ButtonModule], template: "<main class=\"container py-5\">\n  <h1>{{ target ? 'Opening your link' : 'This link is invalid' }}</h1>\n  <p>\n    {{\n      target\n        ? 'You will be redirected shortly.'\n        : 'Please check the original email for a valid link.'\n    }}\n  </p>\n  @if (target) {\n    <button ejs-button cssClass=\"e-primary\" (click)=\"continue()\">Continue</button>\n  }\n</main>\n" }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(EmailRedirectPage, { className: "EmailRedirectPage", filePath: "src/app/features/email-redirect/email-redirect.page.ts", lineNumber: 25 }); })();
