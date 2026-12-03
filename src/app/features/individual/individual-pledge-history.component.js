import { compareGridDates } from "../../shared/ui/grid-date-sort";
import { IndividualFeatureShellComponent } from "./individual-feature-shell.component";
import { CurrencyPipe, DatePipe } from "@angular/common";
import { Component, inject, signal } from "@angular/core";
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ActivatedRoute, RouterLink } from "@angular/router";
import { ButtonModule } from "@syncfusion/ej2-angular-buttons";
import { GridModule, PageService, SearchService, SortService, } from "@syncfusion/ej2-angular-grids";
import { arrayFromApi } from "../reporting/reporting.service";
import { IndividualService } from "./individual.service";
import { numberValue, stringValue } from "./individual-page-support";
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-grids";
const _c0 = () => ({ field: "create_date", direction: "Descending" });
const _c1 = a0 => [a0];
const _c2 = a0 => ({ columns: a0 });
const _c3 = () => ({ pageSize: 10 });
function IndividualPledgeHistoryComponent_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 6);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.receiptError());
} }
function IndividualPledgeHistoryComponent_ng_template_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const data_r2 = ctx.$implicit;
    i0.ɵɵtextInterpolate(data_r2.donationType || data_r2.donation_type || "\u2014");
} }
function IndividualPledgeHistoryComponent_ng_template_35_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 14);
    i0.ɵɵtext(1, "View Receipt");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r3 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("href", data_r3.receiptUrl, i0.ɵɵsanitizeUrl);
} }
function IndividualPledgeHistoryComponent_ng_template_35_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "Not available");
    i0.ɵɵelementEnd();
} }
function IndividualPledgeHistoryComponent_ng_template_35_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, IndividualPledgeHistoryComponent_ng_template_35_Conditional_0_Template, 2, 1, "a", 14)(1, IndividualPledgeHistoryComponent_ng_template_35_Conditional_1_Template, 2, 0, "span");
} if (rf & 2) {
    const data_r3 = ctx.$implicit;
    i0.ɵɵconditional(data_r3.receiptUrl ? 0 : 1);
} }
export class IndividualPledgeHistoryComponent {
    compareGridDates = compareGridDates;
    route = inject(ActivatedRoute);
    individual = inject(IndividualService);
    sessions = inject(AuthSessionService);
    receiptError = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "receiptError" }] : /* istanbul ignore next */ []));
    details = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "details" }] : /* istanbul ignore next */ []));
    rows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rows" }] : /* istanbul ignore next */ []));
    stringValue = stringValue;
    numberValue = numberValue;
    ngOnInit() {
        const organizationId = this.route.snapshot.paramMap.get("organization_id") ?? "";
        const contactId = this.route.snapshot.paramMap.get("donor_contact_id") ?? "";
        const pledgeId = this.route.snapshot.paramMap.get("donor_pledge_id") ?? "";
        this.individual
            .getPledgeHistory(organizationId, contactId, pledgeId)
            .subscribe((result) => {
            if (!result) {
                this.receiptError.set('Unable to load pledge payments. Please reopen the pledge to retry.');
                return;
            }
            this.details.set(result);
            this.rows.set(arrayFromApi(result ?? {}, "pledge_payments"));
            const session = this.sessions.session();
            if (session && this.rows().some(row => row['transaction_id'])) {
                this.individual.getDonationRows(session).subscribe({
                    next: donations => this.rows.update(payments => payments.map(payment => {
                        const donation = donations.find(row => row['transactionid'] === payment['transaction_id']);
                        return { ...payment, donationType: donation?.['donationtype'] || payment['donation_type'] || '', receiptUrl: this.safeReceiptUrl(donation?.['taxReceiptURL']) };
                    })),
                    error: () => this.receiptError.set('Tax receipts could not be loaded. Please reload to retry.'),
                });
            }
        });
    }
    safeReceiptUrl(value) {
        try {
            const url = new URL(String(value || ''));
            return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : '';
        }
        catch {
            return '';
        }
    }
    static ɵfac = function IndividualPledgeHistoryComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || IndividualPledgeHistoryComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IndividualPledgeHistoryComponent, selectors: [["app-individual-pledge-history"]], features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService])], decls: 39, vars: 23, consts: [["platformDateGrid1", ""], ["template", ""], ["title", "Pledge", "titleLight", "Payments", "active", "pledgedonation", "heroImage", "/assets/individual-dashboard/pledge-donate-sm.png"], [1, "individual-web-actions"], ["ejs-button", "", "routerLink", "/individualdashboard/pledgedonation", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2"], [1, "individual-web-card", "pledge-history-panel"], ["role", "alert"], [1, "pledge-history-summary"], [1, "table-responsive", "table-shield-box", "individual-table-wrap"], [1, "campaign-sync-grid", 3, "sortSettings", "dataSource", "allowPaging", "allowSorting", "pageSettings"], ["field", "donationType", "headerText", "Donation Type", "width", "150", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Tax Receipt", "width", "140", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "create_date", "headerText", "Date", "width", "160", "type", "date", "format", "MM/dd/yyyy", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "pledge_amount", "headerText", "Donation", "width", "140", "format", "C2", "textAlign", "Right", "headerTextAlign", "Right"], ["target", "_blank", "rel", "noopener", 3, "href"]], template: function IndividualPledgeHistoryComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "app-individual-feature-shell", 2)(1, "div", 3)(2, "a", 4);
            i0.ɵɵtext(3, "Go Back");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(4, "div", 5);
            i0.ɵɵconditionalCreate(5, IndividualPledgeHistoryComponent_Conditional_5_Template, 2, 1, "p", 6);
            i0.ɵɵelementStart(6, "div", 7)(7, "h2");
            i0.ɵɵtext(8, "Pledge Donation History");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "section")(10, "span");
            i0.ɵɵtext(11, "Due Date:");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "strong");
            i0.ɵɵtext(13);
            i0.ɵɵpipe(14, "date");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(15, "section")(16, "span");
            i0.ɵɵtext(17, "Balance:");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(18, "strong");
            i0.ɵɵtext(19);
            i0.ɵɵpipe(20, "currency");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(21, "section")(22, "span");
            i0.ɵɵtext(23, "YTD:");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(24, "strong");
            i0.ɵɵtext(25);
            i0.ɵɵpipe(26, "currency");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(27, "div", 8)(28, "ejs-grid", 9, 0)(30, "e-columns")(31, "e-column", 10);
            i0.ɵɵtemplate(32, IndividualPledgeHistoryComponent_ng_template_32_Template, 1, 1, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(34, "e-column", 11);
            i0.ɵɵtemplate(35, IndividualPledgeHistoryComponent_ng_template_35_Template, 2, 1, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
            i0.ɵɵelement(37, "e-column", 12)(38, "e-column", 13);
            i0.ɵɵelementEnd()()()()();
        } if (rf & 2) {
            const platformDateGrid1_r4 = i0.ɵɵreference(29);
            i0.ɵɵadvance(5);
            i0.ɵɵconditional(ctx.receiptError() ? 5 : -1);
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(14, 10, ctx.stringValue(ctx.details()?.["due_date"]), "MM/dd/yyyy"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(20, 13, ctx.numberValue(ctx.details()?.["balance"])));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(26, 15, ctx.numberValue(ctx.details()?.["ytd"])));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(20, _c2, i0.ɵɵpureFunction1(18, _c1, i0.ɵɵpureFunction0(17, _c0))))("dataSource", ctx.rows())("allowPaging", true)("allowSorting", true)("pageSettings", i0.ɵɵpureFunction0(22, _c3));
            i0.ɵɵadvance(9);
            i0.ɵɵproperty("sortComparer", ctx.compareGridDates(platformDateGrid1_r4, "create_date"));
        } }, dependencies: [ButtonModule, i1.ButtonComponent, GridModule, i2.GridComponent, i2.ColumnDirective, i2.ColumnsDirective, i2.AggregateColumnDirective, i2.AggregateColumnsDirective, IndividualFeatureShellComponent,
            RouterLink,
            CurrencyPipe,
            DatePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IndividualPledgeHistoryComponent, [{
        type: Component,
        args: [{ selector: "app-individual-pledge-history", imports: [
                    ButtonModule,
                    CurrencyPipe,
                    DatePipe,
                    GridModule,
                    IndividualFeatureShellComponent,
                    RouterLink,
                ], providers: [PageService, SearchService, SortService], template: "<app-individual-feature-shell\n  title=\"Pledge\"\n  titleLight=\"Payments\"\n  active=\"pledgedonation\"\n  heroImage=\"/assets/individual-dashboard/pledge-donate-sm.png\"\n>\n  <div class=\"individual-web-actions\">\n    <a\n      ejs-button\n      routerLink=\"/individualdashboard/pledgedonation\"\n      class=\"ga-back-button btn custom-btn lightBtn py-2\"\n      >Go Back</a\n    >\n  </div>\n  <div class=\"individual-web-card pledge-history-panel\">\n    @if (receiptError()) { <p role=\"alert\">{{ receiptError() }}</p> }\n    <div class=\"pledge-history-summary\">\n      <h2>Pledge Donation History</h2>\n      <section>\n        <span>Due Date:</span\n        ><strong>{{\n          stringValue(details()?.[\"due_date\"]) | date: \"MM/dd/yyyy\"\n        }}</strong>\n      </section>\n      <section>\n        <span>Balance:</span\n        ><strong>{{ numberValue(details()?.[\"balance\"]) | currency }}</strong>\n      </section>\n      <section>\n        <span>YTD:</span\n        ><strong>{{ numberValue(details()?.[\"ytd\"]) | currency }}</strong>\n      </section>\n    </div>\n    <div class=\"table-responsive table-shield-box individual-table-wrap\">\n      <ejs-grid #platformDateGrid1\n        [sortSettings]=\"{\n          columns: [{ field: 'create_date', direction: 'Descending' }],\n        }\"\n        class=\"campaign-sync-grid\"\n        [dataSource]=\"rows()\"\n        [allowPaging]=\"true\"\n        [allowSorting]=\"true\"\n        [pageSettings]=\"{ pageSize: 10 }\"\n      >\n        <e-columns>\n          <e-column field=\"donationType\" headerText=\"Donation Type\" width=\"150\" textAlign=\"Left\" headerTextAlign=\"Left\">\n            <ng-template #template let-data>{{ data.donationType || data.donation_type || '\u2014' }}</ng-template>\n          </e-column>\n          <e-column headerText=\"Tax Receipt\" width=\"140\" textAlign=\"Left\" headerTextAlign=\"Left\">\n            <ng-template #template let-data>\n              @if (data.receiptUrl) { <a [href]=\"data.receiptUrl\" target=\"_blank\" rel=\"noopener\">View Receipt</a> }\n              @else { <span>Not available</span> }\n            </ng-template>\n          </e-column>\n          <e-column\n            [sortComparer]=\"compareGridDates(platformDateGrid1, 'create_date')\"\n            field=\"create_date\"\n            headerText=\"Date\"\n            width=\"160\"\n            type=\"date\"\n            format=\"MM/dd/yyyy\"\n            textAlign=\"Left\"\n            headerTextAlign=\"Left\"\n          ></e-column>\n          <e-column\n            field=\"pledge_amount\"\n            headerText=\"Donation\"\n            width=\"140\"\n            format=\"C2\"\n            textAlign=\"Right\"\n            headerTextAlign=\"Right\"\n          ></e-column>\n        </e-columns>\n      </ejs-grid>\n    </div>\n  </div>\n</app-individual-feature-shell>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IndividualPledgeHistoryComponent, { className: "IndividualPledgeHistoryComponent", filePath: "src/app/features/individual/individual-pledge-history.component.ts", lineNumber: 36 }); })();
