import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { EventOrderNavigationComponent } from './event-order-navigation.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass, NgIf } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { EventService, objectFromApi, } from './event.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-dropdowns";
import * as i3 from "@syncfusion/ej2-angular-inputs";
import * as i4 from "@angular/forms";
const _c0 = a0 => ({ "is-invalid": a0 });
function EventAuxiliaryEditPage_p_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 49);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function EventAuxiliaryEditPage_ng_container_66_small_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 60);
    i0.ɵɵtext(1, "Name is required");
    i0.ɵɵelementEnd();
} }
function EventAuxiliaryEditPage_ng_container_66_small_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 60);
    i0.ɵɵtext(1, "Description is required");
    i0.ɵɵelementEnd();
} }
function EventAuxiliaryEditPage_ng_container_66_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 50)(2, "div", 51)(3, "label", 52);
    i0.ɵɵtext(4, "Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(5, "ejs-textbox", 53);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(6, EventAuxiliaryEditPage_ng_container_66_small_6_Template, 2, 0, "small", 54);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 51)(8, "label", 52);
    i0.ɵɵtext(9, "Label");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(10, "ejs-textbox", 55);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div", 56)(12, "label", 52);
    i0.ɵɵtext(13, "Max Capacity");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(14, "ejs-numerictextbox", 57);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(15, "div", 58)(16, "label", 52);
    i0.ɵɵtext(17, "Description");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(18, "ejs-textbox", 59);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(19, EventAuxiliaryEditPage_ng_container_66_small_19_Template, 2, 0, "small", 54);
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(7, _c0, ctx_r0.showFieldError("name")));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showFieldError("name"));
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("decimals", 0)("min", 0);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("multiline", true)("ngClass", i0.ɵɵpureFunction1(9, _c0, ctx_r0.showFieldError("description")));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showFieldError("description"));
} }
function EventAuxiliaryEditPage_ng_container_67_small_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 60);
    i0.ɵɵtext(1, "Name is required");
    i0.ɵɵelementEnd();
} }
function EventAuxiliaryEditPage_ng_container_67_small_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 60);
    i0.ɵɵtext(1, "Description is required");
    i0.ɵɵelementEnd();
} }
function EventAuxiliaryEditPage_ng_container_67_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 61)(2, "label", 52);
    i0.ɵɵtext(3, "Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "ejs-textbox", 53);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(5, EventAuxiliaryEditPage_ng_container_67_small_5_Template, 2, 0, "small", 54);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 61)(7, "label", 52);
    i0.ɵɵtext(8, "Price");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(9, "ejs-numerictextbox", 62);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "div", 63)(11, "label", 52);
    i0.ɵɵtext(12, "Description");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(13, "ejs-textbox", 59);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(14, EventAuxiliaryEditPage_ng_container_67_small_14_Template, 2, 0, "small", 54);
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(7, _c0, ctx_r0.showFieldError("name")));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showFieldError("name"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("decimals", 2)("min", 0);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("multiline", true)("ngClass", i0.ɵɵpureFunction1(9, _c0, ctx_r0.showFieldError("description")));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showFieldError("description"));
} }
function EventAuxiliaryEditPage_ng_container_68_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 61)(2, "label", 52);
    i0.ɵɵtext(3, "Order Number");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "ejs-textbox", 64);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 61)(6, "label", 52);
    i0.ɵɵtext(7, "Status");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(8, "ejs-dropdownlist", 65);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "div", 61)(10, "label", 52);
    i0.ɵɵtext(11, "Email");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(12, "ejs-textbox", 66);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "div", 63)(14, "label", 52);
    i0.ɵɵtext(15, "Notes");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(16, "ejs-textbox", 67);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("readonly", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r0.statuses)("zIndex", 1100)("allowFiltering", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵcontrol();
} }
export class EventAuxiliaryEditPage {
    fb = inject(FormBuilder);
    sessions = inject(AuthSessionService);
    eventService = inject(EventService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    statuses = ['created', 'paid', 'completed', 'cancelled', 'refunded'];
    mode = 'attribute';
    recordId = '';
    form = this.fb.nonNullable.group({
        name: ['', [Validators.required]],
        description: ['', [Validators.required]],
        label: [''],
        max_capacity: [0],
        price: [0],
        order_number: [''],
        status_state: [''],
        email: [''],
        notes: [''],
    });
    ngOnInit() {
        const mode = this.route.snapshot.data['eventEditMode'];
        this.mode = mode === 'pricecategory' || mode === 'order' ? mode : 'attribute';
        this.recordId = stringValue(this.route.snapshot.paramMap.get('attributeid') ??
            this.route.snapshot.paramMap.get('price_category_id') ??
            this.route.snapshot.paramMap.get('orderid'));
        if (this.recordId) {
            this.load();
        }
    }
    pageTitlePrefix() {
        if (this.mode === 'order')
            return 'Event';
        return this.recordId ? 'Edit Event' : 'Add Event';
    }
    pageTitleSuffix() {
        if (this.mode === 'attribute')
            return 'Attribute';
        if (this.mode === 'pricecategory')
            return 'Price Category';
        return 'Order';
    }
    panelTitle() {
        if (this.mode === 'attribute')
            return `${this.recordId ? 'Edit' : 'Add'} Event Attribute`;
        if (this.mode === 'pricecategory')
            return `${this.recordId ? 'Edit' : 'Add'} Event Price Category`;
        return 'Order Detail';
    }
    saveLabel() {
        if (this.mode === 'attribute')
            return 'Event Attribute';
        if (this.mode === 'pricecategory')
            return 'Event Price Category';
        return 'Order';
    }
    backRoute() {
        if (this.mode === 'attribute')
            return '/event/attributes';
        if (this.mode === 'pricecategory')
            return '/event/pricecategory';
        return '/event/orders';
    }
    showFieldError(field) {
        const control = this.form.controls[field];
        return control.invalid && (control.touched || control.dirty);
    }
    save() {
        if (this.mode !== 'order' && this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        const value = this.form.getRawValue();
        this.saving.set(true);
        const request$ = this.mode === 'attribute'
            ? this.recordId
                ? this.eventService.updateOrganizationEventAttribute(organizationId, this.recordId, value)
                : this.eventService.saveOrganizationEventAttribute(organizationId, value)
            : this.mode === 'pricecategory'
                ? this.recordId
                    ? this.eventService.updateOrganizationEventPriceCategory(organizationId, this.recordId, value)
                    : this.eventService.saveOrganizationEventPriceCategory(organizationId, value)
                : this.eventService.updateEventOrderDetails(this.recordId, value);
        request$.subscribe({
            next: () => {
                this.saving.set(false);
                this.setStatus('success', `${this.saveLabel()} saved successfully.`);
                void this.router.navigate([this.backRoute()]);
            },
            error: (error) => {
                this.saving.set(false);
                this.setStatus('error', errorMessage(error, `Unable to save ${this.saveLabel().toLowerCase()}.`));
            },
        });
    }
    load() {
        const organizationId = this.organizationId();
        const request$ = this.mode === 'attribute'
            ? this.eventService.getOrganizationEventAttributeDetails(organizationId, this.recordId)
            : this.mode === 'pricecategory'
                ? this.eventService.getOrganizationEventPriceCategoryDetails(organizationId, this.recordId)
                : this.eventService.getEventOrderDetails(this.recordId);
        request$.subscribe({
            next: (response) => {
                const record = this.mode === 'attribute'
                    ? objectFromApi(response, 'attribute', 'ticketAttribute')
                    : this.mode === 'pricecategory'
                        ? objectFromApi(response, 'priceCategory', 'price_category')
                        : objectFromApi(response, 'order', 'ticketOrder');
                this.form.patchValue(record);
                this.setStatus('info', '');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load record.')),
        });
    }
    organizationId() {
        const session = this.sessions.session();
        return stringValue(organizationIdFor(session));
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    static ɵfac = function EventAuxiliaryEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || EventAuxiliaryEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: EventAuxiliaryEditPage, selectors: [["app-event-auxiliary-edit-page"]], decls: 74, vars: 18, consts: [[1, "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "event-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/event"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/management-console/event.webp", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image", "event-guide-image"], ["module", "event"], [1, "terms-sections-list", "pt-3"], [1, "container-new"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["aria-label", "Event sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "event-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "routerLink", "/event", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/event-sideimage.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/event/attributes", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/ticket-attr-image.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/event/pricecategory", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/price-cat-image.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/event/promocodes", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/coupon.png", "alt", "", "aria-hidden", "true"], [3, "ticketActive"], [1, "tab-content", "flex-auto", "w-lg-auto", "w-md-auto", "w-sm-100", "w-100", "profileSetting-list-Content"], [1, "tab-pane", "fade", "show", "active"], [1, "profile-settings"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid", "event-web-edit-panel"], [1, "data-entries-store-lists", "right-side-form"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], [1, "lightBtnText", "boldtext", "py-2", "mb-3", "px-0", "me-auto", "align-self-center"], ["ejs-button", "", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3", "align-self-center", 3, "routerLink"], [1, "tabel-data", "table-preview-box", "event-form-card", 3, "formGroup"], [1, "edit-store-form-update"], [1, "form-row", "row", "w-100", "m-0"], [4, "ngIf"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4", "col-sm-12"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-2", 3, "click", "disabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", "py-2", 3, "routerLink"], [1, "home-config-status", 3, "ngClass"], [1, "form-group", "mb-2", "event-attribute-left"], [1, "form-group", "mb-2"], [1, "form-lable-update"], ["formControlName", "name", "placeholder", "Name", 3, "ngClass"], ["class", "e-error", 4, "ngIf"], ["formControlName", "label", "placeholder", "Label"], [1, "form-group", "mb-0"], ["formControlName", "max_capacity", "format", "###", "placeholder", "0", 3, "decimals", "min"], [1, "form-group", "mb-2", "event-attribute-description"], ["formControlName", "description", "placeholder", "Description", 3, "multiline", "ngClass"], [1, "e-error"], [1, "form-group", "mb-2", "col-lg-6", "col-md-6", "col-sm-12", "col-12"], ["formControlName", "price", "format", "c2", "currency", "USD", "placeholder", "Price", 3, "decimals", "min"], [1, "form-group", "mb-2", "col-12"], ["formControlName", "order_number", 3, "readonly"], ["formControlName", "status_state", "placeholder", "Select Status", "popupHeight", "300px", 3, "dataSource", "zIndex", "allowFiltering"], ["formControlName", "email", "placeholder", "Email"], ["formControlName", "notes", "placeholder", "Notes", 3, "multiline"]], template: function EventAuxiliaryEditPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 0)(2, "section", 1)(3, "article", 2)(4, "div", 3)(5, "div", 4)(6, "div", 5)(7, "h1", 6);
            i0.ɵɵtext(8);
            i0.ɵɵelementStart(9, "span", 7);
            i0.ɵɵtext(10);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 8)(12, "ol", 9)(13, "li", 10)(14, "a", 11);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 10)(17, "a", 12);
            i0.ɵɵtext(18, "Event Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "li", 13);
            i0.ɵɵtext(20);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(21, "div", 4)(22, "div", 14)(23, "div", 15);
            i0.ɵɵelement(24, "img", 16)(25, "app-module-guide", 17);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(26, "section", 18)(27, "article", 19);
            i0.ɵɵtemplate(28, EventAuxiliaryEditPage_p_28_Template, 2, 2, "p", 20);
            i0.ɵɵelementStart(29, "div", 21)(30, "aside", 22)(31, "div", 23);
            i0.ɵɵtext(32, "Event");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(33, "button", 24);
            i0.ɵɵelement(34, "img", 25);
            i0.ɵɵelementStart(35, "span");
            i0.ɵɵtext(36, "Events");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(37, "div", 23);
            i0.ɵɵtext(38, "Ticketing");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(39, "button", 26);
            i0.ɵɵelement(40, "img", 27);
            i0.ɵɵelementStart(41, "span");
            i0.ɵɵtext(42, "Attributes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(43, "button", 28);
            i0.ɵɵelement(44, "img", 29);
            i0.ɵɵelementStart(45, "span");
            i0.ɵɵtext(46, "Price Categories");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(47, "button", 30);
            i0.ɵɵelement(48, "img", 31);
            i0.ɵɵelementStart(49, "span");
            i0.ɵɵtext(50, "Promo Codes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(51, "app-event-order-navigation", 32);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(52, "section", 33)(53, "section", 34)(54, "div", 35)(55, "div", 36)(56, "div", 37)(57, "div", 38)(58, "div", 39)(59, "a", 40);
            i0.ɵɵtext(60);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(61, "a", 41);
            i0.ɵɵtext(62, "Go Back");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(63, "div", 42)(64, "form", 43)(65, "div", 44);
            i0.ɵɵtemplate(66, EventAuxiliaryEditPage_ng_container_66_Template, 20, 11, "ng-container", 45)(67, EventAuxiliaryEditPage_ng_container_67_Template, 15, 11, "ng-container", 45)(68, EventAuxiliaryEditPage_ng_container_68_Template, 17, 5, "ng-container", 45);
            i0.ɵɵelementStart(69, "div", 46)(70, "button", 47);
            i0.ɵɵlistener("click", function EventAuxiliaryEditPage_Template_button_click_70_listener() { return ctx.save(); });
            i0.ɵɵtext(71);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(72, "button", 48);
            i0.ɵɵtext(73, " Cancel ");
            i0.ɵɵelementEnd()()()()()()()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.pageTitlePrefix(), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.pageTitleSuffix());
            i0.ɵɵadvance(10);
            i0.ɵɵtextInterpolate(ctx.panelTitle());
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(11);
            i0.ɵɵclassProp("active", ctx.mode === "attribute");
            i0.ɵɵadvance(4);
            i0.ɵɵclassProp("active", ctx.mode === "pricecategory");
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("ticketActive", ctx.mode === "order");
            i0.ɵɵadvance(9);
            i0.ɵɵtextInterpolate(ctx.panelTitle());
            i0.ɵɵadvance();
            i0.ɵɵproperty("routerLink", ctx.backRoute());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.mode === "attribute");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.mode === "pricecategory");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.mode === "order");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.saving());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" Save ", ctx.saveLabel(), " ");
            i0.ɵɵadvance();
            i0.ɵɵproperty("routerLink", ctx.backRoute());
        } }, dependencies: [ModuleGuideComponent,
            EventOrderNavigationComponent,
            AccountWorkspaceHeaderComponent,
            ButtonModule, i1.ButtonComponent, DropDownListModule, i2.DropDownListComponent, NgClass,
            NgIf,
            NumericTextBoxModule, i3.NumericTextBoxComponent, ReactiveFormsModule, i4.ɵNgNoValidate, i4.NgControlStatus, i4.NgControlStatusGroup, i4.FormGroupDirective, i4.FormControlName, RouterLink,
            TextBoxModule, i3.TextBoxComponent], styles: [".web-campaign-menu-item[_ngcontent-%COMP%] {\n  text-transform: none;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(EventAuxiliaryEditPage, [{
        type: Component,
        args: [{ selector: 'app-event-auxiliary-edit-page', imports: [
                    ModuleGuideComponent,
                    EventOrderNavigationComponent,
                    AccountWorkspaceHeaderComponent,
                    ButtonModule,
                    DropDownListModule,
                    NgClass,
                    NgIf,
                    NumericTextBoxModule,
                    ReactiveFormsModule,
                    RouterLink,
                    TextBoxModule,
                ], template: "<app-account-workspace-header />\n\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page web-campaign-edit-page event-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              {{ pageTitlePrefix() }} <span class=\"light-text\">{{ pageTitleSuffix() }}</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n                <li class=\"breadcrumb-item\"><a routerLink=\"/event\">Event Management</a></li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">{{ panelTitle() }}</li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/management-console/event.webp\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image event-guide-image\"\n              />\n              <app-module-guide module=\"event\" />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list pt-3\">\n    <article class=\"container-new\">\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu event-sidebar\"\n          aria-label=\"Event sections\"\n        >\n          <div class=\"web-menu-section-heading\">Event</div>\n          <button ejs-button type=\"button\" class=\"web-campaign-menu-item\" routerLink=\"/event\">\n            <img\n              src=\"/assets/images/new-ui-image/event-sideimage.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Events</span>\n          </button>\n          <div class=\"web-menu-section-heading\">Ticketing</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [class.active]=\"mode === 'attribute'\"\n            routerLink=\"/event/attributes\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/ticket-attr-image.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Attributes</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [class.active]=\"mode === 'pricecategory'\"\n            routerLink=\"/event/pricecategory\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/price-cat-image.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Price Categories</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/event/promocodes\"\n          >\n            <img src=\"/assets/images/new-ui-image/coupon.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Promo Codes</span\n            >\n          </button>\n          <app-event-order-navigation [ticketActive]=\"mode === 'order'\" />\n        </aside>\n\n        <section\n          class=\"tab-content flex-auto w-lg-auto w-md-auto w-sm-100 w-100 profileSetting-list-Content\"\n        >\n          <section class=\"tab-pane fade show active\">\n            <div class=\"profile-settings\">\n              <div class=\"crm-data-imp-box bg-light p-3 border-solid event-web-edit-panel\">\n                <div class=\"data-entries-store-lists right-side-form\">\n                  <div class=\"action-buttons-top-table\">\n                    <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n                      <a class=\"lightBtnText boldtext py-2 mb-3 px-0 me-auto align-self-center\">{{\n                        panelTitle()\n                      }}</a>\n                      <a\n                        ejs-button\n                        [routerLink]=\"backRoute()\"\n                        class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3 align-self-center\"\n                        >Go Back</a\n                      >\n                    </div>\n                  </div>\n                </div>\n                <div class=\"tabel-data table-preview-box event-form-card\" [formGroup]=\"form\">\n                  <form class=\"edit-store-form-update\">\n                    <div class=\"form-row row w-100 m-0\">\n                      <ng-container *ngIf=\"mode === 'attribute'\">\n                        <div class=\"form-group mb-2 event-attribute-left\">\n                          <div class=\"form-group mb-2\">\n                            <label class=\"form-lable-update\">Name</label>\n                            <ejs-textbox\n                              formControlName=\"name\"\n                              placeholder=\"Name\"\n                              [ngClass]=\"{ 'is-invalid': showFieldError('name') }\"\n                            ></ejs-textbox>\n                            <small class=\"e-error\" *ngIf=\"showFieldError('name')\"\n                              >Name is required</small\n                            >\n                          </div>\n                          <div class=\"form-group mb-2\">\n                            <label class=\"form-lable-update\">Label</label>\n                            <ejs-textbox formControlName=\"label\" placeholder=\"Label\"></ejs-textbox>\n                          </div>\n                          <div class=\"form-group mb-0\">\n                            <label class=\"form-lable-update\">Max Capacity</label>\n                            <ejs-numerictextbox\n                              formControlName=\"max_capacity\"\n                              format=\"###\"\n                              [decimals]=\"0\"\n                              [min]=\"0\"\n                              placeholder=\"0\"\n                            ></ejs-numerictextbox>\n                          </div>\n                        </div>\n                        <div class=\"form-group mb-2 event-attribute-description\">\n                          <label class=\"form-lable-update\">Description</label>\n                          <ejs-textbox\n                            [multiline]=\"true\"\n                            formControlName=\"description\"\n                            placeholder=\"Description\"\n                            [ngClass]=\"{ 'is-invalid': showFieldError('description') }\"\n                          ></ejs-textbox>\n                          <small class=\"e-error\" *ngIf=\"showFieldError('description')\"\n                            >Description is required</small\n                          >\n                        </div>\n                      </ng-container>\n\n                      <ng-container *ngIf=\"mode === 'pricecategory'\">\n                        <div class=\"form-group mb-2 col-lg-6 col-md-6 col-sm-12 col-12\">\n                          <label class=\"form-lable-update\">Name</label>\n                          <ejs-textbox\n                            formControlName=\"name\"\n                            placeholder=\"Name\"\n                            [ngClass]=\"{ 'is-invalid': showFieldError('name') }\"\n                          ></ejs-textbox>\n                          <small class=\"e-error\" *ngIf=\"showFieldError('name')\"\n                            >Name is required</small\n                          >\n                        </div>\n                        <div class=\"form-group mb-2 col-lg-6 col-md-6 col-sm-12 col-12\">\n                          <label class=\"form-lable-update\">Price</label>\n                          <ejs-numerictextbox\n                            formControlName=\"price\"\n                            format=\"c2\"\n                            currency=\"USD\"\n                            [decimals]=\"2\"\n                            [min]=\"0\"\n                            placeholder=\"Price\"\n                          ></ejs-numerictextbox>\n                        </div>\n                        <div class=\"form-group mb-2 col-12\">\n                          <label class=\"form-lable-update\">Description</label>\n                          <ejs-textbox\n                            [multiline]=\"true\"\n                            formControlName=\"description\"\n                            placeholder=\"Description\"\n                            [ngClass]=\"{ 'is-invalid': showFieldError('description') }\"\n                          ></ejs-textbox>\n                          <small class=\"e-error\" *ngIf=\"showFieldError('description')\"\n                            >Description is required</small\n                          >\n                        </div>\n                      </ng-container>\n\n                      <ng-container *ngIf=\"mode === 'order'\">\n                        <div class=\"form-group mb-2 col-lg-6 col-md-6 col-sm-12 col-12\">\n                          <label class=\"form-lable-update\">Order Number</label>\n                          <ejs-textbox\n                            formControlName=\"order_number\"\n                            [readonly]=\"true\"\n                          ></ejs-textbox>\n                        </div>\n                        <div class=\"form-group mb-2 col-lg-6 col-md-6 col-sm-12 col-12\">\n                          <label class=\"form-lable-update\">Status</label>\n                          <ejs-dropdownlist\n                            formControlName=\"status_state\"\n                            [dataSource]=\"statuses\"\n                            placeholder=\"Select Status\"\n                            popupHeight=\"300px\"\n                            [zIndex]=\"1100\"\n                            [allowFiltering]=\"true\"\n                          ></ejs-dropdownlist>\n                        </div>\n                        <div class=\"form-group mb-2 col-lg-6 col-md-6 col-sm-12 col-12\">\n                          <label class=\"form-lable-update\">Email</label>\n                          <ejs-textbox formControlName=\"email\" placeholder=\"Email\"></ejs-textbox>\n                        </div>\n                        <div class=\"form-group mb-2 col-12\">\n                          <label class=\"form-lable-update\">Notes</label>\n                          <ejs-textbox\n                            [multiline]=\"true\"\n                            formControlName=\"notes\"\n                            placeholder=\"Notes\"\n                          ></ejs-textbox>\n                        </div>\n                      </ng-container>\n\n                      <div\n                        class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4 col-sm-12\"\n                      >\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn custom-btn greenBtn py-2 me-2\"\n                          [disabled]=\"saving()\"\n                          (click)=\"save()\"\n                        >\n                          Save {{ saveLabel() }}\n                        </button>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn custom-btn pinkBtn py-2\"\n                          [routerLink]=\"backRoute()\"\n                        >\n                          Cancel\n                        </button>\n                      </div>\n                    </div>\n                  </form>\n                </div>\n              </div>\n            </div>\n          </section>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n", styles: [".web-campaign-menu-item {\n  text-transform: none;\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(EventAuxiliaryEditPage, { className: "EventAuxiliaryEditPage", filePath: "src/app/features/event/event-auxiliary-edit.page.ts", lineNumber: 41 }); })();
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
