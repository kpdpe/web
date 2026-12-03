import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgIf } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DatePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { finalize } from 'rxjs';
import { OperationsService } from './operations.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-calendars";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@syncfusion/ej2-angular-inputs";
import * as i5 from "@angular/forms";
function ReferralEditPage_div_34_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 52);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.errorMessage());
} }
export class ReferralEditPage {
    route = inject(ActivatedRoute);
    router = inject(Router);
    operations = inject(OperationsService);
    fb = inject(FormBuilder);
    programId = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "programId" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    errorMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
    today = new Date();
    cycleOptions = [{ text: 'Monthly', value: 'monthly' }];
    optionFields = { text: 'text', value: 'value' };
    form = this.fb.group({
        program_name: ['', Validators.required],
        program_description: ['', Validators.required],
        start_date: [''],
        end_date: [''],
        default_program: [false],
        program_attributes: this.fb.group({
            referrer_percent_discount: [0, [Validators.required, Validators.min(0)]],
            referrer_amount_discount: [0, [Validators.required, Validators.min(0)]],
            referrer_payout_cycle: ['monthly', Validators.required],
            referrer_payout_frequency: [0, [Validators.required, Validators.min(0)]],
            referee_percent_discount: [0, [Validators.required, Validators.min(0)]],
            referee_amount_discount: [0, [Validators.required, Validators.min(0)]],
            referee_payout_cycle: ['monthly', Validators.required],
            referee_payout_frequency: [0, [Validators.required, Validators.min(0)]],
        }),
    });
    ngOnInit() {
        this.programId.set(this.route.snapshot.paramMap.get('programId') ?? '');
        if (this.programId()) {
            this.loading.set(true);
            this.operations
                .getReferralPrograms()
                .pipe(finalize(() => this.loading.set(false)))
                .subscribe({
                next: (programs) => {
                    const program = programs.find((item) => item.program_id === this.programId());
                    if (program)
                        this.form.patchValue(program);
                },
                error: () => this.errorMessage.set('Unable to load referral.'),
            });
        }
    }
    save() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        const request = this.form.getRawValue();
        const action = this.programId()
            ? this.operations.updateReferralProgram(this.programId(), request)
            : this.operations.createReferralProgram(request);
        this.loading.set(true);
        action.pipe(finalize(() => this.loading.set(false))).subscribe({
            next: () => void this.router.navigate(['/operations']),
            error: () => this.errorMessage.set('Unable to save referral.'),
        });
    }
    goBack() {
        void this.router.navigate(['/operations']);
    }
    static ɵfac = function ReferralEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ReferralEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ReferralEditPage, selectors: [["app-referral-edit"]], decls: 102, vars: 19, consts: [[1, "inside-body-content", "campaign-admin", "operations-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "Breadcrumb", 2, "--bs-breadcrumb-divider", "'>'"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/operations"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/management-console/near-real.webp", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "operations-guide-image"], [1, "data-section", "operations-workspace"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", 1, "btn", "lightBtnText", "boldtext", "py-2", "mb-3", "px-0", "me-auto", "align-self-center"], ["ejs-button", "", "type", "button", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3", "align-self-center", 3, "click"], ["class", "alert alert-danger", 4, "ngIf"], [1, "tabel-data", "table-preview-box", "operations-edit-panel"], [1, "edit-store-form-update", 3, "ngSubmit", "formGroup"], [1, "form-row", "row", "w-100", "m-0"], [1, "form-group", "mb-2", "col-lg-6", "col-md-6", "col-sm-12", "col-12"], [1, "form-lable-update"], ["formControlName", "program_name", "placeholder", "Name"], [1, "form-group", "mb-2", "col-lg-6", "col-md-6", "col-sm-12", "col-12", "operations-switch-row"], ["formControlName", "default_program"], [1, "form-group", "mb-2", "col-lg-12", "col-md-12", "col-sm-12", "col-12"], ["formControlName", "program_description", "placeholder", "Description", 3, "multiline"], [1, "form-group", "mb-2", "col-lg-3", "col-md-3", "col-sm-12", "col-12"], ["formControlName", "start_date", "placeholder", "mm/dd/yyyy", 3, "min"], ["formControlName", "end_date", "placeholder", "mm/dd/yyyy", 3, "min"], ["formGroupName", "program_attributes", 1, "operations-referral-attributes"], [1, "operations-section-title"], [1, "form-group", "mb-2"], ["formControlName", "referrer_percent_discount", "format", "n2", 3, "min"], ["formControlName", "referrer_amount_discount", "format", "c2", "currency", "USD", 3, "min"], ["formControlName", "referrer_payout_cycle", 3, "dataSource", "fields"], ["formControlName", "referrer_payout_frequency", "format", "n0", 3, "min"], ["formControlName", "referee_percent_discount", "format", "n2", 3, "min"], ["formControlName", "referee_amount_discount", "format", "c2", "currency", "USD", 3, "min"], ["formControlName", "referee_payout_cycle", 3, "dataSource", "fields"], ["formControlName", "referee_payout_frequency", "format", "n0", 3, "min"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-lg-nowrap", "flex-wrap", "mt-4"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-lg-3", "me-md-0", "me-sm-0", "me-0", "mb-3", 3, "disabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", "py-2", "mb-3", 3, "click"], [1, "alert", "alert-danger"]], template: function ReferralEditPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 0)(2, "section", 1)(3, "article", 2)(4, "div", 3)(5, "div", 4)(6, "div", 5)(7, "h1", 6);
            i0.ɵɵtext(8);
            i0.ɵɵelementStart(9, "span", 7);
            i0.ɵɵtext(10, "Referral");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 8)(12, "ol", 9)(13, "li", 10)(14, "a", 11);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 10)(17, "a", 12);
            i0.ɵɵtext(18, "Referral Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "li", 13);
            i0.ɵɵtext(20);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(21, "div", 4)(22, "div", 14)(23, "div", 15);
            i0.ɵɵelement(24, "img", 16);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(25, "section", 17)(26, "article", 18)(27, "div", 19)(28, "div", 20)(29, "div", 21)(30, "a", 22);
            i0.ɵɵtext(31);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(32, "button", 23);
            i0.ɵɵlistener("click", function ReferralEditPage_Template_button_click_32_listener() { return ctx.goBack(); });
            i0.ɵɵtext(33, " Go Back ");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵtemplate(34, ReferralEditPage_div_34_Template, 2, 1, "div", 24);
            i0.ɵɵelementStart(35, "div", 25)(36, "form", 26);
            i0.ɵɵlistener("ngSubmit", function ReferralEditPage_Template_form_ngSubmit_36_listener() { return ctx.save(); });
            i0.ɵɵelementStart(37, "div", 27)(38, "div", 28)(39, "label", 29);
            i0.ɵɵtext(40, "Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(41, "ejs-textbox", 30);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(42, "div", 31)(43, "label", 29);
            i0.ɵɵtext(44, "Default Program");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(45, "ejs-switch", 32);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(46, "div", 33)(47, "label", 29);
            i0.ɵɵtext(48, "Description");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(49, "ejs-textbox", 34);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(50, "div", 35)(51, "label", 29);
            i0.ɵɵtext(52, "Start Date");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(53, "ejs-datepicker", 36);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(54, "div", 35)(55, "label", 29);
            i0.ɵɵtext(56, "End Date");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(57, "ejs-datepicker", 37);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(58, "div", 38)(59, "div")(60, "h3", 39);
            i0.ɵɵtext(61, "Referrer");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(62, "div", 40)(63, "label", 29);
            i0.ɵɵtext(64, "Percent Discount");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(65, "ejs-numerictextbox", 41);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(66, "div", 40)(67, "label", 29);
            i0.ɵɵtext(68, "Amount Discount");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(69, "ejs-numerictextbox", 42);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(70, "div", 40)(71, "label", 29);
            i0.ɵɵtext(72, "Payout Cycle");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(73, "ejs-dropdownlist", 43);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(74, "div", 40)(75, "label", 29);
            i0.ɵɵtext(76, "Payout Frequency");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(77, "ejs-numerictextbox", 44);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(78, "div")(79, "h3", 39);
            i0.ɵɵtext(80, "Referee");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(81, "div", 40)(82, "label", 29);
            i0.ɵɵtext(83, "Percent Discount");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(84, "ejs-numerictextbox", 45);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(85, "div", 40)(86, "label", 29);
            i0.ɵɵtext(87, "Amount Discount");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(88, "ejs-numerictextbox", 46);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(89, "div", 40)(90, "label", 29);
            i0.ɵɵtext(91, "Payout Cycle");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(92, "ejs-dropdownlist", 47);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(93, "div", 40)(94, "label", 29);
            i0.ɵɵtext(95, "Payout Frequency");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(96, "ejs-numerictextbox", 48);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(97, "div", 49)(98, "button", 50);
            i0.ɵɵtext(99, " Save Referral ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(100, "button", 51);
            i0.ɵɵlistener("click", function ReferralEditPage_Template_button_click_100_listener() { return ctx.goBack(); });
            i0.ɵɵtext(101, " Cancel ");
            i0.ɵɵelementEnd()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.programId() ? "Edit" : "Add", " ");
            i0.ɵɵadvance(12);
            i0.ɵɵtextInterpolate1(" ", ctx.programId() ? "Edit Referral" : "Add Referral", " ");
            i0.ɵɵadvance(11);
            i0.ɵɵtextInterpolate(ctx.programId() ? "Edit Referral" : "Add Referral");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.errorMessage());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(5);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("multiline", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("min", ctx.today);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("min", ctx.today);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("min", 0);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("min", 0);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("dataSource", ctx.cycleOptions)("fields", ctx.optionFields);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("min", 0);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("min", 0);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("min", 0);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("dataSource", ctx.cycleOptions)("fields", ctx.optionFields);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("min", 0);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.loading());
        } }, dependencies: [AccountWorkspaceHeaderComponent,
            ButtonModule, i1.ButtonComponent, DatePickerModule, i2.DatePickerComponent, DropDownListModule, i3.DropDownListComponent, NgIf,
            NumericTextBoxModule, i4.NumericTextBoxComponent, ReactiveFormsModule, i5.ɵNgNoValidate, i5.NgControlStatus, i5.NgControlStatusGroup, i5.FormGroupDirective, i5.FormControlName, i5.FormGroupName, RouterLink,
            SwitchModule, i1.SwitchComponent, TextBoxModule, i4.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ReferralEditPage, [{
        type: Component,
        args: [{ selector: 'app-referral-edit', imports: [
                    AccountWorkspaceHeaderComponent,
                    ButtonModule,
                    DatePickerModule,
                    DropDownListModule,
                    NgIf,
                    NumericTextBoxModule,
                    ReactiveFormsModule,
                    RouterLink,
                    SwitchModule,
                    TextBoxModule,
                ], template: "<app-account-workspace-header />\n\n<main class=\"inside-body-content campaign-admin operations-admin-page\">\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              {{ programId() ? 'Edit' : 'Add' }} <span class=\"light-text\">Referral</span>\n            </h1>\n            <nav aria-label=\"Breadcrumb\" style=\"--bs-breadcrumb-divider: '>'\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n                <li class=\"breadcrumb-item\"><a routerLink=\"/operations\">Referral Management</a></li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  {{ programId() ? 'Edit Referral' : 'Add Referral' }}\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/management-console/near-real.webp\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 operations-guide-image\"\n              />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"data-section operations-workspace\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              class=\"btn lightBtnText boldtext py-2 mb-3 px-0 me-auto align-self-center\"\n              >{{ programId() ? 'Edit Referral' : 'Add Referral' }}</a\n            >\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3 align-self-center\"\n              (click)=\"goBack()\"\n            >\n              Go Back\n            </button>\n          </div>\n        </div>\n      </div>\n      <div *ngIf=\"errorMessage()\" class=\"alert alert-danger\">{{ errorMessage() }}</div>\n      <div class=\"tabel-data table-preview-box operations-edit-panel\">\n        <form class=\"edit-store-form-update\" [formGroup]=\"form\" (ngSubmit)=\"save()\">\n          <div class=\"form-row row w-100 m-0\">\n            <div class=\"form-group mb-2 col-lg-6 col-md-6 col-sm-12 col-12\">\n              <label class=\"form-lable-update\">Name</label>\n              <ejs-textbox formControlName=\"program_name\" placeholder=\"Name\"></ejs-textbox>\n            </div>\n            <div class=\"form-group mb-2 col-lg-6 col-md-6 col-sm-12 col-12 operations-switch-row\">\n              <label class=\"form-lable-update\">Default Program</label>\n              <ejs-switch formControlName=\"default_program\"></ejs-switch>\n            </div>\n            <div class=\"form-group mb-2 col-lg-12 col-md-12 col-sm-12 col-12\">\n              <label class=\"form-lable-update\">Description</label>\n              <ejs-textbox\n                formControlName=\"program_description\"\n                placeholder=\"Description\"\n                [multiline]=\"true\"\n              ></ejs-textbox>\n            </div>\n            <div class=\"form-group mb-2 col-lg-3 col-md-3 col-sm-12 col-12\">\n              <label class=\"form-lable-update\">Start Date</label>\n              <ejs-datepicker\n                formControlName=\"start_date\"\n                placeholder=\"mm/dd/yyyy\"\n                [min]=\"today\"\n              ></ejs-datepicker>\n            </div>\n            <div class=\"form-group mb-2 col-lg-3 col-md-3 col-sm-12 col-12\">\n              <label class=\"form-lable-update\">End Date</label>\n              <ejs-datepicker\n                formControlName=\"end_date\"\n                placeholder=\"mm/dd/yyyy\"\n                [min]=\"today\"\n              ></ejs-datepicker>\n            </div>\n          </div>\n\n          <div class=\"operations-referral-attributes\" formGroupName=\"program_attributes\">\n            <div>\n              <h3 class=\"operations-section-title\">Referrer</h3>\n              <div class=\"form-group mb-2\">\n                <label class=\"form-lable-update\">Percent Discount</label\n                ><ejs-numerictextbox\n                  formControlName=\"referrer_percent_discount\"\n                  [min]=\"0\"\n                  format=\"n2\"\n                ></ejs-numerictextbox>\n              </div>\n              <div class=\"form-group mb-2\">\n                <label class=\"form-lable-update\">Amount Discount</label\n                ><ejs-numerictextbox\n                  formControlName=\"referrer_amount_discount\"\n                  [min]=\"0\"\n                  format=\"c2\"\n                  currency=\"USD\"\n                ></ejs-numerictextbox>\n              </div>\n              <div class=\"form-group mb-2\">\n                <label class=\"form-lable-update\">Payout Cycle</label\n                ><ejs-dropdownlist\n                  formControlName=\"referrer_payout_cycle\"\n                  [dataSource]=\"cycleOptions\"\n                  [fields]=\"optionFields\"\n                ></ejs-dropdownlist>\n              </div>\n              <div class=\"form-group mb-2\">\n                <label class=\"form-lable-update\">Payout Frequency</label\n                ><ejs-numerictextbox\n                  formControlName=\"referrer_payout_frequency\"\n                  [min]=\"0\"\n                  format=\"n0\"\n                ></ejs-numerictextbox>\n              </div>\n            </div>\n            <div>\n              <h3 class=\"operations-section-title\">Referee</h3>\n              <div class=\"form-group mb-2\">\n                <label class=\"form-lable-update\">Percent Discount</label\n                ><ejs-numerictextbox\n                  formControlName=\"referee_percent_discount\"\n                  [min]=\"0\"\n                  format=\"n2\"\n                ></ejs-numerictextbox>\n              </div>\n              <div class=\"form-group mb-2\">\n                <label class=\"form-lable-update\">Amount Discount</label\n                ><ejs-numerictextbox\n                  formControlName=\"referee_amount_discount\"\n                  [min]=\"0\"\n                  format=\"c2\"\n                  currency=\"USD\"\n                ></ejs-numerictextbox>\n              </div>\n              <div class=\"form-group mb-2\">\n                <label class=\"form-lable-update\">Payout Cycle</label\n                ><ejs-dropdownlist\n                  formControlName=\"referee_payout_cycle\"\n                  [dataSource]=\"cycleOptions\"\n                  [fields]=\"optionFields\"\n                ></ejs-dropdownlist>\n              </div>\n              <div class=\"form-group mb-2\">\n                <label class=\"form-lable-update\">Payout Frequency</label\n                ><ejs-numerictextbox\n                  formControlName=\"referee_payout_frequency\"\n                  [min]=\"0\"\n                  format=\"n0\"\n                ></ejs-numerictextbox>\n              </div>\n            </div>\n          </div>\n\n          <div class=\"table-top-btns d-flex justify-content-start flex-lg-nowrap flex-wrap mt-4\">\n            <button\n              ejs-button\n              type=\"submit\"\n              class=\"btn custom-btn greenBtn py-2 me-lg-3 me-md-0 me-sm-0 me-0 mb-3\"\n              [disabled]=\"loading()\"\n            >\n              Save Referral\n            </button>\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"btn custom-btn pinkBtn py-2 mb-3\"\n              (click)=\"goBack()\"\n            >\n              Cancel\n            </button>\n          </div>\n        </form>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ReferralEditPage, { className: "ReferralEditPage", filePath: "src/app/features/operations/referral-edit.page.ts", lineNumber: 30 }); })();
