import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AccordionModule } from '@syncfusion/ej2-angular-navigations';
import { pricingFaqGroups } from './pricing-faqs';
import { addOns, pricingComparison, pricingPlans } from '../../data/pricing.model';
import * as i0 from "@angular/core";
import * as i1 from "../../core/query-params/query-param-preservation.service";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-navigations";
const _forTrack0 = ($index, $item) => $item.name;
const _forTrack1 = ($index, $item) => $item.label;
const _forTrack2 = ($index, $item) => $item.title;
const _forTrack3 = ($index, $item) => $item.question;
function PricingPage_For_19_For_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const highlight_r1 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(highlight_r1);
} }
function PricingPage_For_19_For_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div")(1, "dt");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "dd");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const feature_r2 = ctx.$implicit;
    const plan_r3 = i0.ɵɵnextContext().$implicit;
    const ctx_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(feature_r2.label);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r3.featureForPlan(feature_r2, plan_r3.name));
} }
function PricingPage_For_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 32)(1, "span", 33);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "h2");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p", 34);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p", 35)(8, "strong");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "span");
    i0.ɵɵtext(11, "/ month");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "p", 36);
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "a", 37);
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "h3");
    i0.ɵɵtext(17, "Plan highlights");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "ul", 38);
    i0.ɵɵrepeaterCreate(19, PricingPage_For_19_For_20_Template, 2, 1, "li", null, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementStart(21, "li");
    i0.ɵɵtext(22);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(23, "details", 39)(24, "summary");
    i0.ɵɵtext(25);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "dl");
    i0.ɵɵrepeaterCreate(27, PricingPage_For_19_For_28_Template, 5, 2, "div", null, _forTrack1);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const plan_r3 = ctx.$implicit;
    const ctx_r3 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("featured", plan_r3.name === "Grow");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(plan_r3.badge);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(plan_r3.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r3.planSummaries[plan_r3.name]);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("$", ctx_r3.billingCycle === "annually" ? plan_r3.annualMonthlyPrice ?? plan_r3.monthlyPrice : plan_r3.monthlyPrice);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", plan_r3.name === "Start" ? "Free forever \u00B7 No subscription fee" : ctx_r3.billingCycle === "annually" ? plan_r3.annualBilling : "Billed monthly", " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("queryParams", ctx_r3.planSignupParams(plan_r3.name));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(plan_r3.name === "Start" ? "Start Free" : "Choose " + plan_r3.name);
    i0.ɵɵadvance(4);
    i0.ɵɵrepeater(plan_r3.highlights);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r3.planSupport[plan_r3.name]);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("See all ", plan_r3.name, " features");
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r3.comparison);
} }
function PricingPage_For_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 16);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const plan_r5 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(plan_r5.name);
} }
function PricingPage_For_40_For_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const plan_r6 = ctx.$implicit;
    const feature_r7 = i0.ɵɵnextContext().$implicit;
    const ctx_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r3.featureForPlan(feature_r7, plan_r6.name));
} }
function PricingPage_For_40_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "th", 40);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(3, PricingPage_For_40_For_4_Template, 2, 1, "td", null, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const feature_r7 = ctx.$implicit;
    const ctx_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(feature_r7.label);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r3.plans);
} }
function PricingPage_For_58_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article")(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "p");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "small", 41);
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const addOn_r8 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(addOn_r8.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(addOn_r8.price);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Start: ", addOn_r8.start);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Grow: ", addOn_r8.grow);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Impact: ", addOn_r8.impact);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(addOn_r8.note);
} }
function PricingPage_For_100_For_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "e-accordionitem", 43);
} if (rf & 2) {
    const item_r9 = ctx.$implicit;
    const ɵ$index_249_r10 = ctx.$index;
    const ɵ$index_239_r11 = i0.ɵɵnextContext().$index;
    i0.ɵɵproperty("header", item_r9.question)("content", item_r9.answer)("expanded", ɵ$index_239_r11 === 0 && ɵ$index_249_r10 === 0);
} }
function PricingPage_For_100_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 31)(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ejs-accordion", 42)(4, "e-accordionitems");
    i0.ɵɵrepeaterCreate(5, PricingPage_For_100_For_6_Template, 1, 3, "e-accordionitem", 43, _forTrack3);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const group_r12 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(group_r12.title);
    i0.ɵɵadvance(3);
    i0.ɵɵrepeater(group_r12.questions);
} }
export class PricingPage {
    query;
    addOns = addOns;
    comparison = pricingComparison;
    plans = pricingPlans;
    planSummaries = {
        Start: 'Bring your next fundraising idea to life.',
        Grow: 'Build lasting connections and keep your momentum going.',
        Impact: 'Bring your fundraising, people, and insights together.',
    };
    planSupport = {
        Start: '24×7 standard support',
        Grow: '24×7 priority support',
        Impact: 'Dedicated success manager',
    };
    faqGroups = pricingFaqGroups;
    billingCycle = 'annually';
    comparisonVisible = false;
    selectBillingCycle(cycle) {
        this.billingCycle = cycle;
    }
    featureForPlan(feature, plan) {
        return feature[plan === 'Start' ? 'start' : plan === 'Grow' ? 'grow' : 'impact'];
    }
    planSignupParams(planName) {
        return this.query.merge({
            accountType: 'organization',
            subscription: planName.toLowerCase(),
            billing_frequency: this.billingCycle,
            billingCycle: this.billingCycle,
            plan: planName,
            plandetails: btoa(`${this.billingCycle === 'monthly' ? 'Monthly' : 'Annually'}-${planName}`),
        });
    }
    constructor(query) {
        this.query = query;
    }
    static ɵfac = function PricingPage_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || PricingPage)(i0.ɵɵdirectiveInject(i1.QueryParamPreservationService)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: PricingPage, selectors: [["app-pricing-page"]], decls: 101, vars: 7, consts: [[1, "pricing-page", "pricing-approved"], ["aria-labelledby", "pricing-title", 1, "pricing-introduction"], [1, "pricing-kicker"], ["id", "pricing-title"], [1, "pricing-description"], ["role", "group", "aria-label", "Billing frequency", 1, "pricing-billing"], ["ejs-button", "", "type", "button", 3, "click"], ["aria-label", "Pricing plans", 1, "pricing-plan-cards"], [1, "pricing-plan-card", 3, "featured"], [1, "pricing-compare-link"], ["ejs-button", "", "type", "button", "aria-controls", "plan-comparison", 1, "pricing-comparison-toggle", 3, "click"], [1, "pricing-subscription-note"], ["routerLink", "/pricing", "fragment", "feesSection", 3, "queryParams"], ["id", "plan-comparison", "aria-labelledby", "plan-comparison-title", 1, "pricing-feature-comparison", 3, "hidden"], ["id", "plan-comparison-title"], ["role", "region", "aria-label", "Plan features, scroll horizontally on smaller screens", "tabindex", "0", 1, "pricing-comparison-scroll"], ["scope", "col"], ["aria-labelledby", "pricing-help-title", 1, "pricing-personal-help"], ["src", "assets/pricing-fundraising-conversation.png", "alt", "", "width", "1536", "height", "1024", "loading", "lazy", 1, "pricing-help-photo"], ["id", "pricing-help-title"], ["ejs-button", "", "routerLink", "/contact", 1, "pricing-help-action", 3, "queryParams"], [1, "section-block", "add-on-section"], [1, "section-heading"], [1, "eyebrow"], [1, "add-on-grid"], ["id", "feesSection", 1, "section-block", "fee-section"], [1, "donation-example-card"], [1, "donation-example-grid"], ["aria-labelledby", "pricing-faq-heading", 1, "pricing-faq-section"], ["id", "pricing-faq-heading"], ["ejs-button", "", "href", "https://gany-content-145505076425.s3.us-east-1.amazonaws.com/00000000-0000-0000-0000-000000000000/video/Demystifying+the+Mystery+of+Fundraising+Platform+Fees.mp4", "target", "_blank", "rel", "noopener noreferrer", 1, "pricing-guide"], [1, "pricing-faq-group"], [1, "pricing-plan-card"], [1, "pricing-plan-badge"], [1, "pricing-plan-summary"], ["aria-live", "polite", 1, "pricing-plan-amount"], [1, "pricing-plan-billing-note"], ["ejs-button", "", "routerLink", "/signup/organizationsignup", 1, "pricing-plan-action", 3, "queryParams"], [1, "pricing-plan-highlights"], [1, "pricing-plan-details"], ["scope", "row"], [1, "tile-footnote"], ["expandMode", "Single"], [3, "header", "content", "expanded"]], template: function PricingPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "section", 1)(2, "p", 2);
            i0.ɵɵtext(3, "Simple, transparent pricing");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "h1", 3);
            i0.ɵɵtext(5, "Your next fundraiser starts here.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "p", 4);
            i0.ɵɵtext(7, " Start with what you need today.");
            i0.ɵɵelement(8, "br");
            i0.ɵɵtext(9, " We\u2019re here to help as your fundraising grows. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "div", 5)(11, "button", 6);
            i0.ɵɵlistener("click", function PricingPage_Template_button_click_11_listener() { return ctx.selectBillingCycle("monthly"); });
            i0.ɵɵtext(12, "Monthly");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "button", 6);
            i0.ɵɵlistener("click", function PricingPage_Template_button_click_13_listener() { return ctx.selectBillingCycle("annually"); });
            i0.ɵɵtext(14, "Annual ");
            i0.ɵɵelementStart(15, "small");
            i0.ɵɵtext(16, "Lower monthly rate");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(17, "section", 7);
            i0.ɵɵrepeaterCreate(18, PricingPage_For_19_Template, 29, 11, "article", 8, _forTrack0);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(20, "p", 9)(21, "button", 10);
            i0.ɵɵlistener("click", function PricingPage_Template_button_click_21_listener() { return ctx.comparisonVisible = !ctx.comparisonVisible; });
            i0.ɵɵtext(22);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(23, "p", 11);
            i0.ɵɵtext(24, " Subscription prices shown. Platform and payment processing fees apply. ");
            i0.ɵɵelementStart(25, "a", 12);
            i0.ɵɵtext(26, "See fees");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(27, "section", 13)(28, "h2", 14);
            i0.ɵɵtext(29, "Compare all plans");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "div", 15)(31, "table")(32, "thead")(33, "tr")(34, "th", 16);
            i0.ɵɵtext(35, "Features");
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(36, PricingPage_For_37_Template, 2, 1, "th", 16, _forTrack0);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(38, "tbody");
            i0.ɵɵrepeaterCreate(39, PricingPage_For_40_Template, 5, 1, "tr", null, _forTrack1);
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(41, "section", 17);
            i0.ɵɵelement(42, "img", 18);
            i0.ɵɵelementStart(43, "div")(44, "h2", 19);
            i0.ɵɵtext(45, "Not sure where to start?");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(46, "p");
            i0.ɵɵtext(47, "Let\u2019s talk about your fundraising goals.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(48, "a", 20);
            i0.ɵɵtext(49, "Talk with us");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(50, "section", 21)(51, "div", 22)(52, "p", 23);
            i0.ɵɵtext(53, "Transparent add-ons");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(54, "h2");
            i0.ɵɵtext(55, "Add capacity and enhanced tools without guessing what it costs.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(56, "div", 24);
            i0.ɵɵrepeaterCreate(57, PricingPage_For_58_Template, 13, 6, "article", null, _forTrack0);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(59, "section", 25)(60, "article")(61, "p", 23);
            i0.ɵɵtext(62, "Platform fees");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(63, "h2");
            i0.ɵɵtext(64, "The standard platform fee is 2%, with optional donor fee coverage.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(65, "p");
            i0.ɵɵtext(66, " Start is 2% per donation and 5% for other transactions. Grow is 2% on all transactions. Impact is 2% on all transactions. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(67, "article")(68, "p", 23);
            i0.ɵɵtext(69, "No hidden fees");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(70, "h2");
            i0.ɵɵtext(71, "Published plan pricing and optional add-ons.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(72, "p");
            i0.ɵɵtext(73, " The pricing page separates subscription plans, included usage, platform fees, and add-ons so nonprofit teams can understand the cost before they launch. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(74, "article", 26)(75, "p", 23);
            i0.ɵɵtext(76, "Donation example");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(77, "h2");
            i0.ɵɵtext(78, "See how a $100 donation works when donors cover fees.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(79, "div", 27)(80, "div")(81, "strong");
            i0.ɵɵtext(82, "Without donor fee cover");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(83, "p");
            i0.ɵɵtext(84, " On a $100 card donation with a 2% platform fee and estimated card processing of 2.2% + $0.30, the nonprofit receives about $95.50. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(85, "div")(86, "strong");
            i0.ɵɵtext(87, "With donor fee cover");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(88, "p");
            i0.ɵɵtext(89, " The donor covers the fees at checkout, so the nonprofit receives the full $100 intended donation. ");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(90, "small");
            i0.ɵɵtext(91, "Processing costs are pass-through examples and may vary by payment method, card type, network, or region.");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(92, "section", 28)(93, "h2", 29);
            i0.ɵɵtext(94, "Frequently Asked ");
            i0.ɵɵelementStart(95, "span");
            i0.ɵɵtext(96, "Questions");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(97, "a", 30);
            i0.ɵɵtext(98, "Guide Me");
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(99, PricingPage_For_100_Template, 7, 1, "section", 31, _forTrack2);
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(11);
            i0.ɵɵattribute("aria-pressed", ctx.billingCycle === "monthly");
            i0.ɵɵadvance(2);
            i0.ɵɵattribute("aria-pressed", ctx.billingCycle === "annually");
            i0.ɵɵadvance(5);
            i0.ɵɵrepeater(ctx.plans);
            i0.ɵɵadvance(3);
            i0.ɵɵattribute("aria-expanded", ctx.comparisonVisible);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.comparisonVisible ? "Hide plan comparison \u2191" : "Compare all plans \u2193", " ");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("queryParams", ctx.query.merge());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("hidden", !ctx.comparisonVisible);
            i0.ɵɵadvance(9);
            i0.ɵɵrepeater(ctx.plans);
            i0.ɵɵadvance(3);
            i0.ɵɵrepeater(ctx.comparison);
            i0.ɵɵadvance(9);
            i0.ɵɵproperty("queryParams", ctx.query.merge());
            i0.ɵɵadvance(9);
            i0.ɵɵrepeater(ctx.addOns);
            i0.ɵɵadvance(42);
            i0.ɵɵrepeater(ctx.faqGroups);
        } }, dependencies: [RouterLink, ButtonModule, i2.ButtonComponent, AccordionModule, i3.AccordionComponent, i3.AccordionItemDirective, i3.AccordionItemsDirective], styles: ["[_nghost-%COMP%] { display: block; font-family: Poppins, sans-serif; }\n.pricing-hero-band[_ngcontent-%COMP%] { background: #502488; padding: 80px 32px; }\n.pricing-hero-band[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%], .pricing-hero-band[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .pricing-hero-band[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { color: #fff; }\n.pricing-hero-band[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { font-weight: 300; }\n.pricing-hero-band[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-weight: 700; }\n.pricing-hero-band[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { font-weight: 400; }\n.pricing-hero-actions[_ngcontent-%COMP%] { flex-wrap: wrap; align-items: stretch; overflow: visible; }\n.pricing-hero-actions[_ngcontent-%COMP%]    > a[_ngcontent-%COMP%] { background: #f9521d; border-radius: 6px; font-family: inherit; font-size: 14px; font-weight: 600; padding: 15px 20px; }\n.pricing-hero-actions[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] { min-height: 54px; flex-direction: column; text-transform: none; border-radius: 6px; }\n.pricing-hero-actions[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%], .pricing-hero-actions[_ngcontent-%COMP%]    > button.annual[_ngcontent-%COMP%]:not(.active) { background: #502488; color: #fff; border: 1px solid white; font-family: inherit; font-size: 14px; }\n.pricing-hero-actions[_ngcontent-%COMP%]    > button.active[_ngcontent-%COMP%] { background: #dfff36; color: #30204b; }\n.pricing-hero-actions[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { position: absolute; display: block; top: -14px; left: 50%; transform: translateX(-50%); padding: 3px 9px; margin: 0; background: #ff1616; color: #fff; font-size: 12px; line-height: 21px; white-space: nowrap; border-radius: 6px; }\n.pricing-mobile-plans[_ngcontent-%COMP%] { display: none; }\n.pricing-faq-section[_ngcontent-%COMP%] { max-width: 1140px; margin: 0 auto; padding: 3rem 16px; }\n.pricing-faq-section[_ngcontent-%COMP%]    > h2[_ngcontent-%COMP%] { text-align: center; font-size: 32px; }\n.pricing-faq-section[_ngcontent-%COMP%]    > h2[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-weight: 300; }\n.pricing-guide[_ngcontent-%COMP%] { display: block; width: fit-content; margin: 1rem auto 2rem; background: #502488; color: white; text-transform: none; }\n.pricing-faq-group[_ngcontent-%COMP%] { background: white; padding: 16px; margin-bottom: 16px; }\n.pricing-faq-group[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] { font-size: 22px; margin: 1rem 0; }\n[_nghost-%COMP%]     .pricing-faq-section .e-acrdn-header { height: auto !important; min-height: 48px; padding-block: 12px; }\n[_nghost-%COMP%]     .pricing-faq-section .e-acrdn-header-content { white-space: normal !important; overflow-wrap: anywhere; line-height: 1.5 !important; font-family: Poppins, sans-serif; }\n[_nghost-%COMP%]     .pricing-faq-section .e-acrdn-item.e-select.e-active > .e-acrdn-header .e-acrdn-header-content { color: #502488; }\n[_nghost-%COMP%]     .pricing-faq-section .e-acrdn-content { font-family: Poppins, sans-serif; line-height: 1.6; }\n@media (max-width: 767px) {\n  .pricing-matrix-wrap[_ngcontent-%COMP%] { display: none; }\n  .pricing-hero-band[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { font-size: 30px; line-height: 36px; }\n  .pricing-hero-band[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { font-size: 14px; line-height: 22px; margin: 8px 0 26px; }\n  .pricing-hero-actions[_ngcontent-%COMP%] { gap: 0; width: 100%; }\n  .pricing-hero-actions[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] { margin-top: 32px; }\n  .pricing-mobile-plans[_ngcontent-%COMP%] { display: grid; gap: 1rem; padding: 0 16px 24px; margin-top: -56px; position: relative; background: linear-gradient(transparent 56px, #e9e4f0 56px); }\n  .mobile-plan-card[_ngcontent-%COMP%] { --%NS%plan-color: #198754; border: 1px solid #ddd; border-radius: 6px; background: #fff; padding: 0 0 30px; min-width: 0; overflow: hidden; }\n  .mobile-plan-card.purple[_ngcontent-%COMP%] { --%NS%plan-color: #502488; }\n  .mobile-plan-card.orange[_ngcontent-%COMP%] { --%NS%plan-color: #ff8a00; }\n  .mobile-plan-card[_ngcontent-%COMP%]   header[_ngcontent-%COMP%] { text-align: center; padding: 20px 15px 1px; background: #f8f8f8; font-size: 14px; }\n  .mobile-plan-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { font-size: 24px; }\n  .mobile-plan-price[_ngcontent-%COMP%] { font-size: 28px; color: var(--%NS%plan-color); font-weight: 700; margin-bottom: 0; }\n  .mobile-plan-price[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { font-size: 14px; font-weight: 400; }\n  .mobile-plan-card[_ngcontent-%COMP%]   dl[_ngcontent-%COMP%] { margin: 1rem 20px; font-size: 14px; }\n  .mobile-plan-card[_ngcontent-%COMP%]   dl[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] { border-bottom: 1px solid #eee; padding: 10px 0; overflow-wrap: anywhere; }\n  .mobile-plan-card[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] { display: inline; font-weight: 600; }\n  .mobile-plan-card[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]::after { content: ': '; }\n  .mobile-plan-card[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] { display: inline; margin: 0; }\n  .mobile-plan-card[_ngcontent-%COMP%]   .matrix-cta[_ngcontent-%COMP%] { display: block; background: #502488; color: #fff; border-radius: 6px; white-space: normal; text-transform: none; box-shadow: none; margin: 20px 15px; font-family: inherit; }\n  .mobile-plan-card[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]   .matrix-cta[_ngcontent-%COMP%] { margin: 24px 0 10px; }\n  .pricing-hero-actions[_ngcontent-%COMP%]    > a[_ngcontent-%COMP%] { flex-basis: 100%; }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PricingPage, [{
        type: Component,
        args: [{ selector: 'app-pricing-page', imports: [RouterLink, ButtonModule, AccordionModule], template: "<div class=\"pricing-page pricing-approved\">\n  <section class=\"pricing-introduction\" aria-labelledby=\"pricing-title\">\n    <p class=\"pricing-kicker\">Simple, transparent pricing</p>\n    <h1 id=\"pricing-title\">Your next fundraiser starts here.</h1>\n    <p class=\"pricing-description\">\n      Start with what you need today.<br />\n      We\u2019re here to help as your fundraising grows.\n    </p>\n    <div class=\"pricing-billing\" role=\"group\" aria-label=\"Billing frequency\">\n      <button ejs-button type=\"button\" [attr.aria-pressed]=\"billingCycle === 'monthly'\"\n        (click)=\"selectBillingCycle('monthly')\">Monthly</button>\n      <button ejs-button type=\"button\" [attr.aria-pressed]=\"billingCycle === 'annually'\"\n        (click)=\"selectBillingCycle('annually')\">Annual <small>Lower monthly rate</small></button>\n    </div>\n  </section>\n\n  <section class=\"pricing-plan-cards\" aria-label=\"Pricing plans\">\n    @for (plan of plans; track plan.name) {\n      <article class=\"pricing-plan-card\" [class.featured]=\"plan.name === 'Grow'\">\n        <span class=\"pricing-plan-badge\">{{ plan.badge }}</span>\n        <h2>{{ plan.name }}</h2>\n        <p class=\"pricing-plan-summary\">{{ planSummaries[plan.name] }}</p>\n        <p class=\"pricing-plan-amount\" aria-live=\"polite\">\n          <strong>${{ billingCycle === 'annually' ? (plan.annualMonthlyPrice ?? plan.monthlyPrice) : plan.monthlyPrice }}</strong>\n          <span>/ month</span>\n        </p>\n        <p class=\"pricing-plan-billing-note\">\n          {{ plan.name === 'Start' ? 'Free forever \u00B7 No subscription fee' : billingCycle === 'annually' ? plan.annualBilling : 'Billed monthly' }}\n        </p>\n        <a ejs-button routerLink=\"/signup/organizationsignup\" [queryParams]=\"planSignupParams(plan.name)\"\n          class=\"pricing-plan-action\">{{ plan.name === 'Start' ? 'Start Free' : 'Choose ' + plan.name }}</a>\n        <h3>Plan highlights</h3>\n        <ul class=\"pricing-plan-highlights\">\n          @for (highlight of plan.highlights; track highlight) {\n            <li>{{ highlight }}</li>\n          }\n          <li>{{ planSupport[plan.name] }}</li>\n        </ul>\n        <details class=\"pricing-plan-details\">\n          <summary>See all {{ plan.name }} features</summary>\n          <dl>\n            @for (feature of comparison; track feature.label) {\n              <div><dt>{{ feature.label }}</dt><dd>{{ featureForPlan(feature, plan.name) }}</dd></div>\n            }\n          </dl>\n        </details>\n      </article>\n    }\n  </section>\n  <p class=\"pricing-compare-link\">\n    <button ejs-button type=\"button\" class=\"pricing-comparison-toggle\"\n      [attr.aria-expanded]=\"comparisonVisible\" aria-controls=\"plan-comparison\"\n      (click)=\"comparisonVisible = !comparisonVisible\">\n      {{ comparisonVisible ? 'Hide plan comparison \u2191' : 'Compare all plans \u2193' }}\n    </button>\n  </p>\n  <p class=\"pricing-subscription-note\">\n    Subscription prices shown. Platform and payment processing fees apply.\n    <a routerLink=\"/pricing\" [queryParams]=\"query.merge()\" fragment=\"feesSection\">See fees</a>\n  </p>\n\n  <section class=\"pricing-feature-comparison\" id=\"plan-comparison\" [hidden]=\"!comparisonVisible\" aria-labelledby=\"plan-comparison-title\">\n    <h2 id=\"plan-comparison-title\">Compare all plans</h2>\n    <div class=\"pricing-comparison-scroll\" role=\"region\" aria-label=\"Plan features, scroll horizontally on smaller screens\" tabindex=\"0\">\n      <table>\n        <thead>\n          <tr>\n            <th scope=\"col\">Features</th>\n            @for (plan of plans; track plan.name) {\n              <th scope=\"col\">{{ plan.name }}</th>\n            }\n          </tr>\n        </thead>\n        <tbody>\n          @for (feature of comparison; track feature.label) {\n            <tr>\n              <th scope=\"row\">{{ feature.label }}</th>\n              @for (plan of plans; track plan.name) {\n                <td>{{ featureForPlan(feature, plan.name) }}</td>\n              }\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n  </section>\n\n  <section class=\"pricing-personal-help\" aria-labelledby=\"pricing-help-title\">\n    <img class=\"pricing-help-photo\" src=\"assets/pricing-fundraising-conversation.png\" alt=\"\" width=\"1536\" height=\"1024\" loading=\"lazy\" />\n    <div>\n      <h2 id=\"pricing-help-title\">Not sure where to start?</h2>\n      <p>Let\u2019s talk about your fundraising goals.</p>\n    </div>\n    <a ejs-button routerLink=\"/contact\" [queryParams]=\"query.merge()\" class=\"pricing-help-action\">Talk with us</a>\n  </section>\n\n  <section class=\"section-block add-on-section\">\n    <div class=\"section-heading\">\n      <p class=\"eyebrow\">Transparent add-ons</p>\n      <h2>Add capacity and enhanced tools without guessing what it costs.</h2>\n    </div>\n    <div class=\"add-on-grid\">\n      @for (addOn of addOns; track addOn.name) {\n        <article>\n          <h3>{{ addOn.name }}</h3>\n          <strong>{{ addOn.price }}</strong>\n          <p>Start: {{ addOn.start }}</p>\n          <p>Grow: {{ addOn.grow }}</p>\n          <p>Impact: {{ addOn.impact }}</p>\n          <small class=\"tile-footnote\">{{ addOn.note }}</small>\n        </article>\n      }\n    </div>\n  </section>\n\n  <section class=\"section-block fee-section\" id=\"feesSection\">\n    <article>\n      <p class=\"eyebrow\">Platform fees</p>\n      <h2>The standard platform fee is 2%, with optional donor fee coverage.</h2>\n      <p>\n        Start is 2% per donation and 5% for other transactions. Grow is 2% on all transactions.\n        Impact is 2% on all transactions.\n      </p>\n    </article>\n    <article>\n      <p class=\"eyebrow\">No hidden fees</p>\n      <h2>Published plan pricing and optional add-ons.</h2>\n      <p>\n        The pricing page separates subscription plans, included usage, platform fees, and add-ons so\n        nonprofit teams can understand the cost before they launch.\n      </p>\n    </article>\n    <article class=\"donation-example-card\">\n      <p class=\"eyebrow\">Donation example</p>\n      <h2>See how a $100 donation works when donors cover fees.</h2>\n      <div class=\"donation-example-grid\">\n        <div>\n          <strong>Without donor fee cover</strong>\n          <p>\n            On a $100 card donation with a 2% platform fee and estimated card processing of 2.2% +\n            $0.30, the nonprofit receives about $95.50.\n          </p>\n        </div>\n        <div>\n          <strong>With donor fee cover</strong>\n          <p>\n            The donor covers the fees at checkout, so the nonprofit receives the full $100 intended\n            donation.\n          </p>\n        </div>\n      </div>\n      <small\n        >Processing costs are pass-through examples and may vary by payment method, card type,\n        network, or region.</small\n      >\n    </article>\n  </section>\n  <section class=\"pricing-faq-section\" aria-labelledby=\"pricing-faq-heading\">\n    <h2 id=\"pricing-faq-heading\">Frequently Asked <span>Questions</span></h2>\n    <a ejs-button class=\"pricing-guide\" href=\"https://gany-content-145505076425.s3.us-east-1.amazonaws.com/00000000-0000-0000-0000-000000000000/video/Demystifying+the+Mystery+of+Fundraising+Platform+Fees.mp4\" target=\"_blank\" rel=\"noopener noreferrer\">Guide Me</a>\n    @for (group of faqGroups; track group.title; let firstGroup = $first) {\n      <section class=\"pricing-faq-group\">\n        <h3>{{ group.title }}</h3>\n        <ejs-accordion expandMode=\"Single\">\n          <e-accordionitems>\n            @for (item of group.questions; track item.question; let firstQuestion = $first) {\n              <e-accordionitem [header]=\"item.question\" [content]=\"item.answer\" [expanded]=\"firstGroup && firstQuestion\" />\n            }\n          </e-accordionitems>\n        </ejs-accordion>\n      </section>\n    }\n  </section>\n</div>\n", styles: [":host { display: block; font-family: Poppins, sans-serif; }\n.pricing-hero-band { background: #502488; padding: 80px 32px; }\n.pricing-hero-band h1, .pricing-hero-band h1 strong, .pricing-hero-band p { color: #fff; }\n.pricing-hero-band h1 { font-weight: 300; }\n.pricing-hero-band h1 strong { font-weight: 700; }\n.pricing-hero-band p { font-weight: 400; }\n.pricing-hero-actions { flex-wrap: wrap; align-items: stretch; overflow: visible; }\n.pricing-hero-actions > a { background: #f9521d; border-radius: 6px; font-family: inherit; font-size: 14px; font-weight: 600; padding: 15px 20px; }\n.pricing-hero-actions > button { min-height: 54px; flex-direction: column; text-transform: none; border-radius: 6px; }\n.pricing-hero-actions > button, .pricing-hero-actions > button.annual:not(.active) { background: #502488; color: #fff; border: 1px solid white; font-family: inherit; font-size: 14px; }\n.pricing-hero-actions > button.active { background: #dfff36; color: #30204b; }\n.pricing-hero-actions small { position: absolute; display: block; top: -14px; left: 50%; transform: translateX(-50%); padding: 3px 9px; margin: 0; background: #ff1616; color: #fff; font-size: 12px; line-height: 21px; white-space: nowrap; border-radius: 6px; }\n.pricing-mobile-plans { display: none; }\n.pricing-faq-section { max-width: 1140px; margin: 0 auto; padding: 3rem 16px; }\n.pricing-faq-section > h2 { text-align: center; font-size: 32px; }\n.pricing-faq-section > h2 span { font-weight: 300; }\n.pricing-guide { display: block; width: fit-content; margin: 1rem auto 2rem; background: #502488; color: white; text-transform: none; }\n.pricing-faq-group { background: white; padding: 16px; margin-bottom: 16px; }\n.pricing-faq-group h3 { font-size: 22px; margin: 1rem 0; }\n:host ::ng-deep .pricing-faq-section .e-acrdn-header { height: auto !important; min-height: 48px; padding-block: 12px; }\n:host ::ng-deep .pricing-faq-section .e-acrdn-header-content { white-space: normal !important; overflow-wrap: anywhere; line-height: 1.5 !important; font-family: Poppins, sans-serif; }\n:host ::ng-deep .pricing-faq-section .e-acrdn-item.e-select.e-active > .e-acrdn-header .e-acrdn-header-content { color: #502488; }\n:host ::ng-deep .pricing-faq-section .e-acrdn-content { font-family: Poppins, sans-serif; line-height: 1.6; }\n@media (max-width: 767px) {\n  .pricing-matrix-wrap { display: none; }\n  .pricing-hero-band h1 { font-size: 30px; line-height: 36px; }\n  .pricing-hero-band p { font-size: 14px; line-height: 22px; margin: 8px 0 26px; }\n  .pricing-hero-actions { gap: 0; width: 100%; }\n  .pricing-hero-actions > button { margin-top: 32px; }\n  .pricing-mobile-plans { display: grid; gap: 1rem; padding: 0 16px 24px; margin-top: -56px; position: relative; background: linear-gradient(transparent 56px, #e9e4f0 56px); }\n  .mobile-plan-card { --plan-color: #198754; border: 1px solid #ddd; border-radius: 6px; background: #fff; padding: 0 0 30px; min-width: 0; overflow: hidden; }\n  .mobile-plan-card.purple { --plan-color: #502488; }\n  .mobile-plan-card.orange { --plan-color: #ff8a00; }\n  .mobile-plan-card header { text-align: center; padding: 20px 15px 1px; background: #f8f8f8; font-size: 14px; }\n  .mobile-plan-card h2 { font-size: 24px; }\n  .mobile-plan-price { font-size: 28px; color: var(--plan-color); font-weight: 700; margin-bottom: 0; }\n  .mobile-plan-price small { font-size: 14px; font-weight: 400; }\n  .mobile-plan-card dl { margin: 1rem 20px; font-size: 14px; }\n  .mobile-plan-card dl > div { border-bottom: 1px solid #eee; padding: 10px 0; overflow-wrap: anywhere; }\n  .mobile-plan-card dt { display: inline; font-weight: 600; }\n  .mobile-plan-card dt::after { content: ': '; }\n  .mobile-plan-card dd { display: inline; margin: 0; }\n  .mobile-plan-card .matrix-cta { display: block; background: #502488; color: #fff; border-radius: 6px; white-space: normal; text-transform: none; box-shadow: none; margin: 20px 15px; font-family: inherit; }\n  .mobile-plan-card header .matrix-cta { margin: 24px 0 10px; }\n  .pricing-hero-actions > a { flex-basis: 100%; }\n}\n"] }]
    }], () => [{ type: i1.QueryParamPreservationService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(PricingPage, { className: "PricingPage", filePath: "src/app/features/pricing/pricing.page.ts", lineNumber: 15 }); })();
