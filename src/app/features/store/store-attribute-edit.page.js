import { finalize } from 'rxjs';
import { StoreNavigationComponent } from './store-navigation.component';
import { StoreGuideComponent } from './store-guide.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { GridModule } from '@syncfusion/ej2-angular-grids';
import { NgClass, NgIf } from '@angular/common';
import { computed, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { objectFromApi, StoreService } from './store.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-grids";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-inputs";
import * as i4 from "@angular/forms";
const _c0 = a0 => ({ "is-invalid": a0 });
function StoreAttributeEditPage_p_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 44);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function StoreAttributeEditPage_small_48_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 45);
    i0.ɵɵtext(1, "Name is required");
    i0.ɵɵelementEnd();
} }
function StoreAttributeEditPage_small_53_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 45);
    i0.ɵɵtext(1, "Description is required");
    i0.ɵɵelementEnd();
} }
function StoreAttributeEditPage_div_61_ng_template_4_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-textbox", 53);
    i0.ɵɵlistener("change", function StoreAttributeEditPage_div_61_ng_template_4_Template_ejs_textbox_change_0_listener($event) { const field_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.updateField(field_r3.editIndex, "label", $event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const field_r3 = ctx.$implicit;
    i0.ɵɵproperty("value", field_r3.label);
} }
function StoreAttributeEditPage_div_61_ng_template_7_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-textbox", 54);
    i0.ɵɵlistener("change", function StoreAttributeEditPage_div_61_ng_template_7_Template_ejs_textbox_change_0_listener($event) { const field_r5 = i0.ɵɵrestoreView(_r4).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.updateField(field_r5.editIndex, "description", $event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const field_r5 = ctx.$implicit;
    i0.ɵɵproperty("value", field_r5.description);
} }
function StoreAttributeEditPage_div_61_ng_template_10_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-switch", 55);
    i0.ɵɵlistener("change", function StoreAttributeEditPage_div_61_ng_template_10_Template_ejs_switch_change_0_listener($event) { const field_r7 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.updateFieldSwitch(field_r7.editIndex, $event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const field_r7 = ctx.$implicit;
    i0.ɵɵproperty("checked", field_r7.available);
} }
function StoreAttributeEditPage_div_61_ng_template_13_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-numerictextbox", 56);
    i0.ɵɵlistener("change", function StoreAttributeEditPage_div_61_ng_template_13_Template_ejs_numerictextbox_change_0_listener($event) { const field_r9 = i0.ɵɵrestoreView(_r8).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.updateFieldNumber(field_r9.editIndex, $event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const field_r9 = ctx.$implicit;
    i0.ɵɵproperty("min", 0)("decimals", 0)("value", field_r9.number_on_hand);
} }
function StoreAttributeEditPage_div_61_ng_template_16_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 57);
    i0.ɵɵlistener("click", function StoreAttributeEditPage_div_61_ng_template_16_Template_button_click_0_listener() { const field_r11 = i0.ɵɵrestoreView(_r10).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.removeField(field_r11.editIndex)); });
    i0.ɵɵelement(1, "i", 58);
    i0.ɵɵelementEnd();
} }
function StoreAttributeEditPage_div_61_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 46)(1, "ejs-grid", 47)(2, "e-columns")(3, "e-column", 48);
    i0.ɵɵtemplate(4, StoreAttributeEditPage_div_61_ng_template_4_Template, 1, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "e-column", 49);
    i0.ɵɵtemplate(7, StoreAttributeEditPage_div_61_ng_template_7_Template, 1, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "e-column", 50);
    i0.ɵɵtemplate(10, StoreAttributeEditPage_div_61_ng_template_10_Template, 1, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "e-column", 51);
    i0.ɵɵtemplate(13, StoreAttributeEditPage_div_61_ng_template_13_Template, 1, 3, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "e-column", 52);
    i0.ɵɵtemplate(16, StoreAttributeEditPage_div_61_ng_template_16_Template, 2, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.fieldGridRows());
} }
function StoreAttributeEditPage_p_62_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 59);
    i0.ɵɵtext(1, "No fields added.");
    i0.ɵɵelementEnd();
} }
export class StoreAttributeEditPage {
    fieldGridRows = computed(() => this.fields().map((field, editIndex) => ({ ...field, editIndex })), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "fieldGridRows" }] : /* istanbul ignore next */ []));
    fb = inject(FormBuilder);
    sessions = inject(AuthSessionService);
    storeService = inject(StoreService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    fields = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "fields" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    loaded = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loaded" }] : /* istanbul ignore next */ []));
    attributeId = '';
    attributeForm = this.fb.nonNullable.group({
        name: ['', [Validators.required, Validators.pattern(/\S/)]],
        description: ['', [Validators.required, Validators.pattern(/\S/)]],
    });
    ngOnInit() {
        this.attributeId = stringValue(this.route.snapshot.paramMap.get('attributeid'));
        if (this.attributeId) {
            this.loaded.set(false);
            this.loadAttribute();
        }
        else {
            this.addField();
        }
    }
    showFieldError(field) {
        const control = this.attributeForm.controls[field];
        return control.invalid && (control.touched || control.dirty);
    }
    addField() {
        this.fields.set([
            ...this.fields(),
            { label: '', description: '', available: true, number_on_hand: 0 },
        ]);
    }
    removeField(index) {
        this.fields.set(this.fields().filter((_, fieldIndex) => fieldIndex !== index));
    }
    updateField(index, field, event) {
        const value = isSyncfusionValueEvent(event)
            ? stringValue(event.value)
            : event.target instanceof HTMLInputElement
                ? event.target.value
                : '';
        this.fields.set(this.fields().map((item, itemIndex) => itemIndex === index ? { ...item, [field]: value } : item));
    }
    updateFieldSwitch(index, event) {
        this.fields.set(this.fields().map((item, itemIndex) => itemIndex === index ? { ...item, available: event.checked === true } : item));
    }
    updateFieldNumber(index, event) {
        const value = Number(event.value ?? 0);
        this.fields.set(this.fields().map((item, itemIndex) => itemIndex === index
            ? { ...item, number_on_hand: Number.isFinite(value) ? value : 0 }
            : item));
    }
    saveAttribute() {
        if (this.saving() || !this.loaded())
            return;
        if (this.attributeForm.invalid) {
            this.attributeForm.markAllAsTouched();
            return;
        }
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        if (this.fields().some((field) => !field.label.trim() || !field.description.trim())) {
            this.setStatus('error', 'Every attribute field requires a label and description.');
            return;
        }
        const value = this.attributeForm.getRawValue();
        const request = {
            storefront_item_attribute_id: this.attributeId || undefined,
            name: value.name,
            description: value.description,
            attribute_fields: this.fields().map((field) => ({
                label: field.label,
                name: field.label,
                description: field.description,
                available: field.available,
                number_on_hand: field.number_on_hand,
            })),
        };
        const request$ = this.attributeId
            ? this.storeService.updateOrganizationStoreAttribute(organizationId, this.attributeId, request)
            : this.storeService.saveOrganizationStoreAttribute(organizationId, request);
        this.saving.set(true);
        request$.pipe(finalize(() => this.saving.set(false))).subscribe({
            next: () => {
                this.setStatus('success', this.attributeId ? 'Attribute updated successfully.' : 'Attribute saved successfully.');
                void this.router.navigate(['/store/attributes']);
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to save attribute.')),
        });
    }
    loadAttribute() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            return;
        }
        this.setStatus('info', 'Loading attribute...');
        this.storeService
            .getOrganizationStoreAttributeDetails(organizationId, this.attributeId)
            .subscribe({
            next: (response) => {
                const attribute = objectFromApi(response, 'attribute', 'storeItemAttribute');
                if (!attribute.name) {
                    this.setStatus('error', 'Details were not returned. Please return to the list.');
                    return;
                }
                this.loaded.set(true);
                this.attributeForm.patchValue({
                    name: stringValue(attribute.name),
                    description: stringValue(attribute.description),
                });
                const fields = (attribute.attribute_fields ?? attribute.fields ?? []).map((field) => ({
                    label: stringValue(field.label ?? field.name),
                    description: stringValue(field.description),
                    available: field.available !== false,
                    number_on_hand: Number(field.number_on_hand ?? 0),
                }));
                this.fields.set(fields.length
                    ? fields
                    : [{ label: '', description: '', available: true, number_on_hand: 0 }]);
                this.setStatus('info', '');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load attribute.')),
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
    static ɵfac = function StoreAttributeEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || StoreAttributeEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: StoreAttributeEditPage, selectors: [["app-store-attribute-edit-page"]], decls: 63, vars: 14, consts: [["template", ""], [1, "platform-page", "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "store-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/store"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-org-account.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image", "store-guide-image"], ["context", "Item Attributes"], [1, "terms-sections-list"], [1, "container-new"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "profile-settings"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid"], [1, "data-entries-store-lists", "right-side-form"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], [1, "lightBtnText", "boldtext", "py-2", "me-auto", "mb-3", "px-0"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3", 3, "click"], [1, "col-lg-6", "col-md-6", "col-sm-12", "col-12"], [1, "tabel-data", "table-preview-box", "pb-3", 3, "formGroup"], [1, "form-group", "mb-3"], [1, "form-lable-update"], ["formControlName", "name", "placeholder", "Name", 3, "ngClass"], ["class", "e-error", 4, "ngIf"], ["rows", "5", "formControlName", "description", "placeholder", "Description", 3, "multiline", "ngClass"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-lg-3", "me-md-0", "me-sm-0", "me-0", "mb-3", "w-lg-auto", "w-md-auto", "w-100", 3, "click", "disabled"], ["ejs-button", "", "type", "button", "routerLink", "/store/attributes", 1, "btn", "custom-btn", "pinkBtn", "py-2", "mb-3", "w-lg-auto", "w-md-auto", "w-100"], [1, "tabel-data", "table-preview-box"], ["class", "table-responsive table-shield-box", 4, "ngIf"], ["class", "store-empty-note", 4, "ngIf"], [1, "home-config-status", 3, "ngClass"], [1, "e-error"], [1, "table-responsive", "table-shield-box"], [3, "dataSource"], ["headerText", "Label", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Description", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Available", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "# on hand", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "100", "textAlign", "Center", "headerTextAlign", "Center"], ["placeholder", "Label", 3, "change", "value"], ["placeholder", "Description", 3, "change", "value"], [3, "change", "checked"], ["format", "n0", 3, "change", "min", "decimals", "value"], ["ejs-button", "", "type", "button", "aria-label", "Remove field", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], [1, "store-empty-note"]], template: function StoreAttributeEditPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 1)(2, "section", 2)(3, "article", 3)(4, "div", 4)(5, "div", 5)(6, "div", 6)(7, "h1", 7);
            i0.ɵɵtext(8, " Store ");
            i0.ɵɵelementStart(9, "span", 8);
            i0.ɵɵtext(10, "Attribute");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 9)(12, "ol", 10)(13, "li", 11)(14, "a", 12);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 11)(17, "a", 13);
            i0.ɵɵtext(18, "Store Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "li", 14);
            i0.ɵɵtext(20, "Attribute Detail");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(21, "div", 5)(22, "div", 15)(23, "div", 16);
            i0.ɵɵelement(24, "img", 17)(25, "app-store-guide", 18);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(26, "section", 19)(27, "article", 20);
            i0.ɵɵtemplate(28, StoreAttributeEditPage_p_28_Template, 2, 2, "p", 21);
            i0.ɵɵelementStart(29, "div", 22);
            i0.ɵɵelement(30, "app-store-navigation");
            i0.ɵɵelementStart(31, "section", 23)(32, "div", 24)(33, "div", 25)(34, "div", 26)(35, "div", 27)(36, "div", 28)(37, "a", 29);
            i0.ɵɵtext(38, "Attribute Detail");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(39, "button", 30);
            i0.ɵɵlistener("click", function StoreAttributeEditPage_Template_button_click_39_listener() { return ctx.addField(); });
            i0.ɵɵtext(40, " Add Field ");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(41, "div", 4)(42, "div", 31)(43, "div", 32)(44, "div", 33)(45, "label", 34);
            i0.ɵɵtext(46, "Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(47, "ejs-textbox", 35);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(48, StoreAttributeEditPage_small_48_Template, 2, 0, "small", 36);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(49, "div", 33)(50, "label", 34);
            i0.ɵɵtext(51, "Description");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(52, "ejs-textbox", 37);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(53, StoreAttributeEditPage_small_53_Template, 2, 0, "small", 36);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(54, "div", 38)(55, "button", 39);
            i0.ɵɵlistener("click", function StoreAttributeEditPage_Template_button_click_55_listener() { return ctx.saveAttribute(); });
            i0.ɵɵtext(56, " Save Attribute ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(57, "button", 40);
            i0.ɵɵtext(58, " Cancel ");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(59, "div", 31)(60, "div", 41);
            i0.ɵɵtemplate(61, StoreAttributeEditPage_div_61_Template, 18, 1, "div", 42)(62, StoreAttributeEditPage_p_62_Template, 2, 0, "p", 43);
            i0.ɵɵelementEnd()()()()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(28);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(15);
            i0.ɵɵproperty("formGroup", ctx.attributeForm);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(10, _c0, ctx.showFieldError("name")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("name"));
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("multiline", true)("ngClass", i0.ɵɵpureFunction1(12, _c0, ctx.showFieldError("description")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("description"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.saving() || !ctx.loaded());
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("ngIf", ctx.fields().length);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.fields().length);
        } }, dependencies: [StoreNavigationComponent,
            StoreGuideComponent,
            AccountWorkspaceHeaderComponent,
            GridModule, i1.GridComponent, i1.ColumnDirective, i1.ColumnsDirective, i1.AggregateColumnDirective, i1.AggregateColumnsDirective, ButtonModule, i2.ButtonComponent, NgClass,
            NgIf,
            NumericTextBoxModule, i3.NumericTextBoxComponent, ReactiveFormsModule, i4.NgControlStatus, i4.NgControlStatusGroup, i4.FormGroupDirective, i4.FormControlName, RouterLink,
            SwitchModule, i2.SwitchComponent, TextBoxModule, i3.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(StoreAttributeEditPage, [{
        type: Component,
        args: [{ selector: 'app-store-attribute-edit-page', imports: [
                    StoreNavigationComponent,
                    StoreGuideComponent,
                    AccountWorkspaceHeaderComponent,
                    GridModule,
                    ButtonModule,
                    NgClass,
                    NgIf,
                    NumericTextBoxModule,
                    ReactiveFormsModule,
                    RouterLink,
                    SwitchModule,
                    TextBoxModule,
                ], template: "<app-account-workspace-header />\n\n<main\n  class=\"platform-page inside-body-content campaign-admin web-campaign-page web-campaign-edit-page store-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              Store <span class=\"light-text\">Attribute</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/dashboard\">Management Console</a>\n                </li>\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/store\">Store Management</a>\n                </li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">Attribute Detail</li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-org-account.png\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image store-guide-image\"\n              />\n              <app-store-guide context=\"Item Attributes\" />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list\">\n    <article class=\"container-new\">\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <app-store-navigation />\n\n        <section class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"profile-settings\">\n            <div class=\"crm-data-imp-box bg-light p-3 border-solid\">\n              <div class=\"data-entries-store-lists right-side-form\">\n                <div class=\"action-buttons-top-table\">\n                  <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n                    <a class=\"lightBtnText boldtext py-2 me-auto mb-3 px-0\">Attribute Detail</a>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3\"\n                      (click)=\"addField()\"\n                    >\n                      Add Field\n                    </button>\n                  </div>\n                </div>\n              </div>\n              <div class=\"row\">\n                <div class=\"col-lg-6 col-md-6 col-sm-12 col-12\">\n                  <div class=\"tabel-data table-preview-box pb-3\" [formGroup]=\"attributeForm\">\n                    <div class=\"form-group mb-3\">\n                      <label class=\"form-lable-update\">Name</label>\n                      <ejs-textbox\n                        formControlName=\"name\"\n                        placeholder=\"Name\"\n                        [ngClass]=\"{ 'is-invalid': showFieldError('name') }\"\n                      ></ejs-textbox>\n                      <small class=\"e-error\" *ngIf=\"showFieldError('name')\">Name is required</small>\n                    </div>\n                    <div class=\"form-group mb-3\">\n                      <label class=\"form-lable-update\">Description</label>\n                      <ejs-textbox\n                        [multiline]=\"true\"\n                        rows=\"5\"\n                        formControlName=\"description\"\n                        placeholder=\"Description\"\n                        [ngClass]=\"{ 'is-invalid': showFieldError('description') }\"\n                      ></ejs-textbox>\n                      <small class=\"e-error\" *ngIf=\"showFieldError('description')\"\n                        >Description is required</small\n                      >\n                    </div>\n                    <div\n                      class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4\"\n                    >\n                      <button\n                        ejs-button\n                        type=\"button\"\n                        class=\"btn custom-btn greenBtn py-2 me-lg-3 me-md-0 me-sm-0 me-0 mb-3 w-lg-auto w-md-auto w-100\"\n                        [disabled]=\"saving() || !loaded()\"\n                        (click)=\"saveAttribute()\"\n                      >\n                        Save Attribute\n                      </button>\n                      <button\n                        ejs-button\n                        type=\"button\"\n                        class=\"btn custom-btn pinkBtn py-2 mb-3 w-lg-auto w-md-auto w-100\"\n                        routerLink=\"/store/attributes\"\n                      >\n                        Cancel\n                      </button>\n                    </div>\n                  </div>\n                </div>\n                <div class=\"col-lg-6 col-md-6 col-sm-12 col-12\">\n                  <div class=\"tabel-data table-preview-box\">\n                    <div class=\"table-responsive table-shield-box\" *ngIf=\"fields().length\">\n                      <ejs-grid [dataSource]=\"fieldGridRows()\"\n                        ><e-columns\n                          ><e-column headerText=\"Label\" textAlign=\"Left\" headerTextAlign=\"Left\"\n                            ><ng-template #template let-field\n                              ><ejs-textbox\n                                [value]=\"field.label\"\n                                placeholder=\"Label\"\n                                (change)=\"\n                                  updateField(field.editIndex, 'label', $event)\n                                \" /></ng-template></e-column\n                          ><e-column\n                            headerText=\"Description\"\n                            textAlign=\"Left\"\n                            headerTextAlign=\"Left\"\n                            ><ng-template #template let-field\n                              ><ejs-textbox\n                                [value]=\"field.description\"\n                                placeholder=\"Description\"\n                                (change)=\"\n                                  updateField(field.editIndex, 'description', $event)\n                                \" /></ng-template></e-column\n                          ><e-column headerText=\"Available\" textAlign=\"Left\" headerTextAlign=\"Left\"\n                            ><ng-template #template let-field\n                              ><ejs-switch\n                                [checked]=\"field.available\"\n                                (change)=\"\n                                  updateFieldSwitch(field.editIndex, $event)\n                                \" /></ng-template></e-column\n                          ><e-column headerText=\"# on hand\" textAlign=\"Left\" headerTextAlign=\"Left\"\n                            ><ng-template #template let-field\n                              ><ejs-numerictextbox\n                                [min]=\"0\"\n                                [decimals]=\"0\"\n                                format=\"n0\"\n                                [value]=\"field.number_on_hand\"\n                                (change)=\"\n                                  updateFieldNumber(field.editIndex, $event)\n                                \" /></ng-template></e-column\n                          ><e-column\n                            headerText=\"Action\"\n                            width=\"100\"\n                            textAlign=\"Center\"\n                            headerTextAlign=\"Center\"\n                            ><ng-template #template let-field\n                              ><button\n                                ejs-button\n                                type=\"button\"\n                                aria-label=\"Remove field\"\n                                (click)=\"removeField(field.editIndex)\"\n                              >\n                                <i\n                                  class=\"bi bi-trash2\"\n                                  aria-hidden=\"true\"\n                                ></i></button></ng-template></e-column></e-columns\n                      ></ejs-grid>\n                    </div>\n                    <p *ngIf=\"!fields().length\" class=\"store-empty-note\">No fields added.</p>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </div>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(StoreAttributeEditPage, { className: "StoreAttributeEditPage", filePath: "src/app/features/store/store-attribute-edit.page.ts", lineNumber: 42 }); })();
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
        if (record['message']) {
            return stringValue(record['message']);
        }
    }
    return fallback;
}
function isSyncfusionValueEvent(event) {
    return 'value' in event;
}
