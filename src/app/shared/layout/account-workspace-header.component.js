import { Component, computed, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { WorkspaceAccountMenuComponent } from '../ui/workspace-account-menu.component';
import { environment } from '../../../environments/environment';
import * as i0 from "@angular/core";
const _c0 = () => ({ exact: true });
function AccountWorkspaceHeaderComponent_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 6);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(1, "svg", 7);
    i0.ɵɵelement(2, "circle", 8)(3, "path", 9);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4, "Management Console");
    i0.ɵɵelementEnd();
    i0.ɵɵnamespaceHTML();
    i0.ɵɵelementStart(5, "a", 10);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(6, "svg", 7);
    i0.ɵɵelement(7, "path", 11)(8, "path", 12);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(9, "Sponsorships");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("routerLinkActiveOptions", i0.ɵɵpureFunction0(1, _c0));
} }
function AccountWorkspaceHeaderComponent_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 13);
    i0.ɵɵelement(1, "span", 14);
    i0.ɵɵtext(2, "Management Console");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "a", 15);
    i0.ɵɵelement(4, "span", 16);
    i0.ɵɵtext(5, "AI Assistant");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("routerLinkActiveOptions", i0.ɵɵpureFunction0(1, _c0));
} }
export class AccountWorkspaceHeaderComponent {
    session = inject(AuthSessionService).session;
    accountContext = input('auto', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "accountContext" }] : /* istanbul ignore next */ []));
    individual = computed(() => this.accountContext() === 'individual' ||
        !['organization', 'staff'].includes(this.session()?.accountType.trim().toLowerCase() ?? ''), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "individual" }] : /* istanbul ignore next */ []));
    home = computed(() => (this.individual() ? '/individualdashboard' : '/dashboard'), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "home" }] : /* istanbul ignore next */ []));
    isProduction = computed(() => environment.production, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isProduction" }] : /* istanbul ignore next */ []));
    static ɵfac = function AccountWorkspaceHeaderComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AccountWorkspaceHeaderComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AccountWorkspaceHeaderComponent, selectors: [["app-account-workspace-header"]], inputs: { accountContext: [1, "accountContext"] }, decls: 8, vars: 3, consts: [[1, "management-shell-header", "account-workspace-header"], ["aria-label", "Account navigation"], [1, "management-logo", 3, "routerLink"], ["src", "/assets/giveanywhere-logo.png", "alt", "GiveAnywhere"], [1, "account-navigation"], [3, "accountContext"], ["routerLink", "/individualdashboard", "routerLinkActive", "active", "ariaCurrentWhenActive", "page", 1, "management-nav-link", 3, "routerLinkActiveOptions"], ["viewBox", "0 0 28 28", "aria-hidden", "true"], ["cx", "12", "cy", "8", "r", "5"], ["d", "M1 26v-4a11 9 0 0 1 22 0v4ZM21 5a5 5 0 0 1 0 10 7 7 0 0 0 0-10m3 12c4 2 4 6 4 9h-3v-4Z"], ["routerLink", "/individualdashboard/sponsortracking", "routerLinkActive", "active", "ariaCurrentWhenActive", "page", 1, "management-nav-link"], ["d", "m1 12 6-8 5 2-6 10Zm26 0-6-8-5 2 6 10ZM9 8l5-3 6 3-1 4-5-3-5 5-3-2Z"], ["d", "m7 15 9 9 5-6-6-6m-9 5 4 4m0-8 9 9", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round", "stroke-linejoin", "round"], ["routerLink", "/dashboard", "routerLinkActive", "active", "ariaCurrentWhenActive", "page", 1, "management-nav-link", 3, "routerLinkActiveOptions"], ["aria-hidden", "true", 1, "navigation-icon", "console-icon"], ["routerLink", "/ai-assistant", "routerLinkActive", "active", "ariaCurrentWhenActive", "page", 1, "management-nav-link"], ["aria-hidden", "true", 1, "navigation-icon", "assistant-icon"]], template: function AccountWorkspaceHeaderComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "header", 0)(1, "nav", 1)(2, "a", 2);
            i0.ɵɵelement(3, "img", 3);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "div", 4);
            i0.ɵɵconditionalCreate(5, AccountWorkspaceHeaderComponent_Conditional_5_Template, 10, 2)(6, AccountWorkspaceHeaderComponent_Conditional_6_Template, 6, 2);
            i0.ɵɵelementEnd();
            i0.ɵɵelement(7, "app-workspace-account-menu", 5);
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("routerLink", ctx.home());
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.individual() ? 5 : 6);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("accountContext", ctx.individual() ? "individual" : "auto");
        } }, dependencies: [RouterLink, RouterLinkActive, WorkspaceAccountMenuComponent], styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n.account-workspace-header[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%] {\n  max-width: 1160px;\n  min-height: 88px;\n  gap: 32px;\n  padding: 12px 24px;\n  flex-wrap: wrap;\n}\n.management-logo[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.management-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 175px;\n  height: auto;\n}\n.account-navigation[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 26px;\n}\n.management-nav-link[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  color: #542488;\n  font-size: 16px;\n  font-weight: 500;\n  white-space: nowrap;\n  text-decoration: none;\n}\n.management-nav-link[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  flex-shrink: 0;\n  fill: currentColor;\n  color: inherit;\n}\n.navigation-icon[_ngcontent-%COMP%] {\n  display: inline-block;\n  width: 20px;\n  height: 20px;\n  flex-shrink: 0;\n  background-color: currentColor;\n  mask: var(--%NS%navigation-icon) center/contain no-repeat;\n  -webkit-mask: var(--%NS%navigation-icon) center/contain no-repeat;\n}\n.console-icon[_ngcontent-%COMP%] {\n  --%NS%navigation-icon: url('/assets/management-console/mcon.png');\n}\n.assistant-icon[_ngcontent-%COMP%] {\n  --%NS%navigation-icon: url('/assets/management-console/ai-menu-icon.png');\n}\n.management-nav-link.active[_ngcontent-%COMP%] {\n  color: #00885b;\n}\na[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #00885b;\n  outline-offset: 4px;\n  border-radius: 4px;\n}\napp-workspace-account-menu[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n@media (max-width: 720px) {\n  .account-workspace-header[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%] {\n    gap: 12px;\n    padding: 10px 16px;\n  }\n  .account-navigation[_ngcontent-%COMP%] {\n    order: 3;\n    width: 100%;\n    gap: 24px;\n  }\n  .management-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    width: 140px;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AccountWorkspaceHeaderComponent, [{
        type: Component,
        args: [{ selector: 'app-account-workspace-header', imports: [RouterLink, RouterLinkActive, WorkspaceAccountMenuComponent], template: "<header class=\"management-shell-header account-workspace-header\">\r\n  <nav aria-label=\"Account navigation\">\r\n    <a class=\"management-logo\" [routerLink]=\"home()\"\r\n      ><img src=\"/assets/giveanywhere-logo.png\" alt=\"GiveAnywhere\"\r\n    /></a>\r\n    <div class=\"account-navigation\">\r\n      @if (individual()) {\r\n        <a\r\n          class=\"management-nav-link\"\r\n          routerLink=\"/individualdashboard\"\r\n          routerLinkActive=\"active\"\r\n          [routerLinkActiveOptions]=\"{ exact: true }\"\r\n          ariaCurrentWhenActive=\"page\"\r\n          ><svg viewBox=\"0 0 28 28\" aria-hidden=\"true\">\r\n            <circle cx=\"12\" cy=\"8\" r=\"5\" />\r\n            <path\r\n              d=\"M1 26v-4a11 9 0 0 1 22 0v4ZM21 5a5 5 0 0 1 0 10 7 7 0 0 0 0-10m3 12c4 2 4 6 4 9h-3v-4Z\"\r\n            /></svg\r\n          >Management Console</a\r\n        >\r\n        <a\r\n          class=\"management-nav-link\"\r\n          routerLink=\"/individualdashboard/sponsortracking\"\r\n          routerLinkActive=\"active\"\r\n          ariaCurrentWhenActive=\"page\"\r\n          ><svg viewBox=\"0 0 28 28\" aria-hidden=\"true\">\r\n            <path d=\"m1 12 6-8 5 2-6 10Zm26 0-6-8-5 2 6 10ZM9 8l5-3 6 3-1 4-5-3-5 5-3-2Z\" />\r\n            <path\r\n              d=\"m7 15 9 9 5-6-6-6m-9 5 4 4m0-8 9 9\"\r\n              fill=\"none\"\r\n              stroke=\"currentColor\"\r\n              stroke-width=\"2.5\"\r\n              stroke-linecap=\"round\"\r\n              stroke-linejoin=\"round\"\r\n            /></svg\r\n          >Sponsorships</a\r\n        >\r\n      } @else {\r\n        <a\r\n          class=\"management-nav-link\"\r\n          routerLink=\"/dashboard\"\r\n          routerLinkActive=\"active\"\r\n          [routerLinkActiveOptions]=\"{ exact: true }\"\r\n          ariaCurrentWhenActive=\"page\"\r\n          ><span class=\"navigation-icon console-icon\" aria-hidden=\"true\"></span>Management\r\n          Console</a\r\n        >\r\n        <!--@if(!isProduction())  {-->      \r\n          <a\r\n            class=\"management-nav-link\"\r\n            routerLink=\"/ai-assistant\"\r\n            routerLinkActive=\"active\"\r\n            ariaCurrentWhenActive=\"page\"\r\n            ><span class=\"navigation-icon assistant-icon\" aria-hidden=\"true\"></span>AI Assistant</a\r\n          >\r\n        <!--}-->\r\n      }\r\n    </div>\r\n    <app-workspace-account-menu [accountContext]=\"individual() ? 'individual' : 'auto'\" />\r\n  </nav>\r\n</header>\r\n", styles: [":host {\n  display: block;\n}\n.account-workspace-header nav {\n  max-width: 1160px;\n  min-height: 88px;\n  gap: 32px;\n  padding: 12px 24px;\n  flex-wrap: wrap;\n}\n.management-logo {\n  flex-shrink: 0;\n}\n.management-logo img {\n  width: 175px;\n  height: auto;\n}\n.account-navigation {\n  display: flex;\n  align-items: center;\n  gap: 26px;\n}\n.management-nav-link {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  color: #542488;\n  font-size: 16px;\n  font-weight: 500;\n  white-space: nowrap;\n  text-decoration: none;\n}\n.management-nav-link svg {\n  width: 24px;\n  height: 24px;\n  flex-shrink: 0;\n  fill: currentColor;\n  color: inherit;\n}\n.navigation-icon {\n  display: inline-block;\n  width: 20px;\n  height: 20px;\n  flex-shrink: 0;\n  background-color: currentColor;\n  mask: var(--navigation-icon) center/contain no-repeat;\n  -webkit-mask: var(--navigation-icon) center/contain no-repeat;\n}\n.console-icon {\n  --navigation-icon: url('/assets/management-console/mcon.png');\n}\n.assistant-icon {\n  --navigation-icon: url('/assets/management-console/ai-menu-icon.png');\n}\n.management-nav-link.active {\n  color: #00885b;\n}\na:focus-visible {\n  outline: 2px solid #00885b;\n  outline-offset: 4px;\n  border-radius: 4px;\n}\napp-workspace-account-menu {\n  margin-left: auto;\n}\n@media (max-width: 720px) {\n  .account-workspace-header nav {\n    gap: 12px;\n    padding: 10px 16px;\n  }\n  .account-navigation {\n    order: 3;\n    width: 100%;\n    gap: 24px;\n  }\n  .management-logo img {\n    width: 140px;\n  }\n}\n"] }]
    }], null, { accountContext: [{ type: i0.Input, args: [{ isSignal: true, alias: "accountContext", required: false }] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AccountWorkspaceHeaderComponent, { className: "AccountWorkspaceHeaderComponent", filePath: "src/app/shared/layout/account-workspace-header.component.ts", lineNumber: 13 }); })();
