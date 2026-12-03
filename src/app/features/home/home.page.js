import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { testimonials } from '../../data/marketing-content.model';
import { pricingPlans } from '../../data/pricing.model';
import * as i0 from "@angular/core";
import * as i1 from "../../core/query-params/query-param-preservation.service";
import * as i2 from "@syncfusion/ej2-angular-buttons";
const _forTrack0 = ($index, $item) => $item.title;
const _forTrack1 = ($index, $item) => $item.name;
const _forTrack2 = ($index, $item) => $item.label;
function HomePage_For_114_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li")(1, "span", 82);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "i", 83);
    i0.ɵɵelementStart(4, "div")(5, "h3");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const step_r1 = ctx.$implicit;
    const ɵ$index_186_r2 = ctx.$index;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ɵ$index_186_r2 + 1);
    i0.ɵɵadvance();
    i0.ɵɵclassMap(step_r1.icon);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(step_r1.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(step_r1.text);
} }
function HomePage_For_128_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 48)(1, "div", 84)(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "span");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "blockquote");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div", 85);
    i0.ɵɵelement(9, "img", 86);
    i0.ɵɵelementStart(10, "p")(11, "strong");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "span");
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const item_r3 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(item_r3.highlight);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r3.detail);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("\u201C", item_r3.quote, "\u201D");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("src", item_r3.image, i0.ɵɵsanitizeUrl)("alt", item_r3.name);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(item_r3.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r3.role);
} }
function HomePage_For_137_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 87);
    i0.ɵɵelement(1, "i", 83);
    i0.ɵɵelementStart(2, "h3");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "span");
    i0.ɵɵtext(7, "Explore ");
    i0.ɵɵelement(8, "i", 7);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const group_r4 = ctx.$implicit;
    const ctx_r4 = i0.ɵɵnextContext();
    i0.ɵɵclassMap("outcome " + group_r4.tone);
    i0.ɵɵproperty("routerLink", group_r4.path)("fragment", group_r4.fragment)("queryParams", ctx_r4.query.queryParams());
    i0.ɵɵadvance();
    i0.ɵɵclassMap(group_r4.icon);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(group_r4.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(group_r4.text);
} }
function HomePage_For_165_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵelement(1, "i", 83);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r6 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵclassMap(item_r6.icon);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(item_r6.label);
} }
function HomePage_For_254_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article")(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementStart(5, "small");
    i0.ɵɵtext(6, "/month");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const plan_r7 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(plan_r7.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("$", plan_r7.price);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(plan_r7.note);
} }
export class HomePage {
    query;
    selectedBenefit = 0;
    expandedStages = {
        'getting-started': false,
        'growing-fundraising': false,
        'scaling-operations': false,
    };
    selectBenefit(index) {
        this.selectedBenefit = (index + 3) % 3;
    }
    testimonials = testimonials;
    steps = [
        {
            title: 'Tell us your goal',
            text: 'Share what you’re raising money for, who you want to reach, and what you hope to accomplish.',
            icon: 'bi bi-bullseye',
        },
        {
            title: 'Review your fundraiser',
            text: 'We help create your campaign, donation page, QR code, and outreach materials. You review and personalize everything.',
            icon: 'bi bi-card-checklist',
        },
        {
            title: 'Launch and grow',
            text: 'Publish, share with your community, track results, and improve what comes next.',
            icon: 'bi bi-rocket-takeoff',
        },
    ];
    outcomeGroups = [
        {
            title: 'Raise money',
            text: 'Create campaigns, donation pages, recurring giving, events, sponsorships, auctions, raffles, classes, workshops, and stores.',
            icon: 'bi bi-heart-fill',
            tone: 'green',
            path: '/solutions',
            fragment: 'raise-money',
        },
        {
            title: 'Reach supporters',
            text: 'Connect through email, social media, SMS, QR codes, campaign updates, and personalized outreach.',
            icon: 'bi bi-megaphone-fill',
            tone: 'purple',
            path: '/solutions',
            fragment: 'reach-supporters',
        },
        {
            title: 'Manage relationships',
            text: 'Keep donors, members, volunteers, sponsors, transactions, receipts, and engagement history connected.',
            icon: 'bi bi-people-fill',
            tone: 'gold',
            path: '/solutions',
            fragment: 'manage-relationships',
        },
        {
            title: 'Learn and improve',
            text: 'See what is working through reporting, fundraising insights, and helpful recommendations.',
            icon: 'bi bi-bar-chart-fill',
            tone: 'pink',
            path: '/solutions',
            fragment: 'learn-improve',
        },
    ];
    connectedGroups = [
        { label: 'Fundraise', icon: 'bi bi-heart-fill' },
        { label: 'Reach supporters', icon: 'bi bi-send-fill' },
        { label: 'Manage relationships', icon: 'bi bi-people-fill' },
        { label: 'Learn and improve', icon: 'bi bi-graph-up-arrow' },
    ];
    plans = pricingPlans.map((plan) => ({
        name: plan.name,
        price: plan.annualMonthlyPrice ?? plan.monthlyPrice,
        note: plan.name === 'Start' ? 'Free forever' : (plan.annualBilling ?? ''),
    }));
    constructor(query) {
        this.query = query;
    }
    static ɵfac = function HomePage_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || HomePage)(i0.ɵɵdirectiveInject(i1.QueryParamPreservationService)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: HomePage, selectors: [["app-home-page"]], decls: 270, vars: 21, consts: [["aria-labelledby", "home-title", 1, "home-hero"], [1, "hero-copy"], [1, "eyebrow"], ["id", "home-title"], [1, "hero-lede"], [1, "button-row", "hero-actions"], ["routerLink", "/register", 1, "button", "button-green", 3, "queryParams"], ["aria-hidden", "true", 1, "bi", "bi-arrow-right"], ["routerLink", "/nonprofit-spotlight", 1, "button", "secondary", 3, "queryParams"], ["aria-label", "Reasons to start", 1, "trust-list"], ["aria-hidden", "true", 1, "bi", "bi-check-circle-fill"], ["aria-hidden", "true", 1, "bi", "bi-credit-card"], ["aria-hidden", "true", 1, "bi", "bi-headset"], ["aria-label", "Explore GiveAnywhere benefits", "aria-roledescription", "carousel", 1, "benefit-carousel"], ["aria-live", "polite", 1, "benefit-slides"], ["aria-label", "1 of 3: Launch faster", 1, "benefit-slide", "speed-slide", 3, "hidden"], ["src", "/assets/about-mission-team.png", "alt", "A nonprofit team planning its next fundraiser together", 1, "benefit-photo"], [1, "benefit-caption"], [1, "benefit-label"], [1, "benefit-stamp"], ["aria-hidden", "true", 1, "bi", "bi-check-circle"], ["aria-label", "2 of 3: Start free", 1, "benefit-slide", "cost-slide", 3, "hidden"], [1, "free-plan"], ["aria-hidden", "true", 1, "free-plan-icon"], [1, "bi", "bi-heart"], [1, "benefit-footnote"], ["aria-label", "3 of 3: Connect your tools", 1, "benefit-slide", "tools-slide", 3, "hidden"], [1, "tool-map"], ["aria-hidden", "true", 1, "bi", "bi-heart"], ["aria-hidden", "true", 1, "bi", "bi-send"], [1, "tool-center"], ["aria-hidden", "true", 1, "bi", "bi-people"], ["aria-hidden", "true", 1, "bi", "bi-bar-chart"], [1, "benefit-controls"], ["ejs-button", "", "type", "button", "aria-label", "Previous benefit", 3, "click"], ["role", "group", "aria-label", "Choose a benefit", 1, "benefit-choices"], ["ejs-button", "", "type", "button", 3, "click"], ["ejs-button", "", "type", "button", "aria-label", "Next benefit", 3, "click"], ["aria-labelledby", "steps-title", 1, "steps-section"], [1, "section-intro", "compact-intro"], ["id", "steps-title"], [1, "steps-list"], [1, "approval-note"], ["aria-hidden", "true", 1, "bi", "bi-shield-check"], ["aria-labelledby", "proof-title", 1, "proof-section"], [1, "section-intro"], ["id", "proof-title"], [1, "story-grid"], [1, "story"], ["aria-labelledby", "capabilities-title", 1, "capabilities-section"], ["id", "capabilities-title"], [1, "outcome-grid"], [3, "routerLink", "fragment", "queryParams", "class"], ["aria-labelledby", "fragmentation-title", 1, "fragmentation-section"], [1, "fragmentation-layout"], [1, "fragmentation-copy"], ["id", "fragmentation-title"], [1, "fragmentation-answer"], [1, "fragmentation-visual"], ["src", "/assets/fundraising-frankenstein-ecosystem-v2.png", "width", "1536", "height", "1024", "loading", "lazy", "alt", "Disconnected fundraising, event, outreach, payment, donor, and reporting tools creating a tangled workflow"], ["aria-labelledby", "connected-title", 1, "connected-section"], ["id", "connected-title"], ["routerLink", "/solutions", 1, "inline-link", 3, "queryParams"], ["aria-label", "Connected platform capabilities", 1, "connection-map"], ["aria-labelledby", "maturity-title", 1, "fundraising-maturity"], [1, "section-heading"], ["id", "maturity-title"], [1, "maturity-grid"], ["ejs-button", "", "type", "button", "aria-controls", "getting-started-benefits", 1, "maturity-benefit-toggle", 3, "click"], ["id", "getting-started-benefits", 1, "maturity-benefits", 3, "hidden"], ["ejs-button", "", "type", "button", "aria-controls", "growing-fundraising-benefits", 1, "maturity-benefit-toggle", 3, "click"], ["id", "growing-fundraising-benefits", 1, "maturity-benefits", 3, "hidden"], ["ejs-button", "", "type", "button", "aria-controls", "scaling-operations-benefits", 1, "maturity-benefit-toggle", 3, "click"], ["id", "scaling-operations-benefits", 1, "maturity-benefits", 3, "hidden"], ["aria-labelledby", "pricing-title", 1, "pricing-home"], ["id", "pricing-title"], [1, "plan-row"], ["routerLink", "/pricing", 1, "inline-link", 3, "queryParams"], ["aria-labelledby", "final-title", 1, "home-final"], ["id", "final-title"], [1, "button-row"], ["routerLink", "/contact", 1, "button", "secondary", 3, "queryParams"], [1, "step-number"], ["aria-hidden", "true"], [1, "story-result"], [1, "story-person"], ["width", "64", "height", "64", "loading", "lazy", 3, "src", "alt"], [3, "routerLink", "fragment", "queryParams"]], template: function HomePage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "div", 1)(2, "p", 2);
            i0.ɵɵtext(3, "People. Purpose. Progress.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "h1", 3);
            i0.ɵɵtext(5, "Launch your next fundraiser in ");
            i0.ɵɵelementStart(6, "span");
            i0.ɵɵtext(7, "minutes\u2014not weeks.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(8, "p", 4);
            i0.ɵɵtext(9, " Tell us what you want to accomplish. GiveAnywhere helps you create the campaign, donation page, QR code, and supporter outreach\u2014all in one guided experience. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "div", 5)(11, "a", 6);
            i0.ɵɵtext(12, "Start Fundraising Free ");
            i0.ɵɵelement(13, "i", 7);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "a", 8);
            i0.ɵɵtext(15, "See a Real Example");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "ul", 9)(17, "li");
            i0.ɵɵelement(18, "i", 10);
            i0.ɵɵtext(19, " Free forever");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(20, "li");
            i0.ɵɵelement(21, "i", 11);
            i0.ɵɵtext(22, " No credit card required");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "li");
            i0.ɵɵelement(24, "i", 12);
            i0.ɵɵtext(25, " Real phone and email support");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(26, "section", 13)(27, "div", 14)(28, "article", 15);
            i0.ɵɵelement(29, "img", 16);
            i0.ɵɵelementStart(30, "div", 17)(31, "span", 18);
            i0.ɵɵtext(32, "LESS SETUP. MORE MOMENTUM.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(33, "h2");
            i0.ɵɵtext(34, "Turn your idea into");
            i0.ɵɵelement(35, "br");
            i0.ɵɵtext(36, "a fundraiser.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(37, "p");
            i0.ɵɵtext(38, "Campaign, giving page, QR code, and outreach\u2014ready for your review.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(39, "div", 19);
            i0.ɵɵelement(40, "i", 20);
            i0.ɵɵtext(41, " You approve. You launch. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(42, "article", 21)(43, "span", 18);
            i0.ɵɵtext(44, "START WITH YOUR MISSION");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(45, "h2");
            i0.ɵɵtext(46, "Big purpose.");
            i0.ɵɵelement(47, "br");
            i0.ɵɵtext(48, "A free place to start.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(49, "div", 22)(50, "div")(51, "span");
            i0.ɵɵtext(52, "Start plan");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(53, "strong");
            i0.ɵɵtext(54, "$0");
            i0.ɵɵelementStart(55, "small");
            i0.ɵɵtext(56, "/ month");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(57, "p");
            i0.ɵɵtext(58, "No monthly subscription fee.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(59, "span", 23);
            i0.ɵɵelement(60, "i", 24);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(61, "ul")(62, "li");
            i0.ɵɵtext(63, "500 contacts");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(64, "li");
            i0.ɵɵtext(65, "500 emails per month");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(66, "li");
            i0.ɵɵtext(67, "Core donation and peer-to-peer fundraising");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(68, "p", 25);
            i0.ɵɵtext(69, "Platform and payment processing fees apply.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(70, "article", 26)(71, "span", 18);
            i0.ɵɵtext(72, "ONE CONNECTED PLATFORM");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(73, "h2");
            i0.ɵɵtext(74, "Less switching.");
            i0.ɵɵelement(75, "br");
            i0.ɵɵtext(76, "More working together.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(77, "div", 27)(78, "div");
            i0.ɵɵelement(79, "i", 28);
            i0.ɵɵtext(80, "Fundraising");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(81, "div");
            i0.ɵɵelement(82, "i", 29);
            i0.ɵɵtext(83, "Outreach");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(84, "div", 30);
            i0.ɵɵtext(85, "GiveAnywhere");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(86, "div");
            i0.ɵɵelement(87, "i", 31);
            i0.ɵɵtext(88, "Supporters");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(89, "div");
            i0.ɵɵelement(90, "i", 32);
            i0.ɵɵtext(91, "Reporting");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(92, "p");
            i0.ɵɵtext(93, "Keep your campaigns, supporter relationships, and results connected.");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(94, "div", 33)(95, "button", 34);
            i0.ɵɵlistener("click", function HomePage_Template_button_click_95_listener() { return ctx.selectBenefit(ctx.selectedBenefit - 1); });
            i0.ɵɵtext(96, " \u2190 ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(97, "div", 35)(98, "button", 36);
            i0.ɵɵlistener("click", function HomePage_Template_button_click_98_listener() { return ctx.selectBenefit(0); });
            i0.ɵɵtext(99, " Launch faster");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(100, "button", 36);
            i0.ɵɵlistener("click", function HomePage_Template_button_click_100_listener() { return ctx.selectBenefit(1); });
            i0.ɵɵtext(101, " Start free");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(102, "button", 36);
            i0.ɵɵlistener("click", function HomePage_Template_button_click_102_listener() { return ctx.selectBenefit(2); });
            i0.ɵɵtext(103, " Connect tools ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(104, "button", 37);
            i0.ɵɵlistener("click", function HomePage_Template_button_click_104_listener() { return ctx.selectBenefit(ctx.selectedBenefit + 1); });
            i0.ɵɵtext(105, " \u2192 ");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(106, "section", 38)(107, "div", 39)(108, "p", 2);
            i0.ɵɵtext(109, "From idea to impact");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(110, "h2", 40);
            i0.ɵɵtext(111, "From your next idea to your next fundraiser.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(112, "ol", 41);
            i0.ɵɵrepeaterCreate(113, HomePage_For_114_Template, 9, 5, "li", null, _forTrack0);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(115, "p", 42);
            i0.ɵɵelement(116, "i", 43);
            i0.ɵɵtext(117, " You stay in control. Nothing is published or sent until you approve it. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(118, "section", 44)(119, "div", 45)(120, "p", 2);
            i0.ɵɵtext(121, "Real nonprofit stories");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(122, "h2", 46);
            i0.ɵɵtext(123, "Built around the work nonprofits actually do.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(124, "p");
            i0.ɵɵtext(125, " From QR giving to team fundraising and donor tracking, these organizations use GiveAnywhere in practical ways. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(126, "div", 47);
            i0.ɵɵrepeaterCreate(127, HomePage_For_128_Template, 15, 7, "article", 48, _forTrack1);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(129, "section", 49)(130, "div", 39)(131, "p", 2);
            i0.ɵɵtext(132, "More than fundraising");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(133, "h2", 50);
            i0.ɵɵtext(134, "Everything you need to make a bigger impact.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(135, "div", 51);
            i0.ɵɵrepeaterCreate(136, HomePage_For_137_Template, 9, 9, "a", 52, _forTrack0);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(138, "section", 53)(139, "div", 54)(140, "div", 55)(141, "p", 2);
            i0.ɵɵtext(142, "Less complexity. More impact.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(143, "h2", 56);
            i0.ɵɵtext(144, "Fundraising should not require five separate tools.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(145, "p");
            i0.ɵɵtext(146, " Many nonprofits use one system for donations, another for events, another for outreach, and spreadsheets to connect everything. That creates duplicate work, disconnected supporter information, and unnecessary cost. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(147, "p", 57)(148, "strong");
            i0.ɵɵtext(149, "GiveAnywhere brings fundraising, outreach, supporter relationships, payments, and reporting together in one platform.");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(150, "figure", 58);
            i0.ɵɵelement(151, "img", 59);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(152, "section", 60)(153, "div")(154, "p", 2);
            i0.ɵɵtext(155, "One connected platform");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(156, "h2", 61);
            i0.ɵɵtext(157, "Everything your fundraiser needs, working together.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(158, "p");
            i0.ɵɵtext(159, " Create campaigns, manage donors, host events, send outreach, accept payments, and understand your results without jumping between separate tools. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(160, "a", 62);
            i0.ɵɵtext(161, "Explore the platform ");
            i0.ɵɵelement(162, "i", 7);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(163, "div", 63);
            i0.ɵɵrepeaterCreate(164, HomePage_For_165_Template, 3, 3, "span", null, _forTrack2);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(166, "section", 64)(167, "div", 65)(168, "p", 2);
            i0.ɵɵtext(169, "Built for every stage");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(170, "h2", 66);
            i0.ɵɵtext(171, "Support for where your fundraising is today.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(172, "p");
            i0.ɵɵtext(173, " Your organization\u2019s size does not define your fundraising needs. Start with the support your program needs, and add more as it develops. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(174, "div", 67)(175, "article")(176, "h3");
            i0.ɵɵtext(177, "Getting started");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(178, "p");
            i0.ɵɵtext(179, " Turn a fundraising idea into a clear plan, giving page, and supporter outreach\u2014even if your organization is established and your fundraising program is new. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(180, "button", 68);
            i0.ɵɵlistener("click", function HomePage_Template_button_click_180_listener() { return ctx.expandedStages["getting-started"] = !ctx.expandedStages["getting-started"]; });
            i0.ɵɵtext(181);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(182, "div", 69)(183, "h4");
            i0.ɵɵtext(184, "Everything you need to take the first step.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(185, "p");
            i0.ɵɵtext(186, "Focus on your cause. We\u2019ll help you get your first fundraiser up and running\u2014with the tools, guidance, and support to start confidently.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(187, "ul")(188, "li");
            i0.ɵɵtext(189, "No IT team or website build required");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(190, "li");
            i0.ɵɵtext(191, "Start free, with no monthly subscription");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(192, "li");
            i0.ɵɵtext(193, "Share your fundraiser with a link or QR code");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(194, "li");
            i0.ɵɵtext(195, "Real people ready to help you get started");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(196, "li");
            i0.ɵɵtext(197, "Start building supporter relationships without juggling spreadsheets.");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(198, "article")(199, "h3");
            i0.ɵɵtext(200, "Growing fundraising");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(201, "p");
            i0.ɵɵtext(202, " Build repeatable campaigns, organize supporter relationships, and coordinate outreach so you can build on what works. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(203, "button", 70);
            i0.ɵɵlistener("click", function HomePage_Template_button_click_203_listener() { return ctx.expandedStages["growing-fundraising"] = !ctx.expandedStages["growing-fundraising"]; });
            i0.ɵɵtext(204);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(205, "div", 71)(206, "h4");
            i0.ɵɵtext(207, "Go beyond collecting donations. Build lasting support.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(208, "p");
            i0.ɵɵtext(209, "Your donation form collects a gift. GiveAnywhere helps you build the relationship around it\u2014with connected outreach, recurring giving, and more ways to get involved.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(210, "ul")(211, "li");
            i0.ɵɵtext(212, "Turn one-time gifts into recurring support");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(213, "li");
            i0.ɵɵtext(214, "Keep donor history and follow-up connected");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(215, "li");
            i0.ɵɵtext(216, "Reach supporters with timely email and text outreach");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(217, "li");
            i0.ɵɵtext(218, "Add events and peer-to-peer fundraising");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(219, "li");
            i0.ɵɵtext(220, "Understand what brings donors back");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(221, "article")(222, "h3");
            i0.ɵɵtext(223, "Scaling operations");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(224, "p");
            i0.ɵɵtext(225, " Connect fundraising activities, payments, and reporting as your program becomes more complex. Spend less time reconciling separate tools. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(226, "button", 72);
            i0.ɵɵlistener("click", function HomePage_Template_button_click_226_listener() { return ctx.expandedStages["scaling-operations"] = !ctx.expandedStages["scaling-operations"]; });
            i0.ɵɵtext(227);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(228, "div", 73)(229, "h4");
            i0.ɵɵtext(230, "Less complexity. Lower overhead. More for your mission.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(231, "p");
            i0.ɵɵtext(232, "As fundraising grows, your workload and costs don\u2019t have to grow at the same pace. Bring more of your work together so fewer resources go toward administration and more go toward your mission.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(233, "ul")(234, "li");
            i0.ɵɵtext(235, "Bring fundraising, outreach, and reporting together");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(236, "li");
            i0.ɵɵtext(237, "Reduce the need for separate tools and subscriptions");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(238, "li");
            i0.ɵɵtext(239, "Spend less time moving data and reconciling records");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(240, "li");
            i0.ɵɵtext(241, "Automate routine work");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(242, "li");
            i0.ɵɵtext(243, "Free more staff time and budget for impact");
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(244, "section", 74)(245, "div", 45)(246, "p", 2);
            i0.ɵɵtext(247, "Simple, transparent plans");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(248, "h2", 75);
            i0.ɵɵtext(249, "Start free. Add more as your fundraising grows.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(250, "p");
            i0.ɵɵtext(251, " Every plan includes the essentials to accept donations and manage a fundraiser. Upgrade when you need more contacts, outreach, automation, or advanced reporting. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(252, "div", 76);
            i0.ɵɵrepeaterCreate(253, HomePage_For_254_Template, 9, 3, "article", null, _forTrack1);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(255, "a", 77);
            i0.ɵɵtext(256, "See complete pricing ");
            i0.ɵɵelement(257, "i", 7);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(258, "section", 78)(259, "p", 2);
            i0.ɵɵtext(260, "Ready when you are");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(261, "h2", 79);
            i0.ɵɵtext(262, "Bring your next fundraiser to life.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(263, "p");
            i0.ɵɵtext(264, " Tell us what you want to accomplish, and GiveAnywhere will help you turn the idea into a practical fundraising experience your team can review and launch. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(265, "div", 80)(266, "a", 6);
            i0.ɵɵtext(267, "Start Fundraising Free");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(268, "a", 81);
            i0.ɵɵtext(269, "Request a Demo");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(11);
            i0.ɵɵproperty("queryParams", ctx.query.queryParams());
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("queryParams", ctx.query.queryParams());
            i0.ɵɵadvance(14);
            i0.ɵɵproperty("hidden", ctx.selectedBenefit !== 0);
            i0.ɵɵadvance(14);
            i0.ɵɵproperty("hidden", ctx.selectedBenefit !== 1);
            i0.ɵɵadvance(28);
            i0.ɵɵproperty("hidden", ctx.selectedBenefit !== 2);
            i0.ɵɵadvance(28);
            i0.ɵɵattribute("aria-pressed", ctx.selectedBenefit === 0);
            i0.ɵɵadvance(2);
            i0.ɵɵattribute("aria-pressed", ctx.selectedBenefit === 1);
            i0.ɵɵadvance(2);
            i0.ɵɵattribute("aria-pressed", ctx.selectedBenefit === 2);
            i0.ɵɵadvance(11);
            i0.ɵɵrepeater(ctx.steps);
            i0.ɵɵadvance(14);
            i0.ɵɵrepeater(ctx.testimonials);
            i0.ɵɵadvance(9);
            i0.ɵɵrepeater(ctx.outcomeGroups);
            i0.ɵɵadvance(24);
            i0.ɵɵproperty("queryParams", ctx.query.queryParams());
            i0.ɵɵadvance(4);
            i0.ɵɵrepeater(ctx.connectedGroups);
            i0.ɵɵadvance(16);
            i0.ɵɵattribute("aria-expanded", ctx.expandedStages["getting-started"]);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" Build your fundraising foundation ", ctx.expandedStages["getting-started"] ? "\u2212" : "+", " ");
            i0.ɵɵadvance();
            i0.ɵɵproperty("hidden", !ctx.expandedStages["getting-started"]);
            i0.ɵɵadvance(21);
            i0.ɵɵattribute("aria-expanded", ctx.expandedStages["growing-fundraising"]);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" Strengthen supporter engagement ", ctx.expandedStages["growing-fundraising"] ? "\u2212" : "+", " ");
            i0.ɵɵadvance();
            i0.ɵɵproperty("hidden", !ctx.expandedStages["growing-fundraising"]);
            i0.ɵɵadvance(21);
            i0.ɵɵattribute("aria-expanded", ctx.expandedStages["scaling-operations"]);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" Connect your fundraising operations ", ctx.expandedStages["scaling-operations"] ? "\u2212" : "+", " ");
            i0.ɵɵadvance();
            i0.ɵɵproperty("hidden", !ctx.expandedStages["scaling-operations"]);
            i0.ɵɵadvance(25);
            i0.ɵɵrepeater(ctx.plans);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("queryParams", ctx.query.queryParams());
            i0.ɵɵadvance(11);
            i0.ɵɵproperty("queryParams", ctx.query.queryParams());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("queryParams", ctx.query.queryParams());
        } }, dependencies: [RouterLink, ButtonModule, i2.ButtonComponent], styles: ["[_nghost-%COMP%] { display:block; background:#fffdf8; color:var(--%NS%color-ink) }\n.home-hero[_ngcontent-%COMP%] { min-height:670px; display:grid; grid-template-columns:minmax(0,.92fr) minmax(520px,1.08fr); align-items:center; gap:3rem; max-width:1440px; margin:auto; padding:4.5rem var(--%NS%page-gutter) 3.5rem; overflow:hidden }\n.hero-copy[_ngcontent-%COMP%] { min-width:0; position:relative; z-index:2 }\n.hero-copy[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { max-width:670px; margin-bottom:1.4rem; font-size:clamp(3rem,5.2vw,5.25rem) }\n.hero-copy[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { color:var(--%NS%color-purple) }\n.hero-lede[_ngcontent-%COMP%] { max-width:650px; color:#34435b; font-size:1.2rem; line-height:1.55 }\n.button-green[_ngcontent-%COMP%] { background:var(--%NS%color-green); border-color:var(--%NS%color-green) }\n.button-green[_ngcontent-%COMP%]:hover { background:#07834d; box-shadow:0 12px 28px rgb(0 133 74 / 22%) }\n.hero-actions[_ngcontent-%COMP%]   .button[_ngcontent-%COMP%] { min-height:54px; padding-inline:1.4rem }\n.trust-list[_ngcontent-%COMP%] { display:flex; flex-wrap:wrap; gap:1rem 1.5rem; list-style:none; margin:1.6rem 0 0; padding:0; color:#445168; font-size:.9rem }\n.trust-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] { display:flex; align-items:center; gap:.45rem }.trust-list[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { color:var(--%NS%color-green); font-size:1.05rem }\n.hero-visual[_ngcontent-%COMP%] { min-height:540px; position:relative }.hero-photo[_ngcontent-%COMP%] { width:100%; height:540px; object-fit:cover; object-position:52% center; border-radius:8px }\n.campaign-demo[_ngcontent-%COMP%] { position:absolute; left:-4%; bottom:1.5rem; width:min(430px,72%); background:#fff; border:1px solid #e4e7de; border-radius:8px; box-shadow:0 24px 60px rgb(7 20 47 / 20%); padding:1rem }\n.demo-label[_ngcontent-%COMP%] { position:absolute; top:-1.6rem; left:0; color:#fff; background:#0b6b45; padding:.3rem .65rem; font-size:.72rem; font-weight:800; text-transform:uppercase }\n.demo-header[_ngcontent-%COMP%], .demo-content[_ngcontent-%COMP%], .demo-stats[_ngcontent-%COMP%] { display:flex; align-items:center; justify-content:space-between; gap:.8rem }.demo-header[_ngcontent-%COMP%] { border-bottom:1px solid #e8ebe5; padding-bottom:.55rem }.demo-header[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] { width:112px; height:auto }.demo-header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { background:#e8f7ef; color:#087947; padding:.3rem .55rem; border-radius:4px; font-size:.75rem; font-weight:800 }\n.demo-content[_ngcontent-%COMP%] { align-items:flex-start; margin:.85rem 0 }.demo-photo[_ngcontent-%COMP%] { flex:0 0 82px; height:72px; display:grid; place-items:center; background:#eaf8ef; color:var(--%NS%color-green); font-size:2rem; border-radius:6px }.demo-content[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { font-size:1.05rem; margin:0 0 .25rem }.demo-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .demo-stats[_ngcontent-%COMP%] { font-size:.72rem; color:var(--%NS%color-muted); margin:0 }\n.demo-progress[_ngcontent-%COMP%] { height:9px; border-radius:9px; background:#e7e9e6; overflow:hidden }.demo-progress[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { display:block; width:62%; height:100%; background:var(--%NS%color-green) }.demo-stats[_ngcontent-%COMP%] { margin-top:.4rem }.demo-stats[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { color:#0b6b45 }.demo-donate[_ngcontent-%COMP%] { margin-top:.8rem; padding:.55rem; border-radius:5px; background:var(--%NS%color-purple); color:#fff; text-align:center; font-weight:800 }\n.qr-demo[_ngcontent-%COMP%] { position:absolute; right:-1.5rem; bottom:2.2rem; width:142px; background:#fff; border:5px solid #f4f0fa; border-radius:8px; box-shadow:0 18px 38px rgb(7 20 47 / 18%); overflow:hidden; text-align:center }.qr-demo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] { width:100%; height:112px; object-fit:cover; object-position:20% center }.qr-demo[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { display:block; padding:.4rem; font-size:.75rem; color:var(--%NS%color-purple) }\n.impact-note[_ngcontent-%COMP%] { position:absolute; right:3%; top:2rem; z-index:1; color:#fff; background:#0c8750; padding:.7rem 1rem; transform:rotate(-4deg); font-weight:800; font-size:1.1rem; line-height:1.15 }\n.steps-section[_ngcontent-%COMP%], .proof-section[_ngcontent-%COMP%], .capabilities-section[_ngcontent-%COMP%], .pricing-home[_ngcontent-%COMP%], .home-final[_ngcontent-%COMP%], .connected-section[_ngcontent-%COMP%] { padding:5rem var(--%NS%page-gutter) }.steps-section[_ngcontent-%COMP%] { background:#f7f1e5 }\n.section-intro[_ngcontent-%COMP%], .steps-section[_ngcontent-%COMP%] > *[_ngcontent-%COMP%], .capabilities-section[_ngcontent-%COMP%] > *[_ngcontent-%COMP%], .pricing-home[_ngcontent-%COMP%] > *[_ngcontent-%COMP%], .proof-section[_ngcontent-%COMP%] > *[_ngcontent-%COMP%], .connected-section[_ngcontent-%COMP%], .home-final[_ngcontent-%COMP%] { max-width:var(--%NS%container-wide); margin-inline:auto }.section-intro[_ngcontent-%COMP%] { margin-bottom:2rem }.section-intro[_ngcontent-%COMP%] > p[_ngcontent-%COMP%]:last-child { color:var(--%NS%color-muted); max-width:720px }.compact-intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { max-width:620px }\n.steps-list[_ngcontent-%COMP%] { list-style:none; padding:0; display:grid; grid-template-columns:repeat(3,1fr); gap:2rem }.steps-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] { position:relative; display:grid; grid-template-columns:auto auto 1fr; align-items:start; gap:1rem }.steps-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:not(:last-child)::after { content:''; position:absolute; top:1.5rem; left:calc(100% - 1rem); width:2rem; border-top:2px dashed #c6aa7a }\n.step-number[_ngcontent-%COMP%] { display:grid; place-items:center; width:40px; height:40px; border-radius:50%; background:#d8f6e5; color:#087947; font-weight:900 }.steps-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:nth-child(2)   .step-number[_ngcontent-%COMP%] { background:#eadffc; color:var(--%NS%color-purple) }.steps-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:nth-child(3)   .step-number[_ngcontent-%COMP%] { background:#ffe9a8; color:#8b6200 }.steps-list[_ngcontent-%COMP%] > li[_ngcontent-%COMP%] > i[_ngcontent-%COMP%] { font-size:2.2rem; color:var(--%NS%color-purple) }.steps-list[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] { font-size:1.15rem; margin-bottom:.4rem }.steps-list[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { color:var(--%NS%color-muted); margin:0; font-size:.94rem }.approval-note[_ngcontent-%COMP%] { display:flex; align-items:center; justify-content:center; gap:.6rem; margin-top:2rem; color:#174c38; font-weight:750 }\n.proof-section[_ngcontent-%COMP%] { background:#fff }.story-grid[_ngcontent-%COMP%] { display:grid; grid-template-columns:repeat(3,1fr); gap:1.2rem }.story[_ngcontent-%COMP%] { background:#f8faf6; border-left:4px solid var(--%NS%color-green); border-radius:6px; padding:1.5rem }.story-result[_ngcontent-%COMP%] { display:flex; align-items:baseline; gap:.6rem; color:#087947 }.story-result[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size:1.6rem }.story-result[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size:.82rem; font-weight:750 }.story[_ngcontent-%COMP%]   blockquote[_ngcontent-%COMP%] { margin:1rem 0 1.2rem; color:#263650; line-height:1.55 }.story-person[_ngcontent-%COMP%] { display:flex; align-items:center; gap:.75rem }.story-person[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] { width:52px; height:52px; object-fit:cover; border-radius:50% }.story-person[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin:0; display:grid }.story-person[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { color:var(--%NS%color-muted); font-size:.78rem }\n.capabilities-section[_ngcontent-%COMP%] { background:#f9f5ff }.outcome-grid[_ngcontent-%COMP%] { display:grid; grid-template-columns:repeat(4,1fr); gap:1rem }.outcome[_ngcontent-%COMP%] { min-height:270px; color:var(--%NS%color-ink); padding:1.5rem; border-radius:7px; text-decoration:none; transition:transform 160ms ease,box-shadow 160ms ease }.outcome[_ngcontent-%COMP%]:hover { transform:translateY(-3px); box-shadow:var(--%NS%shadow-soft) }.outcome[_ngcontent-%COMP%] > i[_ngcontent-%COMP%] { display:grid; place-items:center; width:48px; height:48px; border-radius:50%; font-size:1.4rem; background:#fff }.outcome[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] { margin:1.1rem 0 .5rem }.outcome[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { color:#435069; font-size:.9rem }.outcome[_ngcontent-%COMP%] > span[_ngcontent-%COMP%] { display:flex; gap:.4rem; align-items:center; font-weight:800 }.outcome.green[_ngcontent-%COMP%] { background:#eaf8ef }.outcome.green[_ngcontent-%COMP%] > i[_ngcontent-%COMP%] { color:#087947 }.outcome.purple[_ngcontent-%COMP%] { background:#eee5fb }.outcome.purple[_ngcontent-%COMP%] > i[_ngcontent-%COMP%] { color:var(--%NS%color-purple) }.outcome.gold[_ngcontent-%COMP%] { background:#fff3d4 }.outcome.gold[_ngcontent-%COMP%] > i[_ngcontent-%COMP%] { color:#9a6700 }.outcome.pink[_ngcontent-%COMP%] { background:#f9e8f5 }.outcome.pink[_ngcontent-%COMP%] > i[_ngcontent-%COMP%] { color:#b62d8d }\n.fragmentation-section[_ngcontent-%COMP%] { padding:4.25rem var(--%NS%page-gutter); background:#f7f1e5; border-block:1px solid #eadfc9; overflow:hidden }.fragmentation-layout[_ngcontent-%COMP%] { max-width:var(--%NS%container-wide); margin-inline:auto; display:grid; grid-template-columns:minmax(0,1.08fr) minmax(360px,.92fr); gap:clamp(2.5rem,5vw,5rem); align-items:center }.fragmentation-copy[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { max-width:720px }.fragmentation-copy[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]:not(.eyebrow) { max-width:730px; color:#435069; font-size:1.05rem }.fragmentation-answer[_ngcontent-%COMP%] { margin-top:1.5rem; color:#0b6040!important }.fragmentation-visual[_ngcontent-%COMP%] { width:100%; max-width:510px; aspect-ratio:1.85; margin:0 auto; overflow:hidden }.fragmentation-visual[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] { display:block; width:100%; height:auto; mix-blend-mode:multiply }\n.connected-section[_ngcontent-%COMP%] { display:grid; grid-template-columns:1fr 1fr; gap:4rem; align-items:center; background:#fffdf8 }.connected-section[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:first-child   p[_ngcontent-%COMP%]:not(.eyebrow) { color:var(--%NS%color-muted); max-width:620px }.connection-map[_ngcontent-%COMP%] { display:grid; grid-template-columns:1fr 1fr; gap:1rem }.connection-map[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { display:flex; align-items:center; gap:.8rem; min-height:86px; background:#fff; border:1px solid #e8e0d4; border-radius:7px; padding:1rem; font-weight:800 }.connection-map[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { color:var(--%NS%color-green); font-size:1.4rem }\n.pricing-home[_ngcontent-%COMP%] { background:#edf8f1 }.plan-row[_ngcontent-%COMP%] { display:grid; grid-template-columns:repeat(3,1fr); gap:1rem; margin-bottom:1.5rem }.plan-row[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] { background:#fff; border-top:4px solid var(--%NS%color-green); padding:1.4rem; border-radius:6px }.plan-row[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]:nth-child(2) { border-color:var(--%NS%color-purple) }.plan-row[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]:nth-child(3) { border-color:#d39a17 }.plan-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .plan-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { display:block }.plan-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-weight:850 }.plan-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { margin:.3rem 0; font-size:2rem }.plan-row[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { font-size:.8rem; color:var(--%NS%color-muted) }.plan-row[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin:0; color:var(--%NS%color-muted); font-size:.85rem }\n.home-final[_ngcontent-%COMP%] { margin-block:5rem; padding:4rem; text-align:center; background:#241046; color:#fff; border-radius:8px }.home-final[_ngcontent-%COMP%]   .eyebrow[_ngcontent-%COMP%] { color:#8ce3b2 }.home-final[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { max-width:700px; margin-inline:auto; color:#e2dcee }.home-final[_ngcontent-%COMP%]   .button-row[_ngcontent-%COMP%] { justify-content:center }\n@media(max-width:1080px){.home-hero[_ngcontent-%COMP%]{grid-template-columns:1fr;padding-top:3rem}.hero-copy[_ngcontent-%COMP%]{max-width:800px}.hero-visual[_ngcontent-%COMP%]{width:94%;margin-left:auto}.outcome-grid[_ngcontent-%COMP%]{grid-template-columns:1fr 1fr}.story-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.story[_ngcontent-%COMP%]{display:grid;grid-template-columns:180px 1fr;gap:.3rem 1.5rem}.story-result[_ngcontent-%COMP%], .story-person[_ngcontent-%COMP%]{grid-column:1}.story[_ngcontent-%COMP%]   blockquote[_ngcontent-%COMP%]{grid-column:2;grid-row:1/3}}\n@media(max-width:900px){.fragmentation-layout[_ngcontent-%COMP%]{grid-template-columns:1fr;gap:1.75rem}.fragmentation-visual[_ngcontent-%COMP%]{max-width:500px}}\n@media(max-width:760px){.home-hero[_ngcontent-%COMP%]{gap:2rem;min-height:0;padding-bottom:2.5rem}.hero-copy[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{font-size:clamp(2.55rem,12vw,4rem)}.hero-lede[_ngcontent-%COMP%]{font-size:1.05rem}.hero-actions[_ngcontent-%COMP%]   .button[_ngcontent-%COMP%]{flex:1 1 100%}.trust-list[_ngcontent-%COMP%]{display:grid}.hero-visual[_ngcontent-%COMP%]{min-height:430px;width:100%}.hero-photo[_ngcontent-%COMP%]{height:390px}.campaign-demo[_ngcontent-%COMP%]{left:1rem;bottom:0;width:calc(100% - 5rem)}.qr-demo[_ngcontent-%COMP%]{right:0;bottom:1rem;width:96px}.qr-demo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{height:76px}.impact-note[_ngcontent-%COMP%]{top:1rem;font-size:.9rem}.steps-list[_ngcontent-%COMP%]{grid-template-columns:1fr}.steps-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:not(:last-child)::after{height:1.5rem;width:0;left:1.2rem;top:calc(100% + .25rem);border-top:0;border-left:2px dashed #c6aa7a}.outcome-grid[_ngcontent-%COMP%], .connected-section[_ngcontent-%COMP%], .connection-map[_ngcontent-%COMP%], .plan-row[_ngcontent-%COMP%]{grid-template-columns:1fr}.fragmentation-visual[_ngcontent-%COMP%]{max-width:440px}.story[_ngcontent-%COMP%]{display:block}.home-final[_ngcontent-%COMP%]{margin:2rem 1rem;padding:2.5rem 1.2rem}.home-final[_ngcontent-%COMP%]   .button[_ngcontent-%COMP%]{width:100%}.steps-section[_ngcontent-%COMP%], .proof-section[_ngcontent-%COMP%], .capabilities-section[_ngcontent-%COMP%], .pricing-home[_ngcontent-%COMP%], .connected-section[_ngcontent-%COMP%], .fragmentation-section[_ngcontent-%COMP%]{padding-block:3.5rem}}\n@media(max-width:390px){.hero-copy[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{font-size:2.35rem}.campaign-demo[_ngcontent-%COMP%]{left:.5rem;width:calc(100% - 2.7rem);padding:.75rem}.qr-demo[_ngcontent-%COMP%]{width:76px}.qr-demo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{height:60px}.demo-photo[_ngcontent-%COMP%], .impact-note[_ngcontent-%COMP%]{display:none}.home-hero[_ngcontent-%COMP%]{padding-inline:1rem}.steps-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{grid-template-columns:auto 1fr}.steps-list[_ngcontent-%COMP%] > li[_ngcontent-%COMP%] > i[_ngcontent-%COMP%]{display:none}}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(HomePage, [{
        type: Component,
        args: [{ selector: 'app-home-page', imports: [RouterLink, ButtonModule], template: "<section class=\"home-hero\" aria-labelledby=\"home-title\">\n  <div class=\"hero-copy\">\n    <p class=\"eyebrow\">People. Purpose. Progress.</p>\n    <h1 id=\"home-title\">Launch your next fundraiser in <span>minutes\u2014not weeks.</span></h1>\n    <p class=\"hero-lede\">\n      Tell us what you want to accomplish. GiveAnywhere helps you create the campaign, donation\n      page, QR code, and supporter outreach\u2014all in one guided experience.\n    </p>\n    <div class=\"button-row hero-actions\">\n      <a routerLink=\"/register\" [queryParams]=\"query.queryParams()\" class=\"button button-green\"\n        >Start Fundraising Free <i class=\"bi bi-arrow-right\" aria-hidden=\"true\"></i\n      ></a>\n      <a\n        routerLink=\"/nonprofit-spotlight\"\n        [queryParams]=\"query.queryParams()\"\n        class=\"button secondary\"\n        >See a Real Example</a\n      >\n    </div>\n    <ul class=\"trust-list\" aria-label=\"Reasons to start\">\n      <li><i class=\"bi bi-check-circle-fill\" aria-hidden=\"true\"></i> Free forever</li>\n      <li><i class=\"bi bi-credit-card\" aria-hidden=\"true\"></i> No credit card required</li>\n      <li><i class=\"bi bi-headset\" aria-hidden=\"true\"></i> Real phone and email support</li>\n    </ul>\n  </div>\n\n  <section\n    class=\"benefit-carousel\"\n    aria-label=\"Explore GiveAnywhere benefits\"\n    aria-roledescription=\"carousel\"\n  >\n    <div class=\"benefit-slides\" aria-live=\"polite\">\n      <article\n        class=\"benefit-slide speed-slide\"\n        [hidden]=\"selectedBenefit !== 0\"\n        aria-label=\"1 of 3: Launch faster\"\n      >\n        <img\n          class=\"benefit-photo\"\n          src=\"/assets/about-mission-team.png\"\n          alt=\"A nonprofit team planning its next fundraiser together\"\n        />\n        <div class=\"benefit-caption\">\n          <span class=\"benefit-label\">LESS SETUP. MORE MOMENTUM.</span>\n          <h2>Turn your idea into<br />a fundraiser.</h2>\n          <p>Campaign, giving page, QR code, and outreach\u2014ready for your review.</p>\n        </div>\n        <div class=\"benefit-stamp\">\n          <i class=\"bi bi-check-circle\" aria-hidden=\"true\"></i> You approve. You launch.\n        </div>\n      </article>\n      <article\n        class=\"benefit-slide cost-slide\"\n        [hidden]=\"selectedBenefit !== 1\"\n        aria-label=\"2 of 3: Start free\"\n      >\n        <span class=\"benefit-label\">START WITH YOUR MISSION</span>\n        <h2>Big purpose.<br />A free place to start.</h2>\n        <div class=\"free-plan\">\n          <div>\n            <span>Start plan</span><strong>$0<small>/ month</small></strong>\n            <p>No monthly subscription fee.</p>\n          </div>\n          <span class=\"free-plan-icon\" aria-hidden=\"true\"><i class=\"bi bi-heart\"></i></span>\n        </div>\n        <ul>\n          <li>500 contacts</li>\n          <li>500 emails per month</li>\n          <li>Core donation and peer-to-peer fundraising</li>\n        </ul>\n        <p class=\"benefit-footnote\">Platform and payment processing fees apply.</p>\n      </article>\n      <article\n        class=\"benefit-slide tools-slide\"\n        [hidden]=\"selectedBenefit !== 2\"\n        aria-label=\"3 of 3: Connect your tools\"\n      >\n        <span class=\"benefit-label\">ONE CONNECTED PLATFORM</span>\n        <h2>Less switching.<br />More working together.</h2>\n        <div class=\"tool-map\">\n          <div><i class=\"bi bi-heart\" aria-hidden=\"true\"></i>Fundraising</div>\n          <div><i class=\"bi bi-send\" aria-hidden=\"true\"></i>Outreach</div>\n          <div class=\"tool-center\">GiveAnywhere</div>\n          <div><i class=\"bi bi-people\" aria-hidden=\"true\"></i>Supporters</div>\n          <div><i class=\"bi bi-bar-chart\" aria-hidden=\"true\"></i>Reporting</div>\n        </div>\n        <p>Keep your campaigns, supporter relationships, and results connected.</p>\n      </article>\n    </div>\n    <div class=\"benefit-controls\">\n      <button\n        ejs-button\n        type=\"button\"\n        (click)=\"selectBenefit(selectedBenefit - 1)\"\n        aria-label=\"Previous benefit\"\n      >\n        \u2190\n      </button>\n      <div class=\"benefit-choices\" role=\"group\" aria-label=\"Choose a benefit\">\n        <button\n          ejs-button\n          type=\"button\"\n          (click)=\"selectBenefit(0)\"\n          [attr.aria-pressed]=\"selectedBenefit === 0\"\n        >\n          Launch faster</button\n        ><button\n          ejs-button\n          type=\"button\"\n          (click)=\"selectBenefit(1)\"\n          [attr.aria-pressed]=\"selectedBenefit === 1\"\n        >\n          Start free</button\n        ><button\n          ejs-button\n          type=\"button\"\n          (click)=\"selectBenefit(2)\"\n          [attr.aria-pressed]=\"selectedBenefit === 2\"\n        >\n          Connect tools\n        </button>\n      </div>\n      <button\n        ejs-button\n        type=\"button\"\n        (click)=\"selectBenefit(selectedBenefit + 1)\"\n        aria-label=\"Next benefit\"\n      >\n        \u2192\n      </button>\n    </div>\n  </section>\n</section>\n\n<section class=\"steps-section\" aria-labelledby=\"steps-title\">\n  <div class=\"section-intro compact-intro\">\n    <p class=\"eyebrow\">From idea to impact</p>\n    <h2 id=\"steps-title\">From your next idea to your next fundraiser.</h2>\n  </div>\n  <ol class=\"steps-list\">\n    @for (step of steps; track step.title; let index = $index) {\n      <li>\n        <span class=\"step-number\">{{ index + 1 }}</span\n        ><i [class]=\"step.icon\" aria-hidden=\"true\"></i>\n        <div>\n          <h3>{{ step.title }}</h3>\n          <p>{{ step.text }}</p>\n        </div>\n      </li>\n    }\n  </ol>\n  <p class=\"approval-note\">\n    <i class=\"bi bi-shield-check\" aria-hidden=\"true\"></i> You stay in control. Nothing is published\n    or sent until you approve it.\n  </p>\n</section>\n\n<section class=\"proof-section\" aria-labelledby=\"proof-title\">\n  <div class=\"section-intro\">\n    <p class=\"eyebrow\">Real nonprofit stories</p>\n    <h2 id=\"proof-title\">Built around the work nonprofits actually do.</h2>\n    <p>\n      From QR giving to team fundraising and donor tracking, these organizations use GiveAnywhere in\n      practical ways.\n    </p>\n  </div>\n  <div class=\"story-grid\">\n    @for (item of testimonials; track item.name) {\n      <article class=\"story\">\n        <div class=\"story-result\">\n          <strong>{{ item.highlight }}</strong\n          ><span>{{ item.detail }}</span>\n        </div>\n        <blockquote>\u201C{{ item.quote }}\u201D</blockquote>\n        <div class=\"story-person\">\n          <img [src]=\"item.image\" [alt]=\"item.name\" width=\"64\" height=\"64\" loading=\"lazy\" />\n          <p>\n            <strong>{{ item.name }}</strong\n            ><span>{{ item.role }}</span>\n          </p>\n        </div>\n      </article>\n    }\n  </div>\n</section>\n\n<section class=\"capabilities-section\" aria-labelledby=\"capabilities-title\">\n  <div class=\"section-intro compact-intro\">\n    <p class=\"eyebrow\">More than fundraising</p>\n    <h2 id=\"capabilities-title\">Everything you need to make a bigger impact.</h2>\n  </div>\n  <div class=\"outcome-grid\">\n    @for (group of outcomeGroups; track group.title) {\n      <a\n        [routerLink]=\"group.path\"\n        [fragment]=\"group.fragment\"\n        [queryParams]=\"query.queryParams()\"\n        [class]=\"'outcome ' + group.tone\"\n        ><i [class]=\"group.icon\" aria-hidden=\"true\"></i>\n        <h3>{{ group.title }}</h3>\n        <p>{{ group.text }}</p>\n        <span>Explore <i class=\"bi bi-arrow-right\" aria-hidden=\"true\"></i></span\n      ></a>\n    }\n  </div>\n</section>\n\n<section class=\"fragmentation-section\" aria-labelledby=\"fragmentation-title\">\n  <div class=\"fragmentation-layout\">\n    <div class=\"fragmentation-copy\">\n      <p class=\"eyebrow\">Less complexity. More impact.</p>\n      <h2 id=\"fragmentation-title\">Fundraising should not require five separate tools.</h2>\n      <p>\n        Many nonprofits use one system for donations, another for events, another for outreach, and\n        spreadsheets to connect everything. That creates duplicate work, disconnected supporter\n        information, and unnecessary cost.\n      </p>\n      <p class=\"fragmentation-answer\">\n        <strong\n          >GiveAnywhere brings fundraising, outreach, supporter relationships, payments, and\n          reporting together in one platform.</strong\n        >\n      </p>\n    </div>\n    <figure class=\"fragmentation-visual\">\n      <img\n        src=\"/assets/fundraising-frankenstein-ecosystem-v2.png\"\n        width=\"1536\"\n        height=\"1024\"\n        loading=\"lazy\"\n        alt=\"Disconnected fundraising, event, outreach, payment, donor, and reporting tools creating a tangled workflow\"\n      />\n    </figure>\n  </div>\n</section>\n\n<section class=\"connected-section\" aria-labelledby=\"connected-title\">\n  <div>\n    <p class=\"eyebrow\">One connected platform</p>\n    <h2 id=\"connected-title\">Everything your fundraiser needs, working together.</h2>\n    <p>\n      Create campaigns, manage donors, host events, send outreach, accept payments, and understand\n      your results without jumping between separate tools.\n    </p>\n    <a routerLink=\"/solutions\" [queryParams]=\"query.queryParams()\" class=\"inline-link\"\n      >Explore the platform <i class=\"bi bi-arrow-right\" aria-hidden=\"true\"></i\n    ></a>\n  </div>\n  <div class=\"connection-map\" aria-label=\"Connected platform capabilities\">\n    @for (item of connectedGroups; track item.label) {\n      <span><i [class]=\"item.icon\" aria-hidden=\"true\"></i>{{ item.label }}</span>\n    }\n  </div>\n</section>\n\n<section class=\"fundraising-maturity\" aria-labelledby=\"maturity-title\">\n  <div class=\"section-heading\">\n    <p class=\"eyebrow\">Built for every stage</p>\n    <h2 id=\"maturity-title\">Support for where your fundraising is today.</h2>\n    <p>\n      Your organization\u2019s size does not define your fundraising needs. Start with the support your\n      program needs, and add more as it develops.\n    </p>\n  </div>\n  <div class=\"maturity-grid\">\n    <article>\n      <h3>Getting started</h3>\n      <p>\n        Turn a fundraising idea into a clear plan, giving page, and supporter outreach\u2014even if your\n        organization is established and your fundraising program is new.\n      </p>\n      <button ejs-button type=\"button\" class=\"maturity-benefit-toggle\"\n          [attr.aria-expanded]=\"expandedStages['getting-started']\" aria-controls=\"getting-started-benefits\"\n          (click)=\"expandedStages['getting-started'] = !expandedStages['getting-started']\">\n          Build your fundraising foundation {{ expandedStages['getting-started'] ? '\u2212' : '+' }}\n        </button>\n        <div class=\"maturity-benefits\" id=\"getting-started-benefits\" [hidden]=\"!expandedStages['getting-started']\">\n          <h4>Everything you need to take the first step.</h4>\n          <p>Focus on your cause. We\u2019ll help you get your first fundraiser up and running\u2014with the tools, guidance, and support to start confidently.</p>\n          <ul>\n            <li>No IT team or website build required</li>\n            <li>Start free, with no monthly subscription</li>\n            <li>Share your fundraiser with a link or QR code</li>\n            <li>Real people ready to help you get started</li>\n            <li>Start building supporter relationships without juggling spreadsheets.</li>\n          </ul>\n        </div>\n    </article>\n    <article>\n      <h3>Growing fundraising</h3>\n      <p>\n        Build repeatable campaigns, organize supporter relationships, and coordinate outreach so you\n        can build on what works.\n      </p>\n      <button ejs-button type=\"button\" class=\"maturity-benefit-toggle\"\n          [attr.aria-expanded]=\"expandedStages['growing-fundraising']\" aria-controls=\"growing-fundraising-benefits\"\n          (click)=\"expandedStages['growing-fundraising'] = !expandedStages['growing-fundraising']\">\n          Strengthen supporter engagement {{ expandedStages['growing-fundraising'] ? '\u2212' : '+' }}\n        </button>\n        <div class=\"maturity-benefits\" id=\"growing-fundraising-benefits\" [hidden]=\"!expandedStages['growing-fundraising']\">\n          <h4>Go beyond collecting donations. Build lasting support.</h4>\n          <p>Your donation form collects a gift. GiveAnywhere helps you build the relationship around it\u2014with connected outreach, recurring giving, and more ways to get involved.</p>\n          <ul>\n            <li>Turn one-time gifts into recurring support</li>\n            <li>Keep donor history and follow-up connected</li>\n            <li>Reach supporters with timely email and text outreach</li>\n            <li>Add events and peer-to-peer fundraising</li>\n            <li>Understand what brings donors back</li>\n          </ul>\n        </div>\n    </article>\n    <article>\n      <h3>Scaling operations</h3>\n      <p>\n        Connect fundraising activities, payments, and reporting as your program becomes more\n        complex. Spend less time reconciling separate tools.\n      </p>\n      <button ejs-button type=\"button\" class=\"maturity-benefit-toggle\"\n          [attr.aria-expanded]=\"expandedStages['scaling-operations']\" aria-controls=\"scaling-operations-benefits\"\n          (click)=\"expandedStages['scaling-operations'] = !expandedStages['scaling-operations']\">\n          Connect your fundraising operations {{ expandedStages['scaling-operations'] ? '\u2212' : '+' }}\n        </button>\n        <div class=\"maturity-benefits\" id=\"scaling-operations-benefits\" [hidden]=\"!expandedStages['scaling-operations']\">\n          <h4>Less complexity. Lower overhead. More for your mission.</h4>\n          <p>As fundraising grows, your workload and costs don\u2019t have to grow at the same pace. Bring more of your work together so fewer resources go toward administration and more go toward your mission.</p>\n          <ul>\n            <li>Bring fundraising, outreach, and reporting together</li>\n            <li>Reduce the need for separate tools and subscriptions</li>\n            <li>Spend less time moving data and reconciling records</li>\n            <li>Automate routine work</li>\n            <li>Free more staff time and budget for impact</li>\n          </ul>\n        </div>\n    </article>\n  </div>\n</section>\n\n<section class=\"pricing-home\" aria-labelledby=\"pricing-title\">\n  <div class=\"section-intro\">\n    <p class=\"eyebrow\">Simple, transparent plans</p>\n    <h2 id=\"pricing-title\">Start free. Add more as your fundraising grows.</h2>\n    <p>\n      Every plan includes the essentials to accept donations and manage a fundraiser. Upgrade when\n      you need more contacts, outreach, automation, or advanced reporting.\n    </p>\n  </div>\n  <div class=\"plan-row\">\n    @for (plan of plans; track plan.name) {\n      <article>\n        <span>{{ plan.name }}</span\n        ><strong>${{ plan.price }}<small>/month</small></strong>\n        <p>{{ plan.note }}</p>\n      </article>\n    }\n  </div>\n  <a routerLink=\"/pricing\" [queryParams]=\"query.queryParams()\" class=\"inline-link\"\n    >See complete pricing <i class=\"bi bi-arrow-right\" aria-hidden=\"true\"></i\n  ></a>\n</section>\n\n<section class=\"home-final\" aria-labelledby=\"final-title\">\n  <p class=\"eyebrow\">Ready when you are</p>\n  <h2 id=\"final-title\">Bring your next fundraiser to life.</h2>\n  <p>\n    Tell us what you want to accomplish, and GiveAnywhere will help you turn the idea into a\n    practical fundraising experience your team can review and launch.\n  </p>\n  <div class=\"button-row\">\n    <a routerLink=\"/register\" [queryParams]=\"query.queryParams()\" class=\"button button-green\"\n      >Start Fundraising Free</a\n    ><a routerLink=\"/contact\" [queryParams]=\"query.queryParams()\" class=\"button secondary\"\n      >Request a Demo</a\n    >\n  </div>\n</section>\n", styles: [":host { display:block; background:#fffdf8; color:var(--color-ink) }\n.home-hero { min-height:670px; display:grid; grid-template-columns:minmax(0,.92fr) minmax(520px,1.08fr); align-items:center; gap:3rem; max-width:1440px; margin:auto; padding:4.5rem var(--page-gutter) 3.5rem; overflow:hidden }\n.hero-copy { min-width:0; position:relative; z-index:2 }\n.hero-copy h1 { max-width:670px; margin-bottom:1.4rem; font-size:clamp(3rem,5.2vw,5.25rem) }\n.hero-copy h1 span { color:var(--color-purple) }\n.hero-lede { max-width:650px; color:#34435b; font-size:1.2rem; line-height:1.55 }\n.button-green { background:var(--color-green); border-color:var(--color-green) }\n.button-green:hover { background:#07834d; box-shadow:0 12px 28px rgb(0 133 74 / 22%) }\n.hero-actions .button { min-height:54px; padding-inline:1.4rem }\n.trust-list { display:flex; flex-wrap:wrap; gap:1rem 1.5rem; list-style:none; margin:1.6rem 0 0; padding:0; color:#445168; font-size:.9rem }\n.trust-list li { display:flex; align-items:center; gap:.45rem }.trust-list i { color:var(--color-green); font-size:1.05rem }\n.hero-visual { min-height:540px; position:relative }.hero-photo { width:100%; height:540px; object-fit:cover; object-position:52% center; border-radius:8px }\n.campaign-demo { position:absolute; left:-4%; bottom:1.5rem; width:min(430px,72%); background:#fff; border:1px solid #e4e7de; border-radius:8px; box-shadow:0 24px 60px rgb(7 20 47 / 20%); padding:1rem }\n.demo-label { position:absolute; top:-1.6rem; left:0; color:#fff; background:#0b6b45; padding:.3rem .65rem; font-size:.72rem; font-weight:800; text-transform:uppercase }\n.demo-header,.demo-content,.demo-stats { display:flex; align-items:center; justify-content:space-between; gap:.8rem }.demo-header { border-bottom:1px solid #e8ebe5; padding-bottom:.55rem }.demo-header img { width:112px; height:auto }.demo-header span { background:#e8f7ef; color:#087947; padding:.3rem .55rem; border-radius:4px; font-size:.75rem; font-weight:800 }\n.demo-content { align-items:flex-start; margin:.85rem 0 }.demo-photo { flex:0 0 82px; height:72px; display:grid; place-items:center; background:#eaf8ef; color:var(--color-green); font-size:2rem; border-radius:6px }.demo-content h2 { font-size:1.05rem; margin:0 0 .25rem }.demo-content p,.demo-stats { font-size:.72rem; color:var(--color-muted); margin:0 }\n.demo-progress { height:9px; border-radius:9px; background:#e7e9e6; overflow:hidden }.demo-progress span { display:block; width:62%; height:100%; background:var(--color-green) }.demo-stats { margin-top:.4rem }.demo-stats strong { color:#0b6b45 }.demo-donate { margin-top:.8rem; padding:.55rem; border-radius:5px; background:var(--color-purple); color:#fff; text-align:center; font-weight:800 }\n.qr-demo { position:absolute; right:-1.5rem; bottom:2.2rem; width:142px; background:#fff; border:5px solid #f4f0fa; border-radius:8px; box-shadow:0 18px 38px rgb(7 20 47 / 18%); overflow:hidden; text-align:center }.qr-demo img { width:100%; height:112px; object-fit:cover; object-position:20% center }.qr-demo strong { display:block; padding:.4rem; font-size:.75rem; color:var(--color-purple) }\n.impact-note { position:absolute; right:3%; top:2rem; z-index:1; color:#fff; background:#0c8750; padding:.7rem 1rem; transform:rotate(-4deg); font-weight:800; font-size:1.1rem; line-height:1.15 }\n.steps-section,.proof-section,.capabilities-section,.pricing-home,.home-final,.connected-section { padding:5rem var(--page-gutter) }.steps-section { background:#f7f1e5 }\n.section-intro,.steps-section>*,.capabilities-section>*,.pricing-home>*,.proof-section>*,.connected-section,.home-final { max-width:var(--container-wide); margin-inline:auto }.section-intro { margin-bottom:2rem }.section-intro>p:last-child { color:var(--color-muted); max-width:720px }.compact-intro h2 { max-width:620px }\n.steps-list { list-style:none; padding:0; display:grid; grid-template-columns:repeat(3,1fr); gap:2rem }.steps-list li { position:relative; display:grid; grid-template-columns:auto auto 1fr; align-items:start; gap:1rem }.steps-list li:not(:last-child)::after { content:''; position:absolute; top:1.5rem; left:calc(100% - 1rem); width:2rem; border-top:2px dashed #c6aa7a }\n.step-number { display:grid; place-items:center; width:40px; height:40px; border-radius:50%; background:#d8f6e5; color:#087947; font-weight:900 }.steps-list li:nth-child(2) .step-number { background:#eadffc; color:var(--color-purple) }.steps-list li:nth-child(3) .step-number { background:#ffe9a8; color:#8b6200 }.steps-list>li>i { font-size:2.2rem; color:var(--color-purple) }.steps-list h3 { font-size:1.15rem; margin-bottom:.4rem }.steps-list p { color:var(--color-muted); margin:0; font-size:.94rem }.approval-note { display:flex; align-items:center; justify-content:center; gap:.6rem; margin-top:2rem; color:#174c38; font-weight:750 }\n.proof-section { background:#fff }.story-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:1.2rem }.story { background:#f8faf6; border-left:4px solid var(--color-green); border-radius:6px; padding:1.5rem }.story-result { display:flex; align-items:baseline; gap:.6rem; color:#087947 }.story-result strong { font-size:1.6rem }.story-result span { font-size:.82rem; font-weight:750 }.story blockquote { margin:1rem 0 1.2rem; color:#263650; line-height:1.55 }.story-person { display:flex; align-items:center; gap:.75rem }.story-person img { width:52px; height:52px; object-fit:cover; border-radius:50% }.story-person p { margin:0; display:grid }.story-person span { color:var(--color-muted); font-size:.78rem }\n.capabilities-section { background:#f9f5ff }.outcome-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:1rem }.outcome { min-height:270px; color:var(--color-ink); padding:1.5rem; border-radius:7px; text-decoration:none; transition:transform 160ms ease,box-shadow 160ms ease }.outcome:hover { transform:translateY(-3px); box-shadow:var(--shadow-soft) }.outcome>i { display:grid; place-items:center; width:48px; height:48px; border-radius:50%; font-size:1.4rem; background:#fff }.outcome h3 { margin:1.1rem 0 .5rem }.outcome p { color:#435069; font-size:.9rem }.outcome>span { display:flex; gap:.4rem; align-items:center; font-weight:800 }.outcome.green { background:#eaf8ef }.outcome.green>i { color:#087947 }.outcome.purple { background:#eee5fb }.outcome.purple>i { color:var(--color-purple) }.outcome.gold { background:#fff3d4 }.outcome.gold>i { color:#9a6700 }.outcome.pink { background:#f9e8f5 }.outcome.pink>i { color:#b62d8d }\n.fragmentation-section { padding:4.25rem var(--page-gutter); background:#f7f1e5; border-block:1px solid #eadfc9; overflow:hidden }.fragmentation-layout { max-width:var(--container-wide); margin-inline:auto; display:grid; grid-template-columns:minmax(0,1.08fr) minmax(360px,.92fr); gap:clamp(2.5rem,5vw,5rem); align-items:center }.fragmentation-copy h2 { max-width:720px }.fragmentation-copy p:not(.eyebrow) { max-width:730px; color:#435069; font-size:1.05rem }.fragmentation-answer { margin-top:1.5rem; color:#0b6040!important }.fragmentation-visual { width:100%; max-width:510px; aspect-ratio:1.85; margin:0 auto; overflow:hidden }.fragmentation-visual img { display:block; width:100%; height:auto; mix-blend-mode:multiply }\n.connected-section { display:grid; grid-template-columns:1fr 1fr; gap:4rem; align-items:center; background:#fffdf8 }.connected-section>div:first-child p:not(.eyebrow) { color:var(--color-muted); max-width:620px }.connection-map { display:grid; grid-template-columns:1fr 1fr; gap:1rem }.connection-map span { display:flex; align-items:center; gap:.8rem; min-height:86px; background:#fff; border:1px solid #e8e0d4; border-radius:7px; padding:1rem; font-weight:800 }.connection-map i { color:var(--color-green); font-size:1.4rem }\n.pricing-home { background:#edf8f1 }.plan-row { display:grid; grid-template-columns:repeat(3,1fr); gap:1rem; margin-bottom:1.5rem }.plan-row article { background:#fff; border-top:4px solid var(--color-green); padding:1.4rem; border-radius:6px }.plan-row article:nth-child(2) { border-color:var(--color-purple) }.plan-row article:nth-child(3) { border-color:#d39a17 }.plan-row span,.plan-row strong { display:block }.plan-row span { font-weight:850 }.plan-row strong { margin:.3rem 0; font-size:2rem }.plan-row small { font-size:.8rem; color:var(--color-muted) }.plan-row p { margin:0; color:var(--color-muted); font-size:.85rem }\n.home-final { margin-block:5rem; padding:4rem; text-align:center; background:#241046; color:#fff; border-radius:8px }.home-final .eyebrow { color:#8ce3b2 }.home-final p { max-width:700px; margin-inline:auto; color:#e2dcee }.home-final .button-row { justify-content:center }\n@media(max-width:1080px){.home-hero{grid-template-columns:1fr;padding-top:3rem}.hero-copy{max-width:800px}.hero-visual{width:94%;margin-left:auto}.outcome-grid{grid-template-columns:1fr 1fr}.story-grid{grid-template-columns:1fr}.story{display:grid;grid-template-columns:180px 1fr;gap:.3rem 1.5rem}.story-result,.story-person{grid-column:1}.story blockquote{grid-column:2;grid-row:1/3}}\n@media(max-width:900px){.fragmentation-layout{grid-template-columns:1fr;gap:1.75rem}.fragmentation-visual{max-width:500px}}\n@media(max-width:760px){.home-hero{gap:2rem;min-height:0;padding-bottom:2.5rem}.hero-copy h1{font-size:clamp(2.55rem,12vw,4rem)}.hero-lede{font-size:1.05rem}.hero-actions .button{flex:1 1 100%}.trust-list{display:grid}.hero-visual{min-height:430px;width:100%}.hero-photo{height:390px}.campaign-demo{left:1rem;bottom:0;width:calc(100% - 5rem)}.qr-demo{right:0;bottom:1rem;width:96px}.qr-demo img{height:76px}.impact-note{top:1rem;font-size:.9rem}.steps-list{grid-template-columns:1fr}.steps-list li:not(:last-child)::after{height:1.5rem;width:0;left:1.2rem;top:calc(100% + .25rem);border-top:0;border-left:2px dashed #c6aa7a}.outcome-grid,.connected-section,.connection-map,.plan-row{grid-template-columns:1fr}.fragmentation-visual{max-width:440px}.story{display:block}.home-final{margin:2rem 1rem;padding:2.5rem 1.2rem}.home-final .button{width:100%}.steps-section,.proof-section,.capabilities-section,.pricing-home,.connected-section,.fragmentation-section{padding-block:3.5rem}}\n@media(max-width:390px){.hero-copy h1{font-size:2.35rem}.campaign-demo{left:.5rem;width:calc(100% - 2.7rem);padding:.75rem}.qr-demo{width:76px}.qr-demo img{height:60px}.demo-photo,.impact-note{display:none}.home-hero{padding-inline:1rem}.steps-list li{grid-template-columns:auto 1fr}.steps-list>li>i{display:none}}\n"] }]
    }], () => [{ type: i1.QueryParamPreservationService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(HomePage, { className: "HomePage", filePath: "src/app/features/home/home.page.ts", lineNumber: 14 }); })();
