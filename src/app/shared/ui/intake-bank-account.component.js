import { Component, computed, effect, inject, input, output, signal } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { firstValueFrom } from 'rxjs';
import { CampaignService } from '../../features/campaign/campaign.service';
import { appEnvironment } from '../../core/config/app-environment';
import { arrayFromApi } from '../../core/api/api-response';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-dropdowns";
function IntakeBankAccountComponent_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 3);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.message());
} }
export class IntakeBankAccountComponent {
    campaigns = inject(CampaignService);
    organizationId = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "organizationId" }] : /* istanbul ignore next */ []));
    selected = input(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selected" }] : /* istanbul ignore next */ []));
    selectedChange = output();
    accounts = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "accounts" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    message = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []));
    fields = { text: 'label', value: 'id' };
    options = computed(() => this.accounts().map((account) => ({
        ...account,
        label: account.default
            ? 'Default'
            : [account.bank_name, account.last4 ? '•••• ' + account.last4 : '']
                .filter(Boolean)
                .join(' '),
    })), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "options" }] : /* istanbul ignore next */ []));
    constructor() {
        effect(() => {
            const organization = this.organizationId();
            if (organization)
                void this.load(organization);
        });
    }
    async load(organization = this.organizationId()) {
        try {
            const response = await firstValueFrom(this.campaigns.getExternalBankAccounts(organization));
            if (organization === this.organizationId())
                this.accounts.set(arrayFromApi(response, 'accounts'));
        }
        catch {
            this.message.set('Unable to load bank accounts. Please retry.');
        }
    }
    select(id) {
        const account = this.accounts().find((account) => account.id === id);
        if (account)
            this.selectedChange.emit(account);
    }
    async add() {
        if (this.busy() || !this.organizationId())
            return;
        const organization = this.organizationId();
        this.busy.set(true);
        this.message.set('');
        try {
            const { loadStripe } = await import('@stripe/stripe-js');
            const stripe = await loadStripe(appEnvironment.stripePublishableKey);
            if (!stripe)
                throw new Error('Stripe unavailable');
            const secret = await firstValueFrom(this.campaigns.createExternalBankAccountSession(organization));
            if (typeof secret !== 'string' || !secret)
                throw new Error('Session unavailable');
            const result = await stripe.collectBankAccountToken({ clientSecret: secret });
            if (result.error) {
                this.message.set(result.error.message || 'Unable to connect bank account.');
                return;
            }
            if (!result.token?.id || organization !== this.organizationId())
                return;
            await firstValueFrom(this.campaigns.attachExternalBankAccount(organization, result.token.id));
            await this.load(organization);
            this.message.set('Bank account added. Select it above and save the intake settings.');
        }
        catch {
            this.message.set('Unable to connect bank account. Please retry.');
        }
        finally {
            this.busy.set(false);
        }
    }
    static ɵfac = function IntakeBankAccountComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || IntakeBankAccountComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IntakeBankAccountComponent, selectors: [["app-intake-bank-account"]], inputs: { organizationId: [1, "organizationId"], selected: [1, "selected"] }, outputs: { selectedChange: "selectedChange" }, decls: 9, vars: 10, consts: [["popupHeight", "300px", "placeholder", "Select bank account", 3, "change", "dataSource", "fields", "value", "enabled", "allowFiltering", "zIndex"], [1, "intake-bank-actions"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], ["role", "status"]], template: function IntakeBankAccountComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "label");
            i0.ɵɵtext(1, "Selected Bank Account ");
            i0.ɵɵelementStart(2, "ejs-dropdownlist", 0);
            i0.ɵɵlistener("change", function IntakeBankAccountComponent_Template_ejs_dropdownlist_change_2_listener($event) { return ctx.select($event.value); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(3, "div", 1)(4, "button", 2);
            i0.ɵɵlistener("click", function IntakeBankAccountComponent_Template_button_click_4_listener() { return ctx.add(); });
            i0.ɵɵtext(5);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "button", 2);
            i0.ɵɵlistener("click", function IntakeBankAccountComponent_Template_button_click_6_listener() { return ctx.load(); });
            i0.ɵɵtext(7, "Refresh");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(8, IntakeBankAccountComponent_Conditional_8_Template, 2, 1, "p", 3);
        } if (rf & 2) {
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("dataSource", ctx.options())("fields", ctx.fields)("value", ctx.selected()?.id)("enabled", !ctx.busy())("allowFiltering", true)("zIndex", 1100);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.busy());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.busy() ? "Connecting\u2026" : "Add Bank Account", " ");
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.busy());
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.message() ? 8 : -1);
        } }, dependencies: [ButtonModule, i1.ButtonComponent, DropDownListModule, i2.DropDownListComponent], styles: ["[_nghost-%COMP%] {\n  display: grid;\n  gap: 12px;\n}\n.intake-bank-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IntakeBankAccountComponent, [{
        type: Component,
        args: [{ selector: 'app-intake-bank-account', imports: [ButtonModule, DropDownListModule], template: "<label\n  >Selected Bank Account\n  <ejs-dropdownlist\n    [dataSource]=\"options()\"\n    [fields]=\"fields\"\n    [value]=\"selected()?.id\"\n    (change)=\"select($event.value)\"\n    [enabled]=\"!busy()\"\n    [allowFiltering]=\"true\"\n    popupHeight=\"300px\"\n    [zIndex]=\"1100\"\n    placeholder=\"Select bank account\"\n  ></ejs-dropdownlist>\n</label>\n<div class=\"intake-bank-actions\">\n  <button ejs-button type=\"button\" [disabled]=\"busy()\" (click)=\"add()\">\n    {{ busy() ? 'Connecting\u2026' : 'Add Bank Account' }}\n  </button>\n  <button ejs-button type=\"button\" [disabled]=\"busy()\" (click)=\"load()\">Refresh</button>\n</div>\n@if (message()) {\n  <p role=\"status\">{{ message() }}</p>\n}\n", styles: [":host {\n  display: grid;\n  gap: 12px;\n}\n.intake-bank-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n"] }]
    }], () => [], { organizationId: [{ type: i0.Input, args: [{ isSignal: true, alias: "organizationId", required: true }] }], selected: [{ type: i0.Input, args: [{ isSignal: true, alias: "selected", required: false }] }], selectedChange: [{ type: i0.Output, args: ["selectedChange"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IntakeBankAccountComponent, { className: "IntakeBankAccountComponent", filePath: "src/app/shared/ui/intake-bank-account.component.ts", lineNumber: 21 }); })();
