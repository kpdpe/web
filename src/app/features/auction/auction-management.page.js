import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { SponsorshipPackagesComponent } from '../../shared/sponsorship/sponsorship-packages.component';
import { SponsorshipOrdersComponent } from '../../shared/sponsorship/sponsorship-orders.component';
import { filterPackageEvents } from '../../shared/sponsorship/package-event-filter';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { confirmAction } from '../../shared/ui/confirm-action';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component, ViewChild, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { ExcelExportService, GridModule, PageService, SearchService, SortService, } from '@syncfusion/ej2-angular-grids';
import { appEnvironment } from '../../core/config/app-environment';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { TabSectionHeadingComponent } from '../../shared/ui/tab-section-heading/tab-section-heading.component';
import { arrayFromApi, AuctionService } from './auction.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-dropdowns";
import * as i2 from "@syncfusion/ej2-angular-inputs";
import * as i3 from "@syncfusion/ej2-angular-buttons";
import * as i4 from "@syncfusion/ej2-angular-grids";
const _c0 = ["grid"];
const _c1 = a0 => ({ active: a0 });
const _c2 = () => ({ text: "name", value: "event_id" });
const _c3 = a0 => ["/auction", a0, "auctionitem", "add"];
const _c4 = () => ({ field: "event_datetime_str", direction: "Descending" });
const _c5 = a0 => [a0];
const _c6 = a0 => ({ columns: a0 });
const _c7 = a0 => ["/auction/edit", a0];
const _c8 = a0 => ["/auction", a0, "auctionitem"];
const _c9 = () => ({ field: "start_datetime_str", direction: "Descending" });
const _c10 = (a0, a1) => ["/auction", a0, "auctionitem", "edit", a1];
function AuctionManagementPage_a_30_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 43);
    i0.ɵɵtext(1, "Go To Auction Page");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("href", ctx_r0.organizationAuctionUrl(), i0.ɵɵsanitizeUrl);
} }
function AuctionManagementPage_p_31_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 44);
    i0.ɵɵtext(1, " This older link does not identify an auction. Choose Auction Items beside the auction you want to manage. If your list is empty, there are no auctions available in this account. ");
    i0.ɵɵelementEnd();
} }
function AuctionManagementPage_p_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 45);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function AuctionManagementPage_ng_container_35_ng_container_1_button_3_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "i", 50);
} }
function AuctionManagementPage_ng_container_35_ng_container_1_button_3_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 51);
} if (rf & 2) {
    const item_r3 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", item_r3.icon, i0.ɵɵsanitizeUrl);
} }
function AuctionManagementPage_ng_container_35_ng_container_1_button_3_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 49);
    i0.ɵɵlistener("click", function AuctionManagementPage_ng_container_35_ng_container_1_button_3_Template_button_click_0_listener() { const item_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.goToTab(item_r3)); });
    i0.ɵɵconditionalCreate(1, AuctionManagementPage_ng_container_35_ng_container_1_button_3_Conditional_1_Template, 1, 0, "i", 50)(2, AuctionManagementPage_ng_container_35_ng_container_1_button_3_Conditional_2_Template, 1, 1, "img", 51);
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(3, _c1, ctx_r0.activeTab() === item_r3.id));
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r3.id === "packages" ? 1 : 2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(item_r3.label);
} }
function AuctionManagementPage_ng_container_35_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 47);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, AuctionManagementPage_ng_container_35_ng_container_1_button_3_Template, 5, 5, "button", 48);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const section_r4 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(section_r4.label);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.auctionItemsForSection(section_r4.id));
} }
function AuctionManagementPage_ng_container_35_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtemplate(1, AuctionManagementPage_ng_container_35_ng_container_1_Template, 4, 2, "ng-container", 46);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.auctionMenuSections());
} }
function AuctionManagementPage_ng_template_36_button_0_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "i", 50);
} }
function AuctionManagementPage_ng_template_36_button_0_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 51);
} if (rf & 2) {
    const item_r6 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", item_r6.icon, i0.ɵɵsanitizeUrl);
} }
function AuctionManagementPage_ng_template_36_button_0_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 49);
    i0.ɵɵlistener("click", function AuctionManagementPage_ng_template_36_button_0_Template_button_click_0_listener() { const item_r6 = i0.ɵɵrestoreView(_r5).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.goToTab(item_r6)); });
    i0.ɵɵconditionalCreate(1, AuctionManagementPage_ng_template_36_button_0_Conditional_1_Template, 1, 0, "i", 50)(2, AuctionManagementPage_ng_template_36_button_0_Conditional_2_Template, 1, 1, "img", 51);
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r6 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(3, _c1, ctx_r0.activeTab() === item_r6.id));
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r6.id === "packages" ? 1 : 2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(item_r6.label);
} }
function AuctionManagementPage_ng_template_36_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, AuctionManagementPage_ng_template_36_button_0_Template, 5, 5, "button", 48);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngForOf", ctx_r0.menuItems());
} }
function AuctionManagementPage_Conditional_42_ng_template_0_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 53)(1, "label", 54);
    i0.ɵɵtext(2, "Event");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ejs-dropdownlist", 55);
    i0.ɵɵlistener("change", function AuctionManagementPage_Conditional_42_ng_template_0_Template_ejs_dropdownlist_change_3_listener($event) { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectedAuctionId.set($event.value || "")); });
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵnextContext();
    const auctionPackages_r8 = i0.ɵɵreference(3);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.packageEvents())("fields", i0.ɵɵpureFunction0(6, _c2))("enabled", !auctionPackages_r8.busy())("value", ctx_r0.selectedAuctionId())("zIndex", 1100)("allowFiltering", true);
} }
function AuctionManagementPage_Conditional_42_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, AuctionManagementPage_Conditional_42_ng_template_0_Template, 4, 7, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelement(2, "app-sponsorship-packages", 52, 2);
} if (rf & 2) {
    const auctionEventSelector_r9 = i0.ɵɵreference(1);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("eventId", ctx_r0.selectedAuctionId())("eventSelector", auctionEventSelector_r9);
} }
function AuctionManagementPage_Conditional_43_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-sponsorship-orders", 41);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("events", ctx_r0.packageEvents());
} }
function AuctionManagementPage_div_44_a_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 67);
    i0.ɵɵtext(1, "Add Auction");
    i0.ɵɵelementEnd();
} }
function AuctionManagementPage_div_44_a_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 68);
    i0.ɵɵtext(1, "Add Auction Item");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c3, ctx_r0.selectedAuctionId()));
} }
function AuctionManagementPage_div_44_div_10_ng_template_9_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 75)(1, "a", 76);
    i0.ɵɵelement(2, "i", 77);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "a", 78);
    i0.ɵɵelement(4, "img", 79);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 80);
    i0.ɵɵlistener("click", function AuctionManagementPage_div_44_div_10_ng_template_9_Template_button_click_5_listener() { const data_r12 = i0.ɵɵrestoreView(_r11).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.deleteAuction(data_r12)); });
    i0.ɵɵelement(6, "i", 81);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r12 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(2, _c7, ctx_r0.auctionId(data_r12)));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(4, _c8, ctx_r0.auctionId(data_r12)));
} }
function AuctionManagementPage_div_44_div_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 69)(1, "ejs-grid", 70, 3)(4, "e-columns");
    i0.ɵɵelement(5, "e-column", 71)(6, "e-column", 72)(7, "e-column", 73);
    i0.ɵɵelementStart(8, "e-column", 74);
    i0.ɵɵtemplate(9, AuctionManagementPage_div_44_div_10_ng_template_9_Template, 7, 6, "ng-template", null, 4, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const platformDateGrid1_r13 = i0.ɵɵreference(2);
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(12, _c6, i0.ɵɵpureFunction1(10, _c5, i0.ɵɵpureFunction0(9, _c4))))("dataSource", ctx_r0.auctions())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false)("allowExcelExport", true);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid1_r13, "event_datetime_str"));
} }
function AuctionManagementPage_div_44_div_11_ng_template_11_Template(rf, ctx) { if (rf & 1) {
    const _r14 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 75)(1, "a", 88);
    i0.ɵɵelement(2, "i", 77);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 89);
    i0.ɵɵlistener("click", function AuctionManagementPage_div_44_div_11_ng_template_11_Template_button_click_3_listener() { const data_r15 = i0.ɵɵrestoreView(_r14).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.deleteAuctionItem(data_r15)); });
    i0.ɵɵelement(4, "i", 81);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r15 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction2(1, _c10, ctx_r0.selectedAuctionId(), ctx_r0.itemId(data_r15)));
} }
function AuctionManagementPage_div_44_div_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 69)(1, "ejs-grid", 70, 5)(4, "e-columns");
    i0.ɵɵelement(5, "e-column", 82)(6, "e-column", 83)(7, "e-column", 84)(8, "e-column", 85)(9, "e-column", 86);
    i0.ɵɵelementStart(10, "e-column", 87);
    i0.ɵɵtemplate(11, AuctionManagementPage_div_44_div_11_ng_template_11_Template, 5, 4, "ng-template", null, 4, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const platformDateGrid2_r16 = i0.ɵɵreference(2);
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(13, _c6, i0.ɵɵpureFunction1(11, _c5, i0.ɵɵpureFunction0(10, _c9))))("dataSource", ctx_r0.auctionItems())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false)("allowExcelExport", true);
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid2_r16, "start_datetime_str"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid2_r16, "end_datetime_str"));
} }
function AuctionManagementPage_div_44_div_12_ng_template_5_img_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 98);
} if (rf & 2) {
    const data_r17 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", data_r17.winner_contact_info.profile_imageurl, i0.ɵɵsanitizeUrl);
} }
function AuctionManagementPage_div_44_div_12_ng_template_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, AuctionManagementPage_div_44_div_12_ng_template_5_img_0_Template, 1, 1, "img", 97);
} if (rf & 2) {
    const data_r17 = ctx.$implicit;
    i0.ɵɵproperty("ngIf", data_r17?.winner_contact_info?.profile_imageurl);
} }
function AuctionManagementPage_div_44_div_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 69)(1, "ejs-grid", 90, 6)(3, "e-columns")(4, "e-column", 91);
    i0.ɵɵtemplate(5, AuctionManagementPage_div_44_div_12_ng_template_5_Template, 1, 1, "ng-template", null, 4, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(7, "e-column", 92)(8, "e-column", 93)(9, "e-column", 94)(10, "e-column", 95)(11, "e-column", 96);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.winners())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false)("allowExcelExport", true);
} }
function AuctionManagementPage_div_44_div_13_a_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 102);
    i0.ɵɵtext(1, "Download QR Code");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("href", ctx_r0.selectedAuctionQrUrl(), i0.ɵɵsanitizeUrl);
} }
function AuctionManagementPage_div_44_div_13_ng_template_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 103);
    i0.ɵɵtext(1, "QR Code unavailable");
    i0.ɵɵelementEnd();
} }
function AuctionManagementPage_div_44_div_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 99);
    i0.ɵɵelement(1, "img", 100);
    i0.ɵɵelementStart(2, "div")(3, "h2");
    i0.ɵɵtext(4, "QR Code Download");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6, "It will enable you to create Scan To Auction experiences Anywhere!!!");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(7, AuctionManagementPage_div_44_div_13_a_7_Template, 2, 1, "a", 101)(8, AuctionManagementPage_div_44_div_13_ng_template_8_Template, 2, 0, "ng-template", null, 7, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const unavailable_r18 = i0.ɵɵreference(9);
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("ngIf", ctx_r0.selectedAuctionQrUrl())("ngIfElse", unavailable_r18);
} }
function AuctionManagementPage_div_44_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 56)(1, "div", 57)(2, "div", 58)(3, "label", 59)(4, "span", 60);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "ejs-textbox", 61);
    i0.ɵɵlistener("input", function AuctionManagementPage_div_44_Template_ejs_textbox_input_6_listener($event) { i0.ɵɵrestoreView(_r10); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.search($event.event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelement(7, "span", 62);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(8, AuctionManagementPage_div_44_a_8_Template, 2, 0, "a", 63)(9, AuctionManagementPage_div_44_a_9_Template, 2, 3, "a", 64);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(10, AuctionManagementPage_div_44_div_10_Template, 11, 14, "div", 65)(11, AuctionManagementPage_div_44_div_11_Template, 13, 15, "div", 65)(12, AuctionManagementPage_div_44_div_12_Template, 12, 7, "div", 65)(13, AuctionManagementPage_div_44_div_13_Template, 10, 2, "div", 66);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1("Search ", ctx_r0.activeLabel());
    i0.ɵɵadvance();
    i0.ɵɵproperty("placeholder", "Search " + ctx_r0.activeLabel() + "\u2026")("showClearButton", true);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "auction");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "items");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "auction");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "items");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "winners");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "downloads");
} }
export class AuctionManagementPage {
    compareGridDates = compareGridDates;
    grid;
    sessions = inject(AuthSessionService);
    auctionService = inject(AuctionService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    activeTab = signal('auction', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
    legacyItemLink = this.route.snapshot.data['legacyItemLink'] === true;
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    auctions = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "auctions" }] : /* istanbul ignore next */ []));
    auctionItems = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "auctionItems" }] : /* istanbul ignore next */ []));
    winners = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "winners" }] : /* istanbul ignore next */ []));
    selectedAuctionId = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedAuctionId" }] : /* istanbul ignore next */ []));
    pageSettings = { pageSize: 20, pageSizes: [10, 20, 50] };
    ngOnInit() {
        this.activeTab.set(this.tabFromRoute());
        this.selectedAuctionId.set(stringValue(this.route.snapshot.paramMap.get('auctionid')));
        this.loadAuctions();
        if (this.selectedAuctionId()) {
            this.loadAuctionItems();
        }
    }
    search(event) {
        const value = event.target instanceof HTMLInputElement ? event.target.value : '';
        this.grid?.search(value);
    }
    goToTab(item) {
        void this.router.navigate(item.route);
    }
    heroTitle() {
        return this.activeTab() === 'items'
            ? 'Manage'
            : this.activeTab() === 'winners'
                ? 'Auction'
                : 'Auction';
    }
    heroSuffix() {
        return this.activeTab() === 'items'
            ? 'Auction Items'
            : this.activeTab() === 'winners'
                ? 'Winners'
                : 'Management';
    }
    activeLabel() {
        return this.menuItems().find((item) => item.id === this.activeTab())?.label ?? 'Auction';
    }
    menuItems() {
        const auctionId = this.selectedAuctionId();
        if (!auctionId) {
            return [
                {
                    id: 'packageorders',
                    label: 'Sponsorship Package',
                    icon: PLATFORM_ICONS.package,
                    route: ['/auction/packageorders'],
                    section: 'activity',
                },
                {
                    id: 'auction',
                    label: 'Auctions',
                    icon: '/assets/management-console/auction.webp',
                    route: ['/auction'],
                    section: 'auction',
                },
                {
                    id: 'packages',
                    label: 'Sponsorships',
                    icon: PLATFORM_ICONS.package,
                    route: ['/auction/packages'],
                    section: 'auction',
                },
            ];
        }
        return [
            {
                id: 'auction',
                label: 'Information',
                icon: PLATFORM_ICONS.generalInfo,
                route: ['/auction/edit', auctionId],
                section: 'auction',
            },
            {
                id: 'packages',
                label: 'Sponsorships',
                icon: PLATFORM_ICONS.package,
                route: ['/auction/packages'],
                section: 'auction',
            },
            {
                id: 'items',
                label: 'Auction Items',
                icon: PLATFORM_ICONS.auctionItems,
                route: ['/auction', auctionId, 'auctionitem'],
                section: 'catalog',
            },
            {
                id: 'winners',
                label: 'Auction Winners',
                icon: PLATFORM_ICONS.auctionWinners,
                route: ['/auction/winners', auctionId],
                section: 'activity',
            },
            {
                id: 'packageorders',
                label: 'Sponsorship Package',
                icon: PLATFORM_ICONS.package,
                route: ['/auction/packageorders'],
                section: 'activity',
            },
            {
                id: 'downloads',
                label: 'Downloads',
                icon: PLATFORM_ICONS.downloads,
                route: ['/auction', auctionId, 'downloads'],
                section: 'resources',
            },
        ];
    }
    auctionMenuSections() {
        const items = this.menuItems();
        if (!items.some((item) => item.section))
            return [];
        const sections = [
            { id: 'auction', label: 'Auctions' },
            { id: 'catalog', label: 'Catalog' },
            { id: 'activity', label: 'Orders' },
            { id: 'resources', label: 'Resources' },
        ];
        return sections.filter((section) => items.some((item) => item.section === section.id));
    }
    auctionItemsForSection(section) {
        return this.menuItems().filter((item) => item.section === section);
    }
    showAuctionPageLink() {
        return this.auctions().some((auction) => auction.open === true || Boolean(auction.qrcode_id));
    }
    organizationAuctionUrl() {
        const auctionId = this.selectedAuctionId() || '_';
        return `${appEnvironment.campaignSiteUrl}/auction/${encodeURIComponent(auctionId)}?organizationid=${encodeURIComponent(this.organizationId())}`;
    }
    selectedAuctionQrUrl() {
        const auctionId = this.selectedAuctionId();
        return stringValue(this.auctions().find((auction) => this.auctionId(auction) === auctionId)?.qrcode_url);
    }
    auctionId(auction) {
        return stringValue(auction.event_id ?? auction.auction_id ?? auction.id);
    }
    itemId(item) {
        return stringValue(item.auction_item_id ?? item.item_id ?? item.id);
    }
    async deleteAuction(auction) {
        const organizationId = this.organizationId();
        const auctionId = this.auctionId(auction);
        if (!organizationId || !auctionId || !(await confirmAction('Delete this auction?'))) {
            return;
        }
        this.auctionService.deleteOrganizationAuction(organizationId, auctionId).subscribe({
            next: () => {
                this.setStatus('success', 'Auction deleted successfully.');
                this.loadAuctions();
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to delete auction.')),
        });
    }
    async deleteAuctionItem(item) {
        const organizationId = this.organizationId();
        const auctionId = this.selectedAuctionId();
        const itemId = this.itemId(item);
        if (!organizationId ||
            !auctionId ||
            !itemId ||
            !(await confirmAction('Delete this auction item?'))) {
            return;
        }
        this.auctionService.deleteOrganizationAuctionItem(organizationId, auctionId, itemId).subscribe({
            next: () => {
                this.setStatus('success', 'Auction item deleted successfully.');
                this.loadAuctionItems();
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to delete auction item.')),
        });
    }
    loadAuctions() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        this.setStatus('info', 'Loading auctions...');
        this.auctionService.getOrganizationAuctions(organizationId).subscribe({
            next: (response) => {
                this.auctions.set(arrayFromApi(response, 'auctionList', 'auctions', 'events'));
                this.setStatus('info', this.auctions().length || this.activeTab() !== 'auction' ? '' : 'No records to display');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load auctions.')),
        });
    }
    loadAuctionItems() {
        const organizationId = this.organizationId();
        const auctionId = this.selectedAuctionId();
        if (!organizationId || !auctionId) {
            return;
        }
        this.auctionService.getOrganizationAuctionItems(organizationId, auctionId).subscribe({
            next: (response) => {
                const items = arrayFromApi(response, 'auctionItemList', 'items', 'auctionItems');
                this.auctionItems.set(items);
                this.winners.set(items
                    .filter((item) => item.winner_contact_info)
                    .map((item) => ({
                    ...item,
                    winnerName: [
                        item.winner_contact_info?.first_name,
                        item.winner_contact_info?.last_name,
                    ]
                        .filter(Boolean)
                        .join(' '),
                    email: item.winner_contact_info?.email,
                    phone: item.winner_contact_info?.phone,
                })));
                this.setStatus('info', (this.activeTab() === 'items' ? items.length : this.winners().length)
                    ? ''
                    : 'No records to display');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load auction items.')),
        });
    }
    tabFromRoute() {
        const tab = this.route.snapshot.data['auctionTab'];
        return tab === 'packageorders' ||
            tab === 'packages' ||
            tab === 'items' ||
            tab === 'winners' ||
            tab === 'downloads'
            ? tab
            : 'auction';
    }
    organizationId() {
        const session = this.sessions.session();
        return stringValue(organizationIdFor(session));
    }
    packageEvents() {
        return filterPackageEvents(this.auctions(), 'auction').map((event) => ({
            ...event,
            event_id: event.event_id || event.auction_id || event.id || '',
        }));
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    static ɵfac = function AuctionManagementPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AuctionManagementPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AuctionManagementPage, selectors: [["app-auction-management-page"]], viewQuery: function AuctionManagementPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.grid = _t.first);
        } }, features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService, ExcelExportService])], decls: 45, vars: 11, consts: [["ungroupedAuctionMenu", ""], ["auctionEventSelector", ""], ["auctionPackages", ""], ["platformDateGrid1", "", "grid", ""], ["template", ""], ["platformDateGrid2", "", "grid", ""], ["grid", ""], ["unavailable", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "auction-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-auction.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image", "auction-guide-image"], ["module", "auction"], [1, "terms-sections-list", "web-campaign-list-section"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/dashboard", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3"], ["ejs-button", "", "target", "_blank", "rel", "noopener", "class", "btn custom-btn addstoreBtn py-2 mb-3", 3, "href", 4, "ngIf"], ["class", "home-config-status info", "role", "note", 4, "ngIf"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["aria-label", "Auction sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "auction-sidebar"], [4, "ngIf", "ngIfElse"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "tab-pane", "fade", "show", "active"], [1, "profile-settings"], [3, "title"], ["eventType", "auction", 3, "events"], ["class", "crm-data-imp-box bg-light p-3 border-solid", 4, "ngIf"], ["ejs-button", "", "target", "_blank", "rel", "noopener", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3", 3, "href"], ["role", "note", 1, "home-config-status", "info"], [1, "home-config-status", 3, "ngClass"], [4, "ngFor", "ngForOf"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "class", "web-campaign-menu-item", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "click", "ngClass"], ["aria-hidden", "true", 1, "bi", "bi-heart-fill", "event-packages-tab-icon"], ["alt", "", "aria-hidden", "true", 3, "src"], ["eventType", "auction", 3, "eventId", "eventSelector"], [1, "package-event-selector"], ["for", "auction-package-event"], ["id", "auction-package-event", "placeholder", "Select an auction event", "popupHeight", "300px", 3, "change", "dataSource", "fields", "enabled", "value", "zIndex", "allowFiltering"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid"], [1, "tabel-data", "table-preview-box", "bg-transparent", "mt-3", "px-2"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-wrap", "event-list-toolbar"], [1, "campaign-search", "web-search-box"], [1, "sr-only"], ["type", "text", 1, "searchtext", 3, "input", "placeholder", "showClearButton"], ["aria-hidden", "true"], ["ejs-button", "", "routerLink", "/auction/add", "class", "btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3", 4, "ngIf"], ["ejs-button", "", "class", "btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3", 3, "routerLink", 4, "ngIf"], ["class", "table-responsive table-shield-box", 4, "ngIf"], ["class", "auction-download-card", 4, "ngIf"], ["ejs-button", "", "routerLink", "/auction/add", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3"], ["ejs-button", "", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3", 3, "routerLink"], [1, "table-responsive", "table-shield-box"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "sortSettings", "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowSelection", "enableHover", "allowExcelExport"], ["field", "name", "headerText", "Name", "width", "280", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "campaign_name", "headerText", "Campaign Association", "width", "260", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "event_datetime_str", "headerText", "Event Date Time", "width", "180", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["headerText", "Action", "width", "170", "textAlign", "Center", "headerTextAlign", "Center"], [1, "campaign-row-actions", "web-grid-actions"], ["title", "Edit Auction", "aria-label", "Edit Auction", 3, "routerLink"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["title", "Auction Items", "aria-label", "Auction Items", 3, "routerLink"], ["src", "/assets/images/new-ui-image/items.png", "alt", "", "aria-hidden", "true", 1, "canonical-action-image"], ["ejs-button", "", "type", "button", "title", "Delete Auction", "aria-label", "Delete Auction", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], ["field", "name", "headerText", "Name", "width", "180", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "category", "headerText", "Category", "width", "150", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "sellby", "headerText", "Sell By", "width", "150", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "start_datetime_str", "headerText", "Auction Start Date", "width", "180", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "end_datetime_str", "headerText", "Auction End Date", "width", "180", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["headerText", "Action", "width", "130", "textAlign", "Center", "headerTextAlign", "Center"], ["title", "Edit Auction Item", "aria-label", "Edit Auction Item", 3, "routerLink"], ["ejs-button", "", "type", "button", "title", "Delete Auction Item", "aria-label", "Delete Auction Item", 3, "click"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowSelection", "enableHover", "allowExcelExport"], ["headerText", "Profile", "width", "100", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "winnerName", "headerText", "Name", "width", "180", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "phone", "headerText", "Phone", "width", "130", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "name", "headerText", "Auction Item", "width", "200", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "current_price", "headerText", "Item Amount", "width", "130", "format", "C2", "type", "number", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "email", "headerText", "Email", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["alt", "", "class", "auction-winner-avatar", 3, "src", 4, "ngIf"], ["alt", "", 1, "auction-winner-avatar", 3, "src"], [1, "auction-download-card"], ["src", "/assets/home-page-configuration/download-qr-code.png", "alt", "", "aria-hidden", "true"], ["target", "_blank", "rel", "noopener", "class", "download-card-link", 3, "href", 4, "ngIf", "ngIfElse"], ["target", "_blank", "rel", "noopener", 1, "download-card-link", 3, "href"], [1, "download-card-link", "disabled"]], template: function AuctionManagementPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 8)(2, "section", 9)(3, "article", 10)(4, "div", 11)(5, "div", 12)(6, "div", 13)(7, "h1", 14);
            i0.ɵɵtext(8);
            i0.ɵɵelementStart(9, "span", 15);
            i0.ɵɵtext(10);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 16)(12, "ol", 17)(13, "li", 18)(14, "a", 19);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 20);
            i0.ɵɵtext(17, "Auction Management");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(18, "div", 12)(19, "div", 21)(20, "div", 22);
            i0.ɵɵelement(21, "img", 23)(22, "app-module-guide", 24);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(23, "section", 25)(24, "article", 26)(25, "div", 27)(26, "div", 28)(27, "div", 29)(28, "a", 30);
            i0.ɵɵtext(29, "Go Back");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(30, AuctionManagementPage_a_30_Template, 2, 1, "a", 31);
            i0.ɵɵelementEnd()()();
            i0.ɵɵtemplate(31, AuctionManagementPage_p_31_Template, 2, 0, "p", 32)(32, AuctionManagementPage_p_32_Template, 2, 2, "p", 33);
            i0.ɵɵelementStart(33, "div", 34)(34, "aside", 35);
            i0.ɵɵtemplate(35, AuctionManagementPage_ng_container_35_Template, 2, 1, "ng-container", 36)(36, AuctionManagementPage_ng_template_36_Template, 1, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(38, "section", 37)(39, "div", 38)(40, "div", 39);
            i0.ɵɵelement(41, "app-tab-section-heading", 40);
            i0.ɵɵconditionalCreate(42, AuctionManagementPage_Conditional_42_Template, 4, 2);
            i0.ɵɵconditionalCreate(43, AuctionManagementPage_Conditional_43_Template, 1, 1, "app-sponsorship-orders", 41);
            i0.ɵɵtemplate(44, AuctionManagementPage_div_44_Template, 14, 9, "div", 42);
            i0.ɵɵelementEnd()()()()()()();
        } if (rf & 2) {
            const ungroupedAuctionMenu_r19 = i0.ɵɵreference(37);
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.heroTitle(), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.heroSuffix());
            i0.ɵɵadvance(20);
            i0.ɵɵproperty("ngIf", ctx.showAuctionPageLink());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.legacyItemLink);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.auctionMenuSections().length)("ngIfElse", ungroupedAuctionMenu_r19);
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("title", ctx.activeLabel());
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.activeTab() === "packages" ? 42 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.activeTab() === "packageorders" ? 43 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() !== "packages" && ctx.activeTab() !== "packageorders");
        } }, dependencies: [ModuleGuideComponent,
            SponsorshipPackagesComponent,
            SponsorshipOrdersComponent,
            DropDownListModule, i1.DropDownListComponent, AccountWorkspaceHeaderComponent,
            TextBoxModule, i2.TextBoxComponent, ButtonModule, i3.ButtonComponent, GridModule, i4.GridComponent, i4.ColumnDirective, i4.ColumnsDirective, i4.AggregateColumnDirective, i4.AggregateColumnsDirective, NgClass,
            NgFor,
            NgIf,
            RouterLink,
            TabSectionHeadingComponent], styles: ["[_nghost-%COMP%]     .auction-admin-page .campaign-sync-grid.e-grid {\n  min-width: 0;\n  width: 100%;\n}\n\n[_nghost-%COMP%]     .auction-admin-page .campaign-sync-grid.e-grid .e-content {\n  \n  overflow-x: auto !important;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AuctionManagementPage, [{
        type: Component,
        args: [{ selector: 'app-auction-management-page', imports: [
                    ModuleGuideComponent,
                    SponsorshipPackagesComponent,
                    SponsorshipOrdersComponent,
                    DropDownListModule,
                    AccountWorkspaceHeaderComponent,
                    TextBoxModule,
                    ButtonModule,
                    GridModule,
                    NgClass,
                    NgFor,
                    NgIf,
                    RouterLink,
                    TabSectionHeadingComponent,
                ], providers: [PageService, SearchService, SortService, ExcelExportService], template: "<app-account-workspace-header />\n\n<main class=\"inside-body-content campaign-admin web-campaign-page auction-admin-page\">\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              {{ heroTitle() }}\n              <span class=\"light-text\">{{ heroSuffix() }}</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/dashboard\">Management Console</a>\n                </li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">Auction Management</li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-auction.png\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image auction-guide-image\"\n              />\n              <app-module-guide module=\"auction\" />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list web-campaign-list-section\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              routerLink=\"/dashboard\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3\"\n              >Go Back</a\n            >\n            <a\n              ejs-button\n              *ngIf=\"showAuctionPageLink()\"\n              [href]=\"organizationAuctionUrl()\"\n              target=\"_blank\"\n              rel=\"noopener\"\n              class=\"btn custom-btn addstoreBtn py-2 mb-3\"\n              >Go To Auction Page</a\n            >\n          </div>\n        </div>\n      </div>\n      <p *ngIf=\"legacyItemLink\" class=\"home-config-status info\" role=\"note\">\n        This older link does not identify an auction. Choose Auction Items beside the auction you\n        want to manage. If your list is empty, there are no auctions available in this account.\n      </p>\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu auction-sidebar\"\n          aria-label=\"Auction sections\"\n        >\n          <ng-container *ngIf=\"auctionMenuSections().length; else ungroupedAuctionMenu\">\n            <ng-container *ngFor=\"let section of auctionMenuSections()\">\n              <div class=\"web-menu-section-heading\">{{ section.label }}</div>\n              <button\n                ejs-button\n                *ngFor=\"let item of auctionItemsForSection(section.id)\"\n                type=\"button\"\n                class=\"web-campaign-menu-item\"\n                [ngClass]=\"{ active: activeTab() === item.id }\"\n                (click)=\"goToTab(item)\"\n              >\n                @if (item.id === 'packages') {\n                  <i class=\"bi bi-heart-fill event-packages-tab-icon\" aria-hidden=\"true\"></i>\n                } @else {\n                  <img [src]=\"item.icon\" alt=\"\" aria-hidden=\"true\" />\n                }\n                <span>{{ item.label }}</span>\n              </button>\n            </ng-container>\n          </ng-container>\n          <ng-template #ungroupedAuctionMenu>\n            <button\n              ejs-button\n              *ngFor=\"let item of menuItems()\"\n              type=\"button\"\n              class=\"web-campaign-menu-item\"\n              [ngClass]=\"{ active: activeTab() === item.id }\"\n              (click)=\"goToTab(item)\"\n            >\n              @if (item.id === 'packages') {\n                <i class=\"bi bi-heart-fill event-packages-tab-icon\" aria-hidden=\"true\"></i>\n              } @else {\n                <img [src]=\"item.icon\" alt=\"\" aria-hidden=\"true\" />\n              }\n              <span>{{ item.label }}</span>\n            </button>\n          </ng-template>\n        </aside>\n\n        <section class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"tab-pane fade show active\">\n            <div class=\"profile-settings\">\n              <app-tab-section-heading [title]=\"activeLabel()\" />\n              @if (activeTab() === 'packages') {\n                <ng-template #auctionEventSelector>\n                  <div class=\"package-event-selector\">\n                    <label for=\"auction-package-event\">Event</label>\n                    <ejs-dropdownlist\n                      id=\"auction-package-event\"\n                      [dataSource]=\"packageEvents()\"\n                      [fields]=\"{ text: 'name', value: 'event_id' }\"\n                      [enabled]=\"!auctionPackages.busy()\"\n                      [value]=\"selectedAuctionId()\"\n                      (change)=\"selectedAuctionId.set($event.value || '')\"\n                      placeholder=\"Select an auction event\"\n                      popupHeight=\"300px\"\n                      [zIndex]=\"1100\"\n                      [allowFiltering]=\"true\"\n                    />\n                  </div>\n                </ng-template>\n                <app-sponsorship-packages\n                  #auctionPackages\n                  [eventId]=\"selectedAuctionId()\"\n                  eventType=\"auction\"\n                  [eventSelector]=\"auctionEventSelector\"\n                />\n              }\n              @if (activeTab() === 'packageorders') {\n                <app-sponsorship-orders [events]=\"packageEvents()\" eventType=\"auction\" />\n              }\n              <div\n                *ngIf=\"activeTab() !== 'packages' && activeTab() !== 'packageorders'\"\n                class=\"crm-data-imp-box bg-light p-3 border-solid\"\n              >\n                <div class=\"tabel-data table-preview-box bg-transparent mt-3 px-2\">\n                  <div\n                    class=\"table-top-btns d-flex justify-content-start flex-wrap event-list-toolbar\"\n                  >\n                    <label class=\"campaign-search web-search-box\">\n                      <span class=\"sr-only\">Search {{ activeLabel() }}</span>\n                      <ejs-textbox\n                        class=\"searchtext\"\n                        type=\"text\"\n                        [placeholder]=\"'Search ' + activeLabel() + '\u2026'\"\n                        (input)=\"search($any($event.event))\"\n                        [showClearButton]=\"true\"\n                      ></ejs-textbox>\n                      <span aria-hidden=\"true\"></span>\n                    </label>\n                    <a\n                      ejs-button\n                      *ngIf=\"activeTab() === 'auction'\"\n                      routerLink=\"/auction/add\"\n                      class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                      >Add Auction</a\n                    >\n                    <a\n                      ejs-button\n                      *ngIf=\"activeTab() === 'items'\"\n                      [routerLink]=\"['/auction', selectedAuctionId(), 'auctionitem', 'add']\"\n                      class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                      >Add Auction Item</a\n                    >\n                  </div>\n\n                  <div class=\"table-responsive table-shield-box\" *ngIf=\"activeTab() === 'auction'\">\n                    <ejs-grid\n                      #platformDateGrid1\n                      [sortSettings]=\"{\n                        columns: [{ field: 'event_datetime_str', direction: 'Descending' }],\n                      }\"\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"auctions()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                      [allowExcelExport]=\"true\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"name\"\n                          headerText=\"Name\"\n                          width=\"280\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"campaign_name\"\n                          headerText=\"Campaign Association\"\n                          width=\"260\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          [sortComparer]=\"compareGridDates(platformDateGrid1, 'event_datetime_str')\"\n                          field=\"event_datetime_str\"\n                          headerText=\"Event Date Time\"\n                          width=\"180\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"170\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <div class=\"campaign-row-actions web-grid-actions\">\n                              <a\n                                title=\"Edit Auction\"\n                                aria-label=\"Edit Auction\"\n                                [routerLink]=\"['/auction/edit', auctionId(data)]\"\n                                ><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i\n                              ></a>\n                              <a\n                                title=\"Auction Items\"\n                                aria-label=\"Auction Items\"\n                                [routerLink]=\"['/auction', auctionId(data), 'auctionitem']\"\n                                ><img\n                                  class=\"canonical-action-image\"\n                                  src=\"/assets/images/new-ui-image/items.png\"\n                                  alt=\"\"\n                                  aria-hidden=\"true\"\n                              /></a>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Delete Auction\"\n                                aria-label=\"Delete Auction\"\n                                (click)=\"deleteAuction(data)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <div class=\"table-responsive table-shield-box\" *ngIf=\"activeTab() === 'items'\">\n                    <ejs-grid\n                      #platformDateGrid2\n                      [sortSettings]=\"{\n                        columns: [{ field: 'start_datetime_str', direction: 'Descending' }],\n                      }\"\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"auctionItems()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                      [allowExcelExport]=\"true\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"name\"\n                          headerText=\"Name\"\n                          width=\"180\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"category\"\n                          headerText=\"Category\"\n                          width=\"150\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"sellby\"\n                          headerText=\"Sell By\"\n                          width=\"150\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          [sortComparer]=\"compareGridDates(platformDateGrid2, 'start_datetime_str')\"\n                          field=\"start_datetime_str\"\n                          headerText=\"Auction Start Date\"\n                          width=\"180\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          [sortComparer]=\"compareGridDates(platformDateGrid2, 'end_datetime_str')\"\n                          field=\"end_datetime_str\"\n                          headerText=\"Auction End Date\"\n                          width=\"180\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"130\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <div class=\"campaign-row-actions web-grid-actions\">\n                              <a\n                                title=\"Edit Auction Item\"\n                                aria-label=\"Edit Auction Item\"\n                                [routerLink]=\"[\n                                  '/auction',\n                                  selectedAuctionId(),\n                                  'auctionitem',\n                                  'edit',\n                                  itemId(data),\n                                ]\"\n                                ><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i\n                              ></a>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Delete Auction Item\"\n                                aria-label=\"Delete Auction Item\"\n                                (click)=\"deleteAuctionItem(data)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <div class=\"table-responsive table-shield-box\" *ngIf=\"activeTab() === 'winners'\">\n                    <ejs-grid\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"winners()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                      [allowExcelExport]=\"true\"\n                    >\n                      <e-columns>\n                        <e-column\n                          headerText=\"Profile\"\n                          width=\"100\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        >\n                          <ng-template #template let-data>\n                            <img\n                              *ngIf=\"data?.winner_contact_info?.profile_imageurl\"\n                              [src]=\"data.winner_contact_info.profile_imageurl\"\n                              alt=\"\"\n                              class=\"auction-winner-avatar\"\n                            />\n                          </ng-template>\n                        </e-column>\n                        <e-column\n                          field=\"winnerName\"\n                          headerText=\"Name\"\n                          width=\"180\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"phone\"\n                          headerText=\"Phone\"\n                          width=\"130\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"name\"\n                          headerText=\"Auction Item\"\n                          width=\"200\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"current_price\"\n                          headerText=\"Item Amount\"\n                          width=\"130\"\n                          format=\"C2\"\n                          type=\"number\"\n                          textAlign=\"Right\"\n                          headerTextAlign=\"Right\"\n                        ></e-column>\n                        <e-column\n                          field=\"email\"\n                          headerText=\"Email\"\n                          width=\"220\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <div *ngIf=\"activeTab() === 'downloads'\" class=\"auction-download-card\">\n                    <img\n                      src=\"/assets/home-page-configuration/download-qr-code.png\"\n                      alt=\"\"\n                      aria-hidden=\"true\"\n                    />\n                    <div>\n                      <h2>QR Code Download</h2>\n                      <p>It will enable you to create Scan To Auction experiences Anywhere!!!</p>\n                      <a\n                        *ngIf=\"selectedAuctionQrUrl(); else unavailable\"\n                        [href]=\"selectedAuctionQrUrl()\"\n                        target=\"_blank\"\n                        rel=\"noopener\"\n                        class=\"download-card-link\"\n                        >Download QR Code</a\n                      >\n                      <ng-template #unavailable\n                        ><span class=\"download-card-link disabled\"\n                          >QR Code unavailable</span\n                        ></ng-template\n                      >\n                    </div>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </div>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n", styles: [":host ::ng-deep .auction-admin-page .campaign-sync-grid.e-grid {\n  min-width: 0;\n  width: 100%;\n}\n\n:host ::ng-deep .auction-admin-page .campaign-sync-grid.e-grid .e-content {\n  /* Keep wide item/action columns reachable inside the grid. */\n  overflow-x: auto !important;\n}\n"] }]
    }], null, { grid: [{
            type: ViewChild,
            args: ['grid']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AuctionManagementPage, { className: "AuctionManagementPage", filePath: "src/app/features/auction/auction-management.page.ts", lineNumber: 61 }); })();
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
