import { MyAccountService } from '../../features/my-account/my-account.service';
import { MenuModule } from '@syncfusion/ej2-angular-navigations';
import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-navigations";
function WorkspaceAccountMenuComponent_ng_template_1_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "span", 2)(1, "img", 3);
    i0.ɵɵlistener("error", function WorkspaceAccountMenuComponent_ng_template_1_Conditional_0_Template_img_error_1_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.imageFailed.set(true)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "span", 4)(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "small");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "span", 5);
    i0.ɵɵtext(8, "\u2304");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", ctx_r1.avatarUrl(), i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.accountName());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.accountLabel());
} }
function WorkspaceAccountMenuComponent_ng_template_1_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r3 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(item_r3.text);
} }
function WorkspaceAccountMenuComponent_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, WorkspaceAccountMenuComponent_ng_template_1_Conditional_0_Template, 9, 3, "span", 2)(1, WorkspaceAccountMenuComponent_ng_template_1_Conditional_1_Template, 2, 1, "span");
} if (rf & 2) {
    const item_r3 = ctx.$implicit;
    i0.ɵɵconditional(item_r3.id === "account" ? 0 : 1);
} }
export class WorkspaceAccountMenuComponent {
    accounts = inject(MyAccountService);
    sessions = inject(AuthSessionService);
    auth = inject(AuthService);
    router = inject(Router);
    session = this.sessions.session;
    imageFailed = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "imageFailed" }] : /* istanbul ignore next */ []));
    avatarUrl = computed(() => {
        const image = this.accounts.profileImage();
        return !this.imageFailed() && image?.accountId === this.session()?.accountId && image?.url
            ? image.url
            : '/assets/management-console/profile-avatar.svg';
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "avatarUrl" }] : /* istanbul ignore next */ []));
    constructor() {
        effect((onCleanup) => {
            const session = this.session();
            if (!session?.accountId)
                return;
            const request = this.accounts.getProfile(session).subscribe({ error: () => { } });
            onCleanup(() => request.unsubscribe());
        });
        effect(() => {
            this.accounts.profileImage();
            this.imageFailed.set(false);
        });
    }
    accountContext = input('auto', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "accountContext" }] : /* istanbul ignore next */ []));
    accountName = computed(() => this.session()?.username || 'My Account', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "accountName" }] : /* istanbul ignore next */ []));
    isStaffAccount = computed(() => {
        return this.session()?.accountType.trim().toLowerCase() === 'staff';
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isStaffAccount" }] : /* istanbul ignore next */ []));
    accountLabel = computed(() => {
        if (this.accountContext() === 'individual')
            return 'Individual Account';
        if (this.isStaffAccount())
            return 'Staff Account';
        const session = this.session();
        const type = session?.accountType.toLowerCase().replaceAll(/[^a-z]/g, '') || '';
        return type === 'organization' ? 'Organization Account' : 'Individual Account';
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "accountLabel" }] : /* istanbul ignore next */ []));
    accountRoute = computed(() => this.accountContext() === 'individual'
        ? '/account/profile'
        : this.session()?.accountType.trim().toLowerCase() === 'organization' &&
            !this.isStaffAccount()
            ? '/account/organizationprofile'
            : '/account/profile', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "accountRoute" }] : /* istanbul ignore next */ []));
    accountItems = [
        {
            id: 'account',
            text: 'Account',
            items: [
                { id: 'profile', text: 'My Account' },
                { id: 'signout', text: 'Sign Out' },
            ],
        },
    ];
    accountSelected(event) {
        if (event.item.id === 'profile')
            void this.router.navigateByUrl(this.accountRoute());
        if (event.item.id === 'signout')
            this.signOut();
    }
    signOut() {
        this.auth.logout();
        void this.router.navigateByUrl('/login');
    }
    static ɵfac = function WorkspaceAccountMenuComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || WorkspaceAccountMenuComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: WorkspaceAccountMenuComponent, selectors: [["app-workspace-account-menu"]], inputs: { accountContext: [1, "accountContext"] }, decls: 3, vars: 2, consts: [["template", ""], ["cssClass", "ga-account-menu", 1, "workspace-account", 3, "select", "items", "showItemOnClick"], ["aria-label", "Account menu", 1, "account-trigger"], ["alt", "", "aria-hidden", "true", 3, "error", "src"], [1, "workspace-account-identity"], ["aria-hidden", "true", 1, "workspace-account-chevron"]], template: function WorkspaceAccountMenuComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "ejs-menu", 1);
            i0.ɵɵlistener("select", function WorkspaceAccountMenuComponent_Template_ejs_menu_select_0_listener($event) { return ctx.accountSelected($event); });
            i0.ɵɵtemplate(1, WorkspaceAccountMenuComponent_ng_template_1_Template, 2, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵproperty("items", ctx.accountItems)("showItemOnClick", true);
        } }, dependencies: [MenuModule, i1.MenuComponent], styles: ["[_nghost-%COMP%]     .e-menu-wrapper ul {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n[_nghost-%COMP%]     .e-menu-wrapper li {\n  list-style: none;\n}\n[_nghost-%COMP%]     .e-menu-wrapper {\n  background: transparent;\n  border: 0;\n}\n[_nghost-%COMP%]     .e-menu-wrapper > ul.e-menu > li.e-menu-item {\n  height: auto;\n  line-height: normal;\n  padding: 0;\n}\n[_nghost-%COMP%]     .e-menu-wrapper > ul.e-menu > li > .e-caret {\n  display: none;\n}\n[_nghost-%COMP%] {\n  display: block;\n  margin-left: auto;\n  min-width: 0;\n}\n.workspace-account[_ngcontent-%COMP%] {\n  position: relative;\n  color: #142369;\n}\n.account-trigger[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 260px;\n  padding: 10px 14px;\n  border: 1px solid #e5daef;\n  border-radius: 11px;\n  background: #fff;\n  cursor: pointer;\n  list-style: none;\n}\n\n.account-trigger[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid #a86de5;\n  outline-offset: 3px;\n}\n.account-trigger[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  flex: 0 0 42px;\n  border-radius: 50%;\n  object-fit: cover;\n}\n.workspace-account-identity[_ngcontent-%COMP%] {\n  display: flex;\n  flex: 1;\n  min-width: 0;\n  flex-direction: column;\n  gap: 2px;\n  text-align: left;\n}\nstrong[_ngcontent-%COMP%], \nsmall[_ngcontent-%COMP%] {\n  display: block;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\nstrong[_ngcontent-%COMP%] {\n  color: #142369;\n  font-size: 16px;\n  font-weight: 700;\n}\nsmall[_ngcontent-%COMP%] {\n  color: #142369;\n  font-size: 14px;\n  font-weight: 400;\n}\n.workspace-account-chevron[_ngcontent-%COMP%] {\n  margin-left: auto;\n  color: #542488;\n  font-size: 16px;\n  line-height: 1;\n}\n@media (max-width: 650px) {\n  .account-trigger[_ngcontent-%COMP%] {\n    min-width: 0;\n    padding: 6px;\n  }\n  .workspace-account-identity[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .workspace-account-chevron[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .account-trigger[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%] {\n    width: 36px;\n    height: 36px;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(WorkspaceAccountMenuComponent, [{
        type: Component,
        args: [{ selector: 'app-workspace-account-menu', imports: [MenuModule], template: "<ejs-menu\n  cssClass=\"ga-account-menu\"\n  class=\"workspace-account\"\n  [items]=\"accountItems\"\n  [showItemOnClick]=\"true\"\n  (select)=\"accountSelected($event)\"\n  ><ng-template #template let-item>\n    @if (item.id === 'account') {\n      <span class=\"account-trigger\" aria-label=\"Account menu\">\n        <img [src]=\"avatarUrl()\" (error)=\"imageFailed.set(true)\" alt=\"\" aria-hidden=\"true\" />\n        <span class=\"workspace-account-identity\">\n          <strong>{{ accountName() }}</strong>\n          <small>{{ accountLabel() }}</small>\n        </span>\n        <span class=\"workspace-account-chevron\" aria-hidden=\"true\">\u2304</span>\n      </span>\n    } @else {\n      <span>{{ item.text }}</span>\n    }\n  </ng-template></ejs-menu\n>\n", styles: [":host ::ng-deep .e-menu-wrapper ul {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n:host ::ng-deep .e-menu-wrapper li {\n  list-style: none;\n}\n:host ::ng-deep .e-menu-wrapper {\n  background: transparent;\n  border: 0;\n}\n:host ::ng-deep .e-menu-wrapper > ul.e-menu > li.e-menu-item {\n  height: auto;\n  line-height: normal;\n  padding: 0;\n}\n:host ::ng-deep .e-menu-wrapper > ul.e-menu > li > .e-caret {\n  display: none;\n}\n:host {\n  display: block;\n  margin-left: auto;\n  min-width: 0;\n}\n.workspace-account {\n  position: relative;\n  color: #142369;\n}\n.account-trigger {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 260px;\n  padding: 10px 14px;\n  border: 1px solid #e5daef;\n  border-radius: 11px;\n  background: #fff;\n  cursor: pointer;\n  list-style: none;\n}\n\n.account-trigger:focus-visible {\n  outline: 3px solid #a86de5;\n  outline-offset: 3px;\n}\n.account-trigger > img {\n  width: 42px;\n  height: 42px;\n  flex: 0 0 42px;\n  border-radius: 50%;\n  object-fit: cover;\n}\n.workspace-account-identity {\n  display: flex;\n  flex: 1;\n  min-width: 0;\n  flex-direction: column;\n  gap: 2px;\n  text-align: left;\n}\nstrong,\nsmall {\n  display: block;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\nstrong {\n  color: #142369;\n  font-size: 16px;\n  font-weight: 700;\n}\nsmall {\n  color: #142369;\n  font-size: 14px;\n  font-weight: 400;\n}\n.workspace-account-chevron {\n  margin-left: auto;\n  color: #542488;\n  font-size: 16px;\n  line-height: 1;\n}\n@media (max-width: 650px) {\n  .account-trigger {\n    min-width: 0;\n    padding: 6px;\n  }\n  .workspace-account-identity {\n    display: none;\n  }\n  .workspace-account-chevron {\n    display: none;\n  }\n  .account-trigger > img {\n    width: 36px;\n    height: 36px;\n  }\n}\n"] }]
    }], () => [], { accountContext: [{ type: i0.Input, args: [{ isSignal: true, alias: "accountContext", required: false }] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(WorkspaceAccountMenuComponent, { className: "WorkspaceAccountMenuComponent", filePath: "src/app/shared/ui/workspace-account-menu.component.ts", lineNumber: 14 }); })();
