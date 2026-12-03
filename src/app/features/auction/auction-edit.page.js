import { RegistrationAdditionalInfoComponent } from '../../shared/registration-additional-info/registration-additional-info.component';
import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { NgClass, NgIf } from '@angular/common';
import { Component, ViewChild, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DateTimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CampaignService } from '../campaign/campaign.service';
import { AuctionService, objectFromApi } from './auction.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-calendars";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@angular/forms";
import * as i5 from "@syncfusion/ej2-angular-inputs";
const _c0 = ["selectFile"];
const _c1 = a0 => ({ "is-invalid": a0 });
const _c2 = a0 => ["/auction", a0, "auctionitem"];
const _c3 = a0 => ["/auction/winners", a0];
const _c4 = a0 => ["/auction", a0, "downloads"];
function AuctionEditPage_a_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 75);
    i0.ɵɵtext(1, "Auction Items");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c2, ctx_r1.auctionId));
} }
function AuctionEditPage_p_36_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 76);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r1.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.statusMessage(), " ");
} }
function AuctionEditPage_div_45_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 31);
    i0.ɵɵtext(1, "Catalog");
    i0.ɵɵelementEnd();
} }
function AuctionEditPage_button_46_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "button", 77);
    i0.ɵɵelement(1, "img", 78);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3, "Auction Items");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c2, ctx_r1.auctionId));
} }
function AuctionEditPage_div_47_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 31);
    i0.ɵɵtext(1, "Orders");
    i0.ɵɵelementEnd();
} }
function AuctionEditPage_button_48_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "button", 77);
    i0.ɵɵelement(1, "img", 79);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3, "Auction Winners");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c3, ctx_r1.auctionId));
} }
function AuctionEditPage_div_49_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 31);
    i0.ɵɵtext(1, "Resources");
    i0.ɵɵelementEnd();
} }
function AuctionEditPage_button_50_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "button", 77);
    i0.ɵɵelement(1, "img", 80);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3, "Downloads");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c4, ctx_r1.auctionId));
} }
function AuctionEditPage_small_65_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 81);
    i0.ɵɵtext(1, "Name is required");
    i0.ɵɵelementEnd();
} }
function AuctionEditPage_small_82_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 81);
    i0.ɵɵtext(1, "Description is required");
    i0.ɵɵelementEnd();
} }
function AuctionEditPage_img_93_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 82);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("src", ctx_r1.previewUrl(), i0.ɵɵsanitizeUrl);
} }
function AuctionEditPage_ng_template_94_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 83);
} }
function AuctionEditPage_button_96_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 84);
    i0.ɵɵlistener("keydown", function AuctionEditPage_button_96_Template_button_keydown_0_listener($event) { return $event.stopPropagation(); })("click", function AuctionEditPage_button_96_Template_button_click_0_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r1.removeImage($event)); });
    i0.ɵɵelement(1, "i", 85);
    i0.ɵɵelementEnd();
} }
function AuctionEditPage_div_105_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 65)(1, "label", 66);
    i0.ɵɵtext(2, "Make available on Web Page");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-switch", 86);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
} }
function AuctionEditPage_section_114_ng_container_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 44)(2, "label", 45);
    i0.ɵɵtext(3, "Location Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "ejs-textbox", 91);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 44)(6, "label", 45);
    i0.ɵɵtext(7, "Address Line 1");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(8, "ejs-textbox", 92);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "div", 44)(10, "label", 45);
    i0.ɵɵtext(11, "Address Line 2");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(12, "ejs-textbox", 93);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "div", 94)(14, "label", 45);
    i0.ɵɵtext(15, "City");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(16, "ejs-textbox", 95);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "div", 96)(18, "label", 45);
    i0.ɵɵtext(19, "State");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(20, "ejs-textbox", 97);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "div", 96)(22, "label", 45);
    i0.ɵɵtext(23, "Zip Code");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(24, "ejs-textbox", 98);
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
function AuctionEditPage_section_114_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 87)(1, "h2", 88);
    i0.ɵɵtext(2, "Location");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 89)(4, "div", 5);
    i0.ɵɵtemplate(5, AuctionEditPage_section_114_ng_container_5_Template, 25, 0, "ng-container", 90);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("ngIf", ctx_r1.auctionForm.controls.requires_location.value);
} }
export class AuctionEditPage {
    selectFile;
    fb = inject(FormBuilder);
    sessions = inject(AuthSessionService);
    auctionService = inject(AuctionService);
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
    auctionId = '';
    base64Image = '';
    deleteImage = false;
    auctionForm = this.fb.nonNullable.group({
        event_id: [''],
        campaign_id: ['', [Validators.required]],
        name: ['', [Validators.required]],
        description: ['', [Validators.required]],
        event_datetime: [null, [Validators.required]],
        drawing_datetime: [null, [Validators.required]],
        video_url: [''],
        image_url: [''],
        open: [false],
        required_additional_info: [false],
        requires_location: [false],
        location_name: [''],
        street_1: [''],
        street_2: [''],
        state: [''],
        city: [''],
        postal_code: [''],
    });
    ngOnInit() {
        this.auctionId = stringValue(this.route.snapshot.paramMap.get('auctionid'));
        this.loadCampaigns();
        if (this.auctionId) {
            this.loadAuction();
        }
    }
    showFieldError(field) {
        const control = this.auctionForm.controls[field];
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
            this.base64Image = result.includes(',') ? result.split(',')[1] : result;
            this.deleteImage = false;
        };
        reader.readAsDataURL(file);
    }
    removeImage(event) {
        event?.stopPropagation();
        this.base64Image = '';
        this.previewUrl.set('');
        this.auctionForm.patchValue({ image_url: '' });
        this.deleteImage = true;
        this.selectFile?.clear();
    }
    saveAuction() {
        if (this.saving())
            return;
        if (this.auctionForm.invalid) {
            this.auctionForm.markAllAsTouched();
            return;
        }
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        const value = this.auctionForm.getRawValue();
        const request = {
            ...(this.sessions.session()?.accountType.toLowerCase() === 'staff'
                ? { owner_account_id: organizationId }
                : {}),
            campaign_id: value.campaign_id,
            name: value.name,
            description: value.description,
            event_datetime: value.event_datetime,
            drawing_datetime: value.drawing_datetime,
            video_url: value.video_url,
            base64_image: this.base64Image || undefined,
            open: value.open,
            require_additional_info: value.required_additional_info,
            requires_location: value.requires_location,
        };
        if (this.auctionId) {
            request['event_id'] = value.event_id || this.auctionId;
            request['delete_image'] = this.deleteImage;
        }
        if (value.requires_location) {
            request['location_name'] = value.location_name;
            request['location'] = {
                street_1: value.street_1,
                street_2: value.street_2 || null,
                state: value.state,
                city: value.city,
                postal_code: value.postal_code,
            };
        }
        this.saving.set(true);
        const request$ = this.auctionId
            ? this.auctionService.updateOrganizationAuction(organizationId, this.auctionId, request)
            : this.auctionService.saveOrganizationAuction(organizationId, request);
        request$.subscribe({
            next: () => {
                this.saving.set(false);
                this.setStatus('success', this.auctionId ? 'Auction updated successfully.' : 'Auction saved successfully.');
                void this.router.navigate(['/auction']);
            },
            error: (error) => {
                this.saving.set(false);
                this.setStatus('error', errorMessage(error, 'Unable to save auction.'));
            },
        });
    }
    loadCampaigns() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            return;
        }
        this.campaignService.getCampaigns(organizationId).subscribe({
            next: (response) => this.campaigns.set(Array.isArray(response) ? response : []),
            error: () => undefined,
        });
    }
    loadAuction() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            return;
        }
        this.setStatus('info', 'Loading auction...');
        this.auctionService.getOrganizationAuctionDetails(organizationId, this.auctionId).subscribe({
            next: (response) => {
                const auction = objectFromApi(response, 'auction', 'event');
                const location = auction.location ?? {};
                const imageUrl = stringValue(auction.image_url ?? auction.image_uri ?? auction.image);
                this.auctionForm.patchValue({
                    event_id: stringValue(auction.event_id ?? auction.auction_id ?? auction.id),
                    campaign_id: stringValue(auction.campaign_id),
                    name: stringValue(auction.name),
                    description: stringValue(auction.description),
                    event_datetime: dateValue(auction.event_datetime),
                    drawing_datetime: dateValue(auction.drawing_datetime),
                    video_url: stringValue(auction.video_url),
                    image_url: imageUrl,
                    open: auction.open === true,
                    required_additional_info: auction.require_additional_info === true,
                    requires_location: auction.requires_location === true,
                    location_name: stringValue(auction.location_name),
                    street_1: stringValue(location.street_1),
                    street_2: stringValue(location.street_2),
                    state: stringValue(location.state),
                    city: stringValue(location.city),
                    postal_code: stringValue(location.postal_code),
                });
                this.previewUrl.set(imageUrl);
                this.setStatus('info', '');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load auction.')),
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
    static ɵfac = function AuctionEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AuctionEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AuctionEditPage, selectors: [["app-auction-edit-page"]], viewQuery: function AuctionEditPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.selectFile = _t.first);
        } }, decls: 121, vars: 37, consts: [["uploadPrompt", ""], ["selectFile", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "auction-admin-page", "auction-information-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/auction"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-auction.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image", "auction-guide-image"], ["module", "auction"], [1, "terms-sections-list", "pb-0", "pt-4"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/auction", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3", "align-self-center"], ["ejs-button", "", "class", "btn custom-btn addstoreBtn py-2 mb-3 align-self-center", 3, "routerLink", 4, "ngIf"], [1, "terms-sections-list", "pt-3"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], [1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "auction-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", "active"], ["src", "/assets/images/new-ui-image/general-information.png", "alt", "", "aria-hidden", "true"], ["class", "web-menu-section-heading", 4, "ngIf"], ["ejs-button", "", "type", "button", "class", "web-campaign-menu-item", 3, "routerLink", 4, "ngIf"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "profile-settings"], [1, "tabel-data", "table-preview-box", "auction-form-card", 3, "formGroup"], [1, "edit-store-form-update"], [1, "form-row", "row", "w-100", "m-0"], [1, "platform-information-grid"], ["aria-labelledby", "auction-details-title", 1, "platform-information-section", "platform-information-details"], ["id", "auction-details-title"], [1, "form-group", "mb-2", "col-sm-12"], [1, "form-lable-update"], ["formControlName", "name", "placeholder", "Name", 3, "ngClass"], ["class", "e-error", 4, "ngIf"], ["formControlName", "campaign_id", "placeholder", "Select Campaign", "popupHeight", "300px", 1, "custom-form-control", 3, "fields", "dataSource", "zIndex", "allowFiltering"], [1, "form-group", "mb-2", "col-sm-6"], ["formControlName", "event_datetime", "placeholder", "Select Date Time", 3, "strictMode", "step"], ["formControlName", "drawing_datetime", "placeholder", "Select Draw Date Time", 3, "strictMode", "step"], [1, "form-group", "mb-2", "auction-description-field"], ["formControlName", "description", "placeholder", "About your auction", 3, "multiline", "ngClass"], [1, "platform-information-column"], ["aria-labelledby", "auction-media-title", 1, "platform-information-section"], ["id", "auction-media-title"], [1, "store-logo-box", "store-upload-box", "platform-image-control", "position-relative", "text-center"], ["ejs-button", "", "type", "button", "aria-label", "Upload image", 1, "platform-image-picker", 3, "click"], ["class", "img-fluid uploadFileImgStoreLogo", "alt", "Image", 3, "src", 4, "ngIf", "ngIfElse"], ["aria-label", "Delete image", "ejs-button", "", "type", "button", "class", "btn deleteBtnList btn-trash-action-image p-0 platform-image-delete", "title", "Remove image", 3, "keydown", "click", 4, "ngIf"], ["accept", ".jpg,.jpeg,.bmp,.gif,.png", "hidden", "", 3, "selected"], ["formControlName", "video_url", "placeholder", "Paste Your Youtube Video Link"], [1, "auction-option-fields"], ["class", "form-group mb-2 col-sm-12 d-flex align-items-center justify-content-between", 4, "ngIf"], [1, "form-group", "mb-2", "col-sm-12", "d-flex", "align-items-center", "justify-content-between"], [1, "form-lable-update", "mb-0"], ["formControlName", "requires_location", "aria-label", "Has Location"], ["for", "auction-additional-info", 1, "form-lable-update", "mb-0"], ["id", "auction-additional-info", "formControlName", "required_additional_info"], ["class", "platform-information-section", "aria-labelledby", "auction-location-title", 4, "ngIf"], ["source", "auction", 3, "hidden", "enabled", "moduleId"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4", "col-sm-12"], ["ejs-button", "", "type", "button", "routerLink", "/auction", 1, "btn", "custom-btn", "pinkBtn", "py-2", "me-2"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", 3, "click", "disabled"], ["ejs-button", "", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3", "align-self-center", 3, "routerLink"], [1, "home-config-status", 3, "ngClass"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "routerLink"], ["src", "/assets/images/new-ui-image/items.png", "alt", "", "aria-hidden", "true"], ["src", "/assets/images/new-ui-image/winners.png", "alt", "", "aria-hidden", "true"], ["src", "/assets/images/new-ui-image/downloads-buttons.png", "alt", "", "aria-hidden", "true"], [1, "e-error"], ["alt", "Image", 1, "img-fluid", "uploadFileImgStoreLogo", 3, "src"], ["src", "/assets/home-page-configuration/uploadfile-placeholder.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "uploadFileImgStoreLogo"], ["aria-label", "Delete image", "ejs-button", "", "type", "button", "title", "Remove image", 1, "btn", "deleteBtnList", "btn-trash-action-image", "p-0", "platform-image-delete", 3, "keydown", "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], ["formControlName", "open", "aria-label", "Make available on Web Page"], ["aria-labelledby", "auction-location-title", 1, "platform-information-section"], ["id", "auction-location-title"], [1, "auction-location-fields"], [4, "ngIf"], ["formControlName", "location_name", "placeholder", "Location Name"], ["formControlName", "street_1", "placeholder", "Address Line 1"], ["formControlName", "street_2", "placeholder", "Address Line 2"], [1, "form-group", "mb-2", "col-sm-4", "address-locality-field", "address-locality-field--city"], ["formControlName", "city", "placeholder", "City"], [1, "form-group", "mb-2", "col-sm-4", "address-locality-field"], ["formControlName", "state", "placeholder", "State"], ["formControlName", "postal_code", "placeholder", "Zip Code"]], template: function AuctionEditPage_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 2)(2, "section", 3)(3, "article", 4)(4, "div", 5)(5, "div", 6)(6, "div", 7)(7, "h1", 8);
            i0.ɵɵtext(8);
            i0.ɵɵelementStart(9, "span", 9);
            i0.ɵɵtext(10, "Auction");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 10)(12, "ol", 11)(13, "li", 12)(14, "a", 13);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 12)(17, "a", 14);
            i0.ɵɵtext(18, "Auction Management");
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
            i0.ɵɵtemplate(33, AuctionEditPage_a_33_Template, 2, 3, "a", 26);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(34, "section", 27)(35, "article", 21);
            i0.ɵɵtemplate(36, AuctionEditPage_p_36_Template, 2, 2, "p", 28);
            i0.ɵɵelementStart(37, "div", 29)(38, "aside", 30)(39, "div", 31);
            i0.ɵɵtext(40, "Auction");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(41, "button", 32);
            i0.ɵɵelement(42, "img", 33);
            i0.ɵɵelementStart(43, "span");
            i0.ɵɵtext(44, "Information");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(45, AuctionEditPage_div_45_Template, 2, 0, "div", 34)(46, AuctionEditPage_button_46_Template, 4, 3, "button", 35)(47, AuctionEditPage_div_47_Template, 2, 0, "div", 34)(48, AuctionEditPage_button_48_Template, 4, 3, "button", 35)(49, AuctionEditPage_div_49_Template, 2, 0, "div", 34)(50, AuctionEditPage_button_50_Template, 4, 3, "button", 35);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(51, "section", 36)(52, "div", 37)(53, "div", 38)(54, "form", 39)(55, "div", 40)(56, "div", 41)(57, "section", 42)(58, "h2", 43);
            i0.ɵɵtext(59, "Auction Details");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(60, "div", 5)(61, "div", 44)(62, "label", 45);
            i0.ɵɵtext(63, "Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(64, "ejs-textbox", 46);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(65, AuctionEditPage_small_65_Template, 2, 0, "small", 47);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(66, "div", 44)(67, "label", 45);
            i0.ɵɵtext(68, "Campaign Association");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(69, "ejs-dropdownlist", 48);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(70, "div", 49)(71, "label", 45);
            i0.ɵɵtext(72, "Date Time");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(73, "ejs-datetimepicker", 50);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(74, "div", 49)(75, "label", 45);
            i0.ɵɵtext(76, "Draw Date Time");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(77, "ejs-datetimepicker", 51);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(78, "div", 52)(79, "label", 45);
            i0.ɵɵtext(80, "Description");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(81, "ejs-textbox", 53);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(82, AuctionEditPage_small_82_Template, 2, 0, "small", 47);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(83, "div", 54)(84, "section", 55)(85, "h2", 56);
            i0.ɵɵtext(86, "Media & Visibility");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(87, "div", 5)(88, "div", 44)(89, "label", 45);
            i0.ɵɵtext(90, "Image");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(91, "div", 57)(92, "button", 58);
            i0.ɵɵlistener("click", function AuctionEditPage_Template_button_click_92_listener() { i0.ɵɵrestoreView(_r1); const selectFile_r3 = i0.ɵɵreference(98); return i0.ɵɵresetView(selectFile_r3.click()); });
            i0.ɵɵtemplate(93, AuctionEditPage_img_93_Template, 1, 1, "img", 59)(94, AuctionEditPage_ng_template_94_Template, 1, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(96, AuctionEditPage_button_96_Template, 2, 0, "button", 60);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(97, "app-file-picker", 61, 1);
            i0.ɵɵlistener("selected", function AuctionEditPage_Template_app_file_picker_selected_97_listener($event) { return ctx.clickUpload($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(99, "div", 44)(100, "label", 45);
            i0.ɵɵtext(101, "Video Link");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(102, "ejs-textbox", 62);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(103, "div", 63)(104, "div", 5);
            i0.ɵɵtemplate(105, AuctionEditPage_div_105_Template, 4, 0, "div", 64);
            i0.ɵɵelementStart(106, "div", 65)(107, "label", 66);
            i0.ɵɵtext(108, "Has Location");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(109, "ejs-switch", 67);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(110, "div", 65)(111, "label", 68);
            i0.ɵɵtext(112, "Additional Information Required");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(113, "ejs-switch", 69);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()()()();
            i0.ɵɵtemplate(114, AuctionEditPage_section_114_Template, 6, 1, "section", 70);
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(115, "app-registration-additional-info", 71);
            i0.ɵɵelementStart(116, "div", 72)(117, "button", 73);
            i0.ɵɵtext(118, " Cancel ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(119, "button", 74);
            i0.ɵɵlistener("click", function AuctionEditPage_Template_button_click_119_listener() { return ctx.saveAuction(); });
            i0.ɵɵtext(120, " Save Auction ");
            i0.ɵɵelementEnd()()()()()()()()()()();
        } if (rf & 2) {
            const uploadPrompt_r5 = i0.ɵɵreference(95);
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.auctionId ? "Edit" : "Add", " ");
            i0.ɵɵadvance(12);
            i0.ɵɵtextInterpolate1(" ", ctx.auctionId ? "Edit Auction" : "Add Auction", " ");
            i0.ɵɵadvance(13);
            i0.ɵɵproperty("ngIf", ctx.auctionId);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(9);
            i0.ɵɵproperty("ngIf", ctx.auctionId);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.auctionId);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.auctionId);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.auctionId);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.auctionId);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.auctionId);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("formGroup", ctx.auctionForm);
            i0.ɵɵadvance(11);
            i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(33, _c1, ctx.showFieldError("name")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("name"));
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("fields", ctx.campaignFields)("dataSource", ctx.campaigns())("zIndex", 1100)("allowFiltering", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("strictMode", true)("step", 15);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("strictMode", true)("step", 15);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("multiline", true)("ngClass", i0.ɵɵpureFunction1(35, _c1, ctx.showFieldError("description")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("description"));
            i0.ɵɵadvance(11);
            i0.ɵɵproperty("ngIf", ctx.previewUrl())("ngIfElse", uploadPrompt_r5);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.previewUrl());
            i0.ɵɵadvance(6);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.auctionId);
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.auctionForm.controls.requires_location.value);
            i0.ɵɵadvance();
            i0.ɵɵproperty("hidden", !ctx.auctionForm.controls.required_additional_info.value)("enabled", ctx.auctionForm.controls.required_additional_info.value)("moduleId", ctx.auctionId);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("disabled", ctx.saving());
        } }, dependencies: [RegistrationAdditionalInfoComponent,
            ModuleGuideComponent,
            AccountWorkspaceHeaderComponent,
            FilePickerComponent,
            ButtonModule, i1.ButtonComponent, DateTimePickerModule, i2.DateTimePickerComponent, DropDownListModule, i3.DropDownListComponent, NgClass,
            NgIf,
            ReactiveFormsModule, i4.ɵNgNoValidate, i4.NgControlStatus, i4.NgControlStatusGroup, i4.FormGroupDirective, i4.FormControlName, RouterLink,
            SwitchModule, i1.SwitchComponent, TextBoxModule, i5.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AuctionEditPage, [{
        type: Component,
        args: [{ selector: 'app-auction-edit-page', imports: [
                    RegistrationAdditionalInfoComponent,
                    ModuleGuideComponent,
                    AccountWorkspaceHeaderComponent,
                    FilePickerComponent,
                    ButtonModule,
                    DateTimePickerModule,
                    DropDownListModule,
                    NgClass,
                    NgIf,
                    ReactiveFormsModule,
                    RouterLink,
                    SwitchModule,
                    TextBoxModule,
                ], template: "<app-account-workspace-header />\n\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page web-campaign-edit-page auction-admin-page auction-information-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              {{ auctionId ? 'Edit' : 'Add' }} <span class=\"light-text\">Auction</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n                <li class=\"breadcrumb-item\"><a routerLink=\"/auction\">Auction Management</a></li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  {{ auctionId ? 'Edit Auction' : 'Add Auction' }}\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-auction.png\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image auction-guide-image\"\n              />\n              <app-module-guide module=\"auction\" />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list pb-0 pt-4\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              routerLink=\"/auction\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3 align-self-center\"\n              >Go Back</a\n            >\n            <a\n              ejs-button\n              *ngIf=\"auctionId\"\n              [routerLink]=\"['/auction', auctionId, 'auctionitem']\"\n              class=\"btn custom-btn addstoreBtn py-2 mb-3 align-self-center\"\n              >Auction Items</a\n            >\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list pt-3\">\n    <article class=\"container-new\">\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu auction-sidebar\"\n        >\n          <div class=\"web-menu-section-heading\">Auction</div>\n          <button ejs-button type=\"button\" class=\"web-campaign-menu-item active\">\n            <img\n              src=\"/assets/images/new-ui-image/general-information.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Information</span>\n          </button>\n          <div class=\"web-menu-section-heading\" *ngIf=\"auctionId\">Catalog</div>\n          <button\n            ejs-button\n            *ngIf=\"auctionId\"\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [routerLink]=\"['/auction', auctionId, 'auctionitem']\"\n          >\n            <img src=\"/assets/images/new-ui-image/items.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Auction Items</span\n            >\n          </button>\n          <div class=\"web-menu-section-heading\" *ngIf=\"auctionId\">Orders</div>\n          <button\n            ejs-button\n            *ngIf=\"auctionId\"\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [routerLink]=\"['/auction/winners', auctionId]\"\n          >\n            <img src=\"/assets/images/new-ui-image/winners.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Auction Winners</span\n            >\n          </button>\n          <div class=\"web-menu-section-heading\" *ngIf=\"auctionId\">Resources</div>\n          <button\n            ejs-button\n            *ngIf=\"auctionId\"\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [routerLink]=\"['/auction', auctionId, 'downloads']\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/downloads-buttons.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Downloads</span>\n          </button>\n        </aside>\n\n        <section class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"profile-settings\">\n            <div class=\"tabel-data table-preview-box auction-form-card\" [formGroup]=\"auctionForm\">\n              <form class=\"edit-store-form-update\">\n                <div class=\"form-row row w-100 m-0\">\n                  <div class=\"platform-information-grid\">\n                    <section\n                      class=\"platform-information-section platform-information-details\"\n                      aria-labelledby=\"auction-details-title\"\n                    >\n                      <h2 id=\"auction-details-title\">Auction Details</h2>\n                      <div class=\"row\">\n                        <div class=\"form-group mb-2 col-sm-12\">\n                          <label class=\"form-lable-update\">Name</label>\n                          <ejs-textbox\n                            formControlName=\"name\"\n                            placeholder=\"Name\"\n                            [ngClass]=\"{ 'is-invalid': showFieldError('name') }\"\n                          ></ejs-textbox>\n                          <small class=\"e-error\" *ngIf=\"showFieldError('name')\"\n                            >Name is required</small\n                          >\n                        </div>\n                        <div class=\"form-group mb-2 col-sm-12\">\n                          <label class=\"form-lable-update\">Campaign Association</label>\n                          <ejs-dropdownlist\n                            [fields]=\"campaignFields\"\n                            [dataSource]=\"campaigns()\"\n                            formControlName=\"campaign_id\"\n                            class=\"custom-form-control\"\n                            placeholder=\"Select Campaign\"\n                            popupHeight=\"300px\"\n                            [zIndex]=\"1100\"\n                            [allowFiltering]=\"true\"\n                          ></ejs-dropdownlist>\n                        </div>\n                        <div class=\"form-group mb-2 col-sm-6\">\n                          <label class=\"form-lable-update\">Date Time</label>\n                          <ejs-datetimepicker\n                            formControlName=\"event_datetime\"\n                            [strictMode]=\"true\"\n                            [step]=\"15\"\n                            placeholder=\"Select Date Time\"\n                          ></ejs-datetimepicker>\n                        </div>\n                        <div class=\"form-group mb-2 col-sm-6\">\n                          <label class=\"form-lable-update\">Draw Date Time</label>\n                          <ejs-datetimepicker\n                            formControlName=\"drawing_datetime\"\n                            [strictMode]=\"true\"\n                            [step]=\"15\"\n                            placeholder=\"Select Draw Date Time\"\n                          ></ejs-datetimepicker>\n                        </div>\n                      </div>\n                      <div class=\"form-group mb-2 auction-description-field\">\n                        <label class=\"form-lable-update\">Description</label>\n                        <ejs-textbox\n                          [multiline]=\"true\"\n                          formControlName=\"description\"\n                          placeholder=\"About your auction\"\n                          [ngClass]=\"{ 'is-invalid': showFieldError('description') }\"\n                        ></ejs-textbox>\n                        <small class=\"e-error\" *ngIf=\"showFieldError('description')\"\n                          >Description is required</small\n                        >\n                      </div>\n                    </section>\n                    <div class=\"platform-information-column\">\n                      <section\n                        class=\"platform-information-section\"\n                        aria-labelledby=\"auction-media-title\"\n                      >\n                        <h2 id=\"auction-media-title\">Media &amp; Visibility</h2>\n                        <div class=\"row\">\n                          <div class=\"form-group mb-2 col-sm-12\">\n                            <label class=\"form-lable-update\">Image</label>\n                            <div\n                              class=\"store-logo-box store-upload-box platform-image-control position-relative text-center\"\n                            >\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                class=\"platform-image-picker\"\n                                aria-label=\"Upload image\"\n                                (click)=\"selectFile.click()\"\n                              >\n                                <img\n                                  *ngIf=\"previewUrl(); else uploadPrompt\"\n                                  [src]=\"previewUrl()\"\n                                  class=\"img-fluid uploadFileImgStoreLogo\"\n                                  alt=\"Image\"\n                                />\n                                <ng-template #uploadPrompt\n                                  ><img\n                                    src=\"/assets/home-page-configuration/uploadfile-placeholder.png\"\n                                    class=\"img-fluid uploadFileImgStoreLogo\"\n                                    alt=\"\"\n                                    aria-hidden=\"true\"\n                                /></ng-template>\n                              </button>\n                              <button\n                                (keydown)=\"$event.stopPropagation()\"\n                                aria-label=\"Delete image\"\n                                ejs-button\n                                *ngIf=\"previewUrl()\"\n                                type=\"button\"\n                                class=\"btn deleteBtnList btn-trash-action-image p-0 platform-image-delete\"\n                                title=\"Remove image\"\n                                (click)=\"$event.stopPropagation(); removeImage($event)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                            <app-file-picker\n                              #selectFile\n                              accept=\".jpg,.jpeg,.bmp,.gif,.png\"\n                              hidden\n                              (selected)=\"clickUpload($event)\"\n                            ></app-file-picker>\n                          </div>\n                          <div class=\"form-group mb-2 col-sm-12\">\n                            <label class=\"form-lable-update\">Video Link</label>\n                            <ejs-textbox\n                              formControlName=\"video_url\"\n                              placeholder=\"Paste Your Youtube Video Link\"\n                            ></ejs-textbox>\n                          </div>\n                        </div>\n                        <div class=\"auction-option-fields\">\n                          <div class=\"row\">\n                            <div\n                              class=\"form-group mb-2 col-sm-12 d-flex align-items-center justify-content-between\"\n                              *ngIf=\"auctionId\"\n                            >\n                              <label class=\"form-lable-update mb-0\"\n                                >Make available on Web Page</label\n                              >\n                              <ejs-switch\n                                formControlName=\"open\"\n                                aria-label=\"Make available on Web Page\"\n                              ></ejs-switch>\n                            </div>\n                            <div\n                              class=\"form-group mb-2 col-sm-12 d-flex align-items-center justify-content-between\"\n                            >\n                              <label class=\"form-lable-update mb-0\">Has Location</label>\n                              <ejs-switch\n                                formControlName=\"requires_location\"\n                                aria-label=\"Has Location\"\n                              ></ejs-switch>\n                            </div>\n                            <div\n                              class=\"form-group mb-2 col-sm-12 d-flex align-items-center justify-content-between\"\n                            >\n                              <label for=\"auction-additional-info\" class=\"form-lable-update mb-0\"\n                                >Additional Information Required</label\n                              >\n                              <ejs-switch\n                                id=\"auction-additional-info\"\n                                formControlName=\"required_additional_info\"\n                              />\n                            </div>\n                          </div>\n                        </div>\n                      </section>\n                      <section\n                        class=\"platform-information-section\"\n                        *ngIf=\"auctionForm.controls.requires_location.value\"\n                        aria-labelledby=\"auction-location-title\"\n                      >\n                        <h2 id=\"auction-location-title\">Location</h2>\n                        <div class=\"auction-location-fields\">\n                          <div class=\"row\">\n                            <ng-container *ngIf=\"auctionForm.controls.requires_location.value\">\n                              <div class=\"form-group mb-2 col-sm-12\">\n                                <label class=\"form-lable-update\">Location Name</label>\n                                <ejs-textbox\n                                  formControlName=\"location_name\"\n                                  placeholder=\"Location Name\"\n                                ></ejs-textbox>\n                              </div>\n                              <div class=\"form-group mb-2 col-sm-12\">\n                                <label class=\"form-lable-update\">Address Line 1</label>\n                                <ejs-textbox\n                                  formControlName=\"street_1\"\n                                  placeholder=\"Address Line 1\"\n                                ></ejs-textbox>\n                              </div>\n                              <div class=\"form-group mb-2 col-sm-12\">\n                                <label class=\"form-lable-update\">Address Line 2</label>\n                                <ejs-textbox\n                                  formControlName=\"street_2\"\n                                  placeholder=\"Address Line 2\"\n                                ></ejs-textbox>\n                              </div>\n                              <div\n                                class=\"form-group mb-2 col-sm-4 address-locality-field address-locality-field--city\"\n                              >\n                                <label class=\"form-lable-update\">City</label>\n                                <ejs-textbox\n                                  formControlName=\"city\"\n                                  placeholder=\"City\"\n                                ></ejs-textbox>\n                              </div>\n                              <div class=\"form-group mb-2 col-sm-4 address-locality-field\">\n                                <label class=\"form-lable-update\">State</label>\n                                <ejs-textbox\n                                  formControlName=\"state\"\n                                  placeholder=\"State\"\n                                ></ejs-textbox>\n                              </div>\n                              <div class=\"form-group mb-2 col-sm-4 address-locality-field\">\n                                <label class=\"form-lable-update\">Zip Code</label>\n                                <ejs-textbox\n                                  formControlName=\"postal_code\"\n                                  placeholder=\"Zip Code\"\n                                ></ejs-textbox>\n                              </div>\n                            </ng-container>\n                          </div>\n                        </div>\n                      </section>\n                    </div>\n                  </div>\n\n                  <app-registration-additional-info\n                    [hidden]=\"!auctionForm.controls.required_additional_info.value\"\n                    [enabled]=\"auctionForm.controls.required_additional_info.value\"\n                    source=\"auction\"\n                    [moduleId]=\"auctionId\"\n                  />\n                  <div\n                    class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4 col-sm-12\"\n                  >\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn pinkBtn py-2 me-2\"\n                      routerLink=\"/auction\"\n                    >\n                      Cancel\n                    </button>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn greenBtn py-2\"\n                      [disabled]=\"saving()\"\n                      (click)=\"saveAuction()\"\n                    >\n                      Save Auction\n                    </button>\n                  </div>\n                </div>\n              </form>\n            </div>\n          </div>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, { selectFile: [{
            type: ViewChild,
            args: ['selectFile']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AuctionEditPage, { className: "AuctionEditPage", filePath: "src/app/features/auction/auction-edit.page.ts", lineNumber: 38 }); })();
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
