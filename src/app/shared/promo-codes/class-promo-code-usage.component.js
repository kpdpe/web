import { compareGridDates } from "../ui/grid-date-sort";
import { Component, EventEmitter, Input, Output, inject, signal, } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators, } from "@angular/forms";
import { ButtonModule } from "@syncfusion/ej2-angular-buttons";
import { DateRangePickerModule } from "@syncfusion/ej2-angular-calendars";
import { CheckBoxSelectionService, MultiSelectModule, } from "@syncfusion/ej2-angular-dropdowns";
import { AggregateService, ExcelExportService, GridModule, PageService, SearchService, SortService, } from "@syncfusion/ej2-angular-grids";
import { finalize, forkJoin } from "rxjs";
import { AuthSessionService, organizationIdFor, } from "../../core/auth/auth-session.service";
import { ClassService, arrayFromApi, } from "../../features/class/class.service";
import { SearchComponent } from "../search/search.component";
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-calendars";
import * as i4 from "@syncfusion/ej2-angular-dropdowns";
import * as i5 from "@syncfusion/ej2-angular-grids";
const _c0 = () => ({ field: "classDate", direction: "Descending" });
const _c1 = a0 => [a0];
const _c2 = a0 => ({ columns: a0 });
function ClassPromoCodeUsageComponent_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 9);
    i0.ɵɵtext(1, " Select classes and a valid date range to filter. Showing all available signups. ");
    i0.ɵɵelementEnd();
} }
function ClassPromoCodeUsageComponent_Conditional_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 10);
    i0.ɵɵtext(1, "Loading promo code usage\u2026");
    i0.ɵɵelementEnd();
} }
function ClassPromoCodeUsageComponent_Conditional_16_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "p", 9);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 23);
    i0.ɵɵlistener("click", function ClassPromoCodeUsageComponent_Conditional_16_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.load()); });
    i0.ɵɵtext(3, "Retry");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.errorMessage());
} }
function ClassPromoCodeUsageComponent_ng_template_34_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const data_r3 = ctx.$implicit;
    i0.ɵɵtextInterpolate(data_r3.Custom);
} }
function ClassPromoCodeUsageComponent_ng_template_36_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const data_r4 = ctx.$implicit;
    i0.ɵɵtextInterpolate(data_r4.Custom);
} }
function ClassPromoCodeUsageComponent_ng_template_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const data_r5 = ctx.$implicit;
    i0.ɵɵtextInterpolate(data_r5.Sum);
} }
function ClassPromoCodeUsageComponent_ng_template_41_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const data_r6 = ctx.$implicit;
    i0.ɵɵtextInterpolate(data_r6.Sum);
} }
export class ClassPromoCodeUsageComponent {
    compareGridDates = compareGridDates;
    promoCode = "";
    closed = new EventEmitter();
    sessions = inject(AuthSessionService);
    classesService = inject(ClassService);
    fb = inject(FormBuilder).nonNullable;
    request;
    allRows = [];
    classes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "classes" }] : /* istanbul ignore next */ []));
    rows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rows" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    errorMessage = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
    classFields = { text: "name", value: "class_id" };
    pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
    filterForm = this.fb.group({
        classes: [[], Validators.required],
        dateRange: [defaultDateRange(), [Validators.required, validDateRange]],
    });
    totalLabel = () => "Total";
    ngOnChanges() {
        this.load();
    }
    ngOnDestroy() {
        this.request?.unsubscribe();
    }
    load() {
        this.request?.unsubscribe();
        this.rows.set([]);
        this.allRows = [];
        this.classes.set([]);
        this.errorMessage.set("");
        const organizationId = organizationIdFor(this.sessions.session());
        if (!organizationId || !this.promoCode.trim()) {
            this.errorMessage.set("An organization and promo code are required to load usage.");
            return;
        }
        this.loading.set(true);
        this.request = forkJoin({
            signups: this.classesService.getClassSignupsUsedPromocode(organizationId, this.promoCode.trim()),
            classes: this.classesService.getOrganizationClasses(organizationId),
        })
            .pipe(finalize(() => this.loading.set(false)))
            .subscribe({
            next: (result) => {
                this.allRows = arrayFromApi(result.signups, "signups").map(signupRow);
                const classes = arrayFromApi(result.classes, "classes", "classList");
                this.classes.set(classes);
                this.filterForm.controls.classes.setValue(classes.map((item) => item.class_id ?? "").filter(Boolean));
                this.applyFilter();
            },
            error: () => this.errorMessage.set("Unable to load promo code usage. Please try again."),
        });
    }
    applyFilter() {
        this.filterForm.markAllAsTouched();
        // Source behavior: an incomplete filter shows the unfiltered report.
        if (this.filterForm.invalid) {
            this.rows.set([...this.allRows]);
            return;
        }
        const { classes, dateRange } = this.filterForm.getRawValue();
        const start = new Date(dateRange[0]);
        const end = new Date(dateRange[1]);
        start.setHours(0, 0, 0, 0);
        end.setHours(23, 59, 59, 999);
        this.rows.set(this.allRows.filter((row) => {
            const created = new Date(row.createDate);
            return (classes.includes(row.classId) && created >= start && created <= end);
        }));
    }
    static ɵfac = function ClassPromoCodeUsageComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ClassPromoCodeUsageComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ClassPromoCodeUsageComponent, selectors: [["app-class-promo-code-usage"]], inputs: { promoCode: "promoCode" }, outputs: { closed: "closed" }, features: [i0.ɵɵProvidersFeature([
                CheckBoxSelectionService,
                AggregateService,
                ExcelExportService,
                PageService,
                SearchService,
                SortService,
            ]), i0.ɵɵNgOnChangesFeature], decls: 43, vars: 27, consts: [["platformDateGrid1", "", "usageGrid", ""], ["footerTemplate", ""], ["excelFooterTemplate", ""], ["aria-label", "Class promo code usage", 1, "profile-settings"], [1, "main-filter-tab", "usage-filters", 3, "ngSubmit", "formGroup"], ["mode", "CheckBox", "formControlName", "classes", "placeholder", "Select Classes", 3, "dataSource", "fields", "showSelectAll"], ["formControlName", "dateRange", "placeholder", "Select Date Range", 3, "firstDayOfWeek"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", 3, "disabled"], ["ejs-button", "", "type", "button", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", 3, "click"], ["role", "alert", 1, "e-error"], ["role", "status"], ["exportFileName", "Class Promocode Usage.xlsx", 3, "grid", "isFromReport"], [1, "table-responsive", "table-shield-box"], ["width", "100%", 1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "sortSettings", "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowExcelExport", "allowSelection", "enableHover"], ["field", "orderId", "headerText", "Order Id", "width", "180", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "classDate", "headerText", "Class Date", "type", "date", "format", "MM/dd/y", "width", "120", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "className", "headerText", "Class Name", "width", "160", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "price", "headerText", "Class Price", "format", "C2", "width", "140", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "paidAmountWithPromo", "headerText", "Paid $", "format", "C2", "width", "140", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "promocodeName", "headerText", "Promo Code Name", "width", "160", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "discountAmount", "headerText", "Promo Code Price", "format", "C2", "width", "140", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "price", "type", "Custom", "textAlign", "Right", "headerTextAlign", "Right", 3, "customAggregate"], ["field", "paidAmountWithPromo", "type", "Sum", "format", "C2", "textAlign", "Right", "headerTextAlign", "Right"], ["ejs-button", "", "type", "button", 3, "click"]], template: function ClassPromoCodeUsageComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 3)(1, "h3");
            i0.ɵɵtext(2);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "form", 4);
            i0.ɵɵlistener("ngSubmit", function ClassPromoCodeUsageComponent_Template_form_ngSubmit_3_listener() { return ctx.applyFilter(); });
            i0.ɵɵelementStart(4, "label");
            i0.ɵɵtext(5, "Classes ");
            i0.ɵɵelement(6, "ejs-multiselect", 5);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "label");
            i0.ɵɵtext(8, "Date Range ");
            i0.ɵɵelement(9, "ejs-daterangepicker", 6);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "button", 7);
            i0.ɵɵtext(11, " Apply ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "button", 8);
            i0.ɵɵlistener("click", function ClassPromoCodeUsageComponent_Template_button_click_12_listener() { return ctx.closed.emit(); });
            i0.ɵɵtext(13, " Go Back To Promocodes ");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(14, ClassPromoCodeUsageComponent_Conditional_14_Template, 2, 0, "p", 9);
            i0.ɵɵconditionalCreate(15, ClassPromoCodeUsageComponent_Conditional_15_Template, 2, 0, "p", 10);
            i0.ɵɵconditionalCreate(16, ClassPromoCodeUsageComponent_Conditional_16_Template, 4, 1);
            i0.ɵɵelement(17, "app-search", 11);
            i0.ɵɵelementStart(18, "div", 12)(19, "ejs-grid", 13, 0)(22, "e-columns");
            i0.ɵɵelement(23, "e-column", 14)(24, "e-column", 15)(25, "e-column", 16)(26, "e-column", 17)(27, "e-column", 18)(28, "e-column", 19)(29, "e-column", 20);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "e-aggregates")(31, "e-aggregate")(32, "e-columns")(33, "e-column", 21);
            i0.ɵɵtemplate(34, ClassPromoCodeUsageComponent_ng_template_34_Template, 1, 1, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor)(36, ClassPromoCodeUsageComponent_ng_template_36_Template, 1, 1, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(38, "e-column", 22);
            i0.ɵɵtemplate(39, ClassPromoCodeUsageComponent_ng_template_39_Template, 1, 1, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor)(41, ClassPromoCodeUsageComponent_ng_template_41_Template, 1, 1, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()()()()()()();
        } if (rf & 2) {
            const platformDateGrid1_r7 = i0.ɵɵreference(20);
            const usageGrid_r8 = i0.ɵɵreference(21);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1("Promo Code Usage: ", ctx.promoCode);
            i0.ɵɵadvance();
            i0.ɵɵproperty("formGroup", ctx.filterForm);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("dataSource", ctx.classes())("fields", ctx.classFields)("showSelectAll", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("firstDayOfWeek", 1);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.loading());
            i0.ɵɵadvance(4);
            i0.ɵɵconditional(ctx.filterForm.touched && ctx.filterForm.invalid ? 14 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.loading() ? 15 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.errorMessage() ? 16 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("grid", usageGrid_r8)("isFromReport", true);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(25, _c2, i0.ɵɵpureFunction1(23, _c1, i0.ɵɵpureFunction0(22, _c0))))("dataSource", ctx.rows())("allowSorting", true)("allowPaging", true)("pageSettings", ctx.pageSettings)("allowExcelExport", true)("allowSelection", false)("enableHover", false);
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("sortComparer", ctx.compareGridDates(platformDateGrid1_r7, "classDate"));
            i0.ɵɵadvance(9);
            i0.ɵɵproperty("customAggregate", ctx.totalLabel);
        } }, dependencies: [ReactiveFormsModule, i1.ɵNgNoValidate, i1.NgControlStatus, i1.NgControlStatusGroup, i1.FormGroupDirective, i1.FormControlName, ButtonModule, i2.ButtonComponent, DateRangePickerModule, i3.DateRangePickerComponent, MultiSelectModule, i4.MultiSelectComponent, GridModule, i5.GridComponent, i5.ColumnDirective, i5.ColumnsDirective, i5.AggregateColumnDirective, i5.AggregateColumnsDirective, i5.AggregateDirective, i5.AggregatesDirective, SearchComponent], styles: ["\n[_nghost-%COMP%], \n.profile-settings[_ngcontent-%COMP%] {\n  display: block;\n  min-width: 0;\n  max-width: 100%;\n}\n.usage-filters[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  align-items: end;\n  margin-bottom: 1rem;\n}\n.usage-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.4rem;\n  flex: 1 1 15rem;\n  min-width: 0;\n}\n.table-responsive[_ngcontent-%COMP%] {\n  width: 100%;\n  overflow-x: auto;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ClassPromoCodeUsageComponent, [{
        type: Component,
        args: [{ selector: "app-class-promo-code-usage", imports: [
                    ReactiveFormsModule,
                    ButtonModule,
                    DateRangePickerModule,
                    MultiSelectModule,
                    GridModule,
                    SearchComponent,
                ], providers: [
                    CheckBoxSelectionService,
                    AggregateService,
                    ExcelExportService,
                    PageService,
                    SearchService,
                    SortService,
                ], template: "<section aria-label=\"Class promo code usage\" class=\"profile-settings\">\n  <h3>Promo Code Usage: {{ promoCode }}</h3>\n  <form\n    [formGroup]=\"filterForm\"\n    (ngSubmit)=\"applyFilter()\"\n    class=\"main-filter-tab usage-filters\"\n  >\n    <label\n      >Classes\n      <ejs-multiselect\n        [dataSource]=\"classes()\"\n        [fields]=\"classFields\"\n        mode=\"CheckBox\"\n        [showSelectAll]=\"true\"\n        formControlName=\"classes\"\n        placeholder=\"Select Classes\"\n      ></ejs-multiselect>\n    </label>\n    <label\n      >Date Range\n      <ejs-daterangepicker\n        formControlName=\"dateRange\"\n        [firstDayOfWeek]=\"1\"\n        placeholder=\"Select Date Range\"\n      ></ejs-daterangepicker>\n    </label>\n    <button\n      ejs-button\n      type=\"submit\"\n      class=\"btn custom-btn\"\n      [disabled]=\"loading()\"\n    >\n      Apply\n    </button>\n<button\n      ejs-button\n      type=\"button\"\n      class=\"ga-back-button btn custom-btn lightBtn\"\n      (click)=\"closed.emit()\"\n    >\n      Go Back To Promocodes\n    </button>\n  </form>\n  @if (filterForm.touched && filterForm.invalid) {\n    <p class=\"e-error\" role=\"alert\">\n      Select classes and a valid date range to filter. Showing all available\n      signups.\n    </p>\n  }\n  @if (loading()) {\n    <p role=\"status\">Loading promo code usage\u2026</p>\n  }\n  @if (errorMessage()) {\n    <p role=\"alert\" class=\"e-error\">{{ errorMessage() }}</p>\n    <button ejs-button type=\"button\" (click)=\"load()\">Retry</button>\n  }\n  <app-search\n    [grid]=\"usageGrid\"\n    [isFromReport]=\"true\"\n    exportFileName=\"Class Promocode Usage.xlsx\"\n  ></app-search>\n  <div class=\"table-responsive table-shield-box\">\n    <ejs-grid #platformDateGrid1\n      [sortSettings]=\"{\n        columns: [{ field: 'classDate', direction: 'Descending' }],\n      }\"\n      #usageGrid\n      class=\"campaign-sync-grid table table-striped table-bordered\"\n      [dataSource]=\"rows()\"\n      [allowSorting]=\"true\"\n      [allowPaging]=\"true\"\n      [pageSettings]=\"pageSettings\"\n      [allowExcelExport]=\"true\"\n      [allowSelection]=\"false\"\n      [enableHover]=\"false\"\n      width=\"100%\"\n    >\n      <e-columns>\n        <e-column\n          field=\"orderId\"\n          headerText=\"Order Id\"\n          width=\"180\"\n          clipMode=\"EllipsisWithTooltip\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        ></e-column>\n        <e-column\n          [sortComparer]=\"compareGridDates(platformDateGrid1, 'classDate')\"\n          field=\"classDate\"\n          headerText=\"Class Date\"\n          type=\"date\"\n          format=\"MM/dd/y\"\n          width=\"120\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        ></e-column>\n        <e-column\n          field=\"className\"\n          headerText=\"Class Name\"\n          width=\"160\"\n          clipMode=\"EllipsisWithTooltip\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        ></e-column>\n        <e-column\n          field=\"price\"\n          headerText=\"Class Price\"\n          format=\"C2\"\n          width=\"140\"\n          textAlign=\"Right\"\n          headerTextAlign=\"Right\"\n        ></e-column>\n        <e-column\n          field=\"paidAmountWithPromo\"\n          headerText=\"Paid $\"\n          format=\"C2\"\n          width=\"140\"\n          textAlign=\"Right\"\n          headerTextAlign=\"Right\"\n        ></e-column>\n        <e-column\n          field=\"promocodeName\"\n          headerText=\"Promo Code Name\"\n          width=\"160\"\n          clipMode=\"EllipsisWithTooltip\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        ></e-column>\n        <e-column\n          field=\"discountAmount\"\n          headerText=\"Promo Code Price\"\n          format=\"C2\"\n          width=\"140\"\n          textAlign=\"Right\"\n          headerTextAlign=\"Right\"\n        ></e-column>\n      </e-columns>\n      <e-aggregates\n        ><e-aggregate\n          ><e-columns>\n            <e-column\n              field=\"price\"\n              type=\"Custom\"\n              [customAggregate]=\"totalLabel\"\n              textAlign=\"Right\"\n              headerTextAlign=\"Right\"\n            >\n              <ng-template #footerTemplate let-data>{{\n                data.Custom\n              }}</ng-template>\n              <ng-template #excelFooterTemplate let-data>{{\n                data.Custom\n              }}</ng-template>\n            </e-column>\n            <e-column\n              field=\"paidAmountWithPromo\"\n              type=\"Sum\"\n              format=\"C2\"\n              textAlign=\"Right\"\n              headerTextAlign=\"Right\"\n            >\n              <ng-template #footerTemplate let-data>{{ data.Sum }}</ng-template>\n              <ng-template #excelFooterTemplate let-data>{{\n                data.Sum\n              }}</ng-template>\n            </e-column>\n          </e-columns></e-aggregate\n        ></e-aggregates\n      >\n    </ejs-grid>\n  </div>\n</section>\n", styles: ["/* Source main-filter-tab/table-shield-box structure uses the platform's shared grid theme. */\n:host,\n.profile-settings {\n  display: block;\n  min-width: 0;\n  max-width: 100%;\n}\n.usage-filters {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  align-items: end;\n  margin-bottom: 1rem;\n}\n.usage-filters label {\n  display: grid;\n  gap: 0.4rem;\n  flex: 1 1 15rem;\n  min-width: 0;\n}\n.table-responsive {\n  width: 100%;\n  overflow-x: auto;\n}\n"] }]
    }], null, { promoCode: [{
            type: Input,
            args: [{ required: true }]
        }], closed: [{
            type: Output
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ClassPromoCodeUsageComponent, { className: "ClassPromoCodeUsageComponent", filePath: "src/app/shared/promo-codes/class-promo-code-usage.component.ts", lineNumber: 79 }); })();
function signupRow(signup) {
    return {
        orderId: signup.order_id ?? "",
        classId: signup.class_id ?? "",
        classDate: signup.class_date ? new Date(signup.class_date) : null,
        className: signup.name?.trim() ?? "",
        price: signup.promo_discount?.price ?? 0,
        paidAmountWithPromo: signup.price ?? 0,
        promocodeName: signup.promo_code?.trim() ?? "",
        discountAmount: signup.promo_discount?.discount_amount ?? 0,
        createDate: signup.create_date ?? "",
    };
}
function defaultDateRange() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    return [new Date(today.getFullYear(), 0, 1), tomorrow];
}
function validDateRange(control) {
    const dates = control.value;
    return Array.isArray(dates) &&
        dates.length === 2 &&
        dates.every((date) => date instanceof Date && Number.isFinite(date.getTime())) &&
        dates[0] <= dates[1]
        ? null
        : { invalidDateRange: true };
}
