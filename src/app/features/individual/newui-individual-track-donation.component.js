import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import { DonationTrackingComponent } from './donation-tracking.component';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
export class NewuiIndividualTrackDonationComponent {
    static ɵfac = function NewuiIndividualTrackDonationComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || NewuiIndividualTrackDonationComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: NewuiIndividualTrackDonationComponent, selectors: [["app-individual-track-donation"]], decls: 5, vars: 0, consts: [["title", "Track", "titleLight", "Donations", "active", "individualtrackdonation", "heroImage", "/assets/individual-dashboard/data-analytics.png"], [1, "individual-web-actions"], ["ejs-button", "", "routerLink", "/individualdashboard", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2"]], template: function NewuiIndividualTrackDonationComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "app-individual-feature-shell", 0)(1, "div", 1)(2, "a", 2);
            i0.ɵɵtext(3, "Go Back");
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(4, "app-donation-tracking");
            i0.ɵɵelementEnd();
        } }, dependencies: [ButtonModule, i1.ButtonComponent, IndividualFeatureShellComponent, RouterLink, DonationTrackingComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(NewuiIndividualTrackDonationComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-track-donation', imports: [ButtonModule, IndividualFeatureShellComponent, RouterLink, DonationTrackingComponent], template: "<app-individual-feature-shell\n  title=\"Track\"\n  titleLight=\"Donations\"\n  active=\"individualtrackdonation\"\n  heroImage=\"/assets/individual-dashboard/data-analytics.png\"\n>\n  <div class=\"individual-web-actions\">\n    <a\n      ejs-button\n      routerLink=\"/individualdashboard\"\n      class=\"ga-back-button btn custom-btn lightBtn py-2\"\n      >Go Back</a\n    >\n  </div>\n  <app-donation-tracking />\n</app-individual-feature-shell>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(NewuiIndividualTrackDonationComponent, { className: "NewuiIndividualTrackDonationComponent", filePath: "src/app/features/individual/newui-individual-track-donation.component.ts", lineNumber: 16 }); })();
