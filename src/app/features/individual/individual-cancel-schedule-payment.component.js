import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
export class IndividualCancelSchedulePaymentComponent {
    static ɵfac = function IndividualCancelSchedulePaymentComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || IndividualCancelSchedulePaymentComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IndividualCancelSchedulePaymentComponent, selectors: [["app-individual-cancel-schedule-payment"]], decls: 11, vars: 0, consts: [[1, "inside-body-content", "individual-web-page"], [1, "individual-status-page"], [1, "individual-status-card"], [1, "individual-status-kicker"], ["ejs-button", "", "routerLink", "/individualdashboard", 1, "btn", "custom-btn", "addstoreBtn", "py-2"]], template: function IndividualCancelSchedulePaymentComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main", 0)(1, "section", 1)(2, "article", 2)(3, "span", 3);
            i0.ɵɵtext(4, "Scheduled Payment");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "h1");
            i0.ɵɵtext(6, "Payment Cancelled");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "p");
            i0.ɵɵtext(8, "Your scheduled payment has been cancelled successfully.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "a", 4);
            i0.ɵɵtext(10, "Return to Dashboard");
            i0.ɵɵelementEnd()()()();
        } }, dependencies: [ButtonModule, i1.ButtonComponent, RouterLink], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IndividualCancelSchedulePaymentComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-cancel-schedule-payment', imports: [ButtonModule, RouterLink], template: "<main class=\"inside-body-content individual-web-page\">\n  <section class=\"individual-status-page\">\n    <article class=\"individual-status-card\">\n      <span class=\"individual-status-kicker\">Scheduled Payment</span>\n      <h1>Payment Cancelled</h1>\n      <p>Your scheduled payment has been cancelled successfully.</p>\n      <a ejs-button routerLink=\"/individualdashboard\" class=\"btn custom-btn addstoreBtn py-2\"\n        >Return to Dashboard</a\n      >\n    </article>\n  </section>\n</main>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IndividualCancelSchedulePaymentComponent, { className: "IndividualCancelSchedulePaymentComponent", filePath: "src/app/features/individual/individual-cancel-schedule-payment.component.ts", lineNumber: 12 }); })();
