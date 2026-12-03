import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass, NgIf } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { MaskedTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ClassService, objectFromApi } from './class.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-inputs";
import * as i3 from "@angular/forms";
function ClassServiceProviderEditPage_p_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 49);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
export class ClassServiceProviderEditPage {
    fb = inject(FormBuilder);
    sessions = inject(AuthSessionService);
    classService = inject(ClassService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    serviceId = '';
    form = this.fb.nonNullable.group({
        company: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        phone: [''],
        street_1: [''],
        street_2: [''],
        state: [''],
        city: [''],
        postal_code: [''],
    });
    ngOnInit() {
        this.serviceId = stringValue(this.route.snapshot.paramMap.get('id'));
        if (this.serviceId)
            this.load();
    }
    save() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            this.setStatus('Complete the required fields before saving.', 'error');
            return;
        }
        const organizationId = this.organizationId();
        const values = this.form.getRawValue();
        const request = {
            transportation_service: {
                account_id: organizationId,
                company: values.company.trim(),
                contact_info: {
                    email: values.email.trim(),
                    phone: values.phone.trim(),
                    address: {
                        street_1: values.street_1.trim(),
                        street_2: values.street_2.trim(),
                        state: values.state.trim(),
                        city: values.city.trim(),
                        postal_code: values.postal_code.trim(),
                    },
                },
            },
        };
        this.saving.set(true);
        const call = this.serviceId
            ? this.classService.updateTransportationService(organizationId, this.serviceId, request)
            : this.classService.saveTransportationService(organizationId, request);
        call.subscribe({
            next: () => {
                this.saving.set(false);
                void this.router.navigate(['/class/transportation-service']);
            },
            error: () => {
                this.saving.set(false);
                this.setStatus('Unable to save service provider.', 'error');
            },
        });
    }
    load() {
        const organizationId = this.organizationId();
        this.classService.getTransportationServiceDetails(organizationId, this.serviceId).subscribe({
            next: (response) => {
                const row = objectFromApi(response, 'transportation_service', 'serviceProviderData');
                this.form.patchValue({
                    company: stringValue(row.company),
                    email: stringValue(row.contact_info?.email ?? row.companyEmail),
                    phone: stringValue(row.contact_info?.phone ?? row.companyPhone),
                    street_1: stringValue(row.contact_info?.address?.street_1),
                    street_2: stringValue(row.contact_info?.address?.street_2),
                    state: stringValue(row.contact_info?.address?.state),
                    city: stringValue(row.contact_info?.address?.city),
                    postal_code: stringValue(row.contact_info?.address?.postal_code),
                });
            },
            error: () => this.setStatus('Unable to load service provider.', 'error'),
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
    static ɵfac = function ClassServiceProviderEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ClassServiceProviderEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ClassServiceProviderEditPage, selectors: [["app-class-service-provider-edit-page"]], decls: 97, vars: 4, consts: [[1, "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "class-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/class"], ["routerLink", "/class/transportation-service"], [1, "terms-sections-list", "pt-4"], [1, "container-new"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/class/transportation-service", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "mb-3"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], [1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "class-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "routerLink", "/class", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/time-management.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/enrollment", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/enrol.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/orders", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/new-order.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/promocodes", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/coupon.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/transportation-service", 1, "web-campaign-menu-item", "active"], ["src", "/assets/images/new-ui-image/tranf-service.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/scheduled-pickups", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/product-inventory.png", "alt", "", "aria-hidden", "true"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "tabel-data", "table-preview-box", "class-form-card", 3, "formGroup"], [1, "edit-store-form-update"], [1, "form-row", "row", "w-100", "m-0"], [1, "form-group", "mb-2", "col-lg-6", "col-md-10", "col-sm-12"], [1, "form-lable-update"], ["formControlName", "company", "placeholder", "Company Name"], ["formControlName", "email", "placeholder", "Email"], ["mask", "000-000-0000", "formControlName", "phone", "placeholder", "Company Phone"], ["formControlName", "street_1", "placeholder", "Address Line 1"], ["formControlName", "street_2", "placeholder", "Address Line 2"], [1, "form-group", "mb-2", "col-lg-4", "col-md-4", "col-sm-12", "address-locality-field"], ["formControlName", "state", "placeholder", "State"], [1, "form-group", "mb-2", "col-lg-4", "col-md-4", "col-sm-12", "address-locality-field", "address-locality-field--city"], ["formControlName", "city", "placeholder", "City"], ["formControlName", "postal_code", "placeholder", "Zip Code"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4", "col-sm-12"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-2", 3, "click", "disabled"], ["ejs-button", "", "type", "button", "routerLink", "/class/transportation-service", 1, "btn", "custom-btn", "pinkBtn", "py-2"], [1, "home-config-status", 3, "ngClass"]], template: function ClassServiceProviderEditPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 0)(2, "section", 1)(3, "article", 2)(4, "h1", 3);
            i0.ɵɵtext(5);
            i0.ɵɵelementStart(6, "span", 4);
            i0.ɵɵtext(7, "Service Provider");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(8, "ol", 5)(9, "li", 6)(10, "a", 7);
            i0.ɵɵtext(11, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(12, "li", 6)(13, "a", 8);
            i0.ɵɵtext(14, "Class Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(15, "li", 6)(16, "a", 9);
            i0.ɵɵtext(17, "Transportation Service");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(18, "section", 10)(19, "article", 11)(20, "div", 12)(21, "a", 13);
            i0.ɵɵtext(22, "Go Back");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(23, ClassServiceProviderEditPage_p_23_Template, 2, 2, "p", 14);
            i0.ɵɵelementStart(24, "div", 15)(25, "aside", 16)(26, "div", 17);
            i0.ɵɵtext(27, "Class");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(28, "button", 18);
            i0.ɵɵelement(29, "img", 19);
            i0.ɵɵelementStart(30, "span");
            i0.ɵɵtext(31, "Classes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(32, "button", 20);
            i0.ɵɵelement(33, "img", 21);
            i0.ɵɵelementStart(34, "span");
            i0.ɵɵtext(35, "Enrollment");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(36, "div", 17);
            i0.ɵɵtext(37, "Sales");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(38, "button", 22);
            i0.ɵɵelement(39, "img", 23);
            i0.ɵɵelementStart(40, "span");
            i0.ɵɵtext(41, "Orders");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(42, "button", 24);
            i0.ɵɵelement(43, "img", 25);
            i0.ɵɵelementStart(44, "span");
            i0.ɵɵtext(45, "Promo Codes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(46, "div", 17);
            i0.ɵɵtext(47, "Transportation");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(48, "button", 26);
            i0.ɵɵelement(49, "img", 27);
            i0.ɵɵelementStart(50, "span");
            i0.ɵɵtext(51, "Transportation Service");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(52, "button", 28);
            i0.ɵɵelement(53, "img", 29);
            i0.ɵɵelementStart(54, "span");
            i0.ɵɵtext(55, "Scheduled Pickups");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(56, "section", 30)(57, "div", 31)(58, "form", 32)(59, "div", 33)(60, "div", 34)(61, "label", 35);
            i0.ɵɵtext(62, "Company Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(63, "ejs-textbox", 36);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(64, "div", 34)(65, "label", 35);
            i0.ɵɵtext(66, "Company Email");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(67, "ejs-textbox", 37);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(68, "div", 34)(69, "label", 35);
            i0.ɵɵtext(70, "Company Phone");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(71, "ejs-maskedtextbox", 38);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(72, "div", 34)(73, "label", 35);
            i0.ɵɵtext(74, "Address Line 1");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(75, "ejs-textbox", 39);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(76, "div", 34)(77, "label", 35);
            i0.ɵɵtext(78, "Address Line 2");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(79, "ejs-textbox", 40);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(80, "div", 41)(81, "label", 35);
            i0.ɵɵtext(82, "State");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(83, "ejs-textbox", 42);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(84, "div", 43)(85, "label", 35);
            i0.ɵɵtext(86, "City");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(87, "ejs-textbox", 44);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(88, "div", 41)(89, "label", 35);
            i0.ɵɵtext(90, "Zip Code");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(91, "ejs-textbox", 45);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(92, "div", 46)(93, "button", 47);
            i0.ɵɵlistener("click", function ClassServiceProviderEditPage_Template_button_click_93_listener() { return ctx.save(); });
            i0.ɵɵtext(94, " Save ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(95, "button", 48);
            i0.ɵɵtext(96, " Cancel ");
            i0.ɵɵelementEnd()()()()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", ctx.serviceId ? "Edit" : "Add", " ");
            i0.ɵɵadvance(18);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(34);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(6);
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
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.saving());
        } }, dependencies: [AccountWorkspaceHeaderComponent,
            ButtonModule, i1.ButtonComponent, MaskedTextBoxModule, i2.MaskedTextBoxComponent, NgClass,
            NgIf,
            ReactiveFormsModule, i3.ɵNgNoValidate, i3.NgControlStatus, i3.NgControlStatusGroup, i3.FormGroupDirective, i3.FormControlName, RouterLink,
            TextBoxModule, i2.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ClassServiceProviderEditPage, [{
        type: Component,
        args: [{ selector: 'app-class-service-provider-edit-page', imports: [
                    AccountWorkspaceHeaderComponent,
                    ButtonModule,
                    MaskedTextBoxModule,
                    NgClass,
                    NgIf,
                    ReactiveFormsModule,
                    RouterLink,
                    TextBoxModule,
                ], template: "<app-account-workspace-header />\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page web-campaign-edit-page class-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <h1 class=\"banner-title mb-4 text-white\">\n        {{ serviceId ? 'Edit' : 'Add' }} <span class=\"light-text\">Service Provider</span>\n      </h1>\n      <ol class=\"breadcrumb breadcrumb-header\">\n        <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n        <li class=\"breadcrumb-item\"><a routerLink=\"/class\">Class Management</a></li>\n        <li class=\"breadcrumb-item\">\n          <a routerLink=\"/class/transportation-service\">Transportation Service</a>\n        </li>\n      </ol>\n    </article>\n  </section>\n  <section class=\"terms-sections-list pt-4\">\n    <article class=\"container-new\">\n      <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n        <a\n          ejs-button\n          routerLink=\"/class/transportation-service\"\n          class=\"ga-back-button btn custom-btn lightBtn py-2 mb-3\"\n          >Go Back</a\n        >\n      </div>\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu class-sidebar\"\n        >\n          <div class=\"web-menu-section-heading\">Class</div>\n          <button ejs-button type=\"button\" class=\"web-campaign-menu-item\" routerLink=\"/class\">\n            <img\n              src=\"/assets/images/new-ui-image/time-management.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Classes</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/enrollment\"\n          >\n            <img src=\"/assets/images/new-ui-image/enrol.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Enrollment</span\n            >\n          </button>\n          <div class=\"web-menu-section-heading\">Sales</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/orders\"\n          >\n            <img src=\"/assets/images/new-ui-image/new-order.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Orders</span\n            >\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/promocodes\"\n          >\n            <img src=\"/assets/images/new-ui-image/coupon.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Promo Codes</span\n            >\n          </button>\n          <div class=\"web-menu-section-heading\">Transportation</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item active\"\n            routerLink=\"/class/transportation-service\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/tranf-service.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Transportation Service</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/scheduled-pickups\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/product-inventory.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Scheduled Pickups</span>\n          </button>\n        </aside>\n        <section class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"tabel-data table-preview-box class-form-card\" [formGroup]=\"form\">\n            <form class=\"edit-store-form-update\">\n              <div class=\"form-row row w-100 m-0\">\n                <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12\">\n                  <label class=\"form-lable-update\">Company Name</label>\n                  <ejs-textbox formControlName=\"company\" placeholder=\"Company Name\"></ejs-textbox>\n                </div>\n                <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12\">\n                  <label class=\"form-lable-update\">Company Email</label>\n                  <ejs-textbox formControlName=\"email\" placeholder=\"Email\"></ejs-textbox>\n                </div>\n                <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12\">\n                  <label class=\"form-lable-update\">Company Phone</label>\n                  <ejs-maskedtextbox\n                    mask=\"000-000-0000\"\n                    formControlName=\"phone\"\n                    placeholder=\"Company Phone\"\n                  ></ejs-maskedtextbox>\n                </div>\n                <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12\">\n                  <label class=\"form-lable-update\">Address Line 1</label>\n                  <ejs-textbox\n                    formControlName=\"street_1\"\n                    placeholder=\"Address Line 1\"\n                  ></ejs-textbox>\n                </div>\n                <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12\">\n                  <label class=\"form-lable-update\">Address Line 2</label>\n                  <ejs-textbox\n                    formControlName=\"street_2\"\n                    placeholder=\"Address Line 2\"\n                  ></ejs-textbox>\n                </div>\n                <div class=\"form-group mb-2 col-lg-4 col-md-4 col-sm-12 address-locality-field\">\n                  <label class=\"form-lable-update\">State</label>\n                  <ejs-textbox formControlName=\"state\" placeholder=\"State\"></ejs-textbox>\n                </div>\n                <div\n                  class=\"form-group mb-2 col-lg-4 col-md-4 col-sm-12 address-locality-field address-locality-field--city\"\n                >\n                  <label class=\"form-lable-update\">City</label>\n                  <ejs-textbox formControlName=\"city\" placeholder=\"City\"></ejs-textbox>\n                </div>\n                <div class=\"form-group mb-2 col-lg-4 col-md-4 col-sm-12 address-locality-field\">\n                  <label class=\"form-lable-update\">Zip Code</label>\n                  <ejs-textbox formControlName=\"postal_code\" placeholder=\"Zip Code\"></ejs-textbox>\n                </div>\n                <div\n                  class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4 col-sm-12\"\n                >\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"btn custom-btn greenBtn py-2 me-2\"\n                    [disabled]=\"saving()\"\n                    (click)=\"save()\"\n                  >\n                    Save\n                  </button>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"btn custom-btn pinkBtn py-2\"\n                    routerLink=\"/class/transportation-service\"\n                  >\n                    Cancel\n                  </button>\n                </div>\n              </div>\n            </form>\n          </div>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ClassServiceProviderEditPage, { className: "ClassServiceProviderEditPage", filePath: "src/app/features/class/class-service-provider-edit.page.ts", lineNumber: 27 }); })();
function stringValue(value) {
    return typeof value === 'string' ? value : value == null ? '' : String(value);
}
