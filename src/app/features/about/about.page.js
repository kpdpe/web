import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import * as i0 from "@angular/core";
import * as i1 from "../../core/query-params/query-param-preservation.service";
const _forTrack0 = ($index, $item) => $item.title;
function AboutPage_For_32_Template(rf, ctx) { if (rf & 1) {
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
    const step_r1 = ctx.$implicit;
    const ɵ$index_51_r2 = ctx.$index;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ɵ$index_51_r2 + 1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(step_r1.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(step_r1.text);
} }
function AboutPage_For_35_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article")(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r3 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r3.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r3.text);
} }
export class AboutPage {
    query;
    learningSteps = [
        {
            title: 'Intent',
            text: 'Start with a fundraising need, campaign idea, event, sponsor goal, or donor engagement challenge.',
        },
        {
            title: 'Action',
            text: 'Turn that goal into campaign pages, giving paths, outreach, QR codes, and launch steps.',
        },
        {
            title: 'Outcomes',
            text: 'Review donor response, channel performance, campaign progress, and giving activity.',
        },
        {
            title: 'Learning',
            text: 'Use what happened to make the next recommendation clearer and more relevant.',
        },
    ];
    principles = [
        {
            title: 'Built for nonprofits',
            text: 'Purpose-built for nonprofit fundraising needs, not adapted from a generic payment or marketing tool.',
        },
        {
            title: 'Trusted and transparent',
            text: 'Clear pricing, straightforward communication, and real support so teams can plan with confidence.',
        },
        {
            title: 'Secure and reliable',
            text: 'A dependable foundation for campaigns, donor data, transactions, receipts, and supporter engagement.',
        },
        {
            title: 'One connected platform',
            text: 'Campaigns, events, giving, outreach, CRM, reporting, and supporter context work from the same fundraising foundation.',
        },
        {
            title: 'AI-guided execution',
            text: 'GiveAnywhere helps turn a nonprofit goal into practical next steps that teams can review, approve, launch, and improve.',
        },
        {
            title: 'Built to grow with teams',
            text: 'Start with a simple fundraiser, then add sponsors, auctions, raffles, classes, workshops, store items, and more outreach as needs expand.',
        },
    ];
    constructor(query) {
        this.query = query;
    }
    static ɵfac = function AboutPage_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || AboutPage)(i0.ɵɵdirectiveInject(i1.QueryParamPreservationService)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AboutPage, selectors: [["app-about-page"]], decls: 46, vars: 2, consts: [[1, "page-hero", "compact"], [1, "eyebrow"], [1, "lede"], [1, "about-mission-belief"], [1, "section-block", "split", "about-split"], ["src", "/assets/about-mission-team.png", "alt", "Nonprofit team planning a fundraiser with GiveAnywhere", "loading", "lazy"], [1, "section-block"], [1, "section-heading"], [1, "step-grid"], [1, "section-block", "trust-grid", "about-principles"], [1, "final-cta"], [1, "button-row"], ["routerLink", "/contact", 1, "button", 3, "queryParams"], ["routerLink", "/register", 1, "button", "secondary", 3, "queryParams"]], template: function AboutPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "p", 1);
            i0.ɵɵtext(2, "About GiveAnywhere");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "h1");
            i0.ɵɵtext(4, "Every stage of fundraising deserves powerful tools\u2014and real people who will help.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p", 2);
            i0.ɵɵtext(6, " GiveAnywhere was built around a simple belief: ");
            i0.ɵɵelementStart(7, "strong", 3);
            i0.ɵɵtext(8, "fundraising should start with your mission, not with learning complicated software.");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(9, " Whether you are building a fundraising program, growing supporter engagement, or coordinating complex operations, we help you take the next step. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "section", 4);
            i0.ɵɵelement(11, "img", 5);
            i0.ɵɵelementStart(12, "div")(13, "p", 1);
            i0.ɵɵtext(14, "Why we exist");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "h2");
            i0.ɵɵtext(16, "Democratizing fundraising for nonprofits of every size.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "p");
            i0.ɵɵtext(18, " Every day, nonprofits strengthen communities, support families, create opportunities, and bring hope to people who need it most. Too often, those same organizations are asked to do more with less while managing expensive, fragmented tools that slow down the work. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "p")(20, "strong");
            i0.ɵɵtext(21, "Every feature, pricing decision, and support policy starts with one question: is this good for the nonprofits we serve?");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(22, "section", 6)(23, "div", 7)(24, "p", 1);
            i0.ɵɵtext(25, "Helpful guidance");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(26, "h2");
            i0.ɵɵtext(27, "Turn your goal into a fundraising plan.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(28, "p");
            i0.ɵɵtext(29, " You bring the mission and goal. GiveAnywhere helps make it actionable, supports your launch, and helps your team learn from the results. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(30, "div", 8);
            i0.ɵɵrepeaterCreate(31, AboutPage_For_32_Template, 7, 3, "article", null, _forTrack0);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(33, "section", 9);
            i0.ɵɵrepeaterCreate(34, AboutPage_For_35_Template, 5, 2, "article", null, _forTrack0);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(36, "section", 10)(37, "p", 1);
            i0.ɵɵtext(38, "Talk with GiveAnywhere");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(39, "h2");
            i0.ɵɵtext(40, "See how the platform can support your fundraising goals.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(41, "div", 11)(42, "a", 12);
            i0.ɵɵtext(43, "Request a Demo");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(44, "a", 13);
            i0.ɵɵtext(45, "Start Free");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(31);
            i0.ɵɵrepeater(ctx.learningSteps);
            i0.ɵɵadvance(3);
            i0.ɵɵrepeater(ctx.principles);
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("queryParams", ctx.query.queryParams());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("queryParams", ctx.query.queryParams());
        } }, dependencies: [RouterLink], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AboutPage, [{
        type: Component,
        args: [{ selector: 'app-about-page', imports: [RouterLink], template: "<section class=\"page-hero compact\">\n  <p class=\"eyebrow\">About GiveAnywhere</p>\n  <h1>Every stage of fundraising deserves powerful tools\u2014and real people who will help.</h1>\n  <p class=\"lede\">\n    GiveAnywhere was built around a simple belief: <strong class=\"about-mission-belief\">fundraising should start with your mission, not with learning complicated software.</strong> Whether you are building a fundraising program, growing\n    supporter engagement, or coordinating complex operations, we help you take the next step.\n  </p>\n</section>\n\n<section class=\"section-block split about-split\">\n  <img\n    src=\"/assets/about-mission-team.png\"\n    alt=\"Nonprofit team planning a fundraiser with GiveAnywhere\"\n    loading=\"lazy\"\n  />\n  <div>\n    <p class=\"eyebrow\">Why we exist</p>\n    <h2>Democratizing fundraising for nonprofits of every size.</h2>\n    <p>\n      Every day, nonprofits strengthen communities, support families, create opportunities, and\n      bring hope to people who need it most. Too often, those same organizations are asked to do\n      more with less while managing expensive, fragmented tools that slow down the work.\n    </p>\n    <p>\n      <strong\n        >Every feature, pricing decision, and support policy starts with one question: is this good\n        for the nonprofits we serve?</strong\n      >\n    </p>\n  </div>\n</section>\n\n<section class=\"section-block\">\n  <div class=\"section-heading\">\n    <p class=\"eyebrow\">Helpful guidance</p>\n    <h2>Turn your goal into a fundraising plan.</h2>\n    <p>\n      You bring the mission and goal. GiveAnywhere helps make it actionable, supports your launch,\n      and helps your team learn from the results.\n    </p>\n  </div>\n  <div class=\"step-grid\">\n    @for (step of learningSteps; track step.title; let index = $index) {\n      <article>\n        <span>{{ index + 1 }}</span>\n        <h3>{{ step.title }}</h3>\n        <p>{{ step.text }}</p>\n      </article>\n    }\n  </div>\n</section>\n\n<section class=\"section-block trust-grid about-principles\">\n  @for (item of principles; track item.title) {\n    <article>\n      <h3>{{ item.title }}</h3>\n      <p>{{ item.text }}</p>\n    </article>\n  }\n</section>\n\n<section class=\"final-cta\">\n  <p class=\"eyebrow\">Talk with GiveAnywhere</p>\n  <h2>See how the platform can support your fundraising goals.</h2>\n  <div class=\"button-row\">\n    <a routerLink=\"/contact\" [queryParams]=\"query.queryParams()\" class=\"button\">Request a Demo</a>\n    <a routerLink=\"/register\" [queryParams]=\"query.queryParams()\" class=\"button secondary\"\n      >Start Free</a\n    >\n  </div>\n</section>\n" }]
    }], () => [{ type: i1.QueryParamPreservationService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AboutPage, { className: "AboutPage", filePath: "src/app/features/about/about.page.ts", lineNumber: 11 }); })();
