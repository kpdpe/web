import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { footerNavigationGroups } from '../../../data/routes.model';
import * as i0 from "@angular/core";
import * as i1 from "../../../core/query-params/query-param-preservation.service";
const _forTrack0 = ($index, $item) => $item.heading;
const _forTrack1 = ($index, $item) => $item.path + $item.label;
function SiteFooter_For_14_For_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 10);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r1 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("routerLink", item_r1.path)("queryParams", ctx_r1.preservedQueryParams());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(item_r1.label);
} }
function SiteFooter_For_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "nav")(1, "h2");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(3, SiteFooter_For_14_For_4_Template, 2, 3, "a", 10, _forTrack1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const group_r3 = ctx.$implicit;
    i0.ɵɵattribute("aria-label", group_r3.heading);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(group_r3.heading);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(group_r3.items);
} }
export class SiteFooter {
    queryParams;
    footerGroups = footerNavigationGroups;
    year = new Date().getFullYear();
    preservedQueryParams = computed(() => this.queryParams.queryParams(), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "preservedQueryParams" }] : /* istanbul ignore next */ []));
    constructor(queryParams) {
        this.queryParams = queryParams;
    }
    static ɵfac = function SiteFooter_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || SiteFooter)(i0.ɵɵdirectiveInject(i1.QueryParamPreservationService)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SiteFooter, selectors: [["app-site-footer"]], decls: 20, vars: 2, consts: [[1, "site-footer"], [1, "footer-inner"], [1, "footer-summary"], ["routerLink", "/home", 1, "footer-brand", 3, "queryParams"], ["src", "/assets/giveanywhere-logo.png", "alt", "GiveAnywhere", "width", "191", "height", "60"], [1, "footer-contact"], ["href", "tel:+19493426501"], ["href", "mailto:support@gogiveanywhere.com"], [1, "footer-columns"], [1, "footer-bottom"], [3, "routerLink", "queryParams"]], template: function SiteFooter_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "footer", 0)(1, "div", 1)(2, "div", 2)(3, "a", 3);
            i0.ɵɵelement(4, "img", 4);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p");
            i0.ɵɵtext(6, "Launch campaigns, donation pages, QR giving, and supporter outreach with practical help from real people.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "div", 5)(8, "a", 6);
            i0.ɵɵtext(9, "(949) 342-6501");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "a", 7);
            i0.ɵɵtext(11, "support@gogiveanywhere.com");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(12, "div", 8);
            i0.ɵɵrepeaterCreate(13, SiteFooter_For_14_Template, 5, 2, "nav", null, _forTrack0);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(15, "div", 9)(16, "p");
            i0.ɵɵtext(17);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(18, "p");
            i0.ɵɵtext(19, "gogiveanywhere.com");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("queryParams", ctx.preservedQueryParams());
            i0.ɵɵadvance(10);
            i0.ɵɵrepeater(ctx.footerGroups);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate1("\u00A9 ", ctx.year, " GiveAnywhere. All rights reserved.");
        } }, dependencies: [RouterLink], styles: [".site-footer[_ngcontent-%COMP%] {\n  background: #17102c;\n  color: color-mix(in srgb, white 72%, transparent);\r\n  margin-top: var(--%NS%space-12);\r\n  padding: var(--%NS%space-10) var(--%NS%page-gutter) var(--%NS%space-6);\r\n}\r\n\r\n.footer-inner[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  gap: var(--%NS%space-8);\r\n  grid-template-columns: minmax(260px, 0.85fr) 2fr;\r\n  margin: 0 auto;\r\n  max-width: var(--%NS%container-wide);\r\n}\r\n\r\n.footer-brand[_ngcontent-%COMP%] {\r\n  display: inline-block;\r\n  margin-bottom: var(--%NS%space-3);\r\n  text-decoration: none;\r\n}\r\n\r\n.footer-brand[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\r\n  height: auto;\r\n  width: 191px;\r\n}\r\n\r\n.footer-summary[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  max-width: 360px;\r\n}\r\n\r\n.footer-contact[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  gap: var(--%NS%space-2);\r\n  margin-top: var(--%NS%space-5);\r\n}\r\n\r\n.footer-contact[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\r\n  color: white;\r\n  font-weight: 700;\r\n  text-decoration: none;\r\n}\r\n\r\n.footer-columns[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  gap: var(--%NS%space-6);\r\n  grid-template-columns: repeat(4, minmax(0, 1fr));\r\n}\r\n\r\nnav[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  gap: var(--%NS%space-3);\r\n}\r\n\r\nnav[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\r\n  color: white;\r\n  font-size: var(--%NS%font-size-sm);\r\n  letter-spacing: 0.04em;\r\n  margin-bottom: var(--%NS%space-1);\r\n  text-transform: uppercase;\r\n}\r\n\r\nnav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\r\n  color: color-mix(in srgb, white 82%, transparent);\r\n  font-size: var(--%NS%font-size-sm);\r\n  text-decoration: none;\r\n}\r\n\r\nnav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\r\n  color: white;\r\n}\r\n\r\n.footer-bottom[_ngcontent-%COMP%] {\r\n  align-items: center;\r\n  border-top: 1px solid color-mix(in srgb, white 14%, transparent);\r\n  display: flex;\r\n  gap: var(--%NS%space-4);\r\n  justify-content: space-between;\r\n  margin: var(--%NS%space-8) auto 0;\r\n  max-width: var(--%NS%container-wide);\r\n  padding-top: var(--%NS%space-5);\r\n}\r\n\r\n.footer-bottom[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  margin-bottom: 0;\r\n}\r\n\r\n@media (max-width: 980px) {\r\n  .footer-inner[_ngcontent-%COMP%] {\r\n    grid-template-columns: 1fr;\r\n  }\r\n\r\n  .footer-columns[_ngcontent-%COMP%] {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  }\r\n}\r\n\r\n@media (max-width: 760px) {\r\n  .footer-columns[_ngcontent-%COMP%] {\r\n    grid-template-columns: 1fr;\r\n  }\r\n\r\n  .footer-bottom[_ngcontent-%COMP%] {\r\n    align-items: flex-start;\r\n    flex-direction: column;\r\n  }\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SiteFooter, [{
        type: Component,
        args: [{ selector: 'app-site-footer', imports: [RouterLink], template: "<footer class=\"site-footer\">\r\n  <div class=\"footer-inner\">\r\n    <div class=\"footer-summary\">\r\n      <a class=\"footer-brand\" routerLink=\"/home\" [queryParams]=\"preservedQueryParams()\">\r\n        <img src=\"/assets/giveanywhere-logo.png\" alt=\"GiveAnywhere\" width=\"191\" height=\"60\" />\r\n      </a>\r\n      <p>Launch campaigns, donation pages, QR giving, and supporter outreach with practical help from real people.</p>\n      <div class=\"footer-contact\">\r\n        <a href=\"tel:+19493426501\">(949) 342-6501</a>\r\n        <a href=\"mailto:support@gogiveanywhere.com\">support&#64;gogiveanywhere.com</a>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"footer-columns\">\r\n      @for (group of footerGroups; track group.heading) {\r\n        <nav [attr.aria-label]=\"group.heading\">\r\n          <h2>{{ group.heading }}</h2>\r\n          @for (item of group.items; track item.path + item.label) {\r\n            <a [routerLink]=\"item.path\" [queryParams]=\"preservedQueryParams()\">{{ item.label }}</a>\r\n          }\r\n        </nav>\r\n      }\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"footer-bottom\">\r\n    <p>&copy; {{ year }} GiveAnywhere. All rights reserved.</p>\r\n    <p>gogiveanywhere.com</p>\r\n  </div>\r\n</footer>\r\n", styles: [".site-footer {\n  background: #17102c;\n  color: color-mix(in srgb, white 72%, transparent);\r\n  margin-top: var(--space-12);\r\n  padding: var(--space-10) var(--page-gutter) var(--space-6);\r\n}\r\n\r\n.footer-inner {\r\n  display: grid;\r\n  gap: var(--space-8);\r\n  grid-template-columns: minmax(260px, 0.85fr) 2fr;\r\n  margin: 0 auto;\r\n  max-width: var(--container-wide);\r\n}\r\n\r\n.footer-brand {\r\n  display: inline-block;\r\n  margin-bottom: var(--space-3);\r\n  text-decoration: none;\r\n}\r\n\r\n.footer-brand img {\r\n  height: auto;\r\n  width: 191px;\r\n}\r\n\r\n.footer-summary p {\r\n  max-width: 360px;\r\n}\r\n\r\n.footer-contact {\r\n  display: grid;\r\n  gap: var(--space-2);\r\n  margin-top: var(--space-5);\r\n}\r\n\r\n.footer-contact a {\r\n  color: white;\r\n  font-weight: 700;\r\n  text-decoration: none;\r\n}\r\n\r\n.footer-columns {\r\n  display: grid;\r\n  gap: var(--space-6);\r\n  grid-template-columns: repeat(4, minmax(0, 1fr));\r\n}\r\n\r\nnav {\r\n  display: grid;\r\n  gap: var(--space-3);\r\n}\r\n\r\nnav h2 {\r\n  color: white;\r\n  font-size: var(--font-size-sm);\r\n  letter-spacing: 0.04em;\r\n  margin-bottom: var(--space-1);\r\n  text-transform: uppercase;\r\n}\r\n\r\nnav a {\r\n  color: color-mix(in srgb, white 82%, transparent);\r\n  font-size: var(--font-size-sm);\r\n  text-decoration: none;\r\n}\r\n\r\nnav a:hover {\r\n  color: white;\r\n}\r\n\r\n.footer-bottom {\r\n  align-items: center;\r\n  border-top: 1px solid color-mix(in srgb, white 14%, transparent);\r\n  display: flex;\r\n  gap: var(--space-4);\r\n  justify-content: space-between;\r\n  margin: var(--space-8) auto 0;\r\n  max-width: var(--container-wide);\r\n  padding-top: var(--space-5);\r\n}\r\n\r\n.footer-bottom p {\r\n  margin-bottom: 0;\r\n}\r\n\r\n@media (max-width: 980px) {\r\n  .footer-inner {\r\n    grid-template-columns: 1fr;\r\n  }\r\n\r\n  .footer-columns {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  }\r\n}\r\n\r\n@media (max-width: 760px) {\r\n  .footer-columns {\r\n    grid-template-columns: 1fr;\r\n  }\r\n\r\n  .footer-bottom {\r\n    align-items: flex-start;\r\n    flex-direction: column;\r\n  }\r\n}\r\n"] }]
    }], () => [{ type: i1.QueryParamPreservationService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SiteFooter, { className: "SiteFooter", filePath: "src/app/shared/layout/site-footer/site-footer.ts", lineNumber: 12 }); })();
