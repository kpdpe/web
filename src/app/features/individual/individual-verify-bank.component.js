import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import { VerifyBankAccountComponent } from './verify-bank-account.component';
import { Component } from '@angular/core';
import * as i0 from "@angular/core";
export class IndividualVerifyBankComponent {
    static ɵfac = function IndividualVerifyBankComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || IndividualVerifyBankComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IndividualVerifyBankComponent, selectors: [["app-individual-verify-bank"]], decls: 2, vars: 0, consts: [["title", "Verify", "titleLight", "Bank", "active", "settings", "heroImage", "/assets/individual-dashboard/wallet.png"]], template: function IndividualVerifyBankComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "app-individual-feature-shell", 0);
            i0.ɵɵelement(1, "app-verify-bank-account");
            i0.ɵɵelementEnd();
        } }, dependencies: [IndividualFeatureShellComponent, VerifyBankAccountComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IndividualVerifyBankComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-verify-bank', imports: [IndividualFeatureShellComponent, VerifyBankAccountComponent], template: "<app-individual-feature-shell\n  title=\"Verify\"\n  titleLight=\"Bank\"\n  active=\"settings\"\n  heroImage=\"/assets/individual-dashboard/wallet.png\"\n>\n  <app-verify-bank-account />\n</app-individual-feature-shell>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IndividualVerifyBankComponent, { className: "IndividualVerifyBankComponent", filePath: "src/app/features/individual/individual-verify-bank.component.ts", lineNumber: 12 }); })();
