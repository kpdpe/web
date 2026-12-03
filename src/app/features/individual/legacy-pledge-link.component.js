import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
export class LegacyPledgeLinkComponent {
    static ɵfac = function LegacyPledgeLinkComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || LegacyPledgeLinkComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: LegacyPledgeLinkComponent, selectors: [["app-legacy-pledge-link"]], decls: 10, vars: 1, consts: [["title", "Pledge", "titleLight", "Donations", "active", "pledgedonation", "heroImage", "/assets/individual-dashboard/pledge-donate-sm.png"], ["aria-labelledby", "legacy-pledge-heading", 1, "individual-form-panel"], ["id", "legacy-pledge-heading"], ["ejs-button", "", "routerLink", "/individualdashboard/pledgedonation", "queryParamsHandling", "preserve", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "preserveFragment"]], template: function LegacyPledgeLinkComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "app-individual-feature-shell", 0)(1, "section", 1)(2, "h2", 2);
            i0.ɵɵtext(3, "Choose your pledge to continue");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "p");
            i0.ɵɵtext(5, "This older link does not contain the information needed to identify your pledge safely.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "p");
            i0.ɵɵtext(7, "Open your pledge donations and choose the pledge you want to view or pay. No pledge or payment has been changed.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "a", 3);
            i0.ɵɵtext(9, "View My Pledges");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("preserveFragment", true);
        } }, dependencies: [ButtonModule, i1.ButtonComponent, RouterLink, IndividualFeatureShellComponent], styles: ["[_nghost-%COMP%] { display: block; }\n.individual-form-panel[_ngcontent-%COMP%] { display: block; overflow-wrap: anywhere; }\n.individual-form-panel[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin-block: 1rem; }"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(LegacyPledgeLinkComponent, [{
        type: Component,
        args: [{ selector: 'app-legacy-pledge-link', imports: [ButtonModule, RouterLink, IndividualFeatureShellComponent], template: "<app-individual-feature-shell title=\"Pledge\" titleLight=\"Donations\" active=\"pledgedonation\"\n  heroImage=\"/assets/individual-dashboard/pledge-donate-sm.png\">\n  <section class=\"individual-form-panel\" aria-labelledby=\"legacy-pledge-heading\">\n    <h2 id=\"legacy-pledge-heading\">Choose your pledge to continue</h2>\n    <p>This older link does not contain the information needed to identify your pledge safely.</p>\n    <p>Open your pledge donations and choose the pledge you want to view or pay. No pledge or payment has been changed.</p>\n    <a ejs-button routerLink=\"/individualdashboard/pledgedonation\" queryParamsHandling=\"preserve\"\n      [preserveFragment]=\"true\" class=\"btn custom-btn addstoreBtn py-2\">View My Pledges</a>\n  </section>\n</app-individual-feature-shell>\n", styles: [":host { display: block; }\n.individual-form-panel { display: block; overflow-wrap: anywhere; }\n.individual-form-panel p { margin-block: 1rem; }\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(LegacyPledgeLinkComponent, { className: "LegacyPledgeLinkComponent", filePath: "src/app/features/individual/legacy-pledge-link.component.ts", lineNumber: 12 }); })();
