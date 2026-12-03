import { SortService } from '@syncfusion/ej2-angular-grids';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { CurrencyPipe, NgIf } from '@angular/common';
import { computed, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { GridModule, PageService } from '@syncfusion/ej2-angular-grids';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ClassService, objectFromApi } from './class.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-grids";
import * as i3 from "@angular/forms";
import * as i4 from "@syncfusion/ej2-angular-inputs";
const _c0 = () => ({ field: "active_class_date", direction: "Descending" });
const _c1 = a0 => [a0];
const _c2 = a0 => ({ columns: a0 });
function ClassOrderEditPage_p_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 57);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function ClassOrderEditPage_ng_template_96_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
    i0.ɵɵpipe(1, "currency");
} if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(1, 1, ctx_r0.numberValue(item_r2["class"]?.["price"]), "USD"));
} }
function ClassOrderEditPage_ng_template_99_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
    i0.ɵɵpipe(1, "currency");
} if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(1, 1, ctx_r0.numberValue(item_r3["class"]?.["price"]) * ctx_r0.numberValue(item_r3["quantity"]), "USD"));
} }
export class ClassOrderEditPage {
    compareGridDates = compareGridDates;
    signupGridRows = computed(() => this.signupItems().map((item, index) => ({ ...item, rowNumber: index + 1 })), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "signupGridRows" }] : /* istanbul ignore next */ []));
    fb = inject(FormBuilder);
    sessions = inject(AuthSessionService);
    classService = inject(ClassService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    order = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "order" }] : /* istanbul ignore next */ []));
    orderId = '';
    form = this.fb.nonNullable.group({
        email: ['', [Validators.required, Validators.email]],
        notes: [''],
    });
    ngOnInit() {
        this.orderId = stringValue(this.route.snapshot.paramMap.get('orderid'));
        this.load();
    }
    save() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            this.statusMessage.set('Enter a valid email before updating the order.');
            return;
        }
        const organizationId = this.organizationId();
        const raw = this.order();
        const request = {
            order: {
                ...raw,
                email: this.form.controls.email.value.trim(),
                notes: this.form.controls.notes.value.trim(),
            },
        };
        this.saving.set(true);
        this.classService.updateClassOrderDetails(organizationId, this.orderId, request).subscribe({
            next: () => {
                this.saving.set(false);
                void this.router.navigate(['/class/orders']);
            },
            error: () => {
                this.saving.set(false);
                this.statusMessage.set('Unable to update class order.');
            },
        });
    }
    statusState() {
        return stringValue(this.order().status_state);
    }
    totalAmount() {
        return numberValue(this.order().total_amount);
    }
    signupItems() {
        const items = this.order().signup_items;
        return Array.isArray(items) ? items : [];
    }
    stringValue(value) {
        return stringValue(value);
    }
    numberValue(value) {
        return numberValue(value);
    }
    load() {
        const organizationId = this.organizationId();
        this.classService.getClassOrderDetails(organizationId, this.orderId).subscribe({
            next: (response) => {
                const wrapper = objectFromApi(response);
                const order = {
                    ...(wrapper.order ?? objectFromApi(response, 'order')),
                    signup_items: wrapper.signup_items,
                };
                this.order.set(order);
                this.form.patchValue({ email: stringValue(order.email), notes: stringValue(order.notes) });
            },
            error: () => this.statusMessage.set('Unable to load class order.'),
        });
    }
    organizationId() {
        const session = this.sessions.session();
        return stringValue(organizationIdFor(session));
    }
    static ɵfac = function ClassOrderEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ClassOrderEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ClassOrderEditPage, selectors: [["app-class-order-edit-page"]], features: [i0.ɵɵProvidersFeature([SortService, PageService])], decls: 106, vars: 18, consts: [["platformDateGrid1", ""], ["template", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "class-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/class"], ["routerLink", "/class/orders"], [1, "terms-sections-list", "pt-4"], [1, "container-new"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/class/orders", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "mb-3"], ["class", "home-config-status error", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], [1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "class-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "routerLink", "/class", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/time-management.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/enrollment", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/enrol.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/orders", 1, "web-campaign-menu-item", "active"], ["src", "/assets/images/new-ui-image/new-order.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/promocodes", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/coupon.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/transportation-service", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/tranf-service.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/scheduled-pickups", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/product-inventory.png", "alt", "", "aria-hidden", "true"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "row"], [1, "col-lg-4", "col-md-12", "col-sm-12", "col-12"], [1, "tabel-data", "table-preview-box", "class-form-card", 3, "formGroup"], [1, "edit-store-form-update"], [1, "form-group", "mb-2"], [1, "form-lable-update"], ["readonly", "", 3, "value"], ["formControlName", "notes", "placeholder", "Notes"], ["formControlName", "email", "placeholder", "Email"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap", "mt-4"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-2", 3, "click", "disabled"], ["ejs-button", "", "type", "button", "routerLink", "/class/orders", 1, "btn", "custom-btn", "pinkBtn", "py-2"], [1, "col-lg-8", "col-md-12", "col-sm-12", "col-12"], [1, "tabel-data", "table-preview-box", "class-form-card"], [1, "table-responsive", "table-shield-box"], [3, "allowSorting", "sortSettings", "dataSource"], ["field", "rowNumber", "headerText", "#", "width", "60", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "active_class_date", "headerText", "Class Date", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "class.class_start_time", "headerText", "Start Time", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "class.name", "headerText", "Class Name", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "quantity", "headerText", "# Attendees", "textAlign", "Right", "headerTextAlign", "Right"], ["headerText", "Price", "textAlign", "Right", "headerTextAlign", "Right"], ["headerText", "Total", "textAlign", "Right", "headerTextAlign", "Right"], [1, "text-end"], [1, "home-config-status", "error"]], template: function ClassOrderEditPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 2)(2, "section", 3)(3, "article", 4)(4, "h1", 5);
            i0.ɵɵtext(5, " Edit ");
            i0.ɵɵelementStart(6, "span", 6);
            i0.ɵɵtext(7, "Class Order");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(8, "ol", 7)(9, "li", 8)(10, "a", 9);
            i0.ɵɵtext(11, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(12, "li", 8)(13, "a", 10);
            i0.ɵɵtext(14, "Class Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(15, "li", 8)(16, "a", 11);
            i0.ɵɵtext(17, "All Orders");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(18, "section", 12)(19, "article", 13)(20, "div", 14)(21, "a", 15);
            i0.ɵɵtext(22, "Go Back");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(23, ClassOrderEditPage_p_23_Template, 2, 1, "p", 16);
            i0.ɵɵelementStart(24, "div", 17)(25, "aside", 18)(26, "div", 19);
            i0.ɵɵtext(27, "Class");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(28, "button", 20);
            i0.ɵɵelement(29, "img", 21);
            i0.ɵɵelementStart(30, "span");
            i0.ɵɵtext(31, "Classes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(32, "button", 22);
            i0.ɵɵelement(33, "img", 23);
            i0.ɵɵelementStart(34, "span");
            i0.ɵɵtext(35, "Enrollment");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(36, "div", 19);
            i0.ɵɵtext(37, "Sales");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(38, "button", 24);
            i0.ɵɵelement(39, "img", 25);
            i0.ɵɵelementStart(40, "span");
            i0.ɵɵtext(41, "Orders");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(42, "button", 26);
            i0.ɵɵelement(43, "img", 27);
            i0.ɵɵelementStart(44, "span");
            i0.ɵɵtext(45, "Promo Codes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(46, "div", 19);
            i0.ɵɵtext(47, "Transportation");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(48, "button", 28);
            i0.ɵɵelement(49, "img", 29);
            i0.ɵɵelementStart(50, "span");
            i0.ɵɵtext(51, "Transportation Service");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(52, "button", 30);
            i0.ɵɵelement(53, "img", 31);
            i0.ɵɵelementStart(54, "span");
            i0.ɵɵtext(55, "Scheduled Pickups");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(56, "section", 32)(57, "div", 33)(58, "div", 34)(59, "div", 35)(60, "form", 36)(61, "div", 37)(62, "label", 38);
            i0.ɵɵtext(63, "Order ID");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(64, "ejs-textbox", 39);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(65, "div", 37)(66, "label", 38);
            i0.ɵɵtext(67, "Status");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(68, "ejs-textbox", 39);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(69, "div", 37)(70, "label", 38);
            i0.ɵɵtext(71, "Notes");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(72, "ejs-textbox", 40);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(73, "div", 37)(74, "label", 38);
            i0.ɵɵtext(75, "Email");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(76, "ejs-textbox", 41);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(77, "div", 42)(78, "button", 43);
            i0.ɵɵlistener("click", function ClassOrderEditPage_Template_button_click_78_listener() { return ctx.save(); });
            i0.ɵɵtext(79, " Update");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(80, "button", 44);
            i0.ɵɵtext(81, " Cancel ");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(82, "div", 45)(83, "div", 46)(84, "label", 38);
            i0.ɵɵtext(85, "Items Details");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(86, "div", 47)(87, "ejs-grid", 48, 0)(89, "e-columns");
            i0.ɵɵelement(90, "e-column", 49)(91, "e-column", 50)(92, "e-column", 51)(93, "e-column", 52)(94, "e-column", 53);
            i0.ɵɵelementStart(95, "e-column", 54);
            i0.ɵɵtemplate(96, ClassOrderEditPage_ng_template_96_Template, 2, 4, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(98, "e-column", 55);
            i0.ɵɵtemplate(99, ClassOrderEditPage_ng_template_99_Template, 2, 4, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(101, "p", 56);
            i0.ɵɵtext(102, " Amount Paid: ");
            i0.ɵɵelementStart(103, "b");
            i0.ɵɵtext(104);
            i0.ɵɵpipe(105, "currency");
            i0.ɵɵelementEnd()()()()()()()()()()();
        } if (rf & 2) {
            const platformDateGrid1_r4 = i0.ɵɵreference(88);
            i0.ɵɵadvance(23);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(36);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("value", ctx.orderId);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("value", ctx.statusState());
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.saving());
            i0.ɵɵadvance(9);
            i0.ɵɵproperty("allowSorting", true)("sortSettings", i0.ɵɵpureFunction1(16, _c2, i0.ɵɵpureFunction1(14, _c1, i0.ɵɵpureFunction0(13, _c0))))("dataSource", ctx.signupGridRows());
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("sortComparer", ctx.compareGridDates(platformDateGrid1_r4, "active_class_date"));
            i0.ɵɵadvance(13);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(105, 10, ctx.totalAmount(), "USD"));
        } }, dependencies: [AccountWorkspaceHeaderComponent,
            ButtonModule, i1.ButtonComponent, GridModule, i2.GridComponent, i2.ColumnDirective, i2.ColumnsDirective, i2.AggregateColumnDirective, i2.AggregateColumnsDirective, NgIf,
            ReactiveFormsModule, i3.ɵNgNoValidate, i3.NgControlStatus, i3.NgControlStatusGroup, i3.FormGroupDirective, i3.FormControlName, RouterLink,
            TextBoxModule, i4.TextBoxComponent, CurrencyPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ClassOrderEditPage, [{
        type: Component,
        args: [{ selector: 'app-class-order-edit-page', imports: [
                    AccountWorkspaceHeaderComponent,
                    ButtonModule,
                    CurrencyPipe,
                    GridModule,
                    NgIf,
                    ReactiveFormsModule,
                    RouterLink,
                    TextBoxModule,
                ], providers: [SortService, PageService], template: "<app-account-workspace-header />\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page web-campaign-edit-page class-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <h1 class=\"banner-title mb-4 text-white\">\n        Edit <span class=\"light-text\">Class Order</span>\n      </h1>\n      <ol class=\"breadcrumb breadcrumb-header\">\n        <li class=\"breadcrumb-item\">\n          <a routerLink=\"/dashboard\">Management Console</a>\n        </li>\n        <li class=\"breadcrumb-item\">\n          <a routerLink=\"/class\">Class Management</a>\n        </li>\n        <li class=\"breadcrumb-item\">\n          <a routerLink=\"/class/orders\">All Orders</a>\n        </li>\n      </ol>\n    </article>\n  </section>\n  <section class=\"terms-sections-list pt-4\">\n    <article class=\"container-new\">\n      <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n        <a\n          ejs-button\n          routerLink=\"/class/orders\"\n          class=\"ga-back-button btn custom-btn lightBtn py-2 mb-3\"\n          >Go Back</a\n        >\n      </div>\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status error\">\n        {{ statusMessage() }}\n      </p>\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu class-sidebar\"\n        >\n          <div class=\"web-menu-section-heading\">Class</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/time-management.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Classes</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/enrollment\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/enrol.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Enrollment</span>\n          </button>\n          <div class=\"web-menu-section-heading\">Sales</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item active\"\n            routerLink=\"/class/orders\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/new-order.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Orders</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/promocodes\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/coupon.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Promo Codes</span>\n          </button>\n          <div class=\"web-menu-section-heading\">Transportation</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/transportation-service\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/tranf-service.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Transportation Service</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/scheduled-pickups\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/product-inventory.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Scheduled Pickups</span>\n          </button>\n        </aside>\n        <section class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"row\">\n            <div class=\"col-lg-4 col-md-12 col-sm-12 col-12\">\n              <div\n                class=\"tabel-data table-preview-box class-form-card\"\n                [formGroup]=\"form\"\n              >\n                <form class=\"edit-store-form-update\">\n                  <div class=\"form-group mb-2\">\n                    <label class=\"form-lable-update\">Order ID</label\n                    ><ejs-textbox [value]=\"orderId\" readonly></ejs-textbox>\n                  </div>\n                  <div class=\"form-group mb-2\">\n                    <label class=\"form-lable-update\">Status</label\n                    ><ejs-textbox\n                      [value]=\"statusState()\"\n                      readonly\n                    ></ejs-textbox>\n                  </div>\n                  <div class=\"form-group mb-2\">\n                    <label class=\"form-lable-update\">Notes</label\n                    ><ejs-textbox\n                      formControlName=\"notes\"\n                      placeholder=\"Notes\"\n                    ></ejs-textbox>\n                  </div>\n                  <div class=\"form-group mb-2\">\n                    <label class=\"form-lable-update\">Email</label\n                    ><ejs-textbox\n                      formControlName=\"email\"\n                      placeholder=\"Email\"\n                    ></ejs-textbox>\n                  </div>\n                  <div\n                    class=\"table-top-btns d-flex justify-content-end flex-wrap mt-4\"\n                  >\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn greenBtn py-2 me-2\"\n                      [disabled]=\"saving()\"\n                      (click)=\"save()\"\n                    >\n                      Update</button\n                    ><button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn pinkBtn py-2\"\n                      routerLink=\"/class/orders\"\n                    >\n                      Cancel\n                    </button>\n                  </div>\n                </form>\n              </div>\n            </div>\n            <div class=\"col-lg-8 col-md-12 col-sm-12 col-12\">\n              <div class=\"tabel-data table-preview-box class-form-card\">\n                <label class=\"form-lable-update\">Items Details</label>\n                <div class=\"table-responsive table-shield-box\">\n                  <ejs-grid #platformDateGrid1 [allowSorting]=\"true\" [sortSettings]=\"{ columns: [{ field: 'active_class_date', direction: 'Descending' }] }\" [dataSource]=\"signupGridRows()\"\n                    ><e-columns\n                      ><e-column\n                        field=\"rowNumber\"\n                        headerText=\"#\"\n                        width=\"60\"\n                        textAlign=\"Right\"\n                        headerTextAlign=\"Right\"\n                      /><e-column [sortComparer]=\"compareGridDates(platformDateGrid1, 'active_class_date')\"\n                        field=\"active_class_date\"\n                        headerText=\"Class Date\"\n                        textAlign=\"Left\"\n                        headerTextAlign=\"Left\"\n                      /><e-column\n                        field=\"class.class_start_time\"\n                        headerText=\"Start Time\"\n                        textAlign=\"Left\"\n                        headerTextAlign=\"Left\"\n                      /><e-column\n                        field=\"class.name\"\n                        headerText=\"Class Name\"\n                        textAlign=\"Left\"\n                        headerTextAlign=\"Left\"\n                      /><e-column\n                        field=\"quantity\"\n                        headerText=\"# Attendees\"\n                        textAlign=\"Right\"\n                        headerTextAlign=\"Right\"\n                      /><e-column\n                        headerText=\"Price\"\n                        textAlign=\"Right\"\n                        headerTextAlign=\"Right\"\n                        ><ng-template #template let-item\n                          >{{ numberValue(item['class']?.['price']) | currency:\n                          'USD' }}</ng-template\n                        ></e-column\n                      ><e-column\n                        headerText=\"Total\"\n                        textAlign=\"Right\"\n                        headerTextAlign=\"Right\"\n                        ><ng-template #template let-item\n                          >{{ numberValue(item['class']?.['price']) *\n                          numberValue(item['quantity']) | currency: 'USD'\n                          }}</ng-template\n                        ></e-column\n                      ></e-columns\n                    ></ejs-grid\n                  >\n                  <p class=\"text-end\">\n                    Amount Paid: <b>{{ totalAmount() | currency: 'USD' }}</b>\n                  </p>\n                </div>\n              </div>\n            </div>\n          </div>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ClassOrderEditPage, { className: "ClassOrderEditPage", filePath: "src/app/features/class/class-order-edit.page.ts", lineNumber: 31 }); })();
function stringValue(value) {
    return typeof value === 'string' ? value : value == null ? '' : String(value);
}
function numberValue(value) {
    const valueNumber = Number(value ?? 0);
    return Number.isFinite(valueNumber) ? valueNumber : 0;
}
