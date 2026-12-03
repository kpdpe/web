import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
const _c0 = a0 => ["/store/edit", a0];
const _c1 = () => ["/store/add"];
const _c2 = a0 => ["/store", a0, "item", "add"];
const _c3 = () => ({ section: "import" });
const _c4 = a0 => ["/store/inventory", a0];
const _c5 = () => ({ section: "downloads" });
function StoreNavigationComponent_Conditional_3_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 1);
    i0.ɵɵtext(1, "Store Items");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "a", 2);
    i0.ɵɵelement(3, "img", 4);
    i0.ɵɵtext(4, "Add Store Items");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "a", 5);
    i0.ɵɵelement(6, "img", 6);
    i0.ɵɵtext(7, "Import Store Items");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "a", 2);
    i0.ɵɵelement(9, "img", 7);
    i0.ɵɵtext(10, "Inventory");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div", 1);
    i0.ɵɵtext(12, "Resources");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "a", 5);
    i0.ɵɵelement(14, "img", 8);
    i0.ɵɵtext(15, "Downloads");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("active", ctx_r0.active() === "items");
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(14, _c2, ctx_r0.storeId()));
    i0.ɵɵadvance(3);
    i0.ɵɵclassProp("active", ctx_r0.active() === "import");
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(16, _c0, ctx_r0.storeId()))("queryParams", i0.ɵɵpureFunction0(18, _c3));
    i0.ɵɵadvance(3);
    i0.ɵɵclassProp("active", ctx_r0.active() === "inventory");
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(19, _c4, ctx_r0.storeId()));
    i0.ɵɵadvance(5);
    i0.ɵɵclassProp("active", ctx_r0.active() === "downloads");
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(21, _c0, ctx_r0.storeId()))("queryParams", i0.ɵɵpureFunction0(23, _c5));
} }
function StoreNavigationComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 2);
    i0.ɵɵelement(1, "img", 3);
    i0.ɵɵtext(2, "Information");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(3, StoreNavigationComponent_Conditional_3_Conditional_3_Template, 16, 24);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("active", ctx_r0.active() === "information");
    i0.ɵɵproperty("routerLink", ctx_r0.storeId() ? i0.ɵɵpureFunction1(4, _c0, ctx_r0.storeId()) : i0.ɵɵpureFunction0(6, _c1));
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r0.storeId() ? 3 : -1);
} }
function StoreNavigationComponent_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 9);
    i0.ɵɵtext(1, "Stores");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "a", 10);
    i0.ɵɵtext(3, "Item Attributes");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "a", 11);
    i0.ɵɵtext(5, "Promo Codes");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "a", 12);
    i0.ɵɵtext(7, "Orders");
    i0.ɵɵelementEnd();
} }
export class StoreNavigationComponent {
    storeId = input('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "storeId" }] : /* istanbul ignore next */ []));
    editor = input(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editor" }] : /* istanbul ignore next */ []));
    active = input('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "active" }] : /* istanbul ignore next */ []));
    static ɵfac = function StoreNavigationComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || StoreNavigationComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: StoreNavigationComponent, selectors: [["app-store-navigation"]], inputs: { storeId: [1, "storeId"], editor: [1, "editor"], active: [1, "active"] }, decls: 5, vars: 2, consts: [["aria-label", "Store navigation", 1, "store-sidebar", "web-campaign-submenu", "sub-menu-list"], [1, "web-menu-section-heading"], ["ejs-button", "", 1, "web-campaign-menu-item", 3, "routerLink"], ["src", "/assets/images/new-ui-image/general-information.png", "alt", ""], ["src", "/assets/images/new-ui-image/item-attribute.png", "alt", ""], ["ejs-button", "", 1, "web-campaign-menu-item", 3, "routerLink", "queryParams"], ["src", "/assets/images/new-ui-image/import-item.png", "alt", ""], ["src", "/assets/images/new-ui-image/product-inventory.png", "alt", ""], ["src", "/assets/images/new-ui-image/downloads-buttons.png", "alt", ""], ["ejs-button", "", "routerLink", "/store", 1, "web-campaign-menu-item"], ["ejs-button", "", "routerLink", "/store/attributes", 1, "web-campaign-menu-item"], ["ejs-button", "", "routerLink", "/store/promocodes", 1, "web-campaign-menu-item"], ["ejs-button", "", "routerLink", "/store/orders", 1, "web-campaign-menu-item"]], template: function StoreNavigationComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "nav", 0)(1, "div", 1);
            i0.ɵɵtext(2);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(3, StoreNavigationComponent_Conditional_3_Template, 4, 7)(4, StoreNavigationComponent_Conditional_4_Template, 8, 0);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.editor() ? "Store Setup" : "Store");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.editor() ? 3 : 4);
        } }, dependencies: [RouterLink, ButtonModule, i1.ButtonComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(StoreNavigationComponent, [{
        type: Component,
        args: [{ selector: 'app-store-navigation', imports: [RouterLink, ButtonModule], template: "<nav class=\"store-sidebar web-campaign-submenu sub-menu-list\" aria-label=\"Store navigation\">\n  <div class=\"web-menu-section-heading\">{{ editor() ? 'Store Setup' : 'Store' }}</div>\n  @if (editor()) {\n    <a\n      ejs-button\n      class=\"web-campaign-menu-item\"\n      [class.active]=\"active() === 'information'\"\n      [routerLink]=\"storeId() ? ['/store/edit', storeId()] : ['/store/add']\"\n      ><img src=\"/assets/images/new-ui-image/general-information.png\" alt=\"\" />Information</a\n    >\n    @if (storeId()) {\n      <div class=\"web-menu-section-heading\">Store Items</div>\n      <a\n        ejs-button\n        class=\"web-campaign-menu-item\"\n        [class.active]=\"active() === 'items'\"\n        [routerLink]=\"['/store', storeId(), 'item', 'add']\"\n        ><img src=\"/assets/images/new-ui-image/item-attribute.png\" alt=\"\" />Add Store Items</a\n      >\n      <a\n        ejs-button\n        class=\"web-campaign-menu-item\"\n        [routerLink]=\"['/store/edit', storeId()]\"\n        [class.active]=\"active() === 'import'\"\n        [queryParams]=\"{ section: 'import' }\"\n        ><img src=\"/assets/images/new-ui-image/import-item.png\" alt=\"\" />Import Store Items</a\n      >\n      <a\n        ejs-button\n        class=\"web-campaign-menu-item\"\n        [class.active]=\"active() === 'inventory'\"\n        [routerLink]=\"['/store/inventory', storeId()]\"\n        ><img src=\"/assets/images/new-ui-image/product-inventory.png\" alt=\"\" />Inventory</a\n      >\n      <div class=\"web-menu-section-heading\">Resources</div>\n      <a\n        ejs-button\n        class=\"web-campaign-menu-item\"\n        [routerLink]=\"['/store/edit', storeId()]\"\n        [class.active]=\"active() === 'downloads'\"\n        [queryParams]=\"{ section: 'downloads' }\"\n        ><img src=\"/assets/images/new-ui-image/downloads-buttons.png\" alt=\"\" />Downloads</a\n      >\n    }\n  } @else {\n    <a ejs-button class=\"web-campaign-menu-item\" routerLink=\"/store\">Stores</a>\n    <a ejs-button class=\"web-campaign-menu-item\" routerLink=\"/store/attributes\">Item Attributes</a>\n    <a ejs-button class=\"web-campaign-menu-item\" routerLink=\"/store/promocodes\">Promo Codes</a>\n    <a ejs-button class=\"web-campaign-menu-item\" routerLink=\"/store/orders\">Orders</a>\n  }\n</nav>\n", styles: ["/* Store navigation uses the shared platform styles. */\n"] }]
    }], null, { storeId: [{ type: i0.Input, args: [{ isSignal: true, alias: "storeId", required: false }] }], editor: [{ type: i0.Input, args: [{ isSignal: true, alias: "editor", required: false }] }], active: [{ type: i0.Input, args: [{ isSignal: true, alias: "active", required: false }] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(StoreNavigationComponent, { className: "StoreNavigationComponent", filePath: "src/app/features/store/store-navigation.component.ts", lineNumber: 10 }); })();
