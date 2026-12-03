import { StoreNavigationComponent } from './store-navigation.component';
import { StoreGuideComponent } from './store-guide.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { GridModule } from '@syncfusion/ej2-angular-grids';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { NgClass, NgIf } from '@angular/common';
import { computed, Component, ViewChild, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { arrayFromApi, objectFromApi, StoreService, } from './store.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-grids";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@syncfusion/ej2-angular-inputs";
import * as i5 from "@angular/forms";
const _c0 = ["selectFile"];
const _c1 = a0 => ["/store/edit", a0];
const _c2 = a0 => ({ "is-invalid": a0 });
const _c3 = () => [];
function StoreItemEditPage_p_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 63);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r1.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.statusMessage(), " ");
} }
function StoreItemEditPage_small_55_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 64);
    i0.ɵɵtext(1, "Item Name is required");
    i0.ɵɵelementEnd();
} }
function StoreItemEditPage_small_61_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 64);
    i0.ɵɵtext(1, "Price is required");
    i0.ɵɵelementEnd();
} }
function StoreItemEditPage_small_66_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 64);
    i0.ɵɵtext(1, "Description is required");
    i0.ɵɵelementEnd();
} }
function StoreItemEditPage_img_71_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 65);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("src", ctx_r1.previewUrl(), i0.ɵɵsanitizeUrl);
} }
function StoreItemEditPage_ng_template_72_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 66);
} }
function StoreItemEditPage_button_74_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 67);
    i0.ɵɵlistener("keydown", function StoreItemEditPage_button_74_Template_button_keydown_0_listener($event) { return $event.stopPropagation(); })("click", function StoreItemEditPage_button_74_Template_button_click_0_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r1.removeImage($event)); });
    i0.ɵɵelement(1, "i", 68);
    i0.ɵɵelementEnd();
} }
function StoreItemEditPage_div_85_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 52)(1, "label", 53);
    i0.ɵɵtext(2, "Manage Inventory");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-switch", 69);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
} }
function StoreItemEditPage_div_86_div_8_ng_template_6_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 80);
    i0.ɵɵlistener("click", function StoreItemEditPage_div_86_div_8_ng_template_6_Template_button_click_0_listener() { const row_r7 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.removeAttribute(row_r7.editIndex)); });
    i0.ɵɵelement(1, "i", 68);
    i0.ɵɵelementEnd();
} }
function StoreItemEditPage_div_86_div_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 75)(1, "div", 76)(2, "ejs-grid", 77)(3, "e-columns");
    i0.ɵɵelement(4, "e-column", 78);
    i0.ɵɵelementStart(5, "e-column", 79);
    i0.ɵɵtemplate(6, StoreItemEditPage_div_86_div_8_ng_template_6_Template, 2, 0, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r1.attributeGridRows());
} }
function StoreItemEditPage_div_86_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 34)(1, "div", 70)(2, "div", 39)(3, "div", 71)(4, "div", 72)(5, "label", 42);
    i0.ɵɵtext(6, "Select Attribute");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "ejs-dropdownlist", 73);
    i0.ɵɵlistener("change", function StoreItemEditPage_div_86_Template_ejs_dropdownlist_change_7_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.selectAttribute($event)); });
    i0.ɵɵelementEnd()()()();
    i0.ɵɵtemplate(8, StoreItemEditPage_div_86_div_8_Template, 8, 1, "div", 74);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("allowFiltering", true)("zIndex", 1100)("fields", ctx_r1.attributeFields)("dataSource", ctx_r1.attributes());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.selectedAttributes().length);
} }
function StoreItemEditPage_Conditional_94_For_1_For_3_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-numerictextbox", 85);
    i0.ɵɵlistener("change", function StoreItemEditPage_Conditional_94_For_1_For_3_Conditional_4_Template_ejs_numerictextbox_change_0_listener($event) { i0.ɵɵrestoreView(_r11); const ɵ$index_237_r9 = i0.ɵɵnextContext().$index; const ɵ$index_233_r10 = i0.ɵɵnextContext().$index; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.updateAttributeField(ɵ$index_233_r10, ɵ$index_237_r9, "number_on_hand", $event.value)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const field_r12 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("min", 0)("value", field_r12.number_on_hand || 0);
} }
function StoreItemEditPage_Conditional_94_For_1_For_3_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 81)(1, "span", 82);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ejs-switch", 83);
    i0.ɵɵlistener("change", function StoreItemEditPage_Conditional_94_For_1_For_3_Template_ejs_switch_change_3_listener($event) { const ɵ$index_237_r9 = i0.ɵɵrestoreView(_r8).$index; const ɵ$index_233_r10 = i0.ɵɵnextContext().$index; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.updateAttributeField(ɵ$index_233_r10, ɵ$index_237_r9, "available", $event.checked)); });
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(4, StoreItemEditPage_Conditional_94_For_1_For_3_Conditional_4_Template, 1, 2, "ejs-numerictextbox", 84);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const field_r12 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", field_r12.label, " \u2014 ", field_r12.description);
    i0.ɵɵadvance();
    i0.ɵɵproperty("checked", field_r12.available === true);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.storeForm.controls.manage_inventory.value && ctx_r1.selectedAttributes().length === 1 ? 4 : -1);
} }
function StoreItemEditPage_Conditional_94_For_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h2");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(2, StoreItemEditPage_Conditional_94_For_1_For_3_Template, 5, 4, "div", 81, i0.ɵɵrepeaterTrackByIndex);
} if (rf & 2) {
    const attribute_r13 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(attribute_r13.name);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(attribute_r13.fields || attribute_r13.attribute_fields || i0.ɵɵpureFunction0(1, _c3));
} }
function StoreItemEditPage_Conditional_94_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵrepeaterCreate(0, StoreItemEditPage_Conditional_94_For_1_Template, 4, 2, null, null, i0.ɵɵrepeaterTrackByIndex);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵrepeater(ctx_r1.selectedAttributes());
} }
export class StoreItemEditPage {
    attributeGridRows = computed(() => this.selectedAttributes().map((attribute, editIndex) => ({ ...attribute, editIndex })), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "attributeGridRows" }] : /* istanbul ignore next */ []));
    selectFile;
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
    loaded = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loaded" }] : /* istanbul ignore next */ []));
    previewUrl = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "previewUrl" }] : /* istanbul ignore next */ []));
    attributes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "attributes" }] : /* istanbul ignore next */ []));
    selectedAttributes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedAttributes" }] : /* istanbul ignore next */ []));
    attributeFields = { text: 'name', value: 'storefront_item_attribute_id' };
    storeId = '';
    storeItemId = '';
    uploadedImage = '';
    deleteImage = false;
    storeForm = this.fb.nonNullable.group({
        name: ['', [Validators.required, Validators.pattern(/\S/)]],
        price: [1, [Validators.required, Validators.min(1)]],
        description: ['', [Validators.required, Validators.pattern(/\S/)]],
        image_url: [''],
        has_attributes: [false],
        manage_inventory: [false],
        required_shipping_address: [false],
    });
    ngOnInit() {
        this.storeId = stringValue(this.route.snapshot.paramMap.get('storeid'));
        this.storeItemId = stringValue(this.route.snapshot.paramMap.get('storeitemid'));
        this.loadAttributes();
        if (this.storeItemId) {
            this.loaded.set(false);
            this.loadStoreItem();
        }
    }
    showFieldError(field) {
        const control = this.storeForm.controls[field];
        return control.invalid && (control.touched || control.dirty);
    }
    selectAttribute(event) {
        const id = stringValue(event.value);
        const attribute = this.attributes().find((item) => stringValue(item.storefront_item_attribute_id ?? item.attribute_id ?? item.id) === id);
        if (!attribute ||
            this.selectedAttributes().some((item) => attributeKey(item) === attributeKey(attribute))) {
            return;
        }
        this.selectedAttributes.set([...this.selectedAttributes(), attribute]);
    }
    updateAttributeField(attributeIndex, fieldIndex, key, value) {
        this.selectedAttributes.update((attributes) => attributes.map((attribute, index) => index !== attributeIndex
            ? attribute
            : {
                ...attribute,
                fields: (attribute.fields ?? attribute.attribute_fields ?? []).map((field, current) => (current === fieldIndex ? { ...field, [key]: value } : field)),
            }));
    }
    removeAttribute(index) {
        this.selectedAttributes.set(this.selectedAttributes().filter((_, itemIndex) => itemIndex !== index));
    }
    dropImage(event) {
        event.preventDefault();
        const file = event.dataTransfer?.files[0];
        if (file)
            this.clickUpload(file);
    }
    clickUpload(file) {
        if (!file) {
            return;
        }
        if (!/\.(jpg|jpeg|bmp|gif|png)$/i.test(file.name)) {
            this.setStatus('error', 'Select a JPG, BMP, GIF or PNG image.');
            return;
        }
        const reader = new FileReader();
        reader.onerror = () => this.setStatus('error', 'Unable to read the selected image. Please retry.');
        reader.onload = () => {
            this.uploadedImage = stringValue(reader.result);
            this.previewUrl.set(this.uploadedImage);
            this.deleteImage = false;
        };
        reader.readAsDataURL(file);
    }
    removeImage(event) {
        event?.stopPropagation();
        this.uploadedImage = '';
        this.previewUrl.set('');
        this.storeForm.patchValue({ image_url: '' });
        this.deleteImage = true;
        this.selectFile?.clear();
    }
    saveStoreItem() {
        if (this.saving() || !this.loaded())
            return;
        if (!this.previewUrl()) {
            this.setStatus('error', 'An item image is required.');
            return;
        }
        if (this.storeForm.controls.has_attributes.value &&
            (this.selectedAttributes().length < 1 || this.selectedAttributes().length > 2)) {
            this.setStatus('error', 'Select one or two item attributes.');
            return;
        }
        if (this.storeForm.invalid) {
            this.storeForm.markAllAsTouched();
            return;
        }
        if (!this.storeId) {
            this.setStatus('error', 'Store id is missing.');
            return;
        }
        const value = this.storeForm.getRawValue();
        if (value.has_attributes &&
            this.selectedAttributes().some((attribute) => !(attribute.fields ?? attribute.attribute_fields ?? []).some((field) => field.available))) {
            this.setStatus('error', 'Select at least one available field for each attribute.');
            return;
        }
        const item = {
            storefront_id: this.storeId,
            minimum_allow: 0,
            maximum_allow: 0,
            number_on_hand: 0,
            storefront_item_id: this.storeItemId || undefined,
            name: value.name,
            price: value.price,
            description: value.description,
            image: this.uploadedImage ? this.uploadedImage.split(',')[1] : undefined,
            image_url: value.image_url || undefined,
            delete_image: this.deleteImage,
            has_attributes: value.has_attributes,
            manage_inventory: value.has_attributes && value.manage_inventory,
            require_shipping_address: value.required_shipping_address,
            storefront_item_attributes: value.has_attributes
                ? this.selectedAttributes().map((attribute) => ({
                    ...attribute,
                    fields: attribute.fields ?? attribute.attribute_fields ?? [],
                }))
                : [],
        };
        const request = {
            storefront_id: this.storeId,
            owner_account_id: this.organizationId(),
            storefront_items: [item],
        };
        this.saving.set(true);
        const request$ = this.storeItemId
            ? this.storeService.updateOrganizationStoreItem(this.storeId, request)
            : this.storeService.saveOrganizationStoreItem(this.storeId, request);
        request$.subscribe({
            next: () => {
                this.saving.set(false);
                this.setStatus('success', this.storeItemId ? 'Store item updated successfully.' : 'Store item saved successfully.');
                void this.router.navigate(['/store/items', this.storeId]);
            },
            error: (error) => {
                this.saving.set(false);
                this.setStatus('error', errorMessage(error, 'Unable to save store item.'));
            },
        });
    }
    loadAttributes() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            return;
        }
        this.storeService.getOrganizationStoreAttributes(organizationId).subscribe({
            next: (response) => this.attributes.set(arrayFromApi(response, 'storeItemAttributesList', 'attributes', 'storeitemattributes')),
            error: () => this.setStatus('error', 'Unable to load item attributes. Please retry.'),
        });
    }
    loadStoreItem() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        this.setStatus('info', 'Loading store item...');
        this.storeService.getOrganizationStoreItemDetails(organizationId, this.storeItemId).subscribe({
            next: (response) => {
                const item = objectFromApi(response, 'storeItem', 'storeitem', 'item');
                const imageUrl = stringValue(item.image_url ?? item.image_uri ?? item.image);
                if (!item.name) {
                    this.setStatus('error', 'Details were not returned. Please return to the list.');
                    return;
                }
                this.loaded.set(true);
                this.storeForm.patchValue({
                    name: stringValue(item.name),
                    price: Number(item.price ?? item.amount ?? 0.01),
                    description: stringValue(item.description),
                    image_url: imageUrl,
                    has_attributes: item.has_attributes === true,
                    manage_inventory: item.manage_inventory === true,
                    required_shipping_address: item.require_shipping_address === true || item.required_shipping_address === true,
                });
                const selected = Array.isArray(item.attributes)
                    ? item.attributes
                    : Array.isArray(item.storefront_item_attributes)
                        ? item.storefront_item_attributes
                        : [];
                this.selectedAttributes.set(selected);
                this.previewUrl.set(imageUrl);
                this.setStatus('info', '');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load store item.')),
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
    static ɵfac = function StoreItemEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || StoreItemEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: StoreItemEditPage, selectors: [["app-store-item-edit-page"]], viewQuery: function StoreItemEditPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.selectFile = _t.first);
        } }, decls: 95, vars: 35, consts: [["uploadPrompt", ""], ["selectFile", ""], ["template", ""], [1, "platform-page", "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "store-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/store"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-org-account.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image", "store-guide-image"], ["context", "Add Store Items"], [1, "terms-sections-list"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3", 3, "routerLink"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["active", "items", "active", "items", 3, "editor", "storeId"], [1, "tab-content", "flex-auto", "w-lg-auto", "w-md-auto", "w-sm-100", "w-100", "profileSetting-list-Content"], [1, "tab-pane", "fade", "show", "active", "px-lg-3", "px-md-3", "px-sm-0", "px-0"], [1, "profile-settings"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid", "store-web-edit-panel", 3, "formGroup"], [1, "col-lg-12", "col-md-12", "col-sm-12", "col-12"], [1, "data-entries-store-lists", "right-side-form", "mt-sm-0", "mt-0"], [1, "table-top-btns", "d-flex", "justify-content-between", "flex-wrap", "mb-lg-0", "mb-md-0", "mb-sm-3", "mb-3"], [1, "lightBtnText", "boldtext", "py-2", "me-lg-3", "me-md-3", "me-sm-12", "me-0", "mb-2", "px-0"], [1, "tabel-data", "table-preview-box", "pb-3", "mt-lg-0", "mt-md-0", "mt-sm-3", "mt-3", "store-form-card"], [1, "edit-store-form-update"], [1, "form-row", "row", "w-100", "m-0"], [1, "form-group", "mb-2", "col-lg-6", "col-md-6", "col-sm-6", "col-12"], [1, "form-lable-update"], ["formControlName", "name", "placeholder", "Name Of Item", 3, "ngClass"], ["class", "e-error", 4, "ngIf"], [1, "cost-vl-field", "position-relative"], ["format", "c2", "currency", "USD", "formControlName", "price", "placeholder", "Item Price", 3, "decimals", "min", "ngClass"], ["placeholder", "About your store item", "formControlName", "description", 3, "multiline", "ngClass"], ["role", "button", "tabindex", "0", "aria-label", "Upload image", 1, "store-logo-box", "store-upload-box", "position-relative", "text-center", 3, "dragover", "drop", "keydown.enter", "keydown.space", "click"], ["class", "img-fluid uploadFileImgStoreLogo", "alt", "Store item image", 3, "src", 4, "ngIf", "ngIfElse"], ["aria-label", "Delete image", "ejs-button", "", "type", "button", "class", "btn deleteBtnList btn-trash-action-image p-0 platform-image-delete", "title", "Remove image", 3, "keydown", "click", 4, "ngIf"], ["accept", ".jpg,.jpeg,.bmp,.gif,.png", "hidden", "", 3, "selected"], [1, "form-group", "mb-0", "d-flex", "align-items-center", "justify-content-between", "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-lg-center", "align-self-md-start"], [1, "form-lable-update", "mb-0"], ["formControlName", "has_attributes"], ["formControlName", "required_shipping_address"], ["class", "form-group mb-0 d-flex align-items-center justify-content-between col-lg-6 col-md-6 col-sm-6 col-12 align-self-lg-center align-self-md-start", 4, "ngIf"], ["class", "col-lg-12 col-md-12 col-sm-12 col-12", 4, "ngIf"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-lg-nowrap", "flex-wrap", "mt-4"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-lg-3", "me-md-0", "me-sm-0", "me-0", "mb-3", "w-lg-auto", "w-md-auto", "w-50", 3, "click", "disabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", "py-2", "mb-3", "w-lg-auto", "w-md-auto", "w-50", 3, "routerLink"], [1, "container-new", "platform-panel"], [1, "home-config-status", 3, "ngClass"], [1, "e-error"], ["alt", "Store item image", 1, "img-fluid", "uploadFileImgStoreLogo", 3, "src"], ["src", "/assets/home-page-configuration/uploadfile-placeholder.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "uploadFileImgStoreLogo"], ["aria-label", "Delete image", "ejs-button", "", "type", "button", "title", "Remove image", 1, "btn", "deleteBtnList", "btn-trash-action-image", "p-0", "platform-image-delete", 3, "keydown", "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], ["formControlName", "manage_inventory"], [1, "tabel-data", "table-preview-box", "pb-3", "store-form-card"], [1, "form-row"], [1, "form-group", "mb-2"], ["popupHeight", "300px", "placeholder", "Select Attributes", 1, "custom-form-control", 3, "change", "allowFiltering", "zIndex", "fields", "dataSource"], ["class", "tabel-data table-preview-box px-0 py-2", 4, "ngIf"], [1, "tabel-data", "table-preview-box", "px-0", "py-2"], [1, "table-responsive", "table-shield-box"], [3, "dataSource"], ["field", "name", "headerText", "Name", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "100", "textAlign", "Center", "headerTextAlign", "Center"], ["ejs-button", "", "type", "button", "aria-label", "Remove attribute", 3, "click"], [1, "row", "mb-3"], [1, "col"], [1, "col", 3, "change", "checked"], ["placeholder", "Number on hand", 1, "col", 3, "min", "value"], ["placeholder", "Number on hand", 1, "col", 3, "change", "min", "value"]], template: function StoreItemEditPage_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 3)(2, "section", 4)(3, "article", 5)(4, "div", 6)(5, "div", 7)(6, "div", 8)(7, "h1", 9);
            i0.ɵɵtext(8);
            i0.ɵɵelementStart(9, "span", 10);
            i0.ɵɵtext(10, "Item");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 11)(12, "ol", 12)(13, "li", 13)(14, "a", 14);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 13)(17, "a", 15);
            i0.ɵɵtext(18, "Store Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "li", 16);
            i0.ɵɵtext(20);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(21, "div", 7)(22, "div", 17)(23, "div", 18);
            i0.ɵɵelement(24, "img", 19)(25, "app-store-guide", 20);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(26, "section", 21)(27, "article", 22)(28, "div", 23)(29, "div", 24)(30, "div", 25)(31, "a", 26);
            i0.ɵɵtext(32, "Go Back");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵtemplate(33, StoreItemEditPage_p_33_Template, 2, 2, "p", 27);
            i0.ɵɵelementStart(34, "div", 28);
            i0.ɵɵelement(35, "app-store-navigation", 29);
            i0.ɵɵelementStart(36, "section", 30)(37, "section", 31)(38, "div", 32)(39, "div", 33)(40, "div", 6)(41, "div", 34)(42, "div", 35)(43, "div", 24)(44, "div", 36)(45, "a", 37);
            i0.ɵɵtext(46);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(47, "div", 34)(48, "div", 38)(49, "form", 39)(50, "div", 40)(51, "div", 41)(52, "label", 42);
            i0.ɵɵtext(53, "Item Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(54, "ejs-textbox", 43);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(55, StoreItemEditPage_small_55_Template, 2, 0, "small", 44);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(56, "div", 41)(57, "label", 42);
            i0.ɵɵtext(58, "Price");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(59, "div", 45);
            i0.ɵɵelement(60, "ejs-numerictextbox", 46);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(61, StoreItemEditPage_small_61_Template, 2, 0, "small", 44);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(62, "div", 41)(63, "label", 42);
            i0.ɵɵtext(64, "Description");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(65, "ejs-textbox", 47);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(66, StoreItemEditPage_small_66_Template, 2, 0, "small", 44);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(67, "div", 41)(68, "label", 42);
            i0.ɵɵtext(69, "Item Image");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(70, "div", 48);
            i0.ɵɵlistener("dragover", function StoreItemEditPage_Template_div_dragover_70_listener($event) { return $event.preventDefault(); })("drop", function StoreItemEditPage_Template_div_drop_70_listener($event) { return ctx.dropImage($event); })("keydown.enter", function StoreItemEditPage_Template_div_keydown_enter_70_listener() { i0.ɵɵrestoreView(_r1); const selectFile_r3 = i0.ɵɵreference(76); return i0.ɵɵresetView(selectFile_r3.click()); })("keydown.space", function StoreItemEditPage_Template_div_keydown_space_70_listener($event) { i0.ɵɵrestoreView(_r1); const selectFile_r3 = i0.ɵɵreference(76); $event.preventDefault(); return i0.ɵɵresetView(selectFile_r3.click()); })("click", function StoreItemEditPage_Template_div_click_70_listener() { i0.ɵɵrestoreView(_r1); const selectFile_r3 = i0.ɵɵreference(76); return i0.ɵɵresetView(selectFile_r3.click()); });
            i0.ɵɵtemplate(71, StoreItemEditPage_img_71_Template, 1, 1, "img", 49)(72, StoreItemEditPage_ng_template_72_Template, 1, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor)(74, StoreItemEditPage_button_74_Template, 2, 0, "button", 50);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(75, "app-file-picker", 51, 1);
            i0.ɵɵlistener("selected", function StoreItemEditPage_Template_app_file_picker_selected_75_listener($event) { return ctx.clickUpload($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(77, "div", 52)(78, "label", 53);
            i0.ɵɵtext(79, "Has Attribute");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(80, "ejs-switch", 54);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(81, "div", 52)(82, "label", 53);
            i0.ɵɵtext(83, "Shipping Address Required");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(84, "ejs-switch", 55);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(85, StoreItemEditPage_div_85_Template, 4, 0, "div", 56);
            i0.ɵɵelementEnd()()()();
            i0.ɵɵtemplate(86, StoreItemEditPage_div_86_Template, 9, 5, "div", 57);
            i0.ɵɵelementStart(87, "div", 58)(88, "div", 59)(89, "button", 60);
            i0.ɵɵlistener("click", function StoreItemEditPage_Template_button_click_89_listener() { return ctx.saveStoreItem(); });
            i0.ɵɵtext(90, " Save Item ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(91, "button", 61);
            i0.ɵɵtext(92, " Cancel ");
            i0.ɵɵelementEnd()()()()()()()()()()();
            i0.ɵɵelementStart(93, "section", 62);
            i0.ɵɵconditionalCreate(94, StoreItemEditPage_Conditional_94_Template, 2, 0);
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            const uploadPrompt_r14 = i0.ɵɵreference(73);
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.storeItemId ? "Edit Store" : "Add Store", " ");
            i0.ɵɵadvance(12);
            i0.ɵɵtextInterpolate1(" ", ctx.storeItemId ? "Edit Store Item" : "Add Store Item", " ");
            i0.ɵɵadvance(11);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(25, _c1, ctx.storeId));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("editor", true)("storeId", ctx.storeId);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("formGroup", ctx.storeForm);
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate(ctx.storeItemId ? "Edit Store Item" : "Add Store Item");
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(27, _c2, ctx.showFieldError("name")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("name"));
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("decimals", 2)("min", 1)("ngClass", i0.ɵɵpureFunction1(29, _c2, ctx.showFieldError("price")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("price"));
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("multiline", true)("ngClass", i0.ɵɵpureFunction1(31, _c2, ctx.showFieldError("description")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("description"));
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("ngIf", ctx.previewUrl())("ngIfElse", uploadPrompt_r14);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.previewUrl());
            i0.ɵɵadvance(6);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.storeForm.controls.has_attributes.value);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.storeForm.controls.has_attributes.value);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("disabled", ctx.saving() || !ctx.loaded());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(33, _c1, ctx.storeId));
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.storeForm.controls.has_attributes.value ? 94 : -1);
        } }, dependencies: [StoreNavigationComponent,
            StoreGuideComponent,
            AccountWorkspaceHeaderComponent,
            GridModule, i1.GridComponent, i1.ColumnDirective, i1.ColumnsDirective, i1.AggregateColumnDirective, i1.AggregateColumnsDirective, FilePickerComponent,
            ButtonModule, i2.ButtonComponent, DropDownListModule, i3.DropDownListComponent, NgClass,
            NgIf,
            NumericTextBoxModule, i4.NumericTextBoxComponent, ReactiveFormsModule, i5.ɵNgNoValidate, i5.NgControlStatus, i5.NgControlStatusGroup, i5.FormGroupDirective, i5.FormControlName, RouterLink,
            SwitchModule, i2.SwitchComponent, TextBoxModule, i4.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(StoreItemEditPage, [{
        type: Component,
        args: [{ selector: 'app-store-item-edit-page', imports: [
                    StoreNavigationComponent,
                    StoreGuideComponent,
                    AccountWorkspaceHeaderComponent,
                    GridModule,
                    FilePickerComponent,
                    ButtonModule,
                    DropDownListModule,
                    NgClass,
                    NgIf,
                    NumericTextBoxModule,
                    ReactiveFormsModule,
                    RouterLink,
                    SwitchModule,
                    TextBoxModule,
                ], template: "<app-account-workspace-header />\n\n<main\n  class=\"platform-page inside-body-content campaign-admin web-campaign-page web-campaign-edit-page store-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              {{ storeItemId ? 'Edit Store' : 'Add Store' }}\n              <span class=\"light-text\">Item</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/dashboard\">Management Console</a>\n                </li>\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/store\">Store Management</a>\n                </li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  {{ storeItemId ? 'Edit Store Item' : 'Add Store Item' }}\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-org-account.png\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image store-guide-image\"\n              />\n              <app-store-guide context=\"Add Store Items\" />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              [routerLink]=\"['/store/edit', storeId]\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3\"\n              >Go Back</a\n            >\n          </div>\n        </div>\n      </div>\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <app-store-navigation [editor]=\"true\" [storeId]=\"storeId\" active=\"items\" active=\"items\" />\n\n        <section\n          class=\"tab-content flex-auto w-lg-auto w-md-auto w-sm-100 w-100 profileSetting-list-Content\"\n        >\n          <section class=\"tab-pane fade show active px-lg-3 px-md-3 px-sm-0 px-0\">\n            <div class=\"profile-settings\">\n              <div\n                class=\"crm-data-imp-box bg-light p-3 border-solid store-web-edit-panel\"\n                [formGroup]=\"storeForm\"\n              >\n                <div class=\"row\">\n                  <div class=\"col-lg-12 col-md-12 col-sm-12 col-12\">\n                    <div class=\"data-entries-store-lists right-side-form mt-sm-0 mt-0\">\n                      <div class=\"action-buttons-top-table\">\n                        <div\n                          class=\"table-top-btns d-flex justify-content-between flex-wrap mb-lg-0 mb-md-0 mb-sm-3 mb-3\"\n                        >\n                          <a\n                            class=\"lightBtnText boldtext py-2 me-lg-3 me-md-3 me-sm-12 me-0 mb-2 px-0\"\n                            >{{\n                              storeItemId\n                                ? 'Edit Store Item'\n                                : 'Add Store\n                            Item'\n                            }}</a\n                          >\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n\n                  <div class=\"col-lg-12 col-md-12 col-sm-12 col-12\">\n                    <div\n                      class=\"tabel-data table-preview-box pb-3 mt-lg-0 mt-md-0 mt-sm-3 mt-3 store-form-card\"\n                    >\n                      <form class=\"edit-store-form-update\">\n                        <div class=\"form-row row w-100 m-0\">\n                          <div class=\"form-group mb-2 col-lg-6 col-md-6 col-sm-6 col-12\">\n                            <label class=\"form-lable-update\">Item Name</label>\n                            <ejs-textbox\n                              formControlName=\"name\"\n                              placeholder=\"Name Of Item\"\n                              [ngClass]=\"{ 'is-invalid': showFieldError('name') }\"\n                            ></ejs-textbox>\n                            <small class=\"e-error\" *ngIf=\"showFieldError('name')\"\n                              >Item Name is required</small\n                            >\n                          </div>\n                          <div class=\"form-group mb-2 col-lg-6 col-md-6 col-sm-6 col-12\">\n                            <label class=\"form-lable-update\">Price</label>\n                            <div class=\"cost-vl-field position-relative\">\n                              <ejs-numerictextbox\n                                format=\"c2\"\n                                currency=\"USD\"\n                                [decimals]=\"2\"\n                                [min]=\"1\"\n                                formControlName=\"price\"\n                                placeholder=\"Item Price\"\n                                [ngClass]=\"{ 'is-invalid': showFieldError('price') }\"\n                              ></ejs-numerictextbox>\n                              <small class=\"e-error\" *ngIf=\"showFieldError('price')\"\n                                >Price is required</small\n                              >\n                            </div>\n                          </div>\n                          <div class=\"form-group mb-2 col-lg-6 col-md-6 col-sm-6 col-12\">\n                            <label class=\"form-lable-update\">Description</label>\n                            <ejs-textbox\n                              [multiline]=\"true\"\n                              placeholder=\"About your store item\"\n                              formControlName=\"description\"\n                              [ngClass]=\"{ 'is-invalid': showFieldError('description') }\"\n                            ></ejs-textbox>\n                            <small class=\"e-error\" *ngIf=\"showFieldError('description')\"\n                              >Description is required</small\n                            >\n                          </div>\n                          <div class=\"form-group mb-2 col-lg-6 col-md-6 col-sm-6 col-12\">\n                            <label class=\"form-lable-update\">Item Image</label>\n                            <div\n                              class=\"store-logo-box store-upload-box position-relative text-center\"\n                              role=\"button\"\n                              tabindex=\"0\"\n                              aria-label=\"Upload image\"\n                              (dragover)=\"$event.preventDefault()\"\n                              (drop)=\"dropImage($event)\"\n                              (keydown.enter)=\"selectFile.click()\"\n                              (keydown.space)=\"$event.preventDefault(); selectFile.click()\"\n                              (click)=\"selectFile.click()\"\n                            >\n                              <img\n                                *ngIf=\"previewUrl(); else uploadPrompt\"\n                                [src]=\"previewUrl()\"\n                                class=\"img-fluid uploadFileImgStoreLogo\"\n                                alt=\"Store item image\"\n                              />\n                              <ng-template #uploadPrompt>\n                                <img\n                                  src=\"/assets/home-page-configuration/uploadfile-placeholder.png\"\n                                  class=\"img-fluid uploadFileImgStoreLogo\"\n                                  alt=\"\"\n                                  aria-hidden=\"true\"\n                                />\n                              </ng-template>\n                              <button\n                                (keydown)=\"$event.stopPropagation()\"\n                                aria-label=\"Delete image\"\n                                ejs-button\n                                *ngIf=\"previewUrl()\"\n                                type=\"button\"\n                                class=\"btn deleteBtnList btn-trash-action-image p-0 platform-image-delete\"\n                                title=\"Remove image\"\n                                (click)=\"$event.stopPropagation(); removeImage($event)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                            <app-file-picker\n                              #selectFile\n                              accept=\".jpg,.jpeg,.bmp,.gif,.png\"\n                              hidden\n                              (selected)=\"clickUpload($event)\"\n                            ></app-file-picker>\n                          </div>\n                          <div\n                            class=\"form-group mb-0 d-flex align-items-center justify-content-between col-lg-6 col-md-6 col-sm-6 col-12 align-self-lg-center align-self-md-start\"\n                          >\n                            <label class=\"form-lable-update mb-0\">Has Attribute</label>\n                            <ejs-switch formControlName=\"has_attributes\"></ejs-switch>\n                          </div>\n                          <div\n                            class=\"form-group mb-0 d-flex align-items-center justify-content-between col-lg-6 col-md-6 col-sm-6 col-12 align-self-lg-center align-self-md-start\"\n                          >\n                            <label class=\"form-lable-update mb-0\">Shipping Address Required</label>\n                            <ejs-switch formControlName=\"required_shipping_address\"></ejs-switch>\n                          </div>\n                          <div\n                            *ngIf=\"storeForm.controls.has_attributes.value\"\n                            class=\"form-group mb-0 d-flex align-items-center justify-content-between col-lg-6 col-md-6 col-sm-6 col-12 align-self-lg-center align-self-md-start\"\n                          >\n                            <label class=\"form-lable-update mb-0\">Manage Inventory</label>\n                            <ejs-switch formControlName=\"manage_inventory\"></ejs-switch>\n                          </div>\n                        </div>\n                      </form>\n                    </div>\n                  </div>\n\n                  <div\n                    class=\"col-lg-12 col-md-12 col-sm-12 col-12\"\n                    *ngIf=\"storeForm.controls.has_attributes.value\"\n                  >\n                    <div class=\"tabel-data table-preview-box pb-3 store-form-card\">\n                      <div class=\"edit-store-form-update\">\n                        <div class=\"form-row\">\n                          <div class=\"form-group mb-2\">\n                            <label class=\"form-lable-update\">Select Attribute</label>\n                            <ejs-dropdownlist\n                              [allowFiltering]=\"true\"\n                              popupHeight=\"300px\"\n                              [zIndex]=\"1100\"\n                              [fields]=\"attributeFields\"\n                              [dataSource]=\"attributes()\"\n                              class=\"custom-form-control\"\n                              placeholder=\"Select Attributes\"\n                              (change)=\"selectAttribute($event)\"\n                            ></ejs-dropdownlist>\n                          </div>\n                        </div>\n                      </div>\n                      <div\n                        class=\"tabel-data table-preview-box px-0 py-2\"\n                        *ngIf=\"selectedAttributes().length\"\n                      >\n                        <div class=\"table-responsive table-shield-box\">\n                          <ejs-grid [dataSource]=\"attributeGridRows()\"\n                            ><e-columns\n                              ><e-column\n                                field=\"name\"\n                                headerText=\"Name\"\n                                textAlign=\"Left\"\n                                headerTextAlign=\"Left\" /><e-column\n                                headerText=\"Action\"\n                                width=\"100\"\n                                textAlign=\"Center\"\n                                headerTextAlign=\"Center\"\n                                ><ng-template #template let-row\n                                  ><button\n                                    ejs-button\n                                    type=\"button\"\n                                    aria-label=\"Remove attribute\"\n                                    (click)=\"removeAttribute(row.editIndex)\"\n                                  >\n                                    <i\n                                      class=\"bi bi-trash2\"\n                                      aria-hidden=\"true\"\n                                    ></i></button></ng-template></e-column></e-columns\n                          ></ejs-grid>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n\n                  <div class=\"col-lg-6 col-md-6 col-sm-6 col-12\">\n                    <div\n                      class=\"table-top-btns d-flex justify-content-start flex-lg-nowrap flex-wrap mt-4\"\n                    >\n                      <button\n                        ejs-button\n                        type=\"button\"\n                        class=\"btn custom-btn greenBtn py-2 me-lg-3 me-md-0 me-sm-0 me-0 mb-3 w-lg-auto w-md-auto w-50\"\n                        [disabled]=\"saving() || !loaded()\"\n                        (click)=\"saveStoreItem()\"\n                      >\n                        Save Item\n                      </button>\n                      <button\n                        ejs-button\n                        type=\"button\"\n                        class=\"btn custom-btn pinkBtn py-2 mb-3 w-lg-auto w-md-auto w-50\"\n                        [routerLink]=\"['/store/edit', storeId]\"\n                      >\n                        Cancel\n                      </button>\n                    </div>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </section>\n        </section>\n      </div>\n    </article>\n  </section>\n  <section class=\"container-new platform-panel\">\n    @if (storeForm.controls.has_attributes.value) {\n      @for (attribute of selectedAttributes(); track $index; let ai = $index) {\n        <h2>{{ attribute.name }}</h2>\n        @for (\n          field of attribute.fields || attribute.attribute_fields || [];\n          track $index;\n          let fi = $index\n        ) {\n          <div class=\"row mb-3\">\n            <span class=\"col\">{{ field.label }} \u2014 {{ field.description }}</span>\n            <ejs-switch\n              class=\"col\"\n              [checked]=\"field.available === true\"\n              (change)=\"updateAttributeField(ai, fi, 'available', $event.checked)\"\n            />\n            @if (storeForm.controls.manage_inventory.value && selectedAttributes().length === 1) {\n              <ejs-numerictextbox\n                class=\"col\"\n                placeholder=\"Number on hand\"\n                [min]=\"0\"\n                [value]=\"field.number_on_hand || 0\"\n                (change)=\"updateAttributeField(ai, fi, 'number_on_hand', $event.value)\"\n              />\n            }\n          </div>\n        }\n      }\n    }\n  </section>\n</main>\n" }]
    }], null, { selectFile: [{
            type: ViewChild,
            args: ['selectFile']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(StoreItemEditPage, { className: "StoreItemEditPage", filePath: "src/app/features/store/store-item-edit.page.ts", lineNumber: 44 }); })();
function attributeKey(attribute) {
    return stringValue(attribute.storefront_item_attribute_id ??
        attribute.attribute_id ??
        attribute.id ??
        attribute.name);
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
