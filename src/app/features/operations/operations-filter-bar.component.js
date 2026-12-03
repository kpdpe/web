import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { SearchComponent } from '../../shared/search/search.component';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
const _c0 = ["*"];
export class OperationsFilterBarComponent {
    search = '';
    label = 'Operations filters';
    searchChange = new EventEmitter();
    resetFilters = new EventEmitter();
    static ɵfac = function OperationsFilterBarComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || OperationsFilterBarComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: OperationsFilterBarComponent, selectors: [["app-operations-filter-bar"]], inputs: { search: "search", label: "label" }, outputs: { searchChange: "searchChange", resetFilters: "resetFilters" }, ngContentSelectors: _c0, decls: 6, vars: 4, consts: [[1, "platform-channel-filters"], [3, "searchModelChange", "searchModel", "hideExportButon", "showSearchButton"], ["ejs-button", "", "type", "button", 1, "platform-filter-reset", 3, "click"]], template: function OperationsFilterBarComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵprojectionDef();
            i0.ɵɵelementStart(0, "section", 0)(1, "div")(2, "app-search", 1);
            i0.ɵɵlistener("searchModelChange", function OperationsFilterBarComponent_Template_app_search_searchModelChange_2_listener($event) { return ctx.searchChange.emit($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵprojection(3);
            i0.ɵɵelementStart(4, "button", 2);
            i0.ɵɵlistener("click", function OperationsFilterBarComponent_Template_button_click_4_listener() { return ctx.resetFilters.emit(); });
            i0.ɵɵtext(5, " Reset Filters ");
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵattribute("aria-label", ctx.label);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("searchModel", ctx.search)("hideExportButon", true)("showSearchButton", true);
        } }, dependencies: [SearchComponent, ButtonModule, i1.ButtonComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(OperationsFilterBarComponent, [{
        type: Component,
        args: [{ selector: 'app-operations-filter-bar', imports: [SearchComponent, ButtonModule], template: "<section class=\"platform-channel-filters\" [attr.aria-label]=\"label\">\r\n  <div>\r\n    <app-search\r\n      [searchModel]=\"search\"\r\n      (searchModelChange)=\"searchChange.emit($event)\"\r\n      [hideExportButon]=\"true\"\r\n      [showSearchButton]=\"true\"\r\n    />\r\n  </div>\r\n  <ng-content />\r\n  <button ejs-button type=\"button\" class=\"platform-filter-reset\" (click)=\"resetFilters.emit()\">\r\n    Reset Filters\r\n  </button>\r\n</section>\r\n", styles: ["/* Operations layout and controls use src/platform-ui.css. */\r\n"] }]
    }], null, { search: [{
            type: Input
        }], label: [{
            type: Input
        }], searchChange: [{
            type: Output
        }], resetFilters: [{
            type: Output
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(OperationsFilterBarComponent, { className: "OperationsFilterBarComponent", filePath: "src/app/features/operations/operations-filter-bar.component.ts", lineNumber: 11 }); })();
