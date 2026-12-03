import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
export class RewardEligibilityComponent {
    sessions = inject(AuthSessionService);
    backLink = ['individual', 'user'].includes(this.sessions.session()?.accountType.toLowerCase() ?? '')
        ? '/individualdashboard'
        : '/dashboard';
    static ɵfac = function RewardEligibilityComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || RewardEligibilityComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: RewardEligibilityComponent, selectors: [["app-individual-reward-eligibility"]], decls: 15, vars: 1, consts: [["title", "Rewards", "titleLight", "Eligibility", "active", "rewardeligibility", "heroImage", "/assets/individual-dashboard/self-checkout.png"], [1, "individual-actions"], ["ejs-button", "", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", 3, "routerLink"], [1, "profile-settings", "p-4", "bg-white", "rounded", "shadow-sm"], [1, "row", "align-items-center"], [1, "col-md-6"], ["src", "/assets/individual-dashboard/rewards.jpg", "alt", "Rewards", 1, "img-fluid", "w-100"]], template: function RewardEligibilityComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "app-individual-feature-shell", 0)(1, "div", 1)(2, "a", 2);
            i0.ɵɵtext(3, "Go Back");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(4, "section", 3)(5, "div", 4)(6, "div", 5)(7, "h2");
            i0.ɵɵtext(8, "Coming Soon!");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "p");
            i0.ɵɵtext(10, "We want to reward your generosity.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "p");
            i0.ɵɵtext(12, "Stay Tuned!!");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(13, "div", 5);
            i0.ɵɵelement(14, "img", 6);
            i0.ɵɵelementEnd()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("routerLink", ctx.backLink);
        } }, dependencies: [ButtonModule, i1.ButtonComponent, RouterLink, IndividualFeatureShellComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(RewardEligibilityComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-reward-eligibility', imports: [ButtonModule, RouterLink, IndividualFeatureShellComponent], template: "<app-individual-feature-shell\n  title=\"Rewards\"\n  titleLight=\"Eligibility\"\n  active=\"rewardeligibility\"\n  heroImage=\"/assets/individual-dashboard/self-checkout.png\"\n>\n  <div class=\"individual-actions\">\n    <a ejs-button [routerLink]=\"backLink\" class=\"ga-back-button btn custom-btn lightBtn py-2\"\n      >Go Back</a\n    >\n  </div>\n  <section class=\"profile-settings p-4 bg-white rounded shadow-sm\">\n    <div class=\"row align-items-center\">\n      <div class=\"col-md-6\">\n        <h2>Coming Soon!</h2>\n        <p>We want to reward your generosity.</p>\n        <p>Stay Tuned!!</p>\n      </div>\n      <div class=\"col-md-6\">\n        <img src=\"/assets/individual-dashboard/rewards.jpg\" alt=\"Rewards\" class=\"img-fluid w-100\" />\n      </div>\n    </div>\n  </section>\n</app-individual-feature-shell>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(RewardEligibilityComponent, { className: "RewardEligibilityComponent", filePath: "src/app/features/individual/reward-eligibility.component.ts", lineNumber: 16 }); })();
