import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { NgClass, NgIf } from '@angular/common';
import { Component, ViewChild, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DateTimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { AuctionService, objectFromApi } from './auction.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-calendars";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@syncfusion/ej2-angular-inputs";
import * as i5 from "@angular/forms";
const _c0 = ["selectFile"];
const _c1 = a0 => ["/auction", a0, "auctionitem"];
const _c2 = a0 => ["/auction/edit", a0];
const _c3 = a0 => ["/auction/winners", a0];
const _c4 = a0 => ["/auction", a0, "downloads"];
const _c5 = a0 => ({ "is-invalid": a0 });
function AuctionItemEditPage_p_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 66);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r1.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.statusMessage(), " ");
} }
function AuctionItemEditPage_small_69_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 67);
    i0.ɵɵtext(1, "Auction Item Name is required");
    i0.ɵɵelementEnd();
} }
function AuctionItemEditPage_img_86_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 68);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("src", ctx_r1.previewUrl(), i0.ɵɵsanitizeUrl);
} }
function AuctionItemEditPage_ng_template_87_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 69);
} }
function AuctionItemEditPage_button_89_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 70);
    i0.ɵɵlistener("keydown", function AuctionItemEditPage_button_89_Template_button_keydown_0_listener($event) { return $event.stopPropagation(); })("click", function AuctionItemEditPage_button_89_Template_button_click_0_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r1.removeImage($event)); });
    i0.ɵɵelement(1, "i", 71);
    i0.ɵɵelementEnd();
} }
function AuctionItemEditPage_small_96_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 67);
    i0.ɵɵtext(1, "Item Description is required");
    i0.ɵɵelementEnd();
} }
function AuctionItemEditPage_small_107_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 67);
    i0.ɵɵtext(1, "Item Terms is required");
    i0.ɵɵelementEnd();
} }
export class AuctionItemEditPage {
    selectFile;
    fb = inject(FormBuilder);
    sessions = inject(AuthSessionService);
    auctionService = inject(AuctionService);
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
    bidExists = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "bidExists" }] : /* istanbul ignore next */ []));
    loadingItem = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loadingItem" }] : /* istanbul ignore next */ []));
    bidSummaryReady = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "bidSummaryReady" }] : /* istanbul ignore next */ []));
    biddingTypes = [
        { Id: true, Bid: 'Silent' },
        { Id: false, Bid: 'Public' },
    ];
    biddingTypeFields = { text: 'Bid', value: 'Id' };
    auctionId = '';
    itemId = '';
    base64Image = '';
    deleteImage = false;
    itemForm = this.fb.nonNullable.group({
        event_id: [''],
        event_type: ['auction'],
        name: ['', [Validators.required]],
        description: ['', [Validators.required]],
        category: [''],
        sellby: [''],
        image_url: [''],
        video_url: [''],
        condition: [''],
        terms: ['', [Validators.required]],
        start_price: [0, [Validators.required, Validators.min(0)]],
        current_price: [0],
        increment_price: [1, [Validators.min(1)]],
        estimate_price: [0, [Validators.min(0)]],
        reserve_price: [0, [Validators.min(0)]],
        start_datetime: [null, [Validators.required]],
        end_datetime: [null, [Validators.required]],
        status_state: [''],
        silent: [false],
    });
    ngOnInit() {
        this.auctionId = stringValue(this.route.snapshot.paramMap.get('auctionid'));
        this.itemId = stringValue(this.route.snapshot.paramMap.get('auctionitemid'));
        this.itemForm.patchValue({ event_id: this.auctionId });
        if (this.itemId) {
            this.loadAuctionItem();
        }
    }
    showFieldError(field) {
        const control = this.itemForm.controls[field];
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
        this.itemForm.patchValue({ image_url: '' });
        this.deleteImage = true;
        this.selectFile?.clear();
    }
    saveAuctionItem() {
        if (this.saving() || this.loadingItem())
            return;
        if (this.itemId && !this.bidSummaryReady()) {
            this.setStatus('error', 'Reload the item to verify its current bids before saving.');
            return;
        }
        if (this.itemForm.invalid) {
            this.itemForm.markAllAsTouched();
            return;
        }
        const organizationId = this.organizationId();
        if (!organizationId || !this.auctionId) {
            this.setStatus('error', 'No auction context is available.');
            return;
        }
        const value = this.itemForm.getRawValue();
        if (!this.previewUrl() ||
            !value.name.trim() ||
            !value.description.trim() ||
            !value.terms.trim()) {
            this.setStatus('error', 'Provide an image, name, description and terms.');
            return;
        }
        if (!value.start_datetime ||
            !value.end_datetime ||
            value.end_datetime <= value.start_datetime) {
            this.setStatus('error', 'The end date and time must be after the start.');
            return;
        }
        const auctionItem = {
            ...(this.sessions.session()?.accountType.toLowerCase() === 'staff'
                ? { owner_account_id: organizationId }
                : {}),
            name: value.name,
            description: value.description,
            category: value.category,
            sellby: value.sellby,
            image: this.base64Image || undefined,
            image_url: value.image_url,
            video_url: value.video_url,
            condition: value.condition,
            terms: value.terms,
            start_price: value.start_price || 0,
            current_price: value.current_price || 0,
            increment_price: value.increment_price || 0,
            estimated_value: value.estimate_price || 0,
            reserve_price: value.reserve_price || 0,
            start_datetime: value.start_datetime,
            end_datetime: value.end_datetime,
            status_state: value.status_state,
            event_id: value.event_id || this.auctionId,
            account_id: organizationId,
            silent: value.silent,
            delete_image: this.deleteImage,
        };
        const request = { auction_item: auctionItem };
        this.saving.set(true);
        const request$ = this.itemId
            ? this.auctionService.updateOrganizationAuctionItem(organizationId, this.auctionId, this.itemId, request)
            : this.auctionService.saveOrganizationAuctionItem(organizationId, this.auctionId, request);
        request$.subscribe({
            next: () => {
                this.saving.set(false);
                this.setStatus('success', this.itemId ? 'Auction item updated successfully.' : 'Auction item saved successfully.');
                void this.router.navigate(['/auction', this.auctionId, 'auctionitem']);
            },
            error: (error) => {
                this.saving.set(false);
                this.setStatus('error', errorMessage(error, 'Unable to save auction item.'));
            },
        });
    }
    loadAuctionItem() {
        const organizationId = this.organizationId();
        if (!organizationId || !this.auctionId) {
            return;
        }
        this.loadingItem.set(true);
        this.bidSummaryReady.set(false);
        this.setStatus('info', 'Loading auction item...');
        this.auctionService
            .getOrganizationAuctionItemDetails(organizationId, this.auctionId, this.itemId)
            .subscribe({
            next: (response) => {
                const item = objectFromApi(response, 'auctionItem', 'item');
                const imageUrl = stringValue(item.image_url ?? item.image_uri ?? item.image);
                this.itemForm.patchValue({
                    event_id: stringValue(item.event_id ?? this.auctionId),
                    name: stringValue(item.name),
                    description: stringValue(item.description),
                    category: stringValue(item.category),
                    sellby: stringValue(item.sellby),
                    image_url: imageUrl,
                    video_url: stringValue(item.video_url),
                    condition: stringValue(item.condition),
                    terms: stringValue(item.terms),
                    start_price: numberValue(item.start_price),
                    current_price: numberValue(item.current_price),
                    increment_price: numberValue(item.increment_price),
                    estimate_price: numberValue(item.estimated_value ?? item.estimate_price),
                    reserve_price: numberValue(item.reserve_price),
                    start_datetime: dateValue(item.start_datetime),
                    end_datetime: dateValue(item.end_datetime),
                    status_state: stringValue(item.status_state),
                    silent: item.silent === true,
                });
                this.previewUrl.set(imageUrl);
                this.loadingItem.set(false);
                this.loadBidSummary();
            },
            error: (error) => {
                this.loadingItem.set(false);
                this.setStatus('error', errorMessage(error, 'Unable to load auction item.'));
            },
        });
    }
    loadBidSummary() {
        const organizationId = this.organizationId();
        if (!organizationId || !this.auctionId || !this.itemId) {
            return;
        }
        this.auctionService
            .getOrganizationAuctionItemBids(organizationId, this.auctionId, this.itemId)
            .subscribe({
            next: (response) => {
                const summary = objectFromApi(response);
                this.bidSummaryReady.set(true);
                this.setStatus('info', '');
                if (numberValue(summary.total_bids) > 0) {
                    this.bidExists.set(true);
                    this.itemForm.patchValue({ current_price: numberValue(summary.highest_bid_amount) });
                }
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to verify current bids. Reload before saving.')),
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
    static ɵfac = function AuctionItemEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AuctionItemEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AuctionItemEditPage, selectors: [["app-auction-item-edit-page"]], viewQuery: function AuctionItemEditPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.selectFile = _t.first);
        } }, decls: 145, vars: 53, consts: [["uploadPrompt", ""], ["selectFile", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "auction-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/auction"], [3, "routerLink"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "terms-sections-list", "pt-4"], [1, "container-new"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], [1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "auction-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "routerLink"], ["src", "/assets/images/new-ui-image/general-information.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", "active", 3, "routerLink"], ["src", "/assets/images/new-ui-image/items.png", "alt", "", "aria-hidden", "true"], ["src", "/assets/images/new-ui-image/winners.png", "alt", "", "aria-hidden", "true"], ["src", "/assets/images/new-ui-image/downloads-buttons.png", "alt", "", "aria-hidden", "true"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "profile-settings"], [1, "data-entries-store-lists", "right-side-form"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], [1, "lightBtnText", "boldtext", "py-2", "mb-3", "px-0", "me-auto", "align-self-center"], ["ejs-button", "", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "mb-3", "align-self-center", 3, "routerLink"], [1, "tabel-data", "table-preview-box", "auction-form-card", 3, "formGroup"], [1, "edit-store-form-update"], [1, "form-row", "row", "w-100", "m-0"], [1, "form-group", "mb-2", "col-lg-6", "col-md-10", "col-sm-12", "col-12", "auction-item-column"], [1, "row"], [1, "form-group", "mb-2", "col-sm-12"], [1, "form-lable-update"], ["formControlName", "name", "placeholder", "Auction Item Name", 3, "ngClass"], ["class", "e-error", 4, "ngIf"], ["formControlName", "silent", "popupHeight", "220px", "placeholder", "Select Bidding Type", 3, "dataSource", "fields", "zIndex", "allowFiltering"], [1, "form-group", "mb-2", "col-sm-6"], ["formControlName", "start_datetime", "placeholder", "Select Event Start Date Time", 3, "strictMode", "step"], ["formControlName", "end_datetime", "placeholder", "Select Event End Date Time", 3, "strictMode", "step"], [1, "store-logo-box", "store-upload-box", "position-relative", "text-center", 3, "click"], ["class", "img-fluid uploadFileImgStoreLogo", "alt", "Auction item image", 3, "src", 4, "ngIf", "ngIfElse"], ["aria-label", "Delete image", "ejs-button", "", "type", "button", "class", "btn deleteBtnList btn-trash-action-image p-0 platform-image-delete", "title", "Remove image", 3, "keydown", "click", 4, "ngIf"], ["accept", ".jpg,.jpeg,.bmp,.gif,.png", "hidden", "", 3, "selected"], [1, "form-group", "mb-2", "col-sm-12", "auction-item-description"], ["formControlName", "description", "placeholder", "About your auction item", 3, "multiline", "ngClass"], ["formControlName", "video_url", "placeholder", "Youtube Video Link"], ["formControlName", "terms", "placeholder", "Provide your auction item terms", 3, "multiline", "ngClass"], ["formControlName", "category", "placeholder", "Category"], ["formControlName", "condition", "placeholder", "Auction item current condition"], ["formControlName", "sellby", "placeholder", "Auction item sell by"], ["formControlName", "start_price", "format", "c2", "currency", "USD", "decimals", "2", "min", "0", "placeholder", "Item starting price"], ["formControlName", "current_price", "format", "c2", "currency", "USD", "decimals", "2", "min", "0", "placeholder", "Current price", 3, "readonly"], ["formControlName", "increment_price", "format", "c2", "currency", "USD", "decimals", "2", "min", "1", "placeholder", "Item increment price"], ["formControlName", "estimate_price", "format", "c2", "currency", "USD", "decimals", "2", "min", "0", "placeholder", "Item estimated value"], ["formControlName", "reserve_price", "format", "c2", "currency", "USD", "decimals", "2", "min", "0", "placeholder", "Item reserve price"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4", "col-sm-12"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-2", 3, "click", "disabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", "py-2", 3, "routerLink"], [1, "home-config-status", 3, "ngClass"], [1, "e-error"], ["alt", "Auction item image", 1, "img-fluid", "uploadFileImgStoreLogo", 3, "src"], ["src", "/assets/home-page-configuration/uploadfile-placeholder.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "uploadFileImgStoreLogo"], ["aria-label", "Delete image", "ejs-button", "", "type", "button", "title", "Remove image", 1, "btn", "deleteBtnList", "btn-trash-action-image", "p-0", "platform-image-delete", 3, "keydown", "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"]], template: function AuctionItemEditPage_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 2)(2, "section", 3)(3, "article", 4)(4, "div", 5)(5, "h1", 6);
            i0.ɵɵtext(6);
            i0.ɵɵelementStart(7, "span", 7);
            i0.ɵɵtext(8, "Auction Item");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(9, "nav", 8)(10, "ol", 9)(11, "li", 10)(12, "a", 11);
            i0.ɵɵtext(13, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(14, "li", 10)(15, "a", 12);
            i0.ɵɵtext(16, "Auction Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(17, "li", 10)(18, "a", 13);
            i0.ɵɵtext(19, "Manage Auction Items");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(20, "li", 14);
            i0.ɵɵtext(21);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(22, "section", 15)(23, "article", 16);
            i0.ɵɵtemplate(24, AuctionItemEditPage_p_24_Template, 2, 2, "p", 17);
            i0.ɵɵelementStart(25, "div", 18)(26, "aside", 19)(27, "div", 20);
            i0.ɵɵtext(28, "Auction");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(29, "button", 21);
            i0.ɵɵelement(30, "img", 22);
            i0.ɵɵelementStart(31, "span");
            i0.ɵɵtext(32, "Information");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(33, "div", 20);
            i0.ɵɵtext(34, "Catalog");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(35, "button", 23);
            i0.ɵɵelement(36, "img", 24);
            i0.ɵɵelementStart(37, "span");
            i0.ɵɵtext(38, "Auction Items");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(39, "div", 20);
            i0.ɵɵtext(40, "Orders");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(41, "button", 21);
            i0.ɵɵelement(42, "img", 25);
            i0.ɵɵelementStart(43, "span");
            i0.ɵɵtext(44, "Auction Winners");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(45, "div", 20);
            i0.ɵɵtext(46, "Resources");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(47, "button", 21);
            i0.ɵɵelement(48, "img", 26);
            i0.ɵɵelementStart(49, "span");
            i0.ɵɵtext(50, "Downloads");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(51, "section", 27)(52, "div", 28)(53, "div", 29)(54, "div", 30)(55, "div", 31)(56, "a", 32);
            i0.ɵɵtext(57);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(58, "a", 33);
            i0.ɵɵtext(59, "Go Back");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(60, "div", 34)(61, "form", 35)(62, "div", 36)(63, "div", 37)(64, "div", 38)(65, "div", 39)(66, "label", 40);
            i0.ɵɵtext(67, "Auction Item Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(68, "ejs-textbox", 41);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(69, AuctionItemEditPage_small_69_Template, 2, 0, "small", 42);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(70, "div", 39)(71, "label", 40);
            i0.ɵɵtext(72, "Bidding Type");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(73, "ejs-dropdownlist", 43);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(74, "div", 44)(75, "label", 40);
            i0.ɵɵtext(76, "Start Date Time");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(77, "ejs-datetimepicker", 45);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(78, "div", 44)(79, "label", 40);
            i0.ɵɵtext(80, "End Date Time");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(81, "ejs-datetimepicker", 46);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(82, "div", 39)(83, "label", 40);
            i0.ɵɵtext(84, "Item Image");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(85, "div", 47);
            i0.ɵɵlistener("click", function AuctionItemEditPage_Template_div_click_85_listener() { i0.ɵɵrestoreView(_r1); const selectFile_r3 = i0.ɵɵreference(91); return i0.ɵɵresetView(selectFile_r3.click()); });
            i0.ɵɵtemplate(86, AuctionItemEditPage_img_86_Template, 1, 1, "img", 48)(87, AuctionItemEditPage_ng_template_87_Template, 1, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor)(89, AuctionItemEditPage_button_89_Template, 2, 0, "button", 49);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(90, "app-file-picker", 50, 1);
            i0.ɵɵlistener("selected", function AuctionItemEditPage_Template_app_file_picker_selected_90_listener($event) { return ctx.clickUpload($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(92, "div", 51)(93, "label", 40);
            i0.ɵɵtext(94, "Item Description");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(95, "ejs-textbox", 52);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(96, AuctionItemEditPage_small_96_Template, 2, 0, "small", 42);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(97, "div", 37)(98, "div", 38)(99, "div", 39)(100, "label", 40);
            i0.ɵɵtext(101, "Video Link");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(102, "ejs-textbox", 53);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(103, "div", 39)(104, "label", 40);
            i0.ɵɵtext(105, "Item Terms");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(106, "ejs-textbox", 54);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtemplate(107, AuctionItemEditPage_small_107_Template, 2, 0, "small", 42);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(108, "div", 39)(109, "label", 40);
            i0.ɵɵtext(110, "Item Category");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(111, "ejs-textbox", 55);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(112, "div", 39)(113, "label", 40);
            i0.ɵɵtext(114, "Item Condition");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(115, "ejs-textbox", 56);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(116, "div", 39)(117, "label", 40);
            i0.ɵɵtext(118, "Item Sell By");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(119, "ejs-textbox", 57);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(120, "div", 44)(121, "label", 40);
            i0.ɵɵtext(122, "Item Starting Price");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(123, "ejs-numerictextbox", 58);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(124, "div", 44)(125, "label", 40);
            i0.ɵɵtext(126, "Current Price");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(127, "ejs-numerictextbox", 59);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(128, "div", 44)(129, "label", 40);
            i0.ɵɵtext(130, "Item Increment Price");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(131, "ejs-numerictextbox", 60);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(132, "div", 44)(133, "label", 40);
            i0.ɵɵtext(134, "Item Estimated Value");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(135, "ejs-numerictextbox", 61);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(136, "div", 39)(137, "label", 40);
            i0.ɵɵtext(138, "Item Reserve Price");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(139, "ejs-numerictextbox", 62);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(140, "div", 63)(141, "button", 64);
            i0.ɵɵlistener("click", function AuctionItemEditPage_Template_button_click_141_listener() { return ctx.saveAuctionItem(); });
            i0.ɵɵtext(142, " Save Auction Item ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(143, "button", 65);
            i0.ɵɵtext(144, " Cancel ");
            i0.ɵɵelementEnd()()()()()()()()()()();
        } if (rf & 2) {
            const uploadPrompt_r5 = i0.ɵɵreference(88);
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" ", ctx.itemId ? "Edit" : "Add", " ");
            i0.ɵɵadvance(12);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(33, _c1, ctx.auctionId));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", ctx.itemId ? "Edit Auction Item" : "Add Auction Item", " ");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(35, _c2, ctx.auctionId));
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(37, _c1, ctx.auctionId));
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(39, _c3, ctx.auctionId));
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(41, _c4, ctx.auctionId));
            i0.ɵɵadvance(10);
            i0.ɵɵtextInterpolate(ctx.itemId ? "Edit Auction Item" : "Add Auction Item");
            i0.ɵɵadvance();
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(43, _c1, ctx.auctionId));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("formGroup", ctx.itemForm);
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(45, _c5, ctx.showFieldError("name")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("name"));
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("dataSource", ctx.biddingTypes)("fields", ctx.biddingTypeFields)("zIndex", 1100)("allowFiltering", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("strictMode", true)("step", 15);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("strictMode", true)("step", 15);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("ngIf", ctx.previewUrl())("ngIfElse", uploadPrompt_r5);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.previewUrl());
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("multiline", true)("ngClass", i0.ɵɵpureFunction1(47, _c5, ctx.showFieldError("description")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("description"));
            i0.ɵɵadvance(6);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("multiline", true)("ngClass", i0.ɵɵpureFunction1(49, _c5, ctx.showFieldError("terms")));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showFieldError("terms"));
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("readonly", ctx.bidExists());
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.saving() || ctx.loadingItem() || !!ctx.itemId && !ctx.bidSummaryReady());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(51, _c1, ctx.auctionId));
        } }, dependencies: [AccountWorkspaceHeaderComponent,
            FilePickerComponent,
            ButtonModule, i1.ButtonComponent, DateTimePickerModule, i2.DateTimePickerComponent, DropDownListModule, i3.DropDownListComponent, NgClass,
            NgIf,
            NumericTextBoxModule, i4.NumericTextBoxComponent, ReactiveFormsModule, i5.ɵNgNoValidate, i5.NgControlStatus, i5.NgControlStatusGroup, i5.FormGroupDirective, i5.FormControlName, RouterLink,
            TextBoxModule, i4.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AuctionItemEditPage, [{
        type: Component,
        args: [{ selector: 'app-auction-item-edit-page', imports: [
                    AccountWorkspaceHeaderComponent,
                    FilePickerComponent,
                    ButtonModule,
                    DateTimePickerModule,
                    DropDownListModule,
                    NgClass,
                    NgIf,
                    NumericTextBoxModule,
                    ReactiveFormsModule,
                    RouterLink,
                    TextBoxModule,
                ], template: "<app-account-workspace-header />\n\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page web-campaign-edit-page auction-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"features-content position-relative\">\n        <h1 class=\"banner-title mb-4 text-white\">\n          {{ itemId ? 'Edit' : 'Add' }} <span class=\"light-text\">Auction Item</span>\n        </h1>\n        <nav aria-label=\"breadcrumb\">\n          <ol class=\"breadcrumb breadcrumb-header\">\n            <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n            <li class=\"breadcrumb-item\"><a routerLink=\"/auction\">Auction Management</a></li>\n            <li class=\"breadcrumb-item\">\n              <a [routerLink]=\"['/auction', auctionId, 'auctionitem']\">Manage Auction Items</a>\n            </li>\n            <li class=\"breadcrumb-item active\" aria-current=\"page\">\n              {{ itemId ? 'Edit Auction Item' : 'Add Auction Item' }}\n            </li>\n          </ol>\n        </nav>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list pt-4\">\n    <article class=\"container-new\">\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu auction-sidebar\"\n        >\n          <div class=\"web-menu-section-heading\">Auction</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [routerLink]=\"['/auction/edit', auctionId]\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/general-information.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Information</span>\n          </button>\n          <div class=\"web-menu-section-heading\">Catalog</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item active\"\n            [routerLink]=\"['/auction', auctionId, 'auctionitem']\"\n          >\n            <img src=\"/assets/images/new-ui-image/items.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Auction Items</span\n            >\n          </button>\n          <div class=\"web-menu-section-heading\">Orders</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [routerLink]=\"['/auction/winners', auctionId]\"\n          >\n            <img src=\"/assets/images/new-ui-image/winners.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Auction Winners</span\n            >\n          </button>\n          <div class=\"web-menu-section-heading\">Resources</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [routerLink]=\"['/auction', auctionId, 'downloads']\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/downloads-buttons.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Downloads</span>\n          </button>\n        </aside>\n\n        <section class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"profile-settings\">\n            <div class=\"data-entries-store-lists right-side-form\">\n              <div class=\"action-buttons-top-table\">\n                <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n                  <a class=\"lightBtnText boldtext py-2 mb-3 px-0 me-auto align-self-center\">{{\n                    itemId ? 'Edit Auction Item' : 'Add Auction Item'\n                  }}</a>\n                  <a\n                    ejs-button\n                    [routerLink]=\"['/auction', auctionId, 'auctionitem']\"\n                    class=\"ga-back-button btn custom-btn lightBtn py-2 mb-3 align-self-center\"\n                    >Go Back</a\n                  >\n                </div>\n              </div>\n            </div>\n            <div class=\"tabel-data table-preview-box auction-form-card\" [formGroup]=\"itemForm\">\n              <form class=\"edit-store-form-update\">\n                <div class=\"form-row row w-100 m-0\">\n                  <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12 col-12 auction-item-column\">\n                    <div class=\"row\">\n                      <div class=\"form-group mb-2 col-sm-12\">\n                        <label class=\"form-lable-update\">Auction Item Name</label>\n                        <ejs-textbox\n                          formControlName=\"name\"\n                          placeholder=\"Auction Item Name\"\n                          [ngClass]=\"{ 'is-invalid': showFieldError('name') }\"\n                        ></ejs-textbox>\n                        <small class=\"e-error\" *ngIf=\"showFieldError('name')\"\n                          >Auction Item Name is required</small\n                        >\n                      </div>\n                      <div class=\"form-group mb-2 col-sm-12\">\n                        <label class=\"form-lable-update\">Bidding Type</label>\n                        <ejs-dropdownlist\n                          formControlName=\"silent\"\n                          [dataSource]=\"biddingTypes\"\n                          [fields]=\"biddingTypeFields\"\n                          popupHeight=\"220px\"\n                          placeholder=\"Select Bidding Type\"\n                          [zIndex]=\"1100\"\n                          [allowFiltering]=\"true\"\n                        ></ejs-dropdownlist>\n                      </div>\n                      <div class=\"form-group mb-2 col-sm-6\">\n                        <label class=\"form-lable-update\">Start Date Time</label>\n                        <ejs-datetimepicker\n                          formControlName=\"start_datetime\"\n                          [strictMode]=\"true\"\n                          [step]=\"15\"\n                          placeholder=\"Select Event Start Date Time\"\n                        ></ejs-datetimepicker>\n                      </div>\n                      <div class=\"form-group mb-2 col-sm-6\">\n                        <label class=\"form-lable-update\">End Date Time</label>\n                        <ejs-datetimepicker\n                          formControlName=\"end_datetime\"\n                          [strictMode]=\"true\"\n                          [step]=\"15\"\n                          placeholder=\"Select Event End Date Time\"\n                        ></ejs-datetimepicker>\n                      </div>\n                      <div class=\"form-group mb-2 col-sm-12\">\n                        <label class=\"form-lable-update\">Item Image</label>\n                        <div\n                          class=\"store-logo-box store-upload-box position-relative text-center\"\n                          (click)=\"selectFile.click()\"\n                        >\n                          <img\n                            *ngIf=\"previewUrl(); else uploadPrompt\"\n                            [src]=\"previewUrl()\"\n                            class=\"img-fluid uploadFileImgStoreLogo\"\n                            alt=\"Auction item image\"\n                          />\n                          <ng-template #uploadPrompt\n                            ><img\n                              src=\"/assets/home-page-configuration/uploadfile-placeholder.png\"\n                              class=\"img-fluid uploadFileImgStoreLogo\"\n                              alt=\"\"\n                              aria-hidden=\"true\"\n                          /></ng-template>\n                          <button\n                            (keydown)=\"$event.stopPropagation()\"\n                            aria-label=\"Delete image\"\n                            ejs-button\n                            *ngIf=\"previewUrl()\"\n                            type=\"button\"\n                            class=\"btn deleteBtnList btn-trash-action-image p-0 platform-image-delete\"\n                            title=\"Remove image\"\n                            (click)=\"$event.stopPropagation(); removeImage($event)\"\n                          >\n                            <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                          </button>\n                        </div>\n                        <app-file-picker\n                          #selectFile\n                          accept=\".jpg,.jpeg,.bmp,.gif,.png\"\n                          hidden\n                          (selected)=\"clickUpload($event)\"\n                        ></app-file-picker>\n                      </div>\n                      <div class=\"form-group mb-2 col-sm-12 auction-item-description\">\n                        <label class=\"form-lable-update\">Item Description</label>\n                        <ejs-textbox\n                          [multiline]=\"true\"\n                          formControlName=\"description\"\n                          placeholder=\"About your auction item\"\n                          [ngClass]=\"{ 'is-invalid': showFieldError('description') }\"\n                        ></ejs-textbox>\n                        <small class=\"e-error\" *ngIf=\"showFieldError('description')\"\n                          >Item Description is required</small\n                        >\n                      </div>\n                    </div>\n                  </div>\n\n                  <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12 col-12 auction-item-column\">\n                    <div class=\"row\">\n                      <div class=\"form-group mb-2 col-sm-12\">\n                        <label class=\"form-lable-update\">Video Link</label>\n                        <ejs-textbox\n                          formControlName=\"video_url\"\n                          placeholder=\"Youtube Video Link\"\n                        ></ejs-textbox>\n                      </div>\n                      <div class=\"form-group mb-2 col-sm-12\">\n                        <label class=\"form-lable-update\">Item Terms</label>\n                        <ejs-textbox\n                          [multiline]=\"true\"\n                          formControlName=\"terms\"\n                          placeholder=\"Provide your auction item terms\"\n                          [ngClass]=\"{ 'is-invalid': showFieldError('terms') }\"\n                        ></ejs-textbox>\n                        <small class=\"e-error\" *ngIf=\"showFieldError('terms')\"\n                          >Item Terms is required</small\n                        >\n                      </div>\n                      <div class=\"form-group mb-2 col-sm-12\">\n                        <label class=\"form-lable-update\">Item Category</label>\n                        <ejs-textbox\n                          formControlName=\"category\"\n                          placeholder=\"Category\"\n                        ></ejs-textbox>\n                      </div>\n                      <div class=\"form-group mb-2 col-sm-12\">\n                        <label class=\"form-lable-update\">Item Condition</label>\n                        <ejs-textbox\n                          formControlName=\"condition\"\n                          placeholder=\"Auction item current condition\"\n                        ></ejs-textbox>\n                      </div>\n                      <div class=\"form-group mb-2 col-sm-12\">\n                        <label class=\"form-lable-update\">Item Sell By</label>\n                        <ejs-textbox\n                          formControlName=\"sellby\"\n                          placeholder=\"Auction item sell by\"\n                        ></ejs-textbox>\n                      </div>\n                      <div class=\"form-group mb-2 col-sm-6\">\n                        <label class=\"form-lable-update\">Item Starting Price</label>\n                        <ejs-numerictextbox\n                          formControlName=\"start_price\"\n                          format=\"c2\"\n                          currency=\"USD\"\n                          decimals=\"2\"\n                          min=\"0\"\n                          placeholder=\"Item starting price\"\n                        ></ejs-numerictextbox>\n                      </div>\n                      <div class=\"form-group mb-2 col-sm-6\">\n                        <label class=\"form-lable-update\">Current Price</label>\n                        <ejs-numerictextbox\n                          formControlName=\"current_price\"\n                          format=\"c2\"\n                          currency=\"USD\"\n                          decimals=\"2\"\n                          min=\"0\"\n                          placeholder=\"Current price\"\n                          [readonly]=\"bidExists()\"\n                        ></ejs-numerictextbox>\n                      </div>\n                      <div class=\"form-group mb-2 col-sm-6\">\n                        <label class=\"form-lable-update\">Item Increment Price</label>\n                        <ejs-numerictextbox\n                          formControlName=\"increment_price\"\n                          format=\"c2\"\n                          currency=\"USD\"\n                          decimals=\"2\"\n                          min=\"1\"\n                          placeholder=\"Item increment price\"\n                        ></ejs-numerictextbox>\n                      </div>\n                      <div class=\"form-group mb-2 col-sm-6\">\n                        <label class=\"form-lable-update\">Item Estimated Value</label>\n                        <ejs-numerictextbox\n                          formControlName=\"estimate_price\"\n                          format=\"c2\"\n                          currency=\"USD\"\n                          decimals=\"2\"\n                          min=\"0\"\n                          placeholder=\"Item estimated value\"\n                        ></ejs-numerictextbox>\n                      </div>\n                      <div class=\"form-group mb-2 col-sm-12\">\n                        <label class=\"form-lable-update\">Item Reserve Price</label>\n                        <ejs-numerictextbox\n                          formControlName=\"reserve_price\"\n                          format=\"c2\"\n                          currency=\"USD\"\n                          decimals=\"2\"\n                          min=\"0\"\n                          placeholder=\"Item reserve price\"\n                        ></ejs-numerictextbox>\n                      </div>\n                    </div>\n                  </div>\n\n                  <div\n                    class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4 col-sm-12\"\n                  >\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn greenBtn py-2 me-2\"\n                      [disabled]=\"saving() || loadingItem() || (!!itemId && !bidSummaryReady())\"\n                      (click)=\"saveAuctionItem()\"\n                    >\n                      Save Auction Item\n                    </button>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn pinkBtn py-2\"\n                      [routerLink]=\"['/auction', auctionId, 'auctionitem']\"\n                    >\n                      Cancel\n                    </button>\n                  </div>\n                </div>\n              </form>\n            </div>\n          </div>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, { selectFile: [{
            type: ViewChild,
            args: ['selectFile']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AuctionItemEditPage, { className: "AuctionItemEditPage", filePath: "src/app/features/auction/auction-item-edit.page.ts", lineNumber: 33 }); })();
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
