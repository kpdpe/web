import { Router } from '@angular/router';
import { Component, inject } from '@angular/core';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import * as i0 from "@angular/core";
export class IndividualDashboardNavigationComponent {
    accountContext = inject(Router)
        .url.split(/[?#]/, 1)[0]
        .startsWith('/individualdashboard')
        ? 'individual'
        : 'auto';
    static ɵfac = function IndividualDashboardNavigationComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || IndividualDashboardNavigationComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IndividualDashboardNavigationComponent, selectors: [["app-individual-dashboard-navigation"]], decls: 1, vars: 1, consts: [[3, "accountContext"]], template: function IndividualDashboardNavigationComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header", 0);
        } if (rf & 2) {
            i0.ɵɵproperty("accountContext", ctx.accountContext);
        } }, dependencies: [AccountWorkspaceHeaderComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IndividualDashboardNavigationComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-dashboard-navigation', imports: [AccountWorkspaceHeaderComponent], template: "<app-account-workspace-header [accountContext]=\"accountContext\" />\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IndividualDashboardNavigationComponent, { className: "IndividualDashboardNavigationComponent", filePath: "src/app/features/individual/individual-dashboard-navigation.component.ts", lineNumber: 11 }); })();
