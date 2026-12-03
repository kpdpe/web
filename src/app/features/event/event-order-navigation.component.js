import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
const _c0 = a0 => ({ eventid: a0 });
const _c1 = () => ({});
export class EventOrderNavigationComponent {
    ticketActive = false;
    eventId = '';
    static ɵfac = function EventOrderNavigationComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || EventOrderNavigationComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: EventOrderNavigationComponent, selectors: [["app-event-order-navigation"]], inputs: { ticketActive: "ticketActive", eventId: "eventId" }, decls: 10, vars: 6, consts: [[1, "web-menu-section-heading"], ["ejs-button", "", "routerLink", "/event/orders", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/new-order.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "routerLink", "/event/sponsorshiporders", "routerLinkActive", "active", "ariaCurrentWhenActive", "page", "title", "Sponsorship Package Orders", 1, "web-campaign-menu-item", 3, "queryParams"], ["src", "/assets/images/new-ui-image/sponsorship.png", "alt", "", "aria-hidden", "true"]], template: function EventOrderNavigationComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0);
            i0.ɵɵtext(1, "Order");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(2, "a", 1);
            i0.ɵɵelement(3, "img", 2);
            i0.ɵɵelementStart(4, "span");
            i0.ɵɵtext(5, "Event Ticket");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(6, "a", 3);
            i0.ɵɵelement(7, "img", 4);
            i0.ɵɵelementStart(8, "span");
            i0.ɵɵtext(9, "Sponsorship Package");
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("active", ctx.ticketActive);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("queryParams", ctx.eventId ? i0.ɵɵpureFunction1(3, _c0, ctx.eventId) : i0.ɵɵpureFunction0(5, _c1));
        } }, dependencies: [RouterLink, RouterLinkActive, ButtonModule, i1.ButtonComponent], styles: ["[_nghost-%COMP%] {\n  display: contents;\n}\n.web-campaign-menu-item[_ngcontent-%COMP%] {\n  text-transform: none;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(EventOrderNavigationComponent, [{
        type: Component,
        args: [{ selector: 'app-event-order-navigation', imports: [RouterLink, RouterLinkActive, ButtonModule], template: "<div class=\"web-menu-section-heading\">Order</div>\n<a\n  ejs-button\n  class=\"web-campaign-menu-item\"\n  [class.active]=\"ticketActive\"\n  routerLink=\"/event/orders\"\n  ><img src=\"/assets/images/new-ui-image/new-order.png\" alt=\"\" aria-hidden=\"true\" /><span\n    >Event Ticket</span\n  ></a\n>\n<a ejs-button class=\"web-campaign-menu-item\" routerLink=\"/event/sponsorshiporders\"\n  [queryParams]=\"eventId ? { eventid: eventId } : {}\"\n  routerLinkActive=\"active\" ariaCurrentWhenActive=\"page\"\n  title=\"Sponsorship Package Orders\"\n  ><img src=\"/assets/images/new-ui-image/sponsorship.png\" alt=\"\" aria-hidden=\"true\" /><span\n    >Sponsorship Package</span\n  ></a\n>\n", styles: [":host {\n  display: contents;\n}\n.web-campaign-menu-item {\n  text-transform: none;\n}\n"] }]
    }], null, { ticketActive: [{
            type: Input
        }], eventId: [{
            type: Input
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(EventOrderNavigationComponent, { className: "EventOrderNavigationComponent", filePath: "src/app/features/event/event-order-navigation.component.ts", lineNumber: 10 }); })();
