import { RegistrationAdditionalInfoComponent } from '../../shared/registration-additional-info/registration-additional-info.component';
import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { NgClass, NgIf } from '@angular/common';
import { Component, ViewChild, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, RadioButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DateTimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CampaignService } from '../campaign/campaign.service';
import { objectFromApi, RaffleService } from './raffle.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-calendars";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@syncfusion/ej2-angular-inputs";
import * as i5 from "@angular/forms";
const _c0 = ["selectFile"];
const _c1 = a0 => ({ "is-invalid": a0 });
const _c2 = a0 => ["/raffle", a0, "prizes"];
const _c3 = a0 => ["/raffle/drawing", a0];
const _c4 = a0 => ["/raffle/winners", a0];
function RaffleEditPage_a_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 79);
    i0.ɵɵtext(1, "Raffle Prizes");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c2, ctx_r1.raffleId));
} }
function RaffleEditPage_p_36_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 80);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r1.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.statusMessage(), " ");
} }
function RaffleEditPage_button_45_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "button", 81);
    i0.ɵɵelement(1, "img", 82);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3, "Raffle Prizes");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c2, ctx_r1.raffleId));
} }
function RaffleEditPage_button_46_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "button", 81);
    i0.ɵɵelement(1, "img", 83);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3, "Raffle Drawing");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c3, ctx_r1.raffleId));
} }
function RaffleEditPage_div_47_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 31);
    i0.ɵɵtext(1, "Activity");
    i0.ɵɵelementEnd();
} }
function RaffleEditPage_button_48_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "button", 81);
    i0.ɵɵelement(1, "img", 84);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3, "Raffle Winners");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c4, ctx_r1.raffleId));
} }
function RaffleEditPage_small_70_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 85);
    i0.ɵɵtext(1, "Name is required");
    i0.ɵɵelementEnd();
} }
function RaffleEditPage_small_94_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 85);
    i0.ɵɵtext(1, "Description/Rules are required");
    i0.ɵɵelementEnd();
} }
function RaffleEditPage_img_104_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 86);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("src", ctx_r1.previewUrl(), i0.ɵɵsanitizeUrl);
} }
function RaffleEditPage_ng_template_105_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 87);
} }
function RaffleEditPage_button_107_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 88);
    i0.ɵɵlistener("keydown", function RaffleEditPage_button_107_Template_button_keydown_0_listener($event) { return $event.stopPropagation(); })("click", function RaffleEditPage_button_107_Template_button_click_0_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r1.removeImage($event)); });
    i0.ɵɵelement(1, "i", 89);
    i0.ɵɵelementEnd();
} }
function RaffleEditPage_div_114_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 68)(1, "label", 69);
    i0.ɵɵtext(2, "Make available on Web Page");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-switch", 90);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
} }
function RaffleEditPage_section_127_ng_container_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 46)(2, "label", 47);
    i0.ɵɵtext(3, "Location Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "ejs-textbox", 93);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 46)(6, "label", 47);
    i0.ɵɵtext(7, "Address Line 1");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(8, "ejs-textbox", 94);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "div", 46)(10, "label", 47);
    i0.ɵɵtext(11, "Address Line 2");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(12, "ejs-textbox", 95);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "div", 96)(14, "label", 47);
    i0.ɵɵtext(15, "State");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(16, "ejs-textbox", 97);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "div", 98)(18, "label", 47);
    i0.ɵɵtext(19, "City");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(20, "ejs-textbox", 99);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "div", 96)(22, "label", 47);
    i0.ɵɵtext(23, "Zip Code");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(24, "ejs-textbox", 100);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
} }
function RaffleEditPage_section_127_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 91)(1, "h2");
    i0.ɵɵtext(2, "Location");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 5);
    i0.ɵɵtemplate(4, RaffleEditPage_section_127_ng_container_4_Template, 25, 0, "ng-container", 92);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngIf", ctx_r1.raffleForm.controls.requires_location.value);
} }
export class RaffleEditPage {
    selectFile;
    fb = inject(FormBuilder);
    sessions = inject(AuthSessionService);
    raffleService = inject(RaffleService);
    campaignService = inject(CampaignService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    campaigns = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "campaigns" }] : /* istanbul ignore next */ []));
    campaignFields = { text: 'name', value: 'campaign_id' };
    previewUrl = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "previewUrl" }] : /* istanbul ignore next */ []));
    raffleId = '';
    uploadedImage = '';
    deleteImage = false;
    raffleForm = this.fb.nonNullable.group({
        name: ['', [Validators.required]],
        campaign_id: [''],
        event_datetime: [null, [Validators.required]],
        drawing_datetime: [null, [Validators.required]],
        drawing_level: ['event'],
        price: [0, [Validators.required, Validators.min(0)]],
        video_url: [''],
        description: ['', [Validators.required]],
        image_url: [''],
        open: [false],
        required_additional_info: [false],
        do_physically: [false],
        requires_location: [false],
        location_name: [''],
        street_1: [''],
        street_2: [''],
        state: [''],
        city: [''],
        postal_code: [''],
    });
    ngOnInit() {
        this.raffleId = stringValue(this.route.snapshot.paramMap.get('raffleid'));
        this.loadCampaigns();
        if (this.raffleId) {
            this.loadRaffle();
        }
    }
    showFieldError(field) {
        const control = this.raffleForm.controls[field];
        return control.invalid && (control.touched || control.dirty);
    }
    clickUpload(file) {
        if (!file) {
            return;
        }
        const reader = new FileReader();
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
        this.raffleForm.patchValue({ image_url: '' });
        this.deleteImage = true;
        this.selectFile?.clear();
    }
    saveRaffle() {
        if (this.saving())
            return;
        if (this.raffleForm.invalid) {
            this.raffleForm.markAllAsTouched();
            return;
        }
        const session = this.sessions.session();
        const organizationId = stringValue(organizationIdFor(session));
        if (!session || !organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        const value = this.raffleForm.getRawValue();
        const request = {
            ...(session.accountType.toLowerCase() === 'staff'
                ? { owner_account_id: organizationId }
                : {}),
            ...(this.raffleId ? { event_id: this.raffleId } : {}),
            name: value.name,
            campaign_id: value.campaign_id || undefined,
            event_datetime: value.event_datetime,
            drawing_datetime: value.drawing_datetime,
            drawing_level: value.drawing_level,
            price: value.price,
            video_url: value.video_url,
            description: value.description,
            base64_image: this.uploadedImage.includes(',')
                ? this.uploadedImage.split(',')[1]
                : this.uploadedImage || null,
            image_url: value.image_url || undefined,
            delete_image: this.deleteImage,
            require_additional_info: value.required_additional_info,
            open: value.open,
            do_physically: value.do_physically,
            requires_location: value.requires_location,
            location_name: value.location_name,
            location: {
                street_1: value.street_1,
                street_2: value.street_2,
                state: value.state,
                city: value.city,
                postal_code: value.postal_code,
            },
        };
        this.saving.set(true);
        const request$ = this.raffleId
            ? this.raffleService.updateOrganizationRaffle(organizationId, this.raffleId, request)
            : this.raffleService.saveOrganizationRaffle(organizationId, request);
        request$.subscribe({
            next: () => {
                this.saving.set(false);
                this.setStatus('success', this.raffleId ? 'Raffle updated successfully.' : 'Raffle saved successfully.');
                void this.router.navigate(['/raffle']);
            },
            error: (error) => {
                this.saving.set(false);
                this.setStatus('error', errorMessage(error, 'Unable to save raffle.'));
            },
        });
    }
    loadCampaigns() {
        const organizationId = stringValue(organizationIdFor(this.sessions.session()));
        if (!organizationId) {
            return;
        }
        this.campaignService.getCampaigns(organizationId).subscribe({
            next: (response) => this.campaigns.set(Array.isArray(response) ? response : []),
            error: () => undefined,
        });
    }
    loadRaffle() {
        const organizationId = stringValue(organizationIdFor(this.sessions.session()));
        if (!organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        this.setStatus('info', 'Loading raffle...');
        this.raffleService.getOrganizationRaffleDetails(organizationId, this.raffleId).subscribe({
            next: (response) => {
                const raffle = objectFromApi(response, 'raffle', 'event');
                const imageUrl = stringValue(raffle.image_url ?? raffle.image_uri ?? raffle.image);
                const location = raffle.location ?? {};
                this.raffleForm.patchValue({
                    name: stringValue(raffle.name),
                    campaign_id: stringValue(raffle.campaign_id),
                    event_datetime: dateValue(raffle.event_datetime),
                    drawing_datetime: dateValue(raffle.drawing_datetime),
                    drawing_level: stringValue(raffle.drawing_level) || 'event',
                    price: numberValue(raffle.price),
                    video_url: stringValue(raffle.video_url),
                    description: stringValue(raffle.description),
                    image_url: imageUrl,
                    open: raffle.open === true,
                    required_additional_info: raffle.require_additional_info === true,
                    do_physically: raffle.do_physically === true,
                    requires_location: raffle.requires_location === true,
                    location_name: stringValue(raffle.location_name),
                    street_1: stringValue(location.street_1),
                    street_2: stringValue(location.street_2),
                    state: stringValue(location.state),
                    city: stringValue(location.city),
                    postal_code: stringValue(location.postal_code),
                });
                this.previewUrl.set(imageUrl);
                this.setStatus('info', '');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load raffle.')),
        });
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    static ɵfac = function RaffleEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || RaffleEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: RaffleEditPage, selectors: [["app-raffle-edit-page"]], viewQuery: function RaffleEditPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.selectFile = _t.first);
        } }, decls: 134, vars: 33, consts: [["uploadPrompt", ""], ["selectFile", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "raffle-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/raffle"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-raffle.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image", "raffle-guide-image"], ["module", "raffle"], [1, "terms-sections-list", "pb-0", "pt-4"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/raffle", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3", "align-self-center"], ["ejs-button", "", "class", "btn custom-btn addstoreBtn py-2 mb-3 align-self-center", 3, "routerLink", 4, "ngIf"], [1, "terms-sections-list", "pt-3"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["aria-label", "Raffle sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "raffle-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", "active"], ["src", "/assets/images/new-ui-image/general-information.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", "class", "web-campaign-menu-item", 3, "routerLink", 4, "ngIf"], ["class", "web-menu-section-heading", 4, "ngIf"], ["ejs-button", "", "type", "button", "routerLink", "/raffle/promocodes", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/coupon.png", "alt", "", "aria-hidden", "true"], [1, "tab-content", "flex-auto", "w-lg-auto", "w-md-auto", "w-sm-100", "w-100", "profileSetting-list-Content"], [1, "tab-pane", "fade", "show", "active", "px-lg-3", "px-md-3", "px-sm-0", "px-0"], [1, "profile-settings"], [1, "tabel-data", "table-preview-box", "raffle-form-card", 3, "formGroup"], [1, "edit-store-form-update"], [1, "form-row", "row", "w-100", "m-0", "channel-information-form-row"], [1, "platform-information-grid", "channel-information-grid"], ["aria-label", "Raffle Details", 1, "platform-information-section", "platform-information-details"], [1, "form-group", "mb-2", "col-sm-12"], [1, "form-lable-update"], ["formControlName", "name", "placeholder", "Name", 3, "ngClass"], ["class", "e-error", 4, "ngIf"], ["formControlName", "campaign_id", "placeholder", "Select Campaign", "popupHeight", "300px", 1, "custom-form-control", 3, "fields", "dataSource", "zIndex", "allowFiltering"], [1, "form-group", "mb-2", "col-sm-6"], ["formControlName", "event_datetime", "placeholder", "Select Event Date Time", 3, "step"], ["formControlName", "drawing_datetime", "placeholder", "Select Draw Date Time", 3, "step"], ["format", "c2", "currency", "USD", "decimals", "2", "min", "0", "formControlName", "price", "placeholder", "Ticket Price"], [1, "form-group", "mb-2", "col-sm-12", "raffle-radio-row"], ["label", "Event Level Ticketing", "name", "drawing_level", "value", "event", "formControlName", "drawing_level"], ["label", "Prize Level Ticketing", "name", "drawing_level", "value", "prize", "formControlName", "drawing_level"], [1, "form-group", "mb-2", "col-sm-12", "platform-information-description"], ["formControlName", "description", "placeholder", "Description/Rules", 3, "multiline", "ngClass"], [1, "platform-information-column"], ["aria-label", "Media & Visibility", 1, "platform-information-section"], [1, "store-logo-box", "store-upload-box", "position-relative", "text-center", 3, "click"], ["class", "img-fluid uploadFileImgStoreLogo", "alt", "Logo", 3, "src", 4, "ngIf", "ngIfElse"], ["aria-label", "Delete image", "ejs-button", "", "type", "button", "class", "btn deleteBtnList btn-trash-action-image p-0 platform-image-delete", "title", "Remove image", 3, "keydown", "click", 4, "ngIf"], ["accept", ".jpg,.jpeg,.bmp,.gif,.png", "hidden", "", 3, "selected"], ["formControlName", "video_url", "placeholder", "Paste Your Youtube Video Link"], ["class", "form-group mb-2 col-sm-12 d-flex align-items-center justify-content-between", 4, "ngIf"], [1, "form-group", "mb-2", "col-sm-12", "d-flex", "align-items-center", "justify-content-between"], [1, "form-lable-update", "mb-0"], ["formControlName", "do_physically"], ["formControlName", "requires_location"], ["for", "raffle-additional-info", 1, "form-lable-update", "mb-0"], ["id", "raffle-additional-info", "formControlName", "required_additional_info"], ["class", "platform-information-section", "aria-label", "Location", 4, "ngIf"], ["source", "raffle", 3, "hidden", "enabled", "moduleId"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4", "col-sm-12"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-2", 3, "click", "disabled"], ["ejs-button", "", "type", "button", "routerLink", "/raffle", 1, "btn", "custom-btn", "pinkBtn", "py-2"], ["ejs-button", "", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3", "align-self-center", 3, "routerLink"], [1, "home-config-status", 3, "ngClass"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "routerLink"], ["src", "/assets/images/new-ui-image/trophy.png", "alt", "", "aria-hidden", "true"], ["src", "/assets/images/new-ui-image/drawing.png", "alt", "", "aria-hidden", "true"], ["src", "/assets/images/new-ui-image/winners.png", "alt", "", "aria-hidden", "true"], [1, "e-error"], ["alt", "Logo", 1, "img-fluid", "uploadFileImgStoreLogo", 3, "src"], ["src", "/assets/home-page-configuration/uploadfile-placeholder.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "uploadFileImgStoreLogo"], ["aria-label", "Delete image", "ejs-button", "", "type", "button", "title", "Remove image", 1, "btn", "deleteBtnList", "btn-trash-action-image", "p-0", "platform-image-delete", 3, "keydown", "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], ["formControlName", "open"], ["aria-label", "Location", 1, "platform-information-section"], [4, "ngIf"], ["formControlName", "location_name", "placeholder", "Location Name"], ["formControlName", "street_1", "placeholder", "Address Line 1"], ["formControlName", "street_2", "placeholder", "Address Line 2"], [1, "form-group", "mb-2", "col-sm-4", "address-locality-field"], ["formControlName", "state", "placeholder", "State"], [1, "form-group", "mb-2", "col-sm-4", "address-locality-field", "address-locality-field--city"], ["formControlName", "city", "placeholder", "City"], ["formControlName", "postal_code", "placeholder", "Zip Code"]], template: function RaffleEditPage_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 2)(2, "section", 3)(3, "article", 4)(4, "div", 5)(5, "div", 6)(6, "div", 7)(7, "h1", 8);
            i0.ɵɵtext(8);
            i0.ɵɵelementStart(9, "span", 9);
            i0.ɵɵtext(10, "Raffle");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 10)(12, "ol", 11)(13, "li", 12)(14, "a", 13);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 12)(17, "a", 14);
            i0.ɵɵtext(18, "Raffle Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "li", 15);
            i0.ɵɵtext(20);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(21, "div", 6)(22, "div", 16)(23, "div", 17);
            i0.ɵɵelement(24, "img", 18)(25, "app-module-guide", 19);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(26, "section", 20)(27, "article", 21)(28, "div", 22)(29, "div", 23)(30, "div", 24)(31, "a", 25);
            i0.ɵɵtext(32, "Go Back");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(33, RaffleEditPage_a_33_Template, 2, 3, "a", 26);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(34, "section", 27)(35, "article", 21);
            i0.ɵɵtemplate(36, RaffleEditPage_p_36_Template, 2, 2, "p", 28);
            i0.ɵɵelementStart(37, "div", 29)(38, "aside", 30)(39, "div", 31);
            i0.ɵɵtext(40, "Raffle");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(41, "button", 32);
            i0.ɵɵelement(42, "img", 33);
            i0.ɵɵelementStart(43, "span");
            i0.ɵɵtext(44, "Information");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(45, RaffleEditPage_button_45_Template, 4, 3, "button", 34)(46, RaffleEditPage_button_46_Template, 4, 3, "button", 34)(47, RaffleEditPage_div_47_Template, 2, 0, "div", 35)(48, RaffleEditPage_button_48_Template, 4, 3, "button", 34);
            i0.ɵɵelementStart(49, "div", 31);
            i0.ɵɵtext(50, "Sales");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(51, "button", 36);
            i0.ɵɵelement(52, "img", 37);
            i0.ɵɵelementStart(53, "span");
            i0.ɵɵtext(54, "Promo Codes");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(55, "section", 38)(56, "section", 39)(57, "div", 40)(58, "div", 41)(59, "form", 42)(60, "div", 43)(61, "div", 44)(62, "section", 45)(63, "h2");
            i0.ɵɵtext(64, "Raffle Details");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(65, "div", 5)(66, "div", 46)(67, "label", 47);
            i0.ɵɵtext(68, "Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(69, "ejs-textbox", 48);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(70, RaffleEditPage_small_70_Template, 2, 0, "small", 49);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(71, "div", 46)(72, "label", 47);
            i0.ɵɵtext(73, "Campaign Association");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(74, "ejs-dropdownlist", 50);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(75, "div", 51)(76, "label", 47);
            i0.ɵɵtext(77, "Event Date Time");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(78, "ejs-datetimepicker", 52);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(79, "div", 51)(80, "label", 47);
            i0.ɵɵtext(81, "Draw Date Time");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(82, "ejs-datetimepicker", 53);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(83, "div", 46)(84, "label", 47);
            i0.ɵɵtext(85, "Ticket Price");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(86, "ejs-numerictextbox", 54);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(87, "div", 55);
            i0.ɵɵelement(88, "ejs-radiobutton", 56);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelement(89, "ejs-radiobutton", 57);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(90, "div", 58)(91, "label", 47);
            i0.ɵɵtext(92, "Description/Rules");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(93, "ejs-textbox", 59);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(94, RaffleEditPage_small_94_Template, 2, 0, "small", 49);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(95, "div", 60)(96, "section", 61)(97, "h2");
            i0.ɵɵtext(98, "Media & Visibility");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(99, "div", 5)(100, "div", 46)(101, "label", 47);
            i0.ɵɵtext(102, "Logo");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(103, "div", 62);
            i0.ɵɵlistener("click", function RaffleEditPage_Template_div_click_103_listener() { i0.ɵɵrestoreView(_r1); const selectFile_r3 = i0.ɵɵreference(109); return i0.ɵɵresetView(selectFile_r3.click()); });
            i0.ɵɵtemplate(104, RaffleEditPage_img_104_Template, 1, 1, "img", 63)(105, RaffleEditPage_ng_template_105_Template, 1, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor)(107, RaffleEditPage_button_107_Template, 2, 0, "button", 64);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(108, "app-file-picker", 65, 1);
            i0.ɵɵlistener("selected", function RaffleEditPage_Template_app_file_picker_selected_108_listener($event) { return ctx.clickUpload($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(110, "div", 46)(111, "label", 47);
            i0.ɵɵtext(112, "Video Link");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(113, "ejs-textbox", 66);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(114, RaffleEditPage_div_114_Template, 4, 0, "div", 67);
            i0.ɵɵelementStart(115, "div", 68)(116, "label", 69);
            i0.ɵɵtext(117, "Draw Physically");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(118, "ejs-switch", 70);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(119, "div", 68)(120, "label", 69);
            i0.ɵɵtext(121, "Has Location");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(122, "ejs-switch", 71);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(123, "div", 68)(124, "label", 72);
            i0.ɵɵtext(125, "Additional Information Required");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(126, "ejs-switch", 73);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()()();
            i0.ɵɵtemplate(127, RaffleEditPage_section_127_Template, 5, 1, "section", 74);
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(128, "app-registration-additional-info", 75);
            i0.ɵɵelementStart(129, "div", 76)(130, "button", 77);
            i0.ɵɵlistener("click", function RaffleEditPage_Template_button_click_130_listener() { return ctx.saveRaffle(); });
            i0.ɵɵtext(131, " Save Raffle ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(132, "button", 78);
            i0.ɵɵtext(133, " Cancel ");
            i0.ɵɵelementEnd()()()()()()()()()()()();
        } if (rf & 2) {
            const uploadPrompt_r5 = i0.ɵɵreference(106);
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.raffleId ? "Edit" : "Add", " ");
            i0.ɵɵadvance(12);
            i0.ɵɵtextInterpolate1(" ", ctx.raffleId ? "Edit Raffle" : "Add Raffle", " ");
            i0.ɵɵadvance(13);
            i0.ɵɵproperty("ngIf", ctx.raffleId);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(9);
            i0.ɵɵproperty("ngIf", ctx.raffleId);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.raffleId);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.raffleId);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.raffleId);
            i0.ɵɵadvance(10);
            i0.ɵɵproperty("formGroup", ctx.raffleForm);
            i0.ɵɵadvance(11);
            i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(29, _c1, ctx.showFieldError("name")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("name"));
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("fields", ctx.campaignFields)("dataSource", ctx.campaigns())("zIndex", 1100)("allowFiltering", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("step", 15);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("step", 15);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("multiline", true)("ngClass", i0.ɵɵpureFunction1(31, _c1, ctx.showFieldError("description")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("description"));
            i0.ɵɵadvance(10);
            i0.ɵɵproperty("ngIf", ctx.previewUrl())("ngIfElse", uploadPrompt_r5);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.previewUrl());
            i0.ɵɵadvance(6);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.raffleId);
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.raffleForm.controls.requires_location.value);
            i0.ɵɵadvance();
            i0.ɵɵproperty("hidden", !ctx.raffleForm.controls.required_additional_info.value)("enabled", ctx.raffleForm.controls.required_additional_info.value)("moduleId", ctx.raffleId);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.saving());
        } }, dependencies: [RegistrationAdditionalInfoComponent,
            ModuleGuideComponent,
            AccountWorkspaceHeaderComponent,
            FilePickerComponent,
            ButtonModule, i1.ButtonComponent, DateTimePickerModule, i2.DateTimePickerComponent, DropDownListModule, i3.DropDownListComponent, NgClass,
            NgIf,
            NumericTextBoxModule, i4.NumericTextBoxComponent, RadioButtonModule, i1.RadioButtonComponent, ReactiveFormsModule, i5.ɵNgNoValidate, i5.NgControlStatus, i5.NgControlStatusGroup, i5.FormGroupDirective, i5.FormControlName, RouterLink,
            SwitchModule, i1.SwitchComponent, TextBoxModule, i4.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(RaffleEditPage, [{
        type: Component,
        args: [{ selector: 'app-raffle-edit-page', imports: [
                    RegistrationAdditionalInfoComponent,
                    ModuleGuideComponent,
                    AccountWorkspaceHeaderComponent,
                    FilePickerComponent,
                    ButtonModule,
                    DateTimePickerModule,
                    DropDownListModule,
                    NgClass,
                    NgIf,
                    NumericTextBoxModule,
                    RadioButtonModule,
                    ReactiveFormsModule,
                    RouterLink,
                    SwitchModule,
                    TextBoxModule,
                ], template: "<app-account-workspace-header />\n\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page web-campaign-edit-page raffle-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              {{ raffleId ? 'Edit' : 'Add' }} <span class=\"light-text\">Raffle</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n                <li class=\"breadcrumb-item\"><a routerLink=\"/raffle\">Raffle Management</a></li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  {{ raffleId ? 'Edit Raffle' : 'Add Raffle' }}\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-raffle.png\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image raffle-guide-image\"\n              />\n              <app-module-guide module=\"raffle\" />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list pb-0 pt-4\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              routerLink=\"/raffle\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3 align-self-center\"\n              >Go Back</a\n            >\n            <a\n              ejs-button\n              *ngIf=\"raffleId\"\n              [routerLink]=\"['/raffle', raffleId, 'prizes']\"\n              class=\"btn custom-btn addstoreBtn py-2 mb-3 align-self-center\"\n              >Raffle Prizes</a\n            >\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list pt-3\">\n    <article class=\"container-new\">\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu raffle-sidebar\"\n          aria-label=\"Raffle sections\"\n        >\n          <div class=\"web-menu-section-heading\">Raffle</div>\n          <button ejs-button type=\"button\" class=\"web-campaign-menu-item active\">\n            <img\n              src=\"/assets/images/new-ui-image/general-information.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Information</span>\n          </button>\n          <button\n            ejs-button\n            *ngIf=\"raffleId\"\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [routerLink]=\"['/raffle', raffleId, 'prizes']\"\n          >\n            <img src=\"/assets/images/new-ui-image/trophy.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Raffle Prizes</span\n            >\n          </button>\n          <button\n            ejs-button\n            *ngIf=\"raffleId\"\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [routerLink]=\"['/raffle/drawing', raffleId]\"\n          >\n            <img src=\"/assets/images/new-ui-image/drawing.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Raffle Drawing</span\n            >\n          </button>\n          <div *ngIf=\"raffleId\" class=\"web-menu-section-heading\">Activity</div>\n          <button\n            ejs-button\n            *ngIf=\"raffleId\"\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [routerLink]=\"['/raffle/winners', raffleId]\"\n          >\n            <img src=\"/assets/images/new-ui-image/winners.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Raffle Winners</span\n            >\n          </button>\n          <div class=\"web-menu-section-heading\">Sales</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            routerLink=\"/raffle/promocodes\"\n          >\n            <img src=\"/assets/images/new-ui-image/coupon.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Promo Codes</span\n            >\n          </button>\n        </aside>\n\n        <section\n          class=\"tab-content flex-auto w-lg-auto w-md-auto w-sm-100 w-100 profileSetting-list-Content\"\n        >\n          <section class=\"tab-pane fade show active px-lg-3 px-md-3 px-sm-0 px-0\">\n            <div class=\"profile-settings\">\n              <div class=\"tabel-data table-preview-box raffle-form-card\" [formGroup]=\"raffleForm\">\n                <form class=\"edit-store-form-update\">\n                  <div class=\"form-row row w-100 m-0 channel-information-form-row\">\n                    <div class=\"platform-information-grid channel-information-grid\">\n                      <section\n                        class=\"platform-information-section platform-information-details\"\n                        aria-label=\"Raffle Details\"\n                      >\n                        <h2>Raffle Details</h2>\n                        <div class=\"row\">\n                          <div class=\"form-group mb-2 col-sm-12\">\n                            <label class=\"form-lable-update\">Name</label>\n                            <ejs-textbox\n                              formControlName=\"name\"\n                              placeholder=\"Name\"\n                              [ngClass]=\"{ 'is-invalid': showFieldError('name') }\"\n                            ></ejs-textbox>\n                            <small class=\"e-error\" *ngIf=\"showFieldError('name')\"\n                              >Name is required</small\n                            >\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-12\">\n                            <label class=\"form-lable-update\">Campaign Association</label>\n                            <ejs-dropdownlist\n                              [fields]=\"campaignFields\"\n                              [dataSource]=\"campaigns()\"\n                              formControlName=\"campaign_id\"\n                              class=\"custom-form-control\"\n                              placeholder=\"Select Campaign\"\n                              popupHeight=\"300px\"\n                              [zIndex]=\"1100\"\n                              [allowFiltering]=\"true\"\n                            ></ejs-dropdownlist>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-6\">\n                            <label class=\"form-lable-update\">Event Date Time</label>\n                            <ejs-datetimepicker\n                              formControlName=\"event_datetime\"\n                              placeholder=\"Select Event Date Time\"\n                              [step]=\"15\"\n                            ></ejs-datetimepicker>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-6\">\n                            <label class=\"form-lable-update\">Draw Date Time</label>\n                            <ejs-datetimepicker\n                              formControlName=\"drawing_datetime\"\n                              placeholder=\"Select Draw Date Time\"\n                              [step]=\"15\"\n                            ></ejs-datetimepicker>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-12\">\n                            <label class=\"form-lable-update\">Ticket Price</label>\n                            <ejs-numerictextbox\n                              format=\"c2\"\n                              currency=\"USD\"\n                              decimals=\"2\"\n                              min=\"0\"\n                              formControlName=\"price\"\n                              placeholder=\"Ticket Price\"\n                            ></ejs-numerictextbox>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-12 raffle-radio-row\">\n                            <ejs-radiobutton\n                              label=\"Event Level Ticketing\"\n                              name=\"drawing_level\"\n                              value=\"event\"\n                              formControlName=\"drawing_level\"\n                            ></ejs-radiobutton>\n                            <ejs-radiobutton\n                              label=\"Prize Level Ticketing\"\n                              name=\"drawing_level\"\n                              value=\"prize\"\n                              formControlName=\"drawing_level\"\n                            ></ejs-radiobutton>\n                          </div>\n                        </div>\n                        <div class=\"form-group mb-2 col-sm-12 platform-information-description\">\n                          <label class=\"form-lable-update\">Description/Rules</label>\n                          <ejs-textbox\n                            [multiline]=\"true\"\n                            formControlName=\"description\"\n                            placeholder=\"Description/Rules\"\n                            [ngClass]=\"{ 'is-invalid': showFieldError('description') }\"\n                          ></ejs-textbox>\n                          <small class=\"e-error\" *ngIf=\"showFieldError('description')\"\n                            >Description/Rules are required</small\n                          >\n                        </div>\n                      </section>\n                      <div class=\"platform-information-column\">\n                        <section\n                          class=\"platform-information-section\"\n                          aria-label=\"Media &amp; Visibility\"\n                        >\n                          <h2>Media &amp; Visibility</h2>\n                          <div class=\"row\">\n                            <div class=\"form-group mb-2 col-sm-12\">\n                              <label class=\"form-lable-update\">Logo</label>\n                              <div\n                                class=\"store-logo-box store-upload-box position-relative text-center\"\n                                (click)=\"selectFile.click()\"\n                              >\n                                <img\n                                  *ngIf=\"previewUrl(); else uploadPrompt\"\n                                  [src]=\"previewUrl()\"\n                                  class=\"img-fluid uploadFileImgStoreLogo\"\n                                  alt=\"Logo\"\n                                />\n                                <ng-template #uploadPrompt>\n                                  <img\n                                    src=\"/assets/home-page-configuration/uploadfile-placeholder.png\"\n                                    class=\"img-fluid uploadFileImgStoreLogo\"\n                                    alt=\"\"\n                                    aria-hidden=\"true\"\n                                  />\n                                </ng-template>\n                                <button\n                                  (keydown)=\"$event.stopPropagation()\"\n                                  aria-label=\"Delete image\"\n                                  ejs-button\n                                  *ngIf=\"previewUrl()\"\n                                  type=\"button\"\n                                  class=\"btn deleteBtnList btn-trash-action-image p-0 platform-image-delete\"\n                                  title=\"Remove image\"\n                                  (click)=\"$event.stopPropagation(); removeImage($event)\"\n                                >\n                                  <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                                </button>\n                              </div>\n                              <app-file-picker\n                                #selectFile\n                                accept=\".jpg,.jpeg,.bmp,.gif,.png\"\n                                hidden\n                                (selected)=\"clickUpload($event)\"\n                              ></app-file-picker>\n                            </div>\n                            <div class=\"form-group mb-2 col-sm-12\">\n                              <label class=\"form-lable-update\">Video Link</label>\n                              <ejs-textbox\n                                formControlName=\"video_url\"\n                                placeholder=\"Paste Your Youtube Video Link\"\n                              ></ejs-textbox>\n                            </div>\n                            <div\n                              class=\"form-group mb-2 col-sm-12 d-flex align-items-center justify-content-between\"\n                              *ngIf=\"raffleId\"\n                            >\n                              <label class=\"form-lable-update mb-0\"\n                                >Make available on Web Page</label\n                              >\n                              <ejs-switch formControlName=\"open\"></ejs-switch>\n                            </div>\n                            <div\n                              class=\"form-group mb-2 col-sm-12 d-flex align-items-center justify-content-between\"\n                            >\n                              <label class=\"form-lable-update mb-0\">Draw Physically</label>\n                              <ejs-switch formControlName=\"do_physically\"></ejs-switch>\n                            </div>\n                            <div\n                              class=\"form-group mb-2 col-sm-12 d-flex align-items-center justify-content-between\"\n                            >\n                              <label class=\"form-lable-update mb-0\">Has Location</label>\n                              <ejs-switch formControlName=\"requires_location\"></ejs-switch>\n                            </div>\n                            <div\n                              class=\"form-group mb-2 col-sm-12 d-flex align-items-center justify-content-between\"\n                            >\n                              <label for=\"raffle-additional-info\" class=\"form-lable-update mb-0\"\n                                >Additional Information Required</label\n                              >\n                              <ejs-switch\n                                id=\"raffle-additional-info\"\n                                formControlName=\"required_additional_info\"\n                              />\n                            </div>\n                          </div>\n                        </section>\n                        <section\n                          *ngIf=\"raffleForm.controls.requires_location.value\"\n                          class=\"platform-information-section\"\n                          aria-label=\"Location\"\n                        >\n                          <h2>Location</h2>\n                          <div class=\"row\">\n                            <ng-container *ngIf=\"raffleForm.controls.requires_location.value\">\n                              <div class=\"form-group mb-2 col-sm-12\">\n                                <label class=\"form-lable-update\">Location Name</label>\n                                <ejs-textbox\n                                  formControlName=\"location_name\"\n                                  placeholder=\"Location Name\"\n                                ></ejs-textbox>\n                              </div>\n                              <div class=\"form-group mb-2 col-sm-12\">\n                                <label class=\"form-lable-update\">Address Line 1</label>\n                                <ejs-textbox\n                                  formControlName=\"street_1\"\n                                  placeholder=\"Address Line 1\"\n                                ></ejs-textbox>\n                              </div>\n                              <div class=\"form-group mb-2 col-sm-12\">\n                                <label class=\"form-lable-update\">Address Line 2</label>\n                                <ejs-textbox\n                                  formControlName=\"street_2\"\n                                  placeholder=\"Address Line 2\"\n                                ></ejs-textbox>\n                              </div>\n                              <div class=\"form-group mb-2 col-sm-4 address-locality-field\">\n                                <label class=\"form-lable-update\">State</label>\n                                <ejs-textbox\n                                  formControlName=\"state\"\n                                  placeholder=\"State\"\n                                ></ejs-textbox>\n                              </div>\n                              <div\n                                class=\"form-group mb-2 col-sm-4 address-locality-field address-locality-field--city\"\n                              >\n                                <label class=\"form-lable-update\">City</label>\n                                <ejs-textbox\n                                  formControlName=\"city\"\n                                  placeholder=\"City\"\n                                ></ejs-textbox>\n                              </div>\n                              <div class=\"form-group mb-2 col-sm-4 address-locality-field\">\n                                <label class=\"form-lable-update\">Zip Code</label>\n                                <ejs-textbox\n                                  formControlName=\"postal_code\"\n                                  placeholder=\"Zip Code\"\n                                ></ejs-textbox>\n                              </div>\n                            </ng-container>\n                          </div>\n                        </section>\n                      </div>\n                    </div>\n\n                    <app-registration-additional-info\n                      [hidden]=\"!raffleForm.controls.required_additional_info.value\"\n                      [enabled]=\"raffleForm.controls.required_additional_info.value\"\n                      source=\"raffle\"\n                      [moduleId]=\"raffleId\"\n                    />\n                    <div\n                      class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4 col-sm-12\"\n                    >\n                      <button\n                        ejs-button\n                        type=\"button\"\n                        class=\"btn custom-btn greenBtn py-2 me-2\"\n                        [disabled]=\"saving()\"\n                        (click)=\"saveRaffle()\"\n                      >\n                        Save Raffle\n                      </button>\n                      <button\n                        ejs-button\n                        type=\"button\"\n                        class=\"btn custom-btn pinkBtn py-2\"\n                        routerLink=\"/raffle\"\n                      >\n                        Cancel\n                      </button>\n                    </div>\n                  </div>\n                </form>\n              </div>\n            </div>\n          </section>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, { selectFile: [{
            type: ViewChild,
            args: ['selectFile']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(RaffleEditPage, { className: "RaffleEditPage", filePath: "src/app/features/raffle/raffle-edit.page.ts", lineNumber: 40 }); })();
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
