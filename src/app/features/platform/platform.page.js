import { Component } from '@angular/core';
import { capabilities } from '../../data/marketing-content.model';
import * as i0 from "@angular/core";
const _forTrack0 = ($index, $item) => $item.title;
const _forTrack1 = ($index, $item) => $item.intent;
function PlatformPage_For_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "article")(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(5, "p");
    i0.ɵɵtext(6);
    i0.ɵɵdomElementEnd()();
} if (rf & 2) {
    const step_r1 = ctx.$implicit;
    const ɵ$index_34_r2 = ctx.$index;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ɵ$index_34_r2 + 1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(step_r1.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(step_r1.text);
} }
function PlatformPage_For_30_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "article")(1, "p");
    i0.ɵɵtext(2);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(3, "h3");
    i0.ɵɵtext(4);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(5, "span");
    i0.ɵɵtext(6);
    i0.ɵɵdomElementEnd()();
} if (rf & 2) {
    const example_r3 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(example_r3.intent);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(example_r3.recommendation);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(example_r3.output);
} }
function PlatformPage_For_47_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵdomElementEnd();
} if (rf & 2) {
    const capability_r4 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(capability_r4);
} }
export class PlatformPage {
    capabilities = capabilities;
    loopSteps = [
        { title: 'Set Your Goal', text: 'Tell GiveAnywhere what you want to accomplish.' },
        {
            title: 'Share the Details',
            text: 'Add your audience, timing, fundraising needs, and other important details.',
        },
        {
            title: 'Get Recommendations',
            text: 'Suggest the campaign, giving path, channels, and next steps.',
        },
        {
            title: 'Review and Approve',
            text: 'Prepare the campaign, QR code, content, and outreach for your approval.',
        },
        { title: 'Measure Results', text: 'Review giving, engagement, and supporter response.' },
        { title: 'Improve What Comes Next', text: 'Use outcomes to improve the next recommendation.' },
    ];
    examples = [
        {
            intent: '“We need to raise $25,000 for our youth program.”',
            recommendation: 'Start with a campaign and QR giving path.',
            output: 'Campaign page, donation tiers, donor message, outreach checklist, and progress tracking.',
        },
        {
            intent: '“We need sponsors for our annual gala.”',
            recommendation: 'Create a sponsor-focused fundraising path.',
            output: 'Sponsorship levels, sponsor links, event giving, and follow-up workflow.',
        },
        {
            intent: '“We want to reconnect with donors who have not given this year.”',
            recommendation: 'Launch a donor re-engagement sequence.',
            output: 'Segmented outreach, giving links, campaign updates, and outcome reporting.',
        },
    ];
    static ɵfac = function PlatformPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || PlatformPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: PlatformPage, selectors: [["app-platform-page"]], decls: 48, vars: 0, consts: [[1, "page-hero", "compact"], [1, "eyebrow"], [1, "lede"], ["aria-labelledby", "intent-outcome-title", 1, "section-block", "operating-loop"], [1, "section-heading"], ["id", "intent-outcome-title"], [1, "fundraising-storyboard"], ["src", "/assets/marketing/guided-fundraising-storyboard.jpg", "width", "1536", "height", "1024", "loading", "lazy", "alt", "A nonprofit team sets its goal, shares the fundraising details, receives recommendations, reviews and approves a campaign, measures results, and improves its next fundraiser."], [1, "sr-only"], [1, "loop-details"], [1, "section-block"], [1, "example-grid"], ["id", "raise-money", 1, "section-block", "split"], ["id", "reach-supporters"], ["id", "manage-relationships"], ["id", "learn-improve"], [1, "capability-grid"]], template: function PlatformPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "section", 0)(1, "p", 1);
            i0.ɵɵtext(2, "Platform");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(3, "h1");
            i0.ɵɵtext(4, "From fundraising idea to launch\u2014all in one place.");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(5, "p", 2);
            i0.ɵɵtext(6, " Tell GiveAnywhere what you want to accomplish. We help organize the campaign, giving experience, outreach, and next steps. Your team reviews everything before it goes live. ");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(7, "section", 3)(8, "div", 4)(9, "p", 1);
            i0.ɵɵtext(10, "Guided fundraising help");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(11, "h2", 5);
            i0.ɵɵtext(12, "A clear path that keeps your team in control.");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(13, "p");
            i0.ɵɵtext(14, " Turn a goal into a practical plan, review every detail, launch when you are ready, and use the results to improve what comes next. ");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(15, "figure", 6);
            i0.ɵɵdomElement(16, "img", 7);
            i0.ɵɵdomElementStart(17, "figcaption", 8);
            i0.ɵɵtext(18, " The GiveAnywhere guided fundraising journey progresses through setting a goal, sharing the fundraising details, getting recommendations, reviewing and approving the fundraiser, measuring results, and improving what comes next. ");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(19, "div", 9);
            i0.ɵɵrepeaterCreate(20, PlatformPage_For_21_Template, 7, 3, "article", null, _forTrack0);
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(22, "section", 10)(23, "div", 4)(24, "p", 1);
            i0.ɵɵtext(25, "Tangible examples");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(26, "h2");
            i0.ɵɵtext(27, "Plain-language goals become practical fundraising paths.");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(28, "div", 11);
            i0.ɵɵrepeaterCreate(29, PlatformPage_For_30_Template, 7, 3, "article", null, _forTrack1);
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(31, "section", 12)(32, "div")(33, "p", 1);
            i0.ɵɵtext(34, "Raise money");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(35, "h2");
            i0.ɵɵtext(36, "Bring every fundraising path into one experience.");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(37, "p");
            i0.ɵɵtext(38, " Create campaigns, giving pages, events, sponsorships, auctions, raffles, classes, workshops, and stores without stitching together separate systems. ");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(39, "p", 13);
            i0.ɵɵtext(40, " Reach supporters through email, social media, SMS, QR codes, and campaign updates. ");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(41, "p", 14);
            i0.ɵɵtext(42, " Keep donor, member, volunteer, sponsor, transaction, and receipt history connected. ");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(43, "p", 15);
            i0.ɵɵtext(44, " Use reporting and helpful recommendations to understand what worked and improve the next fundraiser. ");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(45, "div", 16);
            i0.ɵɵrepeaterCreate(46, PlatformPage_For_47_Template, 2, 1, "span", null, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵdomElementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(20);
            i0.ɵɵrepeater(ctx.loopSteps);
            i0.ɵɵadvance(9);
            i0.ɵɵrepeater(ctx.examples);
            i0.ɵɵadvance(17);
            i0.ɵɵrepeater(ctx.capabilities);
        } }, encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PlatformPage, [{
        type: Component,
        args: [{ selector: 'app-platform-page', template: "<section class=\"page-hero compact\">\n  <p class=\"eyebrow\">Platform</p>\n  <h1>From fundraising idea to launch\u2014all in one place.</h1>\n  <p class=\"lede\">\n    Tell GiveAnywhere what you want to accomplish. We help organize the campaign, giving experience,\n    outreach, and next steps. Your team reviews everything before it goes live.\n  </p>\n</section>\n\n<section class=\"section-block operating-loop\" aria-labelledby=\"intent-outcome-title\">\n  <div class=\"section-heading\">\n    <p class=\"eyebrow\">Guided fundraising help</p>\n    <h2 id=\"intent-outcome-title\">A clear path that keeps your team in control.</h2>\n    <p>\n      Turn a goal into a practical plan, review every detail, launch when you are ready, and use the\n      results to improve what comes next.\n    </p>\n  </div>\n  <figure class=\"fundraising-storyboard\">\n    <img\n      src=\"/assets/marketing/guided-fundraising-storyboard.jpg\"\n      width=\"1536\"\n      height=\"1024\"\n      loading=\"lazy\"\n      alt=\"A nonprofit team sets its goal, shares the fundraising details, receives recommendations, reviews and approves a campaign, measures results, and improves its next fundraiser.\"\n    />\n    <figcaption class=\"sr-only\">\n      The GiveAnywhere guided fundraising journey progresses through setting a goal, sharing the\n      fundraising details, getting recommendations, reviewing and approving the fundraiser,\n      measuring results, and improving what comes next.\n    </figcaption>\n  </figure>\n\n  <div class=\"loop-details\">\n    @for (step of loopSteps; track step.title; let index = $index) {\n      <article>\n        <span>{{ index + 1 }}</span>\n        <strong>{{ step.title }}</strong>\n        <p>{{ step.text }}</p>\n      </article>\n    }\n  </div>\n</section>\n\n<section class=\"section-block\">\n  <div class=\"section-heading\">\n    <p class=\"eyebrow\">Tangible examples</p>\n    <h2>Plain-language goals become practical fundraising paths.</h2>\n  </div>\n  <div class=\"example-grid\">\n    @for (example of examples; track example.intent) {\n      <article>\n        <p>{{ example.intent }}</p>\n        <h3>{{ example.recommendation }}</h3>\n        <span>{{ example.output }}</span>\n      </article>\n    }\n  </div>\n</section>\n\n<section id=\"raise-money\" class=\"section-block split\">\n  <div>\n    <p class=\"eyebrow\">Raise money</p>\n    <h2>Bring every fundraising path into one experience.</h2>\n    <p>\n      Create campaigns, giving pages, events, sponsorships, auctions, raffles, classes, workshops,\n      and stores without stitching together separate systems.\n    </p>\n    <p id=\"reach-supporters\">\n      Reach supporters through email, social media, SMS, QR codes, and campaign updates.\n    </p>\n    <p id=\"manage-relationships\">\n      Keep donor, member, volunteer, sponsor, transaction, and receipt history connected.\n    </p>\n    <p id=\"learn-improve\">\n      Use reporting and helpful recommendations to understand what worked and improve the next\n      fundraiser.\n    </p>\n  </div>\n  <div class=\"capability-grid\">\n    @for (capability of capabilities; track capability) {\n      <span>{{ capability }}</span>\n    }\n  </div>\n</section>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(PlatformPage, { className: "PlatformPage", filePath: "src/app/features/platform/platform.page.ts", lineNumber: 9 }); })();
