import { ReferralDashboardComponent } from '../my-account/referral-dashboard.component';
import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import { Component } from '@angular/core';
import * as i0 from "@angular/core";
export class IndividualReferralsComponent {
    static ɵfac = function IndividualReferralsComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || IndividualReferralsComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IndividualReferralsComponent, selectors: [["app-individual-referrals"]], decls: 2, vars: 0, consts: [["title", "Referral", "titleLight", "Program", "active", "referrals", "heroImage", "/assets/individual-dashboard/referral-program.png"]], template: function IndividualReferralsComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "app-individual-feature-shell", 0);
            i0.ɵɵelement(1, "app-referral-dashboard");
            i0.ɵɵelementEnd();
        } }, dependencies: [IndividualFeatureShellComponent, ReferralDashboardComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IndividualReferralsComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-referrals', imports: [IndividualFeatureShellComponent, ReferralDashboardComponent], template: "<app-individual-feature-shell\n  title=\"Referral\"\n  titleLight=\"Program\"\n  active=\"referrals\"\n  heroImage=\"/assets/individual-dashboard/referral-program.png\"\n>\n  <app-referral-dashboard />\n</app-individual-feature-shell>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IndividualReferralsComponent, { className: "IndividualReferralsComponent", filePath: "src/app/features/individual/individual-referrals.component.ts", lineNumber: 12 }); })();
