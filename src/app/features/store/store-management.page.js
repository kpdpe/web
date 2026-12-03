import { StoreNavigationComponent } from './store-navigation.component';
import { StoreGuideComponent } from './store-guide.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { promoCodesForCategory } from '../../shared/promo-codes/promo-code-list';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { confirmAction } from '../../shared/ui/confirm-action';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component, ViewChild, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { GridModule, PageService, SearchService, SortService, } from '@syncfusion/ej2-angular-grids';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { finalize } from 'rxjs';
import { appEnvironment } from '../../core/config/app-environment';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { TabSectionHeadingComponent } from '../../shared/ui/tab-section-heading/tab-section-heading.component';
import { arrayFromApi, StoreService, } from './store.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-inputs";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-grids";
const _c0 = ["grid"];
const _c1 = a0 => ["/store/edit", a0];
const _c2 = () => ["/dashboard"];
const _c3 = a0 => ({ active: a0 });
const _c4 = (a0, a1) => ["/store", a0, "item", "edit", a1];
const _c5 = a0 => ["/store/attributes/edit", a0];
const _c6 = () => ({ field: "order_date_str", direction: "Descending" });
const _c7 = a0 => [a0];
const _c8 = a0 => ({ columns: a0 });
const _c9 = a0 => ["/store/orderedit", a0];
const _c10 = a0 => ["/store/promocodes/edit", a0];
function StoreManagementPage_a_30_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 48);
    i0.ɵɵtext(1, "Go To Store Page");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("href", ctx_r0.organizationStoreUrl(), i0.ɵɵsanitizeUrl);
} }
function StoreManagementPage_p_31_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 49);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function StoreManagementPage_app_store_navigation_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-store-navigation", 50);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("editor", true)("storeId", ctx_r0.scopedStoreId)("active", ctx_r0.activeTab());
} }
function StoreManagementPage_aside_34_ng_container_1_button_3_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 55);
    i0.ɵɵlistener("click", function StoreManagementPage_aside_34_ng_container_1_button_3_Template_button_click_0_listener() { const item_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.goToTab(item_r3)); });
    i0.ɵɵelement(1, "img", 56);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(3, _c3, ctx_r0.activeTab() === item_r3.id));
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", item_r3.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r3.label);
} }
function StoreManagementPage_aside_34_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 53);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, StoreManagementPage_aside_34_ng_container_1_button_3_Template, 4, 5, "button", 54);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const section_r4 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(section_r4.label);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.storeItemsForSection(section_r4.id));
} }
function StoreManagementPage_aside_34_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "aside", 51);
    i0.ɵɵtemplate(1, StoreManagementPage_aside_34_ng_container_1_Template, 4, 2, "ng-container", 52);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.storeMenuSections);
} }
function StoreManagementPage_a_47_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 57);
    i0.ɵɵtext(1, "Add Store");
    i0.ɵɵelementEnd();
} }
function StoreManagementPage_a_48_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 58);
    i0.ɵɵtext(1, "Add Store Attribute");
    i0.ɵɵelementEnd();
} }
function StoreManagementPage_button_49_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 59);
    i0.ɵɵlistener("click", function StoreManagementPage_button_49_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.addStoreItem()); });
    i0.ɵɵtext(1, " Add Store Item ");
    i0.ɵɵelementEnd();
} }
function StoreManagementPage_a_50_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 60);
    i0.ɵɵtext(1, "Add Store Promo Code");
    i0.ɵɵelementEnd();
} }
function StoreManagementPage_div_51_ng_template_7_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 66)(1, "a", 67);
    i0.ɵɵelement(2, "i", 68);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 69);
    i0.ɵɵlistener("click", function StoreManagementPage_div_51_ng_template_7_Template_button_click_3_listener() { const data_r7 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.deleteStore(data_r7)); });
    i0.ɵɵelement(4, "i", 70);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r7 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c1, ctx_r0.storeId(data_r7)));
} }
function StoreManagementPage_div_51_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 61)(1, "ejs-grid", 62, 0)(3, "e-columns");
    i0.ɵɵelement(4, "e-column", 63)(5, "e-column", 64);
    i0.ɵɵelementStart(6, "e-column", 65);
    i0.ɵɵtemplate(7, StoreManagementPage_div_51_ng_template_7_Template, 5, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.stores())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("enableHover", false)("allowSelection", false);
} }
function StoreManagementPage_div_52_ng_template_10_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 66)(1, "a", 77);
    i0.ɵɵelement(2, "i", 68);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 78);
    i0.ɵɵlistener("click", function StoreManagementPage_div_52_ng_template_10_Template_button_click_3_listener() { const data_r9 = i0.ɵɵrestoreView(_r8).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.deleteStoreItem(data_r9)); });
    i0.ɵɵelement(4, "i", 70);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r9 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction2(1, _c4, ctx_r0.itemStoreId(data_r9), ctx_r0.itemId(data_r9)));
} }
function StoreManagementPage_div_52_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 61)(1, "ejs-grid", 62, 0)(3, "e-columns");
    i0.ɵɵelement(4, "e-column", 71)(5, "e-column", 72)(6, "e-column", 73)(7, "e-column", 74)(8, "e-column", 75);
    i0.ɵɵelementStart(9, "e-column", 76);
    i0.ɵɵtemplate(10, StoreManagementPage_div_52_ng_template_10_Template, 5, 4, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.items())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("enableHover", false)("allowSelection", false);
} }
function StoreManagementPage_div_53_ng_template_8_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 83);
    i0.ɵɵlistener("click", function StoreManagementPage_div_53_ng_template_8_Template_button_click_0_listener() { const data_r11 = i0.ɵɵrestoreView(_r10).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.openInventory(data_r11)); });
    i0.ɵɵelement(1, "i", 68);
    i0.ɵɵelementEnd();
} }
function StoreManagementPage_div_53_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 61)(1, "ejs-grid", 62, 0)(3, "e-columns");
    i0.ɵɵelement(4, "e-column", 79)(5, "e-column", 80)(6, "e-column", 81);
    i0.ɵɵelementStart(7, "e-column", 82);
    i0.ɵɵtemplate(8, StoreManagementPage_div_53_ng_template_8_Template, 2, 0, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.items())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("enableHover", false)("allowSelection", false);
} }
function StoreManagementPage_section_54_ng_template_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const row_r13 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵtextInterpolate(ctx_r0.inventoryAttributes(row_r13));
} }
function StoreManagementPage_section_54_ng_template_15_Template(rf, ctx) { if (rf & 1) {
    const _r14 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-numerictextbox", 95);
    i0.ɵɵlistener("change", function StoreManagementPage_section_54_ng_template_15_Template_ejs_numerictextbox_change_0_listener($event) { const row_r15 = i0.ɵɵrestoreView(_r14).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.setInventoryNumber(row_r15, "number_on_hand", $event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const row_r15 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("decimals", 0)("min", 0)("value", ctx_r0.numberValue(row_r15["number_on_hand"]));
} }
function StoreManagementPage_section_54_ng_template_18_Template(rf, ctx) { if (rf & 1) {
    const _r16 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-numerictextbox", 95);
    i0.ɵɵlistener("change", function StoreManagementPage_section_54_ng_template_18_Template_ejs_numerictextbox_change_0_listener($event) { const row_r17 = i0.ɵɵrestoreView(_r16).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.setInventoryNumber(row_r17, "threshold", $event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const row_r17 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("decimals", 0)("min", 0)("value", ctx_r0.numberValue(row_r17["threshold"]));
} }
function StoreManagementPage_section_54_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 84)(1, "div", 85)(2, "div", 23)(3, "div", 86)(4, "a", 87);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 88);
    i0.ɵɵlistener("click", function StoreManagementPage_section_54_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r12); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.closeInventory()); });
    i0.ɵɵtext(7, " Close ");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(8, "div", 61)(9, "ejs-grid", 89)(10, "e-columns")(11, "e-column", 90);
    i0.ɵɵtemplate(12, StoreManagementPage_section_54_ng_template_12_Template, 1, 1, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "e-column", 91);
    i0.ɵɵtemplate(15, StoreManagementPage_section_54_ng_template_15_Template, 1, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "e-column", 92);
    i0.ɵɵtemplate(18, StoreManagementPage_section_54_ng_template_18_Template, 1, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(20, "div", 93)(21, "button", 94);
    i0.ɵɵlistener("click", function StoreManagementPage_section_54_Template_button_click_21_listener() { i0.ɵɵrestoreView(_r12); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.saveInventory()); });
    i0.ɵɵtext(22, " Save Inventory ");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r0.selectedInventoryItem()?.name);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r0.inventoryRows());
    i0.ɵɵadvance(12);
    i0.ɵɵproperty("disabled", ctx_r0.inventorySaving());
} }
function StoreManagementPage_div_55_ng_template_7_Template(rf, ctx) { if (rf & 1) {
    const _r18 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 66)(1, "a", 98);
    i0.ɵɵelement(2, "i", 68);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 99);
    i0.ɵɵlistener("click", function StoreManagementPage_div_55_ng_template_7_Template_button_click_3_listener() { const data_r19 = i0.ɵɵrestoreView(_r18).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.deleteAttribute(data_r19)); });
    i0.ɵɵelement(4, "i", 70);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r19 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c5, ctx_r0.attributeId(data_r19)));
} }
function StoreManagementPage_div_55_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 61)(1, "ejs-grid", 62, 0)(3, "e-columns");
    i0.ɵɵelement(4, "e-column", 96)(5, "e-column", 97);
    i0.ɵɵelementStart(6, "e-column", 65);
    i0.ɵɵtemplate(7, StoreManagementPage_div_55_ng_template_7_Template, 5, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.attributes())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("enableHover", false)("allowSelection", false);
} }
function StoreManagementPage_div_56_ng_template_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 108);
    i0.ɵɵelement(1, "i", 68);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r20 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c9, ctx_r0.orderId(data_r20)));
} }
function StoreManagementPage_div_56_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 61)(1, "ejs-grid", 100, 2)(4, "e-columns");
    i0.ɵɵelement(5, "e-column", 101)(6, "e-column", 102)(7, "e-column", 103)(8, "e-column", 104)(9, "e-column", 105)(10, "e-column", 106);
    i0.ɵɵelementStart(11, "e-column", 107);
    i0.ɵɵtemplate(12, StoreManagementPage_div_56_ng_template_12_Template, 2, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const platformDateGrid1_r21 = i0.ɵɵreference(2);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(11, _c8, i0.ɵɵpureFunction1(9, _c7, i0.ɵɵpureFunction0(8, _c6))))("dataSource", ctx_r0.orders())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("enableHover", false)("allowSelection", false);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid1_r21, "order_date_str"));
} }
function StoreManagementPage_div_57_ng_template_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r22 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵclassProp("text-success", ctx_r0.isPromoActive(data_r22))("text-danger", !ctx_r0.isPromoActive(data_r22));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.isPromoActive(data_r22) ? "Active" : "Inactive");
} }
function StoreManagementPage_div_57_ng_template_12_Template(rf, ctx) { if (rf & 1) {
    const _r23 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 66)(1, "a", 116);
    i0.ɵɵelement(2, "i", 68);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 117);
    i0.ɵɵlistener("click", function StoreManagementPage_div_57_ng_template_12_Template_button_click_3_listener() { const data_r24 = i0.ɵɵrestoreView(_r23).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.deletePromoCode(data_r24)); });
    i0.ɵɵelement(4, "i", 70);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r24 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c10, ctx_r0.promoCodeId(data_r24)));
} }
function StoreManagementPage_div_57_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 61)(1, "ejs-grid", 109, 0)(3, "e-columns");
    i0.ɵɵelement(4, "e-column", 110)(5, "e-column", 111)(6, "e-column", 112)(7, "e-column", 113);
    i0.ɵɵelementStart(8, "e-column", 114);
    i0.ɵɵtemplate(9, StoreManagementPage_div_57_ng_template_9_Template, 2, 5, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "e-column", 115);
    i0.ɵɵtemplate(12, StoreManagementPage_div_57_ng_template_12_Template, 5, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.promoCodes())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("enableHover", false)("allowSelection", false)("allowTextWrap", true);
} }
export class StoreManagementPage {
    compareGridDates = compareGridDates;
    grid;
    sessions = inject(AuthSessionService);
    storeService = inject(StoreService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    activeTab = signal('stores', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    stores = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "stores" }] : /* istanbul ignore next */ []));
    items = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "items" }] : /* istanbul ignore next */ []));
    attributes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "attributes" }] : /* istanbul ignore next */ []));
    orders = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "orders" }] : /* istanbul ignore next */ []));
    promoCodes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "promoCodes" }] : /* istanbul ignore next */ []));
    selectedInventoryItem = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedInventoryItem" }] : /* istanbul ignore next */ []));
    inventoryRows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "inventoryRows" }] : /* istanbul ignore next */ []));
    pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
    inventorySaving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "inventorySaving" }] : /* istanbul ignore next */ []));
    scopedStoreId = this.route.snapshot.paramMap.get('storeid') || '';
    storeMenuSections = [
        { id: 'store', label: 'Store' },
        { id: 'merchandising', label: 'Merchandising' },
        { id: 'activity', label: 'Activity' },
    ];
    storeMenu = [
        {
            id: 'stores',
            label: 'Stores',
            icon: PLATFORM_ICONS.stores,
            route: ['/store'],
            section: 'store',
        },
        {
            id: 'attributes',
            label: 'Item Attributes',
            icon: PLATFORM_ICONS.itemAttributes,
            route: ['/store/attributes'],
            section: 'merchandising',
        },
        {
            id: 'promocodes',
            label: 'Promo Codes',
            icon: PLATFORM_ICONS.promoCodes,
            route: ['/store/promocodes'],
            section: 'merchandising',
        },
        {
            id: 'orders',
            label: 'Orders',
            icon: PLATFORM_ICONS.orders,
            route: ['/store/orders'],
            section: 'activity',
        },
    ];
    storeItemsForSection(section) {
        return this.storeMenu.filter((item) => item.section === section);
    }
    ngOnInit() {
        this.activeTab.set(this.tabFromRoute());
        this.loadStores();
        if (this.activeTab() !== 'stores') {
            this.loadActiveTab();
        }
    }
    search(event) {
        const value = event.target instanceof HTMLInputElement ? event.target.value : '';
        this.grid?.search(value);
    }
    goToTab(item) {
        void this.router.navigate(item.route);
    }
    activeLabel() {
        if (this.activeTab() === 'inventory')
            return 'Inventory';
        if (this.activeTab() === 'items')
            return 'Store Items';
        return this.storeMenu.find((item) => item.id === this.activeTab())?.label ?? 'Store';
    }
    addStoreItem() {
        const storeId = this.route.snapshot.paramMap.get('storeid') || '';
        if (!storeId) {
            this.setStatus('error', 'Open a store before adding store items.');
            return;
        }
        void this.router.navigate(['/store', storeId, 'item', 'add']);
    }
    async deleteStore(store) {
        const id = this.storeId(store);
        if (!id || !(await confirmAction('Delete this store?'))) {
            return;
        }
        this.storeService.deleteOrganizationStore(id).subscribe({
            next: () => {
                this.setStatus('success', 'Store deleted successfully.');
                this.loadStores();
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to delete store.')),
        });
    }
    async deleteStoreItem(item) {
        const storeId = this.itemStoreId(item);
        const itemId = this.itemId(item);
        if (!storeId || !itemId || !(await confirmAction('Delete this store item?'))) {
            return;
        }
        this.storeService.deleteOrganizationStoreItem(storeId, itemId).subscribe({
            next: () => {
                this.setStatus('success', 'Store item deleted successfully.');
                this.loadItems();
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to delete store item.')),
        });
    }
    async deleteAttribute(attribute) {
        const organizationId = this.organizationId();
        const attributeId = this.attributeId(attribute);
        if (!organizationId || !attributeId || !(await confirmAction('Delete this store attribute?'))) {
            return;
        }
        this.storeService.deleteOrganizationStoreAttribute(organizationId, attributeId).subscribe({
            next: () => {
                this.setStatus('success', 'Store attribute deleted successfully.');
                this.loadAttributes();
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to delete store attribute.')),
        });
    }
    async deletePromoCode(promoCode) {
        const organizationId = this.organizationId();
        const promoCodeId = this.promoCodeId(promoCode);
        if (!organizationId || !promoCodeId || !(await confirmAction('Delete this promo code?'))) {
            return;
        }
        this.storeService.deleteOrganizationPromoCode(organizationId, promoCodeId).subscribe({
            next: () => {
                this.setStatus('success', 'Promo code deleted successfully.');
                this.loadPromoCodes();
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to delete promo code.')),
        });
    }
    openInventory(item) {
        const organizationId = this.organizationId();
        const itemId = this.itemId(item);
        if (!organizationId || !itemId) {
            this.setStatus('error', 'Store item id is missing.');
            return;
        }
        this.selectedInventoryItem.set(item);
        this.setStatus('info', 'Loading inventory...');
        this.storeService.getOrganizationStoresItemInventoryData(organizationId, itemId).subscribe({
            next: (response) => {
                this.inventoryRows.set(arrayFromApi(response, 'inventory_field_items', 'storeItemInventoryDataList', 'inventory', 'items'));
                this.setStatus('info', this.inventoryRows().length ? '' : 'No inventory rows to display.');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load inventory.')),
        });
    }
    closeInventory() {
        this.selectedInventoryItem.set(null);
        this.inventoryRows.set([]);
    }
    setInventoryNumber(row, field, event) {
        const value = Number(event.value ?? 0);
        row[field] = Number.isFinite(value) ? value : 0;
    }
    saveInventory() {
        if (this.inventorySaving())
            return;
        if (this.inventoryRows().some((row) => ['threshold', 'number_on_hand'].some((key) => !Number.isFinite(Number(row[key])) || Number(row[key]) < 0))) {
            this.setStatus('error', 'Inventory quantities and thresholds must be nonnegative numbers.');
            return;
        }
        const organizationId = this.organizationId();
        const item = this.selectedInventoryItem();
        const itemId = item ? this.itemId(item) : '';
        if (!organizationId || !itemId) {
            this.setStatus('error', 'Store item id is missing.');
            return;
        }
        this.inventorySaving.set(true);
        this.storeService
            .updateOrganizationStoresItemInventoryData(organizationId, itemId, {
            account_id: organizationId,
            owner_account_id: organizationId,
            storefront_item_id: itemId,
            inventory_field_items: this.inventoryRows(),
        })
            .pipe(finalize(() => this.inventorySaving.set(false)))
            .subscribe({
            next: () => {
                this.closeInventory();
                this.loadItems();
                this.setStatus('success', 'Inventory updated successfully.');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to update inventory.')),
        });
    }
    showStorePageLink() {
        return this.stores().some((store) => store.open === true);
    }
    organizationStoreUrl() {
        return `${appEnvironment.campaignSiteUrl}/shop?organizationid=${encodeURIComponent(this.organizationId())}`;
    }
    storeId(store) {
        return stringValue(store.storefront_id ?? store.store_id ?? store.id);
    }
    itemStoreId(item) {
        return stringValue(this.route.snapshot.paramMap.get('storeid') ?? item.storefront_id ?? item.store_id ?? '');
    }
    itemId(item) {
        return stringValue(item.storefront_item_id ?? item.store_item_id ?? item.id);
    }
    attributeId(attribute) {
        return stringValue(attribute.storefront_item_attribute_id ?? attribute.attribute_id ?? attribute.id);
    }
    orderId(order) {
        return stringValue(order.storefront_order_id ?? order.order_id ?? order.id);
    }
    promoCodeId(promoCode) {
        return stringValue(promoCode.promo_code_id ?? promoCode.id);
    }
    isPromoActive(promoCode) {
        return (promoCode.activate_code === true ||
            stringValue(promoCode.status_state).toLowerCase() === 'active');
    }
    inventoryAttributes(row) {
        const keyValues = row['key_values'];
        if (Array.isArray(keyValues)) {
            return keyValues
                .map((entry) => {
                if (typeof entry === 'object' && entry !== null) {
                    const record = entry;
                    return stringValue(record['value'] ?? record['name'] ?? record['label']);
                }
                return stringValue(entry);
            })
                .filter(Boolean)
                .join(', ');
        }
        return stringValue(row['attributes'] ?? row['attribute'] ?? row['name']);
    }
    numberValue(value) {
        const parsed = Number(value ?? 0);
        return Number.isFinite(parsed) ? parsed : 0;
    }
    tabFromRoute() {
        const configured = this.route.snapshot.data['storeTab'];
        if (configured === 'items' ||
            configured === 'inventory' ||
            configured === 'attributes' ||
            configured === 'promocodes' ||
            configured === 'orders') {
            return configured;
        }
        return 'stores';
    }
    loadActiveTab() {
        if (this.activeTab() === 'items' || this.activeTab() === 'inventory') {
            this.loadItems();
            return;
        }
        if (this.activeTab() === 'attributes') {
            this.loadAttributes();
            return;
        }
        if (this.activeTab() === 'orders') {
            this.loadOrders();
        }
        if (this.activeTab() === 'promocodes') {
            this.loadPromoCodes();
        }
    }
    loadStores() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        this.setStatus('info', 'Loading stores...');
        this.storeService.getOrganizationStores(organizationId).subscribe({
            next: (response) => {
                this.stores.set(arrayFromApi(response, 'stores', 'storeList', 'storefronts'));
                this.setStatus('info', this.stores().length || this.activeTab() !== 'stores' ? '' : 'No records to display');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load stores.')),
        });
    }
    loadItems() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        this.setStatus('info', 'Loading store items...');
        (this.route.snapshot.paramMap.get('storeid')
            ? this.storeService.getOrganizationStoreItems(organizationId, this.route.snapshot.paramMap.get('storeid'))
            : this.storeService.getAllOrganizationStoreItems(organizationId)).subscribe({
            next: (response) => {
                this.items.set(arrayFromApi(response, 'storeItemList', 'storeitems', 'items')
                    .filter((item) => this.activeTab() !== 'inventory' || item.manage_inventory)
                    .map((item) => ({
                    ...item,
                    attributesText: attributesText(item),
                    totalInHand: Number(item.inventory_field_items?.reduce((total, row) => total + Number(row.number_on_hand || 0), 0) ??
                        item.totalInHand ??
                        item.total_in_hand ??
                        0),
                })));
                this.setStatus('info', this.items().length ? '' : 'No records to display');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load store items.')),
        });
    }
    loadAttributes() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        this.setStatus('info', 'Loading attributes...');
        this.storeService.getOrganizationStoreAttributes(organizationId).subscribe({
            next: (response) => {
                this.attributes.set(arrayFromApi(response, 'storeItemAttributesList', 'attributes', 'storeitemattributes'));
                this.setStatus('info', this.attributes().length ? '' : 'No records to display');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load store attributes.')),
        });
    }
    loadOrders() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        this.setStatus('info', 'Loading store orders...');
        this.storeService.getOrganizationStoreOrders(organizationId).subscribe({
            next: (response) => {
                this.orders.set(arrayFromApi(response, 'storeOrderList', 'orders', 'storeorders'));
                this.setStatus('info', this.orders().length ? '' : 'No records to display');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load store orders.')),
        });
    }
    loadPromoCodes() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        this.setStatus('info', 'Loading promo codes...');
        this.storeService.getOrganizationPromoCodes(organizationId).subscribe({
            next: (response) => {
                this.promoCodes.set(promoCodesForCategory(arrayFromApi(response, 'promoCodeList', 'promocodes', 'promoCodes'), 'store'));
                this.setStatus('info', this.promoCodes().length ? '' : 'No records to display');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load promo codes.')),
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
    static ɵfac = function StoreManagementPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || StoreManagementPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: StoreManagementPage, selectors: [["app-store-management-page"]], viewQuery: function StoreManagementPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.grid = _t.first);
        } }, features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService])], decls: 58, vars: 24, consts: [["grid", ""], ["template", ""], ["platformDateGrid1", "", "grid", ""], [1, "platform-page", "inside-body-content", "campaign-admin", "web-campaign-page", "store-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-org-account.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image", "store-guide-image"], [3, "context"], [1, "terms-sections-list", "web-campaign-list-section"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3", 3, "routerLink"], ["ejs-button", "", "target", "_blank", "rel", "noopener", "class", "btn custom-btn addstoreBtn py-2 mb-3", 3, "href", 4, "ngIf"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], [3, "editor", "storeId", "active", 4, "ngIf"], ["class", "nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu store-sidebar", "aria-label", "Store sections", 4, "ngIf"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "tab-pane", "fade", "show", "active"], [1, "profile-settings"], [3, "title"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid"], [1, "tabel-data", "table-preview-box"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-wrap", "store-list-toolbar"], [1, "campaign-search", "web-search-box"], [1, "sr-only"], ["type", "text", 1, "searchtext", 3, "input", "placeholder", "showClearButton"], ["aria-hidden", "true"], ["ejs-button", "", "routerLink", "/store/add", "class", "btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3", 4, "ngIf"], ["ejs-button", "", "routerLink", "/store/attributes/add", "class", "btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3", 4, "ngIf"], ["ejs-button", "", "type", "button", "class", "btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3", 3, "click", 4, "ngIf"], ["ejs-button", "", "routerLink", "/store/promocodes/add", "class", "btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3", 4, "ngIf"], ["class", "table-responsive table-shield-box", 4, "ngIf"], ["class", "store-inventory-panel", 4, "ngIf"], ["ejs-button", "", "target", "_blank", "rel", "noopener", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3", 3, "href"], [1, "home-config-status", 3, "ngClass"], [3, "editor", "storeId", "active"], ["aria-label", "Store sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "store-sidebar"], [4, "ngFor", "ngForOf"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "class", "web-campaign-menu-item", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "click", "ngClass"], ["alt", "", "aria-hidden", "true", 3, "src"], ["ejs-button", "", "routerLink", "/store/add", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3"], ["ejs-button", "", "routerLink", "/store/attributes/add", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3", 3, "click"], ["ejs-button", "", "routerLink", "/store/promocodes/add", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3"], [1, "table-responsive", "table-shield-box"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "dataSource", "allowSorting", "allowPaging", "pageSettings", "enableHover", "allowSelection"], ["field", "name", "headerText", "Name", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "campaign", "headerText", "Campaign Association", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "160", "textAlign", "Center", "headerTextAlign", "Center"], [1, "campaign-row-actions", "web-grid-actions"], ["title", "Edit Store", "aria-label", "Edit Store", 3, "routerLink"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "title", "Delete Store", "aria-label", "Delete Store", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], ["field", "name", "headerText", "Item Name", "width", "150", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "description", "headerText", "Description", "width", "190", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "price", "headerText", "Price", "width", "110", "format", "C2", "type", "number", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "totalInHand", "headerText", "Stock", "width", "95", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "status", "headerText", "Status", "width", "110", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "150", "textAlign", "Center", "headerTextAlign", "Center"], ["title", "Edit Store Item", "aria-label", "Edit Store Item", 3, "routerLink"], ["ejs-button", "", "type", "button", "title", "Delete Store Item", "aria-label", "Delete Store Item", 3, "click"], ["field", "name", "headerText", "Name", "width", "160", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "attributesText", "headerText", "Attributes", "width", "180", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "totalInHand", "headerText", "Stock", "width", "110", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "120", "textAlign", "Center", "headerTextAlign", "Center"], ["ejs-button", "", "type", "button", "title", "Edit Inventory", 1, "btn", "btn-apply", "editbtn", "p-0", 3, "click"], [1, "store-inventory-panel"], [1, "data-entries-store-lists", "right-side-form"], [1, "table-top-btns", "d-flex", "justify-content-between", "flex-wrap"], ["ejs-button", "", 1, "btn", "lightBtnText", "boldtext", "py-2", "me-auto", "mb-3", "px-0"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", "py-2", "mb-3", 3, "click"], [3, "dataSource"], ["headerText", "Attributes", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "# on hand", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Threshold", "textAlign", "Left", "headerTextAlign", "Left"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-lg-3", "me-md-0", "me-sm-0", "me-0", "mb-3", "w-lg-auto", "w-md-auto", "w-100", 3, "click", "disabled"], ["format", "n0", 3, "change", "decimals", "min", "value"], ["field", "name", "headerText", "Name", "width", "250", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "description", "headerText", "Description", "width", "250", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["title", "Edit Store Attribute", "aria-label", "Edit Store Attribute", 3, "routerLink"], ["ejs-button", "", "type", "button", "title", "Delete Store Attribute", "aria-label", "Delete Store Attribute", 3, "click"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "sortSettings", "dataSource", "allowSorting", "allowPaging", "pageSettings", "enableHover", "allowSelection"], ["field", "storefront_order_id", "headerText", "Order Id", "width", "120", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "order_date_str", "headerText", "Date", "width", "140", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "status_state", "headerText", "Status", "width", "120", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "email", "headerText", "Email", "width", "190", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "payer_name", "headerText", "Name", "width", "170", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "notes", "headerText", "Note", "width", "170", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "100", "textAlign", "Center", "headerTextAlign", "Center"], ["title", "Edit Store Order", "aria-label", "Edit Store Order", 3, "routerLink"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "dataSource", "allowSorting", "allowPaging", "pageSettings", "enableHover", "allowSelection", "allowTextWrap"], ["field", "code", "headerText", "Code", "width", "150", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "events", "headerText", "Store Items", "width", "170", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "promo_type", "headerText", "Code Type", "width", "140", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "description", "headerText", "Description", "width", "200", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Active", "width", "100", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "140", "textAlign", "Center", "headerTextAlign", "Center"], ["title", "Edit Promo Code", "aria-label", "Edit Promo Code", 3, "routerLink"], ["ejs-button", "", "type", "button", "title", "Delete Promo Code", "aria-label", "Delete Promo Code", 3, "click"]], template: function StoreManagementPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 3)(2, "section", 4)(3, "article", 5)(4, "div", 6)(5, "div", 7)(6, "div", 8)(7, "h1", 9);
            i0.ɵɵtext(8, " Store ");
            i0.ɵɵelementStart(9, "span", 10);
            i0.ɵɵtext(10, "Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 11)(12, "ol", 12)(13, "li", 13)(14, "a", 14);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 15);
            i0.ɵɵtext(17, "Store Management");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(18, "div", 7)(19, "div", 16)(20, "div", 17);
            i0.ɵɵelement(21, "img", 18)(22, "app-store-guide", 19);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(23, "section", 20)(24, "article", 21)(25, "div", 22)(26, "div", 23)(27, "div", 24)(28, "a", 25);
            i0.ɵɵtext(29, "Go Back");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(30, StoreManagementPage_a_30_Template, 2, 1, "a", 26);
            i0.ɵɵelementEnd()()();
            i0.ɵɵtemplate(31, StoreManagementPage_p_31_Template, 2, 2, "p", 27);
            i0.ɵɵelementStart(32, "div", 28);
            i0.ɵɵtemplate(33, StoreManagementPage_app_store_navigation_33_Template, 1, 3, "app-store-navigation", 29)(34, StoreManagementPage_aside_34_Template, 2, 1, "aside", 30);
            i0.ɵɵelementStart(35, "section", 31)(36, "div", 32)(37, "div", 33);
            i0.ɵɵelement(38, "app-tab-section-heading", 34);
            i0.ɵɵelementStart(39, "div", 35)(40, "div", 36)(41, "div", 37)(42, "label", 38)(43, "span", 39);
            i0.ɵɵtext(44);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(45, "ejs-textbox", 40);
            i0.ɵɵlistener("input", function StoreManagementPage_Template_ejs_textbox_input_45_listener($event) { return ctx.search($event.event); });
            i0.ɵɵelementEnd();
            i0.ɵɵelement(46, "span", 41);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(47, StoreManagementPage_a_47_Template, 2, 0, "a", 42)(48, StoreManagementPage_a_48_Template, 2, 0, "a", 43)(49, StoreManagementPage_button_49_Template, 2, 0, "button", 44)(50, StoreManagementPage_a_50_Template, 2, 0, "a", 45);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(51, StoreManagementPage_div_51_Template, 9, 6, "div", 46)(52, StoreManagementPage_div_52_Template, 12, 6, "div", 46)(53, StoreManagementPage_div_53_Template, 10, 6, "div", 46)(54, StoreManagementPage_section_54_Template, 23, 3, "section", 47)(55, StoreManagementPage_div_55_Template, 9, 6, "div", 46)(56, StoreManagementPage_div_56_Template, 14, 13, "div", 46)(57, StoreManagementPage_div_57_Template, 14, 7, "div", 46);
            i0.ɵɵelementEnd()()()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(22);
            i0.ɵɵproperty("context", ctx.activeTab() === "orders" ? "Orders" : ctx.activeTab() === "attributes" ? "Item Attributes" : ctx.activeTab() === "promocodes" ? "Promo Codes" : ctx.activeTab() === "inventory" ? "Inventory" : "Add Store");
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("routerLink", ctx.scopedStoreId ? i0.ɵɵpureFunction1(21, _c1, ctx.scopedStoreId) : i0.ɵɵpureFunction0(23, _c2));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.showStorePageLink());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.scopedStoreId);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.scopedStoreId);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("title", ctx.activeLabel());
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1("Search ", ctx.activeLabel());
            i0.ɵɵadvance();
            i0.ɵɵproperty("placeholder", "Search " + ctx.activeLabel() + "\u2026")("showClearButton", true);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "stores");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "attributes");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "items");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "promocodes");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "stores");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "items");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "inventory");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.selectedInventoryItem());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "attributes");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "orders");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "promocodes");
        } }, dependencies: [StoreNavigationComponent,
            StoreGuideComponent,
            AccountWorkspaceHeaderComponent,
            TextBoxModule, i1.TextBoxComponent, ButtonModule, i2.ButtonComponent, GridModule, i3.GridComponent, i3.ColumnDirective, i3.ColumnsDirective, i3.AggregateColumnDirective, i3.AggregateColumnsDirective, NgClass,
            NgFor,
            NgIf,
            NumericTextBoxModule, i1.NumericTextBoxComponent, RouterLink,
            TabSectionHeadingComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(StoreManagementPage, [{
        type: Component,
        args: [{ selector: 'app-store-management-page', imports: [
                    StoreNavigationComponent,
                    StoreGuideComponent,
                    AccountWorkspaceHeaderComponent,
                    TextBoxModule,
                    ButtonModule,
                    GridModule,
                    NgClass,
                    NgFor,
                    NgIf,
                    NumericTextBoxModule,
                    RouterLink,
                    TabSectionHeadingComponent,
                ], providers: [PageService, SearchService, SortService], template: "<app-account-workspace-header />\n\n<main class=\"platform-page inside-body-content campaign-admin web-campaign-page store-admin-page\">\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              Store <span class=\"light-text\">Management</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/dashboard\">Management Console</a>\n                </li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">Store Management</li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-org-account.png\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image store-guide-image\"\n              />\n              <app-store-guide\n                [context]=\"\n                  activeTab() === 'orders'\n                    ? 'Orders'\n                    : activeTab() === 'attributes'\n                      ? 'Item Attributes'\n                      : activeTab() === 'promocodes'\n                        ? 'Promo Codes'\n                        : activeTab() === 'inventory'\n                          ? 'Inventory'\n                          : 'Add Store'\n                \"\n              />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list web-campaign-list-section\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              [routerLink]=\"scopedStoreId ? ['/store/edit', scopedStoreId] : ['/dashboard']\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3\"\n              >Go Back</a\n            >\n            <a\n              ejs-button\n              *ngIf=\"showStorePageLink()\"\n              [href]=\"organizationStoreUrl()\"\n              target=\"_blank\"\n              rel=\"noopener\"\n              class=\"btn custom-btn addstoreBtn py-2 mb-3\"\n              >Go To Store Page</a\n            >\n          </div>\n        </div>\n      </div>\n\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <app-store-navigation\n          *ngIf=\"scopedStoreId\"\n          [editor]=\"true\"\n          [storeId]=\"scopedStoreId\"\n          [active]=\"activeTab()\"\n        />\n        <aside\n          *ngIf=\"!scopedStoreId\"\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu store-sidebar\"\n          aria-label=\"Store sections\"\n        >\n          <ng-container *ngFor=\"let section of storeMenuSections\">\n            <div class=\"web-menu-section-heading\">{{ section.label }}</div>\n            <button\n              ejs-button\n              *ngFor=\"let item of storeItemsForSection(section.id)\"\n              type=\"button\"\n              class=\"web-campaign-menu-item\"\n              [ngClass]=\"{ active: activeTab() === item.id }\"\n              (click)=\"goToTab(item)\"\n            >\n              <img [src]=\"item.icon\" alt=\"\" aria-hidden=\"true\" />\n              <span>{{ item.label }}</span>\n            </button>\n          </ng-container>\n        </aside>\n\n        <section class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"tab-pane fade show active\">\n            <div class=\"profile-settings\">\n              <app-tab-section-heading [title]=\"activeLabel()\" />\n              <div class=\"crm-data-imp-box bg-light p-3 border-solid\">\n                <div class=\"tabel-data table-preview-box\">\n                  <div\n                    class=\"table-top-btns d-flex justify-content-start flex-wrap store-list-toolbar\"\n                  >\n                    <label class=\"campaign-search web-search-box\">\n                      <span class=\"sr-only\">Search {{ activeLabel() }}</span>\n                      <ejs-textbox\n                        class=\"searchtext\"\n                        type=\"text\"\n                        [placeholder]=\"'Search ' + activeLabel() + '\u2026'\"\n                        (input)=\"search($any($event.event))\"\n                        [showClearButton]=\"true\"\n                      ></ejs-textbox>\n                      <span aria-hidden=\"true\"></span>\n                    </label>\n\n                    <a\n                      ejs-button\n                      *ngIf=\"activeTab() === 'stores'\"\n                      routerLink=\"/store/add\"\n                      class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                      >Add Store</a\n                    >\n                    <a\n                      ejs-button\n                      *ngIf=\"activeTab() === 'attributes'\"\n                      routerLink=\"/store/attributes/add\"\n                      class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                      >Add Store Attribute</a\n                    >\n                    <button\n                      *ngIf=\"activeTab() === 'items'\"\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                      (click)=\"addStoreItem()\"\n                    >\n                      Add Store Item\n                    </button>\n                    <a\n                      ejs-button\n                      *ngIf=\"activeTab() === 'promocodes'\"\n                      routerLink=\"/store/promocodes/add\"\n                      class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                      >Add Store Promo Code</a\n                    >\n                  </div>\n\n                  <div class=\"table-responsive table-shield-box\" *ngIf=\"activeTab() === 'stores'\">\n                    <ejs-grid\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"stores()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [enableHover]=\"false\"\n                      [allowSelection]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"name\"\n                          headerText=\"Name\"\n                          width=\"220\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"campaign\"\n                          headerText=\"Campaign Association\"\n                          width=\"220\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"160\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <div class=\"campaign-row-actions web-grid-actions\">\n                              <a\n                                title=\"Edit Store\"\n                                aria-label=\"Edit Store\"\n                                [routerLink]=\"['/store/edit', storeId(data)]\"\n                                ><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i\n                              ></a>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Delete Store\"\n                                aria-label=\"Delete Store\"\n                                (click)=\"deleteStore(data)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <div class=\"table-responsive table-shield-box\" *ngIf=\"activeTab() === 'items'\">\n                    <ejs-grid\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"items()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [enableHover]=\"false\"\n                      [allowSelection]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"name\"\n                          headerText=\"Item Name\"\n                          width=\"150\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"description\"\n                          headerText=\"Description\"\n                          width=\"190\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"price\"\n                          headerText=\"Price\"\n                          width=\"110\"\n                          format=\"C2\"\n                          type=\"number\"\n                          textAlign=\"Right\"\n                          headerTextAlign=\"Right\"\n                        ></e-column>\n                        <e-column\n                          field=\"totalInHand\"\n                          headerText=\"Stock\"\n                          width=\"95\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"status\"\n                          headerText=\"Status\"\n                          width=\"110\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"150\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <div class=\"campaign-row-actions web-grid-actions\">\n                              <a\n                                title=\"Edit Store Item\"\n                                aria-label=\"Edit Store Item\"\n                                [routerLink]=\"[\n                                  '/store',\n                                  itemStoreId(data),\n                                  'item',\n                                  'edit',\n                                  itemId(data),\n                                ]\"\n                                ><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i\n                              ></a>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Delete Store Item\"\n                                aria-label=\"Delete Store Item\"\n                                (click)=\"deleteStoreItem(data)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <div\n                    class=\"table-responsive table-shield-box\"\n                    *ngIf=\"activeTab() === 'inventory'\"\n                  >\n                    <ejs-grid\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"items()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [enableHover]=\"false\"\n                      [allowSelection]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"name\"\n                          headerText=\"Name\"\n                          width=\"160\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"attributesText\"\n                          headerText=\"Attributes\"\n                          width=\"180\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"totalInHand\"\n                          headerText=\"Stock\"\n                          width=\"110\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"120\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <button\n                              ejs-button\n                              type=\"button\"\n                              class=\"btn btn-apply editbtn p-0\"\n                              title=\"Edit Inventory\"\n                              (click)=\"openInventory(data)\"\n                            >\n                              <i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i>\n                            </button>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <section *ngIf=\"selectedInventoryItem()\" class=\"store-inventory-panel\">\n                    <div class=\"data-entries-store-lists right-side-form\">\n                      <div class=\"action-buttons-top-table\">\n                        <div class=\"table-top-btns d-flex justify-content-between flex-wrap\">\n                          <a ejs-button class=\"btn lightBtnText boldtext py-2 me-auto mb-3 px-0\">{{\n                            selectedInventoryItem()?.name\n                          }}</a>\n                          <button\n                            ejs-button\n                            type=\"button\"\n                            class=\"btn custom-btn lightBtn py-2 mb-3\"\n                            (click)=\"closeInventory()\"\n                          >\n                            Close\n                          </button>\n                        </div>\n                      </div>\n                    </div>\n                    <div class=\"table-responsive table-shield-box\">\n                      <ejs-grid [dataSource]=\"inventoryRows()\"\n                        ><e-columns\n                          ><e-column headerText=\"Attributes\" textAlign=\"Left\" headerTextAlign=\"Left\"\n                            ><ng-template #template let-row>{{\n                              inventoryAttributes(row)\n                            }}</ng-template></e-column\n                          ><e-column headerText=\"# on hand\" textAlign=\"Left\" headerTextAlign=\"Left\"\n                            ><ng-template #template let-row\n                              ><ejs-numerictextbox\n                                [decimals]=\"0\"\n                                format=\"n0\"\n                                [min]=\"0\"\n                                [value]=\"numberValue(row['number_on_hand'])\"\n                                (change)=\"\n                                  setInventoryNumber(row, 'number_on_hand', $event)\n                                \" /></ng-template></e-column\n                          ><e-column headerText=\"Threshold\" textAlign=\"Left\" headerTextAlign=\"Left\"\n                            ><ng-template #template let-row\n                              ><ejs-numerictextbox\n                                [decimals]=\"0\"\n                                format=\"n0\"\n                                [min]=\"0\"\n                                [value]=\"numberValue(row['threshold'])\"\n                                (change)=\"\n                                  setInventoryNumber(row, 'threshold', $event)\n                                \" /></ng-template></e-column></e-columns\n                      ></ejs-grid>\n                    </div>\n                    <div\n                      class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4\"\n                    >\n                      <button\n                        ejs-button\n                        type=\"button\"\n                        class=\"btn custom-btn greenBtn py-2 me-lg-3 me-md-0 me-sm-0 me-0 mb-3 w-lg-auto w-md-auto w-100\"\n                        [disabled]=\"inventorySaving()\"\n                        (click)=\"saveInventory()\"\n                      >\n                        Save Inventory\n                      </button>\n                    </div>\n                  </section>\n\n                  <div\n                    class=\"table-responsive table-shield-box\"\n                    *ngIf=\"activeTab() === 'attributes'\"\n                  >\n                    <ejs-grid\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"attributes()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [enableHover]=\"false\"\n                      [allowSelection]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"name\"\n                          headerText=\"Name\"\n                          width=\"250\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"description\"\n                          headerText=\"Description\"\n                          width=\"250\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"160\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <div class=\"campaign-row-actions web-grid-actions\">\n                              <a\n                                title=\"Edit Store Attribute\"\n                                aria-label=\"Edit Store Attribute\"\n                                [routerLink]=\"['/store/attributes/edit', attributeId(data)]\"\n                                ><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i\n                              ></a>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Delete Store Attribute\"\n                                aria-label=\"Delete Store Attribute\"\n                                (click)=\"deleteAttribute(data)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <div class=\"table-responsive table-shield-box\" *ngIf=\"activeTab() === 'orders'\">\n                    <ejs-grid\n                      #platformDateGrid1\n                      [sortSettings]=\"{\n                        columns: [{ field: 'order_date_str', direction: 'Descending' }],\n                      }\"\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"orders()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [enableHover]=\"false\"\n                      [allowSelection]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"storefront_order_id\"\n                          headerText=\"Order Id\"\n                          width=\"120\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          [sortComparer]=\"compareGridDates(platformDateGrid1, 'order_date_str')\"\n                          field=\"order_date_str\"\n                          headerText=\"Date\"\n                          width=\"140\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"status_state\"\n                          headerText=\"Status\"\n                          width=\"120\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"email\"\n                          headerText=\"Email\"\n                          width=\"190\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"payer_name\"\n                          headerText=\"Name\"\n                          width=\"170\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"notes\"\n                          headerText=\"Note\"\n                          width=\"170\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"100\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <a\n                              title=\"Edit Store Order\"\n                              aria-label=\"Edit Store Order\"\n                              [routerLink]=\"['/store/orderedit', orderId(data)]\"\n                              ><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i\n                            ></a>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <div\n                    class=\"table-responsive table-shield-box\"\n                    *ngIf=\"activeTab() === 'promocodes'\"\n                  >\n                    <ejs-grid\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"promoCodes()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [enableHover]=\"false\"\n                      [allowSelection]=\"false\"\n                      [allowTextWrap]=\"true\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"code\"\n                          headerText=\"Code\"\n                          width=\"150\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"events\"\n                          headerText=\"Store Items\"\n                          width=\"170\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"promo_type\"\n                          headerText=\"Code Type\"\n                          width=\"140\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"description\"\n                          headerText=\"Description\"\n                          width=\"200\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Active\"\n                          width=\"100\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        >\n                          <ng-template #template let-data>\n                            <span\n                              [class.text-success]=\"isPromoActive(data)\"\n                              [class.text-danger]=\"!isPromoActive(data)\"\n                              >{{ isPromoActive(data) ? 'Active' : 'Inactive' }}</span\n                            >\n                          </ng-template>\n                        </e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"140\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <div class=\"campaign-row-actions web-grid-actions\">\n                              <a\n                                title=\"Edit Promo Code\"\n                                aria-label=\"Edit Promo Code\"\n                                [routerLink]=\"['/store/promocodes/edit', promoCodeId(data)]\"\n                                ><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i\n                              ></a>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Delete Promo Code\"\n                                aria-label=\"Delete Promo Code\"\n                                (click)=\"deletePromoCode(data)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </div>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, { grid: [{
            type: ViewChild,
            args: ['grid']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(StoreManagementPage, { className: "StoreManagementPage", filePath: "src/app/features/store/store-management.page.ts", lineNumber: 65 }); })();
function attributesText(item) {
    const attributes = item.attributes ?? item.storefront_item_attributes;
    if (Array.isArray(attributes)) {
        return attributes
            .map((attribute) => {
            if (typeof attribute === 'object' && attribute !== null) {
                const record = attribute;
                return stringValue(record['name'] ?? record['label']);
            }
            return stringValue(attribute);
        })
            .filter(Boolean)
            .join(', ');
    }
    return stringValue(attributes);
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
        if (typeof nested === 'object' && nested !== null) {
            const nestedRecord = nested;
            const message = nestedRecord['message'] ?? nestedRecord['error'];
            if (message) {
                return stringValue(message);
            }
        }
        if (record['message']) {
            return stringValue(record['message']);
        }
    }
    return fallback;
}
