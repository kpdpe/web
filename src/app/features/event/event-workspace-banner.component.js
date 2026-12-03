import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
const _c0 = a0 => ["/event/edit", a0];
function EventWorkspaceBannerComponent_Conditional_14_Conditional_3_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "li", 9)(1, "a", 17);
    i0.ɵɵlistener("click", function EventWorkspaceBannerComponent_Conditional_14_Conditional_3_Conditional_0_Template_a_click_1_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.editEvent.emit()); });
    i0.ɵɵtext(2, "Edit Event");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c0, ctx_r1.eventId));
} }
function EventWorkspaceBannerComponent_Conditional_14_Conditional_3_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "li", 9)(1, "button", 18);
    i0.ɵɵlistener("click", function EventWorkspaceBannerComponent_Conditional_14_Conditional_3_Conditional_1_Template_button_click_1_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.managePackages.emit($event)); });
    i0.ɵɵtext(2, " Manage Sponsorship Packages ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(3, "li", 11);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.packageId ? "Edit" : "Add", " Sponsorship Package ");
} }
function EventWorkspaceBannerComponent_Conditional_14_Conditional_3_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li", 11);
    i0.ɵɵtext(1, " Manage Sponsorship Packages ");
    i0.ɵɵelementEnd();
} }
function EventWorkspaceBannerComponent_Conditional_14_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, EventWorkspaceBannerComponent_Conditional_14_Conditional_3_Conditional_0_Template, 3, 3, "li", 9);
    i0.ɵɵconditionalCreate(1, EventWorkspaceBannerComponent_Conditional_14_Conditional_3_Conditional_1_Template, 5, 1)(2, EventWorkspaceBannerComponent_Conditional_14_Conditional_3_Conditional_2_Template, 2, 0, "li", 11);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵconditional(ctx_r1.eventId ? 0 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.editing ? 1 : 2);
} }
function EventWorkspaceBannerComponent_Conditional_14_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li", 11);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.eventId ? "Edit" : "Add", " Event ");
} }
function EventWorkspaceBannerComponent_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li", 9)(1, "a", 16);
    i0.ɵɵtext(2, "Event Management");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(3, EventWorkspaceBannerComponent_Conditional_14_Conditional_3_Template, 3, 2)(4, EventWorkspaceBannerComponent_Conditional_14_Conditional_4_Template, 2, 1, "li", 11);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.sponsorship ? 3 : 4);
} }
function EventWorkspaceBannerComponent_Conditional_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li", 11);
    i0.ɵɵtext(1, "Event Management");
    i0.ɵɵelementEnd();
} }
export class EventWorkspaceBannerComponent {
    sponsorship = false;
    eventEditor = false;
    editing = false;
    eventId = '';
    packageId = '';
    editEvent = new EventEmitter();
    managePackages = new EventEmitter();
    static ɵfac = function EventWorkspaceBannerComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || EventWorkspaceBannerComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: EventWorkspaceBannerComponent, selectors: [["app-event-workspace-banner"]], inputs: { sponsorship: "sponsorship", eventEditor: "eventEditor", editing: "editing", eventId: "eventId", packageId: "packageId" }, outputs: { editEvent: "editEvent", managePackages: "managePackages" }, decls: 21, vars: 3, consts: [[1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/event/sideImg-event.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image", "event-guide-image"], ["module", "event"], ["routerLink", "/event"], [3, "click", "routerLink"], ["ejs-button", "", "type", "button", 3, "click"]], template: function EventWorkspaceBannerComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "article", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "h1", 5);
            i0.ɵɵtext(6);
            i0.ɵɵelementStart(7, "span", 6);
            i0.ɵɵtext(8);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(9, "nav", 7)(10, "ol", 8)(11, "li", 9)(12, "a", 10);
            i0.ɵɵtext(13, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(14, EventWorkspaceBannerComponent_Conditional_14_Template, 5, 1)(15, EventWorkspaceBannerComponent_Conditional_15_Template, 2, 0, "li", 11);
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(16, "div", 3)(17, "div", 12)(18, "div", 13);
            i0.ɵɵelement(19, "img", 14)(20, "app-module-guide", 15);
            i0.ɵɵelementEnd()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" ", ctx.sponsorship ? ctx.editing ? ctx.packageId ? "Edit" : "Add" : "Manage" : ctx.eventEditor ? ctx.eventId ? "Edit" : "Add" : "Event", " ");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.sponsorship ? ctx.editing ? "Sponsorship Package" : "Sponsorship Packages" : ctx.eventEditor ? "Event" : "Management");
            i0.ɵɵadvance(6);
            i0.ɵɵconditional(ctx.sponsorship || ctx.eventEditor ? 14 : 15);
        } }, dependencies: [ModuleGuideComponent, RouterLink, ButtonModule, i1.ButtonComponent], styles: [".breadcrumb[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 0;\n  box-shadow: none;\n  color: inherit;\n  font: inherit;\n  padding: 0;\n  text-transform: none;\n  white-space: normal;\n  text-align: left;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(EventWorkspaceBannerComponent, [{
        type: Component,
        args: [{ selector: 'app-event-workspace-banner', imports: [ModuleGuideComponent, RouterLink, ButtonModule], template: "<section class=\"features-hero-section purple-block-background\">\n  <article class=\"container-new topheader-feature-relative\">\n    <div class=\"row\">\n      <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n        <div class=\"features-content position-relative\">\n          <h1 class=\"banner-title mb-4 text-white\">\n            {{\n              sponsorship\n                ? editing\n                  ? packageId\n                    ? 'Edit'\n                    : 'Add'\n                  : 'Manage'\n                : eventEditor\n                  ? eventId\n                    ? 'Edit'\n                    : 'Add'\n                  : 'Event'\n            }}\n            <span class=\"light-text\">{{\n              sponsorship\n                ? editing\n                  ? 'Sponsorship Package'\n                  : 'Sponsorship Packages'\n                : eventEditor\n                  ? 'Event'\n                  : 'Management'\n            }}</span>\n          </h1>\n          <nav aria-label=\"breadcrumb\">\n            <ol class=\"breadcrumb breadcrumb-header\">\n              <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n              @if (sponsorship || eventEditor) {\n                <li class=\"breadcrumb-item\"><a routerLink=\"/event\">Event Management</a></li>\n                @if (sponsorship) {\n                  @if (eventId) {\n                    <li class=\"breadcrumb-item\">\n                      <a [routerLink]=\"['/event/edit', eventId]\" (click)=\"editEvent.emit()\"\n                        >Edit Event</a\n                      >\n                    </li>\n                  }\n                  @if (editing) {\n                    <li class=\"breadcrumb-item\">\n                      <button ejs-button type=\"button\" (click)=\"managePackages.emit($event)\">\n                        Manage Sponsorship Packages\n                      </button>\n                    </li>\n                    <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                      {{ packageId ? 'Edit' : 'Add' }} Sponsorship Package\n                    </li>\n                  } @else {\n                    <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                      Manage Sponsorship Packages\n                    </li>\n                  }\n                } @else {\n                  <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                    {{ eventId ? 'Edit' : 'Add' }} Event\n                  </li>\n                }\n              } @else {\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">Event Management</li>\n              }\n            </ol>\n          </nav>\n        </div>\n      </div>\n      <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n        <div class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\">\n          <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n            <img\n              src=\"/assets/event/sideImg-event.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n              class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image event-guide-image\"\n            />\n            <app-module-guide module=\"event\" />\n          </div>\n        </div>\n      </div>\n    </div>\n  </article>\n</section>\n", styles: [".breadcrumb button {\n  background: transparent;\n  border: 0;\n  box-shadow: none;\n  color: inherit;\n  font: inherit;\n  padding: 0;\n  text-transform: none;\n  white-space: normal;\n  text-align: left;\n}\n"] }]
    }], null, { sponsorship: [{
            type: Input
        }], eventEditor: [{
            type: Input
        }], editing: [{
            type: Input
        }], eventId: [{
            type: Input
        }], packageId: [{
            type: Input
        }], editEvent: [{
            type: Output
        }], managePackages: [{
            type: Output
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(EventWorkspaceBannerComponent, { className: "EventWorkspaceBannerComponent", filePath: "src/app/features/event/event-workspace-banner.component.ts", lineNumber: 11 }); })();
