import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { EventOrderNavigationComponent } from './event-order-navigation.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass, NgIf } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule, MultiSelectModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { arrayFromApi, EventService, objectFromApi, } from './event.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-dropdowns";
import * as i3 from "@syncfusion/ej2-angular-inputs";
import * as i4 from "@angular/forms";
const _c0 = a0 => ["/event", a0, "tickettypes"];
const _forTrack0 = ($index, $item) => $item.price_category_id ?? $item.id;
function EventTicketTypeEditPage_p_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 64);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function EventTicketTypeEditPage_div_106_For_5_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1);
    i0.ɵɵelementStart(2, "ejs-numerictextbox", 66);
    i0.ɵɵlistener("change", function EventTicketTypeEditPage_div_106_For_5_Template_ejs_numerictextbox_change_2_listener($event) { const category_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.setCategoryPrice(category_r3.price_category_id ?? category_r3.id ?? "", $event.value)); });
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const category_r3 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", category_r3.name, " Price ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", category_r3.price ?? 0)("min", 0)("enabled", category_r3.name !== "Free");
} }
function EventTicketTypeEditPage_div_106_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 47)(1, "label", 48);
    i0.ɵɵtext(2, "Price Categories");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-multiselect", 65);
    i0.ɵɵcontrolCreate();
    i0.ɵɵrepeaterCreate(4, EventTicketTypeEditPage_div_106_For_5_Template, 3, 4, "label", null, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.priceCategories())("fields", ctx_r0.priceCategoryFields)("mode", "CheckBox")("showSelectAll", true)("showDropDownIcon", true)("allowFiltering", true)("zIndex", 1100);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.selectedCategories());
} }
export class EventTicketTypeEditPage {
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
    attributes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "attributes" }] : /* istanbul ignore next */ []));
    categoryPrices = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "categoryPrices" }] : /* istanbul ignore next */ []));
    loadedCategories = [];
    priceCategories = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "priceCategories" }] : /* istanbul ignore next */ []));
    attributeFields = { text: 'name', value: 'ticket_attribute_id' };
    priceCategoryFields = { text: 'name', value: 'price_category_id' };
    eventId = '';
    ticketTypeId = '';
    ticketTypeForm = this.fb.nonNullable.group({
        ticket_attribute_id: ['', Validators.required],
        name: [''],
        description: [''],
        max_capacity: [1, [Validators.required, Validators.min(1)]],
        min_allowed: [1, [Validators.required, Validators.min(1)]],
        max_allowed: [0, Validators.min(0)],
        price: [0],
        available: [true],
        required_additional_info: [false],
        has_price_categories: [false],
        price_categories: [[]],
    });
    ngOnInit() {
        this.eventId = stringValue(this.route.snapshot.paramMap.get('eventid'));
        this.ticketTypeId = stringValue(this.route.snapshot.paramMap.get('tickettypeid'));
        this.loadAttributes();
        this.loadPriceCategories();
        if (this.eventId && this.ticketTypeId) {
            this.loadTicketType();
        }
    }
    showFieldError(field) {
        const control = this.ticketTypeForm.controls[field];
        return control.invalid && (control.touched || control.dirty);
    }
    saveTicketType() {
        if (this.saving())
            return;
        if (this.ticketTypeForm.invalid) {
            this.ticketTypeForm.markAllAsTouched();
            return;
        }
        if (!this.eventId) {
            this.setStatus('error', 'No event context is available.');
            return;
        }
        const value = this.ticketTypeForm.getRawValue();
        if (value.min_allowed > value.max_capacity ||
            (value.max_allowed > 0 &&
                (value.min_allowed > value.max_allowed || value.max_allowed > value.max_capacity)) ||
            (!value.has_price_categories && value.price < 1)) {
            this.setStatus('error', 'Check ticket capacity, purchase limits and price (at least $1).');
            return;
        }
        const categories = this.selectedCategories();
        if (value.has_price_categories &&
            (!categories.length ||
                categories.length !== value.price_categories.length ||
                categories.some((category) => !Number.isFinite(category.price) || Number(category.price) < 0))) {
            this.setStatus('error', 'Select valid price categories and amounts.');
            return;
        }
        const ticketType = {
            available: value.available,
            max_capacity: value.max_capacity,
            max_allowed: value.max_allowed,
            min_allowed: value.min_allowed,
            price: value.has_price_categories ? 0 : value.price,
            ticket_attribute_id: value.ticket_attribute_id,
            event_id: this.eventId,
            has_price_categories: value.has_price_categories,
            price_categories: value.has_price_categories ? categories : [],
            require_additional_info: value.required_additional_info,
            ...(this.ticketTypeId ? { ticket_type_id: this.ticketTypeId } : {}),
        };
        const request = {
            ...(this.ticketTypeId ? { ticket_type: ticketType } : { ticket_types: [ticketType] }),
            ...(this.sessions.session()?.accountType.toLowerCase() === 'staff'
                ? { owner_account_id: this.organizationId() }
                : {}),
        };
        this.saving.set(true);
        const request$ = this.ticketTypeId
            ? this.eventService.updateOrganizationEventTicketType(this.eventId, this.ticketTypeId, request)
            : this.eventService.saveOrganizationEventTicketType(this.eventId, request);
        request$.subscribe({
            next: () => {
                this.saving.set(false);
                this.setStatus('success', this.ticketTypeId
                    ? 'Ticket type updated successfully.'
                    : 'Ticket type saved successfully.');
                void this.router.navigate(['/event', this.eventId, 'tickettypes']);
            },
            error: (error) => {
                this.saving.set(false);
                this.setStatus('error', errorMessage(error, 'Unable to save ticket type.'));
            },
        });
    }
    selectedCategories() {
        return this.ticketTypeForm.controls.price_categories.value
            .map((id) => {
            const category = [...this.loadedCategories, ...this.priceCategories()].find((category) => (category.price_category_id ?? category.id) === id);
            return category
                ? {
                    ...category,
                    price: category.name === 'Free' ? 0 : (this.categoryPrices()[id] ?? category.price ?? 0),
                }
                : null;
        })
            .filter((category) => category !== null);
    }
    setCategoryPrice(id, price) {
        this.categoryPrices.update((prices) => ({ ...prices, [id]: price ?? 0 }));
    }
    loadTicketType() {
        this.setStatus('info', 'Loading ticket type...');
        this.eventService
            .getOrganizationEventTicketTypeDetails(this.eventId, this.ticketTypeId)
            .subscribe({
            next: (response) => {
                const ticketType = objectFromApi(response, 'ticketType', 'tickettype', 'ticket_type');
                this.loadedCategories = ticketType.price_categories ?? [];
                this.categoryPrices.set(Object.fromEntries(this.loadedCategories.map((category) => [
                    category.price_category_id ?? category.id ?? '',
                    category.price ?? 0,
                ])));
                this.ticketTypeForm.patchValue({
                    ticket_attribute_id: stringValue(ticketType.ticket_attribute_id ?? ticketType.ticket_attribute?.ticket_attribute_id),
                    name: stringValue(ticketType.name),
                    description: stringValue(ticketType.description),
                    max_capacity: Number(ticketType.max_capacity ?? 0),
                    min_allowed: Number(ticketType.min_allowed ?? 0),
                    max_allowed: Number(ticketType.max_allowed ?? 0),
                    price: Number(ticketType.price ?? 0),
                    available: ticketType.available !== false,
                    required_additional_info: (ticketType.require_additional_info ?? ticketType.required_additional_info) === true,
                    has_price_categories: ticketType.has_price_categories === true,
                    price_categories: priceCategoryIds(ticketType.price_categories),
                });
                this.setStatus('info', '');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load ticket type.')),
        });
    }
    loadAttributes() {
        const organizationId = this.organizationId();
        if (!organizationId)
            return;
        this.eventService.getOrganizationEventAttributes(organizationId).subscribe({
            next: (response) => this.attributes.set(arrayFromApi(response, 'attributesList', 'ticketAttributes', 'attributes')),
            error: () => this.setStatus('error', 'Unable to load event attributes. Reload before selecting an attribute.'),
        });
    }
    loadPriceCategories() {
        const organizationId = this.organizationId();
        if (!organizationId)
            return;
        this.eventService.getOrganizationEventPriceCategories(organizationId).subscribe({
            next: (response) => this.priceCategories.set(arrayFromApi(response, 'priceCategoriesList', 'pricecategories', 'ticketcategories')),
            error: () => this.setStatus('error', 'Unable to load price categories. Reload before selecting categories.'),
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
    static ɵfac = function EventTicketTypeEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || EventTicketTypeEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: EventTicketTypeEditPage, selectors: [["app-event-ticket-type-edit-page"]], decls: 112, vars: 28, consts: [[1, "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "event-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/event"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/management-console/event.webp", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image", "event-guide-image"], ["module", "event"], [1, "terms-sections-list", "pt-3"], [1, "container-new"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["aria-label", "Event sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "event-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "routerLink", "/event", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/event-sideimage.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", "active", 3, "routerLink"], ["src", "/assets/images/new-ui-image/ticket-types.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/event/attributes", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/ticket-attr-image.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/event/pricecategory", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/price-cat-image.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/event/promocodes", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/coupon.png", "alt", "", "aria-hidden", "true"], [1, "tab-content", "flex-auto", "w-lg-auto", "w-md-auto", "w-sm-100", "w-100", "profileSetting-list-Content"], [1, "tab-pane", "fade", "show", "active"], [1, "profile-settings"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid", "event-web-edit-panel"], [1, "data-entries-store-lists", "right-side-form"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], [1, "lightBtnText", "boldtext", "py-2", "mb-3", "px-0", "me-auto", "align-self-center"], ["ejs-button", "", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3", "align-self-center", 3, "routerLink"], [1, "tabel-data", "table-preview-box", "event-form-card", 3, "formGroup"], [1, "edit-store-form-update"], [1, "form-row", "row", "w-100", "m-0"], [1, "form-group", "mb-2", "col-lg-6", "col-md-10", "col-sm-12", "col-12"], [1, "form-group", "mb-2", "col-sm-12"], [1, "form-lable-update"], ["formControlName", "ticket_attribute_id", "placeholder", "Select Event Attribute", "popupHeight", "300px", 3, "dataSource", "fields", "allowFiltering", "zIndex"], [1, "form-group", "mb-2", "col-sm-6"], ["formControlName", "max_capacity", "format", "###", "placeholder", "0", 3, "decimals", "min"], ["formControlName", "price", "format", "c2", "currency", "USD", "placeholder", "Price", 3, "decimals", "min"], ["formControlName", "min_allowed", "format", "###", "placeholder", "0", 3, "decimals", "min"], ["formControlName", "max_allowed", "format", "###", "placeholder", "0", 3, "decimals", "min"], [1, "form-group", "mb-2", "col-sm-12", "d-flex", "align-items-center", "justify-content-between"], [1, "form-lable-update", "mb-0"], ["formControlName", "available"], ["formControlName", "required_additional_info"], ["formControlName", "has_price_categories"], ["class", "form-group mb-2 col-sm-12", 4, "ngIf"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4", "col-sm-12"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-2", 3, "click", "disabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", "py-2", 3, "routerLink"], [1, "home-config-status", 3, "ngClass"], ["formControlName", "price_categories", "placeholder", "Select Price Categories", "popupHeight", "300px", 3, "dataSource", "fields", "mode", "showSelectAll", "showDropDownIcon", "allowFiltering", "zIndex"], ["format", "c2", 3, "change", "value", "min", "enabled"]], template: function EventTicketTypeEditPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 0)(2, "section", 1)(3, "article", 2)(4, "div", 3)(5, "div", 4)(6, "div", 5)(7, "h1", 6);
            i0.ɵɵtext(8);
            i0.ɵɵelementStart(9, "span", 7);
            i0.ɵɵtext(10, "Ticket Type");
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
            i0.ɵɵtemplate(28, EventTicketTypeEditPage_p_28_Template, 2, 2, "p", 20);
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
            i0.ɵɵtext(42, "Ticket Types");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(43, "button", 28);
            i0.ɵɵelement(44, "img", 29);
            i0.ɵɵelementStart(45, "span");
            i0.ɵɵtext(46, "Attributes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(47, "button", 30);
            i0.ɵɵelement(48, "img", 31);
            i0.ɵɵelementStart(49, "span");
            i0.ɵɵtext(50, "Price Categories");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(51, "button", 32);
            i0.ɵɵelement(52, "img", 33);
            i0.ɵɵelementStart(53, "span");
            i0.ɵɵtext(54, "Promo Codes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(55, "app-event-order-navigation");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(56, "section", 34)(57, "section", 35)(58, "div", 36)(59, "div", 37)(60, "div", 38)(61, "div", 39)(62, "div", 40)(63, "a", 41);
            i0.ɵɵtext(64);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(65, "a", 42);
            i0.ɵɵtext(66, "Go Back");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(67, "div", 43)(68, "form", 44)(69, "div", 45)(70, "div", 46)(71, "div", 3)(72, "div", 47)(73, "label", 48);
            i0.ɵɵtext(74, "Event Attribute");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(75, "ejs-dropdownlist", 49);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(76, "div", 50)(77, "label", 48);
            i0.ɵɵtext(78, "Maximum Capacity");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(79, "ejs-numerictextbox", 51);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(80, "div", 50)(81, "label", 48);
            i0.ɵɵtext(82, "Price");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(83, "ejs-numerictextbox", 52);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(84, "div", 46)(85, "div", 3)(86, "div", 50)(87, "label", 48);
            i0.ɵɵtext(88, "Minimum Allowed");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(89, "ejs-numerictextbox", 53);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(90, "div", 50)(91, "label", 48);
            i0.ɵɵtext(92, "Maximum Allowed");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(93, "ejs-numerictextbox", 54);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(94, "div", 55)(95, "label", 56);
            i0.ɵɵtext(96, "Available");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(97, "ejs-switch", 57);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(98, "div", 55)(99, "label", 56);
            i0.ɵɵtext(100, "Registration Information Required");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(101, "ejs-switch", 58);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(102, "div", 55)(103, "label", 56);
            i0.ɵɵtext(104, "Has Multiple Prices");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(105, "ejs-switch", 59);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(106, EventTicketTypeEditPage_div_106_Template, 6, 7, "div", 60);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(107, "div", 61)(108, "button", 62);
            i0.ɵɵlistener("click", function EventTicketTypeEditPage_Template_button_click_108_listener() { return ctx.saveTicketType(); });
            i0.ɵɵtext(109, " Save Ticket Type ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(110, "button", 63);
            i0.ɵɵtext(111, " Cancel ");
            i0.ɵɵelementEnd()()()()()()()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.ticketTypeId ? "Edit Event" : "Add Event", " ");
            i0.ɵɵadvance(12);
            i0.ɵɵtextInterpolate1(" ", ctx.ticketTypeId ? "Edit Ticket Type" : "Add Ticket Type", " ");
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(11);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(22, _c0, ctx.eventId));
            i0.ɵɵadvance(25);
            i0.ɵɵtextInterpolate(ctx.ticketTypeId ? "Edit Ticket Type" : "Add Ticket Type");
            i0.ɵɵadvance();
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(24, _c0, ctx.eventId));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("formGroup", ctx.ticketTypeForm);
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("dataSource", ctx.attributes())("fields", ctx.attributeFields)("allowFiltering", true)("zIndex", 1100);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("decimals", 0)("min", 0);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("decimals", 2)("min", 0);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("decimals", 0)("min", 0);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("decimals", 0)("min", 0);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.ticketTypeForm.controls.has_price_categories.value);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.saving());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(26, _c0, ctx.eventId));
        } }, dependencies: [ModuleGuideComponent,
            EventOrderNavigationComponent,
            AccountWorkspaceHeaderComponent,
            ButtonModule, i1.ButtonComponent, DropDownListModule, i2.DropDownListComponent, MultiSelectModule, i2.MultiSelectComponent, NgClass,
            NgIf,
            NumericTextBoxModule, i3.NumericTextBoxComponent, ReactiveFormsModule, i4.ɵNgNoValidate, i4.NgControlStatus, i4.NgControlStatusGroup, i4.FormGroupDirective, i4.FormControlName, RouterLink,
            SwitchModule, i1.SwitchComponent, TextBoxModule], styles: [".web-campaign-menu-item[_ngcontent-%COMP%] {\n  text-transform: none;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(EventTicketTypeEditPage, [{
        type: Component,
        args: [{ selector: 'app-event-ticket-type-edit-page', imports: [
                    ModuleGuideComponent,
                    EventOrderNavigationComponent,
                    AccountWorkspaceHeaderComponent,
                    ButtonModule,
                    DropDownListModule,
                    MultiSelectModule,
                    NgClass,
                    NgIf,
                    NumericTextBoxModule,
                    ReactiveFormsModule,
                    RouterLink,
                    SwitchModule,
                    TextBoxModule,
                ], template: "<app-account-workspace-header />\n\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page web-campaign-edit-page event-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              {{ ticketTypeId ? 'Edit Event' : 'Add Event' }}\n              <span class=\"light-text\">Ticket Type</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n                <li class=\"breadcrumb-item\"><a routerLink=\"/event\">Event Management</a></li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  {{ ticketTypeId ? 'Edit Ticket Type' : 'Add Ticket Type' }}\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/management-console/event.webp\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image event-guide-image\"\n              />\n              <app-module-guide module=\"event\" />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list pt-3\">\n    <article class=\"container-new\">\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu event-sidebar\"\n          aria-label=\"Event sections\"\n        >\n          <div class=\"web-menu-section-heading\">Event</div>\n          <button ejs-button type=\"button\" class=\"web-campaign-menu-item\" routerLink=\"/event\">\n            <img\n              src=\"/assets/images/new-ui-image/event-sideimage.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Events</span>\n          </button>\n          <div class=\"web-menu-section-heading\">Ticketing</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item active\"\n            [routerLink]=\"['/event', eventId, 'tickettypes']\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/ticket-types.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Ticket Types</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/event/attributes\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/ticket-attr-image.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Attributes</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/event/pricecategory\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/price-cat-image.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Price Categories</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/event/promocodes\"\n          >\n            <img src=\"/assets/images/new-ui-image/coupon.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Promo Codes</span\n            >\n          </button>\n          <app-event-order-navigation />\n        </aside>\n\n        <section\n          class=\"tab-content flex-auto w-lg-auto w-md-auto w-sm-100 w-100 profileSetting-list-Content\"\n        >\n          <section class=\"tab-pane fade show active\">\n            <div class=\"profile-settings\">\n              <div class=\"crm-data-imp-box bg-light p-3 border-solid event-web-edit-panel\">\n                <div class=\"data-entries-store-lists right-side-form\">\n                  <div class=\"action-buttons-top-table\">\n                    <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n                      <a class=\"lightBtnText boldtext py-2 mb-3 px-0 me-auto align-self-center\">{{\n                        ticketTypeId ? 'Edit Ticket Type' : 'Add Ticket Type'\n                      }}</a>\n                      <a\n                        ejs-button\n                        [routerLink]=\"['/event', eventId, 'tickettypes']\"\n                        class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3 align-self-center\"\n                        >Go Back</a\n                      >\n                    </div>\n                  </div>\n                </div>\n\n                <div\n                  class=\"tabel-data table-preview-box event-form-card\"\n                  [formGroup]=\"ticketTypeForm\"\n                >\n                  <form class=\"edit-store-form-update\">\n                    <div class=\"form-row row w-100 m-0\">\n                      <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12 col-12\">\n                        <div class=\"row\">\n                          <div class=\"form-group mb-2 col-sm-12\">\n                            <label class=\"form-lable-update\">Event Attribute</label>\n                            <ejs-dropdownlist\n                              formControlName=\"ticket_attribute_id\"\n                              [dataSource]=\"attributes()\"\n                              [fields]=\"attributeFields\"\n                              placeholder=\"Select Event Attribute\"\n                              [allowFiltering]=\"true\"\n                              popupHeight=\"300px\"\n                              [zIndex]=\"1100\"\n                            ></ejs-dropdownlist>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-6\">\n                            <label class=\"form-lable-update\">Maximum Capacity</label>\n                            <ejs-numerictextbox\n                              formControlName=\"max_capacity\"\n                              format=\"###\"\n                              [decimals]=\"0\"\n                              [min]=\"0\"\n                              placeholder=\"0\"\n                            ></ejs-numerictextbox>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-6\">\n                            <label class=\"form-lable-update\">Price</label>\n                            <ejs-numerictextbox\n                              formControlName=\"price\"\n                              format=\"c2\"\n                              currency=\"USD\"\n                              [decimals]=\"2\"\n                              [min]=\"0\"\n                              placeholder=\"Price\"\n                            ></ejs-numerictextbox>\n                          </div>\n                        </div>\n                      </div>\n\n                      <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12 col-12\">\n                        <div class=\"row\">\n                          <div class=\"form-group mb-2 col-sm-6\">\n                            <label class=\"form-lable-update\">Minimum Allowed</label>\n                            <ejs-numerictextbox\n                              formControlName=\"min_allowed\"\n                              format=\"###\"\n                              [decimals]=\"0\"\n                              [min]=\"0\"\n                              placeholder=\"0\"\n                            ></ejs-numerictextbox>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-6\">\n                            <label class=\"form-lable-update\">Maximum Allowed</label>\n                            <ejs-numerictextbox\n                              formControlName=\"max_allowed\"\n                              format=\"###\"\n                              [decimals]=\"0\"\n                              [min]=\"0\"\n                              placeholder=\"0\"\n                            ></ejs-numerictextbox>\n                          </div>\n                          <div\n                            class=\"form-group mb-2 col-sm-12 d-flex align-items-center justify-content-between\"\n                          >\n                            <label class=\"form-lable-update mb-0\">Available</label>\n                            <ejs-switch formControlName=\"available\"></ejs-switch>\n                          </div>\n                          <div\n                            class=\"form-group mb-2 col-sm-12 d-flex align-items-center justify-content-between\"\n                          >\n                            <label class=\"form-lable-update mb-0\"\n                              >Registration Information Required</label\n                            >\n                            <ejs-switch formControlName=\"required_additional_info\"></ejs-switch>\n                          </div>\n                          <div\n                            class=\"form-group mb-2 col-sm-12 d-flex align-items-center justify-content-between\"\n                          >\n                            <label class=\"form-lable-update mb-0\">Has Multiple Prices</label>\n                            <ejs-switch formControlName=\"has_price_categories\"></ejs-switch>\n                          </div>\n                          <div\n                            class=\"form-group mb-2 col-sm-12\"\n                            *ngIf=\"ticketTypeForm.controls.has_price_categories.value\"\n                          >\n                            <label class=\"form-lable-update\">Price Categories</label>\n                            <ejs-multiselect\n                              formControlName=\"price_categories\"\n                              [dataSource]=\"priceCategories()\"\n                              [fields]=\"priceCategoryFields\"\n                              placeholder=\"Select Price Categories\"\n                              [mode]=\"'CheckBox'\"\n                              [showSelectAll]=\"true\"\n                              [showDropDownIcon]=\"true\"\n                              [allowFiltering]=\"true\"\n                              popupHeight=\"300px\"\n                              [zIndex]=\"1100\"\n                            ></ejs-multiselect>\n                            @for (\n                              category of selectedCategories();\n                              track category.price_category_id ?? category.id\n                            ) {\n                              <label\n                                >{{ category.name }} Price\n                                <ejs-numerictextbox\n                                  [value]=\"category.price ?? 0\"\n                                  [min]=\"0\"\n                                  format=\"c2\"\n                                  [enabled]=\"category.name !== 'Free'\"\n                                  (change)=\"\n                                    setCategoryPrice(\n                                      category.price_category_id ?? category.id ?? '',\n                                      $event.value\n                                    )\n                                  \"\n                                ></ejs-numerictextbox>\n                              </label>\n                            }\n                          </div>\n                        </div>\n                      </div>\n\n                      <div\n                        class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4 col-sm-12\"\n                      >\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn custom-btn greenBtn py-2 me-2\"\n                          [disabled]=\"saving()\"\n                          (click)=\"saveTicketType()\"\n                        >\n                          Save Ticket Type\n                        </button>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn custom-btn pinkBtn py-2\"\n                          [routerLink]=\"['/event', eventId, 'tickettypes']\"\n                        >\n                          Cancel\n                        </button>\n                      </div>\n                    </div>\n                  </form>\n                </div>\n              </div>\n            </div>\n          </section>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n", styles: [".web-campaign-menu-item {\n  text-transform: none;\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(EventTicketTypeEditPage, { className: "EventTicketTypeEditPage", filePath: "src/app/features/event/event-ticket-type-edit.page.ts", lineNumber: 42 }); })();
function priceCategoryIds(categories) {
    if (!Array.isArray(categories)) {
        return [];
    }
    return categories
        .map((category) => {
        if (typeof category === 'object' && category !== null) {
            const record = category;
            return stringValue(record['price_category_id'] ?? record['id']);
        }
        return stringValue(category);
    })
        .filter(Boolean);
}
function stringValue(value) {
    return typeof value === 'string'
        ? value
        : value === null || value === undefined
            ? ''
            : String(value);
}
function errorMessage(error, fallback) {
    if (typeof error === 'object' && error !== null) {
        const record = error;
        const nested = record['error'];
        if (typeof nested === 'object' &&
            nested !== null &&
            nested['message']) {
            return stringValue(nested['message']);
        }
        if (record['message']) {
            return stringValue(record['message']);
        }
    }
    return fallback;
}
