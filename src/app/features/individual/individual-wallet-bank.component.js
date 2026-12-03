import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import { BankSetupComponent } from './bank-setup.component';
import { Component } from '@angular/core';
import * as i0 from "@angular/core";
export class IndividualWalletBankComponent {
    static ɵfac = function IndividualWalletBankComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || IndividualWalletBankComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IndividualWalletBankComponent, selectors: [["app-individual-wallet-bank"]], decls: 2, vars: 0, consts: [["title", "Add", "titleLight", "Bank", "active", "settings", "heroImage", "/assets/individual-dashboard/wallet.png"]], template: function IndividualWalletBankComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "app-individual-feature-shell", 0);
            i0.ɵɵelement(1, "app-bank-setup");
            i0.ɵɵelementEnd();
        } }, dependencies: [IndividualFeatureShellComponent, BankSetupComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IndividualWalletBankComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-wallet-bank', imports: [IndividualFeatureShellComponent, BankSetupComponent], template: "<app-individual-feature-shell\n  title=\"Add\"\n  titleLight=\"Bank\"\n  active=\"settings\"\n  heroImage=\"/assets/individual-dashboard/wallet.png\"\n  ><app-bank-setup\n/></app-individual-feature-shell>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IndividualWalletBankComponent, { className: "IndividualWalletBankComponent", filePath: "src/app/features/individual/individual-wallet-bank.component.ts", lineNumber: 13 }); })();
