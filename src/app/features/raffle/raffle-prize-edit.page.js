import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { NgClass, NgIf } from '@angular/common';
import { Component, ViewChild, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { objectFromApi, RaffleService } from './raffle.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-inputs";
import * as i3 from "@angular/forms";
const _c0 = ["selectFile"];
const _c1 = a0 => ["/raffle", a0, "prizes"];
const _c2 = a0 => ["/raffle/edit", a0];
const _c3 = a0 => ["/raffle/drawing", a0];
const _c4 = a0 => ["/raffle/winners", a0];
const _c5 = a0 => ({ "is-invalid": a0 });
function RafflePrizeEditPage_p_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 53);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r1.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.statusMessage(), " ");
} }
function RafflePrizeEditPage_small_59_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 54);
    i0.ɵɵtext(1, "Name is required");
    i0.ɵɵelementEnd();
} }
function RafflePrizeEditPage_small_64_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 54);
    i0.ɵɵtext(1, "Description is required");
    i0.ɵɵelementEnd();
} }
function RafflePrizeEditPage_img_86_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 55);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("src", ctx_r1.previewUrl(), i0.ɵɵsanitizeUrl);
} }
function RafflePrizeEditPage_ng_template_87_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 56);
} }
function RafflePrizeEditPage_button_89_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 57);
    i0.ɵɵlistener("keydown", function RafflePrizeEditPage_button_89_Template_button_keydown_0_listener($event) { return $event.stopPropagation(); })("click", function RafflePrizeEditPage_button_89_Template_button_click_0_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r1.removeImage($event)); });
    i0.ɵɵelement(1, "i", 58);
    i0.ɵɵelementEnd();
} }
export class RafflePrizeEditPage {
    selectFile;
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
    previewUrl = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "previewUrl" }] : /* istanbul ignore next */ []));
    raffleId = '';
    prizeId = '';
    uploadedImage = '';
    deleteImage = false;
    prizeForm = this.fb.nonNullable.group({
        name: ['', [Validators.required]],
        description: ['', [Validators.required]],
        sponsored_by: [''],
        disclaimer: [''],
        prize_value: [0, [Validators.required, Validators.min(0)]],
        quantity: [1, [Validators.required, Validators.min(1)]],
        image_url: [''],
        video_url: [''],
    });
    ngOnInit() {
        this.raffleId = stringValue(this.route.snapshot.paramMap.get('raffleid'));
        this.prizeId = stringValue(this.route.snapshot.paramMap.get('raffleprizeid'));
        if (this.prizeId) {
            this.loadPrize();
        }
    }
    showFieldError(field) {
        const control = this.prizeForm.controls[field];
        return control.invalid && (control.touched || control.dirty);
    }
    clickUpload(file) {
        if (!file) {
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            const result = stringValue(reader.result);
            this.previewUrl.set(result);
            this.uploadedImage = result.includes(',') ? result.split(',')[1] : result;
            this.deleteImage = false;
        };
        reader.readAsDataURL(file);
    }
    removeImage(event) {
        event?.stopPropagation();
        this.uploadedImage = '';
        this.previewUrl.set('');
        this.prizeForm.patchValue({ image_url: '' });
        this.deleteImage = true;
        this.selectFile?.clear();
    }
    savePrize() {
        if (this.saving())
            return;
        if (this.prizeForm.invalid) {
            this.prizeForm.markAllAsTouched();
            return;
        }
        const organizationId = this.organizationId();
        if (!organizationId || !this.raffleId) {
            this.setStatus('error', 'No raffle context is available.');
            return;
        }
        if (!this.previewUrl()) {
            this.setStatus('error', 'Upload an image for this prize before saving.');
            return;
        }
        const value = this.prizeForm.getRawValue();
        const request = {
            raffle_prize: {
                name: value.name.trim(),
                description: value.description.trim(),
                sponsored_by: value.sponsored_by.trim(),
                disclaimer: value.disclaimer.trim(),
                prize_value: value.prize_value,
                quantity: value.quantity,
                video_url: value.video_url.trim(),
                image: this.uploadedImage || null,
            },
            ...(this.sessions.session()?.accountType.toLowerCase() === 'staff'
                ? { owner_account_id: organizationId }
                : {}),
        };
        this.saving.set(true);
        const request$ = this.prizeId
            ? this.raffleService.updateOrganizationRafflePrize(organizationId, this.raffleId, this.prizeId, request)
            : this.raffleService.saveOrganizationRafflePrize(organizationId, this.raffleId, request);
        request$.subscribe({
            next: () => {
                this.saving.set(false);
                this.setStatus('success', this.prizeId ? 'Raffle prize updated successfully.' : 'Raffle prize saved successfully.');
                void this.router.navigate(['/raffle', this.raffleId, 'prizes']);
            },
            error: (error) => {
                this.saving.set(false);
                this.setStatus('error', errorMessage(error, 'Unable to save raffle prize.'));
            },
        });
    }
    loadPrize() {
        const organizationId = this.organizationId();
        if (!organizationId || !this.raffleId) {
            this.setStatus('error', 'No raffle context is available.');
            return;
        }
        this.raffleService
            .getOrganizationRafflePrizeDetails(organizationId, this.raffleId, this.prizeId)
            .subscribe({
            next: (response) => {
                const prize = objectFromApi(response, 'rafflePrize', 'prize');
                const imageUrl = stringValue(prize.image_url ?? prize.image_uri ?? prize.image);
                this.prizeForm.patchValue({
                    name: stringValue(prize.name),
                    description: stringValue(prize.description),
                    sponsored_by: stringValue(prize.sponsored_by),
                    disclaimer: stringValue(prize.disclaimer),
                    prize_value: numberValue(prize.prize_value),
                    quantity: numberValue(prize.quantity),
                    image_url: imageUrl,
                    video_url: stringValue(prize.video_url),
                });
                this.previewUrl.set(imageUrl);
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load raffle prize.')),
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
    static ɵfac = function RafflePrizeEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || RafflePrizeEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: RafflePrizeEditPage, selectors: [["app-raffle-prize-edit-page"]], viewQuery: function RafflePrizeEditPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.selectFile = _t.first);
        } }, decls: 101, vars: 33, consts: [["uploadPrompt", ""], ["selectFile", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "raffle-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/raffle"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "terms-sections-list", "pt-4"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "mb-3", 3, "routerLink"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], [1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "raffle-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "routerLink"], ["src", "/assets/images/new-ui-image/general-information.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", "active"], ["src", "/assets/images/new-ui-image/trophy.png", "alt", "", "aria-hidden", "true"], ["src", "/assets/images/new-ui-image/drawing.png", "alt", "", "aria-hidden", "true"], ["src", "/assets/images/new-ui-image/winners.png", "alt", "", "aria-hidden", "true"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "profile-settings"], [1, "tabel-data", "table-preview-box", "raffle-form-card", 3, "formGroup"], [1, "edit-store-form-update"], [1, "form-row", "row", "w-100", "m-0"], [1, "col-lg-6", "col-md-6", "col-sm-12", "col-12"], [1, "form-group", "mb-2"], [1, "form-lable-update"], ["formControlName", "name", "placeholder", "Name", 3, "ngClass"], ["class", "e-error", 4, "ngIf"], ["formControlName", "description", "placeholder", "Description", 3, "multiline", "ngClass"], ["formControlName", "sponsored_by", "placeholder", "Sponsored By"], ["formControlName", "disclaimer", "placeholder", "Disclaimer", 3, "multiline"], ["format", "c2", "currency", "USD", "decimals", "2", "min", "0", "formControlName", "prize_value"], ["min", "0", "format", "###", "decimals", "0", "formControlName", "quantity", "placeholder", "Quantity"], [1, "store-logo-box", "store-upload-box", "position-relative", "text-center", 3, "click"], ["class", "img-fluid uploadFileImgStoreLogo", "alt", "Prize image", 3, "src", 4, "ngIf", "ngIfElse"], ["aria-label", "Delete image", "ejs-button", "", "type", "button", "class", "btn deleteBtnList btn-trash-action-image p-0 platform-image-delete", "title", "Remove image", 3, "keydown", "click", 4, "ngIf"], ["accept", ".jpg,.jpeg,.bmp,.gif,.png", "hidden", "", 3, "selected"], ["formControlName", "video_url", "placeholder", "Paste Your Youtube Video Link"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4", "col-sm-12"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-2", 3, "click", "disabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", "py-2", 3, "routerLink"], [1, "home-config-status", 3, "ngClass"], [1, "e-error"], ["alt", "Prize image", 1, "img-fluid", "uploadFileImgStoreLogo", 3, "src"], ["src", "/assets/home-page-configuration/uploadfile-placeholder.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "uploadFileImgStoreLogo"], ["aria-label", "Delete image", "ejs-button", "", "type", "button", "title", "Remove image", 1, "btn", "deleteBtnList", "btn-trash-action-image", "p-0", "platform-image-delete", 3, "keydown", "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"]], template: function RafflePrizeEditPage_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 2)(2, "section", 3)(3, "article", 4)(4, "div", 5)(5, "h1", 6);
            i0.ɵɵtext(6);
            i0.ɵɵelementStart(7, "span", 7);
            i0.ɵɵtext(8, "Raffle Prize");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(9, "nav", 8)(10, "ol", 9)(11, "li", 10)(12, "a", 11);
            i0.ɵɵtext(13, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(14, "li", 10)(15, "a", 12);
            i0.ɵɵtext(16, "Raffle Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(17, "li", 13);
            i0.ɵɵtext(18);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(19, "section", 14)(20, "article", 15)(21, "div", 16)(22, "div", 17)(23, "div", 18)(24, "a", 19);
            i0.ɵɵtext(25, "Go Back");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵtemplate(26, RafflePrizeEditPage_p_26_Template, 2, 2, "p", 20);
            i0.ɵɵelementStart(27, "div", 21)(28, "aside", 22)(29, "div", 23);
            i0.ɵɵtext(30, "Raffle");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(31, "button", 24);
            i0.ɵɵelement(32, "img", 25);
            i0.ɵɵelementStart(33, "span");
            i0.ɵɵtext(34, "Information");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(35, "button", 26);
            i0.ɵɵelement(36, "img", 27);
            i0.ɵɵelementStart(37, "span");
            i0.ɵɵtext(38, "Raffle Prizes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(39, "button", 24);
            i0.ɵɵelement(40, "img", 28);
            i0.ɵɵelementStart(41, "span");
            i0.ɵɵtext(42, "Raffle Drawing");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(43, "div", 23);
            i0.ɵɵtext(44, "Activity");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(45, "button", 24);
            i0.ɵɵelement(46, "img", 29);
            i0.ɵɵelementStart(47, "span");
            i0.ɵɵtext(48, "Raffle Winners");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(49, "section", 30)(50, "div", 31)(51, "div", 32)(52, "form", 33)(53, "div", 34)(54, "div", 35)(55, "div", 36)(56, "label", 37);
            i0.ɵɵtext(57, "Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(58, "ejs-textbox", 38);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(59, RafflePrizeEditPage_small_59_Template, 2, 0, "small", 39);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(60, "div", 36)(61, "label", 37);
            i0.ɵɵtext(62, "Description");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(63, "ejs-textbox", 40);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(64, RafflePrizeEditPage_small_64_Template, 2, 0, "small", 39);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(65, "div", 36)(66, "label", 37);
            i0.ɵɵtext(67, "Sponsored By");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(68, "ejs-textbox", 41);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(69, "div", 36)(70, "label", 37);
            i0.ɵɵtext(71, "Disclaimer");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(72, "ejs-textbox", 42);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(73, "div", 35)(74, "div", 36)(75, "label", 37);
            i0.ɵɵtext(76, "Prize Value");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(77, "ejs-numerictextbox", 43);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(78, "div", 36)(79, "label", 37);
            i0.ɵɵtext(80, "Quantity");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(81, "ejs-numerictextbox", 44);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(82, "div", 36)(83, "label", 37);
            i0.ɵɵtext(84, "Prize Image");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(85, "div", 45);
            i0.ɵɵlistener("click", function RafflePrizeEditPage_Template_div_click_85_listener() { i0.ɵɵrestoreView(_r1); const selectFile_r3 = i0.ɵɵreference(91); return i0.ɵɵresetView(selectFile_r3.click()); });
            i0.ɵɵtemplate(86, RafflePrizeEditPage_img_86_Template, 1, 1, "img", 46)(87, RafflePrizeEditPage_ng_template_87_Template, 1, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor)(89, RafflePrizeEditPage_button_89_Template, 2, 0, "button", 47);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(90, "app-file-picker", 48, 1);
            i0.ɵɵlistener("selected", function RafflePrizeEditPage_Template_app_file_picker_selected_90_listener($event) { return ctx.clickUpload($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(92, "div", 36)(93, "label", 37);
            i0.ɵɵtext(94, "Video Link");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(95, "ejs-textbox", 49);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(96, "div", 50)(97, "button", 51);
            i0.ɵɵlistener("click", function RafflePrizeEditPage_Template_button_click_97_listener() { return ctx.savePrize(); });
            i0.ɵɵtext(98, " Save Raffle Prize ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(99, "button", 52);
            i0.ɵɵtext(100, " Cancel ");
            i0.ɵɵelementEnd()()()()()()()()()()();
        } if (rf & 2) {
            const uploadPrompt_r5 = i0.ɵɵreference(88);
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" ", ctx.prizeId ? "Edit" : "Add", " ");
            i0.ɵɵadvance(12);
            i0.ɵɵtextInterpolate1(" ", ctx.prizeId ? "Edit Raffle Prize" : "Add Raffle Prize", " ");
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(19, _c1, ctx.raffleId));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(21, _c2, ctx.raffleId));
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(23, _c3, ctx.raffleId));
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(25, _c4, ctx.raffleId));
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("formGroup", ctx.prizeForm);
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(27, _c5, ctx.showFieldError("name")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("name"));
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("multiline", true)("ngClass", i0.ɵɵpureFunction1(29, _c5, ctx.showFieldError("description")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("description"));
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("multiline", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(5);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("ngIf", ctx.previewUrl())("ngIfElse", uploadPrompt_r5);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.previewUrl());
            i0.ɵɵadvance(6);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.saving());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(31, _c1, ctx.raffleId));
        } }, dependencies: [AccountWorkspaceHeaderComponent,
            FilePickerComponent,
            ButtonModule, i1.ButtonComponent, NgClass,
            NgIf,
            NumericTextBoxModule, i2.NumericTextBoxComponent, ReactiveFormsModule, i3.ɵNgNoValidate, i3.NgControlStatus, i3.NgControlStatusGroup, i3.FormGroupDirective, i3.FormControlName, RouterLink,
            TextBoxModule, i2.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(RafflePrizeEditPage, [{
        type: Component,
        args: [{ selector: 'app-raffle-prize-edit-page', imports: [
                    AccountWorkspaceHeaderComponent,
                    FilePickerComponent,
                    ButtonModule,
                    NgClass,
                    NgIf,
                    NumericTextBoxModule,
                    ReactiveFormsModule,
                    RouterLink,
                    TextBoxModule,
                ], template: "<app-account-workspace-header />\n\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page web-campaign-edit-page raffle-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"features-content position-relative\">\n        <h1 class=\"banner-title mb-4 text-white\">\n          {{ prizeId ? 'Edit' : 'Add' }} <span class=\"light-text\">Raffle Prize</span>\n        </h1>\n        <nav aria-label=\"breadcrumb\">\n          <ol class=\"breadcrumb breadcrumb-header\">\n            <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n            <li class=\"breadcrumb-item\"><a routerLink=\"/raffle\">Raffle Management</a></li>\n            <li class=\"breadcrumb-item active\" aria-current=\"page\">\n              {{ prizeId ? 'Edit Raffle Prize' : 'Add Raffle Prize' }}\n            </li>\n          </ol>\n        </nav>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list pt-4\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              [routerLink]=\"['/raffle', raffleId, 'prizes']\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 mb-3\"\n              >Go Back</a\n            >\n          </div>\n        </div>\n      </div>\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu raffle-sidebar\"\n        >\n          <div class=\"web-menu-section-heading\">Raffle</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [routerLink]=\"['/raffle/edit', raffleId]\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/general-information.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Information</span>\n          </button>\n          <button ejs-button type=\"button\" class=\"web-campaign-menu-item active\">\n            <img src=\"/assets/images/new-ui-image/trophy.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Raffle Prizes</span\n            >\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [routerLink]=\"['/raffle/drawing', raffleId]\"\n          >\n            <img src=\"/assets/images/new-ui-image/drawing.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Raffle Drawing</span\n            >\n          </button>\n          <div class=\"web-menu-section-heading\">Activity</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [routerLink]=\"['/raffle/winners', raffleId]\"\n          >\n            <img src=\"/assets/images/new-ui-image/winners.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Raffle Winners</span\n            >\n          </button>\n        </aside>\n        <section class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"profile-settings\">\n            <div class=\"tabel-data table-preview-box raffle-form-card\" [formGroup]=\"prizeForm\">\n              <form class=\"edit-store-form-update\">\n                <div class=\"form-row row w-100 m-0\">\n                  <div class=\"col-lg-6 col-md-6 col-sm-12 col-12\">\n                    <div class=\"form-group mb-2\">\n                      <label class=\"form-lable-update\">Name</label>\n                      <ejs-textbox\n                        formControlName=\"name\"\n                        placeholder=\"Name\"\n                        [ngClass]=\"{ 'is-invalid': showFieldError('name') }\"\n                      ></ejs-textbox>\n                      <small class=\"e-error\" *ngIf=\"showFieldError('name')\">Name is required</small>\n                    </div>\n                    <div class=\"form-group mb-2\">\n                      <label class=\"form-lable-update\">Description</label>\n                      <ejs-textbox\n                        [multiline]=\"true\"\n                        formControlName=\"description\"\n                        placeholder=\"Description\"\n                        [ngClass]=\"{ 'is-invalid': showFieldError('description') }\"\n                      ></ejs-textbox>\n                      <small class=\"e-error\" *ngIf=\"showFieldError('description')\"\n                        >Description is required</small\n                      >\n                    </div>\n                    <div class=\"form-group mb-2\">\n                      <label class=\"form-lable-update\">Sponsored By</label>\n                      <ejs-textbox\n                        formControlName=\"sponsored_by\"\n                        placeholder=\"Sponsored By\"\n                      ></ejs-textbox>\n                    </div>\n                    <div class=\"form-group mb-2\">\n                      <label class=\"form-lable-update\">Disclaimer</label>\n                      <ejs-textbox\n                        [multiline]=\"true\"\n                        formControlName=\"disclaimer\"\n                        placeholder=\"Disclaimer\"\n                      ></ejs-textbox>\n                    </div>\n                  </div>\n                  <div class=\"col-lg-6 col-md-6 col-sm-12 col-12\">\n                    <div class=\"form-group mb-2\">\n                      <label class=\"form-lable-update\">Prize Value</label>\n                      <ejs-numerictextbox\n                        format=\"c2\"\n                        currency=\"USD\"\n                        decimals=\"2\"\n                        min=\"0\"\n                        formControlName=\"prize_value\"\n                      ></ejs-numerictextbox>\n                    </div>\n                    <div class=\"form-group mb-2\">\n                      <label class=\"form-lable-update\">Quantity</label>\n                      <ejs-numerictextbox\n                        min=\"0\"\n                        format=\"###\"\n                        decimals=\"0\"\n                        formControlName=\"quantity\"\n                        placeholder=\"Quantity\"\n                      ></ejs-numerictextbox>\n                    </div>\n                    <div class=\"form-group mb-2\">\n                      <label class=\"form-lable-update\">Prize Image</label>\n                      <div\n                        class=\"store-logo-box store-upload-box position-relative text-center\"\n                        (click)=\"selectFile.click()\"\n                      >\n                        <img\n                          *ngIf=\"previewUrl(); else uploadPrompt\"\n                          [src]=\"previewUrl()\"\n                          class=\"img-fluid uploadFileImgStoreLogo\"\n                          alt=\"Prize image\"\n                        />\n                        <ng-template #uploadPrompt>\n                          <img\n                            src=\"/assets/home-page-configuration/uploadfile-placeholder.png\"\n                            class=\"img-fluid uploadFileImgStoreLogo\"\n                            alt=\"\"\n                            aria-hidden=\"true\"\n                          />\n                        </ng-template>\n                        <button\n                          (keydown)=\"$event.stopPropagation()\"\n                          aria-label=\"Delete image\"\n                          ejs-button\n                          *ngIf=\"previewUrl()\"\n                          type=\"button\"\n                          class=\"btn deleteBtnList btn-trash-action-image p-0 platform-image-delete\"\n                          title=\"Remove image\"\n                          (click)=\"$event.stopPropagation(); removeImage($event)\"\n                        >\n                          <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                        </button>\n                      </div>\n                      <app-file-picker\n                        #selectFile\n                        accept=\".jpg,.jpeg,.bmp,.gif,.png\"\n                        hidden\n                        (selected)=\"clickUpload($event)\"\n                      ></app-file-picker>\n                    </div>\n                    <div class=\"form-group mb-2\">\n                      <label class=\"form-lable-update\">Video Link</label>\n                      <ejs-textbox\n                        formControlName=\"video_url\"\n                        placeholder=\"Paste Your Youtube Video Link\"\n                      ></ejs-textbox>\n                    </div>\n                  </div>\n                  <div\n                    class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4 col-sm-12\"\n                  >\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn greenBtn py-2 me-2\"\n                      [disabled]=\"saving()\"\n                      (click)=\"savePrize()\"\n                    >\n                      Save Raffle Prize\n                    </button>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn pinkBtn py-2\"\n                      [routerLink]=\"['/raffle', raffleId, 'prizes']\"\n                    >\n                      Cancel\n                    </button>\n                  </div>\n                </div>\n              </form>\n            </div>\n          </div>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, { selectFile: [{
            type: ViewChild,
            args: ['selectFile']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(RafflePrizeEditPage, { className: "RafflePrizeEditPage", filePath: "src/app/features/raffle/raffle-prize-edit.page.ts", lineNumber: 29 }); })();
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
