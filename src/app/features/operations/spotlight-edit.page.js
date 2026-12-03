import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgIf } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { finalize } from 'rxjs';
import { OperationsService, flattenSpotlights } from './operations.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-dropdowns";
import * as i3 from "@angular/forms";
import * as i4 from "@syncfusion/ej2-angular-inputs";
function SpotlightEditPage_div_34_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 36);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.errorMessage());
} }
function SpotlightEditPage_div_46_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 37)(1, "label", 29);
    i0.ɵɵtext(2, "Headline Message");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-textbox", 38);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵcontrol();
} }
export class SpotlightEditPage {
    route = inject(ActivatedRoute);
    router = inject(Router);
    operations = inject(OperationsService);
    fb = inject(FormBuilder);
    spotlightId = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "spotlightId" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    errorMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
    typeFields = { text: 'name', value: 'id' };
    typeOptions = [
        { name: 'Campaign', id: 'cause' },
        { name: 'Headline', id: 'headline' },
        { name: 'Organization', id: 'organization' },
    ];
    form = this.fb.group({
        type: ['cause'],
        campaign_id: ['', Validators.required],
        headline_message: [''],
    });
    ngOnInit() {
        this.spotlightId.set(this.route.snapshot.paramMap.get('spotlightId') ?? '');
        if (this.spotlightId()) {
            this.loading.set(true);
            this.operations
                .getSpotlights()
                .pipe(finalize(() => this.loading.set(false)))
                .subscribe({
                next: (response) => {
                    const item = flattenSpotlights(response).find((spotlight) => spotlight.spotlight_item_id === this.spotlightId());
                    if (item)
                        this.form.patchValue(item);
                },
                error: () => this.errorMessage.set('Unable to load spotlight item.'),
            });
        }
    }
    onTypeChange() {
        this.form.patchValue({ campaign_id: '', headline_message: '' });
    }
    save() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        const request = this.form.getRawValue();
        const action = this.spotlightId()
            ? this.operations.updateSpotlight(this.spotlightId(), request)
            : this.operations.createSpotlight(request);
        this.loading.set(true);
        action.pipe(finalize(() => this.loading.set(false))).subscribe({
            next: () => void this.router.navigate(['/operations']),
            error: () => this.errorMessage.set('Unable to save spotlight item.'),
        });
    }
    goBack() {
        void this.router.navigate(['/operations']);
    }
    static ɵfac = function SpotlightEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SpotlightEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SpotlightEditPage, selectors: [["app-spotlight-edit"]], decls: 52, vars: 9, consts: [[1, "inside-body-content", "campaign-admin", "operations-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "Breadcrumb", 2, "--bs-breadcrumb-divider", "'>'"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/operations"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/management-console/white.webp", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "operations-guide-image"], [1, "data-section", "operations-workspace"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], [1, "sub-title", "mb-lg-0", "mb-md-0", "mb-sm-2", "h5", "mb-2", "me-auto", "align-self-center"], ["ejs-button", "", "type", "button", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "mb-3", "align-self-center", 3, "click"], ["class", "alert alert-danger", 4, "ngIf"], [1, "tabel-data", "table-preview-box", "operations-edit-panel", "shortFormDisplay"], [1, "edit-store-form-update", 3, "ngSubmit", "formGroup"], [1, "form-row", "row", "w-100", "m-0"], [1, "form-group", "mb-3", "col-lg-6", "col-md-6", "col-sm-12", "col-12"], [1, "form-lable-update"], ["formControlName", "type", 3, "change", "dataSource", "fields"], ["formControlName", "campaign_id", "placeholder", "Enter a ID"], ["class", "form-group mb-3 col-lg-12 col-md-12 col-sm-12 col-12", 4, "ngIf"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-lg-nowrap", "flex-wrap", "mt-lg-3", "mt-md-3", "mt-sm-3", "mt-0", "mb-lg-0", "mb-md-0", "mb-sm-4", "mb-4"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-lg-3", "me-md-0", "me-sm-0", "me-0", "mb-3", 3, "disabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", "py-2", "mb-3", 3, "click"], [1, "alert", "alert-danger"], [1, "form-group", "mb-3", "col-lg-12", "col-md-12", "col-sm-12", "col-12"], ["formControlName", "headline_message", "placeholder", "Write a Message", 3, "multiline"]], template: function SpotlightEditPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 0)(2, "section", 1)(3, "article", 2)(4, "div", 3)(5, "div", 4)(6, "div", 5)(7, "h1", 6);
            i0.ɵɵtext(8);
            i0.ɵɵelementStart(9, "span", 7);
            i0.ɵɵtext(10, "Spotlight Item");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 8)(12, "ol", 9)(13, "li", 10)(14, "a", 11);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 10)(17, "a", 12);
            i0.ɵɵtext(18, "Spotlight Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "li", 13);
            i0.ɵɵtext(20);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(21, "div", 4)(22, "div", 14)(23, "div", 15);
            i0.ɵɵelement(24, "img", 16);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(25, "section", 17)(26, "article", 18)(27, "div", 19)(28, "div", 20)(29, "div", 21)(30, "p", 22);
            i0.ɵɵtext(31);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(32, "button", 23);
            i0.ɵɵlistener("click", function SpotlightEditPage_Template_button_click_32_listener() { return ctx.goBack(); });
            i0.ɵɵtext(33, " Go Back ");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵtemplate(34, SpotlightEditPage_div_34_Template, 2, 1, "div", 24);
            i0.ɵɵelementStart(35, "div", 25)(36, "form", 26);
            i0.ɵɵlistener("ngSubmit", function SpotlightEditPage_Template_form_ngSubmit_36_listener() { return ctx.save(); });
            i0.ɵɵelementStart(37, "div", 27)(38, "div", 28)(39, "label", 29);
            i0.ɵɵtext(40, "Type");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(41, "ejs-dropdownlist", 30);
            i0.ɵɵlistener("change", function SpotlightEditPage_Template_ejs_dropdownlist_change_41_listener() { return ctx.onTypeChange(); });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(42, "div", 28)(43, "label", 29);
            i0.ɵɵtext(44, "ID");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(45, "ejs-textbox", 31);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(46, SpotlightEditPage_div_46_Template, 4, 1, "div", 32);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(47, "div", 33)(48, "button", 34);
            i0.ɵɵtext(49, " Save Spotlight Item ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(50, "button", 35);
            i0.ɵɵlistener("click", function SpotlightEditPage_Template_button_click_50_listener() { return ctx.goBack(); });
            i0.ɵɵtext(51, " Cancel ");
            i0.ɵɵelementEnd()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.spotlightId() ? "Edit" : "Add", " ");
            i0.ɵɵadvance(12);
            i0.ɵɵtextInterpolate1(" ", ctx.spotlightId() ? "Edit Spotlight Item" : "Add Spotlight Item", " ");
            i0.ɵɵadvance(11);
            i0.ɵɵtextInterpolate1(" ", ctx.spotlightId() ? "Edit Spotlight Item" : "Add Spotlight Item", " ");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.errorMessage());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("dataSource", ctx.typeOptions)("fields", ctx.typeFields);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.form.controls.type.value === "headline");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.loading());
        } }, dependencies: [AccountWorkspaceHeaderComponent,
            ButtonModule, i1.ButtonComponent, DropDownListModule, i2.DropDownListComponent, NgIf,
            ReactiveFormsModule, i3.ɵNgNoValidate, i3.NgControlStatus, i3.NgControlStatusGroup, i3.FormGroupDirective, i3.FormControlName, RouterLink,
            TextBoxModule, i4.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SpotlightEditPage, [{
        type: Component,
        args: [{ selector: 'app-spotlight-edit', imports: [
                    AccountWorkspaceHeaderComponent,
                    ButtonModule,
                    DropDownListModule,
                    NgIf,
                    ReactiveFormsModule,
                    RouterLink,
                    TextBoxModule,
                ], template: "<app-account-workspace-header />\n\n<main class=\"inside-body-content campaign-admin operations-admin-page\">\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              {{ spotlightId() ? 'Edit' : 'Add' }} <span class=\"light-text\">Spotlight Item</span>\n            </h1>\n            <nav aria-label=\"Breadcrumb\" style=\"--bs-breadcrumb-divider: '>'\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/operations\">Spotlight Management</a>\n                </li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  {{ spotlightId() ? 'Edit Spotlight Item' : 'Add Spotlight Item' }}\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/management-console/white.webp\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 operations-guide-image\"\n              />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"data-section operations-workspace\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <p class=\"sub-title mb-lg-0 mb-md-0 mb-sm-2 h5 mb-2 me-auto align-self-center\">\n              {{ spotlightId() ? 'Edit Spotlight Item' : 'Add Spotlight Item' }}\n            </p>\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 mb-3 align-self-center\"\n              (click)=\"goBack()\"\n            >\n              Go Back\n            </button>\n          </div>\n        </div>\n      </div>\n      <div *ngIf=\"errorMessage()\" class=\"alert alert-danger\">{{ errorMessage() }}</div>\n      <div class=\"tabel-data table-preview-box operations-edit-panel shortFormDisplay\">\n        <form class=\"edit-store-form-update\" [formGroup]=\"form\" (ngSubmit)=\"save()\">\n          <div class=\"form-row row w-100 m-0\">\n            <div class=\"form-group mb-3 col-lg-6 col-md-6 col-sm-12 col-12\">\n              <label class=\"form-lable-update\">Type</label>\n              <ejs-dropdownlist\n                formControlName=\"type\"\n                [dataSource]=\"typeOptions\"\n                [fields]=\"typeFields\"\n                (change)=\"onTypeChange()\"\n              ></ejs-dropdownlist>\n            </div>\n            <div class=\"form-group mb-3 col-lg-6 col-md-6 col-sm-12 col-12\">\n              <label class=\"form-lable-update\">ID</label>\n              <ejs-textbox formControlName=\"campaign_id\" placeholder=\"Enter a ID\"></ejs-textbox>\n            </div>\n            <div\n              class=\"form-group mb-3 col-lg-12 col-md-12 col-sm-12 col-12\"\n              *ngIf=\"form.controls.type.value === 'headline'\"\n            >\n              <label class=\"form-lable-update\">Headline Message</label>\n              <ejs-textbox\n                formControlName=\"headline_message\"\n                placeholder=\"Write a Message\"\n                [multiline]=\"true\"\n              ></ejs-textbox>\n            </div>\n          </div>\n          <div\n            class=\"table-top-btns d-flex justify-content-start flex-lg-nowrap flex-wrap mt-lg-3 mt-md-3 mt-sm-3 mt-0 mb-lg-0 mb-md-0 mb-sm-4 mb-4\"\n          >\n            <button\n              ejs-button\n              type=\"submit\"\n              class=\"btn custom-btn greenBtn py-2 me-lg-3 me-md-0 me-sm-0 me-0 mb-3\"\n              [disabled]=\"loading()\"\n            >\n              Save Spotlight Item\n            </button>\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"btn custom-btn pinkBtn py-2 mb-3\"\n              (click)=\"goBack()\"\n            >\n              Cancel\n            </button>\n          </div>\n        </form>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SpotlightEditPage, { className: "SpotlightEditPage", filePath: "src/app/features/operations/spotlight-edit.page.ts", lineNumber: 26 }); })();
