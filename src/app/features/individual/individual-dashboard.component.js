import { IndividualActivitySummaryComponent } from './individual-activity-summary.component';
import { IndividualDashboardNavigationComponent } from './individual-dashboard-navigation.component';
import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { donationTiles, supportTiles, incentiveTiles } from './individual-page-support';
import * as i0 from "@angular/core";
function IndividualDashboardComponent_a_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 10);
    i0.ɵɵelement(1, "img", 11);
    i0.ɵɵelementStart(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementStart(4, "span");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const tile_r1 = ctx.$implicit;
    i0.ɵɵproperty("routerLink", tile_r1.route);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", tile_r1.image, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", tile_r1.title, " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(tile_r1.light);
} }
function IndividualDashboardComponent_a_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 10);
    i0.ɵɵelement(1, "img", 11);
    i0.ɵɵelementStart(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementStart(4, "span");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const tile_r2 = ctx.$implicit;
    i0.ɵɵproperty("routerLink", tile_r2.route);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", tile_r2.image, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", tile_r2.title, " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(tile_r2.light);
} }
function IndividualDashboardComponent_a_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 10);
    i0.ɵɵelement(1, "img", 11);
    i0.ɵɵelementStart(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementStart(4, "span");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const tile_r3 = ctx.$implicit;
    i0.ɵɵproperty("routerLink", tile_r3.route);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", tile_r3.image, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", tile_r3.title, " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(tile_r3.light);
} }
export class IndividualDashboardComponent {
    donationTiles = donationTiles;
    supportTiles = supportTiles;
    incentiveTiles = incentiveTiles;
    static ɵfac = function IndividualDashboardComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || IndividualDashboardComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IndividualDashboardComponent, selectors: [["app-individual-dashboard"]], decls: 29, vars: 3, consts: [[1, "inside-body-content", "individual-web-page", "individual-dashboard-page"], ["aria-labelledby", "giving-engagement-title", 1, "giving-engagement-block"], [1, "giving-engagement-heading"], ["id", "giving-engagement-title"], [1, "individual-dashboard-grid"], [1, "individual-tile-panel", "individual-donation-panel"], [1, "individual-tile-grid", "two-up"], ["class", "individual-tile", 3, "routerLink", 4, "ngFor", "ngForOf"], [1, "individual-tile-panel"], [1, "individual-tile-grid"], [1, "individual-tile", 3, "routerLink"], ["alt", "", "aria-hidden", "true", 3, "src"]], template: function IndividualDashboardComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-individual-dashboard-navigation");
            i0.ɵɵelementStart(1, "main", 0);
            i0.ɵɵelement(2, "app-individual-activity-summary");
            i0.ɵɵelementStart(3, "section", 1)(4, "header", 2)(5, "h2", 3);
            i0.ɵɵtext(6, "Giving & Engagement");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "p");
            i0.ɵɵtext(8, "Manage your giving, sponsorships, and rewards.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(9, "article", 4)(10, "section", 5)(11, "h2");
            i0.ɵɵtext(12, "Donation ");
            i0.ɵɵelementStart(13, "span");
            i0.ɵɵtext(14, "Activity");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(15, "div", 6);
            i0.ɵɵtemplate(16, IndividualDashboardComponent_a_16_Template, 6, 4, "a", 7);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(17, "section", 8)(18, "h2");
            i0.ɵɵtext(19, "Support ");
            i0.ɵɵelementStart(20, "span");
            i0.ɵɵtext(21, "Tools");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(22, "div", 9);
            i0.ɵɵtemplate(23, IndividualDashboardComponent_a_23_Template, 6, 4, "a", 7);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(24, "section", 8)(25, "h2");
            i0.ɵɵtext(26, "Incentives");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(27, "div", 9);
            i0.ɵɵtemplate(28, IndividualDashboardComponent_a_28_Template, 6, 4, "a", 7);
            i0.ɵɵelementEnd()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(16);
            i0.ɵɵproperty("ngForOf", ctx.donationTiles);
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("ngForOf", ctx.supportTiles);
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("ngForOf", ctx.incentiveTiles);
        } }, dependencies: [NgFor,
            RouterLink,
            IndividualActivitySummaryComponent,
            IndividualDashboardNavigationComponent], styles: ["@import '../../shared/ui/dashboard-actions.css';"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IndividualDashboardComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-dashboard', imports: [
                    NgFor,
                    RouterLink,
                    IndividualActivitySummaryComponent,
                    IndividualDashboardNavigationComponent,
                ], template: "<app-individual-dashboard-navigation />\n\n<main class=\"inside-body-content individual-web-page individual-dashboard-page\">\n  <app-individual-activity-summary />\n\n  <section class=\"giving-engagement-block\" aria-labelledby=\"giving-engagement-title\">\n    <header class=\"giving-engagement-heading\">\n      <h2 id=\"giving-engagement-title\">Giving &amp; Engagement</h2>\n      <p>Manage your giving, sponsorships, and rewards.</p>\n    </header>\n    <article class=\"individual-dashboard-grid\">\n      <section class=\"individual-tile-panel individual-donation-panel\">\n        <h2>Donation <span>Activity</span></h2>\n        <div class=\"individual-tile-grid two-up\">\n          <a *ngFor=\"let tile of donationTiles\" class=\"individual-tile\" [routerLink]=\"tile.route\">\n            <img [src]=\"tile.image\" alt=\"\" aria-hidden=\"true\" />\n            <strong\n              >{{ tile.title }} <span>{{ tile.light }}</span></strong\n            >\n          </a>\n        </div>\n      </section>\n\n      <section class=\"individual-tile-panel\">\n        <h2>Support <span>Tools</span></h2>\n        <div class=\"individual-tile-grid\">\n          <a *ngFor=\"let tile of supportTiles\" class=\"individual-tile\" [routerLink]=\"tile.route\">\n            <img [src]=\"tile.image\" alt=\"\" aria-hidden=\"true\" />\n            <strong\n              >{{ tile.title }} <span>{{ tile.light }}</span></strong\n            >\n          </a>\n        </div>\n      </section>\n\n      <section class=\"individual-tile-panel\">\n        <h2>Incentives</h2>\n        <div class=\"individual-tile-grid\">\n          <a *ngFor=\"let tile of incentiveTiles\" class=\"individual-tile\" [routerLink]=\"tile.route\">\n            <img [src]=\"tile.image\" alt=\"\" aria-hidden=\"true\" />\n            <strong\n              >{{ tile.title }} <span>{{ tile.light }}</span></strong\n            >\n          </a>\n        </div>\n      </section>\n    </article>\n  </section>\n</main>\n", styles: ["@import '../../shared/ui/dashboard-actions.css';\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IndividualDashboardComponent, { className: "IndividualDashboardComponent", filePath: "src/app/features/individual/individual-dashboard.component.ts", lineNumber: 21 }); })();
