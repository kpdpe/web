import { compareGridDates } from "../../shared/ui/grid-date-sort";
import { IndividualFeatureShellComponent } from "./individual-feature-shell.component";
import { DialogModule } from "@syncfusion/ej2-angular-popups";
import { DatePipe } from "@angular/common";
import { Component, inject, signal } from "@angular/core";
import { RouterLink } from "@angular/router";
import { ButtonModule } from "@syncfusion/ej2-angular-buttons";
import { GridModule, PageService, SearchService, SortService, ToolbarService, } from "@syncfusion/ej2-angular-grids";
import { AuthSessionService } from "../../core/auth/auth-session.service";
import { IndividualService } from "./individual.service";
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-popups";
import * as i3 from "@syncfusion/ej2-angular-grids";
const _c0 = () => ["Search"];
const _c1 = () => ({ field: "paid_date", direction: "Descending" });
const _c2 = a0 => [a0];
const _c3 = a0 => ({ columns: a0 });
const _c4 = () => [20, 50, 100, 200];
const _c5 = a0 => ({ pageSize: 20, pageSizes: a0 });
const _c6 = (a0, a1) => ["/individual/recuringsetup", a0, a1];
function NewuiIndividualRecurringDonationsComponent_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 5);
    i0.ɵɵtext(1, "Please wait\u2026");
    i0.ɵɵelementEnd();
} }
function NewuiIndividualRecurringDonationsComponent_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 5);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.message());
} }
function NewuiIndividualRecurringDonationsComponent_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "p", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 18);
    i0.ɵɵlistener("click", function NewuiIndividualRecurringDonationsComponent_Conditional_6_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.load()); });
    i0.ɵɵtext(3, "Retry loading");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy());
} }
function NewuiIndividualRecurringDonationsComponent_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 19);
    i0.ɵɵlistener("close", function NewuiIndividualRecurringDonationsComponent_Conditional_7_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.pendingDelete.set(null)); });
    i0.ɵɵelementStart(1, "p");
    i0.ɵɵtext(2, "Cancel this recurring donation and stop its future scheduled payments?");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 18);
    i0.ɵɵlistener("click", function NewuiIndividualRecurringDonationsComponent_Conditional_7_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.confirmDelete()); });
    i0.ɵɵtext(4, " Cancel Recurring Donation ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 18);
    i0.ɵɵlistener("click", function NewuiIndividualRecurringDonationsComponent_Conditional_7_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.pendingDelete.set(null)); });
    i0.ɵɵtext(6, " Keep Donation ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("visible", true)("isModal", true)("width", 420)("showCloseIcon", !ctx_r0.busy())("closeOnEscape", !ctx_r0.busy());
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
} }
function NewuiIndividualRecurringDonationsComponent_ng_template_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
    i0.ɵɵpipe(1, "date");
} if (rf & 2) {
    const data_r4 = ctx.$implicit;
    i0.ɵɵtextInterpolate(data_r4.paid_date ? i0.ɵɵpipeBind2(1, 1, data_r4.paid_date, "MM/dd/yyyy") : "-");
} }
function NewuiIndividualRecurringDonationsComponent_ng_template_22_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "a", 20);
    i0.ɵɵelement(1, "i", 21);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 22);
    i0.ɵɵlistener("click", function NewuiIndividualRecurringDonationsComponent_ng_template_22_Template_button_click_2_listener() { const data_r6 = i0.ɵɵrestoreView(_r5).$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.pendingDelete.set(data_r6)); });
    i0.ɵɵelement(3, "i", 23);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r6 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction2(2, _c6, data_r6.target_source_id, data_r6.schedule_payment_id));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy() || !data_r6.schedule_payment_id);
} }
export class NewuiIndividualRecurringDonationsComponent {
    compareGridDates = compareGridDates;
    sessions = inject(AuthSessionService);
    individual = inject(IndividualService);
    rows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rows" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    error = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    message = signal(history.state?.givingSaved === true ? 'Donation saved successfully.' : '', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []));
    pendingDelete = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pendingDelete" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        this.load();
    }
    load() {
        const session = this.sessions.session();
        if (!session?.accountId)
            return;
        this.busy.set(true);
        this.error.set("");
        this.individual.getRecurringRows(session).subscribe({
            next: (rows) => {
                this.rows.set(rows);
                this.busy.set(false);
            },
            error: () => {
                this.error.set("Unable to load recurring donations. Please try again.");
                this.busy.set(false);
            },
        });
    }
    confirmDelete() {
        const session = this.sessions.session();
        const payment = this.pendingDelete();
        if (!session?.accountId || !payment?.schedule_payment_id || this.busy())
            return;
        this.busy.set(true);
        this.error.set("");
        this.message.set("");
        this.individual
            .deleteRecurringDonation(session, payment.schedule_payment_id)
            .subscribe({
            next: () => {
                this.pendingDelete.set(null);
                this.message.set("Recurring donation cancelled successfully.");
                this.load();
            },
            error: () => {
                this.error.set("Unable to cancel the recurring donation. Please try again.");
                this.busy.set(false);
            },
        });
    }
    static ɵfac = function NewuiIndividualRecurringDonationsComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || NewuiIndividualRecurringDonationsComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: NewuiIndividualRecurringDonationsComponent, selectors: [["app-individual-recurring-donations"]], features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService, ToolbarService])], decls: 24, vars: 23, consts: [["platformDateGrid1", ""], ["template", ""], ["title", "Recurring", "titleLight", "Donations", "active", "recurringdonations", "heroImage", "/assets/individual-dashboard/data--analysis.png"], [1, "individual-actions"], ["ejs-button", "", "routerLink", "/individualdashboard", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2"], ["role", "status"], ["header", "Cancel Recurring Donation", 3, "visible", "isModal", "width", "showCloseIcon", "closeOnEscape"], [1, "table-responsive", "table-shield-box", "individual-table-wrap"], [3, "dataSource", "allowSelection", "allowPaging", "allowSorting", "toolbar", "sortSettings", "pageSettings"], ["field", "payee_account_name", "headerText", "Organization", "width", "180", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "target_source_name", "headerText", "Campaign Name", "width", "200", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "amount", "headerText", "Amount", "width", "110", "format", "C2", "type", "number", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "frequency", "headerText", "Frequency", "width", "150", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "payment_source_name", "headerText", "Payment Source", "width", "150", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "paid_date", "headerText", "Paid Date", "width", "140", "type", "date", "format", "MM/dd/yyyy", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "next_due_date", "headerText", "Next Due Date", "width", "150", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["headerText", "Action", "width", "140", "textAlign", "Center", "headerTextAlign", "Center", 3, "allowSorting"], ["role", "alert"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], ["header", "Cancel Recurring Donation", 3, "close", "visible", "isModal", "width", "showCloseIcon", "closeOnEscape"], ["title", "Edit recurring donation", "aria-label", "Edit recurring donation", 1, "btn-apply", "editbtn", 3, "routerLink"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "title", "Cancel recurring donation", "aria-label", "Cancel recurring donation", 1, "btn", "btn-apply", "deleteBtnList", "btn-trash-action", "p-0", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-trash2"]], template: function NewuiIndividualRecurringDonationsComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "app-individual-feature-shell", 2)(1, "div", 3)(2, "a", 4);
            i0.ɵɵtext(3, "Go Back");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(4, NewuiIndividualRecurringDonationsComponent_Conditional_4_Template, 2, 0, "p", 5);
            i0.ɵɵconditionalCreate(5, NewuiIndividualRecurringDonationsComponent_Conditional_5_Template, 2, 1, "p", 5);
            i0.ɵɵconditionalCreate(6, NewuiIndividualRecurringDonationsComponent_Conditional_6_Template, 4, 2);
            i0.ɵɵconditionalCreate(7, NewuiIndividualRecurringDonationsComponent_Conditional_7_Template, 7, 7, "ejs-dialog", 6);
            i0.ɵɵelementStart(8, "div", 7)(9, "ejs-grid", 8, 0)(11, "e-columns");
            i0.ɵɵelement(12, "e-column", 9)(13, "e-column", 10)(14, "e-column", 11)(15, "e-column", 12)(16, "e-column", 13);
            i0.ɵɵelementStart(17, "e-column", 14);
            i0.ɵɵtemplate(18, NewuiIndividualRecurringDonationsComponent_ng_template_18_Template, 2, 4, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
            i0.ɵɵelement(20, "e-column", 15);
            i0.ɵɵelementStart(21, "e-column", 16);
            i0.ɵɵtemplate(22, NewuiIndividualRecurringDonationsComponent_ng_template_22_Template, 4, 5, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()()()()();
        } if (rf & 2) {
            const platformDateGrid1_r7 = i0.ɵɵreference(10);
            i0.ɵɵadvance(4);
            i0.ɵɵconditional(ctx.busy() ? 4 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.message() ? 5 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.error() ? 6 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.pendingDelete() ? 7 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("dataSource", ctx.rows())("allowSelection", false)("allowPaging", true)("allowSorting", true)("toolbar", i0.ɵɵpureFunction0(14, _c0))("sortSettings", i0.ɵɵpureFunction1(18, _c3, i0.ɵɵpureFunction1(16, _c2, i0.ɵɵpureFunction0(15, _c1))))("pageSettings", i0.ɵɵpureFunction1(21, _c5, i0.ɵɵpureFunction0(20, _c4)));
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("sortComparer", ctx.compareGridDates(platformDateGrid1_r7, "paid_date"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("sortComparer", ctx.compareGridDates(platformDateGrid1_r7, "next_due_date"));
            i0.ɵɵadvance();
            i0.ɵɵproperty("allowSorting", false);
        } }, dependencies: [ButtonModule, i1.ButtonComponent, DialogModule, i2.DialogComponent, GridModule, i3.GridComponent, i3.ColumnDirective, i3.ColumnsDirective, i3.AggregateColumnDirective, i3.AggregateColumnsDirective, IndividualFeatureShellComponent,
            RouterLink,
            DatePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(NewuiIndividualRecurringDonationsComponent, [{
        type: Component,
        args: [{ selector: "app-individual-recurring-donations", imports: [
                    ButtonModule,
                    DatePipe,
                    DialogModule,
                    GridModule,
                    IndividualFeatureShellComponent,
                    RouterLink,
                ], providers: [PageService, SearchService, SortService, ToolbarService], template: "<app-individual-feature-shell\n  title=\"Recurring\"\n  titleLight=\"Donations\"\n  active=\"recurringdonations\"\n  heroImage=\"/assets/individual-dashboard/data--analysis.png\"\n>\n  <div class=\"individual-actions\">\n    <a\n      ejs-button\n      routerLink=\"/individualdashboard\"\n      class=\"ga-back-button btn custom-btn lightBtn py-2\"\n      >Go Back</a\n    >\n  </div>\n  @if (busy()) {\n    <p role=\"status\">Please wait\u2026</p>\n  }\n  @if (message()) {\n    <p role=\"status\">{{ message() }}</p>\n  }\n  @if (error()) {\n    <p role=\"alert\">{{ error() }}</p>\n    <button ejs-button type=\"button\" [disabled]=\"busy()\" (click)=\"load()\">Retry loading</button>\n  }\n  @if (pendingDelete()) {\n    <ejs-dialog\n      header=\"Cancel Recurring Donation\"\n      [visible]=\"true\"\n      [isModal]=\"true\"\n      [width]=\"420\"\n      [showCloseIcon]=\"!busy()\"\n      [closeOnEscape]=\"!busy()\"\n      (close)=\"pendingDelete.set(null)\"\n    >\n      <p>Cancel this recurring donation and stop its future scheduled payments?</p>\n      <button ejs-button type=\"button\" [disabled]=\"busy()\" (click)=\"confirmDelete()\">\n        Cancel Recurring Donation\n      </button>\n      <button ejs-button type=\"button\" [disabled]=\"busy()\" (click)=\"pendingDelete.set(null)\">\n        Keep Donation\n      </button>\n    </ejs-dialog>\n  }\n  <div class=\"table-responsive table-shield-box individual-table-wrap\">\n    <ejs-grid\n      #platformDateGrid1\n      [dataSource]=\"rows()\"\n      [allowSelection]=\"false\"\n      [allowPaging]=\"true\"\n      [allowSorting]=\"true\"\n      [toolbar]=\"['Search']\"\n      [sortSettings]=\"{\n        columns: [{ field: 'paid_date', direction: 'Descending' }],\n      }\"\n      [pageSettings]=\"{ pageSize: 20, pageSizes: [20, 50, 100, 200] }\"\n    >\n      <e-columns>\n        <e-column\n          field=\"payee_account_name\"\n          headerText=\"Organization\"\n          width=\"180\"\n          clipMode=\"EllipsisWithTooltip\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          field=\"target_source_name\"\n          headerText=\"Campaign Name\"\n          width=\"200\"\n          clipMode=\"EllipsisWithTooltip\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          field=\"amount\"\n          headerText=\"Amount\"\n          width=\"110\"\n          format=\"C2\"\n          type=\"number\"\n          textAlign=\"Right\"\n          headerTextAlign=\"Right\"\n        />\n        <e-column\n          field=\"frequency\"\n          headerText=\"Frequency\"\n          width=\"150\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          field=\"payment_source_name\"\n          headerText=\"Payment Source\"\n          width=\"150\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          [sortComparer]=\"compareGridDates(platformDateGrid1, 'paid_date')\"\n          field=\"paid_date\"\n          headerText=\"Paid Date\"\n          width=\"140\"\n          type=\"date\"\n          format=\"MM/dd/yyyy\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        >\n          <ng-template #template let-data>{{\n            data.paid_date ? (data.paid_date | date: 'MM/dd/yyyy') : '-'\n          }}</ng-template>\n        </e-column>\n        <e-column\n          [sortComparer]=\"compareGridDates(platformDateGrid1, 'next_due_date')\"\n          field=\"next_due_date\"\n          headerText=\"Next Due Date\"\n          width=\"150\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          headerText=\"Action\"\n          width=\"140\"\n          [allowSorting]=\"false\"\n          textAlign=\"Center\"\n          headerTextAlign=\"Center\"\n        >\n          <ng-template #template let-data>\n            <a\n              [routerLink]=\"[\n                '/individual/recuringsetup',\n                data.target_source_id,\n                data.schedule_payment_id,\n              ]\"\n              class=\"btn-apply editbtn\"\n              title=\"Edit recurring donation\"\n              aria-label=\"Edit recurring donation\"\n              ><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i>\n            </a>\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"btn btn-apply deleteBtnList btn-trash-action p-0\"\n              title=\"Cancel recurring donation\"\n              aria-label=\"Cancel recurring donation\"\n              [disabled]=\"busy() || !data.schedule_payment_id\"\n              (click)=\"pendingDelete.set(data)\"\n            >\n              <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n            </button>\n          </ng-template>\n        </e-column>\n      </e-columns>\n    </ejs-grid>\n  </div>\n</app-individual-feature-shell>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(NewuiIndividualRecurringDonationsComponent, { className: "NewuiIndividualRecurringDonationsComponent", filePath: "src/app/features/individual/newui-individual-recurring-donations.component.ts", lineNumber: 33 }); })();
