import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass, NgIf } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DatePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule, MultiSelectModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { arrayFromApi, ClassService, objectFromApi, } from './class.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-calendars";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@syncfusion/ej2-angular-inputs";
import * as i5 from "@angular/forms";
function ClassPromoCodeEditPage_p_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 51);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
export class ClassPromoCodeEditPage {
    fb = inject(FormBuilder);
    sessions = inject(AuthSessionService);
    classService = inject(ClassService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    classes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "classes" }] : /* istanbul ignore next */ []));
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    classFields = { text: 'name', value: 'class_id' };
    types = ['$ Off', '% Discount'];
    promoCodeId = '';
    form = this.fb.nonNullable.group({
        applicableItems: [[]],
        description: ['', Validators.required],
        start_date: [null],
        end_date: [null],
        activate_code: [true],
        promocode: ['', Validators.required],
        type: ['% Discount', Validators.required],
        type_value: [1, [Validators.required, Validators.min(0)]],
    });
    ngOnInit() {
        this.promoCodeId = stringValue(this.route.snapshot.paramMap.get('promo_code_id'));
        this.loadClasses();
        if (this.promoCodeId)
            this.load();
    }
    save() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            this.setStatus('Complete the required promo code fields.', 'error');
            return;
        }
        const organizationId = this.organizationId();
        const value = this.form.getRawValue();
        const request = {
            applicableItems: value.applicableItems,
            applicable_classes: value.applicableItems,
            events: value.applicableItems,
            description: value.description,
            start_date: value.start_date,
            end_date: value.end_date,
            activate_code: value.activate_code,
            status_state: value.activate_code ? 'active' : 'inactive',
            promocode: value.promocode,
            promo_code: value.promocode,
            code: value.promocode,
            type: value.type,
            promo_type: value.type,
            type_value: value.type_value,
        };
        this.saving.set(true);
        const call = this.promoCodeId
            ? this.classService.updateOrganizationPromoCode(organizationId, this.promoCodeId, request)
            : this.classService.saveOrganizationPromoCode(organizationId, request);
        call.subscribe({
            next: () => {
                this.saving.set(false);
                void this.router.navigate(['/class/promocodes']);
            },
            error: () => {
                this.saving.set(false);
                this.setStatus('Unable to save promo code.', 'error');
            },
        });
    }
    loadClasses() {
        const organizationId = this.organizationId();
        this.classService.getOrganizationClasses(organizationId).subscribe({
            next: (response) => this.classes.set(arrayFromApi(response, 'classes', 'classList')),
            error: () => this.setStatus('Unable to load classes.', 'error'),
        });
    }
    load() {
        const organizationId = this.organizationId();
        this.classService.getOrganizationPromoCodeDetails(organizationId, this.promoCodeId).subscribe({
            next: (response) => {
                const row = objectFromApi(response, 'promo_code', 'promocode');
                this.form.patchValue({
                    applicableItems: normalizeArray(row.applicable_classes),
                    description: stringValue(row.description),
                    start_date: parseDate(row.start_date),
                    end_date: parseDate(row.end_date),
                    activate_code: row.activate_code ?? row.status_state !== 'inactive',
                    promocode: stringValue(row.promo_code ?? row.promocode ?? row.code),
                    type: stringValue(row.promo_type ?? row.type) || '% Discount',
                    type_value: Number(row.type_value || 1),
                });
            },
            error: () => this.setStatus('Unable to load promo code.', 'error'),
        });
    }
    organizationId() {
        const session = this.sessions.session();
        return stringValue(organizationIdFor(session));
    }
    setStatus(message, type) {
        this.statusMessage.set(message);
        this.statusType.set(type);
    }
    static ɵfac = function ClassPromoCodeEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ClassPromoCodeEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ClassPromoCodeEditPage, selectors: [["app-class-promo-code-edit-page"]], decls: 98, vars: 19, consts: [[1, "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "class-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/class"], ["routerLink", "/class/promocodes"], [1, "terms-sections-list", "pt-4"], [1, "container-new"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], [1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "class-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "routerLink", "/class", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/time-management.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/enrollment", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/enrol.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/orders", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/new-order.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/promocodes", 1, "web-campaign-menu-item", "active"], ["src", "/assets/images/new-ui-image/coupon.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/transportation-service", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/tranf-service.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/scheduled-pickups", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/product-inventory.png", "alt", "", "aria-hidden", "true"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/class/promocodes", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "mb-3"], [1, "tabel-data", "table-preview-box", "class-form-card"], [1, "edit-store-form-update", 3, "ngSubmit", "formGroup"], [1, "form-row", "row", "w-100", "m-0"], [1, "form-group", "mb-2", "col-lg-6", "col-md-10", "col-sm-12"], [1, "form-lable-update"], ["formControlName", "applicableItems", "placeholder", "Select Classes", "filterBarPlaceholder", "Search Classes", "popupHeight", "300px", 3, "dataSource", "fields", "mode", "showSelectAll", "showDropDownIcon", "allowFiltering", "zIndex"], ["formControlName", "promocode", "placeholder", "Enter Promo Code"], ["formControlName", "description", "placeholder", "About Your Promo Code", 3, "multiline"], [1, "form-group", "mb-2", "col-lg-3", "col-md-6", "col-sm-12"], ["formControlName", "type", "placeholder", "Select Type", "popupHeight", "300px", 3, "dataSource", "zIndex", "allowFiltering"], ["formControlName", "type_value", "placeholder", "Enter Range", 3, "min", "max"], ["formControlName", "start_date", "placeholder", "Select Start Date", 3, "strictMode"], ["formControlName", "end_date", "placeholder", "Select End Date", 3, "strictMode"], [1, "form-group", "mb-2", "col-sm-12", "d-flex", "align-items-center", "justify-content-between"], [1, "form-lable-update", "mb-0"], ["formControlName", "activate_code"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4", "col-sm-12"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-2", 3, "disabled"], ["ejs-button", "", "type", "button", "routerLink", "/class/promocodes", 1, "btn", "custom-btn", "pinkBtn", "py-2"], [1, "home-config-status", 3, "ngClass"]], template: function ClassPromoCodeEditPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 0)(2, "section", 1)(3, "article", 2)(4, "h1", 3);
            i0.ɵɵtext(5);
            i0.ɵɵelementStart(6, "span", 4);
            i0.ɵɵtext(7, "Promo Code");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(8, "ol", 5)(9, "li", 6)(10, "a", 7);
            i0.ɵɵtext(11, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(12, "li", 6)(13, "a", 8);
            i0.ɵɵtext(14, "Class Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(15, "li", 6)(16, "a", 9);
            i0.ɵɵtext(17, "Promo Codes");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(18, "section", 10)(19, "article", 11);
            i0.ɵɵtemplate(20, ClassPromoCodeEditPage_p_20_Template, 2, 2, "p", 12);
            i0.ɵɵelementStart(21, "div", 13)(22, "aside", 14)(23, "div", 15);
            i0.ɵɵtext(24, "Class");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(25, "button", 16);
            i0.ɵɵelement(26, "img", 17);
            i0.ɵɵelementStart(27, "span");
            i0.ɵɵtext(28, "Classes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(29, "button", 18);
            i0.ɵɵelement(30, "img", 19);
            i0.ɵɵelementStart(31, "span");
            i0.ɵɵtext(32, "Enrollment");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(33, "div", 15);
            i0.ɵɵtext(34, "Sales");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(35, "button", 20);
            i0.ɵɵelement(36, "img", 21);
            i0.ɵɵelementStart(37, "span");
            i0.ɵɵtext(38, "Orders");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(39, "button", 22);
            i0.ɵɵelement(40, "img", 23);
            i0.ɵɵelementStart(41, "span");
            i0.ɵɵtext(42, "Promo Codes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(43, "div", 15);
            i0.ɵɵtext(44, "Transportation");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(45, "button", 24);
            i0.ɵɵelement(46, "img", 25);
            i0.ɵɵelementStart(47, "span");
            i0.ɵɵtext(48, "Transportation Service");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(49, "button", 26);
            i0.ɵɵelement(50, "img", 27);
            i0.ɵɵelementStart(51, "span");
            i0.ɵɵtext(52, "Scheduled Pickups");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(53, "section", 28)(54, "div", 29)(55, "div", 30)(56, "a", 31);
            i0.ɵɵtext(57, "Go Back");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(58, "div", 32)(59, "form", 33);
            i0.ɵɵlistener("ngSubmit", function ClassPromoCodeEditPage_Template_form_ngSubmit_59_listener() { return ctx.save(); });
            i0.ɵɵelementStart(60, "div", 34)(61, "div", 35)(62, "label", 36);
            i0.ɵɵtext(63, "Organization Classes");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(64, "ejs-multiselect", 37);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(65, "div", 35)(66, "label", 36);
            i0.ɵɵtext(67, "Promo Code");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(68, "ejs-textbox", 38);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(69, "div", 35)(70, "label", 36);
            i0.ɵɵtext(71, "Description");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(72, "ejs-textbox", 39);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(73, "div", 40)(74, "label", 36);
            i0.ɵɵtext(75, "Type");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(76, "ejs-dropdownlist", 41);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(77, "div", 40)(78, "label", 36);
            i0.ɵɵtext(79, "Range");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(80, "ejs-numerictextbox", 42);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(81, "div", 40)(82, "label", 36);
            i0.ɵɵtext(83, "Start Date");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(84, "ejs-datepicker", 43);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(85, "div", 40)(86, "label", 36);
            i0.ɵɵtext(87, "End Date");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(88, "ejs-datepicker", 44);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(89, "div", 45)(90, "label", 46);
            i0.ɵɵtext(91, "Activate Code");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(92, "ejs-switch", 47);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(93, "div", 48)(94, "button", 49);
            i0.ɵɵtext(95, " Save Promo Code");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(96, "button", 50);
            i0.ɵɵtext(97, " Cancel ");
            i0.ɵɵelementEnd()()()()()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", ctx.promoCodeId ? "Edit Class" : "Add Class", " ");
            i0.ɵɵadvance(15);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(39);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("dataSource", ctx.classes())("fields", ctx.classFields)("mode", "CheckBox")("showSelectAll", true)("showDropDownIcon", true)("allowFiltering", true)("zIndex", 1100);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("multiline", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("dataSource", ctx.types)("zIndex", 1100)("allowFiltering", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("min", 0)("max", ctx.form.controls.type.value === "% Discount" ? 100 : null);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("strictMode", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("strictMode", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.saving());
        } }, dependencies: [AccountWorkspaceHeaderComponent,
            ButtonModule, i1.ButtonComponent, DatePickerModule, i2.DatePickerComponent, DropDownListModule, i3.DropDownListComponent, MultiSelectModule, i3.MultiSelectComponent, NgClass,
            NgIf,
            NumericTextBoxModule, i4.NumericTextBoxComponent, ReactiveFormsModule, i5.ɵNgNoValidate, i5.NgControlStatus, i5.NgControlStatusGroup, i5.FormGroupDirective, i5.FormControlName, RouterLink,
            SwitchModule, i1.SwitchComponent, TextBoxModule, i4.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ClassPromoCodeEditPage, [{
        type: Component,
        args: [{ selector: 'app-class-promo-code-edit-page', imports: [
                    AccountWorkspaceHeaderComponent,
                    ButtonModule,
                    DatePickerModule,
                    DropDownListModule,
                    MultiSelectModule,
                    NgClass,
                    NgIf,
                    NumericTextBoxModule,
                    ReactiveFormsModule,
                    RouterLink,
                    SwitchModule,
                    TextBoxModule,
                ], template: "<app-account-workspace-header />\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page web-campaign-edit-page class-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <h1 class=\"banner-title mb-4 text-white\">\n        {{ promoCodeId ? 'Edit Class' : 'Add Class' }} <span class=\"light-text\">Promo Code</span>\n      </h1>\n      <ol class=\"breadcrumb breadcrumb-header\">\n        <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n        <li class=\"breadcrumb-item\"><a routerLink=\"/class\">Class Management</a></li>\n        <li class=\"breadcrumb-item\"><a routerLink=\"/class/promocodes\">Promo Codes</a></li>\n      </ol>\n    </article>\n  </section>\n  <section class=\"terms-sections-list pt-4\">\n    <article class=\"container-new\">\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu class-sidebar\"\n        >\n          <div class=\"web-menu-section-heading\">Class</div>\n          <button ejs-button type=\"button\" class=\"web-campaign-menu-item\" routerLink=\"/class\">\n            <img\n              src=\"/assets/images/new-ui-image/time-management.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Classes</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/enrollment\"\n          >\n            <img src=\"/assets/images/new-ui-image/enrol.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Enrollment</span\n            >\n          </button>\n          <div class=\"web-menu-section-heading\">Sales</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/orders\"\n          >\n            <img src=\"/assets/images/new-ui-image/new-order.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Orders</span\n            >\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item active\"\n            routerLink=\"/class/promocodes\"\n          >\n            <img src=\"/assets/images/new-ui-image/coupon.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Promo Codes</span\n            >\n          </button>\n          <div class=\"web-menu-section-heading\">Transportation</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/transportation-service\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/tranf-service.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Transportation Service</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/scheduled-pickups\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/product-inventory.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Scheduled Pickups</span>\n          </button>\n        </aside>\n        <section class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"crm-data-imp-box bg-light p-3 border-solid\">\n            <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n              <a\n                ejs-button\n                routerLink=\"/class/promocodes\"\n                class=\"ga-back-button btn custom-btn lightBtn py-2 mb-3\"\n                >Go Back</a\n              >\n            </div>\n            <div class=\"tabel-data table-preview-box class-form-card\">\n              <form class=\"edit-store-form-update\" [formGroup]=\"form\" (ngSubmit)=\"save()\">\n                <div class=\"form-row row w-100 m-0\">\n                  <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12\">\n                    <label class=\"form-lable-update\">Organization Classes</label>\n                    <ejs-multiselect\n                      formControlName=\"applicableItems\"\n                      [dataSource]=\"classes()\"\n                      [fields]=\"classFields\"\n                      placeholder=\"Select Classes\"\n                      [mode]=\"'CheckBox'\"\n                      [showSelectAll]=\"true\"\n                      [showDropDownIcon]=\"true\"\n                      [allowFiltering]=\"true\"\n                      filterBarPlaceholder=\"Search Classes\"\n                      popupHeight=\"300px\"\n                      [zIndex]=\"1100\"\n                    ></ejs-multiselect>\n                  </div>\n                  <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12\">\n                    <label class=\"form-lable-update\">Promo Code</label>\n                    <ejs-textbox\n                      formControlName=\"promocode\"\n                      placeholder=\"Enter Promo Code\"\n                    ></ejs-textbox>\n                  </div>\n                  <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12\">\n                    <label class=\"form-lable-update\">Description</label>\n                    <ejs-textbox\n                      [multiline]=\"true\"\n                      formControlName=\"description\"\n                      placeholder=\"About Your Promo Code\"\n                    ></ejs-textbox>\n                  </div>\n                  <div class=\"form-group mb-2 col-lg-3 col-md-6 col-sm-12\">\n                    <label class=\"form-lable-update\">Type</label>\n                    <ejs-dropdownlist\n                      formControlName=\"type\"\n                      placeholder=\"Select Type\"\n                      [dataSource]=\"types\"\n                      popupHeight=\"300px\"\n                      [zIndex]=\"1100\"\n                      [allowFiltering]=\"true\"\n                    ></ejs-dropdownlist>\n                  </div>\n                  <div class=\"form-group mb-2 col-lg-3 col-md-6 col-sm-12\">\n                    <label class=\"form-lable-update\">Range</label>\n                    <ejs-numerictextbox\n                      formControlName=\"type_value\"\n                      placeholder=\"Enter Range\"\n                      [min]=\"0\"\n                      [max]=\"form.controls.type.value === '% Discount' ? 100 : null\"\n                    ></ejs-numerictextbox>\n                  </div>\n                  <div class=\"form-group mb-2 col-lg-3 col-md-6 col-sm-12\">\n                    <label class=\"form-lable-update\">Start Date</label>\n                    <ejs-datepicker\n                      formControlName=\"start_date\"\n                      [strictMode]=\"true\"\n                      placeholder=\"Select Start Date\"\n                    ></ejs-datepicker>\n                  </div>\n                  <div class=\"form-group mb-2 col-lg-3 col-md-6 col-sm-12\">\n                    <label class=\"form-lable-update\">End Date</label>\n                    <ejs-datepicker\n                      formControlName=\"end_date\"\n                      [strictMode]=\"true\"\n                      placeholder=\"Select End Date\"\n                    ></ejs-datepicker>\n                  </div>\n                  <div\n                    class=\"form-group mb-2 col-sm-12 d-flex align-items-center justify-content-between\"\n                  >\n                    <label class=\"form-lable-update mb-0\">Activate Code</label>\n                    <ejs-switch formControlName=\"activate_code\"></ejs-switch>\n                  </div>\n                  <div\n                    class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4 col-sm-12\"\n                  >\n                    <button\n                      ejs-button\n                      type=\"submit\"\n                      class=\"btn custom-btn greenBtn py-2 me-2\"\n                      [disabled]=\"saving()\"\n                    >\n                      Save Promo Code</button\n                    ><button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn pinkBtn py-2\"\n                      routerLink=\"/class/promocodes\"\n                    >\n                      Cancel\n                    </button>\n                  </div>\n                </div>\n              </form>\n            </div>\n          </div>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ClassPromoCodeEditPage, { className: "ClassPromoCodeEditPage", filePath: "src/app/features/class/class-promo-code-edit.page.ts", lineNumber: 39 }); })();
function stringValue(value) {
    return typeof value === 'string' ? value : value == null ? '' : String(value);
}
function parseDate(value) {
    if (!value)
        return null;
    const date = value instanceof Date ? value : new Date(String(value));
    return Number.isNaN(date.getTime()) ? null : date;
}
function normalizeArray(value) {
    return Array.isArray(value) ? value.map((item) => stringValue(item)) : [];
}
