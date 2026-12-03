import { Component, HostListener, computed, signal } from '@angular/core';
import { NavigationEnd, RouterLink, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { SiteFooter } from './shared/layout/site-footer/site-footer';
import { SiteHeader } from './shared/layout/site-header/site-header';
import * as i0 from "@angular/core";
import * as i1 from "./core/auth/auth.service";
import * as i2 from "@angular/router";
import * as i3 from "./core/auth/auth-session.service";
import * as i4 from "./core/seo/seo.service";
const App_Conditional_1_Defer_1_DepsFn = () => [/* @ts-ignore */
    import("./shared/layout/organization-workspace-header/organization-workspace-header.component").then(m => m.OrganizationWorkspaceHeaderComponent)];
function App_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-site-header");
} }
function App_Conditional_1_Defer_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-organization-workspace-header");
} }
function App_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomTemplate(0, App_Conditional_1_Defer_0_Template, 1, 0);
    i0.ɵɵdefer(1, 0, App_Conditional_1_Defer_1_DepsFn);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵdeferWhen(ctx_r0.isFullscreenRoute());
} }
function App_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "nav", 1)(1, "a", 2);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_a_click_1_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.closeAccountMenu()); });
    i0.ɵɵtext(2, "My Account");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 3);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.signOut()); });
    i0.ɵɵtext(4, "Sign Out");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", ctx_r0.accountRoute());
} }
function App_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-site-footer");
} }
export class App {
    auth;
    router;
    session;
    isWorkspaceRoute = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isWorkspaceRoute" }] : /* istanbul ignore next */ []));
    isFullscreenRoute = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isFullscreenRoute" }] : /* istanbul ignore next */ []));
    isAccountMenuOpen = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isAccountMenuOpen" }] : /* istanbul ignore next */ []));
    accountRoute = computed(() => {
        const accountType = this.session.session()?.accountType.toLowerCase();
        return accountType === 'organization' ? '/account/organizationprofile' : '/account/profile';
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "accountRoute" }] : /* istanbul ignore next */ []));
    constructor(auth, router, session, seo) {
        this.auth = auth;
        this.router = router;
        this.session = session;
        seo.initialize();
        this.setRouteMode(this.router.url);
        this.router.events
            .pipe(filter((event) => event instanceof NavigationEnd))
            .subscribe((event) => {
            this.isAccountMenuOpen.set(false);
            this.setRouteMode(event.urlAfterRedirects);
        });
    }
    onDocumentClick(event) {
        const target = event.target;
        if (target?.closest('.management-avatar')) {
            this.isAccountMenuOpen.update((open) => !open);
            return;
        }
        if (!target?.closest('.management-account-menu')) {
            this.isAccountMenuOpen.set(false);
        }
    }
    closeAccountMenu() {
        this.isAccountMenuOpen.set(false);
    }
    signOut() {
        this.auth.logout();
        this.isAccountMenuOpen.set(false);
        void this.router.navigateByUrl('/login');
    }
    setRouteMode(url) {
        // Shell selection depends on the path, never return parameters or fragments.
        url = url.split(/[?#]/, 1)[0].replace(/;[^/]*/g, '').toLowerCase();
        this.isFullscreenRoute.set(url.startsWith('/ai-assistant'));
        this.isWorkspaceRoute.set(url.startsWith('/dashboard') ||
            url === '/billing' ||
            ['/addcard', '/addbank', '/paymentsources', '/verifybankaccount', '/ticket', '/admission', '/schedulepayment', '/team/', '/sponsornonprofit', '/individual/', '/individualpledgedonationhistory', '/newindividualpledgedonation', '/newuiindividualpledgedonation', '/resources/manage'].some(prefix => url === prefix || url.startsWith(prefix.endsWith('/') ? prefix : prefix + '/') || url.startsWith(prefix + '?')) ||
            url.startsWith('/workspace') ||
            url.startsWith('/organization-dashboard') ||
            url.startsWith('/individualdashboard') ||
            url.startsWith('/campaign') ||
            url.startsWith('/crm') ||
            url.startsWith('/event') ||
            url.startsWith('/store') ||
            url.startsWith('/auction') ||
            url.startsWith('/raffle') ||
            url.startsWith('/class') ||
            url.startsWith('/reports') ||
            url.startsWith('/staffmember') ||
            url.startsWith('/operations') ||
            url.startsWith('/community') ||
            url.startsWith('/ai-assistant') ||
            (url.startsWith('/account') && url !== '/account/socialplatforms/callback') ||
            url.startsWith('/personalization'));
    }
    static ɵfac = function App_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || App)(i0.ɵɵdirectiveInject(i1.AuthService), i0.ɵɵdirectiveInject(i2.Router), i0.ɵɵdirectiveInject(i3.AuthSessionService), i0.ɵɵdirectiveInject(i4.SeoService)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: App, selectors: [["app-root"]], hostVars: 2, hostBindings: function App_HostBindings(rf, ctx) { if (rf & 1) {
            i0.ɵɵlistener("click", function App_click_HostBindingHandler($event) { return ctx.onDocumentClick($event); }, i0.ɵɵresolveDocument);
        } if (rf & 2) {
            i0.ɵɵclassProp("public-site", !ctx.isWorkspaceRoute());
        } }, decls: 6, vars: 6, consts: [["id", "main-content", "tabindex", "-1"], ["aria-label", "Account menu", 1, "management-account-menu"], [3, "click", "routerLink"], ["type", "button", 3, "click"]], template: function App_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵconditionalCreate(0, App_Conditional_0_Template, 1, 0, "app-site-header");
            i0.ɵɵconditionalCreate(1, App_Conditional_1_Template, 3, 1);
            i0.ɵɵelementStart(2, "main", 0);
            i0.ɵɵelement(3, "router-outlet");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(4, App_Conditional_4_Template, 5, 1, "nav", 1);
            i0.ɵɵconditionalCreate(5, App_Conditional_5_Template, 1, 0, "app-site-footer");
        } if (rf & 2) {
            i0.ɵɵconditional(!ctx.isWorkspaceRoute() ? 0 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.isFullscreenRoute() ? 1 : -1);
            i0.ɵɵadvance();
            i0.ɵɵclassProp("platform-page", ctx.isWorkspaceRoute());
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.isWorkspaceRoute() && ctx.isAccountMenuOpen() ? 4 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(!ctx.isFullscreenRoute() ? 5 : -1);
        } }, dependencies: [RouterLink, RouterOutlet, SiteFooter, SiteHeader], styles: [".management-account-menu[_ngcontent-%COMP%] {\r\n  background: #fff;\r\n  border: 1px solid #e2e5ec;\r\n  border-radius: 6px;\r\n  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.14);\r\n  display: grid;\r\n  min-width: 168px;\r\n  padding: 6px 0;\r\n  position: fixed;\r\n  right: max(16px, calc((100vw - 1160px) / 2 + 16px));\r\n  top: 58px;\r\n  z-index: 1100;\r\n}\r\n\r\n.management-account-menu[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], \r\n.management-account-menu[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\r\n  background: transparent;\r\n  border: 0;\r\n  color: #071127;\r\n  cursor: pointer;\r\n  display: block;\r\n  font: inherit;\r\n  font-size: 14px;\r\n  font-weight: 600;\r\n  padding: 10px 16px;\r\n  text-align: left;\r\n  text-decoration: none;\r\n  width: 100%;\r\n}\r\n\r\n.management-account-menu[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, \r\n.management-account-menu[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\r\n  background: #f4f1f8;\r\n  color: #502488;\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadataAsync(App, () => [/* @ts-ignore */
    import("./shared/layout/organization-workspace-header/organization-workspace-header.component").then(m => m.OrganizationWorkspaceHeaderComponent)], OrganizationWorkspaceHeaderComponent => { i0.ɵsetClassMetadata(App, [{
        type: Component,
        args: [{ imports: [RouterLink, RouterOutlet, SiteFooter, SiteHeader, OrganizationWorkspaceHeaderComponent], selector: 'app-root', host: { '[class.public-site]': '!isWorkspaceRoute()' }, template: "@if (!isWorkspaceRoute()) {\n  <app-site-header />\n}\n@if (isFullscreenRoute()) {\n  @defer (when isFullscreenRoute()) {\n    <app-organization-workspace-header />\n  }\n}\n<main id=\"main-content\" [class.platform-page]=\"isWorkspaceRoute()\" tabindex=\"-1\">\n  <router-outlet />\n</main>\n@if (isWorkspaceRoute() && isAccountMenuOpen()) {\n  <nav class=\"management-account-menu\" aria-label=\"Account menu\">\n    <a [routerLink]=\"accountRoute()\" (click)=\"closeAccountMenu()\">My Account</a>\n    <button type=\"button\" (click)=\"signOut()\">Sign Out</button>\n  </nav>\n}\n@if (!isFullscreenRoute()) {\n  <app-site-footer />\n}\n", styles: [".management-account-menu {\r\n  background: #fff;\r\n  border: 1px solid #e2e5ec;\r\n  border-radius: 6px;\r\n  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.14);\r\n  display: grid;\r\n  min-width: 168px;\r\n  padding: 6px 0;\r\n  position: fixed;\r\n  right: max(16px, calc((100vw - 1160px) / 2 + 16px));\r\n  top: 58px;\r\n  z-index: 1100;\r\n}\r\n\r\n.management-account-menu a,\r\n.management-account-menu button {\r\n  background: transparent;\r\n  border: 0;\r\n  color: #071127;\r\n  cursor: pointer;\r\n  display: block;\r\n  font: inherit;\r\n  font-size: 14px;\r\n  font-weight: 600;\r\n  padding: 10px 16px;\r\n  text-align: left;\r\n  text-decoration: none;\r\n  width: 100%;\r\n}\r\n\r\n.management-account-menu a:hover,\r\n.management-account-menu button:hover {\r\n  background: #f4f1f8;\r\n  color: #502488;\r\n}\r\n"] }]
    }], () => [{ type: i1.AuthService }, { type: i2.Router }, { type: i3.AuthSessionService }, { type: i4.SeoService }], { onDocumentClick: [{
            type: HostListener,
            args: ['document:click', ['$event']]
        }] }); }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(App, { className: "App", filePath: "src/app/app.ts", lineNumber: 18 }); })();
