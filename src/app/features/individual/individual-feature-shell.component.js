import { IndividualDashboardNavigationComponent } from './individual-dashboard-navigation.component';
import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import * as i0 from "@angular/core";
const _c0 = ["*"];
export class IndividualFeatureShellComponent {
    sessions = inject(AuthSessionService);
    isIndividual() {
        return ['individual', 'user'].includes(this.sessions.session()?.accountType.toLowerCase() ?? '');
    }
    title = '';
    titleLight = '';
    active = '';
    heroImage = '/assets/individual-dashboard/find.png';
    static ɵfac = function IndividualFeatureShellComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || IndividualFeatureShellComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IndividualFeatureShellComponent, selectors: [["app-individual-feature-shell"]], inputs: { title: "title", titleLight: "titleLight", active: "active", heroImage: "heroImage" }, ngContentSelectors: _c0, decls: 25, vars: 7, consts: [[1, "inside-body-content", "campaign-admin", "individual-web-page"], [1, "features-hero-section", "purple-block-background", "individual-feature-hero"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], [3, "routerLink"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", 3, "src"], [1, "data-section", "individual-feature-section"], [1, "container-new"]], template: function IndividualFeatureShellComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵprojectionDef();
            i0.ɵɵelement(0, "app-individual-dashboard-navigation");
            i0.ɵɵelementStart(1, "main", 0)(2, "section", 1)(3, "article", 2)(4, "div", 3)(5, "div", 4)(6, "div", 5)(7, "h1", 6);
            i0.ɵɵtext(8);
            i0.ɵɵelementStart(9, "span", 7);
            i0.ɵɵtext(10);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 8)(12, "ol", 9)(13, "li", 10)(14, "a", 11);
            i0.ɵɵtext(15);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 12);
            i0.ɵɵtext(17);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(18, "div", 4)(19, "div", 13)(20, "div", 14);
            i0.ɵɵelement(21, "img", 15);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(22, "section", 16)(23, "article", 17);
            i0.ɵɵprojection(24);
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.title, " ");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.titleLight);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("routerLink", ctx.isIndividual() ? "/individualdashboard" : "/dashboard");
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.isIndividual() ? "My Account" : "Management Console");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate2(" ", ctx.title, " ", ctx.titleLight, " ");
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("src", ctx.heroImage, i0.ɵɵsanitizeUrl);
        } }, dependencies: [RouterLink, IndividualDashboardNavigationComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IndividualFeatureShellComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-feature-shell', imports: [RouterLink, IndividualDashboardNavigationComponent], template: "<app-individual-dashboard-navigation />\n\n<main class=\"inside-body-content campaign-admin individual-web-page\">\n  <section class=\"features-hero-section purple-block-background individual-feature-hero\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              {{ title }} <span class=\"light-text\">{{ titleLight }}</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\">\n                  <a [routerLink]=\"isIndividual() ? '/individualdashboard' : '/dashboard'\">{{\n                    isIndividual() ? 'My Account' : 'Management Console'\n                  }}</a>\n                </li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  {{ title }} {{ titleLight }}\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                [src]=\"heroImage\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100\"\n              />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"data-section individual-feature-section\">\n    <article class=\"container-new\">\n      <ng-content></ng-content>\n    </article>\n  </section>\n</main>\n" }]
    }], null, { title: [{
            type: Input
        }], titleLight: [{
            type: Input
        }], active: [{
            type: Input
        }], heroImage: [{
            type: Input
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IndividualFeatureShellComponent, { className: "IndividualFeatureShellComponent", filePath: "src/app/features/individual/individual-feature-shell.component.ts", lineNumber: 12 }); })();
