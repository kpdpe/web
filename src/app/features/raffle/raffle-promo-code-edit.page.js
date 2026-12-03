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
import { arrayFromApi, objectFromApi, RaffleService, } from './raffle.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-calendars";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@syncfusion/ej2-angular-inputs";
import * as i5 from "@angular/forms";
const _c0 = a0 => ({ "is-invalid": a0 });
function RafflePromoCodeEditPage_p_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 57);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function RafflePromoCodeEditPage_small_68_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 58);
    i0.ɵɵtext(1, "Description is required");
    i0.ɵɵelementEnd();
} }
function RafflePromoCodeEditPage_small_88_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 58);
    i0.ɵɵtext(1, "Promo Code is required");
    i0.ɵɵelementEnd();
} }
function RafflePromoCodeEditPage_small_93_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 58);
    i0.ɵɵtext(1, "Type is required");
    i0.ɵɵelementEnd();
} }
function RafflePromoCodeEditPage_small_98_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 58);
    i0.ɵɵtext(1, "Range is required");
    i0.ɵɵelementEnd();
} }
export class RafflePromoCodeEditPage {
    fb = inject(FormBuilder);
    sessions = inject(AuthSessionService);
    raffleService = inject(RaffleService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    raffles = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "raffles" }] : /* istanbul ignore next */ []));
    raffleFields = { text: 'name', value: 'event_id' };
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
        this.loadRaffles();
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
            raffles: value.applicableItems,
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
            ? this.raffleService.updateOrganizationPromoCode(organizationId, this.promoCodeId, request)
            : this.raffleService.saveOrganizationPromoCode(organizationId, request);
        request$.subscribe({
            next: () => {
                this.saving.set(false);
                this.setStatus('success', this.promoCodeId ? 'Promo code updated successfully.' : 'Promo code saved successfully.');
                void this.router.navigate(['/raffle/promocodes']);
            },
            error: (error) => {
                this.saving.set(false);
                this.setStatus('error', errorMessage(error, 'Unable to save promo code.'));
            },
        });
    }
    loadRaffles() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            return;
        }
        this.raffleService.getOrganizationRaffles(organizationId).subscribe({
            next: (response) => this.raffles.set(arrayFromApi(response, 'raffleList', 'raffles', 'events')),
            error: () => undefined,
        });
    }
    loadPromoCode() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            return;
        }
        this.setStatus('info', 'Loading promo code...');
        this.raffleService.getOrganizationPromoCodeDetails(organizationId, this.promoCodeId).subscribe({
            next: (response) => {
                const promoCode = objectFromApi(response, 'promoCode', 'promocode');
                this.promoCodeForm.patchValue({
                    applicableItems: Array.isArray(promoCode.applicableItems)
                        ? promoCode.applicableItems
                        : [],
                    description: stringValue(promoCode.description),
                    start_date: dateValue(promoCode.start_date),
                    end_date: dateValue(promoCode.end_date),
                    activate_code: promoCode.activate_code === true ||
                        stringValue(promoCode.status_state).toLowerCase() === 'active',
                    promocode: stringValue(promoCode.promocode ?? promoCode.code),
                    type: stringValue(promoCode.type ?? promoCode.promo_type) || '% Discount',
                    type_value: numberValue(promoCode.type_value || 1),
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
    static ɵfac = function RafflePromoCodeEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || RafflePromoCodeEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: RafflePromoCodeEditPage, selectors: [["app-raffle-promo-code-edit-page"]], decls: 104, vars: 37, consts: [[1, "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "raffle-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/raffle"], ["routerLink", "/raffle/promocodes"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "terms-sections-list", "pt-3"], [1, "container-new"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], [1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "raffle-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "routerLink", "/raffle", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/features/inner-sder/sideImg-raffle.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/raffle/promocodes", 1, "web-campaign-menu-item", "active"], ["src", "/assets/images/new-ui-image/coupon.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "routerLink", "/raffle/orders", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/new-order.png", "alt", "", "aria-hidden", "true"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "profile-settings"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid"], [1, "data-entries-store-lists", "right-side-form"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], [1, "lightBtnText", "boldtext", "py-2", "mb-3", "px-0", "me-auto", "align-self-center"], ["ejs-button", "", "routerLink", "/raffle/promocodes", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "mb-3", "align-self-center"], [1, "tabel-data", "table-preview-box", "raffle-form-card"], [1, "edit-store-form-update", 3, "ngSubmit", "formGroup"], [1, "form-row", "row", "w-100", "m-0"], [1, "form-group", "mb-2", "col-lg-6", "col-md-10", "col-sm-12", "col-12"], [1, "row"], [1, "form-group", "mb-2", "col-sm-12"], [1, "form-lable-update"], ["formControlName", "applicableItems", "placeholder", "Select Raffles", "filterBarPlaceholder", "Search Raffles", "popupHeight", "300px", 3, "dataSource", "fields", "mode", "showSelectAll", "showDropDownIcon", "allowFiltering", "zIndex"], ["formControlName", "description", "placeholder", "About Your Promo Code", 3, "multiline", "ngClass"], ["class", "e-error", 4, "ngIf"], [1, "form-group", "mb-2", "row", "w-100", "m-0", "mt-2", "col-sm-12"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "ps-0", "pe-lg-2", "pe-md-2", "pe-sm-2", "pe-0"], ["formControlName", "start_date", "placeholder", "Select Start Date", 3, "strictMode"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "pe-0", "ps-lg-2", "ps-md-2", "ps-sm-2", "ps-0"], ["formControlName", "end_date", "placeholder", "Select End Date", 3, "strictMode"], [1, "form-group", "mb-2", "mt-2", "col-sm-12", "d-flex", "align-items-center", "justify-content-between"], [1, "form-lable-update", "mb-0"], ["formControlName", "activate_code"], ["formControlName", "promocode", "placeholder", "Enter Promo Code", 3, "ngClass"], ["formControlName", "type", "placeholder", "Select Type", "popupHeight", "300px", 3, "dataSource", "ngClass", "zIndex", "allowFiltering"], ["formControlName", "type_value", "placeholder", "Enter Range", 3, "min", "max", "ngClass"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4", "col-sm-12"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-2", 3, "disabled"], ["ejs-button", "", "type", "button", "routerLink", "/raffle/promocodes", 1, "btn", "custom-btn", "pinkBtn", "py-2"], [1, "home-config-status", 3, "ngClass"], [1, "e-error"]], template: function RafflePromoCodeEditPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 0)(2, "section", 1)(3, "article", 2)(4, "div", 3)(5, "h1", 4);
            i0.ɵɵtext(6);
            i0.ɵɵelementStart(7, "span", 5);
            i0.ɵɵtext(8, "Promo Code");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(9, "nav", 6)(10, "ol", 7)(11, "li", 8)(12, "a", 9);
            i0.ɵɵtext(13, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(14, "li", 8)(15, "a", 10);
            i0.ɵɵtext(16, "Raffle Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(17, "li", 8)(18, "a", 11);
            i0.ɵɵtext(19, "Promo Codes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(20, "li", 12);
            i0.ɵɵtext(21);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(22, "section", 13)(23, "article", 14);
            i0.ɵɵtemplate(24, RafflePromoCodeEditPage_p_24_Template, 2, 2, "p", 15);
            i0.ɵɵelementStart(25, "div", 16)(26, "aside", 17)(27, "div", 18);
            i0.ɵɵtext(28, "Raffle");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(29, "button", 19);
            i0.ɵɵelement(30, "img", 20);
            i0.ɵɵelementStart(31, "span");
            i0.ɵɵtext(32, "Raffles");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(33, "div", 18);
            i0.ɵɵtext(34, "Sales");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(35, "button", 21);
            i0.ɵɵelement(36, "img", 22);
            i0.ɵɵelementStart(37, "span");
            i0.ɵɵtext(38, "Promo Codes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(39, "div", 18);
            i0.ɵɵtext(40, "Activity");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(41, "button", 23);
            i0.ɵɵelement(42, "img", 24);
            i0.ɵɵelementStart(43, "span");
            i0.ɵɵtext(44, "Orders");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(45, "section", 25)(46, "div", 26)(47, "div", 27)(48, "div", 28)(49, "div", 29)(50, "div", 30)(51, "a", 31);
            i0.ɵɵtext(52);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(53, "a", 32);
            i0.ɵɵtext(54, "Go Back");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(55, "div", 33)(56, "form", 34);
            i0.ɵɵlistener("ngSubmit", function RafflePromoCodeEditPage_Template_form_ngSubmit_56_listener() { return ctx.savePromoCode(); });
            i0.ɵɵelementStart(57, "div", 35)(58, "div", 36)(59, "div", 37)(60, "div", 38)(61, "label", 39);
            i0.ɵɵtext(62, "Organization Raffles");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(63, "ejs-multiselect", 40);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(64, "div", 38)(65, "label", 39);
            i0.ɵɵtext(66, "Description");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(67, "ejs-textbox", 41);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(68, RafflePromoCodeEditPage_small_68_Template, 2, 0, "small", 42);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(69, "div", 43)(70, "div", 44)(71, "label", 39);
            i0.ɵɵtext(72, "Start Date");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(73, "ejs-datepicker", 45);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(74, "div", 46)(75, "label", 39);
            i0.ɵɵtext(76, "End Date");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(77, "ejs-datepicker", 47);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(78, "div", 48)(79, "label", 49);
            i0.ɵɵtext(80, "Activate Code");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(81, "ejs-switch", 50);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(82, "div", 36)(83, "div", 37)(84, "div", 38)(85, "label", 39);
            i0.ɵɵtext(86, "Promo Code");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(87, "ejs-textbox", 51);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(88, RafflePromoCodeEditPage_small_88_Template, 2, 0, "small", 42);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(89, "div", 38)(90, "label", 39);
            i0.ɵɵtext(91, "Type");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(92, "ejs-dropdownlist", 52);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(93, RafflePromoCodeEditPage_small_93_Template, 2, 0, "small", 42);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(94, "div", 38)(95, "label", 39);
            i0.ɵɵtext(96, "Range");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(97, "ejs-numerictextbox", 53);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(98, RafflePromoCodeEditPage_small_98_Template, 2, 0, "small", 42);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(99, "div", 54)(100, "button", 55);
            i0.ɵɵtext(101, " Save Promo Code ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(102, "button", 56);
            i0.ɵɵtext(103, " Cancel ");
            i0.ɵɵelementEnd()()()()()()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" ", ctx.promoCodeId ? "Edit Raffle" : "Add Raffle", " ");
            i0.ɵɵadvance(15);
            i0.ɵɵtextInterpolate1(" ", ctx.promoCodeId ? "Edit Promo Code" : "Add Promo Code", " ");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(28);
            i0.ɵɵtextInterpolate(ctx.promoCodeId ? "Edit Raffle Promo Code" : "Add Raffle Promo Code");
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("formGroup", ctx.promoCodeForm);
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("dataSource", ctx.raffles())("fields", ctx.raffleFields)("mode", "CheckBox")("showSelectAll", true)("showDropDownIcon", true)("allowFiltering", true)("zIndex", 1100);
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
        } }, dependencies: [AccountWorkspaceHeaderComponent,
            ButtonModule, i1.ButtonComponent, DatePickerModule, i2.DatePickerComponent, DropDownListModule, i3.DropDownListComponent, MultiSelectModule, i3.MultiSelectComponent, NgClass,
            NgIf,
            NumericTextBoxModule, i4.NumericTextBoxComponent, ReactiveFormsModule, i5.ɵNgNoValidate, i5.NgControlStatus, i5.NgControlStatusGroup, i5.FormGroupDirective, i5.FormControlName, RouterLink,
            SwitchModule, i1.SwitchComponent, TextBoxModule, i4.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(RafflePromoCodeEditPage, [{
        type: Component,
        args: [{ selector: 'app-raffle-promo-code-edit-page', imports: [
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
                ], template: "<app-account-workspace-header />\n\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page web-campaign-edit-page raffle-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"features-content position-relative\">\n        <h1 class=\"banner-title mb-4 text-white\">\n          {{ promoCodeId ? 'Edit Raffle' : 'Add Raffle' }}\n          <span class=\"light-text\">Promo Code</span>\n        </h1>\n        <nav aria-label=\"breadcrumb\">\n          <ol class=\"breadcrumb breadcrumb-header\">\n            <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n            <li class=\"breadcrumb-item\"><a routerLink=\"/raffle\">Raffle Management</a></li>\n            <li class=\"breadcrumb-item\"><a routerLink=\"/raffle/promocodes\">Promo Codes</a></li>\n            <li class=\"breadcrumb-item active\" aria-current=\"page\">\n              {{ promoCodeId ? 'Edit Promo Code' : 'Add Promo Code' }}\n            </li>\n          </ol>\n        </nav>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list pt-3\">\n    <article class=\"container-new\">\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu raffle-sidebar\"\n        >\n          <div class=\"web-menu-section-heading\">Raffle</div>\n          <button ejs-button type=\"button\" class=\"web-campaign-menu-item\" routerLink=\"/raffle\">\n            <img\n              src=\"/assets/images/new-ui-image/features/inner-sder/sideImg-raffle.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Raffles</span>\n          </button>\n          <div class=\"web-menu-section-heading\">Sales</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item active\"\n            routerLink=\"/raffle/promocodes\"\n          >\n            <img src=\"/assets/images/new-ui-image/coupon.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Promo Codes</span\n            >\n          </button>\n          <div class=\"web-menu-section-heading\">Activity</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/raffle/orders\"\n          >\n            <img src=\"/assets/images/new-ui-image/new-order.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Orders</span\n            >\n          </button>\n        </aside>\n\n        <section class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"profile-settings\">\n            <div class=\"crm-data-imp-box bg-light p-3 border-solid\">\n              <div class=\"data-entries-store-lists right-side-form\">\n                <div class=\"action-buttons-top-table\">\n                  <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n                    <a class=\"lightBtnText boldtext py-2 mb-3 px-0 me-auto align-self-center\">{{\n                      promoCodeId ? 'Edit Raffle Promo Code' : 'Add Raffle Promo Code'\n                    }}</a>\n                    <a\n                      ejs-button\n                      routerLink=\"/raffle/promocodes\"\n                      class=\"ga-back-button btn custom-btn lightBtn py-2 mb-3 align-self-center\"\n                      >Go Back</a\n                    >\n                  </div>\n                </div>\n              </div>\n              <div class=\"tabel-data table-preview-box raffle-form-card\">\n                <form\n                  class=\"edit-store-form-update\"\n                  [formGroup]=\"promoCodeForm\"\n                  (ngSubmit)=\"savePromoCode()\"\n                >\n                  <div class=\"form-row row w-100 m-0\">\n                    <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12 col-12\">\n                      <div class=\"row\">\n                        <div class=\"form-group mb-2 col-sm-12\">\n                          <label class=\"form-lable-update\">Organization Raffles</label>\n                          <ejs-multiselect\n                            formControlName=\"applicableItems\"\n                            [dataSource]=\"raffles()\"\n                            [fields]=\"raffleFields\"\n                            placeholder=\"Select Raffles\"\n                            [mode]=\"'CheckBox'\"\n                            [showSelectAll]=\"true\"\n                            [showDropDownIcon]=\"true\"\n                            [allowFiltering]=\"true\"\n                            filterBarPlaceholder=\"Search Raffles\"\n                            popupHeight=\"300px\"\n                            [zIndex]=\"1100\"\n                          ></ejs-multiselect>\n                        </div>\n                        <div class=\"form-group mb-2 col-sm-12\">\n                          <label class=\"form-lable-update\">Description</label>\n                          <ejs-textbox\n                            [multiline]=\"true\"\n                            formControlName=\"description\"\n                            placeholder=\"About Your Promo Code\"\n                            [ngClass]=\"{ 'is-invalid': showFieldError('description') }\"\n                          ></ejs-textbox>\n                          <small class=\"e-error\" *ngIf=\"showFieldError('description')\"\n                            >Description is required</small\n                          >\n                        </div>\n                        <div class=\"form-group mb-2 row w-100 m-0 mt-2 col-sm-12\">\n                          <div\n                            class=\"col-lg-6 col-md-6 col-sm-6 col-12 ps-0 pe-lg-2 pe-md-2 pe-sm-2 pe-0\"\n                          >\n                            <label class=\"form-lable-update\">Start Date</label>\n                            <ejs-datepicker\n                              formControlName=\"start_date\"\n                              [strictMode]=\"true\"\n                              placeholder=\"Select Start Date\"\n                            ></ejs-datepicker>\n                          </div>\n                          <div\n                            class=\"col-lg-6 col-md-6 col-sm-6 col-12 pe-0 ps-lg-2 ps-md-2 ps-sm-2 ps-0\"\n                          >\n                            <label class=\"form-lable-update\">End Date</label>\n                            <ejs-datepicker\n                              formControlName=\"end_date\"\n                              [strictMode]=\"true\"\n                              placeholder=\"Select End Date\"\n                            ></ejs-datepicker>\n                          </div>\n                        </div>\n                        <div\n                          class=\"form-group mb-2 mt-2 col-sm-12 d-flex align-items-center justify-content-between\"\n                        >\n                          <label class=\"form-lable-update mb-0\">Activate Code</label>\n                          <ejs-switch formControlName=\"activate_code\"></ejs-switch>\n                        </div>\n                      </div>\n                    </div>\n                    <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12 col-12\">\n                      <div class=\"row\">\n                        <div class=\"form-group mb-2 col-sm-12\">\n                          <label class=\"form-lable-update\">Promo Code</label>\n                          <ejs-textbox\n                            formControlName=\"promocode\"\n                            placeholder=\"Enter Promo Code\"\n                            [ngClass]=\"{ 'is-invalid': showFieldError('promocode') }\"\n                          ></ejs-textbox>\n                          <small class=\"e-error\" *ngIf=\"showFieldError('promocode')\"\n                            >Promo Code is required</small\n                          >\n                        </div>\n                        <div class=\"form-group mb-2 col-sm-12\">\n                          <label class=\"form-lable-update\">Type</label>\n                          <ejs-dropdownlist\n                            formControlName=\"type\"\n                            placeholder=\"Select Type\"\n                            [dataSource]=\"types\"\n                            [ngClass]=\"{ 'is-invalid': showFieldError('type') }\"\n                            popupHeight=\"300px\"\n                            [zIndex]=\"1100\"\n                            [allowFiltering]=\"true\"\n                          ></ejs-dropdownlist>\n                          <small class=\"e-error\" *ngIf=\"showFieldError('type')\"\n                            >Type is required</small\n                          >\n                        </div>\n                        <div class=\"form-group mb-2 col-sm-12\">\n                          <label class=\"form-lable-update\">Range</label>\n                          <ejs-numerictextbox\n                            formControlName=\"type_value\"\n                            placeholder=\"Enter Range\"\n                            [min]=\"0\"\n                            [max]=\"promoCodeForm.controls.type.value === '% Discount' ? 100 : null\"\n                            [ngClass]=\"{ 'is-invalid': showFieldError('type_value') }\"\n                          ></ejs-numerictextbox>\n                          <small class=\"e-error\" *ngIf=\"showFieldError('type_value')\"\n                            >Range is required</small\n                          >\n                        </div>\n                      </div>\n                    </div>\n                    <div\n                      class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4 col-sm-12\"\n                    >\n                      <button\n                        ejs-button\n                        type=\"submit\"\n                        class=\"btn custom-btn greenBtn py-2 me-2\"\n                        [disabled]=\"saving()\"\n                      >\n                        Save Promo Code\n                      </button>\n                      <button\n                        ejs-button\n                        type=\"button\"\n                        class=\"btn custom-btn pinkBtn py-2\"\n                        routerLink=\"/raffle/promocodes\"\n                      >\n                        Cancel\n                      </button>\n                    </div>\n                  </div>\n                </form>\n              </div>\n            </div>\n          </div>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(RafflePromoCodeEditPage, { className: "RafflePromoCodeEditPage", filePath: "src/app/features/raffle/raffle-promo-code-edit.page.ts", lineNumber: 39 }); })();
function dateValue(value) {
    if (!value) {
        return null;
    }
    const date = new Date(String(value));
    return Number.isNaN(date.getTime()) ? null : date;
}
function numberValue(value) {
    const valueNumber = Number(value ?? 0);
    return Number.isFinite(valueNumber) ? valueNumber : 0;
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
