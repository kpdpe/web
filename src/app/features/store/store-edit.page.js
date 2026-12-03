import { RegistrationAdditionalInfoComponent } from '../../shared/registration-additional-info/registration-additional-info.component';
import { HomePageConfigurationService } from '../home-page-configuration/home-page-configuration.service';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { CheckBoxSelectionService, MultiSelectModule } from '@syncfusion/ej2-angular-dropdowns';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { CodeSnippetDialogComponent, } from '../../shared/downloads/code-snippet-dialog.component';
import { appEnvironment } from '../../core/config/app-environment';
import { confirmAction } from '../../shared/ui/confirm-action';
import { DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { switchMap, finalize, of, tap } from 'rxjs';
import { StoreNavigationComponent } from './store-navigation.component';
import { StoreGuideComponent } from './store-guide.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { NgClass, NgIf } from '@angular/common';
import { Component, ViewChild, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CampaignService } from '../campaign/campaign.service';
import { arrayFromApi, objectFromApi, StoreService } from './store.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-grids";
import * as i2 from "@syncfusion/ej2-angular-dropdowns";
import * as i3 from "@syncfusion/ej2-angular-buttons";
import * as i4 from "@angular/forms";
import * as i5 from "@syncfusion/ej2-angular-inputs";
const _c0 = ["selectFile"];
const _c1 = a0 => ({ "is-invalid": a0 });
const _c2 = a0 => ["/store", a0, "item", "add"];
const _c3 = (a0, a1) => ["/store", a0, "item", "edit", a1];
const _c4 = () => ({ "aria-label": "Select Store Items" });
function StoreEditPage_p_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 37);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function StoreEditPage_div_39_small_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 68);
    i0.ɵɵtext(1, "Name is required");
    i0.ɵɵelementEnd();
} }
function StoreEditPage_div_39_small_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 68);
    i0.ɵɵtext(1, "Campaign Association is required");
    i0.ɵɵelementEnd();
} }
function StoreEditPage_div_39_small_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 68);
    i0.ɵɵtext(1, "Description is required");
    i0.ɵɵelementEnd();
} }
function StoreEditPage_div_39_img_29_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 69);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("src", ctx_r0.previewUrl(), i0.ɵɵsanitizeUrl);
} }
function StoreEditPage_div_39_ng_template_30_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 70);
} }
function StoreEditPage_div_39_button_32_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 71);
    i0.ɵɵlistener("keydown", function StoreEditPage_div_39_button_32_Template_button_keydown_0_listener($event) { return $event.stopPropagation(); })("click", function StoreEditPage_div_39_button_32_Template_button_click_0_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(2); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r0.removeImage($event)); });
    i0.ɵɵelement(1, "i", 72);
    i0.ɵɵelementEnd();
} }
function StoreEditPage_div_39_div_35_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 60)(1, "label", 73);
    i0.ɵɵtext(2, "Make available on Web Page");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-switch", 74);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
} }
function StoreEditPage_div_39_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 38)(1, "form")(2, "div", 6)(3, "div", 39)(4, "section", 40)(5, "h2", 41);
    i0.ɵɵtext(6, "Store Details");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 42)(8, "label", 43);
    i0.ɵɵtext(9, "Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(10, "ejs-textbox", 44);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(11, StoreEditPage_div_39_small_11_Template, 2, 0, "small", 45);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "div", 42)(13, "label", 46);
    i0.ɵɵtext(14, "Campaign Association");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(15, "ejs-dropdownlist", 47);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(16, StoreEditPage_div_39_small_16_Template, 2, 0, "small", 45);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "div", 48)(18, "label", 49);
    i0.ɵɵtext(19, "Description");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(20, "ejs-textbox", 50);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(21, StoreEditPage_div_39_small_21_Template, 2, 0, "small", 45);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(22, "section", 51)(23, "h2", 52);
    i0.ɵɵtext(24, "Media & Visibility");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "div", 53)(26, "label", 54);
    i0.ɵɵtext(27, "Logo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "div", 55);
    i0.ɵɵlistener("dragover", function StoreEditPage_div_39_Template_div_dragover_28_listener($event) { return $event.preventDefault(); })("drop", function StoreEditPage_div_39_Template_div_drop_28_listener($event) { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.dropImage($event)); })("keydown.enter", function StoreEditPage_div_39_Template_div_keydown_enter_28_listener() { i0.ɵɵrestoreView(_r2); const selectFile_r3 = i0.ɵɵreference(34); return i0.ɵɵresetView(selectFile_r3.click()); })("keydown.space", function StoreEditPage_div_39_Template_div_keydown_space_28_listener($event) { i0.ɵɵrestoreView(_r2); const selectFile_r3 = i0.ɵɵreference(34); $event.preventDefault(); return i0.ɵɵresetView(selectFile_r3.click()); })("click", function StoreEditPage_div_39_Template_div_click_28_listener() { i0.ɵɵrestoreView(_r2); const selectFile_r3 = i0.ɵɵreference(34); return i0.ɵɵresetView(selectFile_r3.click()); });
    i0.ɵɵtemplate(29, StoreEditPage_div_39_img_29_Template, 1, 1, "img", 56)(30, StoreEditPage_div_39_ng_template_30_Template, 1, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor)(32, StoreEditPage_div_39_button_32_Template, 2, 0, "button", 57);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(33, "app-file-picker", 58, 1);
    i0.ɵɵlistener("selected", function StoreEditPage_div_39_Template_app_file_picker_selected_33_listener($event) { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.clickUpload($event)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(35, StoreEditPage_div_39_div_35_Template, 4, 0, "div", 59);
    i0.ɵɵelementStart(36, "div", 60)(37, "label", 61);
    i0.ɵɵtext(38, "Additional Information Required");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(39, "ejs-switch", 62);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(40, "div", 63);
    i0.ɵɵelement(41, "app-registration-additional-info", 64);
    i0.ɵɵelementStart(42, "div", 65)(43, "button", 66);
    i0.ɵɵlistener("click", function StoreEditPage_div_39_Template_button_click_43_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.saveStore()); });
    i0.ɵɵtext(44);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(45, "button", 67);
    i0.ɵɵlistener("click", function StoreEditPage_div_39_Template_button_click_45_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.cancel()); });
    i0.ɵɵtext(46, " Cancel ");
    i0.ɵɵelementEnd()()()()()();
} if (rf & 2) {
    const uploadPrompt_r5 = i0.ɵɵreference(31);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("formGroup", ctx_r0.storeForm);
    i0.ɵɵadvance(10);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(21, _c1, ctx_r0.showFieldError("storeName")));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showFieldError("storeName"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("allowFiltering", true)("zIndex", 1100)("fields", ctx_r0.campaignFields)("dataSource", ctx_r0.campaigns());
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showFieldError("campaign_id"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("multiline", true)("ngClass", i0.ɵɵpureFunction1(23, _c1, ctx_r0.showFieldError("description")));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showFieldError("description"));
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("ngIf", ctx_r0.previewUrl())("ngIfElse", uploadPrompt_r5);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r0.previewUrl());
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r0.storeId);
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("hidden", !ctx_r0.storeForm.controls.required_additional_info.value)("enabled", ctx_r0.storeForm.controls.required_additional_info.value)("heading", ctx_r0.storeId ? "Attendee Information Request" : "Buyer Information Request")("moduleId", ctx_r0.storeId);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.saving() || !ctx_r0.loaded() || ctx_r0.storeId && !ctx_r0.itemsLoaded());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.saving() ? "Saving store\u2026" : "Save Store", " ");
} }
function StoreEditPage_Conditional_40_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 76);
    i0.ɵɵtext(1, "Go To Store Page");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("href", ctx_r0.storeUrl(), i0.ɵɵsanitizeUrl);
} }
function StoreEditPage_Conditional_40_ng_template_11_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "a", 82);
    i0.ɵɵelement(1, "i", 83);
    i0.ɵɵtext(2, " Edit");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 84);
    i0.ɵɵlistener("click", function StoreEditPage_Conditional_40_ng_template_11_Template_button_click_3_listener() { const item_r7 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.deleteItem(item_r7)); });
    i0.ɵɵelement(4, "i", 85);
    i0.ɵɵtext(5, " Delete ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r7 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction2(1, _c3, ctx_r0.storeId, item_r7.storefront_item_id));
} }
function StoreEditPage_Conditional_40_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h2");
    i0.ɵɵtext(1, "Store Items");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "a", 75);
    i0.ɵɵtext(3, "Add Store Item");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(4, StoreEditPage_Conditional_40_Conditional_4_Template, 2, 1, "a", 76);
    i0.ɵɵelementStart(5, "ejs-grid", 77)(6, "e-columns");
    i0.ɵɵelement(7, "e-column", 78)(8, "e-column", 79)(9, "e-column", 80);
    i0.ɵɵelementStart(10, "e-column", 81);
    i0.ɵɵtemplate(11, StoreEditPage_Conditional_40_ng_template_11_Template, 6, 4, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(5, _c2, ctx_r0.storeId));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r0.storeOpen() ? 4 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.items())("allowPaging", true)("allowSorting", true);
} }
function StoreEditPage_Conditional_41_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 34)(1, "h2", 86);
    i0.ɵɵtext(2, "Import Store Items");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 87)(4, "ejs-multiselect", 88);
    i0.ɵɵlistener("change", function StoreEditPage_Conditional_41_Template_ejs_multiselect_change_4_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectedImportIds.set($event.value || [])); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 89)(6, "button", 90);
    i0.ɵɵlistener("click", function StoreEditPage_Conditional_41_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.importSelectedItems()); });
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r0.importItems())("fields", ctx_r0.itemFields)("value", ctx_r0.selectedImportIds())("showSelectAll", true)("showDropDownIcon", true)("allowFiltering", true)("zIndex", 1100)("htmlAttributes", i0.ɵɵpureFunction0(10, _c4));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.importing() || !ctx_r0.selectedImportIds().length);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.importing() ? "Importing\u2026" : "Import", " ");
} }
function StoreEditPage_Conditional_42_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 100);
    i0.ɵɵlistener("click", function StoreEditPage_Conditional_42_Conditional_13_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.download("qrcode")); });
    i0.ɵɵelement(1, "i", 101);
    i0.ɵɵtext(2, " Download QR Code ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r0.downloading());
} }
function StoreEditPage_Conditional_42_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.loaded() ? "Download is not available" : "Loading store\u2026");
} }
function StoreEditPage_Conditional_42_Conditional_26_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 100);
    i0.ɵɵlistener("click", function StoreEditPage_Conditional_42_Conditional_26_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r10); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.download("block")); });
    i0.ɵɵelement(1, "i", 101);
    i0.ɵɵtext(2, " Download Store IFrame ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r0.downloading());
} }
function StoreEditPage_Conditional_42_Conditional_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.loaded() ? "Download is not available" : "Loading store\u2026");
} }
function StoreEditPage_Conditional_42_Conditional_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 99);
    i0.ɵɵtext(1, "Preparing your download\u2026");
    i0.ɵɵelementEnd();
} }
function StoreEditPage_Conditional_42_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 35)(1, "div", 91)(2, "article", 92)(3, "h2");
    i0.ɵɵtext(4, "QR Code Web Page Link");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 93);
    i0.ɵɵelement(6, "img", 94);
    i0.ɵɵelementStart(7, "div", 95)(8, "div")(9, "h3");
    i0.ɵɵtext(10, "QR Code Download");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "p");
    i0.ɵɵtext(12, "Scan will Link to Store Web Page");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(13, StoreEditPage_Conditional_42_Conditional_13_Template, 3, 1, "button", 96)(14, StoreEditPage_Conditional_42_Conditional_14_Template, 2, 1, "span");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(15, "article", 92)(16, "h2");
    i0.ɵɵtext(17, "IFrame Block");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "div", 97);
    i0.ɵɵelement(19, "img", 98);
    i0.ɵɵelementStart(20, "div", 95)(21, "div")(22, "h3");
    i0.ɵɵtext(23, "HTML Block");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "p");
    i0.ɵɵtext(25, "Place on your page to IFrame");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(26, StoreEditPage_Conditional_42_Conditional_26_Template, 3, 1, "button", 96)(27, StoreEditPage_Conditional_42_Conditional_27_Template, 2, 1, "span");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵconditionalCreate(28, StoreEditPage_Conditional_42_Conditional_28_Template, 2, 0, "p", 99);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(13);
    i0.ɵɵconditional(ctx_r0.loaded() && ctx_r0.storeOpen() ? 13 : 14);
    i0.ɵɵadvance(13);
    i0.ɵɵconditional(ctx_r0.loaded() && ctx_r0.storeOpen() ? 26 : 27);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r0.downloading() ? 28 : -1);
} }
function StoreEditPage_Conditional_43_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-code-snippet-dialog", 102);
    i0.ɵɵlistener("closed", function StoreEditPage_Conditional_43_Template_app_code_snippet_dialog_closed_0_listener() { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.downloadSnippet.set(null)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("snippet", ctx);
} }
export class StoreEditPage {
    selectFile;
    fb = inject(FormBuilder);
    sessions = inject(AuthSessionService);
    storeService = inject(StoreService);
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
    previewUrl = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "previewUrl" }] : /* istanbul ignore next */ []));
    campaignFields = { text: 'name', value: 'campaign_id' };
    dashboard = inject(HomePageConfigurationService);
    downloads = inject(AssetDownloadService);
    destroyRef = inject(DestroyRef);
    section = signal('information', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "section" }] : /* istanbul ignore next */ []));
    items = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "items" }] : /* istanbul ignore next */ []));
    importItems = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "importItems" }] : /* istanbul ignore next */ []));
    selectedImportIds = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedImportIds" }] : /* istanbul ignore next */ []));
    importing = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "importing" }] : /* istanbul ignore next */ []));
    downloading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "downloading" }] : /* istanbul ignore next */ []));
    downloadSnippet = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "downloadSnippet" }] : /* istanbul ignore next */ []));
    storeOpen = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "storeOpen" }] : /* istanbul ignore next */ []));
    loaded = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loaded" }] : /* istanbul ignore next */ []));
    itemsLoaded = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "itemsLoaded" }] : /* istanbul ignore next */ []));
    itemFields = { text: 'importLabel', value: 'storefront_item_id' };
    storeId = '';
    uploadedImage = '';
    deleteImage = false;
    savedCampaign = null;
    storeForm = this.fb.nonNullable.group({
        storeName: ['', [Validators.required, Validators.pattern(/\S/)]],
        campaign_id: ['', Validators.required],
        description: ['', [Validators.required, Validators.pattern(/\S/)]],
        image_url: [''],
        open: [false],
        required_additional_info: [false],
    });
    ngOnInit() {
        this.storeId = stringValue(this.route.snapshot.paramMap.get('storeid'));
        this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
            const section = params.get('section');
            this.section.set(this.storeId && (section === 'import' || section === 'downloads') ? section : 'information');
        });
        this.loaded.set(!this.storeId);
        this.loadCampaigns();
        if (this.storeId) {
            this.loadStore();
            this.storeForm.controls.open.disable();
            this.storeService
                .getOrganizationStoreItems(stringValue(organizationIdFor(this.sessions.session())), this.storeId)
                .subscribe({
                next: (response) => {
                    this.itemsLoaded.set(true);
                    this.items.set(arrayFromApi(response, 'items', 'storeitems'));
                    if (this.items().length)
                        this.storeForm.controls.open.enable();
                    else
                        this.storeForm.controls.open.setValue(false);
                    this.loadImportItems();
                },
                error: () => this.setStatus('error', 'Unable to verify store items. Store visibility cannot be changed.'),
            });
        }
    }
    showFieldError(field) {
        const control = this.storeForm.controls[field];
        return control.invalid && (control.touched || control.dirty);
    }
    goToItems() {
        void this.router.navigate(['/store/items', this.storeId]);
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
    saveStore() {
        if (this.saving() || !this.loaded() || (this.storeId && !this.itemsLoaded()))
            return;
        if (this.storeForm.invalid) {
            this.storeForm.markAllAsTouched();
            return;
        }
        const session = this.sessions.session();
        const organizationId = stringValue(organizationIdFor(session));
        if (!session || !organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        const value = this.storeForm.getRawValue();
        const request = {
            account_id: session.accountId,
            owner_account_id: organizationId,
            storefront_id: this.storeId || undefined,
            name: value.storeName,
            campaign_id: value.campaign_id || undefined,
            description: value.description,
            image: this.uploadedImage ? this.uploadedImage.split(',')[1] : undefined,
            image_url: value.image_url || undefined,
            delete_image: this.deleteImage,
            require_additional_info: value.required_additional_info,
            open: this.items().length > 0 && value.open,
        };
        this.saving.set(true);
        const request$ = this.storeId
            ? this.storeService.updateOrganizationStore(this.storeId, request)
            : this.storeService.saveOrganizationStore(request);
        request$.subscribe({
            next: (response) => {
                this.saving.set(false);
                if (!this.storeId && !objectFromApi(response, 'storefront').storefront_id) {
                    this.setStatus('error', 'The server did not confirm store creation. Please check the store list before retrying.');
                    return;
                }
                this.setStatus('success', this.storeId ? 'Store updated successfully.' : 'Store saved successfully.');
                void this.router.navigate(['/store']);
            },
            error: (error) => {
                this.saving.set(false);
                this.setStatus('error', errorMessage(error, 'Unable to save store.'));
            },
        });
    }
    cancel() {
        void this.router.navigate(['/store']);
    }
    loadCampaigns() {
        const organizationId = stringValue(organizationIdFor(this.sessions.session()));
        if (!organizationId) {
            return;
        }
        this.dashboard.getDashboardInfo(organizationId).subscribe({
            next: (response) => {
                const dashboard = response;
                const campaigns = (dashboard.open_campaigns ?? []).map((campaign) => ({
                    campaign_id: campaign.qrcode_id.trim(),
                    name: campaign.campaign,
                }));
                this.campaigns.set(campaigns);
                this.restoreSavedCampaignOption();
                if (!this.storeId && !this.storeForm.controls.campaign_id.value && campaigns.length) {
                    this.storeForm.controls.campaign_id.setValue(campaigns[0].campaign_id);
                }
            },
            error: () => this.setStatus('error', 'Unable to load campaign associations. Please retry.'),
        });
    }
    loadStore() {
        const organizationId = stringValue(organizationIdFor(this.sessions.session()));
        if (!organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        this.setStatus('info', 'Loading store...');
        this.storeService.getOrganizationStoreDetails(organizationId, this.storeId).subscribe({
            next: (response) => {
                const store = objectFromApi(response, 'store', 'storefront');
                if (!store.storefront_id && !store.name && !store.storeName) {
                    this.setStatus('error', 'Store details were not returned. Please return to the store list.');
                    return;
                }
                const imageUrl = stringValue(store.image_url ?? store.image_uri ?? store.image);
                this.storeForm.patchValue({
                    storeName: stringValue(store.name ?? store.storeName),
                    campaign_id: stringValue(store.campaign_id).trim(),
                    description: stringValue(store.description),
                    image_url: imageUrl,
                    open: store.open === true && (!this.itemsLoaded() || this.items().length > 0),
                    required_additional_info: store.require_additional_info === true,
                });
                this.savedCampaign = store.campaign_id?.trim()
                    ? {
                        campaign_id: store.campaign_id.trim(),
                        name: store.campaign || store.campaign_id.trim(),
                    }
                    : null;
                this.restoreSavedCampaignOption();
                this.loaded.set(true);
                this.storeOpen.set(store.open === true);
                this.previewUrl.set(imageUrl);
                this.setStatus('info', '');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load store.')),
        });
    }
    storeUrl() {
        return (appEnvironment.campaignSiteUrl +
            '/shop/' +
            encodeURIComponent(this.storeId) +
            '?organizationid=' +
            encodeURIComponent(stringValue(organizationIdFor(this.sessions.session()))));
    }
    loadImportItems() {
        this.storeService
            .getAllOrganizationStoreItems(stringValue(organizationIdFor(this.sessions.session())))
            .subscribe({
            next: (response) => {
                const existing = new Set(this.items().map((item) => item.storefront_item_id));
                this.importItems.set(arrayFromApi(response, 'items', 'storeitems')
                    .filter((item) => !existing.has(item.storefront_item_id))
                    .map((item) => ({
                    ...item,
                    importLabel: `${item.name || ''} - ${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(item.price ?? item.amount ?? 0))}`,
                })));
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load items for import.')),
        });
    }
    importSelectedItems() {
        if (this.importing() || !this.storeId || !this.selectedImportIds().length)
            return;
        this.importing.set(true);
        this.storeService
            .importOrganizationStoreItems(this.storeId, { storefront_item_ids: this.selectedImportIds() })
            .pipe(finalize(() => this.importing.set(false)))
            .subscribe({
            next: () => {
                this.selectedImportIds.set([]);
                this.refreshItems();
                this.setStatus('success', 'Store items imported successfully.');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to import store items.')),
        });
    }
    refreshItems() {
        this.storeService
            .getOrganizationStoreItems(stringValue(organizationIdFor(this.sessions.session())), this.storeId)
            .subscribe({
            next: (response) => {
                this.items.set(arrayFromApi(response, 'items', 'storeitems'));
                if (this.items().length)
                    this.storeForm.controls.open.enable();
                else {
                    this.storeForm.controls.open.setValue(false);
                    this.storeForm.controls.open.disable();
                }
                this.loadImportItems();
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to refresh store items.')),
        });
    }
    async deleteItem(item) {
        if (!item.storefront_item_id || !(await confirmAction('Delete this store item?')))
            return;
        this.storeService.deleteOrganizationStoreItem(this.storeId, item.storefront_item_id).subscribe({
            next: () => {
                this.refreshItems();
                this.setStatus('success', 'Store item deleted successfully.');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to delete store item.')),
        });
    }
    download(kind) {
        if (this.downloading() || !this.storeId || !this.storeOpen())
            return;
        this.downloading.set(true);
        this.campaignService
            .getOrganizationDownload(stringValue(organizationIdFor(this.sessions.session())), kind === 'qrcode' ? 'store' : 'store_block', this.storeId)
            .pipe(switchMap((response) => {
            const value = typeof response === 'string'
                ? response
                : String(response?.['url'] ??
                    response?.['html'] ??
                    '');
            if (!value.trim())
                throw new Error('The server did not return a download.');
            if (kind === 'block') {
                this.downloadSnippet.set({ code: value, filename: 'store_block' });
                return of(null);
            }
            return this.downloads.fetchBlob(value).pipe(tap((blob) => {
                this.downloads.save(blob, 'qrcode');
                this.setStatus('success', 'QR code downloaded.');
            }));
        }), takeUntilDestroyed(this.destroyRef), finalize(() => this.downloading.set(false)))
            .subscribe({
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to download store asset.')),
        });
    }
    restoreSavedCampaignOption() {
        if (this.savedCampaign &&
            !this.campaigns().some((campaign) => campaign.campaign_id === this.savedCampaign.campaign_id)) {
            this.campaigns.update((campaigns) => [...campaigns, this.savedCampaign]);
        }
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    static ɵfac = function StoreEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || StoreEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: StoreEditPage, selectors: [["app-store-edit-page"]], viewQuery: function StoreEditPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.selectFile = _t.first);
        } }, features: [i0.ɵɵProvidersFeature([PageService, SortService, CheckBoxSelectionService])], decls: 44, vars: 12, consts: [["uploadPrompt", ""], ["selectFile", ""], ["template", ""], [1, "platform-page", "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "store-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/store"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-org-account.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image", "store-guide-image"], [3, "context"], [1, "terms-sections-list"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table", "mb-lg-0", "mb-md-0", "mb-sm-3", "mb-3"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/store", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3", "align-self-center"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], [3, "editor", "storeId", "active"], [1, "tab-content", "flex-auto", "w-lg-auto", "w-md-auto", "w-sm-100", "w-100", "profileSetting-list-Content"], [1, "tab-pane", "fade", "show", "active", "px-lg-3", "px-md-3", "px-sm-0", "px-0"], [1, "profile-settings"], ["class", "crm-data-imp-box bg-light p-3 border-solid store-web-edit-panel", 3, "formGroup", 4, "ngIf"], ["aria-labelledby", "store-import-heading", 1, "store-import-panel"], ["aria-label", "Store downloads", 1, "store-downloads-panel"], [3, "snippet"], [1, "home-config-status", 3, "ngClass"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid", "store-web-edit-panel", 3, "formGroup"], [1, "platform-information-grid", "store-information-grid"], ["aria-labelledby", "store-details-title", 1, "platform-information-section", "platform-information-details"], ["id", "store-details-title"], [1, "col-12", "mb-10", "p-0"], ["for", "store-name", 1, "form-label"], ["id", "store-name", "placeholder", "Name", "formControlName", "storeName", 3, "ngClass"], ["class", "e-error", 4, "ngIf"], ["for", "store-campaign", 1, "form-label"], ["popupHeight", "300px", "id", "store-campaign", "formControlName", "campaign_id", "placeholder", "Select Campaign", 1, "custom-form-control", 3, "allowFiltering", "zIndex", "fields", "dataSource"], [1, "store-information-description"], ["for", "store-description", 1, "form-label"], ["id", "store-description", "placeholder", "About your store", "formControlName", "description", 3, "multiline", "ngClass"], ["aria-labelledby", "store-media-title", 1, "platform-information-section"], ["id", "store-media-title"], [1, "form-group", "mb-0", "store-information-logo"], [1, "form-lable-update"], ["role", "button", "tabindex", "0", "aria-label", "Upload image", 1, "store-logo-box", "store-upload-box", "position-relative", "text-center", 3, "dragover", "drop", "keydown.enter", "keydown.space", "click"], ["class", "img-fluid uploadFileImgStoreLogo", "alt", "Logo", 3, "src", 4, "ngIf", "ngIfElse"], ["aria-label", "Delete image", "ejs-button", "", "type", "button", "class", "btn deleteBtnList btn-trash-action-image p-0 platform-image-delete", "title", "Remove image", 3, "keydown", "click", 4, "ngIf"], ["accept", ".jpg,.jpeg,.bmp,.gif,.png", "hidden", "", 3, "selected"], ["class", "mb-10 d-flex align-items-center justify-content-between", 4, "ngIf"], [1, "mb-10", "d-flex", "align-items-center", "justify-content-between"], ["for", "store-additional-info", 1, "form-lable-update", "mb-0"], ["id", "store-additional-info", "formControlName", "required_additional_info"], [1, "col-lg-12", "col-md-12", "col-sm-12", "col-12", "p-0"], ["source", "store", 3, "hidden", "enabled", "heading", "moduleId"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4", "col-sm-12"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-2", 3, "click", "disabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", "py-2", 3, "click"], [1, "e-error"], ["alt", "Logo", 1, "img-fluid", "uploadFileImgStoreLogo", 3, "src"], ["src", "/assets/home-page-configuration/uploadfile-placeholder.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "uploadFileImgStoreLogo"], ["aria-label", "Delete image", "ejs-button", "", "type", "button", "title", "Remove image", 1, "btn", "deleteBtnList", "btn-trash-action-image", "p-0", "platform-image-delete", 3, "keydown", "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], [1, "form-lable-update", "mb-0"], ["formControlName", "open", "aria-label", "Make available on Web Page"], ["ejs-button", "", 3, "routerLink"], ["ejs-button", "", "target", "_blank", "rel", "noopener", 3, "href"], [3, "dataSource", "allowPaging", "allowSorting"], ["field", "name", "headerText", "Name", "width", "180", "headerTextAlign", "Left"], ["field", "description", "headerText", "Description", "width", "220", "headerTextAlign", "Left"], ["field", "price", "headerText", "Price", "format", "C2", "textAlign", "Right", "width", "110", "headerTextAlign", "Right"], ["headerText", "Actions", "width", "160"], ["ejs-button", "", "aria-label", "Edit store item", 3, "routerLink"], [1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "aria-label", "Delete store item", 3, "click"], [1, "bi", "bi-trash2"], ["id", "store-import-heading"], [1, "store-import-form"], ["id", "store-import-items", "cssClass", "store-import-select", "mode", "CheckBox", "filterBarPlaceholder", "Search Store item", "popupHeight", "270px", "placeholder", "Select Store Item(s)", 3, "change", "dataSource", "fields", "value", "showSelectAll", "showDropDownIcon", "allowFiltering", "zIndex", "htmlAttributes"], [1, "store-import-actions"], ["ejs-button", "", "type", "button", 1, "store-import-submit", 3, "click", "disabled"], [1, "store-downloads-options"], [1, "store-downloads-option"], [1, "store-downloads-card"], ["src", "/assets/store/download-QR-ftr.png", "alt", "Download QR Code"], [1, "store-downloads-content"], ["ejs-button", "", "type", "button", 3, "disabled"], [1, "store-downloads-card", "store-downloads-embed"], ["src", "/assets/store/download-store.png", "alt", "Download Store Block"], ["role", "status"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-download"], [3, "closed", "snippet"]], template: function StoreEditPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 3)(2, "section", 4)(3, "article", 5)(4, "div", 6)(5, "div", 7)(6, "div", 8)(7, "h1", 9);
            i0.ɵɵtext(8);
            i0.ɵɵelementStart(9, "span", 10);
            i0.ɵɵtext(10, "Store");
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
            i0.ɵɵtemplate(33, StoreEditPage_p_33_Template, 2, 2, "p", 27);
            i0.ɵɵelementStart(34, "div", 28);
            i0.ɵɵelement(35, "app-store-navigation", 29);
            i0.ɵɵelementStart(36, "section", 30)(37, "section", 31)(38, "div", 32);
            i0.ɵɵtemplate(39, StoreEditPage_div_39_Template, 47, 25, "div", 33);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(40, StoreEditPage_Conditional_40_Template, 13, 7);
            i0.ɵɵconditionalCreate(41, StoreEditPage_Conditional_41_Template, 8, 11, "section", 34);
            i0.ɵɵconditionalCreate(42, StoreEditPage_Conditional_42_Template, 29, 3, "section", 35);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵconditionalCreate(43, StoreEditPage_Conditional_43_Template, 1, 1, "app-code-snippet-dialog", 36);
        } if (rf & 2) {
            let tmp_11_0;
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.storeId ? "Edit" : "Add", " ");
            i0.ɵɵadvance(12);
            i0.ɵɵtextInterpolate1(" ", ctx.storeId ? "Edit Store" : "Add Store", " ");
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("context", ctx.section() === "import" ? "Import Store Items" : ctx.section() === "downloads" ? "Downloads" : ctx.storeId ? "Edit Store" : "Add Store");
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("editor", true)("storeId", ctx.storeId)("active", ctx.section());
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("ngIf", ctx.section() === "information");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.storeId && ctx.section() === "information" ? 40 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.storeId && ctx.section() === "import" ? 41 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.storeId && ctx.section() === "downloads" ? 42 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_11_0 = ctx.downloadSnippet()) ? 43 : -1, tmp_11_0);
        } }, dependencies: [RegistrationAdditionalInfoComponent,
            GridModule, i1.GridComponent, i1.ColumnDirective, i1.ColumnsDirective, i1.AggregateColumnDirective, i1.AggregateColumnsDirective, MultiSelectModule, i2.MultiSelectComponent, CodeSnippetDialogComponent,
            StoreNavigationComponent,
            StoreGuideComponent,
            AccountWorkspaceHeaderComponent,
            FilePickerComponent,
            ButtonModule, i3.ButtonComponent, DropDownListModule, i2.DropDownListComponent, NgClass,
            NgIf,
            ReactiveFormsModule, i4.ɵNgNoValidate, i4.NgControlStatus, i4.NgControlStatusGroup, i4.FormGroupDirective, i4.FormControlName, RouterLink,
            SwitchModule, i3.SwitchComponent, TextBoxModule, i5.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(StoreEditPage, [{
        type: Component,
        args: [{ selector: 'app-store-edit-page', imports: [
                    RegistrationAdditionalInfoComponent,
                    GridModule,
                    MultiSelectModule,
                    CodeSnippetDialogComponent,
                    StoreNavigationComponent,
                    StoreGuideComponent,
                    AccountWorkspaceHeaderComponent,
                    FilePickerComponent,
                    ButtonModule,
                    DropDownListModule,
                    NgClass,
                    NgIf,
                    ReactiveFormsModule,
                    RouterLink,
                    SwitchModule,
                    TextBoxModule,
                ], providers: [PageService, SortService, CheckBoxSelectionService], template: "<app-account-workspace-header />\n\n<main\n  class=\"platform-page inside-body-content campaign-admin web-campaign-page web-campaign-edit-page store-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              {{ storeId ? 'Edit' : 'Add' }} <span class=\"light-text\">Store</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n                <li class=\"breadcrumb-item\"><a routerLink=\"/store\">Store Management</a></li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  {{ storeId ? 'Edit Store' : 'Add Store' }}\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-org-account.png\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image store-guide-image\"\n              />\n              <app-store-guide\n                [context]=\"\n                  section() === 'import'\n                    ? 'Import Store Items'\n                    : section() === 'downloads'\n                      ? 'Downloads'\n                      : storeId\n                        ? 'Edit Store'\n                        : 'Add Store'\n                \"\n              />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table mb-lg-0 mb-md-0 mb-sm-3 mb-3\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              routerLink=\"/store\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3 align-self-center\"\n              >Go Back</a\n            >\n          </div>\n        </div>\n      </div>\n\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <app-store-navigation [editor]=\"true\" [storeId]=\"storeId\" [active]=\"section()\" />\n\n        <section\n          class=\"tab-content flex-auto w-lg-auto w-md-auto w-sm-100 w-100 profileSetting-list-Content\"\n        >\n          <section class=\"tab-pane fade show active px-lg-3 px-md-3 px-sm-0 px-0\">\n            <div class=\"profile-settings\">\n              <div\n                *ngIf=\"section() === 'information'\"\n                class=\"crm-data-imp-box bg-light p-3 border-solid store-web-edit-panel\"\n                [formGroup]=\"storeForm\"\n              >\n                <form>\n                  <div class=\"row\">\n                    <div class=\"platform-information-grid store-information-grid\">\n                      <section\n                        class=\"platform-information-section platform-information-details\"\n                        aria-labelledby=\"store-details-title\"\n                      >\n                        <h2 id=\"store-details-title\">Store Details</h2>\n                        <div class=\"col-12 mb-10 p-0\">\n                          <label class=\"form-label\" for=\"store-name\">Name</label>\n                          <ejs-textbox\n                            id=\"store-name\"\n                            placeholder=\"Name\"\n                            formControlName=\"storeName\"\n                            [ngClass]=\"{ 'is-invalid': showFieldError('storeName') }\"\n                          ></ejs-textbox>\n                          <small class=\"e-error\" *ngIf=\"showFieldError('storeName')\"\n                            >Name is required</small\n                          >\n                        </div>\n                        <div class=\"col-12 mb-10 p-0\">\n                          <label class=\"form-label\" for=\"store-campaign\"\n                            >Campaign Association</label\n                          >\n                          <ejs-dropdownlist\n                            [allowFiltering]=\"true\"\n                            popupHeight=\"300px\"\n                            [zIndex]=\"1100\"\n                            id=\"store-campaign\"\n                            [fields]=\"campaignFields\"\n                            [dataSource]=\"campaigns()\"\n                            formControlName=\"campaign_id\"\n                            class=\"custom-form-control\"\n                            placeholder=\"Select Campaign\"\n                          ></ejs-dropdownlist\n                          ><small class=\"e-error\" *ngIf=\"showFieldError('campaign_id')\"\n                            >Campaign Association is required</small\n                          >\n                        </div>\n                        <div class=\"store-information-description\">\n                          <label class=\"form-label\" for=\"store-description\">Description</label>\n                          <ejs-textbox\n                            id=\"store-description\"\n                            placeholder=\"About your store\"\n                            [multiline]=\"true\"\n                            formControlName=\"description\"\n                            [ngClass]=\"{ 'is-invalid': showFieldError('description') }\"\n                          ></ejs-textbox>\n                          <small class=\"e-error\" *ngIf=\"showFieldError('description')\"\n                            >Description is required</small\n                          >\n                        </div>\n                      </section>\n                      <section\n                        class=\"platform-information-section\"\n                        aria-labelledby=\"store-media-title\"\n                      >\n                        <h2 id=\"store-media-title\">Media &amp; Visibility</h2>\n                        <div class=\"form-group mb-0 store-information-logo\">\n                          <label class=\"form-lable-update\">Logo</label>\n                          <div\n                            class=\"store-logo-box store-upload-box position-relative text-center\"\n                            role=\"button\"\n                            tabindex=\"0\"\n                            aria-label=\"Upload image\"\n                            (dragover)=\"$event.preventDefault()\"\n                            (drop)=\"dropImage($event)\"\n                            (keydown.enter)=\"selectFile.click()\"\n                            (keydown.space)=\"$event.preventDefault(); selectFile.click()\"\n                            (click)=\"selectFile.click()\"\n                          >\n                            <img\n                              *ngIf=\"previewUrl(); else uploadPrompt\"\n                              [src]=\"previewUrl()\"\n                              class=\"img-fluid uploadFileImgStoreLogo\"\n                              alt=\"Logo\"\n                            />\n                            <ng-template #uploadPrompt>\n                              <img\n                                src=\"/assets/home-page-configuration/uploadfile-placeholder.png\"\n                                class=\"img-fluid uploadFileImgStoreLogo\"\n                                alt=\"\"\n                                aria-hidden=\"true\"\n                              />\n                            </ng-template>\n                            <button\n                              (keydown)=\"$event.stopPropagation()\"\n                              aria-label=\"Delete image\"\n                              ejs-button\n                              *ngIf=\"previewUrl()\"\n                              type=\"button\"\n                              class=\"btn deleteBtnList btn-trash-action-image p-0 platform-image-delete\"\n                              title=\"Remove image\"\n                              (click)=\"$event.stopPropagation(); removeImage($event)\"\n                            >\n                              <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                            </button>\n                          </div>\n                          <app-file-picker\n                            #selectFile\n                            accept=\".jpg,.jpeg,.bmp,.gif,.png\"\n                            hidden\n                            (selected)=\"clickUpload($event)\"\n                          ></app-file-picker>\n                        </div>\n                        <div\n                          *ngIf=\"storeId\"\n                          class=\"mb-10 d-flex align-items-center justify-content-between\"\n                        >\n                          <label class=\"form-lable-update mb-0\">Make available on Web Page</label>\n                          <ejs-switch\n                            formControlName=\"open\"\n                            aria-label=\"Make available on Web Page\"\n                          ></ejs-switch>\n                        </div>\n                        <div class=\"mb-10 d-flex align-items-center justify-content-between\">\n                          <label for=\"store-additional-info\" class=\"form-lable-update mb-0\"\n                            >Additional Information Required</label\n                          >\n                          <ejs-switch\n                            id=\"store-additional-info\"\n                            formControlName=\"required_additional_info\"\n                          />\n                        </div>\n                      </section>\n                    </div>\n                    <div class=\"col-lg-12 col-md-12 col-sm-12 col-12 p-0\">\n                      <app-registration-additional-info\n                        [hidden]=\"!storeForm.controls.required_additional_info.value\"\n                        [enabled]=\"storeForm.controls.required_additional_info.value\"\n                        source=\"store\"\n                        [heading]=\"\n                          storeId ? 'Attendee Information Request' : 'Buyer Information Request'\n                        \"\n                        [moduleId]=\"storeId\"\n                      />\n                      <div\n                        class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4 col-sm-12\"\n                      >\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn custom-btn greenBtn py-2 me-2\"\n                          [disabled]=\"saving() || !loaded() || (storeId && !itemsLoaded())\"\n                          (click)=\"saveStore()\"\n                        >\n                          {{ saving() ? 'Saving store\u2026' : 'Save Store' }}\n                        </button>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn custom-btn pinkBtn py-2\"\n                          (click)=\"cancel()\"\n                        >\n                          Cancel\n                        </button>\n                      </div>\n                    </div>\n                  </div>\n                </form>\n              </div>\n            </div>\n            @if (storeId && section() === 'information') {\n              <h2>Store Items</h2>\n              <a ejs-button [routerLink]=\"['/store', storeId, 'item', 'add']\">Add Store Item</a>\n              @if (storeOpen()) {\n                <a ejs-button [href]=\"storeUrl()\" target=\"_blank\" rel=\"noopener\"\n                  >Go To Store Page</a\n                >\n              }\n              <ejs-grid [dataSource]=\"items()\" [allowPaging]=\"true\" [allowSorting]=\"true\"\n                ><e-columns>\n                  <e-column field=\"name\" headerText=\"Name\" width=\"180\" headerTextAlign=\"Left\" />\n                  <e-column\n                    field=\"description\"\n                    headerText=\"Description\"\n                    width=\"220\"\n                    headerTextAlign=\"Left\"\n                  />\n                  <e-column\n                    field=\"price\"\n                    headerText=\"Price\"\n                    format=\"C2\"\n                    textAlign=\"Right\"\n                    width=\"110\"\n                    headerTextAlign=\"Right\"\n                  />\n                  <e-column headerText=\"Actions\" width=\"160\"\n                    ><ng-template #template let-item>\n                      <a\n                        ejs-button\n                        [routerLink]=\"['/store', storeId, 'item', 'edit', item.storefront_item_id]\"\n                        aria-label=\"Edit store item\"\n                        ><i class=\"bi bi-pencil-square\"></i> Edit</a\n                      >\n                      <button\n                        ejs-button\n                        type=\"button\"\n                        (click)=\"deleteItem(item)\"\n                        aria-label=\"Delete store item\"\n                      >\n                        <i class=\"bi bi-trash2\"></i> Delete\n                      </button>\n                    </ng-template></e-column\n                  >\n                </e-columns></ejs-grid\n              >\n            }\n            @if (storeId && section() === 'import') {\n              <section class=\"store-import-panel\" aria-labelledby=\"store-import-heading\">\n                <h2 id=\"store-import-heading\">Import Store Items</h2>\n                <div class=\"store-import-form\">\n                  <ejs-multiselect\n                    id=\"store-import-items\"\n                    cssClass=\"store-import-select\"\n                    [dataSource]=\"importItems()\"\n                    [fields]=\"itemFields\"\n                    [value]=\"selectedImportIds()\"\n                    (change)=\"selectedImportIds.set($event.value || [])\"\n                    mode=\"CheckBox\"\n                    [showSelectAll]=\"true\"\n                    [showDropDownIcon]=\"true\"\n                    [allowFiltering]=\"true\"\n                    filterBarPlaceholder=\"Search Store item\"\n                    popupHeight=\"270px\"\n                    [zIndex]=\"1100\"\n                    placeholder=\"Select Store Item(s)\"\n                    [htmlAttributes]=\"{ 'aria-label': 'Select Store Items' }\"\n                  />\n                  <div class=\"store-import-actions\">\n                    <button\n                      ejs-button\n                      class=\"store-import-submit\"\n                      type=\"button\"\n                      [disabled]=\"importing() || !selectedImportIds().length\"\n                      (click)=\"importSelectedItems()\"\n                    >\n                      {{ importing() ? 'Importing\u2026' : 'Import' }}\n                    </button>\n                  </div>\n                </div>\n              </section>\n            }\n            @if (storeId && section() === 'downloads') {\n              <section class=\"store-downloads-panel\" aria-label=\"Store downloads\">\n                <div class=\"store-downloads-options\">\n                  <article class=\"store-downloads-option\">\n                    <h2>QR Code Web Page Link</h2>\n                    <div class=\"store-downloads-card\">\n                      <img src=\"/assets/store/download-QR-ftr.png\" alt=\"Download QR Code\" />\n                      <div class=\"store-downloads-content\">\n                        <div>\n                          <h3>QR Code Download</h3>\n                          <p>Scan will Link to Store Web Page</p>\n                        </div>\n                        @if (loaded() && storeOpen()) {\n                          <button\n                            ejs-button\n                            type=\"button\"\n                            [disabled]=\"downloading()\"\n                            (click)=\"download('qrcode')\"\n                          >\n                            <i class=\"bi bi-download\" aria-hidden=\"true\"></i> Download QR Code\n                          </button>\n                        } @else {\n                          <span>{{\n                            loaded() ? 'Download is not available' : 'Loading store\u2026'\n                          }}</span>\n                        }\n                      </div>\n                    </div>\n                  </article>\n                  <article class=\"store-downloads-option\">\n                    <h2>IFrame Block</h2>\n                    <div class=\"store-downloads-card store-downloads-embed\">\n                      <img src=\"/assets/store/download-store.png\" alt=\"Download Store Block\" />\n                      <div class=\"store-downloads-content\">\n                        <div>\n                          <h3>HTML Block</h3>\n                          <p>Place on your page to IFrame</p>\n                        </div>\n                        @if (loaded() && storeOpen()) {\n                          <button\n                            ejs-button\n                            type=\"button\"\n                            [disabled]=\"downloading()\"\n                            (click)=\"download('block')\"\n                          >\n                            <i class=\"bi bi-download\" aria-hidden=\"true\"></i> Download Store IFrame\n                          </button>\n                        } @else {\n                          <span>{{\n                            loaded() ? 'Download is not available' : 'Loading store\u2026'\n                          }}</span>\n                        }\n                      </div>\n                    </div>\n                  </article>\n                </div>\n                @if (downloading()) {\n                  <p role=\"status\">Preparing your download\u2026</p>\n                }\n              </section>\n            }\n          </section>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n\n@if (downloadSnippet(); as snippet) {\n  <app-code-snippet-dialog [snippet]=\"snippet\" (closed)=\"downloadSnippet.set(null)\" />\n}\n" }]
    }], null, { selectFile: [{
            type: ViewChild,
            args: ['selectFile']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(StoreEditPage, { className: "StoreEditPage", filePath: "src/app/features/store/store-edit.page.ts", lineNumber: 55 }); })();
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
