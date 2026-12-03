import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { CrmService, objectFromApi } from './crm.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
function UnsubscribePage_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 1);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.message());
} }
function UnsubscribePage_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 3);
    i0.ɵɵlistener("click", function UnsubscribePage_Conditional_4_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.update(true)); });
    i0.ɵɵtext(3, "I'd rather stay");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 3);
    i0.ɵɵlistener("click", function UnsubscribePage_Conditional_4_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.update(false)); });
    i0.ɵɵtext(5, "Unsubscribe me");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Do you want to stop receiving marketing communication at ", ctx_r0.email(), "?");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
} }
export class UnsubscribePage {
    service = inject(CrmService);
    route = inject(ActivatedRoute);
    organizationId = this.route.snapshot.queryParamMap.get('organizationid') || '';
    contactId = this.route.snapshot.queryParamMap.get('contactid') || '';
    email = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "email" }] : /* istanbul ignore next */ []));
    message = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    constructor() {
        if (!this.organizationId || !this.contactId) {
            this.message.set('This email preference link is incomplete.');
            return;
        }
        this.service.getContact(this.organizationId, this.contactId).subscribe({
            next: (r) => {
                const c = objectFromApi(r, 'donor_contact', 'contact');
                this.email.set(c.email || '');
            },
            error: () => this.message.set('Unable to load email preferences. Please retry.'),
        });
    }
    update(optIn) {
        if (this.busy() || !this.email())
            return;
        this.busy.set(true);
        this.service
            .updatePublicEmailPreference(this.organizationId, this.contactId, this.email().trim(), optIn)
            .subscribe({
            next: () => {
                this.busy.set(false);
                this.message.set('Your email preference is updated.');
                this.email.set('');
            },
            error: () => {
                this.busy.set(false);
                this.message.set('Unable to update your preference. Please retry.');
            },
        });
    }
    static ɵfac = function UnsubscribePage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || UnsubscribePage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: UnsubscribePage, selectors: [["app-unsubscribe-page"]], decls: 7, vars: 2, consts: [[1, "container-new", "py-5"], ["role", "status"], ["routerLink", "/home"], ["ejs-button", "", 3, "click", "disabled"]], template: function UnsubscribePage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main", 0)(1, "h1");
            i0.ɵɵtext(2, "Email Preferences");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(3, UnsubscribePage_Conditional_3_Template, 2, 1, "p", 1);
            i0.ɵɵconditionalCreate(4, UnsubscribePage_Conditional_4_Template, 6, 3);
            i0.ɵɵelementStart(5, "a", 2);
            i0.ɵɵtext(6, "Return Home");
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.message() ? 3 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.email() ? 4 : -1);
        } }, dependencies: [ButtonModule, i1.ButtonComponent, RouterLink], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(UnsubscribePage, [{
        type: Component,
        args: [{ selector: 'app-unsubscribe-page', imports: [ButtonModule, RouterLink], template: "<main class=\"container-new py-5\">\n  <h1>Email Preferences</h1>\n  @if (message()) {\n    <p role=\"status\">{{ message() }}</p>\n  }\n  @if (email()) {\n    <p>Do you want to stop receiving marketing communication at {{ email() }}?</p>\n    <button ejs-button [disabled]=\"busy()\" (click)=\"update(true)\">I'd rather stay</button>\n    <button ejs-button [disabled]=\"busy()\" (click)=\"update(false)\">Unsubscribe me</button>\n  }\n  <a routerLink=\"/home\">Return Home</a>\n</main>\n" }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(UnsubscribePage, { className: "UnsubscribePage", filePath: "src/app/features/crm/unsubscribe.page.ts", lineNumber: 11 }); })();
