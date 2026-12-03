import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import { firstValueFrom } from 'rxjs';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { GridModule, PageService, SearchService, SortService } from '@syncfusion/ej2-angular-grids';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { IndividualService } from './individual.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-grids";
const _c0 = () => ({ pageSize: 20 });
const _c1 = a0 => ["/verifybankaccount", a0];
function PaymentSourcesComponent_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 5);
    i0.ɵɵtext(1, "Please wait\u2026");
    i0.ɵɵelementEnd();
} }
function PaymentSourcesComponent_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "p", 13);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 14);
    i0.ɵɵlistener("click", function PaymentSourcesComponent_Conditional_7_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.load()); });
    i0.ɵɵtext(3, " Retry loading ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.error());
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy());
} }
function PaymentSourcesComponent_Conditional_11_ng_template_1_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "Default");
    i0.ɵɵelementEnd();
} }
function PaymentSourcesComponent_Conditional_11_ng_template_1_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 14);
    i0.ɵɵlistener("click", function PaymentSourcesComponent_Conditional_11_ng_template_1_Conditional_1_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r3); const data_r4 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.selectDefault(data_r4)); });
    i0.ɵɵtext(1, " Set default ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
} }
function PaymentSourcesComponent_Conditional_11_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, PaymentSourcesComponent_Conditional_11_ng_template_1_Conditional_0_Template, 2, 0, "span")(1, PaymentSourcesComponent_Conditional_11_ng_template_1_Conditional_1_Template, 2, 1, "button", 15);
} if (rf & 2) {
    const data_r4 = ctx.$implicit;
    i0.ɵɵconditional(data_r4.isDefault ? 0 : data_r4.status?.toLowerCase() === "ready" && data_r4.payment_source_type !== "paypal_commerce_venmo" ? 1 : -1);
} }
function PaymentSourcesComponent_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "e-column", 8);
    i0.ɵɵtemplate(1, PaymentSourcesComponent_Conditional_11_ng_template_1_Template, 2, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("allowSorting", false);
} }
function PaymentSourcesComponent_ng_template_16_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 16);
    i0.ɵɵtext(1, "Verify");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r5 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c1, data_r5.payment_method_id));
} }
function PaymentSourcesComponent_ng_template_16_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r5 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(data_r5.status);
} }
function PaymentSourcesComponent_ng_template_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, PaymentSourcesComponent_ng_template_16_Conditional_0_Template, 2, 3, "a", 16)(1, PaymentSourcesComponent_ng_template_16_Conditional_1_Template, 2, 1, "span", 17);
} if (rf & 2) {
    const data_r5 = ctx.$implicit;
    i0.ɵɵconditional(data_r5.payment_source_type === "ach" && data_r5.status?.toLowerCase() === "pending" ? 0 : 1);
} }
export class PaymentSourcesComponent {
    sessions = inject(AuthSessionService);
    individual = inject(IndividualService);
    rows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rows" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    isOrganization = this.sessions.session()?.accountType.toLowerCase() === 'organization';
    ngOnInit() {
        this.load();
    }
    load() {
        const session = this.sessions.session();
        if (!session?.accountId)
            return;
        this.busy.set(true);
        this.error.set('');
        this.individual.getPaymentRows(session).subscribe({
            next: (rows) => {
                this.rows.set(rows);
                this.busy.set(false);
            },
            error: () => {
                this.error.set('Unable to load your wallet. Please try again.');
                this.busy.set(false);
            },
        });
    }
    async selectDefault(row) {
        const session = this.sessions.session();
        if (!session ||
            !this.isOrganization ||
            this.busy() ||
            String(row['status']).toLowerCase() !== 'ready' ||
            row['payment_source_type'] === 'paypal_commerce_venmo')
            return;
        this.busy.set(true);
        this.error.set('');
        const walletId = String(row['wallet_id'] ?? '');
        try {
            const response = await firstValueFrom(this.individual.updateDefaultPaymentSource(session, walletId, {
                default_payment_source: {
                    wallet_id: walletId,
                    payment_method_id: row['payment_method_id'],
                    payment_source_type: row['payment_source_type'],
                    payment_source_id: row['payment_source_id'],
                    payment_source_name: row['payment_source_type'] === 'paypal_commerce_paypal'
                        ? row['account']
                        : `${row['fundType']} - ${row['account']}`,
                    status_state: row['status'],
                },
            }));
            if (!response)
                throw new Error('Default payment source could not be saved.');
            this.load();
        }
        catch {
            this.error.set('Unable to update the default payment source. Please try again.');
            this.busy.set(false);
        }
    }
    static ɵfac = function PaymentSourcesComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || PaymentSourcesComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: PaymentSourcesComponent, selectors: [["app-individual-payment-sources"]], features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService])], decls: 18, vars: 8, consts: [["template", ""], ["title", "Donation", "titleLight", "Wallet", "active", "settings", "heroImage", "/assets/individual-dashboard/wallet.png"], [1, "individual-actions"], ["ejs-button", "", "routerLink", "/addcard", "queryParamsHandling", "preserve", 1, "btn", "custom-btn", "addstoreBtn", "py-2"], ["ejs-button", "", "routerLink", "/addbank", "queryParamsHandling", "preserve", 1, "btn", "custom-btn", "lightBtn", "py-2"], ["role", "status"], [1, "table-responsive", "table-shield-box", "individual-table-wrap", "donation-wallet-table"], [3, "dataSource", "allowPaging", "allowSorting", "pageSettings"], ["headerText", "Default", "width", "140", "textAlign", "Left", "headerTextAlign", "Left", 3, "allowSorting"], ["field", "fundType", "headerText", "Fund Type", "width", "180", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "account", "headerText", "Account", "width", "220", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "accountType", "headerText", "Account Type", "width", "160", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "status", "headerText", "Status", "width", "140", "textAlign", "Left", "headerTextAlign", "Left"], ["role", "alert"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], ["ejs-button", "", "type", "button", 3, "disabled"], [3, "routerLink"], [1, "individual-status-pill"]], template: function PaymentSourcesComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "app-individual-feature-shell", 1)(1, "div", 2)(2, "a", 3);
            i0.ɵɵtext(3, "Add Card");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "a", 4);
            i0.ɵɵtext(5, "Add Bank");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(6, PaymentSourcesComponent_Conditional_6_Template, 2, 0, "p", 5);
            i0.ɵɵconditionalCreate(7, PaymentSourcesComponent_Conditional_7_Template, 4, 2);
            i0.ɵɵelementStart(8, "div", 6)(9, "ejs-grid", 7)(10, "e-columns");
            i0.ɵɵconditionalCreate(11, PaymentSourcesComponent_Conditional_11_Template, 3, 1, "e-column", 8);
            i0.ɵɵelement(12, "e-column", 9)(13, "e-column", 10)(14, "e-column", 11);
            i0.ɵɵelementStart(15, "e-column", 12);
            i0.ɵɵtemplate(16, PaymentSourcesComponent_ng_template_16_Template, 2, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵconditional(ctx.busy() ? 6 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.error() ? 7 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("dataSource", ctx.rows())("allowPaging", true)("allowSorting", true)("pageSettings", i0.ɵɵpureFunction0(7, _c0));
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.isOrganization ? 11 : -1);
        } }, dependencies: [ButtonModule, i1.ButtonComponent, GridModule, i2.GridComponent, i2.ColumnDirective, i2.ColumnsDirective, i2.AggregateColumnDirective, i2.AggregateColumnsDirective, IndividualFeatureShellComponent, RouterLink], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PaymentSourcesComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-payment-sources', imports: [ButtonModule, GridModule, IndividualFeatureShellComponent, RouterLink], providers: [PageService, SearchService, SortService], template: "<app-individual-feature-shell\n  title=\"Donation\"\n  titleLight=\"Wallet\"\n  active=\"settings\"\n  heroImage=\"/assets/individual-dashboard/wallet.png\"\n>\n  <div class=\"individual-actions\">\n    <a\n      ejs-button\n      routerLink=\"/addcard\"\n      queryParamsHandling=\"preserve\"\n      class=\"btn custom-btn addstoreBtn py-2\"\n      >Add Card</a\n    >\n    <a\n      ejs-button\n      routerLink=\"/addbank\"\n      queryParamsHandling=\"preserve\"\n      class=\"btn custom-btn lightBtn py-2\"\n      >Add Bank</a\n    >\n  </div>\n  @if (busy()) {\n    <p role=\"status\">Please wait\u2026</p>\n  }\n  @if (error()) {\n    <p role=\"alert\">{{ error() }}</p>\n    <button ejs-button type=\"button\" [disabled]=\"busy()\" (click)=\"load()\">\n      Retry loading\n    </button>\n  }\n  <div class=\"table-responsive table-shield-box individual-table-wrap donation-wallet-table\">\n    <ejs-grid\n      [dataSource]=\"rows()\"\n      [allowPaging]=\"true\"\n      [allowSorting]=\"true\"\n      [pageSettings]=\"{ pageSize: 20 }\"\n    >\n      <e-columns>\n        @if (isOrganization) {\n          <e-column\n            headerText=\"Default\"\n            width=\"140\"\n            [allowSorting]=\"false\"\n            textAlign=\"Left\"\n            headerTextAlign=\"Left\"\n          >\n            <ng-template #template let-data>\n              @if (data.isDefault) {\n                <span>Default</span>\n              } @else if (\n                data.status?.toLowerCase() === \"ready\" &&\n                data.payment_source_type !== \"paypal_commerce_venmo\"\n              ) {\n                <button\n                  ejs-button\n                  type=\"button\"\n                  [disabled]=\"busy()\"\n                  (click)=\"selectDefault(data)\"\n                >\n                  Set default\n                </button>\n              }\n            </ng-template>\n          </e-column>\n        }\n        <e-column\n          field=\"fundType\"\n          headerText=\"Fund Type\"\n          width=\"180\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          field=\"account\"\n          headerText=\"Account\"\n          width=\"220\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          field=\"accountType\"\n          headerText=\"Account Type\"\n          width=\"160\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          field=\"status\"\n          headerText=\"Status\"\n          width=\"140\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        >\n          <ng-template #template let-data>\n            @if (\n              data.payment_source_type === \"ach\" &&\n              data.status?.toLowerCase() === \"pending\"\n            ) {\n              <a [routerLink]=\"['/verifybankaccount', data.payment_method_id]\"\n                >Verify</a\n              >\n            } @else {\n              <span class=\"individual-status-pill\">{{ data.status }}</span>\n            }\n          </ng-template>\n        </e-column>\n      </e-columns>\n    </ejs-grid>\n  </div>\n</app-individual-feature-shell>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(PaymentSourcesComponent, { className: "PaymentSourcesComponent", filePath: "src/app/features/individual/payment-sources.component.ts", lineNumber: 17 }); })();
