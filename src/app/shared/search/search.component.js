import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@syncfusion/ej2-angular-inputs";
function SearchComponent_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 10);
    i0.ɵɵlistener("click", function SearchComponent_Conditional_7_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.search()); });
    i0.ɵɵtext(1, "Search");
    i0.ɵɵelementEnd();
} }
function SearchComponent_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label", 7);
    i0.ɵɵtext(1, "Pay Type ");
    i0.ɵɵelementStart(2, "ejs-dropdownlist", 11);
    i0.ɵɵtwoWayListener("ngModelChange", function SearchComponent_Conditional_8_Template_ejs_dropdownlist_ngModelChange_2_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.selectedPayType, $event) || (ctx_r1.selectedPayType = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("change", function SearchComponent_Conditional_8_Template_ejs_dropdownlist_change_2_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.onPayTypeChange($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("fields", ctx_r1.fields)("dataSource", ctx_r1.payTypes);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.selectedPayType);
    i0.ɵɵcontrol();
} }
function SearchComponent_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label", 7);
    i0.ɵɵtext(1, "Channel Filter ");
    i0.ɵɵelementStart(2, "ejs-dropdownlist", 11);
    i0.ɵɵtwoWayListener("ngModelChange", function SearchComponent_Conditional_9_Template_ejs_dropdownlist_ngModelChange_2_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.selectedChannel, $event) || (ctx_r1.selectedChannel = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("change", function SearchComponent_Conditional_9_Template_ejs_dropdownlist_change_2_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.onChannelChange($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("fields", ctx_r1.fields)("dataSource", ctx_r1.channels);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.selectedChannel);
    i0.ɵɵcontrol();
} }
function SearchComponent_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 12);
    i0.ɵɵlistener("click", function SearchComponent_Conditional_10_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.exporToExcel()); });
    i0.ɵɵelement(1, "i", 13);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("disabled", ctx_r1.exporting());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.exporting() ? "Exporting\u2026" : "Excel Export", " ");
} }
function SearchComponent_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 9);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.exportError());
} }
export class SearchComponent {
    searchModel = '';
    showSearchButton = false;
    searchModelChange = new EventEmitter();
    grid;
    isFromReport = false;
    exportFileName = 'Report.xlsx';
    isForPayType = false;
    isForChannelFilter = false;
    hideExportButon = false;
    selectedCampaignType = 'ALL';
    selectPayType = new EventEmitter();
    selectChannel = new EventEmitter();
    exporting = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "exporting" }] : /* istanbul ignore next */ []));
    exportError = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "exportError" }] : /* istanbul ignore next */ []));
    selectedPayType = 'all';
    selectedChannel = 'all';
    fields = { text: 'text', value: 'value' };
    payTypes = [
        { text: 'ALL', value: 'all' },
        { text: 'OneTime', value: 'onetime' },
        { text: 'Recurring', value: 'recurring' },
        { text: 'Pledge', value: 'pledge' },
    ];
    channels = [
        { text: 'ALL', value: 'all' },
        { text: 'Store', value: 'store' },
        { text: 'Event', value: 'event' },
        { text: 'Raffle', value: 'raffle' },
        { text: 'Auction', value: 'auction' },
    ];
    search() {
        this.searchModelChange.emit(this.searchModel ?? '');
        this.grid?.search(this.searchModel ?? '');
    }
    async exporToExcel() {
        if (!this.grid || this.exporting())
            return;
        this.exportError.set('');
        this.exporting.set(true);
        try {
            // Include source report-only columns without changing live grid visibility.
            const columns = this.grid
                .getColumns()
                .filter((column) => column.visible !== false ||
                ['applicationfeeamt', 'totalAmount'].includes(column.field ?? ''));
            await this.grid.excelExport({
                fileName: this.exportFileName,
                columns,
                includeHiddenColumn: true,
            });
        }
        catch {
            this.exportError.set('Unable to export this report. Please try again.');
        }
        finally {
            this.exporting.set(false);
        }
    }
    onPayTypeChange(event) {
        if (event.itemData?.value)
            this.selectPayType.emit(event.itemData.value);
    }
    onChannelChange(event) {
        if (event.itemData?.value)
            this.selectChannel.emit(event.itemData.value.toLowerCase());
    }
    setSelectedChannel(value) {
        this.selectedCampaignType = value;
        this.selectedChannel = value.toLowerCase();
    }
    static ɵfac = function SearchComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SearchComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SearchComponent, selectors: [["app-search"]], inputs: { searchModel: "searchModel", showSearchButton: "showSearchButton", grid: "grid", isFromReport: "isFromReport", exportFileName: "exportFileName", isForPayType: "isForPayType", isForChannelFilter: "isForChannelFilter", hideExportButon: "hideExportButon", selectedCampaignType: "selectedCampaignType" }, outputs: { searchModelChange: "searchModelChange", selectPayType: "selectPayType", selectChannel: "selectChannel" }, decls: 12, vars: 9, consts: [[1, "filter-top-grid"], [1, "form-search-grid"], [1, "input-search-box"], [1, "sr-only"], ["aria-hidden", "true", 1, "bi", "bi-search", "platform-search-icon"], ["placeholder", "Search records\u2026", 3, "ngModelChange", "showClearButton", "ngModel"], ["ejs-button", "", "type", "button", "iconCss", "bi bi-search", 1, "platform-search-submit"], [1, "campaign-filter"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", "excel-btn", 3, "disabled"], ["role", "alert", 1, "e-error"], ["ejs-button", "", "type", "button", "iconCss", "bi bi-search", 1, "platform-search-submit", 3, "click"], [3, "ngModelChange", "change", "fields", "dataSource", "ngModel"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", "excel-btn", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-file-earmark-excel-fill"]], template: function SearchComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "div", 1)(2, "label", 2)(3, "span", 3);
            i0.ɵɵtext(4, "Search records");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(5, "i", 4);
            i0.ɵɵelementStart(6, "ejs-textbox", 5);
            i0.ɵɵtwoWayListener("ngModelChange", function SearchComponent_Template_ejs_textbox_ngModelChange_6_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.searchModel, $event) || (ctx.searchModel = $event); return $event; });
            i0.ɵɵlistener("ngModelChange", function SearchComponent_Template_ejs_textbox_ngModelChange_6_listener() { return ctx.search(); });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(7, SearchComponent_Conditional_7_Template, 2, 0, "button", 6);
            i0.ɵɵconditionalCreate(8, SearchComponent_Conditional_8_Template, 3, 3, "label", 7);
            i0.ɵɵconditionalCreate(9, SearchComponent_Conditional_9_Template, 3, 3, "label", 7);
            i0.ɵɵconditionalCreate(10, SearchComponent_Conditional_10_Template, 3, 2, "button", 8);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(11, SearchComponent_Conditional_11_Template, 2, 1, "p", 9);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance();
            i0.ɵɵclassProp("platform-search-with-button", ctx.showSearchButton);
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("showClearButton", true);
            i0.ɵɵtwoWayProperty("ngModel", ctx.searchModel);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.showSearchButton ? 7 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.isFromReport && ctx.isForPayType ? 8 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.isFromReport && ctx.isForChannelFilter ? 9 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.isFromReport && !ctx.hideExportButon ? 10 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.exportError() ? 11 : -1);
        } }, dependencies: [FormsModule, i1.NgControlStatus, i1.NgModel, ButtonModule, i2.ButtonComponent, DropDownListModule, i3.DropDownListComponent, TextBoxModule, i4.TextBoxComponent], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  min-width: 0;\n}\n.form-search-grid[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: end;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.input-search-box[_ngcontent-%COMP%], \n.campaign-filter[_ngcontent-%COMP%] {\n  display: block;\n  min-width: 12rem;\n  max-width: 100%;\n}\n.excel-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SearchComponent, [{
        type: Component,
        args: [{ selector: 'app-search', imports: [FormsModule, ButtonModule, DropDownListModule, TextBoxModule], template: "<div class=\"filter-top-grid\">\r\n  <div class=\"form-search-grid\" [class.platform-search-with-button]=\"showSearchButton\">\r\n    <label class=\"input-search-box\">\r\n      <span class=\"sr-only\">Search records</span>\r\n      <i class=\"bi bi-search platform-search-icon\" aria-hidden=\"true\"></i>\r\n      <ejs-textbox\r\n        placeholder=\"Search records\u2026\"\r\n        [showClearButton]=\"true\"\r\n        [(ngModel)]=\"searchModel\"\r\n        (ngModelChange)=\"search()\"\r\n      ></ejs-textbox>\r\n    </label>\r\n    @if (showSearchButton) {\r\n      <button ejs-button type=\"button\" class=\"platform-search-submit\" iconCss=\"bi bi-search\" (click)=\"search()\">Search</button>\r\n    }\r\n    @if (isFromReport && isForPayType) {\r\n      <label class=\"campaign-filter\"\r\n        >Pay Type\r\n        <ejs-dropdownlist\r\n          [fields]=\"fields\"\r\n          [dataSource]=\"payTypes\"\r\n          [(ngModel)]=\"selectedPayType\"\r\n          (change)=\"onPayTypeChange($any($event))\"\r\n        ></ejs-dropdownlist>\r\n      </label>\r\n    }\r\n    @if (isFromReport && isForChannelFilter) {\r\n      <label class=\"campaign-filter\"\r\n        >Channel Filter\r\n        <ejs-dropdownlist\r\n          [fields]=\"fields\"\r\n          [dataSource]=\"channels\"\r\n          [(ngModel)]=\"selectedChannel\"\r\n          (change)=\"onChannelChange($any($event))\"\r\n        ></ejs-dropdownlist>\r\n      </label>\r\n    }\r\n    @if (isFromReport && !hideExportButon) {\r\n      <button\r\n        ejs-button\r\n        type=\"button\"\r\n        class=\"btn custom-btn pinkBtn excel-btn\"\r\n        [disabled]=\"exporting()\"\r\n        (click)=\"exporToExcel()\"\r\n      >\r\n        <i class=\"bi bi-file-earmark-excel-fill\" aria-hidden=\"true\"></i>\r\n        {{ exporting() ? \"Exporting\u2026\" : \"Excel Export\" }}\r\n      </button>\r\n    }\r\n  </div>\r\n  @if (exportError()) {\r\n    <p role=\"alert\" class=\"e-error\">{{ exportError() }}</p>\r\n  }\r\n</div>\r\n", styles: ["/* Source SearchComponent form-search-grid/filter-top-grid layout, using shared Web styles. */\n:host {\n  display: block;\n  min-width: 0;\n}\n.form-search-grid {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: end;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.input-search-box,\n.campaign-filter {\n  display: block;\n  min-width: 12rem;\n  max-width: 100%;\n}\n.excel-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n"] }]
    }], null, { searchModel: [{
            type: Input
        }], showSearchButton: [{
            type: Input
        }], searchModelChange: [{
            type: Output
        }], grid: [{
            type: Input
        }], isFromReport: [{
            type: Input
        }], exportFileName: [{
            type: Input
        }], isForPayType: [{
            type: Input
        }], isForChannelFilter: [{
            type: Input
        }], hideExportButon: [{
            type: Input
        }], selectedCampaignType: [{
            type: Input
        }], selectPayType: [{
            type: Output
        }], selectChannel: [{
            type: Output
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SearchComponent, { className: "SearchComponent", filePath: "src/app/shared/search/search.component.ts", lineNumber: 14 }); })();
