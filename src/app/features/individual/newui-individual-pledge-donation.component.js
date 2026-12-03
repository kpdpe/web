import { compareGridDates } from "../../shared/ui/grid-date-sort";
import { IndividualFeatureShellComponent } from "./individual-feature-shell.component";
import { DialogModule } from "@syncfusion/ej2-angular-popups";
import { Component, inject, signal } from "@angular/core";
import { RouterLink } from "@angular/router";
import { ButtonModule } from "@syncfusion/ej2-angular-buttons";
import { GridModule, PageService, SearchService, SortService, ToolbarService, } from "@syncfusion/ej2-angular-grids";
import { AuthSessionService } from "../../core/auth/auth-session.service";
import { appEnvironment } from "../../core/config/app-environment";
import { IndividualService } from "./individual.service";
import { activeSession } from "./individual-page-support";
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-grids";
import * as i3 from "@syncfusion/ej2-angular-popups";
const _c0 = () => ({ givingKind: "pledge" });
const _c1 = () => ({ field: "due_date", direction: "Descending" });
const _c2 = a0 => [a0];
const _c3 = a0 => ({ columns: a0 });
const _c4 = () => ["Search"];
const _c5 = () => ({ pageSize: 10 });
const _c6 = () => ({ class: "pledge-action-cell" });
const _c7 = (a0, a1, a2) => ["/individualpledgedonationhistory", a0, a1, a2];
const _c8 = (a0, a1) => ["/individual/pledgedonation", a0, a1];
function NewuiIndividualPledgeDonationComponent_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 6);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function NewuiIndividualPledgeDonationComponent_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 7);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.message);
} }
function NewuiIndividualPledgeDonationComponent_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 7);
    i0.ɵɵtext(1, "Please wait\u2026");
    i0.ɵɵelementEnd();
} }
function NewuiIndividualPledgeDonationComponent_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 17);
    i0.ɵɵlistener("close", function NewuiIndividualPledgeDonationComponent_Conditional_9_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.pendingDelete.set(null)); });
    i0.ɵɵelementStart(1, "p");
    i0.ɵɵtext(2, "Are you sure you want to delete this pledge donation?");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 18);
    i0.ɵɵlistener("click", function NewuiIndividualPledgeDonationComponent_Conditional_9_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.confirmDelete()); });
    i0.ɵɵtext(4, "Delete");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 18);
    i0.ɵɵlistener("click", function NewuiIndividualPledgeDonationComponent_Conditional_9_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.pendingDelete.set(null)); });
    i0.ɵɵtext(6, " Cancel ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("visible", true)("isModal", true)("width", 420)("showCloseIcon", !ctx_r0.busy())("closeOnEscape", !ctx_r0.busy());
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
} }
function NewuiIndividualPledgeDonationComponent_ng_template_20_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 22);
    i0.ɵɵelement(1, "img", 27);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("href", ctx, i0.ɵɵsanitizeUrl);
} }
function NewuiIndividualPledgeDonationComponent_ng_template_20_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 19)(1, "a", 20);
    i0.ɵɵelement(2, "img", 21);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(3, NewuiIndividualPledgeDonationComponent_ng_template_20_Conditional_3_Template, 2, 1, "a", 22);
    i0.ɵɵelementStart(4, "a", 23);
    i0.ɵɵelement(5, "i", 24);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 25);
    i0.ɵɵlistener("click", function NewuiIndividualPledgeDonationComponent_ng_template_20_Template_button_click_6_listener() { const data_r4 = i0.ɵɵrestoreView(_r3).$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.pendingDelete.set(data_r4)); });
    i0.ɵɵelement(7, "i", 26);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    let tmp_5_0;
    const data_r4 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction3(4, _c7, data_r4.organization_id, data_r4.donor_contact_id, data_r4.donor_pledge_id));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional((tmp_5_0 = ctx_r0.paymentUrl(data_r4)) ? 3 : -1, tmp_5_0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction2(8, _c8, data_r4.campaign_id, data_r4.donor_pledge_id));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy() || !data_r4.donor_pledge_id);
} }
export class NewuiIndividualPledgeDonationComponent {
    compareGridDates = compareGridDates;
    sessions = inject(AuthSessionService);
    individual = inject(IndividualService);
    rows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rows" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    error = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    message = history.state?.givingSaved === true ? 'Pledge saved successfully.' : '';
    pendingDelete = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pendingDelete" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        this.load();
    }
    load() {
        const session = activeSession(this.sessions);
        if (!session)
            return;
        this.busy.set(true);
        this.error.set("");
        this.individual.getPledgeRows(session).subscribe({
            next: (rows) => {
                this.rows.set(rows);
                this.busy.set(false);
            },
            error: () => {
                this.error.set("Unable to load pledge donations. Please try again.");
                this.busy.set(false);
            },
        });
    }
    paymentUrl(row) {
        const parts = [
            row["organization_id"],
            row["donor_contact_id"],
            row["donor_pledge_id"],
            row["balance_amount"],
        ];
        const balance = Number(row["balance_amount"]);
        if (!Number.isFinite(balance) || balance <= 0 ||
            parts.some((value) => value == null || String(value).trim() === ""))
            return "";
        return `${appEnvironment.paymentIntakeUrl}:${parts.map((value) => encodeURIComponent(String(value))).join(":")}:us&key=&whitelabel=0`;
    }
    confirmDelete() {
        const session = activeSession(this.sessions), row = this.pendingDelete();
        if (!session || !row?.["donor_pledge_id"] || this.busy())
            return;
        this.busy.set(true);
        this.error.set("");
        this.individual
            .deletePledge(session, String(row["donor_pledge_id"]))
            .subscribe({
            next: () => {
                this.pendingDelete.set(null);
                this.load();
            },
            error: () => {
                this.error.set("Unable to delete the pledge donation. Please try again.");
                this.busy.set(false);
            },
        });
    }
    static ɵfac = function NewuiIndividualPledgeDonationComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || NewuiIndividualPledgeDonationComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: NewuiIndividualPledgeDonationComponent, selectors: [["app-individual-pledge-donation"]], features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService, ToolbarService])], decls: 22, vars: 23, consts: [["platformDateGrid1", ""], ["template", ""], ["title", "Pledge", "titleLight", "Donations", "active", "pledgedonation", "heroImage", "/assets/individual-dashboard/pledge-donate-sm.png"], [1, "individual-actions"], ["ejs-button", "", "routerLink", "/individualdashboard", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2"], ["ejs-button", "", "routerLink", "/individualdashboard/individualdonor", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "queryParams"], ["role", "alert"], ["role", "status"], ["header", "Delete Pledge Donation", 3, "visible", "isModal", "width", "showCloseIcon", "closeOnEscape"], [1, "table-responsive", "table-shield-box", "individual-table-wrap"], ["width", "100%", "height", "320", 1, "campaign-sync-grid", "pledge-grid", 3, "sortSettings", "dataSource", "allowPaging", "allowSorting", "toolbar", "pageSettings"], ["field", "organization", "headerText", "Organization", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "campaign", "headerText", "Campaign", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "pledge_amount", "headerText", "Pledge Amount", "width", "140", "format", "C2", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "balance_amount", "headerText", "Pledge Balance", "width", "140", "format", "C2", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "due_date", "headerText", "Due Date", "width", "120", "type", "date", "format", "MM/dd/yyyy", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["headerText", "Action", "width", "240", "minWidth", "180", "textAlign", "Center", "headerTextAlign", "Center", 3, "customAttributes", "allowSorting"], ["header", "Delete Pledge Donation", 3, "close", "visible", "isModal", "width", "showCloseIcon", "closeOnEscape"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], [1, "pledge-row-actions"], ["title", "Pledge Donation History", "aria-label", "Pledge Donation History", 1, "btn-apply", 3, "routerLink"], ["src", "/assets/individual-dashboard/data-analytics.png", "alt", "", "width", "24"], ["title", "Make Pledge Payment", "aria-label", "Make Pledge Payment", 1, "btn-apply", 3, "href"], ["title", "Edit Pledge Donation", "aria-label", "Edit Pledge Donation", 1, "btn-apply", "editbtn", 3, "routerLink"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "title", "Delete Pledge Donation", "aria-label", "Delete Pledge Donation", 1, "btn", "deleteBtnList", "btn-trash-action", "p-0", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], ["src", "/assets/individual-dashboard/donation-pledge-icon.png", "alt", "", "width", "24"]], template: function NewuiIndividualPledgeDonationComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "app-individual-feature-shell", 2)(1, "div", 3)(2, "a", 4);
            i0.ɵɵtext(3, "Go Back");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "a", 5);
            i0.ɵɵtext(5, "Add Pledge");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(6, NewuiIndividualPledgeDonationComponent_Conditional_6_Template, 2, 1, "p", 6);
            i0.ɵɵconditionalCreate(7, NewuiIndividualPledgeDonationComponent_Conditional_7_Template, 2, 1, "p", 7);
            i0.ɵɵconditionalCreate(8, NewuiIndividualPledgeDonationComponent_Conditional_8_Template, 2, 0, "p", 7);
            i0.ɵɵconditionalCreate(9, NewuiIndividualPledgeDonationComponent_Conditional_9_Template, 7, 7, "ejs-dialog", 8);
            i0.ɵɵelementStart(10, "div", 9)(11, "ejs-grid", 10, 0)(13, "e-columns");
            i0.ɵɵelement(14, "e-column", 11)(15, "e-column", 12)(16, "e-column", 13)(17, "e-column", 14)(18, "e-column", 15);
            i0.ɵɵelementStart(19, "e-column", 16);
            i0.ɵɵtemplate(20, NewuiIndividualPledgeDonationComponent_ng_template_20_Template, 8, 11, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()()()()();
        } if (rf & 2) {
            const platformDateGrid1_r5 = i0.ɵɵreference(12);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("queryParams", i0.ɵɵpureFunction0(14, _c0));
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.error() ? 6 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.message ? 7 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.busy() ? 8 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.pendingDelete() ? 9 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(18, _c3, i0.ɵɵpureFunction1(16, _c2, i0.ɵɵpureFunction0(15, _c1))))("dataSource", ctx.rows())("allowPaging", true)("allowSorting", true)("toolbar", i0.ɵɵpureFunction0(20, _c4))("pageSettings", i0.ɵɵpureFunction0(21, _c5));
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("sortComparer", ctx.compareGridDates(platformDateGrid1_r5, "due_date"));
            i0.ɵɵadvance();
            i0.ɵɵproperty("customAttributes", i0.ɵɵpureFunction0(22, _c6))("allowSorting", false);
        } }, dependencies: [ButtonModule, i1.ButtonComponent, GridModule, i2.GridComponent, i2.ColumnDirective, i2.ColumnsDirective, i2.AggregateColumnDirective, i2.AggregateColumnsDirective, IndividualFeatureShellComponent,
            RouterLink,
            DialogModule, i3.DialogComponent], styles: [".pledge-row-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0;\n  white-space: nowrap;\n}\n.pledge-row-actions[_ngcontent-%COMP%]    > a[_ngcontent-%COMP%], \n.pledge-row-actions[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  min-width: 24px;\n  flex: 0 0 24px;\n  padding: 0;\n  margin: 0;\n  border: 0;\n  background: transparent;\n  box-shadow: none;\n  vertical-align: middle;\n}\n.pledge-row-actions[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  width: 16px;\n  height: 16px;\n  min-height: 0;\n  object-fit: contain;\n}\n.pledge-row-actions[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  display: block;\n  width: 16px;\n  height: 16px;\n  font-size: 16px;\n  line-height: 16px;\n}\n[_nghost-%COMP%]     .pledge-grid.e-grid .pledge-action-cell {\n  padding-left: 8px;\n  padding-right: 8px;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(NewuiIndividualPledgeDonationComponent, [{
        type: Component,
        args: [{ selector: "app-individual-pledge-donation", imports: [
                    ButtonModule,
                    GridModule,
                    IndividualFeatureShellComponent,
                    RouterLink,
                    DialogModule,
                ], providers: [PageService, SearchService, SortService, ToolbarService], template: "<app-individual-feature-shell\n  title=\"Pledge\"\n  titleLight=\"Donations\"\n  active=\"pledgedonation\"\n  heroImage=\"/assets/individual-dashboard/pledge-donate-sm.png\"\n>\n  <div class=\"individual-actions\">\n    <a\n      ejs-button\n      routerLink=\"/individualdashboard\"\n      class=\"ga-back-button btn custom-btn lightBtn py-2\"\n      >Go Back</a\n    ><a\n      ejs-button\n      routerLink=\"/individualdashboard/individualdonor\"\n      [queryParams]=\"{ givingKind: 'pledge' }\"\n      class=\"btn custom-btn addstoreBtn py-2\"\n      >Add Pledge</a\n    >\n  </div>\n  @if (error()) {\n    <p role=\"alert\">{{ error() }}</p>\n  }\n  @if (message) {\n    <p role=\"status\">{{ message }}</p>\n  }\n  @if (busy()) {\n    <p role=\"status\">Please wait\u2026</p>\n  }\n  @if (pendingDelete()) {\n    <ejs-dialog\n      header=\"Delete Pledge Donation\"\n      [visible]=\"true\"\n      [isModal]=\"true\"\n      [width]=\"420\"\n      [showCloseIcon]=\"!busy()\"\n      [closeOnEscape]=\"!busy()\"\n      (close)=\"pendingDelete.set(null)\"\n    >\n      <p>Are you sure you want to delete this pledge donation?</p>\n      <button ejs-button type=\"button\" [disabled]=\"busy()\" (click)=\"confirmDelete()\">Delete</button>\n      <button ejs-button type=\"button\" [disabled]=\"busy()\" (click)=\"pendingDelete.set(null)\">\n        Cancel\n      </button>\n    </ejs-dialog>\n  }\n  <div class=\"table-responsive table-shield-box individual-table-wrap\">\n    <ejs-grid\n      #platformDateGrid1\n      [sortSettings]=\"{\n        columns: [{ field: 'due_date', direction: 'Descending' }],\n      }\"\n      width=\"100%\"\n      height=\"320\"\n      class=\"campaign-sync-grid pledge-grid\"\n      [dataSource]=\"rows()\"\n      [allowPaging]=\"true\"\n      [allowSorting]=\"true\"\n      [toolbar]=\"['Search']\"\n      [pageSettings]=\"{ pageSize: 10 }\"\n    >\n      <e-columns>\n        <e-column\n          field=\"organization\"\n          headerText=\"Organization\"\n          width=\"220\"\n          clipMode=\"EllipsisWithTooltip\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          field=\"campaign\"\n          headerText=\"Campaign\"\n          width=\"220\"\n          clipMode=\"EllipsisWithTooltip\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          field=\"pledge_amount\"\n          headerText=\"Pledge Amount\"\n          width=\"140\"\n          format=\"C2\"\n          textAlign=\"Right\"\n          headerTextAlign=\"Right\"\n        />\n        <e-column\n          field=\"balance_amount\"\n          headerText=\"Pledge Balance\"\n          width=\"140\"\n          format=\"C2\"\n          textAlign=\"Right\"\n          headerTextAlign=\"Right\"\n        />\n        <e-column\n          [sortComparer]=\"compareGridDates(platformDateGrid1, 'due_date')\"\n          field=\"due_date\"\n          headerText=\"Due Date\"\n          width=\"120\"\n          type=\"date\"\n          format=\"MM/dd/yyyy\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          headerText=\"Action\"\n          width=\"240\"\n          minWidth=\"180\"\n          [customAttributes]=\"{ class: 'pledge-action-cell' }\"\n          [allowSorting]=\"false\"\n          textAlign=\"Center\"\n          headerTextAlign=\"Center\"\n        >\n          <ng-template #template let-data>\n            <div class=\"pledge-row-actions\">\n              <a\n                [routerLink]=\"[\n                  '/individualpledgedonationhistory',\n                  data.organization_id,\n                  data.donor_contact_id,\n                  data.donor_pledge_id,\n                ]\"\n                class=\"btn-apply\"\n                title=\"Pledge Donation History\"\n                aria-label=\"Pledge Donation History\"\n                ><img src=\"/assets/individual-dashboard/data-analytics.png\" alt=\"\" width=\"24\"\n              /></a>\n              @if (paymentUrl(data); as url) {\n                <a\n                  [href]=\"url\"\n                  class=\"btn-apply\"\n                  title=\"Make Pledge Payment\"\n                  aria-label=\"Make Pledge Payment\"\n                  ><img\n                    src=\"/assets/individual-dashboard/donation-pledge-icon.png\"\n                    alt=\"\"\n                    width=\"24\"\n                /></a>\n              }\n              <a\n                [routerLink]=\"[\n                  '/individual/pledgedonation',\n                  data.campaign_id,\n                  data.donor_pledge_id,\n                ]\"\n                class=\"btn-apply editbtn\"\n                title=\"Edit Pledge Donation\"\n                aria-label=\"Edit Pledge Donation\"\n                ><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i\n              ></a>\n              <button\n                ejs-button\n                type=\"button\"\n                class=\"btn deleteBtnList btn-trash-action p-0\"\n                title=\"Delete Pledge Donation\"\n                aria-label=\"Delete Pledge Donation\"\n                [disabled]=\"busy() || !data.donor_pledge_id\"\n                (click)=\"pendingDelete.set(data)\"\n              >\n                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n              </button>\n            </div>\n          </ng-template>\n        </e-column>\n      </e-columns>\n    </ejs-grid>\n  </div>\n</app-individual-feature-shell>\n", styles: [".pledge-row-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0;\n  white-space: nowrap;\n}\n.pledge-row-actions > a,\n.pledge-row-actions > button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  min-width: 24px;\n  flex: 0 0 24px;\n  padding: 0;\n  margin: 0;\n  border: 0;\n  background: transparent;\n  box-shadow: none;\n  vertical-align: middle;\n}\n.pledge-row-actions img {\n  display: block;\n  width: 16px;\n  height: 16px;\n  min-height: 0;\n  object-fit: contain;\n}\n.pledge-row-actions i {\n  display: block;\n  width: 16px;\n  height: 16px;\n  font-size: 16px;\n  line-height: 16px;\n}\n:host ::ng-deep .pledge-grid.e-grid .pledge-action-cell {\n  padding-left: 8px;\n  padding-right: 8px;\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(NewuiIndividualPledgeDonationComponent, { className: "NewuiIndividualPledgeDonationComponent", filePath: "src/app/features/individual/newui-individual-pledge-donation.component.ts", lineNumber: 38 }); })();
