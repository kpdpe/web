import { ResourceSummaryDirective } from './resource-summary.directive';
import { AccordionModule } from '@syncfusion/ej2-angular-navigations';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subject, catchError, combineLatest, map, of, shareReplay, startWith, switchMap, } from 'rxjs';
import { QueryParamPreservationService } from '../../core/query-params/query-param-preservation.service';
import { ResourceCenterService } from '../../core/resource-center/resource-center.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-navigations";
import * as i3 from "@syncfusion/ej2-angular-buttons";
const _c0 = () => ({ q: null, category: null, article_type: null, sort_by: null, type: null });
const _c1 = (a0, a1) => ["/resources/read", a0, a1];
const _forTrack0 = ($index, $item) => $item.id;
const _forTrack1 = ($index, $item) => $item.label;
function ResourcesPage_Conditional_0_Case_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 5)(1, "h1");
    i0.ɵɵtext(2, "Resource Center");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4, "Loading resources\u2026");
    i0.ɵɵelementEnd()();
} }
function ResourcesPage_Conditional_0_Case_1_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 6)(1, "h1");
    i0.ɵɵtext(2, "We couldn\u2019t load the resources.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4, "Please try again in a moment.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 7);
    i0.ɵɵlistener("click", function ResourcesPage_Conditional_0_Case_1_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.retry()); });
    i0.ɵɵtext(6, "Try again");
    i0.ɵɵelementEnd()();
} }
function ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 13);
} if (rf & 2) {
    const resource_r3 = i0.ɵɵnextContext();
    i0.ɵɵproperty("src", ctx, i0.ɵɵsanitizeUrl)("alt", resource_r3.title);
} }
function ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "video", 15);
    i0.ɵɵtext(1, " Your browser does not support video playback. ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const resource_r3 = i0.ɵɵnextContext();
    i0.ɵɵproperty("src", resource_r3.videoUrl, i0.ɵɵsanitizeUrl)("poster", resource_r3.heroImageUrl);
    i0.ɵɵattribute("aria-label", resource_r3.title);
} }
function ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_16_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 19);
    i0.ɵɵtext(1, "Read article on publisher's website \u2197");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const resource_r3 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("href", resource_r3.externalUrl, i0.ɵɵsanitizeUrl);
} }
function ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_16_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Article link unavailable.");
    i0.ɵɵelementEnd();
} }
function ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_16_Conditional_0_Template, 2, 1, "a", 19)(1, ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_16_Conditional_1_Template, 2, 0, "p");
} if (rf & 2) {
    const resource_r3 = i0.ɵɵnextContext();
    i0.ɵɵconditional(resource_r3.externalUrl ? 0 : 1);
} }
function ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_19_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 19);
    i0.ɵɵtext(1, "Read full newsletter");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const resource_r3 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("href", resource_r3.htmlUrl, i0.ɵɵsanitizeUrl);
} }
function ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_19_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 20);
    i0.ɵɵtext(1, "Open PDF");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const resource_r3 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("href", resource_r3.pdfUrl, i0.ɵɵsanitizeUrl);
} }
function ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 17);
    i0.ɵɵconditionalCreate(1, ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_19_Conditional_1_Template, 2, 1, "a", 19);
    i0.ɵɵconditionalCreate(2, ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_19_Conditional_2_Template, 2, 1, "a", 20);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const resource_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵconditional(resource_r3.htmlUrl ? 1 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(resource_r3.pdfUrl ? 2 : -1);
} }
function ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_20_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const tag_r4 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(tag_r4);
} }
function ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 18);
    i0.ɵɵrepeaterCreate(1, ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_20_For_2_Template, 2, 1, "span", null, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const resource_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(resource_r3.tags);
} }
function ResourcesPage_Conditional_0_Case_2_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 8)(1, "a", 10);
    i0.ɵɵtext(2, "Back to Resource Center");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p", 11);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h1");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p", 12);
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(9, ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_9_Template, 1, 2, "img", 13);
    i0.ɵɵelementStart(10, "div", 14)(11, "span");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "span");
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(15, ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_15_Template, 2, 3, "video", 15);
    i0.ɵɵconditionalCreate(16, ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_16_Template, 2, 1);
    i0.ɵɵelementStart(17, "p", 16);
    i0.ɵɵtext(18);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(19, ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_19_Template, 3, 2, "div", 17);
    i0.ɵɵconditionalCreate(20, ResourcesPage_Conditional_0_Case_2_Conditional_0_Conditional_20_Template, 3, 0, "div", 18);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    let tmp_9_0;
    const resource_r3 = ctx;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("queryParams", ctx_r1.query.queryParams());
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(resource_r3.category);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(resource_r3.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(resource_r3.summary);
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_9_0 = ctx_r1.imageFor(resource_r3)) ? 9 : -1, tmp_9_0);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.dateFor(resource_r3));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("By ", resource_r3.author);
    i0.ɵɵadvance();
    i0.ɵɵconditional(resource_r3.videoUrl ? 15 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(resource_r3.type === "external" ? 16 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(resource_r3.body);
    i0.ɵɵadvance();
    i0.ɵɵconditional(resource_r3.htmlUrl || resource_r3.pdfUrl ? 19 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(resource_r3.tags.length > 0 ? 20 : -1);
} }
function ResourcesPage_Conditional_0_Case_2_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 9)(1, "p", 11);
    i0.ɵɵtext(2, "Resource Center");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "h1");
    i0.ɵɵtext(4, "We could not find that resource.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p", 12);
    i0.ɵɵtext(6, " Explore the Resource Center for current articles, guides, newsletters, and fundraising education. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "a", 21);
    i0.ɵɵtext(8, "View Resources");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("queryParams", ctx_r1.query.queryParams());
} }
function ResourcesPage_Conditional_0_Case_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, ResourcesPage_Conditional_0_Case_2_Conditional_0_Template, 21, 12, "article", 8)(1, ResourcesPage_Conditional_0_Case_2_Conditional_1_Template, 9, 1, "section", 9);
} if (rf & 2) {
    let tmp_3_0;
    const vm_r5 = i0.ɵɵnextContext();
    i0.ɵɵconditional((tmp_3_0 = vm_r5.resource) ? 0 : 1, tmp_3_0);
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 23);
    i0.ɵɵtext(1, "\u2190 Back to Resource Center");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("queryParams", ctx_r1.query.merge(i0.ɵɵpureFunction0(1, _c0)));
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_13_For_8_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 13);
} if (rf & 2) {
    const resource_r7 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", ctx, i0.ɵɵsanitizeUrl)("alt", resource_r7.title);
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_13_For_8_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 45);
    i0.ɵɵelement(1, "i", 50);
    i0.ɵɵelementEnd();
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_13_For_8_Conditional_12_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 51);
    i0.ɵɵtext(1, "Read more \u2197");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const resource_r7 = i0.ɵɵnextContext(2).$implicit;
    i0.ɵɵproperty("href", resource_r7.externalUrl, i0.ɵɵsanitizeUrl);
    i0.ɵɵattribute("aria-label", "Read " + resource_r7.title + " (opens in a new tab)");
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_13_For_8_Conditional_12_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "Article link unavailable");
    i0.ɵɵelementEnd();
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_13_For_8_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, ResourcesPage_Conditional_0_Case_3_Conditional_13_For_8_Conditional_12_Conditional_0_Template, 2, 2, "a", 51)(1, ResourcesPage_Conditional_0_Case_3_Conditional_13_For_8_Conditional_12_Conditional_1_Template, 2, 0, "span");
} if (rf & 2) {
    const resource_r7 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵconditional(resource_r7.externalUrl ? 0 : 1);
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_13_For_8_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 49);
    i0.ɵɵtext(1, "Read more");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const resource_r7 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction2(2, _c1, resource_r7.id, resource_r7.slug))("queryParams", ctx_r1.query.queryParams());
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_13_For_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article");
    i0.ɵɵconditionalCreate(1, ResourcesPage_Conditional_0_Case_3_Conditional_13_For_8_Conditional_1_Template, 1, 2, "img", 13)(2, ResourcesPage_Conditional_0_Case_3_Conditional_13_For_8_Conditional_2_Template, 2, 0, "div", 45);
    i0.ɵɵelementStart(3, "small", 46);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "span");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "h3");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "p", 47)(10, "span", 48);
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(12, ResourcesPage_Conditional_0_Case_3_Conditional_13_For_8_Conditional_12_Template, 2, 1)(13, ResourcesPage_Conditional_0_Case_3_Conditional_13_For_8_Conditional_13_Template, 2, 5, "a", 49);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    let tmp_18_0;
    const resource_r7 = ctx.$implicit;
    const vm_r5 = i0.ɵɵnextContext(3);
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_18_0 = ctx_r1.imageFor(resource_r7)) ? 1 : 2, tmp_18_0);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.resourceTypeLabel(resource_r7));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", ctx_r1.categoryName(resource_r7.category, vm_r5.categories), " \u00B7 ", ctx_r1.dateFor(resource_r7));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(resource_r7.title);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(resource_r7.summary);
    i0.ɵɵadvance();
    i0.ɵɵconditional(resource_r7.type === "external" ? 12 : 13);
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 27)(1, "div", 43)(2, "p", 11);
    i0.ɵɵtext(3, "Start here");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "h2");
    i0.ɵɵtext(5, "Practical guidance for your next fundraiser.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "div", 44);
    i0.ɵɵrepeaterCreate(7, ResourcesPage_Conditional_0_Case_3_Conditional_13_For_8_Template, 14, 7, "article", null, _forTrack0);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const vm_r5 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(7);
    i0.ɵɵrepeater(vm_r5.featured);
} }
function ResourcesPage_Conditional_0_Case_3_For_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 32);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r12 = ctx.$implicit;
    i0.ɵɵproperty("value", item_r12.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(item_r12.name);
} }
function ResourcesPage_Conditional_0_Case_3_For_49_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 40);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const lane_r13 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("routerLink", lane_r13.path)("queryParams", ctx_r1.laneParams(lane_r13));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(lane_r13.label);
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_50_For_10_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 53);
} if (rf & 2) {
    const resource_r14 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", ctx, i0.ɵɵsanitizeUrl)("alt", resource_r14.title);
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_50_For_10_Conditional_11_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 51);
    i0.ɵɵtext(1, "Read more \u2197");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const resource_r14 = i0.ɵɵnextContext(2).$implicit;
    i0.ɵɵproperty("href", resource_r14.externalUrl, i0.ɵɵsanitizeUrl);
    i0.ɵɵattribute("aria-label", "Read " + resource_r14.title + " (opens in a new tab)");
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_50_For_10_Conditional_11_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "Article link unavailable");
    i0.ɵɵelementEnd();
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_50_For_10_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, ResourcesPage_Conditional_0_Case_3_Conditional_50_For_10_Conditional_11_Conditional_0_Template, 2, 2, "a", 51)(1, ResourcesPage_Conditional_0_Case_3_Conditional_50_For_10_Conditional_11_Conditional_1_Template, 2, 0, "span");
} if (rf & 2) {
    const resource_r14 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵconditional(resource_r14.externalUrl ? 0 : 1);
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_50_For_10_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 49);
    i0.ɵɵtext(1, "Read more");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const resource_r14 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction2(2, _c1, resource_r14.id, resource_r14.slug))("queryParams", ctx_r1.query.queryParams());
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_50_For_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article");
    i0.ɵɵconditionalCreate(1, ResourcesPage_Conditional_0_Case_3_Conditional_50_For_10_Conditional_1_Template, 1, 2, "img", 53);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "h3");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p", 47)(7, "span", 48);
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "small");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(11, ResourcesPage_Conditional_0_Case_3_Conditional_50_For_10_Conditional_11_Template, 2, 1)(12, ResourcesPage_Conditional_0_Case_3_Conditional_50_For_10_Conditional_12_Template, 2, 5, "a", 49);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    let tmp_18_0;
    const resource_r14 = ctx.$implicit;
    const vm_r5 = i0.ɵɵnextContext(3);
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_18_0 = ctx_r1.imageFor(resource_r14)) ? 1 : -1, tmp_18_0);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", ctx_r1.categoryName(resource_r14.category, vm_r5.categories), " \u00B7 ", ctx_r1.dateFor(resource_r14));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(resource_r14.title);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(resource_r14.summary);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("By ", resource_r14.author);
    i0.ɵɵadvance();
    i0.ɵɵconditional(resource_r14.type === "external" ? 11 : 12);
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_50_ForEmpty_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 52)(1, "span");
    i0.ɵɵtext(2, "Resource Center");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "h3");
    i0.ɵɵtext(4, "No resources to show.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6, "Try another search or category, or check back soon for new resources.");
    i0.ɵɵelementEnd()();
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_50_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 41)(1, "div", 43)(2, "p", 11);
    i0.ɵɵtext(3, "Published by GiveAnywhere");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "h2");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p");
    i0.ɵɵtext(7, " Browse practical content for planning campaigns, strengthening outreach, and helping each fundraiser improve. ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "div", 44);
    i0.ɵɵrepeaterCreate(9, ResourcesPage_Conditional_0_Case_3_Conditional_50_For_10_Template, 13, 7, "article", null, _forTrack0, false, ResourcesPage_Conditional_0_Case_3_Conditional_50_ForEmpty_11_Template, 7, 0, "article", 52);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const vm_r5 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1(" ", vm_r5.collection.eyebrow === "Resources" ? "Articles, guides, newsletters, and learning content." : vm_r5.collection.eyebrow, " ");
    i0.ɵɵadvance(4);
    i0.ɵɵrepeater(vm_r5.resources);
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_51_Conditional_4_For_3_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 16);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "a", 40);
    i0.ɵɵtext(3, "Read full answer");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const faq_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(faq_r15.body || faq_r15.summary);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction2(3, _c1, faq_r15.id, faq_r15.slug))("queryParams", ctx_r1.query.queryParams());
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_51_Conditional_4_For_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "e-accordionitem", 57);
    i0.ɵɵtemplate(1, ResourcesPage_Conditional_0_Case_3_Conditional_51_Conditional_4_For_3_ng_template_1_Template, 4, 6, "ng-template", null, 4, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const faq_r15 = ctx.$implicit;
    i0.ɵɵproperty("header", faq_r15.title);
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_51_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-accordion", 55)(1, "e-accordionitems");
    i0.ɵɵrepeaterCreate(2, ResourcesPage_Conditional_0_Case_3_Conditional_51_Conditional_4_For_3_Template, 3, 1, "e-accordionitem", 57, _forTrack0);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const vm_r5 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(vm_r5.faqs);
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_51_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "No matching questions yet. Try another search or contact our team for help.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "a", 58);
    i0.ɵɵtext(3, "Contact our team");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("queryParams", ctx_r1.query.queryParams());
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_51_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 56);
    i0.ɵɵtext(1, "View all FAQs \u2192");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵproperty("queryParams", ctx_r1.query.queryParams());
} }
function ResourcesPage_Conditional_0_Case_3_Conditional_51_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 42)(1, "div", 43)(2, "h2", 54);
    i0.ɵɵtext(3, "Frequently asked questions");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(4, ResourcesPage_Conditional_0_Case_3_Conditional_51_Conditional_4_Template, 4, 0, "ejs-accordion", 55)(5, ResourcesPage_Conditional_0_Case_3_Conditional_51_Conditional_5_Template, 4, 1);
    i0.ɵɵconditionalCreate(6, ResourcesPage_Conditional_0_Case_3_Conditional_51_Conditional_6_Template, 2, 1, "a", 56);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const vm_r5 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵconditional(vm_r5.faqs.length > 0 ? 4 : 5);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(vm_r5.collection.query.type !== "faq" ? 6 : -1);
} }
function ResourcesPage_Conditional_0_Case_3_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 22);
    i0.ɵɵconditionalCreate(1, ResourcesPage_Conditional_0_Case_3_Conditional_1_Template, 2, 2, "a", 23);
    i0.ɵɵelementStart(2, "p", 11);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "h1");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p", 12);
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div", 24)(9, "a", 25);
    i0.ɵɵtext(10, "Browse all resources");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "a", 26);
    i0.ɵɵtext(12, "View Guides");
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(13, ResourcesPage_Conditional_0_Case_3_Conditional_13_Template, 9, 0, "section", 27);
    i0.ɵɵelementStart(14, "form", 28);
    i0.ɵɵlistener("submit", function ResourcesPage_Conditional_0_Case_3_Template_form_submit_14_listener($event) { i0.ɵɵrestoreView(_r6); const search_r8 = i0.ɵɵreference(18); const category_r9 = i0.ɵɵreference(22); const articleType_r10 = i0.ɵɵreference(30); const sort_r11 = i0.ɵɵreference(40); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.applyFilters($event, search_r8.value, category_r9.value, articleType_r10.value, sort_r11.value)); });
    i0.ɵɵelementStart(15, "label");
    i0.ɵɵtext(16, "Search resources");
    i0.ɵɵelement(17, "input", 29, 0);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "label");
    i0.ɵɵtext(20, "Category");
    i0.ɵɵelementStart(21, "select", 30, 1)(23, "option", 31);
    i0.ɵɵtext(24, "All categories");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(25, ResourcesPage_Conditional_0_Case_3_For_26_Template, 2, 2, "option", 32, _forTrack0);
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "label");
    i0.ɵɵtext(28, "Article type");
    i0.ɵɵelementStart(29, "select", 33, 2)(31, "option", 31);
    i0.ɵɵtext(32, "All types");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(33, "option", 34);
    i0.ɵɵtext(34, "Articles");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(35, "option", 35);
    i0.ɵɵtext(36, "Blog posts");
    i0.ɵɵelementEnd()();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(37, "label");
    i0.ɵɵtext(38, "Sort");
    i0.ɵɵelementStart(39, "select", 36, 3)(41, "option", 31);
    i0.ɵɵtext(42, "Featured and newest");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(43, "option", 37);
    i0.ɵɵtext(44, "Article type");
    i0.ɵɵelementEnd()();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(45, "button", 38);
    i0.ɵɵtext(46, "Apply");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(47, "nav", 39);
    i0.ɵɵrepeaterCreate(48, ResourcesPage_Conditional_0_Case_3_For_49_Template, 2, 3, "a", 40, _forTrack1);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(50, ResourcesPage_Conditional_0_Case_3_Conditional_50_Template, 12, 2, "section", 41);
    i0.ɵɵconditionalCreate(51, ResourcesPage_Conditional_0_Case_3_Conditional_51_Template, 7, 2, "section", 42);
} if (rf & 2) {
    const vm_r5 = i0.ɵɵnextContext();
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵconditional(vm_r5.collection.query.type ? 1 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(vm_r5.collection.eyebrow);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(vm_r5.collection.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(vm_r5.collection.lede);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("queryParams", ctx_r1.query.queryParams());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("queryParams", ctx_r1.query.queryParams());
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(vm_r5.featured.length > 0 && vm_r5.collection.query.type !== "faq" ? 13 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("value", vm_r5.collection.query.q || "");
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngModel", vm_r5.collection.query.category || "");
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵrepeater(vm_r5.categories);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngModel", vm_r5.collection.query.articleType || "");
    i0.ɵɵcontrol();
    i0.ɵɵadvance(10);
    i0.ɵɵproperty("ngModel", vm_r5.collection.query.sortBy || "");
    i0.ɵɵcontrol();
    i0.ɵɵadvance(9);
    i0.ɵɵrepeater(ctx_r1.lanes);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(vm_r5.collection.query.type !== "faq" ? 50 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(vm_r5.faqs.length > 0 || vm_r5.collection.query.type === "faq" ? 51 : -1);
} }
function ResourcesPage_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, ResourcesPage_Conditional_0_Case_0_Template, 5, 0, "section", 5)(1, ResourcesPage_Conditional_0_Case_1_Template, 7, 0, "section", 6)(2, ResourcesPage_Conditional_0_Case_2_Template, 2, 1)(3, ResourcesPage_Conditional_0_Case_3_Template, 52, 13);
} if (rf & 2) {
    let tmp_2_0;
    i0.ɵɵconditional((tmp_2_0 = ctx.mode) === "loading" ? 0 : tmp_2_0 === "error" ? 1 : tmp_2_0 === "detail" ? 2 : tmp_2_0 === "list" ? 3 : -1);
} }
export class ResourcesPage {
    route = inject(ActivatedRoute);
    router = inject(Router);
    refresh = new Subject();
    resourceCenter = inject(ResourceCenterService);
    query = inject(QueryParamPreservationService);
    lanes = [
        {
            label: 'FAQs',
            title: 'Answers to common questions',
            text: 'Helpful answers from the GiveAnywhere team.',
            path: '/resources/faqs',
        },
        {
            label: 'Articles',
            title: 'Fundraising perspective and platform thinking',
            text: 'Plain-language insight on nonprofit fundraising, AI-native workflows, donor engagement, and operational focus.',
            path: '/resources/articles',
        },
        {
            label: 'Guides',
            title: 'Practical playbooks for nonprofit teams',
            text: 'Step-by-step education for launching campaigns, QR giving, outreach, events, and supporter follow-up.',
            path: '/resources/guides',
        },
        {
            label: 'Newsletters',
            title: 'Recurring updates for teams and partners',
            text: 'Product updates, fundraising lessons, partner news, and nonprofit education in one organized publishing lane.',
            path: '/resources/newsletters',
        },
        {
            label: 'Fundraising Tips',
            title: 'Small improvements that help teams raise more',
            text: 'Short, practical ideas for improving reach, participation, donor confidence, and post-campaign follow-up.',
            path: '/resources/fundraising-tips',
        },
        {
            label: 'AI & Fundraising',
            title: 'How AI helps reduce fundraising friction',
            text: 'Clear explanations of how GiveAnywhere helps turn nonprofit goals into recommended, reviewable next steps.',
            path: '/resources/ai-fundraising',
        },
        {
            label: 'Product Updates',
            title: 'What is new across the GiveAnywhere platform',
            text: 'Updates on campaign, supporter, outreach, reporting, and operational capabilities as the platform evolves.',
            path: '/resources/product-updates',
        },
        {
            label: 'Webinars',
            title: 'Educational sessions for nonprofit teams',
            text: 'Recorded and upcoming learning sessions for nonprofit operators, partners, fundraisers, and community leaders.',
            path: '/resources/webinars',
        },
        {
            label: 'Case Studies',
            title: 'Customer stories and campaign lessons',
            text: 'Verified examples that show how nonprofits use GiveAnywhere to simplify work and improve fundraising execution.',
            path: '/resources/case-studies',
        },
        {
            label: 'Partner Resources',
            title: 'Support for referral and solution partners',
            text: 'Materials that help partners explain GiveAnywhere, support nonprofit customers, and connect the right teams.',
            path: '/resources/partner-resources',
        },
    ];
    vm$ = combineLatest([
        this.route.paramMap,
        this.route.url,
        this.route.queryParamMap,
        this.refresh.pipe(startWith(undefined)),
    ]).pipe(switchMap(([params, segments, queryParams]) => {
        const slug = params.get('slug');
        if (slug) {
            const id = params.get('articleid');
            return (id
                ? this.resourceCenter.getContentItem(id)
                : this.resourceCenter.getContentItemBySlug(slug)).pipe(map((resource) => ({ mode: 'detail', resource })), catchError(() => of({ mode: 'error' })), startWith({ mode: 'loading' }));
        }
        const base = this.collectionFor(segments.map((segment) => segment.path).join('/') || 'resources', queryParams.get('type'), null);
        const collection = {
            ...base,
            query: {
                ...base.query,
                ...(queryParams.get('category') ? { category: queryParams.get('category') } : {}),
                ...(queryParams.has('article_type')
                    ? { articleType: queryParams.get('article_type') }
                    : {}),
                ...(queryParams.get('q')?.trim() ? { q: queryParams.get('q').trim() } : {}),
                ...(queryParams.get('sort_by') === 'article_type' ? { sortBy: 'article_type' } : {}),
            },
        };
        return combineLatest([
            this.resourceCenter.getContentItems(collection.query),
            this.resourceCenter.getCategories(),
            collection.query.q
                ? of([])
                : this.resourceCenter
                    .getContentItems({ ...collection.query, featured: true })
                    .pipe(catchError(() => of([]))),
            base.query.type || collection.query.q
                ? of([])
                : this.resourceCenter.getContentItems({ type: 'faq' }).pipe(catchError(() => of([]))),
        ]).pipe(map(([resourceItems, categories, featured, faqs]) => ({
            mode: 'list',
            collection,
            resources: resourceItems,
            featured: collection.query.q
                ? []
                : this.featuredGuidance(featured, resourceItems),
            faqs: collection.query.type === 'faq' ? resourceItems : faqs.slice(0, 5),
            categories,
        })), catchError(() => of({ mode: 'error' })), startWith({ mode: 'loading' }));
    }), shareReplay({ bufferSize: 1, refCount: true }));
    retry() {
        this.refresh.next();
    }
    categoryName(id, categories) {
        return categories.find((category) => category.id === id)?.name ?? titleCase(id);
    }
    applyFilters(event, q, category, articleType, sortBy) {
        event.preventDefault();
        void this.router.navigate([], {
            relativeTo: this.route,
            queryParamsHandling: 'merge',
            queryParams: {
                q: q.trim() || null,
                category: category || null,
                article_type: articleType || null,
                sort_by: sortBy || null,
            },
        });
    }
    laneParams(lane) {
        return this.query.merge(lane.queryParams ?? {});
    }
    featuredGuidance(featured, resources) {
        const isGuidance = (item) => ['article', 'external', 'guide', 'fundraising-tip'].includes(item.type);
        const selected = featured.filter(isGuidance);
        return (selected.length ? selected : resources.filter(isGuidance)).slice(0, 3);
    }
    resourceTypeLabel(resource) {
        if (resource.type === 'external')
            return 'Article · External';
        if (resource.type === 'article')
            return resource.articleType === 'blog' ? 'Blog' : 'Article';
        if (resource.type === 'faq')
            return 'FAQ';
        return resource.type.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    }
    imageFor(resource) {
        return resource.heroImageUrl || resource.featuredImageUrl;
    }
    dateFor(resource) {
        if (!resource.publishedAt) {
            return 'GiveAnywhere';
        }
        const date = new Date(resource.publishedAt);
        if (Number.isNaN(date.getTime())) {
            return resource.publishedAt;
        }
        return new Intl.DateTimeFormat('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
        }).format(date);
    }
    collectionFor(path, type, category) {
        if (type || category) {
            const label = titleCase(type ?? category ?? 'Resources');
            return {
                eyebrow: label,
                title: `${label} for nonprofit fundraising teams.`,
                lede: 'Focused Resource Center content for nonprofit teams evaluating, launching, and improving fundraising work.',
                query: {
                    ...(type ? { type } : {}),
                    ...(category ? { category } : {}),
                },
            };
        }
        const collections = {
            'resources/faqs': {
                eyebrow: 'FAQs',
                title: 'Frequently asked questions.',
                lede: 'Answers and guidance from the GiveAnywhere team.',
                query: { type: 'faq' },
            },
            articles: {
                eyebrow: 'Articles',
                title: 'Articles from the GiveAnywhere team.',
                lede: 'Perspective on AI-native fundraising, connected operations, donor engagement, and practical nonprofit execution.',
                query: { type: 'article' },
            },
            'resources/articles': {
                eyebrow: 'Articles',
                title: 'Articles from the GiveAnywhere team.',
                lede: 'Perspective on AI-native fundraising, connected operations, donor engagement, and practical nonprofit execution.',
                query: { type: 'article' },
            },
            blog: {
                eyebrow: 'Blog',
                title: 'Ideas for simpler nonprofit fundraising.',
                lede: 'Shorter updates, product thinking, and fundraising observations from the GiveAnywhere team.',
                query: { type: 'article', articleType: 'blog' },
            },
            newsletters: {
                eyebrow: 'Newsletters',
                title: 'GiveAnywhere newsletters and updates.',
                lede: 'Recurring fundraising guidance, nonprofit education, partner updates, and platform news.',
                query: { type: 'newsletter' },
            },
            'resources/newsletters': {
                eyebrow: 'Newsletters',
                title: 'GiveAnywhere newsletters and updates.',
                lede: 'Recurring fundraising guidance, nonprofit education, partner updates, and platform news.',
                query: { type: 'newsletter' },
            },
            guides: {
                eyebrow: 'Guides',
                title: 'Guides and playbooks for nonprofit teams.',
                lede: 'Practical learning content for launching campaigns, improving outreach, and using GiveAnywhere with confidence.',
                query: { type: 'guide' },
            },
            'resources/guides': {
                eyebrow: 'Guides',
                title: 'Guides and playbooks for nonprofit teams.',
                lede: 'Practical learning content for launching campaigns, improving outreach, and using GiveAnywhere with confidence.',
                query: { type: 'guide' },
            },
            'resources/fundraising-tips': {
                eyebrow: 'Fundraising Tips',
                title: 'Fundraising tips for nonprofit teams.',
                lede: 'Practical ideas for improving reach, participation, follow-up, and campaign momentum.',
                query: { type: 'fundraising-tip' },
            },
            'resources/ai-fundraising': {
                eyebrow: 'Guided Fundraising',
                title: 'Helpful fundraising guidance, explained in plain language.',
                lede: 'How GiveAnywhere helps teams move from a fundraising objective to a recommended, reviewable path forward.',
                query: { type: 'ai-fundraising' },
            },
            'resources/product-updates': {
                eyebrow: 'Product Updates',
                title: 'GiveAnywhere product updates.',
                lede: 'What is new across campaigns, supporters, outreach, payments, reporting, and platform operations.',
                query: { type: 'product-update' },
            },
            'resources/webinars': {
                eyebrow: 'Webinars',
                title: 'Webinars for nonprofit teams and partners.',
                lede: 'Educational sessions for learning modern fundraising workflows, partner enablement, and GiveAnywhere best practices.',
                query: { type: 'webinar' },
            },
            'resources/case-studies': {
                eyebrow: 'Case Studies',
                title: 'Nonprofit stories and campaign lessons.',
                lede: 'Verified examples and practical lessons from teams using GiveAnywhere to simplify fundraising work.',
                query: { type: 'case-study' },
            },
            'resources/partner-resources': {
                eyebrow: 'Partner Resources',
                title: 'Resources for GiveAnywhere partners.',
                lede: 'Materials for referral, solution, community, and association partners supporting nonprofit customers.',
                query: { type: 'partner-resource' },
            },
            resources: {
                eyebrow: 'Resources',
                title: 'Resource Center for nonprofit fundraising teams.',
                lede: 'Articles, guides, newsletters, case studies, webinars, and fundraising playbooks from the GiveAnywhere team.',
                query: {},
            },
        };
        return collections[path] ?? collections['resources'];
    }
    static ɵfac = function ResourcesPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ResourcesPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ResourcesPage, selectors: [["app-resources-page"]], decls: 2, vars: 3, consts: [["search", ""], ["category", ""], ["articleType", ""], ["sort", ""], ["content", ""], ["aria-live", "polite", 1, "page-hero", "compact"], ["role", "alert", 1, "page-hero", "compact"], ["ejs-button", "", "type", "button", 1, "button", "primary", 3, "click"], [1, "resource-detail", "page-hero", "compact"], [1, "page-hero", "compact", "resource-empty"], ["routerLink", "/resources", 1, "inline-link", 3, "queryParams"], [1, "eyebrow"], [1, "lede"], ["loading", "eager", 3, "src", "alt"], [1, "resource-detail-meta"], ["controls", "", "playsinline", "", "preload", "metadata", 2, "width", "100%", "max-height", "70vh", 3, "src", "poster"], [1, "resource-body"], ["aria-label", "Resource files", 1, "hero-actions"], ["aria-label", "Resource topics", 1, "resource-tags"], ["target", "_blank", "rel", "noopener noreferrer", 1, "button", "primary", 3, "href"], ["target", "_blank", "rel", "noopener noreferrer", 1, "button", "secondary", 3, "href"], ["routerLink", "/resources", 1, "button", "primary", 3, "queryParams"], [1, "page-hero", "compact", "resource-hub-hero"], ["routerLink", "/resources", 1, "inline-link", "resource-back-link", 3, "queryParams"], [1, "hero-actions"], ["routerLink", "/resources", "fragment", "resource-results", 1, "button", "primary", 3, "queryParams"], ["routerLink", "/resources/guides", 1, "button", "secondary", 3, "queryParams"], [1, "section-block", "resource-featured"], ["id", "resource-results", 1, "section-block", "resource-filters", 3, "submit"], ["type", "search", "name", "q", "maxlength", "200", "placeholder", "Search articles and guides", 3, "value"], ["name", "category", 3, "ngModel"], ["value", ""], [3, "value"], ["name", "article_type", 3, "ngModel"], ["value", "article"], ["value", "blog"], ["name", "sort_by", 3, "ngModel"], ["value", "article_type"], ["ejs-button", "", "type", "submit", 1, "button", "primary"], ["aria-label", "Browse resources by type", 1, "section-block", "resource-browse-types"], [3, "routerLink", "queryParams"], [1, "section-block"], ["aria-labelledby", "resource-faq-title", 1, "section-block", "resource-faqs"], [1, "section-heading"], [1, "resource-grid"], ["aria-hidden", "true", 1, "resource-image-placeholder"], [1, "resource-content-type"], ["appResourceSummary", ""], [1, "resource-summary-text"], [1, "inline-link", 3, "routerLink", "queryParams"], [1, "bi", "bi-book"], ["target", "_blank", "rel", "noopener noreferrer", 1, "inline-link", 3, "href"], [1, "resource-empty-card"], ["loading", "lazy", 3, "src", "alt"], ["id", "resource-faq-title"], ["expandMode", "Single"], ["routerLink", "/resources/faqs", 1, "inline-link", 3, "queryParams"], [3, "header"], ["routerLink", "/contact", 3, "queryParams"]], template: function ResourcesPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵconditionalCreate(0, ResourcesPage_Conditional_0_Template, 4, 1);
            i0.ɵɵpipe(1, "async");
        } if (rf & 2) {
            let tmp_0_0;
            i0.ɵɵconditional((tmp_0_0 = i0.ɵɵpipeBind1(1, 1, ctx.vm$)) ? 0 : -1, tmp_0_0);
        } }, dependencies: [RouterLink,
            FormsModule, i1.ɵNgNoValidate, i1.NgSelectOption, i1.ɵNgSelectMultipleOption, i1.SelectControlValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.NgModel, i1.NgForm, ResourceSummaryDirective,
            AccordionModule, i2.AccordionComponent, i2.AccordionItemDirective, i2.AccordionItemsDirective, ButtonModule, i3.ButtonComponent, AsyncPipe], styles: [".resource-filters[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  align-items: end;\n}\n.resource-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.5rem;\n  flex: 1 1 160px;\n}\n.resource-filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.resource-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  font: inherit;\n  padding: 0.75rem;\n  width: 100%;\n  min-width: 0;\n  border: 1px solid #cbd5e1;\n  border-radius: 0.5rem;\n  background: white;\n  color: #172b4d;\n}\n.resource-body[_ngcontent-%COMP%] {\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ResourcesPage, [{
        type: Component,
        args: [{ selector: 'app-resources-page', imports: [
                    AsyncPipe,
                    RouterLink,
                    FormsModule,
                    ResourceSummaryDirective,
                    AccordionModule,
                    ButtonModule,
                ], template: "@if (vm$ | async; as vm) {\n  @switch (vm.mode) {\n    @case ('loading') {\n      <section class=\"page-hero compact\" aria-live=\"polite\">\n        <h1>Resource Center</h1>\n        <p>Loading resources\u2026</p>\n      </section>\n    }\n    @case ('error') {\n      <section class=\"page-hero compact\" role=\"alert\">\n        <h1>We couldn\u2019t load the resources.</h1>\n        <p>Please try again in a moment.</p>\n        <button ejs-button type=\"button\" class=\"button primary\" (click)=\"retry()\">Try again</button>\n      </section>\n    }\n    @case ('detail') {\n      @if (vm.resource; as resource) {\n        <article class=\"resource-detail page-hero compact\">\n          <a routerLink=\"/resources\" [queryParams]=\"query.queryParams()\" class=\"inline-link\"\n            >Back to Resource Center</a\n          >\n          <p class=\"eyebrow\">{{ resource.category }}</p>\n          <h1>{{ resource.title }}</h1>\n          <p class=\"lede\">{{ resource.summary }}</p>\n\n          @if (imageFor(resource); as image) {\n            <img [src]=\"image\" [alt]=\"resource.title\" loading=\"eager\" />\n          }\n\n          <div class=\"resource-detail-meta\">\n            <span>{{ dateFor(resource) }}</span>\n            <span>By {{ resource.author }}</span>\n          </div>\n\n          @if (resource.videoUrl) {\n            <video\n              controls\n              playsinline\n              preload=\"metadata\"\n              [src]=\"resource.videoUrl\"\n              [poster]=\"resource.heroImageUrl\"\n              [attr.aria-label]=\"resource.title\"\n              style=\"width: 100%; max-height: 70vh\"\n            >\n              Your browser does not support video playback.\n            </video>\n          }\n          @if (resource.type === 'external') {\n            @if (resource.externalUrl) {\n              <a\n                [href]=\"resource.externalUrl\"\n                target=\"_blank\"\n                rel=\"noopener noreferrer\"\n                class=\"button primary\"\n                >Read article on publisher's website \u2197</a\n              >\n            } @else {\n              <p>Article link unavailable.</p>\n            }\n          }\n          <p class=\"resource-body\">{{ resource.body }}</p>\n\n          @if (resource.htmlUrl || resource.pdfUrl) {\n            <div class=\"hero-actions\" aria-label=\"Resource files\">\n              @if (resource.htmlUrl) {\n                <a\n                  [href]=\"resource.htmlUrl\"\n                  target=\"_blank\"\n                  rel=\"noopener noreferrer\"\n                  class=\"button primary\"\n                  >Read full newsletter</a\n                >\n              }\n              @if (resource.pdfUrl) {\n                <a\n                  [href]=\"resource.pdfUrl\"\n                  target=\"_blank\"\n                  rel=\"noopener noreferrer\"\n                  class=\"button secondary\"\n                  >Open PDF</a\n                >\n              }\n            </div>\n          }\n\n          @if (resource.tags.length > 0) {\n            <div class=\"resource-tags\" aria-label=\"Resource topics\">\n              @for (tag of resource.tags; track tag) {\n                <span>{{ tag }}</span>\n              }\n            </div>\n          }\n        </article>\n      } @else {\n        <section class=\"page-hero compact resource-empty\">\n          <p class=\"eyebrow\">Resource Center</p>\n          <h1>We could not find that resource.</h1>\n          <p class=\"lede\">\n            Explore the Resource Center for current articles, guides, newsletters, and fundraising\n            education.\n          </p>\n          <a routerLink=\"/resources\" [queryParams]=\"query.queryParams()\" class=\"button primary\"\n            >View Resources</a\n          >\n        </section>\n      }\n    }\n    @case ('list') {\n      <section class=\"page-hero compact resource-hub-hero\">\n        @if (vm.collection.query.type) {\n          <a routerLink=\"/resources\" [queryParams]=\"query.merge({ q: null, category: null, article_type: null, sort_by: null, type: null })\" class=\"inline-link resource-back-link\">\u2190 Back to Resource Center</a>\n        }\n        <p class=\"eyebrow\">{{ vm.collection.eyebrow }}</p>\n        <h1>{{ vm.collection.title }}</h1>\n        <p class=\"lede\">{{ vm.collection.lede }}</p>\n        <div class=\"hero-actions\">\n          <a\n            routerLink=\"/resources\"\n            [queryParams]=\"query.queryParams()\"\n            fragment=\"resource-results\"\n            class=\"button primary\"\n            >Browse all resources</a\n          >\n          <a\n            routerLink=\"/resources/guides\"\n            [queryParams]=\"query.queryParams()\"\n            class=\"button secondary\"\n            >View Guides</a\n          >\n        </div>\n      </section>\n\n      @if (vm.featured.length > 0 && vm.collection.query.type !== 'faq') {\n        <section class=\"section-block resource-featured\">\n          <div class=\"section-heading\">\n            <p class=\"eyebrow\">Start here</p>\n            <h2>Practical guidance for your next fundraiser.</h2>\n          </div>\n          <div class=\"resource-grid\">\n            @for (resource of vm.featured; track resource.id) {\n              <article>\n                @if (imageFor(resource); as image) {\n                  <img [src]=\"image\" [alt]=\"resource.title\" loading=\"eager\" />\n                } @else {\n                  <div class=\"resource-image-placeholder\" aria-hidden=\"true\"><i class=\"bi bi-book\"></i></div>\n                }\n                <small class=\"resource-content-type\">{{ resourceTypeLabel(resource) }}</small>\n                <span\n                  >{{ categoryName(resource.category, vm.categories) }} \u00B7\n                  {{ dateFor(resource) }}</span\n                >\n                <h3>{{ resource.title }}</h3>\n                <p appResourceSummary>\n                  <span class=\"resource-summary-text\">{{ resource.summary }}</span>\n                </p>\n                @if (resource.type === 'external') {\n                  @if (resource.externalUrl) {\n                    <a\n                      [href]=\"resource.externalUrl\"\n                      target=\"_blank\"\n                      rel=\"noopener noreferrer\"\n                      class=\"inline-link\"\n                      [attr.aria-label]=\"'Read ' + resource.title + ' (opens in a new tab)'\"\n                      >Read more \u2197</a\n                    >\n                  } @else {\n                    <span>Article link unavailable</span>\n                  }\n                } @else {\n                  <a\n                    [routerLink]=\"['/resources/read', resource.id, resource.slug]\"\n                    [queryParams]=\"query.queryParams()\"\n                    class=\"inline-link\"\n                    >Read more</a\n                  >\n                }\n              </article>\n            }\n          </div>\n        </section>\n      }\n      <form\n        id=\"resource-results\"\n        class=\"section-block resource-filters\"\n        (submit)=\"applyFilters($event, search.value, category.value, articleType.value, sort.value)\"\n      >\n        <label\n          >Search resources<input\n            #search\n            type=\"search\"\n            name=\"q\"\n            maxlength=\"200\"\n            [value]=\"vm.collection.query.q || ''\"\n            placeholder=\"Search articles and guides\"\n        /></label>\n        <label\n          >Category<select #category name=\"category\" [ngModel]=\"vm.collection.query.category || ''\">\n            <option value=\"\">All categories</option>\n            @for (item of vm.categories; track item.id) {\n              <option [value]=\"item.id\">{{ item.name }}</option>\n            }\n          </select></label\n        >\n        <label\n          >Article type<select\n            #articleType\n            name=\"article_type\"\n            [ngModel]=\"vm.collection.query.articleType || ''\"\n          >\n            <option value=\"\">All types</option>\n            <option value=\"article\">Articles</option>\n            <option value=\"blog\">Blog posts</option>\n          </select></label\n        >\n        <label\n          >Sort<select #sort name=\"sort_by\" [ngModel]=\"vm.collection.query.sortBy || ''\">\n            <option value=\"\">Featured and newest</option>\n            <option value=\"article_type\">Article type</option>\n          </select></label\n        >\n        <button ejs-button type=\"submit\" class=\"button primary\">Apply</button>\n      </form>\n\n      <nav class=\"section-block resource-browse-types\" aria-label=\"Browse resources by type\">\n        @for (lane of lanes; track lane.label) {\n          <a [routerLink]=\"lane.path\" [queryParams]=\"laneParams(lane)\">{{ lane.label }}</a>\n        }\n      </nav>\n\n      @if (vm.collection.query.type !== 'faq') {\n        <section class=\"section-block\">\n          <div class=\"section-heading\">\n            <p class=\"eyebrow\">Published by GiveAnywhere</p>\n            <h2>\n              {{\n                vm.collection.eyebrow === 'Resources'\n                  ? 'Articles, guides, newsletters, and learning content.'\n                  : vm.collection.eyebrow\n              }}\n            </h2>\n            <p>\n              Browse practical content for planning campaigns, strengthening outreach, and helping\n              each fundraiser improve.\n            </p>\n          </div>\n          <div class=\"resource-grid\">\n            @for (resource of vm.resources; track resource.id) {\n              <article>\n                @if (imageFor(resource); as image) {\n                  <img [src]=\"image\" [alt]=\"resource.title\" loading=\"lazy\" />\n                }\n                <span\n                  >{{ categoryName(resource.category, vm.categories) }} \u00B7\n                  {{ dateFor(resource) }}</span\n                >\n                <h3>{{ resource.title }}</h3>\n                <p appResourceSummary>\n                  <span class=\"resource-summary-text\">{{ resource.summary }}</span>\n                </p>\n                <small>By {{ resource.author }}</small>\n                @if (resource.type === 'external') {\n                  @if (resource.externalUrl) {\n                    <a\n                      [href]=\"resource.externalUrl\"\n                      target=\"_blank\"\n                      rel=\"noopener noreferrer\"\n                      class=\"inline-link\"\n                      [attr.aria-label]=\"'Read ' + resource.title + ' (opens in a new tab)'\"\n                      >Read more \u2197</a\n                    >\n                  } @else {\n                    <span>Article link unavailable</span>\n                  }\n                } @else {\n                  <a\n                    [routerLink]=\"['/resources/read', resource.id, resource.slug]\"\n                    [queryParams]=\"query.queryParams()\"\n                    class=\"inline-link\"\n                    >Read more</a\n                  >\n                }\n              </article>\n            } @empty {\n              <article class=\"resource-empty-card\">\n                <span>Resource Center</span>\n                <h3>No resources to show.</h3>\n                <p>Try another search or category, or check back soon for new resources.</p>\n              </article>\n            }\n          </div>\n        </section>\n      }\n\n      @if (vm.faqs.length > 0 || vm.collection.query.type === 'faq') {\n        <section class=\"section-block resource-faqs\" aria-labelledby=\"resource-faq-title\">\n          <div class=\"section-heading\">\n            <h2 id=\"resource-faq-title\">Frequently asked questions</h2>\n          </div>\n          @if (vm.faqs.length > 0) {\n            <ejs-accordion expandMode=\"Single\"\n              ><e-accordionitems>\n                @for (faq of vm.faqs; track faq.id) {\n                  <e-accordionitem [header]=\"faq.title\"\n                    ><ng-template #content>\n                      <p class=\"resource-body\">{{ faq.body || faq.summary }}</p>\n                      <a\n                        [routerLink]=\"['/resources/read', faq.id, faq.slug]\"\n                        [queryParams]=\"query.queryParams()\"\n                        >Read full answer</a\n                      >\n                    </ng-template></e-accordionitem\n                  >\n                }\n              </e-accordionitems></ejs-accordion\n            >\n          } @else {\n            <p>No matching questions yet. Try another search or contact our team for help.</p>\n            <a routerLink=\"/contact\" [queryParams]=\"query.queryParams()\">Contact our team</a>\n          }\n          @if (vm.collection.query.type !== 'faq') {\n            <a routerLink=\"/resources/faqs\" [queryParams]=\"query.queryParams()\" class=\"inline-link\"\n              >View all FAQs \u2192</a\n            >\n          }\n        </section>\n      }\n    }\n  }\n}\n", styles: [".resource-filters {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  align-items: end;\n}\n.resource-filters label {\n  display: grid;\n  gap: 0.5rem;\n  flex: 1 1 160px;\n}\n.resource-filters input,\n.resource-filters select {\n  font: inherit;\n  padding: 0.75rem;\n  width: 100%;\n  min-width: 0;\n  border: 1px solid #cbd5e1;\n  border-radius: 0.5rem;\n  background: white;\n  color: #172b4d;\n}\n.resource-body {\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ResourcesPage, { className: "ResourcesPage", filePath: "src/app/features/resources/resources.page.ts", lineNumber: 64 }); })();
function titleCase(value) {
    return value
        .replace(/-/g, ' ')
        .split(/\s+/)
        .filter(Boolean)
        .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
        .join(' ');
}
