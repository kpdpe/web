import { GridModule } from '@syncfusion/ej2-angular-grids';
import { CurrencyPipe } from '@angular/common';
import { StoreGuideComponent } from './store-guide.component';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass, NgIf } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { objectFromApi, StoreService } from './store.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-grids";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@angular/forms";
import * as i5 from "@syncfusion/ej2-angular-inputs";
const _c0 = () => [];
function StoreOrderEditPage_p_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 58);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function StoreOrderEditPage_ng_template_95_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const attribute_r2 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", attribute_r2.key, ": ", attribute_r2.value);
} }
function StoreOrderEditPage_ng_template_95_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
    i0.ɵɵrepeaterCreate(1, StoreOrderEditPage_ng_template_95_For_2_Template, 2, 2, "div", null, i0.ɵɵrepeaterTrackByIndex);
} if (rf & 2) {
    const item_r3 = ctx.$implicit;
    i0.ɵɵtextInterpolate1("", item_r3.name, " ");
    i0.ɵɵadvance();
    i0.ɵɵrepeater(item_r3.attribute_fields);
} }
function StoreOrderEditPage_For_101_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "currency");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const promo_r4 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2(" Promo Code: ", promo_r4.promo_code, " \u2014 Discount Applied: ", i0.ɵɵpipeBind2(2, 2, promo_r4.discount_amount, "USD"), " ");
} }
export class StoreOrderEditPage {
    fb = inject(FormBuilder);
    storeService = inject(StoreService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    statuses = ['paid', 'ordered', 'delivered'];
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    loading = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    orderDetails = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "orderDetails" }] : /* istanbul ignore next */ []));
    orderId = '';
    orderForm = this.fb.nonNullable.group({
        storefront_order_id: [''],
        status_state: ['', Validators.required],
        payer_name: ['', [Validators.required, Validators.pattern(/\S/)]],
        email: ['', [Validators.required, Validators.email]],
        shippingAddress: ['', [Validators.required, Validators.pattern(/\S/)]],
        state: ['', Validators.required],
        postal_code: ['', [Validators.required, Validators.pattern(/(^\d{5}$)|(^\d{5}-\d{4}$)/)]],
        phoneNumber: ['', [Validators.required, Validators.minLength(10)]],
        tracking_number: [''],
        notes: [''],
    });
    ngOnInit() {
        this.orderId = stringValue(this.route.snapshot.paramMap.get('orderid'));
        if (this.orderId) {
            this.loadOrder();
        }
    }
    saveOrder() {
        if (this.saving() || this.loading())
            return;
        if (this.orderForm.invalid) {
            this.orderForm.markAllAsTouched();
            this.setStatus('error', 'Complete the required customer, address and status fields. Check the email, phone and postal code.');
            return;
        }
        if (!this.orderId) {
            this.setStatus('error', 'Order id is missing.');
            return;
        }
        const value = this.orderForm.getRawValue();
        const request = {
            storefront_order: {
                status_state: value.status_state,
                notes: value.notes,
                tracking_number: value.tracking_number,
                email: value.email,
                name_address: {
                    name: value.payer_name,
                    phone: value.phoneNumber,
                    address: {
                        street_1: value.shippingAddress,
                        state: value.state,
                        postal_code: value.postal_code,
                    },
                },
            },
        };
        this.saving.set(true);
        this.storeService.updateStoreOrderDetails(this.orderId, request).subscribe({
            next: () => {
                this.saving.set(false);
                this.setStatus('success', 'Order updated successfully.');
                void this.router.navigate(['/store/orders']);
            },
            error: (error) => {
                this.saving.set(false);
                this.setStatus('error', errorMessage(error, 'Unable to update order.'));
            },
        });
    }
    loadOrder() {
        this.setStatus('info', 'Loading order...');
        this.storeService.getStoreOrderDetails(this.orderId).subscribe({
            next: (response) => {
                const order = objectFromApi(response, 'order', 'storeOrder');
                this.orderDetails.set(order);
                this.loading.set(false);
                this.orderForm.patchValue({
                    storefront_order_id: stringValue(order.storefront_order_id ?? order.order_id ?? order.id),
                    status_state: stringValue(order.status_state ?? order.status),
                    payer_name: stringValue(order.name_address?.name ?? order.payer_name ?? order.name),
                    shippingAddress: stringValue(order.name_address?.address?.street_1),
                    state: stringValue(order.name_address?.address?.state),
                    postal_code: stringValue(order.name_address?.address?.postal_code),
                    phoneNumber: stringValue(order.name_address?.phone),
                    tracking_number: stringValue(order.tracking_number),
                    email: stringValue(order.email),
                    notes: stringValue(order.notes),
                });
                this.setStatus('info', '');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load order.')),
        });
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    static ɵfac = function StoreOrderEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || StoreOrderEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: StoreOrderEditPage, selectors: [["app-store-order-edit-page"]], decls: 105, vars: 16, consts: [["template", ""], [1, "platform-page", "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "store-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/store"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-org-account.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image", "store-guide-image"], ["context", "Orders"], [1, "terms-sections-list"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/store/orders", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid", "store-order-detail", 3, "formGroup"], [1, "tabel-data", "table-preview-box", "pb-3"], [1, "data-entries-store-lists", "right-side-form"], [1, "lightBtnText", "boldtext", "py-2", "me-auto", "mb-3", "px-0"], [1, "form-group", "mb-3", "col-lg-6", "col-md-6", "col-sm-12", "col-12"], [1, "form-lable-update"], ["formControlName", "storefront_order_id", 3, "readonly"], ["popupHeight", "300px", "formControlName", "status_state", "placeholder", "Select Status", 3, "allowFiltering", "zIndex", "dataSource"], ["formControlName", "payer_name"], ["formControlName", "email"], [1, "form-group", "mb-3", "col-lg-6"], ["for", "order-shippingAddress"], ["id", "order-shippingAddress", "formControlName", "shippingAddress"], ["for", "order-state"], ["id", "order-state", "formControlName", "state"], ["for", "order-postal_code"], ["id", "order-postal_code", "formControlName", "postal_code"], ["for", "order-phoneNumber"], ["id", "order-phoneNumber", "formControlName", "phoneNumber"], ["for", "order-tracking_number"], ["id", "order-tracking_number", "formControlName", "tracking_number"], [1, "form-group", "mb-3", "col-12"], ["rows", "5", "formControlName", "notes", "placeholder", "Note", 3, "multiline"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-lg-3", "me-md-0", "me-sm-0", "me-0", "mb-3", "w-lg-auto", "w-md-auto", "w-100", 3, "click", "disabled"], ["ejs-button", "", "type", "button", "routerLink", "/store/orders", 1, "btn", "custom-btn", "pinkBtn", "py-2", "mb-3", "w-lg-auto", "w-md-auto", "w-100"], [1, "container-new", "platform-panel"], [3, "dataSource"], ["field", "name", "headerText", "Item", "width", "200", "headerTextAlign", "Left"], ["field", "quantity", "headerText", "QTY", "textAlign", "Right", "width", "90", "headerTextAlign", "Right"], ["field", "price", "headerText", "Cost", "format", "C2", "textAlign", "Right", "width", "120", "headerTextAlign", "Right"], ["field", "amount", "headerText", "Total", "format", "C2", "textAlign", "Right", "width", "120", "headerTextAlign", "Right"], [1, "home-config-status", 3, "ngClass"]], template: function StoreOrderEditPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 1)(2, "section", 2)(3, "article", 3)(4, "div", 4)(5, "div", 5)(6, "div", 6)(7, "h1", 7);
            i0.ɵɵtext(8, " Store ");
            i0.ɵɵelementStart(9, "span", 8);
            i0.ɵɵtext(10, "Order");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 9)(12, "ol", 10)(13, "li", 11)(14, "a", 12);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 11)(17, "a", 13);
            i0.ɵɵtext(18, "Store Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "li", 14);
            i0.ɵɵtext(20, "Order Detail");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(21, "div", 5)(22, "div", 15)(23, "div", 16);
            i0.ɵɵelement(24, "img", 17)(25, "app-store-guide", 18);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(26, "section", 19)(27, "article", 20)(28, "div", 21)(29, "div", 22)(30, "div", 23)(31, "a", 24);
            i0.ɵɵtext(32, "Go Back");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵtemplate(33, StoreOrderEditPage_p_33_Template, 2, 2, "p", 25);
            i0.ɵɵelementStart(34, "div", 26)(35, "div", 27)(36, "div", 28)(37, "div", 22)(38, "div", 23)(39, "a", 29);
            i0.ɵɵtext(40, "Order Detail");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(41, "div", 4)(42, "div", 30)(43, "label", 31);
            i0.ɵɵtext(44, "Order Id");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(45, "ejs-textbox", 32);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(46, "div", 30)(47, "label", 31);
            i0.ɵɵtext(48, "Status");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(49, "ejs-dropdownlist", 33);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(50, "div", 30)(51, "label", 31);
            i0.ɵɵtext(52, "Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(53, "ejs-textbox", 34);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(54, "div", 30)(55, "label", 31);
            i0.ɵɵtext(56, "Email");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(57, "ejs-textbox", 35);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(58, "div", 36)(59, "label", 37);
            i0.ɵɵtext(60, "Shipping Address");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(61, "ejs-textbox", 38);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(62, "div", 36)(63, "label", 39);
            i0.ɵɵtext(64, "State");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(65, "ejs-textbox", 40);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(66, "div", 36)(67, "label", 41);
            i0.ɵɵtext(68, "Postal Code");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(69, "ejs-textbox", 42);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(70, "div", 36)(71, "label", 43);
            i0.ɵɵtext(72, "Phone Number");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(73, "ejs-textbox", 44);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(74, "div", 36)(75, "label", 45);
            i0.ɵɵtext(76, "Shipping Tracking Code");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(77, "ejs-textbox", 46);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(78, "div", 47)(79, "label", 31);
            i0.ɵɵtext(80, "Note");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(81, "ejs-textbox", 48);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(82, "div", 49)(83, "button", 50);
            i0.ɵɵlistener("click", function StoreOrderEditPage_Template_button_click_83_listener() { return ctx.saveOrder(); });
            i0.ɵɵtext(84);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(85, "button", 51);
            i0.ɵɵtext(86, " Cancel ");
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(87, "section", 52)(88, "h2");
            i0.ɵɵtext(89, "Items Details");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(90, "p");
            i0.ɵɵtext(91);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(92, "ejs-grid", 53)(93, "e-columns")(94, "e-column", 54);
            i0.ɵɵtemplate(95, StoreOrderEditPage_ng_template_95_Template, 3, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
            i0.ɵɵelement(97, "e-column", 55)(98, "e-column", 56)(99, "e-column", 57);
            i0.ɵɵelementEnd()();
            i0.ɵɵrepeaterCreate(100, StoreOrderEditPage_For_101_Template, 3, 5, "p", null, i0.ɵɵrepeaterTrackByIndex);
            i0.ɵɵelementStart(102, "p");
            i0.ɵɵtext(103);
            i0.ɵɵpipe(104, "currency");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(33);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance();
            i0.ɵɵproperty("formGroup", ctx.orderForm);
            i0.ɵɵadvance(11);
            i0.ɵɵproperty("readonly", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("allowFiltering", true)("zIndex", 1100)("dataSource", ctx.statuses);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("multiline", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.saving() || ctx.loading());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.saving() ? "Saving order\u2026" : "Update Order", " ");
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate1("Order number: ", ctx.orderDetails().storefront_order_number);
            i0.ɵɵadvance();
            i0.ɵɵproperty("dataSource", ctx.orderDetails().order_items || i0.ɵɵpureFunction0(15, _c0));
            i0.ɵɵadvance(8);
            i0.ɵɵrepeater(ctx.orderDetails().applied_promo_codes);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1("Amount Paid: ", i0.ɵɵpipeBind2(104, 12, ctx.orderDetails().total_amount, "USD"));
        } }, dependencies: [GridModule, i1.GridComponent, i1.ColumnDirective, i1.ColumnsDirective, i1.AggregateColumnDirective, i1.AggregateColumnsDirective, StoreGuideComponent,
            AccountWorkspaceHeaderComponent,
            ButtonModule, i2.ButtonComponent, DropDownListModule, i3.DropDownListComponent, NgClass,
            NgIf,
            ReactiveFormsModule, i4.NgControlStatus, i4.NgControlStatusGroup, i4.FormGroupDirective, i4.FormControlName, RouterLink,
            TextBoxModule, i5.TextBoxComponent, CurrencyPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(StoreOrderEditPage, [{
        type: Component,
        args: [{ selector: 'app-store-order-edit-page', imports: [
                    GridModule,
                    CurrencyPipe,
                    StoreGuideComponent,
                    AccountWorkspaceHeaderComponent,
                    ButtonModule,
                    DropDownListModule,
                    NgClass,
                    NgIf,
                    ReactiveFormsModule,
                    RouterLink,
                    TextBoxModule,
                ], template: "<app-account-workspace-header />\n\n<main\n  class=\"platform-page inside-body-content campaign-admin web-campaign-page web-campaign-edit-page store-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              Store <span class=\"light-text\">Order</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n                <li class=\"breadcrumb-item\"><a routerLink=\"/store\">Store Management</a></li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">Order Detail</li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-org-account.png\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image store-guide-image\"\n              />\n              <app-store-guide context=\"Orders\" />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              routerLink=\"/store/orders\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3\"\n              >Go Back</a\n            >\n          </div>\n        </div>\n      </div>\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n      <div\n        class=\"crm-data-imp-box bg-light p-3 border-solid store-order-detail\"\n        [formGroup]=\"orderForm\"\n      >\n        <div class=\"tabel-data table-preview-box pb-3\">\n          <div class=\"data-entries-store-lists right-side-form\">\n            <div class=\"action-buttons-top-table\">\n              <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n                <a class=\"lightBtnText boldtext py-2 me-auto mb-3 px-0\">Order Detail</a>\n              </div>\n            </div>\n          </div>\n          <div class=\"row\">\n            <div class=\"form-group mb-3 col-lg-6 col-md-6 col-sm-12 col-12\">\n              <label class=\"form-lable-update\">Order Id</label>\n              <ejs-textbox formControlName=\"storefront_order_id\" [readonly]=\"true\"></ejs-textbox>\n            </div>\n            <div class=\"form-group mb-3 col-lg-6 col-md-6 col-sm-12 col-12\">\n              <label class=\"form-lable-update\">Status</label>\n              <ejs-dropdownlist\n                [allowFiltering]=\"true\"\n                popupHeight=\"300px\"\n                [zIndex]=\"1100\"\n                [dataSource]=\"statuses\"\n                formControlName=\"status_state\"\n                placeholder=\"Select Status\"\n              ></ejs-dropdownlist>\n            </div>\n            <div class=\"form-group mb-3 col-lg-6 col-md-6 col-sm-12 col-12\">\n              <label class=\"form-lable-update\">Name</label>\n              <ejs-textbox formControlName=\"payer_name\"></ejs-textbox>\n            </div>\n            <div class=\"form-group mb-3 col-lg-6 col-md-6 col-sm-12 col-12\">\n              <label class=\"form-lable-update\">Email</label>\n              <ejs-textbox formControlName=\"email\"></ejs-textbox>\n            </div>\n            <div class=\"form-group mb-3 col-lg-6\">\n              <label for=\"order-shippingAddress\">Shipping Address</label\n              ><ejs-textbox id=\"order-shippingAddress\" formControlName=\"shippingAddress\" />\n            </div>\n            <div class=\"form-group mb-3 col-lg-6\">\n              <label for=\"order-state\">State</label\n              ><ejs-textbox id=\"order-state\" formControlName=\"state\" />\n            </div>\n            <div class=\"form-group mb-3 col-lg-6\">\n              <label for=\"order-postal_code\">Postal Code</label\n              ><ejs-textbox id=\"order-postal_code\" formControlName=\"postal_code\" />\n            </div>\n            <div class=\"form-group mb-3 col-lg-6\">\n              <label for=\"order-phoneNumber\">Phone Number</label\n              ><ejs-textbox id=\"order-phoneNumber\" formControlName=\"phoneNumber\" />\n            </div>\n            <div class=\"form-group mb-3 col-lg-6\">\n              <label for=\"order-tracking_number\">Shipping Tracking Code</label\n              ><ejs-textbox id=\"order-tracking_number\" formControlName=\"tracking_number\" />\n            </div>\n            <div class=\"form-group mb-3 col-12\">\n              <label class=\"form-lable-update\">Note</label>\n              <ejs-textbox\n                [multiline]=\"true\"\n                rows=\"5\"\n                formControlName=\"notes\"\n                placeholder=\"Note\"\n              ></ejs-textbox>\n            </div>\n          </div>\n          <div class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4\">\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"btn custom-btn greenBtn py-2 me-lg-3 me-md-0 me-sm-0 me-0 mb-3 w-lg-auto w-md-auto w-100\"\n              [disabled]=\"saving() || loading()\"\n              (click)=\"saveOrder()\"\n            >\n              {{ saving() ? 'Saving order\u2026' : 'Update Order' }}\n            </button>\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"btn custom-btn pinkBtn py-2 mb-3 w-lg-auto w-md-auto w-100\"\n              routerLink=\"/store/orders\"\n            >\n              Cancel\n            </button>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n  <section class=\"container-new platform-panel\">\n    <h2>Items Details</h2>\n    <p>Order number: {{ orderDetails().storefront_order_number }}</p>\n    <ejs-grid [dataSource]=\"orderDetails().order_items || []\"\n      ><e-columns>\n        <e-column field=\"name\" headerText=\"Item\" width=\"200\" headerTextAlign=\"Left\"\n          ><ng-template #template let-item\n            >{{ item.name }}\n            @for (attribute of item.attribute_fields; track $index) {\n              <div>{{ attribute.key }}: {{ attribute.value }}</div>\n            }\n          </ng-template></e-column\n        >\n        <e-column\n          field=\"quantity\"\n          headerText=\"QTY\"\n          textAlign=\"Right\"\n          width=\"90\"\n          headerTextAlign=\"Right\"\n        />\n        <e-column\n          field=\"price\"\n          headerText=\"Cost\"\n          format=\"C2\"\n          textAlign=\"Right\"\n          width=\"120\"\n          headerTextAlign=\"Right\"\n        />\n        <e-column\n          field=\"amount\"\n          headerText=\"Total\"\n          format=\"C2\"\n          textAlign=\"Right\"\n          width=\"120\"\n          headerTextAlign=\"Right\"\n        /> </e-columns\n    ></ejs-grid>\n    @for (promo of orderDetails().applied_promo_codes; track $index) {\n      <p>\n        Promo Code: {{ promo.promo_code }} \u2014 Discount Applied:\n        {{ promo.discount_amount | currency: 'USD' }}\n      </p>\n    }\n    <p>Amount Paid: {{ orderDetails().total_amount | currency: 'USD' }}</p>\n  </section>\n</main>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(StoreOrderEditPage, { className: "StoreOrderEditPage", filePath: "src/app/features/store/store-order-edit.page.ts", lineNumber: 32 }); })();
function stringValue(value) {
    return typeof value === 'string'
        ? value
        : value === null || value === undefined
            ? ''
            : String(value);
}
function errorMessage(error, fallback) {
    if (typeof error === 'object' &&
        error !== null &&
        error['message']) {
        return stringValue(error['message']);
    }
    return fallback;
}
