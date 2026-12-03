import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import { CardSetupComponent } from './card-setup.component';
import { Component } from '@angular/core';
import * as i0 from "@angular/core";
export class IndividualWalletCardComponent {
    static ɵfac = function IndividualWalletCardComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || IndividualWalletCardComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IndividualWalletCardComponent, selectors: [["app-individual-wallet-card"]], decls: 2, vars: 0, consts: [["title", "Add", "titleLight", "Card", "active", "settings", "heroImage", "/assets/individual-dashboard/wallet.png"]], template: function IndividualWalletCardComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "app-individual-feature-shell", 0);
            i0.ɵɵelement(1, "app-card-setup");
            i0.ɵɵelementEnd();
        } }, dependencies: [IndividualFeatureShellComponent, CardSetupComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IndividualWalletCardComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-wallet-card', imports: [IndividualFeatureShellComponent, CardSetupComponent], template: "<app-individual-feature-shell\n  title=\"Add\"\n  titleLight=\"Card\"\n  active=\"settings\"\n  heroImage=\"/assets/individual-dashboard/wallet.png\"\n  ><app-card-setup\n/></app-individual-feature-shell>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IndividualWalletCardComponent, { className: "IndividualWalletCardComponent", filePath: "src/app/features/individual/individual-wallet-card.component.ts", lineNumber: 13 }); })();
