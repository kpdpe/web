import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import * as i0 from "@angular/core";
import * as i1 from "../../core/query-params/query-param-preservation.service";
const _forTrack0 = ($index, $item) => $item.title;
function PartnersPage_For_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article")(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "h2");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r1 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r1.kicker);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r1.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r1.text);
} }
function PartnersPage_For_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article")(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "h3");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const step_r2 = ctx.$implicit;
    const ɵ$index_60_r3 = ctx.$index;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ɵ$index_60_r3 + 1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(step_r2.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(step_r2.text);
} }
export class PartnersPage {
    query;
    partnerPromise = [
        {
            kicker: 'One Platform',
            title: 'One connected fundraising foundation',
            text: 'Campaigns, events, sponsorships, auctions, raffles, CRM, outreach, and insights work together.',
        },
        {
            kicker: 'One Login',
            title: 'Less software for nonprofit teams to learn',
            text: 'A simpler platform experience reduces friction for the organizations partners support.',
        },
        {
            kicker: 'One Trusted Partner',
            title: 'Real support behind the relationship',
            text: 'GiveAnywhere helps with onboarding, education, product questions, and practical next steps.',
        },
    ];
    partnerSteps = [
        { title: 'Apply', text: 'Tell us about your organization and the nonprofits you serve.' },
        {
            title: 'Review fit',
            text: 'GiveAnywhere recommends the right partner path and confirms commercial details.',
        },
        {
            title: 'Launch together',
            text: 'Use onboarding, resources, and support to introduce GiveAnywhere confidently.',
        },
    ];
    constructor(query) {
        this.query = query;
    }
    static ɵfac = function PartnersPage_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || PartnersPage)(i0.ɵɵdirectiveInject(i1.QueryParamPreservationService)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: PartnersPage, selectors: [["app-partners-page"]], hostAttrs: [1, "partner-brand-page"], decls: 42, vars: 6, consts: [[1, "page-hero", "compact"], [1, "eyebrow"], [1, "lede"], [1, "button-row"], ["routerLink", "/contact", 1, "button", 3, "queryParams"], ["routerLink", "/pricing", 1, "button", "secondary", 3, "queryParams"], ["aria-label", "Partnership information", 1, "section-block", "button-row"], ["routerLink", "/partners/partnership-program", 1, "button", "secondary", 3, "queryParams"], ["routerLink", "/partners/whypartner", 1, "button", "secondary", 3, "queryParams"], ["routerLink", "/partners/become-partner", 1, "button", 3, "queryParams"], [1, "section-block", "partner-promise-grid"], [1, "section-block", "split"], [1, "step-grid", "compact"], [1, "final-cta"]], template: function PartnersPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "p", 1);
            i0.ɵɵtext(2, "Partners");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "h1");
            i0.ɵɵtext(4, "You bring the trusted nonprofit relationships.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p", 2);
            i0.ɵɵtext(6, " We provide the fundraising platform, onboarding, and ongoing support so you can help more nonprofits launch with confidence. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "div", 3)(8, "a", 4);
            i0.ɵɵtext(9, "Request Partner Info");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "a", 5);
            i0.ɵɵtext(11, "Review Pricing");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(12, "nav", 6)(13, "a", 7);
            i0.ɵɵtext(14, "Partnership Programs");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "a", 8);
            i0.ɵɵtext(16, "Why Partner");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "a", 9);
            i0.ɵɵtext(18, "Become a Partner");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "section", 10);
            i0.ɵɵrepeaterCreate(20, PartnersPage_For_21_Template, 7, 3, "article", null, _forTrack0);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(22, "section", 11)(23, "div")(24, "p", 1);
            i0.ɵɵtext(25, "How referrals work");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(26, "h2");
            i0.ɵɵtext(27, "Partners introduce nonprofits. GiveAnywhere supports the platform path.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(28, "p");
            i0.ɵɵtext(29, " GiveAnywhere provides platform education, onboarding support, customer guidance, and a connected fundraising foundation. Partners bring trusted relationships, fundraising context, local knowledge, or services that help nonprofits succeed. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(30, "div", 12);
            i0.ɵɵrepeaterCreate(31, PartnersPage_For_32_Template, 7, 3, "article", null, _forTrack0);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(33, "section", 13)(34, "p", 1);
            i0.ɵɵtext(35, "Partner with GiveAnywhere");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(36, "h2");
            i0.ɵɵtext(37, "Help more nonprofits launch and learn faster.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(38, "p");
            i0.ɵɵtext(39, "Commission and commercial details are provided during partner review and agreement.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(40, "a", 4);
            i0.ɵɵtext(41, "Apply or Request Details");
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("queryParams", ctx.query.queryParams());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("queryParams", ctx.query.queryParams());
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("queryParams", ctx.query.queryParams());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("queryParams", ctx.query.queryParams());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("queryParams", ctx.query.queryParams());
            i0.ɵɵadvance(3);
            i0.ɵɵrepeater(ctx.partnerPromise);
            i0.ɵɵadvance(11);
            i0.ɵɵrepeater(ctx.partnerSteps);
            i0.ɵɵadvance(9);
            i0.ɵɵproperty("queryParams", ctx.query.queryParams());
        } }, dependencies: [RouterLink], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PartnersPage, [{
        type: Component,
        args: [{ selector: 'app-partners-page', host: { class: 'partner-brand-page' }, imports: [RouterLink], template: "<section class=\"page-hero compact\">\n  <p class=\"eyebrow\">Partners</p>\n  <h1>You bring the trusted nonprofit relationships.</h1>\n  <p class=\"lede\">\n    We provide the fundraising platform, onboarding, and ongoing support so you can help more\n    nonprofits launch with confidence.\n  </p>\n  <div class=\"button-row\">\n    <a routerLink=\"/contact\" [queryParams]=\"query.queryParams()\" class=\"button\"\n      >Request Partner Info</a\n    >\n    <a routerLink=\"/pricing\" [queryParams]=\"query.queryParams()\" class=\"button secondary\"\n      >Review Pricing</a\n    >\n  </div>\n</section>\n\n<nav class=\"section-block button-row\" aria-label=\"Partnership information\">\n  <a\n    routerLink=\"/partners/partnership-program\"\n    [queryParams]=\"query.queryParams()\"\n    class=\"button secondary\"\n    >Partnership Programs</a\n  >\n  <a routerLink=\"/partners/whypartner\" [queryParams]=\"query.queryParams()\" class=\"button secondary\"\n    >Why Partner</a\n  >\n  <a routerLink=\"/partners/become-partner\" [queryParams]=\"query.queryParams()\" class=\"button\"\n    >Become a Partner</a\n  >\n</nav>\n\n<section class=\"section-block partner-promise-grid\">\n  @for (item of partnerPromise; track item.title) {\n    <article>\n      <span>{{ item.kicker }}</span>\n      <h2>{{ item.title }}</h2>\n      <p>{{ item.text }}</p>\n    </article>\n  }\n</section>\n\n<section class=\"section-block split\">\n  <div>\n    <p class=\"eyebrow\">How referrals work</p>\n    <h2>Partners introduce nonprofits. GiveAnywhere supports the platform path.</h2>\n    <p>\n      GiveAnywhere provides platform education, onboarding support, customer guidance, and a\n      connected fundraising foundation. Partners bring trusted relationships, fundraising context,\n      local knowledge, or services that help nonprofits succeed.\n    </p>\n  </div>\n  <div class=\"step-grid compact\">\n    @for (step of partnerSteps; track step.title; let index = $index) {\n      <article>\n        <span>{{ index + 1 }}</span>\n        <h3>{{ step.title }}</h3>\n        <p>{{ step.text }}</p>\n      </article>\n    }\n  </div>\n</section>\n\n<section class=\"final-cta\">\n  <p class=\"eyebrow\">Partner with GiveAnywhere</p>\n  <h2>Help more nonprofits launch and learn faster.</h2>\n  <p>Commission and commercial details are provided during partner review and agreement.</p>\n  <a routerLink=\"/contact\" [queryParams]=\"query.queryParams()\" class=\"button\"\n    >Apply or Request Details</a\n  >\n</section>\n" }]
    }], () => [{ type: i1.QueryParamPreservationService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(PartnersPage, { className: "PartnersPage", filePath: "src/app/features/partners/partners.page.ts", lineNumber: 12 }); })();
