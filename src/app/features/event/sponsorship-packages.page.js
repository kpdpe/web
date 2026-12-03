import { SponsorshipService } from '../../shared/sponsorship/sponsorship.service';
import { filterPackageEvents } from '../../shared/sponsorship/package-event-filter';
import { EventWorkspaceBannerComponent } from './event-workspace-banner.component';
import { EventOrderNavigationComponent } from './event-order-navigation.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { EventService, arrayFromApi, objectFromApi } from './event.service';
import { SponsorshipPackagesComponent } from '../../shared/sponsorship/sponsorship-packages.component';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-dropdowns";
import * as i2 from "@syncfusion/ej2-angular-buttons";
const _c0 = a0 => ["/event", a0, "tickettypes"];
const _c1 = () => ({ text: "name", value: "event_id" });
function SponsorshipPackagesPage_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 28);
    i0.ɵɵlistener("click", function SponsorshipPackagesPage_Conditional_6_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r3); i0.ɵɵnextContext(); const packageEditor_r2 = i0.ɵɵreference(42); return i0.ɵɵresetView(packageEditor_r2.cancel()); });
    i0.ɵɵtext(1, " Go Back ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵnextContext();
    const packageEditor_r2 = i0.ɵɵreference(42);
    i0.ɵɵproperty("disabled", packageEditor_r2.busy());
} }
function SponsorshipPackagesPage_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 8);
    i0.ɵɵtext(1, "Go Back");
    i0.ɵɵelementEnd();
} }
function SponsorshipPackagesPage_Conditional_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 16);
    i0.ɵɵelement(1, "img", 29);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3, "Ticket Types");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r3 = i0.ɵɵnextContext();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c0, ctx_r3.eventId()));
} }
function SponsorshipPackagesPage_Conditional_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 26);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r3.error());
} }
function SponsorshipPackagesPage_ng_template_39_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 30)(1, "label", 31);
    i0.ɵɵtext(2, "Event");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ejs-dropdownlist", 32);
    i0.ɵɵlistener("change", function SponsorshipPackagesPage_ng_template_39_Template_ejs_dropdownlist_change_3_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r3 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r3.selectEvent($event.value)); });
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r3 = i0.ɵɵnextContext();
    const packageEditor_r2 = i0.ɵɵreference(42);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r3.events())("fields", i0.ɵɵpureFunction0(6, _c1))("value", ctx_r3.eventId())("enabled", !packageEditor_r2.busy())("zIndex", 1100)("allowFiltering", true);
} }
export class SponsorshipPackagesPage {
    route = inject(ActivatedRoute);
    service = inject(EventService);
    sponsorship = inject(SponsorshipService);
    sessions = inject(AuthSessionService);
    eventId = signal(this.route.snapshot.queryParamMap.get('eventid') ||
        this.route.snapshot.queryParamMap.get('event_id') ||
        '', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "eventId" }] : /* istanbul ignore next */ []));
    events = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "events" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    packageId = this.route.snapshot.paramMap.get('package_id') || '';
    initialAdd = this.route.snapshot.routeConfig?.path?.endsWith('/add') === true;
    constructor() {
        const session = this.sessions.session();
        const org = organizationIdFor(session);
        if (!org) {
            this.error.set('No organization context is available.');
            return;
        }
        this.service.getOrganizationEvents(org).subscribe({
            next: (r) => this.events.set(filterPackageEvents(arrayFromApi(r, 'events', 'ticket_events'), 'event')),
            error: () => this.error.set('Unable to load events.'),
        });
        const packageId = this.route.snapshot.paramMap.get('package_id');
        if (packageId)
            this.sponsorship.getOrganizationSponsorshipPackage(org, packageId).subscribe({
                next: (r) => {
                    const pkg = objectFromApi(r, 'sponsorship_package');
                    if (pkg.event_id)
                        this.eventId.set(pkg.event_id);
                },
                error: () => this.error.set('Unable to load sponsorship package.'),
            });
    }
    selectEvent(value) {
        if (typeof value === 'string')
            this.eventId.set(value);
    }
    static ɵfac = function SponsorshipPackagesPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SponsorshipPackagesPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SponsorshipPackagesPage, selectors: [["app-sponsorship-packages-page"]], decls: 43, vars: 12, consts: [["eventSelector", ""], ["packageEditor", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "event-admin-page"], [3, "managePackages", "sponsorship", "eventId", "editing", "packageId"], [1, "terms-sections-list"], [1, "container-new"], [1, "package-page-actions"], ["ejs-button", "", "type", "button", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "package-back-button", 3, "disabled"], ["ejs-button", "", "routerLink", "/event", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "package-back-button"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["aria-label", "Event sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "event-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "routerLink", "/event", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/event-sideimage.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "routerLink", "/event/sponsorshippackages", "aria-current", "page", 1, "web-campaign-menu-item", "active"], ["aria-hidden", "true", 1, "bi", "bi-heart-fill", "event-packages-tab-icon"], ["ejs-button", "", 1, "web-campaign-menu-item", 3, "routerLink"], ["ejs-button", "", "routerLink", "/event/attributes", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/ticket-attr-image.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "routerLink", "/event/pricecategory", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/price-cat-image.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "routerLink", "/event/promocodes", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/coupon.png", "alt", "", "aria-hidden", "true"], [3, "eventId"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "profile-settings"], ["role", "alert"], [3, "eventId", "initialPackageId", "initialAdd", "eventSelector"], ["ejs-button", "", "type", "button", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "package-back-button", 3, "click", "disabled"], ["src", "/assets/images/new-ui-image/ticket-types.png", "alt", "", "aria-hidden", "true"], [1, "package-event-selector"], ["for", "package-event"], ["id", "package-event", "placeholder", "Select an event", "popupHeight", "300px", 3, "change", "dataSource", "fields", "value", "enabled", "zIndex", "allowFiltering"]], template: function SponsorshipPackagesPage_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 2)(2, "app-event-workspace-banner", 3);
            i0.ɵɵlistener("managePackages", function SponsorshipPackagesPage_Template_app_event_workspace_banner_managePackages_2_listener($event) { i0.ɵɵrestoreView(_r1); const packageEditor_r2 = i0.ɵɵreference(42); $event.preventDefault(); return i0.ɵɵresetView(packageEditor_r2.cancel()); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "section", 4)(4, "article", 5)(5, "div", 6);
            i0.ɵɵconditionalCreate(6, SponsorshipPackagesPage_Conditional_6_Template, 2, 1, "button", 7)(7, SponsorshipPackagesPage_Conditional_7_Template, 2, 0, "a", 8);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "div", 9)(9, "aside", 10)(10, "div", 11);
            i0.ɵɵtext(11, "Event");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "a", 12);
            i0.ɵɵelement(13, "img", 13);
            i0.ɵɵelementStart(14, "span");
            i0.ɵɵtext(15, "Events");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "a", 14);
            i0.ɵɵelement(17, "i", 15);
            i0.ɵɵelementStart(18, "span");
            i0.ɵɵtext(19, "Sponsorships");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(20, "div", 11);
            i0.ɵɵtext(21, "Ticketing");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(22, SponsorshipPackagesPage_Conditional_22_Template, 4, 3, "a", 16);
            i0.ɵɵelementStart(23, "a", 17);
            i0.ɵɵelement(24, "img", 18);
            i0.ɵɵelementStart(25, "span");
            i0.ɵɵtext(26, "Attributes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(27, "a", 19);
            i0.ɵɵelement(28, "img", 20);
            i0.ɵɵelementStart(29, "span");
            i0.ɵɵtext(30, "Price Categories");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(31, "a", 21);
            i0.ɵɵelement(32, "img", 22);
            i0.ɵɵelementStart(33, "span");
            i0.ɵɵtext(34, "Promo Codes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(35, "app-event-order-navigation", 23);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(36, "section", 24)(37, "div", 25);
            i0.ɵɵconditionalCreate(38, SponsorshipPackagesPage_Conditional_38_Template, 2, 1, "p", 26);
            i0.ɵɵtemplate(39, SponsorshipPackagesPage_ng_template_39_Template, 4, 7, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelement(41, "app-sponsorship-packages", 27, 1);
            i0.ɵɵelementEnd()()()()()();
        } if (rf & 2) {
            const eventSelector_r6 = i0.ɵɵreference(40);
            const packageEditor_r2 = i0.ɵɵreference(42);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("sponsorship", true)("eventId", ctx.eventId())("editing", packageEditor_r2.editing())("packageId", packageEditor_r2.packageId);
            i0.ɵɵadvance(4);
            i0.ɵɵconditional(packageEditor_r2.editing() ? 6 : 7);
            i0.ɵɵadvance(16);
            i0.ɵɵconditional(ctx.eventId() ? 22 : -1);
            i0.ɵɵadvance(13);
            i0.ɵɵproperty("eventId", ctx.eventId());
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.error() ? 38 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("eventId", ctx.eventId())("initialPackageId", ctx.packageId)("initialAdd", ctx.initialAdd)("eventSelector", eventSelector_r6);
        } }, dependencies: [EventWorkspaceBannerComponent,
            EventOrderNavigationComponent,
            AccountWorkspaceHeaderComponent,
            SponsorshipPackagesComponent,
            RouterLink,
            DropDownListModule, i1.DropDownListComponent, ButtonModule, i2.ButtonComponent], styles: [".web-campaign-menu-item[_ngcontent-%COMP%] {\n  text-transform: none;\n}\n.package-page-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  padding: 24px 0 28px;\n}\n.package-page-actions[_ngcontent-%COMP%]   .package-back-button[_ngcontent-%COMP%] {\n  background: #f2f2f2;\n  color: #070b1c;\n  border: 1px solid #070b1c;\n  border-radius: 6px;\n  box-shadow: none;\n  text-transform: none;\n  padding: 8px 18px;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SponsorshipPackagesPage, [{
        type: Component,
        args: [{ selector: 'app-sponsorship-packages-page', imports: [
                    EventWorkspaceBannerComponent,
                    EventOrderNavigationComponent,
                    AccountWorkspaceHeaderComponent,
                    SponsorshipPackagesComponent,
                    RouterLink,
                    DropDownListModule,
                    ButtonModule,
                ], template: "<app-account-workspace-header />\n<main class=\"inside-body-content campaign-admin web-campaign-page event-admin-page\">\n  <app-event-workspace-banner\n    [sponsorship]=\"true\"\n    [eventId]=\"eventId()\"\n    [editing]=\"packageEditor.editing()\"\n    [packageId]=\"packageEditor.packageId\"\n    (managePackages)=\"$event.preventDefault(); packageEditor.cancel()\"\n  />\n  <section class=\"terms-sections-list\">\n    <article class=\"container-new\">\n      <div class=\"package-page-actions\">\n        @if (packageEditor.editing()) {\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"ga-back-button btn custom-btn lightBtn package-back-button\"\n            [disabled]=\"packageEditor.busy()\"\n            (click)=\"packageEditor.cancel()\"\n          >\n            Go Back\n          </button>\n        } @else {\n          <a\n            ejs-button\n            routerLink=\"/event\"\n            class=\"ga-back-button btn custom-btn lightBtn package-back-button\"\n            >Go Back</a\n          >\n        }\n      </div>\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu event-sidebar\"\n          aria-label=\"Event sections\"\n        >\n          <div class=\"web-menu-section-heading\">Event</div>\n          <a ejs-button routerLink=\"/event\" class=\"web-campaign-menu-item\"\n            ><img\n              src=\"/assets/images/new-ui-image/event-sideimage.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Events</span></a\n          >\n          <a\n            ejs-button\n            routerLink=\"/event/sponsorshippackages\"\n            class=\"web-campaign-menu-item active\"\n            aria-current=\"page\"\n            ><i class=\"bi bi-heart-fill event-packages-tab-icon\" aria-hidden=\"true\"></i\n            ><span>Sponsorships</span></a\n          >\n          <div class=\"web-menu-section-heading\">Ticketing</div>\n          @if (eventId()) {\n            <a\n              ejs-button\n              [routerLink]=\"['/event', eventId(), 'tickettypes']\"\n              class=\"web-campaign-menu-item\"\n            >\n              <img src=\"/assets/images/new-ui-image/ticket-types.png\" alt=\"\" aria-hidden=\"true\" />\n              <span>Ticket Types</span>\n            </a>\n          }\n          <a ejs-button routerLink=\"/event/attributes\" class=\"web-campaign-menu-item\">\n            <img\n              src=\"/assets/images/new-ui-image/ticket-attr-image.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            />\n            <span>Attributes</span>\n          </a>\n          <a ejs-button routerLink=\"/event/pricecategory\" class=\"web-campaign-menu-item\">\n            <img src=\"/assets/images/new-ui-image/price-cat-image.png\" alt=\"\" aria-hidden=\"true\" />\n            <span>Price Categories</span>\n          </a>\n          <a ejs-button routerLink=\"/event/promocodes\" class=\"web-campaign-menu-item\">\n            <img src=\"/assets/images/new-ui-image/coupon.png\" alt=\"\" aria-hidden=\"true\" />\n            <span>Promo Codes</span>\n          </a>\n          <app-event-order-navigation [eventId]=\"eventId()\" />\n        </aside>\n        <section class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"profile-settings\">\n            @if (error()) {\n              <p role=\"alert\">{{ error() }}</p>\n            }\n            <ng-template #eventSelector>\n              <div class=\"package-event-selector\">\n                <label for=\"package-event\">Event</label\n                ><ejs-dropdownlist\n                  id=\"package-event\"\n                  [dataSource]=\"events()\"\n                  [fields]=\"{ text: 'name', value: 'event_id' }\"\n                  [value]=\"eventId()\"\n                  (change)=\"selectEvent($event.value)\"\n                  [enabled]=\"!packageEditor.busy()\"\n                  placeholder=\"Select an event\"\n                  popupHeight=\"300px\"\n                  [zIndex]=\"1100\"\n                  [allowFiltering]=\"true\"\n                />\n              </div>\n            </ng-template>\n            <app-sponsorship-packages\n              #packageEditor\n              [eventId]=\"eventId()\"\n              [initialPackageId]=\"packageId\"\n              [initialAdd]=\"initialAdd\"\n              [eventSelector]=\"eventSelector\"\n            />\n          </div>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n", styles: [".web-campaign-menu-item {\n  text-transform: none;\n}\n.package-page-actions {\n  display: flex;\n  justify-content: flex-end;\n  padding: 24px 0 28px;\n}\n.package-page-actions .package-back-button {\n  background: #f2f2f2;\n  color: #070b1c;\n  border: 1px solid #070b1c;\n  border-radius: 6px;\n  box-shadow: none;\n  text-transform: none;\n  padding: 8px 18px;\n}\n"] }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SponsorshipPackagesPage, { className: "SponsorshipPackagesPage", filePath: "src/app/features/event/sponsorship-packages.page.ts", lineNumber: 28 }); })();
