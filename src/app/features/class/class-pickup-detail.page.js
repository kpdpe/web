import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass, NgIf } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ClassService, objectFromApi } from './class.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-dropdowns";
import * as i3 from "@angular/forms";
import * as i4 from "@syncfusion/ej2-angular-inputs";
import * as i5 from "@syncfusion/ej2-angular-calendars";
function ClassPickupDetailPage_p_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 42);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
export class ClassPickupDetailPage {
    fb = inject(FormBuilder);
    sessions = inject(AuthSessionService);
    classService = inject(ClassService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    details = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "details" }] : /* istanbul ignore next */ []));
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    pickupStatusList = [
        { name: 'Scheduled', value: 'scheduled' },
        { name: 'Completed', value: 'completed' },
        { name: 'Cancelled', value: 'cancelled' },
    ];
    statusFields = { text: 'name', value: 'value' };
    form = this.fb.nonNullable.group({
        location: ['', Validators.required],
        time: [null],
        status_state: ['', Validators.required],
    });
    classId = '';
    sessionId = '';
    pickupId = '';
    externalOrganizationId = '';
    ngOnInit() {
        this.externalOrganizationId = stringValue(this.route.snapshot.paramMap.get('organizationid'));
        this.classId = stringValue(this.route.snapshot.paramMap.get('classid'));
        this.sessionId = stringValue(this.route.snapshot.paramMap.get('sessionid'));
        this.pickupId = stringValue(this.route.snapshot.paramMap.get('pickupid'));
        this.load();
    }
    save() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        const organizationId = this.organizationId();
        const value = this.form.getRawValue();
        const request = {
            pickup: {
                pickup_info: { location: value.location.trim(), time: value.time },
                status_state: value.status_state,
            },
        };
        this.saving.set(true);
        this.classService
            .updateScheduledPickupDetails(organizationId, this.classId, this.sessionId, this.pickupId, request)
            .subscribe({
            next: () => {
                this.saving.set(false);
                void this.router.navigate(['/class/scheduled-pickups']);
            },
            error: () => {
                this.saving.set(false);
                this.setStatus('Unable to update scheduled pickup.', 'error');
            },
        });
    }
    stringValue(value) {
        return stringValue(value);
    }
    load() {
        const organizationId = this.organizationId();
        this.classService
            .getScheduledPickupDetails(organizationId, this.classId, this.sessionId, this.pickupId)
            .subscribe({
            next: (response) => {
                const row = objectFromApi(response, 'pickup', 'pickupDetails');
                this.details.set(row);
                this.form.patchValue({
                    location: stringValue(row['pickup_info']?.['location'] ?? row['location']),
                    time: parseDate(row['pickup_info']?.['time'] ?? row['time']),
                    status_state: stringValue(row['status_state']),
                });
            },
            error: () => this.setStatus('Unable to load scheduled pickup details.', 'error'),
        });
    }
    organizationId() {
        const session = this.sessions.session();
        return this.externalOrganizationId || stringValue(organizationIdFor(session));
    }
    setStatus(message, type) {
        this.statusMessage.set(message);
        this.statusType.set(type);
    }
    static ɵfac = function ClassPickupDetailPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ClassPickupDetailPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ClassPickupDetailPage, selectors: [["app-class-pickup-detail-page"]], decls: 106, vars: 13, consts: [[1, "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "class-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/class"], ["routerLink", "/class/scheduled-pickups"], [1, "terms-sections-list", "pt-4"], [1, "container-new"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/class/scheduled-pickups", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "mb-3"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], [1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "class-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "routerLink", "/class", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/time-management.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/enrollment", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/enrol.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/promocodes", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/coupon.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/orders", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/new-order.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/transportation-service", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/tranf-service.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/class/scheduled-pickups", 1, "web-campaign-menu-item", "active"], ["src", "/assets/images/new-ui-image/product-inventory.png", "alt", "", "aria-hidden", "true"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "tabel-data", "table-preview-box", "class-form-card", 3, "formGroup"], [1, "edit-store-form-update"], [1, "class-detail-summary"], [1, "form-row", "row", "w-100", "m-0"], [1, "form-group", "mb-2", "col-lg-4", "col-md-6", "col-sm-12"], [1, "form-lable-update"], ["formControlName", "location", "placeholder", "Pickup Address"], ["formControlName", "time", "placeholder", "Select Time"], ["formControlName", "status_state", "placeholder", "Select Pickup Status", "popupHeight", "300px", 3, "fields", "dataSource", "zIndex", "allowFiltering"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4", "col-sm-12"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", 3, "click", "disabled"], [1, "home-config-status", 3, "ngClass"]], template: function ClassPickupDetailPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 0)(2, "section", 1)(3, "article", 2)(4, "h1", 3);
            i0.ɵɵtext(5, " Scheduled ");
            i0.ɵɵelementStart(6, "span", 4);
            i0.ɵɵtext(7, "Pickup Details");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(8, "ol", 5)(9, "li", 6)(10, "a", 7);
            i0.ɵɵtext(11, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(12, "li", 6)(13, "a", 8);
            i0.ɵɵtext(14, "Class Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(15, "li", 6)(16, "a", 9);
            i0.ɵɵtext(17, "Scheduled Pickups");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(18, "section", 10)(19, "article", 11)(20, "div", 12)(21, "a", 13);
            i0.ɵɵtext(22, "Go Back");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(23, ClassPickupDetailPage_p_23_Template, 2, 2, "p", 14);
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
            i0.ɵɵtext(41, "Promo Codes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(42, "button", 24);
            i0.ɵɵelement(43, "img", 25);
            i0.ɵɵelementStart(44, "span");
            i0.ɵɵtext(45, "Orders");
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
            i0.ɵɵelementStart(56, "section", 30)(57, "div", 31)(58, "form", 32)(59, "div", 33)(60, "div")(61, "strong");
            i0.ɵɵtext(62, "Class");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(63, "span");
            i0.ɵɵtext(64);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(65, "div")(66, "strong");
            i0.ɵɵtext(67, "Class Date Time");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(68, "span");
            i0.ɵɵtext(69);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(70, "div")(71, "strong");
            i0.ɵɵtext(72, "Contact Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(73, "span");
            i0.ɵɵtext(74);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(75, "div")(76, "strong");
            i0.ɵɵtext(77, "Contact Email");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(78, "span");
            i0.ɵɵtext(79);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(80, "div")(81, "strong");
            i0.ɵɵtext(82, "Contact Phone");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(83, "span");
            i0.ɵɵtext(84);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(85, "div")(86, "strong");
            i0.ɵɵtext(87, "Service Provider");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(88, "span");
            i0.ɵɵtext(89);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(90, "div", 34)(91, "div", 35)(92, "label", 36);
            i0.ɵɵtext(93, "Pickup Address");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(94, "ejs-textbox", 37);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(95, "div", 35)(96, "label", 36);
            i0.ɵɵtext(97, "Time");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(98, "ejs-timepicker", 38);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(99, "div", 35)(100, "label", 36);
            i0.ɵɵtext(101, "Pickup Status");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(102, "ejs-dropdownlist", 39);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(103, "div", 40)(104, "button", 41);
            i0.ɵɵlistener("click", function ClassPickupDetailPage_Template_button_click_104_listener() { return ctx.save(); });
            i0.ɵɵtext(105, " Update ");
            i0.ɵɵelementEnd()()()()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(23);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(34);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate(ctx.stringValue(ctx.details()["class_name"]));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.stringValue(ctx.details()["class_time"]));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.stringValue(ctx.details()["contact_information"]?.["name"]));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.stringValue(ctx.details()["contact_information"]?.["email"]));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.stringValue(ctx.details()["contact_information"]?.["phone"]));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.stringValue(ctx.details()["transportation_contact_info"]?.["name"]));
            i0.ɵɵadvance(5);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("fields", ctx.statusFields)("dataSource", ctx.pickupStatusList)("zIndex", 1100)("allowFiltering", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.saving());
        } }, dependencies: [AccountWorkspaceHeaderComponent,
            ButtonModule, i1.ButtonComponent, DropDownListModule, i2.DropDownListComponent, NgClass,
            NgIf,
            ReactiveFormsModule, i3.ɵNgNoValidate, i3.NgControlStatus, i3.NgControlStatusGroup, i3.FormGroupDirective, i3.FormControlName, RouterLink,
            TextBoxModule, i4.TextBoxComponent, TimePickerModule, i5.TimePickerComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ClassPickupDetailPage, [{
        type: Component,
        args: [{ selector: 'app-class-pickup-detail-page', imports: [
                    AccountWorkspaceHeaderComponent,
                    ButtonModule,
                    DropDownListModule,
                    NgClass,
                    NgIf,
                    ReactiveFormsModule,
                    RouterLink,
                    TextBoxModule,
                    TimePickerModule,
                ], template: "<app-account-workspace-header />\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page web-campaign-edit-page class-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <h1 class=\"banner-title mb-4 text-white\">\n        Scheduled <span class=\"light-text\">Pickup Details</span>\n      </h1>\n      <ol class=\"breadcrumb breadcrumb-header\">\n        <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n        <li class=\"breadcrumb-item\"><a routerLink=\"/class\">Class Management</a></li>\n        <li class=\"breadcrumb-item\">\n          <a routerLink=\"/class/scheduled-pickups\">Scheduled Pickups</a>\n        </li>\n      </ol>\n    </article>\n  </section>\n  <section class=\"terms-sections-list pt-4\">\n    <article class=\"container-new\">\n      <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n        <a\n          ejs-button\n          routerLink=\"/class/scheduled-pickups\"\n          class=\"ga-back-button btn custom-btn lightBtn py-2 mb-3\"\n          >Go Back</a\n        >\n      </div>\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu class-sidebar\"\n        >\n          <div class=\"web-menu-section-heading\">Class</div>\n          <button ejs-button type=\"button\" class=\"web-campaign-menu-item\" routerLink=\"/class\">\n            <img\n              src=\"/assets/images/new-ui-image/time-management.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Classes</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/enrollment\"\n          >\n            <img src=\"/assets/images/new-ui-image/enrol.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Enrollment</span\n            >\n          </button>\n          <div class=\"web-menu-section-heading\">Sales</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/promocodes\"\n          >\n            <img src=\"/assets/images/new-ui-image/coupon.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Promo Codes</span\n            >\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/orders\"\n          >\n            <img src=\"/assets/images/new-ui-image/new-order.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Orders</span\n            >\n          </button>\n          <div class=\"web-menu-section-heading\">Transportation</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/class/transportation-service\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/tranf-service.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Transportation Service</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item active\"\n            routerLink=\"/class/scheduled-pickups\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/product-inventory.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Scheduled Pickups</span>\n          </button>\n        </aside>\n        <section class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"tabel-data table-preview-box class-form-card\" [formGroup]=\"form\">\n            <form class=\"edit-store-form-update\">\n              <div class=\"class-detail-summary\">\n                <div>\n                  <strong>Class</strong><span>{{ stringValue(details()['class_name']) }}</span>\n                </div>\n                <div>\n                  <strong>Class Date Time</strong\n                  ><span>{{ stringValue(details()['class_time']) }}</span>\n                </div>\n                <div>\n                  <strong>Contact Name</strong\n                  ><span>{{ stringValue(details()['contact_information']?.['name']) }}</span>\n                </div>\n                <div>\n                  <strong>Contact Email</strong\n                  ><span>{{ stringValue(details()['contact_information']?.['email']) }}</span>\n                </div>\n                <div>\n                  <strong>Contact Phone</strong\n                  ><span>{{ stringValue(details()['contact_information']?.['phone']) }}</span>\n                </div>\n                <div>\n                  <strong>Service Provider</strong\n                  ><span>{{\n                    stringValue(details()['transportation_contact_info']?.['name'])\n                  }}</span>\n                </div>\n              </div>\n              <div class=\"form-row row w-100 m-0\">\n                <div class=\"form-group mb-2 col-lg-4 col-md-6 col-sm-12\">\n                  <label class=\"form-lable-update\">Pickup Address</label\n                  ><ejs-textbox\n                    formControlName=\"location\"\n                    placeholder=\"Pickup Address\"\n                  ></ejs-textbox>\n                </div>\n                <div class=\"form-group mb-2 col-lg-4 col-md-6 col-sm-12\">\n                  <label class=\"form-lable-update\">Time</label\n                  ><ejs-timepicker\n                    formControlName=\"time\"\n                    placeholder=\"Select Time\"\n                  ></ejs-timepicker>\n                </div>\n                <div class=\"form-group mb-2 col-lg-4 col-md-6 col-sm-12\">\n                  <label class=\"form-lable-update\">Pickup Status</label\n                  ><ejs-dropdownlist\n                    [fields]=\"statusFields\"\n                    [dataSource]=\"pickupStatusList\"\n                    formControlName=\"status_state\"\n                    placeholder=\"Select Pickup Status\"\n                    popupHeight=\"300px\"\n                    [zIndex]=\"1100\"\n                    [allowFiltering]=\"true\"\n                  ></ejs-dropdownlist>\n                </div>\n                <div\n                  class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4 col-sm-12\"\n                >\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"btn custom-btn greenBtn py-2\"\n                    [disabled]=\"saving()\"\n                    (click)=\"save()\"\n                  >\n                    Update\n                  </button>\n                </div>\n              </div>\n            </form>\n          </div>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ClassPickupDetailPage, { className: "ClassPickupDetailPage", filePath: "src/app/features/class/class-pickup-detail.page.ts", lineNumber: 30 }); })();
function stringValue(value) {
    return typeof value === 'string' ? value : value == null ? '' : String(value);
}
function parseDate(value) {
    if (!value)
        return null;
    const date = value instanceof Date ? value : new Date(String(value));
    return Number.isNaN(date.getTime()) ? null : date;
}
