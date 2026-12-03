import { StoreNavigationComponent } from './store-navigation.component';
import { forkJoin } from 'rxjs';
import { HomePageConfigurationService } from '../home-page-configuration/home-page-configuration.service';
import { organizationTimeZone } from '../event/event-time-zone';
import { storeDateFromUtc, storeDateToUtc } from './store-date';
import { StoreGuideComponent } from './store-guide.component';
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
import { arrayFromApi, objectFromApi, StoreService, } from './store.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-calendars";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@syncfusion/ej2-angular-inputs";
import * as i5 from "@angular/forms";
const _c0 = a0 => ({ "is-invalid": a0 });
function StorePromoCodeEditPage_p_31_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 56);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function StorePromoCodeEditPage_small_60_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 57);
    i0.ɵɵtext(1, "Description is required");
    i0.ɵɵelementEnd();
} }
function StorePromoCodeEditPage_small_80_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 57);
    i0.ɵɵtext(1, "Promo Code is required");
    i0.ɵɵelementEnd();
} }
function StorePromoCodeEditPage_small_85_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 57);
    i0.ɵɵtext(1, "Type is required");
    i0.ɵɵelementEnd();
} }
function StorePromoCodeEditPage_small_90_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 57);
    i0.ɵɵtext(1, "Range is required");
    i0.ɵɵelementEnd();
} }
export class StorePromoCodeEditPage {
    fb = inject(FormBuilder);
    sessions = inject(AuthSessionService);
    storeService = inject(StoreService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    storeItems = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "storeItems" }] : /* istanbul ignore next */ []));
    profiles = inject(HomePageConfigurationService);
    zone = '';
    created = '';
    ready = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "ready" }] : /* istanbul ignore next */ []));
    storeItemFields = { text: 'name', value: 'storefront_item_id' };
    types = ['$ Off', '% Discount'];
    promoCodeId = '';
    promoCodeForm = this.fb.nonNullable.group({
        applicableItems: [[], Validators.required],
        description: ['', [Validators.required]],
        start_date: [null, Validators.required],
        end_date: [null],
        activate_code: [true],
        promocode: ['', [Validators.required]],
        type: ['% Discount', [Validators.required]],
        type_value: [1, [Validators.required, Validators.min(0)]],
    });
    ngOnInit() {
        this.promoCodeId = stringValue(this.route.snapshot.paramMap.get('promo_code_id'));
        this.loadStoreItems();
    }
    showFieldError(field) {
        const control = this.promoCodeForm.controls[field];
        return control.invalid && (control.touched || control.dirty);
    }
    savePromoCode() {
        if (this.saving() || !this.ready())
            return;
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
        if (!this.zone) {
            this.setStatus('error', 'Configure the organization time zone before scheduling a promo code.');
            return;
        }
        if (value.end_date && value.start_date && value.end_date < value.start_date) {
            this.setStatus('error', 'End date must be on or after start date.');
            return;
        }
        if (value.type_value <= 0 || (value.type === '% Discount' && value.type_value > 100)) {
            this.setStatus('error', 'Enter a positive discount, up to 100 for a percentage.');
            return;
        }
        const options = value.applicableItems.map((id) => this.storeItems().find((item) => item.storefront_item_id === id));
        if (options.some((item) => !item)) {
            this.setStatus('error', 'A selected store or item is unavailable. Review the selection.');
            return;
        }
        const groups = ['store', 'store_item']
            .map((category) => ({
            category,
            category_items: options
                .filter((item) => item?.category === category)
                .map((item) => ({ category_id: item.storefront_item_id, category_name: item.name })),
            code_attributes: {
                promo_code_category: category,
                percent_discount: value.type === '% Discount' ? value.type_value : 0,
                amount_discount: value.type === '$ Off' ? value.type_value : 0,
                count: 0,
                free_count: 0,
                count_limit: 0,
            },
        }))
            .filter((group) => group.category_items.length);
        let start;
        let end;
        try {
            start = storeDateToUtc(value.start_date, this.zone);
            end = storeDateToUtc(value.end_date, this.zone);
        }
        catch (error) {
            this.setStatus('error', errorMessage(error, 'Invalid promo dates.'));
            return;
        }
        const request = {
            account_id: this.sessions.session().accountId,
            owner_account_id: organizationId,
            code_id: this.promoCodeId || undefined,
            promo_code: {
                promo_code_id: this.promoCodeId || '',
                organization_id: organizationId,
                code: value.promocode,
                description: value.description,
                promo_type: value.type,
                create_date: this.created || new Date().toISOString(),
                lastupdate: this.promoCodeId ? new Date().toISOString() : undefined,
                start_date: start,
                end_date: end,
                status_state: value.activate_code ? 'active' : 'inactive',
                category: groups.length === 1 ? groups[0].category : null,
                category_items: groups.length === 1 ? groups[0].category_items : [],
                code_attributes: groups.length === 1 ? groups[0].code_attributes : null,
                category_groups: groups.length > 1 ? groups : [],
            },
        };
        this.saving.set(true);
        const request$ = this.promoCodeId
            ? this.storeService.updateOrganizationPromoCode(organizationId, this.promoCodeId, request)
            : this.storeService.saveOrganizationPromoCode(organizationId, request);
        request$.subscribe({
            next: () => {
                this.saving.set(false);
                this.setStatus('success', this.promoCodeId ? 'Promo code updated successfully.' : 'Promo code saved successfully.');
                void this.router.navigate(['/store/promocodes']);
            },
            error: (error) => {
                this.saving.set(false);
                this.setStatus('error', errorMessage(error, 'Unable to save promo code.'));
            },
        });
    }
    loadStoreItems() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            return;
        }
        forkJoin({
            stores: this.storeService.getOrganizationStores(organizationId),
            items: this.storeService.getAllOrganizationStoreItems(organizationId),
            profile: this.profiles.getProfile(organizationId),
        }).subscribe({
            next: ({ stores, items, profile }) => {
                this.zone = organizationTimeZone(profile) || '';
                const storeOptions = arrayFromApi(stores, 'storefronts')
                    .filter((store) => store.open)
                    .map((store) => ({
                    storefront_item_id: store.storefront_id,
                    name: store.name || '',
                    category: 'store',
                }));
                const itemOptions = arrayFromApi(items, 'storeitems', 'items').map((item) => ({
                    storefront_item_id: item.storefront_item_id,
                    name: item.name || '',
                    category: 'store_item',
                }));
                this.storeItems.set([...storeOptions, ...itemOptions]);
                if (!this.zone)
                    this.setStatus('error', 'Configure the organization time zone before scheduling a promo code.');
                if (this.promoCodeId)
                    this.loadPromoCode();
                else
                    this.ready.set(true);
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load stores, items or organization time zone.')),
        });
    }
    loadPromoCode() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            return;
        }
        this.setStatus('info', 'Loading promo code...');
        this.storeService.getOrganizationPromoCodeDetails(organizationId, this.promoCodeId).subscribe({
            next: (response) => {
                const promoCode = objectFromApi(response, 'promoCode', 'promocode');
                if (!promoCode.promocode && !promoCode.code) {
                    this.setStatus('error', 'Promo code details were not returned. Please return to the list.');
                    return;
                }
                this.created = promoCode.create_date || '';
                this.ready.set(true);
                const groups = promoCode.category_groups || [];
                const categories = groups.length
                    ? groups.flatMap((group) => group.category_items)
                    : promoCode.category_items || [];
                const savedGroups = groups.length
                    ? groups
                    : [{ category: promoCode.category || 'store_item', category_items: categories }];
                const options = [...this.storeItems()];
                for (const group of savedGroups) {
                    for (const item of group.category_items) {
                        if (!options.some((option) => option.storefront_item_id === item.category_id)) {
                            options.push({
                                storefront_item_id: item.category_id,
                                name: item.category_name,
                                category: group.category,
                            });
                        }
                    }
                }
                this.storeItems.set(options);
                const attributes = groups.length ? groups[0].code_attributes : promoCode.code_attributes;
                this.promoCodeForm.patchValue({
                    applicableItems: categories.map((item) => item.category_id),
                    description: stringValue(promoCode.description),
                    start_date: this.zone ? storeDateFromUtc(promoCode.start_date, this.zone) : null,
                    end_date: this.zone ? storeDateFromUtc(promoCode.end_date, this.zone) : null,
                    activate_code: promoCode.activate_code === true ||
                        stringValue(promoCode.status_state).toLowerCase() === 'active',
                    promocode: stringValue(promoCode.promocode ?? promoCode.code),
                    type: stringValue(promoCode.type ?? promoCode.promo_type) || '% Discount',
                    type_value: Number(promoCode.promo_type === '% Discount'
                        ? attributes?.percent_discount
                        : attributes?.amount_discount),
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
    static ɵfac = function StorePromoCodeEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || StorePromoCodeEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: StorePromoCodeEditPage, selectors: [["app-store-promo-code-edit-page"]], decls: 96, vars: 38, consts: [[1, "platform-page", "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "store-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/store"], ["routerLink", "/store/promocodes"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-org-account.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image", "store-guide-image"], ["context", "Promo Codes"], [1, "terms-sections-list", "pt-3"], [1, "container-new"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], [1, "tab-content", "flex-auto", "w-lg-auto", "w-md-auto", "w-sm-100", "w-100", "profileSetting-list-Content"], [1, "tab-pane", "fade", "show", "active"], [1, "profile-settings"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid", "store-web-edit-panel"], [1, "col-lg-12", "col-md-12", "col-sm-12", "col-12"], [1, "data-entries-store-lists", "right-side-form"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], [1, "lightBtnText", "boldtext", "py-2", "mb-3", "px-0", "me-auto", "align-self-center"], ["ejs-button", "", "routerLink", "/store/promocodes", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3", "align-self-center"], [1, "tabel-data", "table-preview-box", "store-form-card"], [1, "edit-store-form-update", 3, "ngSubmit", "formGroup"], [1, "form-row", "row", "w-100", "m-0"], [1, "form-group", "mb-2", "col-lg-6", "col-md-10", "col-sm-12", "col-12"], [1, "form-group", "mb-2", "col-sm-12"], [1, "form-lable-update"], ["popupHeight", "300px", "formControlName", "applicableItems", "placeholder", "Select Store Items", "filterBarPlaceholder", "Search Store Items", 3, "allowFiltering", "zIndex", "dataSource", "fields", "mode", "showSelectAll", "showDropDownIcon"], ["formControlName", "description", "placeholder", "About Your Promo Code", 3, "multiline", "ngClass"], ["class", "e-error", 4, "ngIf"], [1, "form-group", "mb-2", "row", "w-100", "m-0", "mt-2", "col-sm-12"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "ps-0", "pe-lg-2", "pe-md-2", "pe-sm-2", "pe-0"], ["formControlName", "start_date", "placeholder", "Select Start Date", 3, "strictMode"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "pe-0", "ps-lg-2", "ps-md-2", "ps-sm-2", "ps-0"], ["formControlName", "end_date", "placeholder", "Select End Date", 3, "strictMode"], [1, "form-group", "mb-2", "mt-2", "col-sm-12", "col-12", "d-flex", "align-items-center", "justify-content-between"], [1, "form-lable-update", "mb-0"], ["formControlName", "activate_code"], ["formControlName", "promocode", "placeholder", "Enter Promo Code", 3, "ngClass"], ["popupHeight", "300px", "formControlName", "type", "placeholder", "Select Type", 3, "allowFiltering", "zIndex", "dataSource", "ngClass"], ["formControlName", "type_value", "placeholder", "Enter Range", 3, "min", "max", "ngClass"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4", "col-sm-12"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-2", 3, "disabled"], ["ejs-button", "", "type", "button", "routerLink", "/store/promocodes", 1, "btn", "custom-btn", "pinkBtn", "py-2"], [1, "home-config-status", 3, "ngClass"], [1, "e-error"]], template: function StorePromoCodeEditPage_Template(rf, ctx) { if (rf & 1) {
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
            i0.ɵɵtext(18, "Store Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "li", 10)(20, "a", 13);
            i0.ɵɵtext(21, "Promo Codes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(22, "li", 14);
            i0.ɵɵtext(23);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(24, "div", 4)(25, "div", 15)(26, "div", 16);
            i0.ɵɵelement(27, "img", 17)(28, "app-store-guide", 18);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(29, "section", 19)(30, "article", 20);
            i0.ɵɵtemplate(31, StorePromoCodeEditPage_p_31_Template, 2, 2, "p", 21);
            i0.ɵɵelementStart(32, "div", 22);
            i0.ɵɵelement(33, "app-store-navigation");
            i0.ɵɵelementStart(34, "section", 23)(35, "section", 24)(36, "div", 25)(37, "div", 26)(38, "div", 3)(39, "div", 27)(40, "div", 28)(41, "div", 29)(42, "div", 30)(43, "a", 31);
            i0.ɵɵtext(44);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(45, "a", 32);
            i0.ɵɵtext(46, "Go Back");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(47, "div", 33)(48, "form", 34);
            i0.ɵɵlistener("ngSubmit", function StorePromoCodeEditPage_Template_form_ngSubmit_48_listener() { return ctx.savePromoCode(); });
            i0.ɵɵelementStart(49, "div", 35)(50, "div", 36)(51, "div", 3)(52, "div", 37)(53, "label", 38);
            i0.ɵɵtext(54, "Organization Store Items");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(55, "ejs-multiselect", 39);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(56, "div", 37)(57, "label", 38);
            i0.ɵɵtext(58, "Description");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(59, "ejs-textbox", 40);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(60, StorePromoCodeEditPage_small_60_Template, 2, 0, "small", 41);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(61, "div", 42)(62, "div", 43)(63, "label", 38);
            i0.ɵɵtext(64, "Start Date");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(65, "ejs-datepicker", 44);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(66, "div", 45)(67, "label", 38);
            i0.ɵɵtext(68, "End Date");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(69, "ejs-datepicker", 46);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(70, "div", 47)(71, "label", 48);
            i0.ɵɵtext(72, "Activate Code");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(73, "ejs-switch", 49);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(74, "div", 36)(75, "div", 3)(76, "div", 37)(77, "label", 38);
            i0.ɵɵtext(78, "Promo Code");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(79, "ejs-textbox", 50);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(80, StorePromoCodeEditPage_small_80_Template, 2, 0, "small", 41);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(81, "div", 37)(82, "label", 38);
            i0.ɵɵtext(83, "Type");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(84, "ejs-dropdownlist", 51);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(85, StorePromoCodeEditPage_small_85_Template, 2, 0, "small", 41);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(86, "div", 37)(87, "label", 38);
            i0.ɵɵtext(88, "Range");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(89, "ejs-numerictextbox", 52);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(90, StorePromoCodeEditPage_small_90_Template, 2, 0, "small", 41);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(91, "div", 53)(92, "button", 54);
            i0.ɵɵtext(93, " Save Promo Code ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(94, "button", 55);
            i0.ɵɵtext(95, " Cancel ");
            i0.ɵɵelementEnd()()()()()()()()()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.promoCodeId ? "Edit Store" : "Add Store", " ");
            i0.ɵɵadvance(15);
            i0.ɵɵtextInterpolate1(" ", ctx.promoCodeId ? "Edit Promo Code" : "Add Promo Code", " ");
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(13);
            i0.ɵɵtextInterpolate(ctx.promoCodeId ? "Edit Store Promo Code" : "Add Store Promo Code");
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("formGroup", ctx.promoCodeForm);
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("allowFiltering", true)("zIndex", 1100)("dataSource", ctx.storeItems())("fields", ctx.storeItemFields)("mode", "CheckBox")("showSelectAll", true)("showDropDownIcon", true)("allowFiltering", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("multiline", true)("ngClass", i0.ɵɵpureFunction1(30, _c0, ctx.showFieldError("description")));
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
            i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(32, _c0, ctx.showFieldError("promocode")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("promocode"));
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("allowFiltering", true)("zIndex", 1100)("dataSource", ctx.types)("ngClass", i0.ɵɵpureFunction1(34, _c0, ctx.showFieldError("type")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("type"));
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("min", 0)("max", ctx.promoCodeForm.controls.type.value === "% Discount" ? 100 : null)("ngClass", i0.ɵɵpureFunction1(36, _c0, ctx.showFieldError("type_value")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("type_value"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.saving() || !ctx.ready());
        } }, dependencies: [StoreNavigationComponent,
            StoreGuideComponent,
            AccountWorkspaceHeaderComponent,
            ButtonModule, i1.ButtonComponent, DatePickerModule, i2.DatePickerComponent, DropDownListModule, i3.DropDownListComponent, MultiSelectModule, i3.MultiSelectComponent, NgClass,
            NgIf,
            NumericTextBoxModule, i4.NumericTextBoxComponent, ReactiveFormsModule, i5.ɵNgNoValidate, i5.NgControlStatus, i5.NgControlStatusGroup, i5.FormGroupDirective, i5.FormControlName, RouterLink,
            SwitchModule, i1.SwitchComponent, TextBoxModule, i4.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(StorePromoCodeEditPage, [{
        type: Component,
        args: [{ selector: 'app-store-promo-code-edit-page', imports: [
                    StoreNavigationComponent,
                    StoreGuideComponent,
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
                ], template: "<app-account-workspace-header />\n\n<main\n  class=\"platform-page inside-body-content campaign-admin web-campaign-page web-campaign-edit-page store-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              {{ promoCodeId ? 'Edit Store' : 'Add Store' }}\n              <span class=\"light-text\">Promo Code</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n                <li class=\"breadcrumb-item\"><a routerLink=\"/store\">Store Management</a></li>\n                <li class=\"breadcrumb-item\"><a routerLink=\"/store/promocodes\">Promo Codes</a></li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  {{ promoCodeId ? 'Edit Promo Code' : 'Add Promo Code' }}\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-org-account.png\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image store-guide-image\"\n              />\n              <app-store-guide context=\"Promo Codes\" />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list pt-3\">\n    <article class=\"container-new\">\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <app-store-navigation />\n\n        <section\n          class=\"tab-content flex-auto w-lg-auto w-md-auto w-sm-100 w-100 profileSetting-list-Content\"\n        >\n          <section class=\"tab-pane fade show active\">\n            <div class=\"profile-settings\">\n              <div class=\"crm-data-imp-box bg-light p-3 border-solid store-web-edit-panel\">\n                <div class=\"row\">\n                  <div class=\"col-lg-12 col-md-12 col-sm-12 col-12\">\n                    <div class=\"data-entries-store-lists right-side-form\">\n                      <div class=\"action-buttons-top-table\">\n                        <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n                          <a\n                            class=\"lightBtnText boldtext py-2 mb-3 px-0 me-auto align-self-center\"\n                            >{{ promoCodeId ? 'Edit Store Promo Code' : 'Add Store Promo Code' }}</a\n                          >\n                          <a\n                            ejs-button\n                            routerLink=\"/store/promocodes\"\n                            class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3 align-self-center\"\n                            >Go Back</a\n                          >\n                        </div>\n                      </div>\n                    </div>\n                    <div class=\"tabel-data table-preview-box store-form-card\">\n                      <form\n                        class=\"edit-store-form-update\"\n                        [formGroup]=\"promoCodeForm\"\n                        (ngSubmit)=\"savePromoCode()\"\n                      >\n                        <div class=\"form-row row w-100 m-0\">\n                          <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12 col-12\">\n                            <div class=\"row\">\n                              <div class=\"form-group mb-2 col-sm-12\">\n                                <label class=\"form-lable-update\">Organization Store Items</label>\n                                <ejs-multiselect\n                                  [allowFiltering]=\"true\"\n                                  popupHeight=\"300px\"\n                                  [zIndex]=\"1100\"\n                                  formControlName=\"applicableItems\"\n                                  [dataSource]=\"storeItems()\"\n                                  [fields]=\"storeItemFields\"\n                                  placeholder=\"Select Store Items\"\n                                  [mode]=\"'CheckBox'\"\n                                  [showSelectAll]=\"true\"\n                                  [showDropDownIcon]=\"true\"\n                                  [allowFiltering]=\"true\"\n                                  filterBarPlaceholder=\"Search Store Items\"\n                                ></ejs-multiselect>\n                              </div>\n                              <div class=\"form-group mb-2 col-sm-12\">\n                                <label class=\"form-lable-update\">Description</label>\n                                <ejs-textbox\n                                  [multiline]=\"true\"\n                                  formControlName=\"description\"\n                                  placeholder=\"About Your Promo Code\"\n                                  [ngClass]=\"{ 'is-invalid': showFieldError('description') }\"\n                                ></ejs-textbox>\n                                <small class=\"e-error\" *ngIf=\"showFieldError('description')\"\n                                  >Description is required</small\n                                >\n                              </div>\n                              <div class=\"form-group mb-2 row w-100 m-0 mt-2 col-sm-12\">\n                                <div\n                                  class=\"col-lg-6 col-md-6 col-sm-6 col-12 ps-0 pe-lg-2 pe-md-2 pe-sm-2 pe-0\"\n                                >\n                                  <label class=\"form-lable-update\">Start Date</label>\n                                  <ejs-datepicker\n                                    formControlName=\"start_date\"\n                                    [strictMode]=\"true\"\n                                    placeholder=\"Select Start Date\"\n                                  ></ejs-datepicker>\n                                </div>\n                                <div\n                                  class=\"col-lg-6 col-md-6 col-sm-6 col-12 pe-0 ps-lg-2 ps-md-2 ps-sm-2 ps-0\"\n                                >\n                                  <label class=\"form-lable-update\">End Date</label>\n                                  <ejs-datepicker\n                                    formControlName=\"end_date\"\n                                    [strictMode]=\"true\"\n                                    placeholder=\"Select End Date\"\n                                  ></ejs-datepicker>\n                                </div>\n                              </div>\n                              <div\n                                class=\"form-group mb-2 mt-2 col-sm-12 col-12 d-flex align-items-center justify-content-between\"\n                              >\n                                <label class=\"form-lable-update mb-0\">Activate Code</label>\n                                <ejs-switch formControlName=\"activate_code\"></ejs-switch>\n                              </div>\n                            </div>\n                          </div>\n\n                          <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12 col-12\">\n                            <div class=\"row\">\n                              <div class=\"form-group mb-2 col-sm-12\">\n                                <label class=\"form-lable-update\">Promo Code</label>\n                                <ejs-textbox\n                                  formControlName=\"promocode\"\n                                  placeholder=\"Enter Promo Code\"\n                                  [ngClass]=\"{ 'is-invalid': showFieldError('promocode') }\"\n                                ></ejs-textbox>\n                                <small class=\"e-error\" *ngIf=\"showFieldError('promocode')\"\n                                  >Promo Code is required</small\n                                >\n                              </div>\n                              <div class=\"form-group mb-2 col-sm-12\">\n                                <label class=\"form-lable-update\">Type</label>\n                                <ejs-dropdownlist\n                                  [allowFiltering]=\"true\"\n                                  popupHeight=\"300px\"\n                                  [zIndex]=\"1100\"\n                                  formControlName=\"type\"\n                                  placeholder=\"Select Type\"\n                                  [dataSource]=\"types\"\n                                  [ngClass]=\"{ 'is-invalid': showFieldError('type') }\"\n                                ></ejs-dropdownlist>\n                                <small class=\"e-error\" *ngIf=\"showFieldError('type')\"\n                                  >Type is required</small\n                                >\n                              </div>\n                              <div class=\"form-group mb-2 col-sm-12\">\n                                <label class=\"form-lable-update\">Range</label>\n                                <ejs-numerictextbox\n                                  formControlName=\"type_value\"\n                                  placeholder=\"Enter Range\"\n                                  [min]=\"0\"\n                                  [max]=\"\n                                    promoCodeForm.controls.type.value === '% Discount' ? 100 : null\n                                  \"\n                                  [ngClass]=\"{ 'is-invalid': showFieldError('type_value') }\"\n                                ></ejs-numerictextbox>\n                                <small class=\"e-error\" *ngIf=\"showFieldError('type_value')\"\n                                  >Range is required</small\n                                >\n                              </div>\n                            </div>\n                          </div>\n\n                          <div\n                            class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4 col-sm-12\"\n                          >\n                            <button\n                              ejs-button\n                              type=\"submit\"\n                              class=\"btn custom-btn greenBtn py-2 me-2\"\n                              [disabled]=\"saving() || !ready()\"\n                            >\n                              Save Promo Code\n                            </button>\n                            <button\n                              ejs-button\n                              type=\"button\"\n                              class=\"btn custom-btn pinkBtn py-2\"\n                              routerLink=\"/store/promocodes\"\n                            >\n                              Cancel\n                            </button>\n                          </div>\n                        </div>\n                      </form>\n                    </div>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </section>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(StorePromoCodeEditPage, { className: "StorePromoCodeEditPage", filePath: "src/app/features/store/store-promo-code-edit.page.ts", lineNumber: 48 }); })();
function dateValue(value) {
    if (!value) {
        return null;
    }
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
