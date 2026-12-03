import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { EventOrderNavigationComponent } from './event-order-navigation.component';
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
import { arrayFromApi, EventService, objectFromApi, } from './event.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-calendars";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@syncfusion/ej2-angular-inputs";
import * as i5 from "@angular/forms";
const _c0 = a0 => ({ "is-invalid": a0 });
function EventPromoCodeEditPage_p_31_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 65);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function EventPromoCodeEditPage_small_79_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 66);
    i0.ɵɵtext(1, "Description is required");
    i0.ɵɵelementEnd();
} }
function EventPromoCodeEditPage_small_99_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 66);
    i0.ɵɵtext(1, "Promo Code is required");
    i0.ɵɵelementEnd();
} }
function EventPromoCodeEditPage_small_104_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 66);
    i0.ɵɵtext(1, "Type is required");
    i0.ɵɵelementEnd();
} }
function EventPromoCodeEditPage_small_109_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 66);
    i0.ɵɵtext(1, "Range is required");
    i0.ɵɵelementEnd();
} }
export class EventPromoCodeEditPage {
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
    events = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "events" }] : /* istanbul ignore next */ []));
    eventFields = { text: 'name', value: 'event_id' };
    types = ['$ Off', '% Discount'];
    promoCodeId = '';
    promoCodeForm = this.fb.nonNullable.group({
        applicableItems: [[]],
        description: ['', [Validators.required]],
        start_date: [null],
        end_date: [null],
        activate_code: [true],
        promocode: ['', [Validators.required]],
        type: ['% Discount', [Validators.required]],
        type_value: [1, [Validators.required, Validators.min(0)]],
    });
    ngOnInit() {
        this.promoCodeId = stringValue(this.route.snapshot.paramMap.get('promo_code_id'));
        this.loadEvents();
        if (this.promoCodeId) {
            this.loadPromoCode();
        }
    }
    showFieldError(field) {
        const control = this.promoCodeForm.controls[field];
        return control.invalid && (control.touched || control.dirty);
    }
    savePromoCode() {
        if (this.promoCodeForm.invalid) {
            this.promoCodeForm.markAllAsTouched();
            return;
        }
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        const value = this.promoCodeForm.getRawValue();
        const request = {
            applicableItems: value.applicableItems,
            events: value.applicableItems,
            description: value.description,
            start_date: value.start_date,
            end_date: value.end_date,
            activate_code: value.activate_code,
            status_state: value.activate_code ? 'active' : 'inactive',
            promocode: value.promocode,
            code: value.promocode,
            type: value.type,
            promo_type: value.type,
            type_value: value.type_value,
        };
        this.saving.set(true);
        const request$ = this.promoCodeId
            ? this.eventService.updateOrganizationPromoCode(organizationId, this.promoCodeId, request)
            : this.eventService.saveOrganizationPromoCode(organizationId, request);
        request$.subscribe({
            next: () => {
                this.saving.set(false);
                this.setStatus('success', this.promoCodeId ? 'Promo code updated successfully.' : 'Promo code saved successfully.');
                void this.router.navigate(['/event/promocodes']);
            },
            error: (error) => {
                this.saving.set(false);
                this.setStatus('error', errorMessage(error, 'Unable to save promo code.'));
            },
        });
    }
    loadEvents() {
        const organizationId = this.organizationId();
        if (!organizationId)
            return;
        this.eventService.getOrganizationEvents(organizationId).subscribe({
            next: (response) => this.events.set(arrayFromApi(response, 'eventList', 'events', 'tickets')),
            error: () => undefined,
        });
    }
    loadPromoCode() {
        const organizationId = this.organizationId();
        if (!organizationId)
            return;
        this.setStatus('info', 'Loading promo code...');
        this.eventService.getOrganizationPromoCodeDetails(organizationId, this.promoCodeId).subscribe({
            next: (response) => {
                const promoCode = objectFromApi(response, 'promoCode', 'promocode');
                this.promoCodeForm.patchValue({
                    applicableItems: applicableIds(promoCode.applicableItems ?? promoCode.events),
                    description: stringValue(promoCode.description),
                    start_date: dateValue(promoCode.start_date),
                    end_date: dateValue(promoCode.end_date),
                    activate_code: promoCode.activate_code === true ||
                        stringValue(promoCode.status_state).toLowerCase() === 'active',
                    promocode: stringValue(promoCode.promocode ?? promoCode.code),
                    type: stringValue(promoCode.type ?? promoCode.promo_type) || '% Discount',
                    type_value: Number(promoCode.type_value ?? 1),
                });
                this.setStatus('info', '');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load promo code.')),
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
    static ɵfac = function EventPromoCodeEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || EventPromoCodeEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: EventPromoCodeEditPage, selectors: [["app-event-promo-code-edit-page"]], decls: 115, vars: 37, consts: [[1, "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "event-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/event"], ["routerLink", "/event/promocodes"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/management-console/event.webp", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image", "event-guide-image"], ["module", "event"], [1, "terms-sections-list", "pt-3"], [1, "container-new"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["aria-label", "Event sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "event-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "routerLink", "/event", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/event-sideimage.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/event/attributes", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/ticket-attr-image.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/event/pricecategory", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/price-cat-image.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/event/promocodes", 1, "web-campaign-menu-item", "active"], ["src", "/assets/images/new-ui-image/coupon.png", "alt", "", "aria-hidden", "true"], [1, "tab-content", "flex-auto", "w-lg-auto", "w-md-auto", "w-sm-100", "w-100", "profileSetting-list-Content"], [1, "tab-pane", "fade", "show", "active"], [1, "profile-settings"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid", "event-web-edit-panel"], [1, "data-entries-store-lists", "right-side-form"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], [1, "lightBtnText", "boldtext", "py-2", "mb-3", "px-0", "me-auto", "align-self-center"], ["ejs-button", "", "routerLink", "/event/promocodes", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3", "align-self-center"], [1, "tabel-data", "table-preview-box", "event-form-card"], [1, "edit-store-form-update", 3, "ngSubmit", "formGroup"], [1, "form-row", "row", "w-100", "m-0"], [1, "form-group", "mb-2", "col-lg-6", "col-md-10", "col-sm-12", "col-12"], [1, "form-group", "mb-2", "col-sm-12"], [1, "form-lable-update"], ["formControlName", "applicableItems", "placeholder", "Select Events", "filterBarPlaceholder", "Search Events", "popupHeight", "300px", 3, "dataSource", "fields", "mode", "showSelectAll", "showDropDownIcon", "allowFiltering", "zIndex"], ["formControlName", "description", "placeholder", "About Your Promo Code", 3, "multiline", "ngClass"], ["class", "e-error", 4, "ngIf"], [1, "form-group", "mb-2", "row", "w-100", "m-0", "mt-2", "col-sm-12"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "ps-0", "pe-lg-2", "pe-md-2", "pe-sm-2", "pe-0"], ["formControlName", "start_date", "placeholder", "Select Start Date", 3, "strictMode"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "pe-0", "ps-lg-2", "ps-md-2", "ps-sm-2", "ps-0"], ["formControlName", "end_date", "placeholder", "Select End Date", 3, "strictMode"], [1, "form-group", "mb-2", "mt-2", "col-sm-12", "col-12", "d-flex", "align-items-center", "justify-content-between"], [1, "form-lable-update", "mb-0"], ["formControlName", "activate_code"], ["formControlName", "promocode", "placeholder", "Enter Promo Code", 3, "ngClass"], ["formControlName", "type", "placeholder", "Select Type", "popupHeight", "300px", 3, "dataSource", "ngClass", "zIndex", "allowFiltering"], ["formControlName", "type_value", "placeholder", "Enter Range", 3, "min", "max", "ngClass"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4", "col-sm-12"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-2", 3, "disabled"], ["ejs-button", "", "type", "button", "routerLink", "/event/promocodes", 1, "btn", "custom-btn", "pinkBtn", "py-2"], [1, "home-config-status", 3, "ngClass"], [1, "e-error"]], template: function EventPromoCodeEditPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 0)(2, "section", 1)(3, "article", 2)(4, "div", 3)(5, "div", 4)(6, "div", 5)(7, "h1", 6);
            i0.ɵɵtext(8);
            i0.ɵɵelementStart(9, "span", 7);
            i0.ɵɵtext(10, "Promo Code");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 8)(12, "ol", 9)(13, "li", 10)(14, "a", 11);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 10)(17, "a", 12);
            i0.ɵɵtext(18, "Event Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "li", 10)(20, "a", 13);
            i0.ɵɵtext(21, "Promo Codes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(22, "li", 14);
            i0.ɵɵtext(23);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(24, "div", 4)(25, "div", 15)(26, "div", 16);
            i0.ɵɵelement(27, "img", 17)(28, "app-module-guide", 18);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(29, "section", 19)(30, "article", 20);
            i0.ɵɵtemplate(31, EventPromoCodeEditPage_p_31_Template, 2, 2, "p", 21);
            i0.ɵɵelementStart(32, "div", 22)(33, "aside", 23)(34, "div", 24);
            i0.ɵɵtext(35, "Event");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(36, "button", 25);
            i0.ɵɵelement(37, "img", 26);
            i0.ɵɵelementStart(38, "span");
            i0.ɵɵtext(39, "Events");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(40, "div", 24);
            i0.ɵɵtext(41, "Ticketing");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(42, "button", 27);
            i0.ɵɵelement(43, "img", 28);
            i0.ɵɵelementStart(44, "span");
            i0.ɵɵtext(45, "Attributes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(46, "button", 29);
            i0.ɵɵelement(47, "img", 30);
            i0.ɵɵelementStart(48, "span");
            i0.ɵɵtext(49, "Price Categories");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(50, "button", 31);
            i0.ɵɵelement(51, "img", 32);
            i0.ɵɵelementStart(52, "span");
            i0.ɵɵtext(53, "Promo Codes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(54, "app-event-order-navigation");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(55, "section", 33)(56, "section", 34)(57, "div", 35)(58, "div", 36)(59, "div", 37)(60, "div", 38)(61, "div", 39)(62, "a", 40);
            i0.ɵɵtext(63);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(64, "a", 41);
            i0.ɵɵtext(65, "Go Back");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(66, "div", 42)(67, "form", 43);
            i0.ɵɵlistener("ngSubmit", function EventPromoCodeEditPage_Template_form_ngSubmit_67_listener() { return ctx.savePromoCode(); });
            i0.ɵɵelementStart(68, "div", 44)(69, "div", 45)(70, "div", 3)(71, "div", 46)(72, "label", 47);
            i0.ɵɵtext(73, "Organization Events");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(74, "ejs-multiselect", 48);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(75, "div", 46)(76, "label", 47);
            i0.ɵɵtext(77, "Description");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(78, "ejs-textbox", 49);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(79, EventPromoCodeEditPage_small_79_Template, 2, 0, "small", 50);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(80, "div", 51)(81, "div", 52)(82, "label", 47);
            i0.ɵɵtext(83, "Start Date");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(84, "ejs-datepicker", 53);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(85, "div", 54)(86, "label", 47);
            i0.ɵɵtext(87, "End Date");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(88, "ejs-datepicker", 55);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(89, "div", 56)(90, "label", 57);
            i0.ɵɵtext(91, "Activate Code");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(92, "ejs-switch", 58);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(93, "div", 45)(94, "div", 3)(95, "div", 46)(96, "label", 47);
            i0.ɵɵtext(97, "Promo Code");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(98, "ejs-textbox", 59);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(99, EventPromoCodeEditPage_small_99_Template, 2, 0, "small", 50);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(100, "div", 46)(101, "label", 47);
            i0.ɵɵtext(102, "Type");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(103, "ejs-dropdownlist", 60);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(104, EventPromoCodeEditPage_small_104_Template, 2, 0, "small", 50);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(105, "div", 46)(106, "label", 47);
            i0.ɵɵtext(107, "Range");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(108, "ejs-numerictextbox", 61);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(109, EventPromoCodeEditPage_small_109_Template, 2, 0, "small", 50);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(110, "div", 62)(111, "button", 63);
            i0.ɵɵtext(112, " Save Promo Code ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(113, "button", 64);
            i0.ɵɵtext(114, " Cancel ");
            i0.ɵɵelementEnd()()()()()()()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.promoCodeId ? "Edit Event" : "Add Event", " ");
            i0.ɵɵadvance(15);
            i0.ɵɵtextInterpolate1(" ", ctx.promoCodeId ? "Edit Promo Code" : "Add Promo Code", " ");
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(32);
            i0.ɵɵtextInterpolate(ctx.promoCodeId ? "Edit Event Promo Code" : "Add Event Promo Code");
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("formGroup", ctx.promoCodeForm);
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("dataSource", ctx.events())("fields", ctx.eventFields)("mode", "CheckBox")("showSelectAll", true)("showDropDownIcon", true)("allowFiltering", true)("zIndex", 1100);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("multiline", true)("ngClass", i0.ɵɵpureFunction1(29, _c0, ctx.showFieldError("description")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("description"));
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("strictMode", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("strictMode", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(31, _c0, ctx.showFieldError("promocode")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("promocode"));
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("dataSource", ctx.types)("ngClass", i0.ɵɵpureFunction1(33, _c0, ctx.showFieldError("type")))("zIndex", 1100)("allowFiltering", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("type"));
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("min", 0)("max", ctx.promoCodeForm.controls.type.value === "% Discount" ? 100 : null)("ngClass", i0.ɵɵpureFunction1(35, _c0, ctx.showFieldError("type_value")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("type_value"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.saving());
        } }, dependencies: [ModuleGuideComponent,
            EventOrderNavigationComponent,
            AccountWorkspaceHeaderComponent,
            ButtonModule, i1.ButtonComponent, DatePickerModule, i2.DatePickerComponent, DropDownListModule, i3.DropDownListComponent, MultiSelectModule, i3.MultiSelectComponent, NgClass,
            NgIf,
            NumericTextBoxModule, i4.NumericTextBoxComponent, ReactiveFormsModule, i5.ɵNgNoValidate, i5.NgControlStatus, i5.NgControlStatusGroup, i5.FormGroupDirective, i5.FormControlName, RouterLink,
            SwitchModule, i1.SwitchComponent, TextBoxModule, i4.TextBoxComponent], styles: [".web-campaign-menu-item[_ngcontent-%COMP%] {\n  text-transform: none;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(EventPromoCodeEditPage, [{
        type: Component,
        args: [{ selector: 'app-event-promo-code-edit-page', imports: [
                    ModuleGuideComponent,
                    EventOrderNavigationComponent,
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
                ], template: "<app-account-workspace-header />\n\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page web-campaign-edit-page event-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              {{ promoCodeId ? 'Edit Event' : 'Add Event' }}\n              <span class=\"light-text\">Promo Code</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n                <li class=\"breadcrumb-item\"><a routerLink=\"/event\">Event Management</a></li>\n                <li class=\"breadcrumb-item\"><a routerLink=\"/event/promocodes\">Promo Codes</a></li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  {{ promoCodeId ? 'Edit Promo Code' : 'Add Promo Code' }}\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/management-console/event.webp\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image event-guide-image\"\n              />\n              <app-module-guide module=\"event\" />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list pt-3\">\n    <article class=\"container-new\">\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu event-sidebar\"\n          aria-label=\"Event sections\"\n        >\n          <div class=\"web-menu-section-heading\">Event</div>\n          <button ejs-button type=\"button\" class=\"web-campaign-menu-item\" routerLink=\"/event\">\n            <img\n              src=\"/assets/images/new-ui-image/event-sideimage.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Events</span>\n          </button>\n          <div class=\"web-menu-section-heading\">Ticketing</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/event/attributes\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/ticket-attr-image.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Attributes</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/event/pricecategory\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/price-cat-image.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Price Categories</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item active\"\n            routerLink=\"/event/promocodes\"\n          >\n            <img src=\"/assets/images/new-ui-image/coupon.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Promo Codes</span\n            >\n          </button>\n          <app-event-order-navigation />\n        </aside>\n\n        <section\n          class=\"tab-content flex-auto w-lg-auto w-md-auto w-sm-100 w-100 profileSetting-list-Content\"\n        >\n          <section class=\"tab-pane fade show active\">\n            <div class=\"profile-settings\">\n              <div class=\"crm-data-imp-box bg-light p-3 border-solid event-web-edit-panel\">\n                <div class=\"data-entries-store-lists right-side-form\">\n                  <div class=\"action-buttons-top-table\">\n                    <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n                      <a class=\"lightBtnText boldtext py-2 mb-3 px-0 me-auto align-self-center\">{{\n                        promoCodeId ? 'Edit Event Promo Code' : 'Add Event Promo Code'\n                      }}</a>\n                      <a\n                        ejs-button\n                        routerLink=\"/event/promocodes\"\n                        class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3 align-self-center\"\n                        >Go Back</a\n                      >\n                    </div>\n                  </div>\n                </div>\n\n                <div class=\"tabel-data table-preview-box event-form-card\">\n                  <form\n                    class=\"edit-store-form-update\"\n                    [formGroup]=\"promoCodeForm\"\n                    (ngSubmit)=\"savePromoCode()\"\n                  >\n                    <div class=\"form-row row w-100 m-0\">\n                      <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12 col-12\">\n                        <div class=\"row\">\n                          <div class=\"form-group mb-2 col-sm-12\">\n                            <label class=\"form-lable-update\">Organization Events</label>\n                            <ejs-multiselect\n                              formControlName=\"applicableItems\"\n                              [dataSource]=\"events()\"\n                              [fields]=\"eventFields\"\n                              placeholder=\"Select Events\"\n                              [mode]=\"'CheckBox'\"\n                              [showSelectAll]=\"true\"\n                              [showDropDownIcon]=\"true\"\n                              [allowFiltering]=\"true\"\n                              filterBarPlaceholder=\"Search Events\"\n                              popupHeight=\"300px\"\n                              [zIndex]=\"1100\"\n                            ></ejs-multiselect>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-12\">\n                            <label class=\"form-lable-update\">Description</label>\n                            <ejs-textbox\n                              [multiline]=\"true\"\n                              formControlName=\"description\"\n                              placeholder=\"About Your Promo Code\"\n                              [ngClass]=\"{ 'is-invalid': showFieldError('description') }\"\n                            ></ejs-textbox>\n                            <small class=\"e-error\" *ngIf=\"showFieldError('description')\"\n                              >Description is required</small\n                            >\n                          </div>\n                          <div class=\"form-group mb-2 row w-100 m-0 mt-2 col-sm-12\">\n                            <div\n                              class=\"col-lg-6 col-md-6 col-sm-6 col-12 ps-0 pe-lg-2 pe-md-2 pe-sm-2 pe-0\"\n                            >\n                              <label class=\"form-lable-update\">Start Date</label>\n                              <ejs-datepicker\n                                formControlName=\"start_date\"\n                                [strictMode]=\"true\"\n                                placeholder=\"Select Start Date\"\n                              ></ejs-datepicker>\n                            </div>\n                            <div\n                              class=\"col-lg-6 col-md-6 col-sm-6 col-12 pe-0 ps-lg-2 ps-md-2 ps-sm-2 ps-0\"\n                            >\n                              <label class=\"form-lable-update\">End Date</label>\n                              <ejs-datepicker\n                                formControlName=\"end_date\"\n                                [strictMode]=\"true\"\n                                placeholder=\"Select End Date\"\n                              ></ejs-datepicker>\n                            </div>\n                          </div>\n                          <div\n                            class=\"form-group mb-2 mt-2 col-sm-12 col-12 d-flex align-items-center justify-content-between\"\n                          >\n                            <label class=\"form-lable-update mb-0\">Activate Code</label>\n                            <ejs-switch formControlName=\"activate_code\"></ejs-switch>\n                          </div>\n                        </div>\n                      </div>\n\n                      <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12 col-12\">\n                        <div class=\"row\">\n                          <div class=\"form-group mb-2 col-sm-12\">\n                            <label class=\"form-lable-update\">Promo Code</label>\n                            <ejs-textbox\n                              formControlName=\"promocode\"\n                              placeholder=\"Enter Promo Code\"\n                              [ngClass]=\"{ 'is-invalid': showFieldError('promocode') }\"\n                            ></ejs-textbox>\n                            <small class=\"e-error\" *ngIf=\"showFieldError('promocode')\"\n                              >Promo Code is required</small\n                            >\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-12\">\n                            <label class=\"form-lable-update\">Type</label>\n                            <ejs-dropdownlist\n                              formControlName=\"type\"\n                              placeholder=\"Select Type\"\n                              [dataSource]=\"types\"\n                              [ngClass]=\"{ 'is-invalid': showFieldError('type') }\"\n                              popupHeight=\"300px\"\n                              [zIndex]=\"1100\"\n                              [allowFiltering]=\"true\"\n                            ></ejs-dropdownlist>\n                            <small class=\"e-error\" *ngIf=\"showFieldError('type')\"\n                              >Type is required</small\n                            >\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-12\">\n                            <label class=\"form-lable-update\">Range</label>\n                            <ejs-numerictextbox\n                              formControlName=\"type_value\"\n                              placeholder=\"Enter Range\"\n                              [min]=\"0\"\n                              [max]=\"\n                                promoCodeForm.controls.type.value === '% Discount' ? 100 : null\n                              \"\n                              [ngClass]=\"{ 'is-invalid': showFieldError('type_value') }\"\n                            ></ejs-numerictextbox>\n                            <small class=\"e-error\" *ngIf=\"showFieldError('type_value')\"\n                              >Range is required</small\n                            >\n                          </div>\n                        </div>\n                      </div>\n\n                      <div\n                        class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4 col-sm-12\"\n                      >\n                        <button\n                          ejs-button\n                          type=\"submit\"\n                          class=\"btn custom-btn greenBtn py-2 me-2\"\n                          [disabled]=\"saving()\"\n                        >\n                          Save Promo Code\n                        </button>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn custom-btn pinkBtn py-2\"\n                          routerLink=\"/event/promocodes\"\n                        >\n                          Cancel\n                        </button>\n                      </div>\n                    </div>\n                  </form>\n                </div>\n              </div>\n            </div>\n          </section>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n", styles: [".web-campaign-menu-item {\n  text-transform: none;\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(EventPromoCodeEditPage, { className: "EventPromoCodeEditPage", filePath: "src/app/features/event/event-promo-code-edit.page.ts", lineNumber: 43 }); })();
function applicableIds(value) {
    if (Array.isArray(value)) {
        return value
            .map((item) => {
            if (typeof item === 'object' && item !== null) {
                const record = item;
                return stringValue(record['event_id'] ?? record['id']);
            }
            return stringValue(item);
        })
            .filter(Boolean);
    }
    return stringValue(value)
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);
}
function dateValue(value) {
    if (!value)
        return null;
    const date = new Date(String(value));
    return Number.isNaN(date.getTime()) ? null : date;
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
