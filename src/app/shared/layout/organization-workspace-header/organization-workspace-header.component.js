import { Component } from '@angular/core';
import { AccountWorkspaceHeaderComponent } from '../account-workspace-header.component';
import * as i0 from "@angular/core";
export class OrganizationWorkspaceHeaderComponent {
    static ɵfac = function OrganizationWorkspaceHeaderComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || OrganizationWorkspaceHeaderComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: OrganizationWorkspaceHeaderComponent, selectors: [["app-organization-workspace-header"]], decls: 1, vars: 0, template: function OrganizationWorkspaceHeaderComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
        } }, dependencies: [AccountWorkspaceHeaderComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(OrganizationWorkspaceHeaderComponent, [{
        type: Component,
        args: [{ selector: 'app-organization-workspace-header', imports: [AccountWorkspaceHeaderComponent], template: "<app-account-workspace-header />\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(OrganizationWorkspaceHeaderComponent, { className: "OrganizationWorkspaceHeaderComponent", filePath: "src/app/shared/layout/organization-workspace-header/organization-workspace-header.component.ts", lineNumber: 10 }); })();
