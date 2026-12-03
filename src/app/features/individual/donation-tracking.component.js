import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { CurrencyPipe } from '@angular/common';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { Component, inject, ViewChild, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DateRangePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, PageService, SortService, SearchService, ToolbarService, ExcelExportService, } from '@syncfusion/ej2-angular-grids';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { IndividualService } from './individual.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-inputs";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@angular/forms";
import * as i4 from "@syncfusion/ej2-angular-calendars";
import * as i5 from "@syncfusion/ej2-angular-dropdowns";
import * as i6 from "@syncfusion/ej2-angular-grids";
const _c0 = ["grid"];
const _c1 = () => ({ field: "transactionDate", direction: "Descending" });
const _c2 = a0 => [a0];
const _c3 = a0 => ({ columns: a0 });
const _c4 = () => ({ pageSize: 8 });
function DonationTrackingComponent_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function DonationTrackingComponent_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 3);
    i0.ɵɵtext(1, "Loading donations\u2026");
    i0.ɵɵelementEnd();
} }
function DonationTrackingComponent_Conditional_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 11);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "currency");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(2, 1, ctx_r0.totalDonation(), "USD"));
} }
function DonationTrackingComponent_Conditional_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "Loading\u2026");
    i0.ɵɵelementEnd();
} }
function DonationTrackingComponent_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.totalError());
} }
function DonationTrackingComponent_ng_template_40_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 28);
    i0.ɵɵelement(1, "i", 29);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("href", ctx, i0.ɵɵsanitizeUrl);
} }
function DonationTrackingComponent_ng_template_40_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, DonationTrackingComponent_ng_template_40_Conditional_0_Template, 2, 1, "a", 28);
} if (rf & 2) {
    let tmp_5_0;
    const data_r2 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵconditional((tmp_5_0 = ctx_r0.receiptUrl(data_r2.taxReceiptURL)) ? 0 : -1, tmp_5_0);
} }
export class DonationTrackingComponent {
    compareGridDates = compareGridDates;
    sessions = inject(AuthSessionService);
    individual = inject(IndividualService);
    grid;
    allRows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "allRows" }] : /* istanbul ignore next */ []));
    rows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rows" }] : /* istanbul ignore next */ []));
    years = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "years" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    totalDonation = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "totalDonation" }] : /* istanbul ignore next */ []));
    totalError = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "totalError" }] : /* istanbul ignore next */ []));
    exportingPdf = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "exportingPdf" }] : /* istanbul ignore next */ []));
    selectedYear = null;
    today = new Date();
    form = inject(FormBuilder).group({
        dateRange: [
            [
                new Date(this.today.getFullYear() - 1, this.today.getMonth(), this.today.getDate()),
                this.today,
            ],
        ],
    });
    ngOnInit() {
        const session = this.sessions.session();
        if (!session)
            return;
        this.individual.getDonationTotal(session).subscribe({
            next: (total) => this.totalDonation.set(total),
            error: () => this.totalError.set('Unable to load the total donation amount.'),
        });
        this.loading.set(true);
        this.individual.getDonationRows(session).subscribe({
            next: (rows) => {
                this.allRows.set([...rows]);
                this.years.set([
                    ...new Set(rows
                        .map((row) => row['transactionDate']?.getFullYear())
                        .filter((year) => year != null && Number.isFinite(year))),
                ].sort((a, b) => b - a));
                this.loading.set(false);
                this.applyFilter();
            },
            error: () => {
                this.loading.set(false);
                this.error.set('Unable to load donations. Please try again.');
            },
        });
    }
    applyFilter() {
        const range = this.form.controls.dateRange.value;
        if (!range?.[0] || !range?.[1]) {
            this.error.set('Select a valid date range.');
            return;
        }
        const start = new Date(range[0]);
        start.setHours(0, 0, 0, 0);
        const end = new Date(range[1]);
        end.setHours(23, 59, 59, 999);
        if (!Number.isFinite(+start) || !Number.isFinite(+end) || start > end) {
            this.error.set('Select a valid date range.');
            return;
        }
        this.error.set('');
        this.rows.set(this.allRows().filter((row) => row.transactionDate && +row.transactionDate >= +start && +row.transactionDate <= +end));
    }
    receiptUrl(value) {
        try {
            const url = new URL(String(value || '').trim());
            return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
        }
        catch {
            return '';
        }
    }
    exportExcel(event) {
        if (event.item?.id?.endsWith('_excelexport'))
            void this.grid?.excelExport({ fileName: 'Campaign Donations.xlsx' });
    }
    searchDonations(value) {
        this.grid?.search(value ?? '');
    }
    exportDonations() {
        void this.grid?.excelExport({ fileName: 'Campaign Donations.xlsx' });
    }
    async downloadPDF() {
        if (this.exportingPdf())
            return;
        if (!this.selectedYear) {
            this.error.set('Please select a year first.');
            return;
        }
        this.error.set('');
        this.exportingPdf.set(true);
        try {
            const year = this.selectedYear;
            const filteredData = this.allRows().filter((item) => {
                const itemYear = new Date(item.transactiondate).getFullYear();
                return itemYear === year;
            });
            const { default: jsPDF } = await import('jspdf');
            const { default: autoTable } = await import('jspdf-autotable');
            const doc = new jsPDF();
            // 1. Add logo (replace with base64 or image URL)
            const logoImg = '/assets/giveanywhere-logo.png'; // <-- Replace this with actual base64 image
            doc.addImage(logoImg, 'PNG', 14, 10, 40, 15); // (x, y, width, height)
            // 2. Centered Title
            doc.setFontSize(14);
            doc.setFont('helvetica', 'bold');
            const title = `${year} TAX Donations`;
            const pageWidth = doc.internal.pageSize.getWidth();
            const titleTextWidth = doc.getTextWidth(title);
            doc.text(title, (pageWidth - titleTextWidth) / 2, 18);
            // 3. Green underline
            doc.setDrawColor(0, 200, 0); // Green
            doc.setLineWidth(0.5);
            doc.line(14, 30, pageWidth - 14, 30); // x1, y1, x2, y2
            // 4. Thank you message
            doc.setFontSize(12);
            doc.setFont('helvetica', 'bold');
            doc.text('Thank you for giving!', 14, 39);
            // 5. Prepare table data
            const grouped = new Map();
            let totalAmount = 0;
            // Group by organization name
            filteredData.forEach((item) => {
                const date = new Date(item.transactiondate);
                const formattedDate = `${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getDate().toString().padStart(2, '0')}/${date.getFullYear()}`;
                const amount = parseFloat(item.giveamount);
                totalAmount += amount;
                const row = [
                    item.organizationname,
                    item.transactionid || 'N/A',
                    formattedDate,
                    `$${amount.toFixed(2)}`,
                ];
                if (!grouped.has(item.organizationname)) {
                    grouped.set(item.organizationname, []);
                }
                grouped.get(item.organizationname)?.push({ row, amount });
            });
            // Now build tableBody
            const tableBody = [];
            grouped.forEach((items, orgName) => {
                let groupSum = 0;
                items.forEach((entry) => {
                    tableBody.push(entry.row);
                    groupSum += entry.amount;
                });
                // Add subtotal row after each group
                tableBody.push([
                    {
                        content: 'Sum',
                        colSpan: 3,
                        styles: { halign: 'right', fontStyle: 'bold' },
                    },
                    { content: `$${groupSum.toFixed(2)}`, styles: { fontStyle: 'bold' } },
                ]);
            });
            // Final total row
            tableBody.push([
                {
                    content: 'Total Amount',
                    colSpan: 3,
                    styles: {
                        halign: 'right',
                        fontStyle: 'bold',
                        fillColor: [240, 240, 240],
                    },
                },
                {
                    content: `$${totalAmount.toFixed(2)}`,
                    styles: { fontStyle: 'bold', fillColor: [240, 240, 240] },
                },
            ]);
            // 6. Render the table
            autoTable(doc, {
                startY: 43,
                head: [['Organization', 'Transaction ID', 'Date', 'Amount']],
                body: tableBody,
                theme: 'grid',
                styles: {
                    fontSize: 10,
                    cellPadding: 3,
                },
                headStyles: {
                    fillColor: [0, 0, 0],
                    textColor: [255, 255, 255],
                    fontStyle: 'bold',
                },
            });
            // Get Y-position after table
            const finalY = doc.lastAutoTable.finalY || 50;
            // 7. Add appreciation paragraph
            doc.setFontSize(11);
            doc.setFont('helvetica', 'normal');
            const message = `Thank you so much for your generous donation. Your support means so much to us. Your generosity will make a huge difference!`;
            doc.text(message, 14, finalY + 10, {
                maxWidth: doc.internal.pageSize.getWidth() - 28, // to wrap nicely
            });
            doc.save(`Tax_Donations_${year}.pdf`);
        }
        catch {
            this.error.set('Unable to download donations. Please try again.');
        }
        finally {
            this.exportingPdf.set(false);
        }
    }
    static ɵfac = function DonationTrackingComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || DonationTrackingComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: DonationTrackingComponent, selectors: [["app-donation-tracking"]], viewQuery: function DonationTrackingComponent_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.grid = _t.first);
        } }, features: [i0.ɵɵProvidersFeature([PageService, SortService, SearchService, ToolbarService, ExcelExportService])], decls: 42, vars: 28, consts: [["platformDateGrid1", "", "grid", ""], ["template", ""], ["role", "alert"], ["role", "status"], [1, "donation-tracking-filters", 3, "ngSubmit", "formGroup"], ["formControlName", "dateRange", "placeholder", "Select a range", 3, "firstDayOfWeek"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "addstoreBtn", 3, "disabled"], ["popupHeight", "280px", "placeholder", "Select Year", 3, "change", "allowFiltering", "dataSource"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-download"], [1, "individual-section-title", "donation-tracking-total"], [1, "green-txt"], [1, "donation-tracking-toolbar"], [1, "donation-tracking-search"], ["placeholder", "Search...", "aria-label", "Search donations", 3, "input", "change", "showClearButton"], ["aria-hidden", "true", 1, "bi", "bi-search"], ["aria-hidden", "true", 1, "bi", "bi-file-earmark-excel"], [1, "table-responsive", "table-shield-box", "individual-table-wrap"], [1, "campaign-sync-grid", 3, "sortSettings", "dataSource", "allowSorting", "allowPaging", "allowSelection", "pageSettings", "allowExcelExport"], ["field", "transactionDate", "headerText", "Date", "width", "120", "type", "date", "format", "MM/dd/yyyy", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "giveMethod", "headerText", "Currency Type", "width", "130", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "organizationname", "headerText", "Organization", "width", "200", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "campaignName", "headerText", "Campaign Name", "width", "200", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "amount", "headerText", "Amount", "width", "120", "format", "C2", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "accountType", "headerText", "Type", "width", "130", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "statusstate", "headerText", "Status", "width", "130", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "donationtype", "headerText", "Donation Type", "width", "140", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "taxReceiptURL", "headerText", "Tax Receipt Link", "width", "140", "textAlign", "Left", "headerTextAlign", "Left", 3, "allowSorting"], ["target", "_blank", "rel", "noopener noreferrer", "title", "View Receipt", "aria-label", "View Receipt", 1, "btn-apply", 3, "href"], ["aria-hidden", "true", 1, "bi", "bi-info-circle-fill", "ms-2", "pdfInfoIcon"]], template: function DonationTrackingComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵconditionalCreate(0, DonationTrackingComponent_Conditional_0_Template, 2, 1, "p", 2);
            i0.ɵɵconditionalCreate(1, DonationTrackingComponent_Conditional_1_Template, 2, 0, "p", 3);
            i0.ɵɵelementStart(2, "form", 4);
            i0.ɵɵlistener("ngSubmit", function DonationTrackingComponent_Template_form_ngSubmit_2_listener() { return ctx.applyFilter(); });
            i0.ɵɵelementStart(3, "label");
            i0.ɵɵtext(4, "Date Range");
            i0.ɵɵelement(5, "ejs-daterangepicker", 5);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "button", 6);
            i0.ɵɵtext(7, "Apply");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "label");
            i0.ɵɵtext(9, "Year");
            i0.ɵɵelementStart(10, "ejs-dropdownlist", 7);
            i0.ɵɵlistener("change", function DonationTrackingComponent_Template_ejs_dropdownlist_change_10_listener($event) { return ctx.selectedYear = $event.value; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "button", 8);
            i0.ɵɵlistener("click", function DonationTrackingComponent_Template_button_click_11_listener() { return ctx.downloadPDF(); });
            i0.ɵɵelement(12, "i", 9);
            i0.ɵɵtext(13);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(14, "h2", 10);
            i0.ɵɵtext(15, " Total Donation: ");
            i0.ɵɵconditionalCreate(16, DonationTrackingComponent_Conditional_16_Template, 3, 4, "span", 11)(17, DonationTrackingComponent_Conditional_17_Template, 2, 0, "span");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(18, DonationTrackingComponent_Conditional_18_Template, 2, 1, "p", 2);
            i0.ɵɵelementStart(19, "div", 12)(20, "div", 13)(21, "ejs-textbox", 14);
            i0.ɵɵlistener("input", function DonationTrackingComponent_Template_ejs_textbox_input_21_listener($event) { return ctx.searchDonations($event.value); })("change", function DonationTrackingComponent_Template_ejs_textbox_change_21_listener($event) { return ctx.searchDonations($event.value); });
            i0.ɵɵelementEnd();
            i0.ɵɵelement(22, "i", 15);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "button", 8);
            i0.ɵɵlistener("click", function DonationTrackingComponent_Template_button_click_23_listener() { return ctx.exportDonations(); });
            i0.ɵɵelement(24, "i", 16);
            i0.ɵɵtext(25, " Excel Export ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(26, "div", 17)(27, "ejs-grid", 18, 0)(30, "e-columns");
            i0.ɵɵelement(31, "e-column", 19)(32, "e-column", 20)(33, "e-column", 21)(34, "e-column", 22)(35, "e-column", 23)(36, "e-column", 24)(37, "e-column", 25)(38, "e-column", 26);
            i0.ɵɵelementStart(39, "e-column", 27);
            i0.ɵɵtemplate(40, DonationTrackingComponent_ng_template_40_Template, 1, 1, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()()()();
        } if (rf & 2) {
            const platformDateGrid1_r3 = i0.ɵɵreference(28);
            i0.ɵɵconditional(ctx.error() ? 0 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.loading() ? 1 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("firstDayOfWeek", 1);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.loading());
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("allowFiltering", true)("dataSource", ctx.years());
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.loading());
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1(" ", ctx.exportingPdf() ? "Preparing PDF\u2026" : "Download Donations", " ");
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.totalDonation() !== null ? 16 : !ctx.totalError() ? 17 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.totalError() ? 18 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("showClearButton", true);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.loading());
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(25, _c3, i0.ɵɵpureFunction1(23, _c2, i0.ɵɵpureFunction0(22, _c1))))("dataSource", ctx.rows())("allowSorting", true)("allowPaging", true)("allowSelection", false)("pageSettings", i0.ɵɵpureFunction0(27, _c4))("allowExcelExport", true);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("sortComparer", ctx.compareGridDates(platformDateGrid1_r3, "transactionDate"));
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("allowSorting", false);
        } }, dependencies: [TextBoxModule, i1.TextBoxComponent, ButtonModule, i2.ButtonComponent, ReactiveFormsModule, i3.ɵNgNoValidate, i3.NgControlStatus, i3.NgControlStatusGroup, i3.FormGroupDirective, i3.FormControlName, DateRangePickerModule, i4.DateRangePickerComponent, DropDownListModule, i5.DropDownListComponent, GridModule, i6.GridComponent, i6.ColumnDirective, i6.ColumnsDirective, i6.AggregateColumnDirective, i6.AggregateColumnsDirective, CurrencyPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(DonationTrackingComponent, [{
        type: Component,
        args: [{ selector: 'app-donation-tracking', imports: [
                    CurrencyPipe,
                    TextBoxModule,
                    ButtonModule,
                    ReactiveFormsModule,
                    DateRangePickerModule,
                    DropDownListModule,
                    GridModule,
                ], providers: [PageService, SortService, SearchService, ToolbarService, ExcelExportService], template: "@if (error()) {\n  <p role=\"alert\">{{ error() }}</p>\n}\n@if (loading()) {\n  <p role=\"status\">Loading donations\u2026</p>\n}\n<form\n  [formGroup]=\"form\"\n  (ngSubmit)=\"applyFilter()\"\n  class=\"donation-tracking-filters\"\n>\n  <label\n    >Date Range<ejs-daterangepicker\n      [firstDayOfWeek]=\"1\"\n      formControlName=\"dateRange\"\n      placeholder=\"Select a range\"\n  /></label>\n  <button ejs-button type=\"submit\" class=\"btn custom-btn addstoreBtn\" [disabled]=\"loading()\">Apply</button>\n  <label\n    >Year<ejs-dropdownlist popupHeight=\"280px\" [allowFiltering]=\"true\"\n      [dataSource]=\"years()\"\n      placeholder=\"Select Year\"\n      (change)=\"selectedYear = $event.value\"\n  /></label>\n  <button\n    ejs-button\n    type=\"button\"\n    class=\"btn custom-btn pinkBtn\"\n    [disabled]=\"loading()\"\n    (click)=\"downloadPDF()\"\n  >\n    <i class=\"bi bi-download\" aria-hidden=\"true\"></i> {{ exportingPdf() ? \"Preparing PDF\u2026\" : \"Download Donations\" }}\n  </button>\n</form>\n<h2 class=\"individual-section-title donation-tracking-total\">\n  Total Donation:\n  @if (totalDonation() !== null) {\n    <span class=\"green-txt\">{{ totalDonation() | currency:'USD' }}</span>\n  } @else if (!totalError()) {\n    <span>Loading\u2026</span>\n  }\n</h2>\n@if (totalError()) { <p role=\"alert\">{{ totalError() }}</p> }\n<div class=\"donation-tracking-toolbar\">\n  <div class=\"donation-tracking-search\">\n    <ejs-textbox placeholder=\"Search...\" aria-label=\"Search donations\" [showClearButton]=\"true\"\n      (input)=\"searchDonations($event.value)\" (change)=\"searchDonations($event.value)\" />\n    <i class=\"bi bi-search\" aria-hidden=\"true\"></i>\n  </div>\n  <button ejs-button type=\"button\" class=\"btn custom-btn pinkBtn\"\n    [disabled]=\"loading()\" (click)=\"exportDonations()\">\n    <i class=\"bi bi-file-earmark-excel\" aria-hidden=\"true\"></i> Excel Export\n  </button>\n</div>\n<div class=\"table-responsive table-shield-box individual-table-wrap\">\n  <ejs-grid #platformDateGrid1\n    [sortSettings]=\"{\n      columns: [{ field: 'transactionDate', direction: 'Descending' }],\n    }\"\n    #grid\n    class=\"campaign-sync-grid\"\n    [dataSource]=\"rows()\"\n    [allowSorting]=\"true\"\n    [allowPaging]=\"true\"\n    [allowSelection]=\"false\"\n    [pageSettings]=\"{ pageSize: 8 }\"\n    [allowExcelExport]=\"true\"\n  >\n    <e-columns>\n      <e-column\n        [sortComparer]=\"compareGridDates(platformDateGrid1, 'transactionDate')\"\n        field=\"transactionDate\"\n        headerText=\"Date\"\n        width=\"120\"\n        type=\"date\"\n        format=\"MM/dd/yyyy\"\n        textAlign=\"Left\"\n        headerTextAlign=\"Left\"\n      />\n      <e-column\n        field=\"giveMethod\"\n        headerText=\"Currency Type\"\n        width=\"130\"\n        textAlign=\"Left\"\n        headerTextAlign=\"Left\"\n      />\n      <e-column\n        field=\"organizationname\"\n        headerText=\"Organization\"\n        width=\"200\"\n        clipMode=\"EllipsisWithTooltip\"\n        textAlign=\"Left\"\n        headerTextAlign=\"Left\"\n      />\n      <e-column\n        field=\"campaignName\"\n        headerText=\"Campaign Name\"\n        width=\"200\"\n        clipMode=\"EllipsisWithTooltip\"\n        textAlign=\"Left\"\n        headerTextAlign=\"Left\"\n      />\n      <e-column\n        field=\"amount\"\n        headerText=\"Amount\"\n        width=\"120\"\n        format=\"C2\"\n        textAlign=\"Right\"\n        headerTextAlign=\"Right\"\n      />\n      <e-column\n        field=\"accountType\"\n        headerText=\"Type\"\n        width=\"130\"\n        textAlign=\"Left\"\n        headerTextAlign=\"Left\"\n      />\n      <e-column\n        field=\"statusstate\"\n        headerText=\"Status\"\n        width=\"130\"\n        textAlign=\"Left\"\n        headerTextAlign=\"Left\"\n      />\n      <e-column\n        field=\"donationtype\"\n        headerText=\"Donation Type\"\n        width=\"140\"\n        textAlign=\"Left\"\n        headerTextAlign=\"Left\"\n      />\n      <e-column\n        field=\"taxReceiptURL\" headerText=\"Tax Receipt Link\"\n        width=\"140\"\n        [allowSorting]=\"false\"\n        textAlign=\"Left\"\n        headerTextAlign=\"Left\"\n      >\n        <ng-template #template let-data>\n          @if (receiptUrl(data.taxReceiptURL); as url) {\n            <a\n              [href]=\"url\"\n              target=\"_blank\"\n              rel=\"noopener noreferrer\"\n              class=\"btn-apply\"\n              title=\"View Receipt\"\n              aria-label=\"View Receipt\"\n              ><i\n                class=\"bi bi-info-circle-fill ms-2 pdfInfoIcon\"\n                aria-hidden=\"true\"\n              ></i\n            ></a>\n          }\n        </ng-template>\n      </e-column>\n    </e-columns>\n  </ejs-grid>\n</div>\n" }]
    }], null, { grid: [{
            type: ViewChild,
            args: ['grid']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(DonationTrackingComponent, { className: "DonationTrackingComponent", filePath: "src/app/features/individual/donation-tracking.component.ts", lineNumber: 37 }); })();
