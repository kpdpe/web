import { Component, HostListener, computed, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { primaryNavigation, secondaryNavigation } from '../../../data/routes.model';
import * as i0 from "@angular/core";
import * as i1 from "../../../core/query-params/query-param-preservation.service";
const _forTrack0 = ($index, $item) => $item.path + $item.label;
function SiteHeader_For_13_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "a", 15);
    i0.ɵɵlistener("click", function SiteHeader_For_13_Template_a_click_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.closeMenu()); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("routerLink", item_r3.path)("queryParams", ctx_r1.preservedQueryParams());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", item_r3.label, " ");
} }
function SiteHeader_For_21_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "a", 16);
    i0.ɵɵlistener("click", function SiteHeader_For_21_Template_a_click_0_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.closeMenu()); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("routerLink", item_r5.path)("queryParams", ctx_r1.preservedQueryParams());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(item_r5.label);
} }
function SiteHeader_Conditional_22_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 17);
    i0.ɵɵlistener("click", function SiteHeader_Conditional_22_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.closeMenu()); });
    i0.ɵɵelementEnd();
} }
export class SiteHeader {
    queryParams;
    navItems = primaryNavigation;
    secondaryItems = secondaryNavigation;
    isMenuOpen = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isMenuOpen" }] : /* istanbul ignore next */ []));
    preservedQueryParams = computed(() => this.queryParams.queryParams(), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "preservedQueryParams" }] : /* istanbul ignore next */ []));
    constructor(queryParams) {
        this.queryParams = queryParams;
    }
    toggleMenu() {
        this.isMenuOpen.update((open) => !open);
    }
    closeMenu() {
        this.isMenuOpen.set(false);
    }
    closeMenuWithEscape() {
        this.closeMenu();
    }
    static ɵfac = function SiteHeader_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || SiteHeader)(i0.ɵɵdirectiveInject(i1.QueryParamPreservationService)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SiteHeader, selectors: [["app-site-header"]], hostBindings: function SiteHeader_HostBindings(rf, ctx) { if (rf & 1) {
            i0.ɵɵlistener("keydown.escape", function SiteHeader_keydown_escape_HostBindingHandler() { return ctx.closeMenuWithEscape(); }, i0.ɵɵresolveDocument);
        } }, decls: 23, vars: 7, consts: [["href", "#main-content", 1, "skip-link"], [1, "site-header"], ["aria-label", "Primary navigation", 1, "site-nav"], ["routerLink", "/home", 1, "brand", 3, "click", "queryParams"], ["src", "/assets/giveanywhere-logo.png", "alt", "GiveAnywhere", "width", "191", "height", "60"], ["type", "button", "aria-label", "Toggle navigation menu", "aria-controls", "primary-menu", 1, "menu-toggle", 3, "click"], ["id", "primary-menu", 1, "nav-panel"], [1, "nav-links"], ["routerLinkActive", "active", 3, "routerLink", "queryParams"], [1, "nav-actions"], ["routerLink", "/login", 1, "ghost-link", 3, "click", "queryParams"], ["routerLink", "/register", 1, "button", "small", 3, "click", "queryParams"], ["aria-label", "Secondary navigation", 1, "mobile-secondary"], [3, "routerLink", "queryParams"], ["type", "button", "aria-label", "Close navigation menu", 1, "menu-backdrop"], ["routerLinkActive", "active", 3, "click", "routerLink", "queryParams"], [3, "click", "routerLink", "queryParams"], ["type", "button", "aria-label", "Close navigation menu", 1, "menu-backdrop", 3, "click"]], template: function SiteHeader_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "a", 0);
            i0.ɵɵtext(1, "Skip to main content");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(2, "header", 1)(3, "nav", 2)(4, "a", 3);
            i0.ɵɵlistener("click", function SiteHeader_Template_a_click_4_listener() { return ctx.closeMenu(); });
            i0.ɵɵelement(5, "img", 4);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "button", 5);
            i0.ɵɵlistener("click", function SiteHeader_Template_button_click_6_listener() { return ctx.toggleMenu(); });
            i0.ɵɵelement(7, "span")(8, "span")(9, "span");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "div", 6)(11, "div", 7);
            i0.ɵɵrepeaterCreate(12, SiteHeader_For_13_Template, 2, 3, "a", 8, _forTrack0);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "div", 9)(15, "a", 10);
            i0.ɵɵlistener("click", function SiteHeader_Template_a_click_15_listener() { return ctx.closeMenu(); });
            i0.ɵɵtext(16, "Login");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "a", 11);
            i0.ɵɵlistener("click", function SiteHeader_Template_a_click_17_listener() { return ctx.closeMenu(); });
            i0.ɵɵtext(18, "Start Free");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "div", 12);
            i0.ɵɵrepeaterCreate(20, SiteHeader_For_21_Template, 2, 3, "a", 13, _forTrack0);
            i0.ɵɵelementEnd()()();
            i0.ɵɵconditionalCreate(22, SiteHeader_Conditional_22_Template, 1, 0, "button", 14);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("queryParams", ctx.preservedQueryParams());
            i0.ɵɵadvance(2);
            i0.ɵɵattribute("aria-expanded", ctx.isMenuOpen());
            i0.ɵɵadvance(4);
            i0.ɵɵclassProp("open", ctx.isMenuOpen());
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(ctx.navItems);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("queryParams", ctx.preservedQueryParams());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("queryParams", ctx.preservedQueryParams());
            i0.ɵɵadvance(3);
            i0.ɵɵrepeater(ctx.secondaryItems);
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.isMenuOpen() ? 22 : -1);
        } }, dependencies: [RouterLink, RouterLinkActive], styles: [".skip-link[_ngcontent-%COMP%] {\r\n  background: var(--%NS%color-ink);\r\n  color: white;\r\n  left: var(--%NS%space-4);\r\n  padding: var(--%NS%space-2) var(--%NS%space-3);\r\n  position: fixed;\r\n  top: var(--%NS%space-3);\r\n  transform: translateY(-150%);\r\n  z-index: 1000;\r\n}\r\n\r\n.skip-link[_ngcontent-%COMP%]:focus {\r\n  transform: translateY(0);\r\n}\r\n\r\n.site-header[_ngcontent-%COMP%] {\n  background: color-mix(in srgb, #fffdf8 94%, transparent);\n  backdrop-filter: blur(14px);\r\n  border-bottom: 1px solid color-mix(in srgb, var(--%NS%color-border) 74%, transparent);\r\n  position: sticky;\r\n  top: 0;\r\n  z-index: 900;\r\n}\r\n\r\n.site-nav[_ngcontent-%COMP%] {\n  align-items: center;\r\n  display: flex;\r\n  gap: var(--%NS%space-6);\r\n  margin: 0 auto;\r\n  max-width: var(--%NS%container-wide);\r\n  min-height: 78px;\n  padding: 0 var(--%NS%page-gutter);\r\n}\r\n\r\n.brand[_ngcontent-%COMP%] {\r\n  align-items: center;\r\n  color: var(--%NS%color-ink);\r\n  display: inline-flex;\r\n  flex: 0 0 auto;\r\n  text-decoration: none;\r\n}\r\n\r\n.brand[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\r\n  display: block;\r\n  height: auto;\r\n  width: 191px;\r\n}\r\n\r\n.nav-panel[_ngcontent-%COMP%] {\r\n  align-items: center;\r\n  display: flex;\r\n  flex: 1;\r\n  gap: var(--%NS%space-6);\r\n  justify-content: space-between;\r\n}\r\n\r\n.nav-links[_ngcontent-%COMP%], \n.nav-actions[_ngcontent-%COMP%] {\n  align-items: center;\n  display: flex;\n  gap: var(--%NS%space-4);\n}\n\n.nav-links[_ngcontent-%COMP%] {\n  flex: 1;\n  justify-content: center;\n}\n\r\n.mobile-secondary[_ngcontent-%COMP%] {\r\n  display: none;\r\n}\r\n\r\n.nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], \n.ghost-link[_ngcontent-%COMP%] {\n  color: var(--%NS%color-purple);\n  font-size: var(--%NS%font-size-sm);\r\n  font-weight: 750;\r\n  text-decoration: none;\r\n  white-space: nowrap;\r\n}\r\n\r\n.nav-links[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%], \n.nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, \n.ghost-link[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%color-green);\n}\n\r\n.menu-toggle[_ngcontent-%COMP%] {\r\n  background: white;\r\n  border: 1px solid var(--%NS%color-border);\r\n  border-radius: var(--%NS%radius-sm);\r\n  display: none;\r\n  height: 44px;\r\n  margin-left: auto;\r\n  place-items: center;\r\n  position: relative;\r\n  width: 44px;\r\n  z-index: 1102;\r\n}\r\n\r\n.menu-toggle[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\r\n  background: var(--%NS%color-ink);\r\n  border-radius: 1px;\r\n  display: block;\r\n  height: 2px;\r\n  margin: 3px auto;\r\n  width: 20px;\r\n}\r\n\r\n.menu-backdrop[_ngcontent-%COMP%] {\r\n  background: rgb(7 20 47 / 38%);\r\n  border: 0;\r\n  inset: 0;\r\n  position: fixed;\r\n  z-index: 1000;\r\n}\r\n\r\n@media (max-width: 980px) {\r\n  .site-nav[_ngcontent-%COMP%] {\r\n    flex-wrap: nowrap;\r\n    min-height: 64px;\r\n    padding-bottom: var(--%NS%space-2);\r\n    padding-top: var(--%NS%space-2);\r\n  }\r\n\r\n  .menu-toggle[_ngcontent-%COMP%] {\r\n    display: grid;\r\n  }\r\n\r\n  .nav-panel[_ngcontent-%COMP%] {\r\n    align-items: stretch;\r\n    background: white;\r\n    border: 1px solid var(--%NS%color-border);\r\n    border-radius: var(--%NS%radius-md);\r\n    box-shadow: var(--%NS%shadow-soft);\r\n    display: flex;\r\n    min-width: min(360px, calc(100vw - 2rem));\r\n    opacity: 0;\r\n    padding: var(--%NS%space-4);\r\n    pointer-events: none;\r\n    position: fixed;\r\n    right: var(--%NS%page-gutter);\r\n    top: 76px;\r\n    transform: translateY(-8px);\r\n    transition: opacity 160ms ease, transform 160ms ease;\r\n    z-index: 1101;\r\n    flex-direction: column;\r\n    gap: var(--%NS%space-4);\r\n  }\r\n\r\n  .nav-panel.open[_ngcontent-%COMP%] {\r\n    opacity: 1;\r\n    pointer-events: auto;\r\n    transform: translateY(0);\r\n  }\r\n\r\n  .nav-links[_ngcontent-%COMP%], \n   .nav-actions[_ngcontent-%COMP%] {\n    align-items: stretch;\n    flex: none;\n    flex-direction: column;\n    gap: var(--%NS%space-2);\r\n  }\r\n\r\n  .nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], \r\n   .ghost-link[_ngcontent-%COMP%], \r\n   .nav-actions[_ngcontent-%COMP%]   .button[_ngcontent-%COMP%] {\r\n    border-radius: var(--%NS%radius-sm);\r\n    justify-content: center;\r\n    min-height: 44px;\r\n    padding: var(--%NS%space-3);\r\n    text-align: center;\r\n    width: 100%;\r\n  }\r\n\r\n  .nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, \r\n   .nav-links[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%], \r\n   .ghost-link[_ngcontent-%COMP%]:hover {\r\n    background: var(--%NS%color-soft);\r\n  }\r\n\r\n  .mobile-secondary[_ngcontent-%COMP%] {\r\n    border-top: 1px solid var(--%NS%color-border);\r\n    display: grid;\r\n    gap: var(--%NS%space-2);\r\n    padding-top: var(--%NS%space-4);\r\n  }\r\n\r\n  .mobile-secondary[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n    color: var(--%NS%color-purple);\n    font-size: var(--%NS%font-size-sm);\r\n    font-weight: 700;\r\n    min-height: 40px;\r\n    padding: var(--%NS%space-2);\r\n    text-align: center;\r\n    text-decoration: none;\r\n  }\r\n}\r\n\r\n@media (max-width: 520px) {\r\n  .brand[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\r\n    width: 158px;\r\n  }\r\n\r\n  .site-nav[_ngcontent-%COMP%] {\r\n    gap: var(--%NS%space-3);\r\n  }\r\n\r\n  .nav-panel[_ngcontent-%COMP%] {\r\n    left: var(--%NS%page-gutter);\r\n    min-width: 0;\r\n    right: var(--%NS%page-gutter);\r\n  }\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SiteHeader, [{
        type: Component,
        args: [{ selector: 'app-site-header', imports: [RouterLink, RouterLinkActive], template: "<a class=\"skip-link\" href=\"#main-content\">Skip to main content</a>\r\n<header class=\"site-header\">\r\n  <nav class=\"site-nav\" aria-label=\"Primary navigation\">\r\n    <a class=\"brand\" routerLink=\"/home\" [queryParams]=\"preservedQueryParams()\" (click)=\"closeMenu()\">\r\n      <img src=\"/assets/giveanywhere-logo.png\" alt=\"GiveAnywhere\" width=\"191\" height=\"60\" />\r\n    </a>\r\n\r\n    <button\r\n      class=\"menu-toggle\"\r\n      type=\"button\"\r\n      aria-label=\"Toggle navigation menu\"\r\n      [attr.aria-expanded]=\"isMenuOpen()\"\r\n      aria-controls=\"primary-menu\"\r\n      (click)=\"toggleMenu()\"\r\n    >\r\n      <span></span>\r\n      <span></span>\r\n      <span></span>\r\n    </button>\r\n\r\n    <div id=\"primary-menu\" class=\"nav-panel\" [class.open]=\"isMenuOpen()\">\r\n      <div class=\"nav-links\">\r\n        @for (item of navItems; track item.path + item.label) {\r\n          <a\r\n            [routerLink]=\"item.path\"\r\n            routerLinkActive=\"active\"\r\n            [queryParams]=\"preservedQueryParams()\"\r\n            (click)=\"closeMenu()\"\r\n          >\r\n            {{ item.label }}\r\n          </a>\r\n        }\r\n      </div>\r\n\r\n      <div class=\"nav-actions\">\r\n        <a routerLink=\"/login\" [queryParams]=\"preservedQueryParams()\" class=\"ghost-link\" (click)=\"closeMenu()\">Login</a>\r\n        <a routerLink=\"/register\" [queryParams]=\"preservedQueryParams()\" class=\"button small\" (click)=\"closeMenu()\">Start Free</a>\r\n      </div>\r\n\r\n      <div class=\"mobile-secondary\" aria-label=\"Secondary navigation\">\r\n        @for (item of secondaryItems; track item.path + item.label) {\r\n          <a [routerLink]=\"item.path\" [queryParams]=\"preservedQueryParams()\" (click)=\"closeMenu()\">{{ item.label }}</a>\r\n        }\r\n      </div>\r\n    </div>\r\n  </nav>\r\n\r\n  @if (isMenuOpen()) {\r\n    <button class=\"menu-backdrop\" type=\"button\" aria-label=\"Close navigation menu\" (click)=\"closeMenu()\"></button>\r\n  }\r\n</header>\r\n", styles: [".skip-link {\r\n  background: var(--color-ink);\r\n  color: white;\r\n  left: var(--space-4);\r\n  padding: var(--space-2) var(--space-3);\r\n  position: fixed;\r\n  top: var(--space-3);\r\n  transform: translateY(-150%);\r\n  z-index: 1000;\r\n}\r\n\r\n.skip-link:focus {\r\n  transform: translateY(0);\r\n}\r\n\r\n.site-header {\n  background: color-mix(in srgb, #fffdf8 94%, transparent);\n  backdrop-filter: blur(14px);\r\n  border-bottom: 1px solid color-mix(in srgb, var(--color-border) 74%, transparent);\r\n  position: sticky;\r\n  top: 0;\r\n  z-index: 900;\r\n}\r\n\r\n.site-nav {\n  align-items: center;\r\n  display: flex;\r\n  gap: var(--space-6);\r\n  margin: 0 auto;\r\n  max-width: var(--container-wide);\r\n  min-height: 78px;\n  padding: 0 var(--page-gutter);\r\n}\r\n\r\n.brand {\r\n  align-items: center;\r\n  color: var(--color-ink);\r\n  display: inline-flex;\r\n  flex: 0 0 auto;\r\n  text-decoration: none;\r\n}\r\n\r\n.brand img {\r\n  display: block;\r\n  height: auto;\r\n  width: 191px;\r\n}\r\n\r\n.nav-panel {\r\n  align-items: center;\r\n  display: flex;\r\n  flex: 1;\r\n  gap: var(--space-6);\r\n  justify-content: space-between;\r\n}\r\n\r\n.nav-links,\n.nav-actions {\n  align-items: center;\n  display: flex;\n  gap: var(--space-4);\n}\n\n.nav-links {\n  flex: 1;\n  justify-content: center;\n}\n\r\n.mobile-secondary {\r\n  display: none;\r\n}\r\n\r\n.nav-links a,\n.ghost-link {\n  color: var(--color-purple);\n  font-size: var(--font-size-sm);\r\n  font-weight: 750;\r\n  text-decoration: none;\r\n  white-space: nowrap;\r\n}\r\n\r\n.nav-links a.active,\n.nav-links a:hover,\n.ghost-link:hover {\n  color: var(--color-green);\n}\n\r\n.menu-toggle {\r\n  background: white;\r\n  border: 1px solid var(--color-border);\r\n  border-radius: var(--radius-sm);\r\n  display: none;\r\n  height: 44px;\r\n  margin-left: auto;\r\n  place-items: center;\r\n  position: relative;\r\n  width: 44px;\r\n  z-index: 1102;\r\n}\r\n\r\n.menu-toggle span {\r\n  background: var(--color-ink);\r\n  border-radius: 1px;\r\n  display: block;\r\n  height: 2px;\r\n  margin: 3px auto;\r\n  width: 20px;\r\n}\r\n\r\n.menu-backdrop {\r\n  background: rgb(7 20 47 / 38%);\r\n  border: 0;\r\n  inset: 0;\r\n  position: fixed;\r\n  z-index: 1000;\r\n}\r\n\r\n@media (max-width: 980px) {\r\n  .site-nav {\r\n    flex-wrap: nowrap;\r\n    min-height: 64px;\r\n    padding-bottom: var(--space-2);\r\n    padding-top: var(--space-2);\r\n  }\r\n\r\n  .menu-toggle {\r\n    display: grid;\r\n  }\r\n\r\n  .nav-panel {\r\n    align-items: stretch;\r\n    background: white;\r\n    border: 1px solid var(--color-border);\r\n    border-radius: var(--radius-md);\r\n    box-shadow: var(--shadow-soft);\r\n    display: flex;\r\n    min-width: min(360px, calc(100vw - 2rem));\r\n    opacity: 0;\r\n    padding: var(--space-4);\r\n    pointer-events: none;\r\n    position: fixed;\r\n    right: var(--page-gutter);\r\n    top: 76px;\r\n    transform: translateY(-8px);\r\n    transition: opacity 160ms ease, transform 160ms ease;\r\n    z-index: 1101;\r\n    flex-direction: column;\r\n    gap: var(--space-4);\r\n  }\r\n\r\n  .nav-panel.open {\r\n    opacity: 1;\r\n    pointer-events: auto;\r\n    transform: translateY(0);\r\n  }\r\n\r\n  .nav-links,\n  .nav-actions {\n    align-items: stretch;\n    flex: none;\n    flex-direction: column;\n    gap: var(--space-2);\r\n  }\r\n\r\n  .nav-links a,\r\n  .ghost-link,\r\n  .nav-actions .button {\r\n    border-radius: var(--radius-sm);\r\n    justify-content: center;\r\n    min-height: 44px;\r\n    padding: var(--space-3);\r\n    text-align: center;\r\n    width: 100%;\r\n  }\r\n\r\n  .nav-links a:hover,\r\n  .nav-links a.active,\r\n  .ghost-link:hover {\r\n    background: var(--color-soft);\r\n  }\r\n\r\n  .mobile-secondary {\r\n    border-top: 1px solid var(--color-border);\r\n    display: grid;\r\n    gap: var(--space-2);\r\n    padding-top: var(--space-4);\r\n  }\r\n\r\n  .mobile-secondary a {\n    color: var(--color-purple);\n    font-size: var(--font-size-sm);\r\n    font-weight: 700;\r\n    min-height: 40px;\r\n    padding: var(--space-2);\r\n    text-align: center;\r\n    text-decoration: none;\r\n  }\r\n}\r\n\r\n@media (max-width: 520px) {\r\n  .brand img {\r\n    width: 158px;\r\n  }\r\n\r\n  .site-nav {\r\n    gap: var(--space-3);\r\n  }\r\n\r\n  .nav-panel {\r\n    left: var(--page-gutter);\r\n    min-width: 0;\r\n    right: var(--page-gutter);\r\n  }\r\n}\r\n"] }]
    }], () => [{ type: i1.QueryParamPreservationService }], { closeMenuWithEscape: [{
            type: HostListener,
            args: ['document:keydown.escape']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SiteHeader, { className: "SiteHeader", filePath: "src/app/shared/layout/site-header/site-header.ts", lineNumber: 12 }); })();
