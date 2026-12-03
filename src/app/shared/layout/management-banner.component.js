import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
const _c0 = [[["app-crm-guide"]]];
const _c1 = ["app-crm-guide"];
function ManagementBannerComponent_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li", 9);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.sectionLabel());
} }
function ManagementBannerComponent_Conditional_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 12);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.subtitle());
} }
function ManagementBannerComponent_Conditional_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "i", 18);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵclassMap(ctx_r0.icon());
} }
function ManagementBannerComponent_Conditional_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 16);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("src", ctx_r0.image(), i0.ɵɵsanitizeUrl);
} }
function ManagementBannerComponent_Conditional_24_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 19);
    i0.ɵɵlistener("click", function ManagementBannerComponent_Conditional_24_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.guideRequested.emit()); });
    i0.ɵɵelement(1, "img", 20);
    i0.ɵɵelementEnd();
} }
/** The Organization Management hero, shared without a second visual implementation. */
export class ManagementBannerComponent {
    subtitle = input('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "subtitle" }] : /* istanbul ignore next */ []));
    sectionLabel = input('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "sectionLabel" }] : /* istanbul ignore next */ []));
    heading = input('Campaign', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "heading" }] : /* istanbul ignore next */ []));
    suffix = input('Management', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "suffix" }] : /* istanbul ignore next */ []));
    title = computed(() => [this.heading(), this.suffix()].filter(Boolean).join(' '), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []));
    parentUrl = input('/dashboard', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "parentUrl" }] : /* istanbul ignore next */ []));
    parentLabel = input('Management Console', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "parentLabel" }] : /* istanbul ignore next */ []));
    image = input('/assets/management-console/campaign.webp', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "image" }] : /* istanbul ignore next */ []));
    icon = input('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []));
    showGuide = input(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "showGuide" }] : /* istanbul ignore next */ []));
    guideRequested = output();
    static ɵfac = function ManagementBannerComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ManagementBannerComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ManagementBannerComponent, selectors: [["app-management-banner"]], inputs: { subtitle: [1, "subtitle"], sectionLabel: [1, "sectionLabel"], heading: [1, "heading"], suffix: [1, "suffix"], parentUrl: [1, "parentUrl"], parentLabel: [1, "parentLabel"], image: [1, "image"], icon: [1, "icon"], showGuide: [1, "showGuide"] }, outputs: { guideRequested: "guideRequested" }, ngContentSelectors: _c1, decls: 25, vars: 9, consts: [[1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], [3, "routerLink"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "text-white"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["aria-hidden", "true", 1, "management-banner-symbol", 3, "class"], ["alt", "", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image", 3, "src"], ["ejs-button", "", "type", "button", 1, "web-guide-me", "platform-guide-trigger"], ["aria-hidden", "true", 1, "management-banner-symbol"], ["ejs-button", "", "type", "button", 1, "web-guide-me", "platform-guide-trigger", 3, "click"], ["src", "/assets/images/new-ui-image/learn-button.png", "alt", "Guide Me"]], template: function ManagementBannerComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵprojectionDef(_c0);
            i0.ɵɵelementStart(0, "section", 0)(1, "article", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "h1", 5);
            i0.ɵɵtext(6);
            i0.ɵɵelementStart(7, "span", 6);
            i0.ɵɵtext(8);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(9, "nav", 7)(10, "ol", 8)(11, "li", 9)(12, "a", 10);
            i0.ɵɵtext(13);
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(14, ManagementBannerComponent_Conditional_14_Template, 2, 1, "li", 9);
            i0.ɵɵelementStart(15, "li", 11);
            i0.ɵɵtext(16);
            i0.ɵɵelementEnd()()();
            i0.ɵɵconditionalCreate(17, ManagementBannerComponent_Conditional_17_Template, 2, 1, "p", 12);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(18, "div", 3)(19, "div", 13)(20, "div", 14);
            i0.ɵɵconditionalCreate(21, ManagementBannerComponent_Conditional_21_Template, 1, 2, "i", 15)(22, ManagementBannerComponent_Conditional_22_Template, 1, 1, "img", 16);
            i0.ɵɵprojection(23);
            i0.ɵɵconditionalCreate(24, ManagementBannerComponent_Conditional_24_Template, 2, 0, "button", 17);
            i0.ɵɵelementEnd()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" ", ctx.heading(), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.suffix());
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("routerLink", ctx.parentUrl());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.parentLabel());
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.sectionLabel() ? 14 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.title());
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.subtitle() ? 17 : -1);
            i0.ɵɵadvance(4);
            i0.ɵɵconditional(ctx.icon() ? 21 : 22);
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.showGuide() ? 24 : -1);
        } }, dependencies: [RouterLink, ButtonModule, i1.ButtonComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ManagementBannerComponent, [{
        type: Component,
        args: [{ selector: 'app-management-banner', imports: [RouterLink, ButtonModule], template: "  <section class=\"features-hero-section purple-block-background\">\r\n    <article class=\"container-new topheader-feature-relative\">\r\n      <div class=\"row\">\r\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\r\n          <div class=\"features-content position-relative\">\r\n            <h1 class=\"banner-title mb-4 text-white\">\r\n              {{ heading() }} <span class=\"light-text\">{{ suffix() }}</span>\r\n            </h1>\r\n            <nav aria-label=\"breadcrumb\">\r\n              <ol class=\"breadcrumb breadcrumb-header\">\r\n                <li class=\"breadcrumb-item\">\r\n                  <a [routerLink]=\"parentUrl()\">{{ parentLabel() }}</a>\r\n                </li>\r\n                @if (sectionLabel()) { <li class=\"breadcrumb-item\">{{ sectionLabel() }}</li> }\r\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">{{ title() }}</li>\r\n              </ol>\r\n            </nav>\r\n            @if (subtitle()) { <p class=\"text-white\">{{ subtitle() }}</p> }\r\n          </div>\r\n        </div>\r\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\r\n          <div\r\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\r\n          >\r\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\r\n              @if (icon()) {\r\n                <i [class]=\"icon()\" class=\"management-banner-symbol\" aria-hidden=\"true\"></i>\r\n              } @else {\r\n              <img\r\n                [src]=\"image()\"\r\n                alt=\"\"\r\n                class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image\"\r\n              />\r\n              }\r\n              <ng-content select=\"app-crm-guide\" />\n              @if (showGuide()) {\r\n\r\n              <button\r\n                ejs-button\r\n                type=\"button\"\r\n                class=\"web-guide-me platform-guide-trigger\"\r\n                (click)=\"guideRequested.emit()\"\r\n              >\r\n                <img src=\"/assets/images/new-ui-image/learn-button.png\" alt=\"Guide Me\" />\r\n              </button>\r\n              }\r\n            </div>\r\n          </div>\r\n        </div>\r\n      </div>\r\n    </article>\r\n  </section>\r\n\r\n", styles: ["/* Shared rendering remains in platform-ui.css. */\n"] }]
    }], null, { subtitle: [{ type: i0.Input, args: [{ isSignal: true, alias: "subtitle", required: false }] }], sectionLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "sectionLabel", required: false }] }], heading: [{ type: i0.Input, args: [{ isSignal: true, alias: "heading", required: false }] }], suffix: [{ type: i0.Input, args: [{ isSignal: true, alias: "suffix", required: false }] }], parentUrl: [{ type: i0.Input, args: [{ isSignal: true, alias: "parentUrl", required: false }] }], parentLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "parentLabel", required: false }] }], image: [{ type: i0.Input, args: [{ isSignal: true, alias: "image", required: false }] }], icon: [{ type: i0.Input, args: [{ isSignal: true, alias: "icon", required: false }] }], showGuide: [{ type: i0.Input, args: [{ isSignal: true, alias: "showGuide", required: false }] }], guideRequested: [{ type: i0.Output, args: ["guideRequested"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ManagementBannerComponent, { className: "ManagementBannerComponent", filePath: "src/app/shared/layout/management-banner.component.ts", lineNumber: 12 }); })();
