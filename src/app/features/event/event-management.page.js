import { SponsorshipOrdersComponent } from '../../shared/sponsorship/sponsorship-orders.component';
import { compareGridDates } from "../../shared/ui/grid-date-sort";
import { eventDateSortValue } from "./event-date-sort";
import { formatEventTime, organizationTimeZone } from './event-time-zone';
import { MyAccountService } from '../my-account/my-account.service';
import { PLATFORM_ICONS } from "../../shared/ui/platform-icons";
import { promoCodesForCategory } from "../../shared/promo-codes/promo-code-list";
import { EventWorkspaceBannerComponent } from "./event-workspace-banner.component";
import { DialogModule } from "@syncfusion/ej2-angular-popups";
import { formatOrderAdditionalInfo } from "./order-additional-info";
import { organizationIdFor } from "../../core/auth/auth-session.service";
import { AccountWorkspaceHeaderComponent } from "../../shared/layout/account-workspace-header.component";
import { confirmAction } from "../../shared/ui/confirm-action";
import { TextBoxModule } from "@syncfusion/ej2-angular-inputs";
import { NgClass, NgFor, NgIf } from "@angular/common";
import { Component, ViewChild, inject, signal } from "@angular/core";
import { Router, RouterLink, ActivatedRoute } from "@angular/router";
import { ButtonModule } from "@syncfusion/ej2-angular-buttons";
import { GridModule, PageService, SearchService, SortService, } from "@syncfusion/ej2-angular-grids";
import { appEnvironment } from "../../core/config/app-environment";
import { AuthSessionService } from "../../core/auth/auth-session.service";
import { TabSectionHeadingComponent } from "../../shared/ui/tab-section-heading/tab-section-heading.component";
import { arrayFromApi, EventService, } from "./event.service";
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-popups";
import * as i2 from "@syncfusion/ej2-angular-inputs";
import * as i3 from "@syncfusion/ej2-angular-buttons";
import * as i4 from "@syncfusion/ej2-angular-grids";
const _c0 = ["grid"];
const _c1 = a0 => ({ active: a0 });
const _c2 = () => ["name", "campaign_name", "event_datetime_str", "event_datetime"];
const _c3 = a0 => ({ fields: a0 });
const _c4 = a0 => ["/event/edit", a0];
const _c5 = (a0, a1) => ["/event", a0, "tickettypes", "edit", a1];
const _c6 = a0 => ["/event/attributes/edit", a0];
const _c7 = a0 => ["/event/pricecategory/edit", a0];
const _c8 = a0 => ["/event/promocodes/edit", a0];
const _c9 = () => ({ field: "date", direction: "Descending" });
const _c10 = a0 => [a0];
const _c11 = a0 => ({ columns: a0 });
const _c12 = a0 => ["/event/orderedit", a0];
function EventManagementPage_a_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 25);
    i0.ɵɵtext(1, "Go To Event Page");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("href", ctx_r0.organizationEventUrl(), i0.ɵɵsanitizeUrl);
} }
function EventManagementPage_p_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 26);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function EventManagementPage_ng_container_14_button_3_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 30);
    i0.ɵɵlistener("click", function EventManagementPage_ng_container_14_button_3_Template_button_click_0_listener() { const item_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.goToTab(item_r3)); });
    i0.ɵɵelement(1, "img", 31);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(3, _c1, ctx_r0.activeTab() === item_r3.id));
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", item_r3.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r3.label);
} }
function EventManagementPage_ng_container_14_a_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 32);
    i0.ɵɵelement(1, "i", 33);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3, "Sponsorships");
    i0.ɵɵelementEnd()();
} }
function EventManagementPage_ng_container_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 27);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, EventManagementPage_ng_container_14_button_3_Template, 4, 5, "button", 28)(4, EventManagementPage_ng_container_14_a_4_Template, 4, 0, "a", 29);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const section_r4 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(section_r4.label);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.eventItemsForSection(section_r4.id));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", section_r4.id === "event");
} }
function EventManagementPage_Conditional_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-sponsorship-orders", 22);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("events", ctx_r0.events());
} }
function EventManagementPage_div_20_a_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 48);
    i0.ɵɵtext(1, "Add Event");
    i0.ɵɵelementEnd();
} }
function EventManagementPage_div_20_a_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 49);
    i0.ɵɵtext(1, "Add Event Attribute");
    i0.ɵɵelementEnd();
} }
function EventManagementPage_div_20_a_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 50);
    i0.ɵɵtext(1, "Add Event Price Category");
    i0.ɵɵelementEnd();
} }
function EventManagementPage_div_20_a_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 51);
    i0.ɵɵtext(1, "Add Event Promo Code");
    i0.ɵɵelementEnd();
} }
function EventManagementPage_div_20_button_12_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 52);
    i0.ɵɵlistener("click", function EventManagementPage_div_20_button_12_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r6); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.addTicketType()); });
    i0.ɵɵtext(1, " Add Ticket Type ");
    i0.ɵɵelementEnd();
} }
function EventManagementPage_div_20_div_13_ng_template_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const data_r7 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵtextInterpolate(ctx_r0.formatEventTime(data_r7.event_datetime, ctx_r0.timeZone()));
} }
function EventManagementPage_div_20_div_13_ng_template_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const data_r8 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵtextInterpolate(ctx_r0.formatEventTime(data_r8.event_end_datetime, ctx_r0.timeZone()));
} }
function EventManagementPage_div_20_div_13_ng_template_16_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 61)(1, "a", 62);
    i0.ɵɵelement(2, "i", 63);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 64);
    i0.ɵɵlistener("click", function EventManagementPage_div_20_div_13_ng_template_16_Template_button_click_3_listener() { const data_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.deleteEvent(data_r10)); });
    i0.ɵɵelement(4, "i", 65);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r10 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c4, ctx_r0.eventId(data_r10)));
} }
function EventManagementPage_div_20_div_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 53)(1, "p", 54);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ejs-grid", 55, 0)(6, "e-columns");
    i0.ɵɵelement(7, "e-column", 56)(8, "e-column", 57);
    i0.ɵɵelementStart(9, "e-column", 58);
    i0.ɵɵtemplate(10, EventManagementPage_div_20_div_13_ng_template_10_Template, 1, 1, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "e-column", 59);
    i0.ɵɵtemplate(13, EventManagementPage_div_20_div_13_ng_template_13_Template, 1, 1, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "e-column", 60);
    i0.ɵɵtemplate(16, EventManagementPage_div_20_div_13_ng_template_16_Template, 5, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const platformDateGrid1_r11 = i0.ɵɵreference(4);
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.timeZoneNotice());
    i0.ɵɵadvance();
    i0.ɵɵproperty("sortSettings", ctx_r0.eventSortSettings)("searchSettings", i0.ɵɵpureFunction1(11, _c3, i0.ɵɵpureFunction0(10, _c2)))("dataSource", ctx_r0.events())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid1_r11, "eventDateSort"));
} }
function EventManagementPage_div_20_div_14_ng_template_10_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 61)(1, "a", 73);
    i0.ɵɵelement(2, "i", 63);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 74);
    i0.ɵɵlistener("click", function EventManagementPage_div_20_div_14_ng_template_10_Template_button_click_3_listener() { const data_r13 = i0.ɵɵrestoreView(_r12).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.deleteTicketType(data_r13)); });
    i0.ɵɵelement(4, "i", 65);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r13 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction2(1, _c5, ctx_r0.selectedEventId(), ctx_r0.ticketTypeId(data_r13)));
} }
function EventManagementPage_div_20_div_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 53)(1, "ejs-grid", 66, 2)(3, "e-columns");
    i0.ɵɵelement(4, "e-column", 67)(5, "e-column", 68)(6, "e-column", 69)(7, "e-column", 70)(8, "e-column", 71);
    i0.ɵɵelementStart(9, "e-column", 72);
    i0.ɵɵtemplate(10, EventManagementPage_div_20_div_14_ng_template_10_Template, 5, 4, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.ticketTypes())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false);
} }
function EventManagementPage_div_20_div_15_ng_template_7_Template(rf, ctx) { if (rf & 1) {
    const _r14 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 61)(1, "a", 78);
    i0.ɵɵelement(2, "i", 63);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 79);
    i0.ɵɵlistener("click", function EventManagementPage_div_20_div_15_ng_template_7_Template_button_click_3_listener() { const data_r15 = i0.ɵɵrestoreView(_r14).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.deleteAttribute(data_r15)); });
    i0.ɵɵelement(4, "i", 65);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r15 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c6, ctx_r0.attributeId(data_r15)));
} }
function EventManagementPage_div_20_div_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 53)(1, "ejs-grid", 66, 2)(3, "e-columns");
    i0.ɵɵelement(4, "e-column", 75)(5, "e-column", 76);
    i0.ɵɵelementStart(6, "e-column", 77);
    i0.ɵɵtemplate(7, EventManagementPage_div_20_div_15_ng_template_7_Template, 5, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.attributes())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false);
} }
function EventManagementPage_div_20_div_16_ng_template_8_Template(rf, ctx) { if (rf & 1) {
    const _r16 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 61)(1, "a", 81);
    i0.ɵɵelement(2, "i", 63);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 82);
    i0.ɵɵlistener("click", function EventManagementPage_div_20_div_16_ng_template_8_Template_button_click_3_listener() { const data_r17 = i0.ɵɵrestoreView(_r16).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.deletePriceCategory(data_r17)); });
    i0.ɵɵelement(4, "i", 65);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r17 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c7, ctx_r0.priceCategoryId(data_r17)));
} }
function EventManagementPage_div_20_div_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 53)(1, "ejs-grid", 66, 2)(3, "e-columns");
    i0.ɵɵelement(4, "e-column", 56)(5, "e-column", 76)(6, "e-column", 80);
    i0.ɵɵelementStart(7, "e-column", 77);
    i0.ɵɵtemplate(8, EventManagementPage_div_20_div_16_ng_template_8_Template, 5, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.priceCategories())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false);
} }
function EventManagementPage_div_20_div_17_ng_template_10_Template(rf, ctx) { if (rf & 1) {
    const _r18 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 61)(1, "a", 89);
    i0.ɵɵelement(2, "i", 63);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 90);
    i0.ɵɵlistener("click", function EventManagementPage_div_20_div_17_ng_template_10_Template_button_click_3_listener() { const data_r19 = i0.ɵɵrestoreView(_r18).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.deletePromoCode(data_r19)); });
    i0.ɵɵelement(4, "i", 65);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r19 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c8, ctx_r0.promoCodeId(data_r19)));
} }
function EventManagementPage_div_20_div_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 53)(1, "ejs-grid", 83, 2)(3, "e-columns");
    i0.ɵɵelement(4, "e-column", 84)(5, "e-column", 85)(6, "e-column", 86)(7, "e-column", 87)(8, "e-column", 88);
    i0.ɵɵelementStart(9, "e-column", 72);
    i0.ɵɵtemplate(10, EventManagementPage_div_20_div_17_ng_template_10_Template, 5, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.promoCodes())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false)("allowTextWrap", true);
} }
function EventManagementPage_div_20_div_18_ng_template_11_button_0_Template(rf, ctx) { if (rf & 1) {
    const _r20 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 101);
    i0.ɵɵlistener("click", function EventManagementPage_div_20_div_18_ng_template_11_button_0_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r20); const data_r21 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(3); ctx_r0.additionalInfo.set(ctx_r0.formatAdditionalInfo(data_r21.additional_info)); return i0.ɵɵresetView(ctx_r0.showAdditionalInfo.set(true)); });
    i0.ɵɵelement(1, "i", 102);
    i0.ɵɵelementEnd();
} }
function EventManagementPage_div_20_div_18_ng_template_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, EventManagementPage_div_20_div_18_ng_template_11_button_0_Template, 2, 0, "button", 99);
    i0.ɵɵelementStart(1, "a", 100);
    i0.ɵɵelement(2, "i", 63);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r21 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("ngIf", data_r21.additional_info?.length);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(2, _c12, ctx_r0.orderId(data_r21)));
} }
function EventManagementPage_div_20_div_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 91)(1, "ejs-grid", 92, 3)(4, "e-columns");
    i0.ɵɵelement(5, "e-column", 93)(6, "e-column", 94)(7, "e-column", 95)(8, "e-column", 96)(9, "e-column", 97);
    i0.ɵɵelementStart(10, "e-column", 98);
    i0.ɵɵtemplate(11, EventManagementPage_div_20_div_18_ng_template_11_Template, 3, 4, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const platformDateGrid2_r22 = i0.ɵɵreference(2);
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(11, _c11, i0.ɵɵpureFunction1(9, _c10, i0.ɵɵpureFunction0(8, _c9))))("dataSource", ctx_r0.orders())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid2_r22, "date"));
} }
function EventManagementPage_div_20_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 34)(1, "div", 35)(2, "div", 36)(3, "label", 37)(4, "span", 38);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "ejs-textbox", 39);
    i0.ɵɵlistener("input", function EventManagementPage_div_20_Template_ejs_textbox_input_6_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.search($event.event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelement(7, "span", 40);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(8, EventManagementPage_div_20_a_8_Template, 2, 0, "a", 41)(9, EventManagementPage_div_20_a_9_Template, 2, 0, "a", 42)(10, EventManagementPage_div_20_a_10_Template, 2, 0, "a", 43)(11, EventManagementPage_div_20_a_11_Template, 2, 0, "a", 44)(12, EventManagementPage_div_20_button_12_Template, 2, 0, "button", 45);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(13, EventManagementPage_div_20_div_13_Template, 18, 13, "div", 46)(14, EventManagementPage_div_20_div_14_Template, 12, 6, "div", 46)(15, EventManagementPage_div_20_div_15_Template, 9, 6, "div", 46)(16, EventManagementPage_div_20_div_16_Template, 10, 6, "div", 46)(17, EventManagementPage_div_20_div_17_Template, 12, 7, "div", 46)(18, EventManagementPage_div_20_div_18_Template, 13, 13, "div", 47);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1("Search ", ctx_r0.activeLabel());
    i0.ɵɵadvance();
    i0.ɵɵproperty("placeholder", "Search " + ctx_r0.activeLabel() + "\u2026")("showClearButton", true);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "events");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "attributes");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "pricecategory");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "promocodes");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "tickettypes");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "events");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "tickettypes");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "attributes");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "pricecategory");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "promocodes");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "orders");
} }
function EventManagementPage_Conditional_21_ng_template_1_For_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p")(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const detail_r24 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", detail_r24.label, ":");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", detail_r24.value);
} }
function EventManagementPage_Conditional_21_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵrepeaterCreate(0, EventManagementPage_Conditional_21_ng_template_1_For_1_Template, 4, 2, "p", null, i0.ɵɵrepeaterTrackByIndex);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵrepeater(ctx_r0.additionalInfo());
} }
function EventManagementPage_Conditional_21_ng_template_3_Template(rf, ctx) { if (rf & 1) {
    const _r25 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 104);
    i0.ɵɵlistener("click", function EventManagementPage_Conditional_21_ng_template_3_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r25); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.showAdditionalInfo.set(false)); });
    i0.ɵɵtext(1, " Close ");
    i0.ɵɵelementEnd();
} }
function EventManagementPage_Conditional_21_Template(rf, ctx) { if (rf & 1) {
    const _r23 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 103);
    i0.ɵɵlistener("close", function EventManagementPage_Conditional_21_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r23); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.showAdditionalInfo.set(false)); });
    i0.ɵɵtemplate(1, EventManagementPage_Conditional_21_ng_template_1_Template, 2, 0, "ng-template", null, 4, i0.ɵɵtemplateRefExtractor)(3, EventManagementPage_Conditional_21_ng_template_3_Template, 2, 0, "ng-template", null, 5, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("isModal", true)("visible", true)("showCloseIcon", true)("closeOnEscape", true);
} }
export class EventManagementPage {
    compareGridDates = compareGridDates;
    grid;
    sessions = inject(AuthSessionService);
    eventService = inject(EventService);
    accounts = inject(MyAccountService);
    timeZone = signal('UTC', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "timeZone" }] : /* istanbul ignore next */ []));
    timeZoneNotice = signal('Loading organization time zone; times currently shown in UTC.', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "timeZoneNotice" }] : /* istanbul ignore next */ []));
    formatEventTime = formatEventTime;
    route = inject(ActivatedRoute);
    router = inject(Router);
    activeTab = signal("events", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
    statusMessage = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal("info", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    events = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "events" }] : /* istanbul ignore next */ []));
    attributes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "attributes" }] : /* istanbul ignore next */ []));
    ticketTypes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "ticketTypes" }] : /* istanbul ignore next */ []));
    priceCategories = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "priceCategories" }] : /* istanbul ignore next */ []));
    promoCodes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "promoCodes" }] : /* istanbul ignore next */ []));
    showAdditionalInfo = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "showAdditionalInfo" }] : /* istanbul ignore next */ []));
    additionalInfo = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "additionalInfo" }] : /* istanbul ignore next */ []));
    formatAdditionalInfo = formatOrderAdditionalInfo;
    orders = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "orders" }] : /* istanbul ignore next */ []));
    selectedEventId = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedEventId" }] : /* istanbul ignore next */ []));
    eventSortSettings = {
        columns: [{ field: "eventDateSort", direction: "Descending" }],
    };
    pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
    menuSections = [
        { id: "event", label: "Event" },
        { id: "ticketing", label: "Ticketing" },
        { id: "activity", label: "Order" },
    ];
    eventMenu = [
        {
            id: "events",
            label: "Events",
            icon: PLATFORM_ICONS.events,
            route: ["/event"],
            section: "event",
        },
        {
            id: "attributes",
            label: "Attributes",
            icon: PLATFORM_ICONS.attributes,
            route: ["/event/attributes"],
            section: "ticketing",
        },
        {
            id: "pricecategory",
            label: "Price Categories",
            icon: PLATFORM_ICONS.priceCategories,
            route: ["/event/pricecategory"],
            section: "ticketing",
        },
        {
            id: "promocodes",
            label: "Promo Codes",
            icon: PLATFORM_ICONS.promoCodes,
            route: ["/event/promocodes"],
            section: "ticketing",
        },
        {
            id: "orders",
            label: "Event Ticket",
            icon: PLATFORM_ICONS.eventTicket,
            route: ["/event/orders"],
            section: "activity",
        },
        {
            id: "sponsorshiporders",
            label: "Sponsorship Package",
            icon: PLATFORM_ICONS.package,
            route: ["/event/sponsorshiporders"],
            section: "activity",
        },
    ];
    ngOnInit() {
        const session = this.sessions.session();
        if (session)
            this.accounts.getProfile(session).subscribe({
                next: profile => {
                    const zone = organizationTimeZone(profile);
                    this.timeZone.set(zone || 'UTC');
                    this.timeZoneNotice.set(zone ? `Times shown in ${zone}.` : 'Organization time zone is unavailable. Times are shown explicitly in UTC.');
                },
                error: () => this.timeZoneNotice.set('Organization time zone could not be loaded. Times are shown explicitly in UTC.'),
            });
        this.activeTab.set(this.tabFromRoute());
        this.selectedEventId.set(stringValue(this.route.snapshot.paramMap.get("eventid")));
        this.loadEvents();
        this.loadActiveTab();
    }
    search(event) {
        const value = event.target instanceof HTMLInputElement ? event.target.value : "";
        this.grid?.search(value);
    }
    goToTab(item) {
        void this.router.navigate(item.route);
    }
    activeLabel() {
        return (this.menuItems().find((item) => item.id === this.activeTab())?.label ??
            "Events");
    }
    menuItems() {
        const eventId = this.selectedEventId();
        if (!eventId) {
            return this.eventMenu;
        }
        return [
            this.eventMenu[0],
            {
                id: "tickettypes",
                label: "Ticket Types",
                icon: PLATFORM_ICONS.ticketTypes,
                route: ["/event", eventId, "tickettypes"],
                section: "ticketing",
            },
            ...this.eventMenu.slice(1),
        ];
    }
    visibleMenuSections() {
        const items = this.menuItems();
        return this.menuSections.filter((section) => items.some((item) => item.section === section.id));
    }
    eventItemsForSection(section) {
        return this.menuItems().filter((item) => item.section === section);
    }
    addTicketType() {
        const eventId = this.selectedEventId() || this.eventId(this.events()[0]);
        if (!eventId) {
            this.setStatus("error", "Create an event before adding ticket types.");
            return;
        }
        void this.router.navigate(["/event", eventId, "tickettypes", "add"]);
    }
    showEventPageLink() {
        return this.events().some((event) => event.open === true || Boolean(event.qrcode_id));
    }
    organizationEventUrl() {
        return `${appEnvironment.campaignSiteUrl}/event?organizationid=${encodeURIComponent(this.organizationId())}`;
    }
    eventId(event) {
        return stringValue(event.event_id ??
            event.ticket_event_id ??
            event.id);
    }
    attributeId(attribute) {
        return stringValue(attribute.ticket_attribute_id ?? attribute.id);
    }
    ticketTypeId(ticketType) {
        return stringValue(ticketType.ticket_type_id ?? ticketType.id);
    }
    priceCategoryId(category) {
        return stringValue(category.price_category_id ?? category.id);
    }
    promoCodeId(promoCode) {
        return stringValue(promoCode.promo_code_id ?? promoCode.id);
    }
    orderId(order) {
        return stringValue(order.ticket_order_id ?? order.order_id ?? order.id);
    }
    async deleteEvent(event) {
        const eventId = this.eventId(event);
        if (!eventId || !(await confirmAction("Delete this event?"))) {
            return;
        }
        this.eventService.deleteOrganizationEvent(eventId).subscribe({
            next: () => {
                this.setStatus("success", "Event deleted successfully.");
                this.loadEvents();
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to delete event.")),
        });
    }
    async deleteAttribute(attribute) {
        const organizationId = this.organizationId();
        const attributeId = this.attributeId(attribute);
        if (!organizationId ||
            !attributeId ||
            !(await confirmAction("Delete this event attribute?"))) {
            return;
        }
        this.eventService
            .deleteOrganizationEventAttribute(organizationId, attributeId)
            .subscribe({
            next: () => {
                this.setStatus("success", "Event attribute deleted successfully.");
                this.loadAttributes();
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to delete event attribute.")),
        });
    }
    async deleteTicketType(ticketType) {
        const eventId = this.selectedEventId() || stringValue(ticketType.ticket_event_id);
        const ticketTypeId = this.ticketTypeId(ticketType);
        if (!eventId ||
            !ticketTypeId ||
            !(await confirmAction("Delete this ticket type?"))) {
            return;
        }
        this.eventService
            .deleteOrganizationEventTicketType(eventId, ticketTypeId)
            .subscribe({
            next: () => {
                this.setStatus("success", "Ticket type deleted successfully.");
                this.loadTicketTypes(eventId);
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to delete ticket type.")),
        });
    }
    async deletePriceCategory(category) {
        const organizationId = this.organizationId();
        const categoryId = this.priceCategoryId(category);
        if (!organizationId ||
            !categoryId ||
            !(await confirmAction("Delete this event price category?"))) {
            return;
        }
        this.eventService
            .deleteOrganizationEventPriceCategory(organizationId, categoryId)
            .subscribe({
            next: () => {
                this.setStatus("success", "Event price category deleted successfully.");
                this.loadPriceCategories();
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to delete event price category.")),
        });
    }
    async deletePromoCode(promoCode) {
        const organizationId = this.organizationId();
        const promoCodeId = this.promoCodeId(promoCode);
        if (!organizationId ||
            !promoCodeId ||
            !(await confirmAction("Delete this promo code?"))) {
            return;
        }
        this.eventService
            .deleteOrganizationPromoCode(organizationId, promoCodeId)
            .subscribe({
            next: () => {
                this.setStatus("success", "Promo code deleted successfully.");
                this.loadPromoCodes();
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to delete promo code.")),
        });
    }
    loadActiveTab() {
        if (this.activeTab() === "attributes") {
            this.loadAttributes();
        }
        else if (this.activeTab() === "pricecategory") {
            this.loadPriceCategories();
        }
        else if (this.activeTab() === "promocodes") {
            this.loadPromoCodes();
        }
        else if (this.activeTab() === "orders") {
            this.loadOrders();
        }
        else if (this.activeTab() === "tickettypes") {
            const eventId = this.selectedEventId();
            if (eventId) {
                this.loadTicketTypes(eventId);
            }
        }
    }
    loadEvents() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.setStatus("error", "No organization context is available.");
            return;
        }
        this.setStatus("info", "Loading events...");
        this.eventService.getOrganizationEvents(organizationId).subscribe({
            next: (response) => {
                if (response &&
                    typeof response === "object" &&
                    "errorType" in response) {
                    this.setStatus("error", "Unable to load events. The events service returned an error. Please try again later.");
                    return;
                }
                this.events.set(arrayFromApi(response, "eventList", "events", "tickets")
                    .map((event) => ({
                    ...event,
                    eventDateSort: eventDateSortValue(event),
                }))
                    .sort((a, b) => b.eventDateSort - a.eventDateSort));
                this.setStatus("info", this.events().length || this.activeTab() !== "events"
                    ? ""
                    : "No records to display");
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to load events.")),
        });
    }
    loadAttributes() {
        const organizationId = this.organizationId();
        this.eventService.getOrganizationEventAttributes(organizationId).subscribe({
            next: (response) => {
                this.attributes.set(arrayFromApi(response, "attributesList", "ticketAttributes", "attributes"));
                this.setStatus("info", this.attributes().length ? "" : "No records to display");
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to load event attributes.")),
        });
    }
    loadTicketTypes(eventId) {
        this.eventService.getOrganizationEventTicketTypes(eventId).subscribe({
            next: (response) => {
                this.ticketTypes.set(arrayFromApi(response, "ticketTypesList", "tickettypes", "ticketTypes").map((ticketType) => ({
                    ...ticketType,
                    availableText: ticketType.available ? "Active" : "Inactive",
                })));
                this.setStatus("info", this.ticketTypes().length ? "" : "No records to display");
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to load ticket types.")),
        });
    }
    loadPriceCategories() {
        const organizationId = this.organizationId();
        this.eventService
            .getOrganizationEventPriceCategories(organizationId)
            .subscribe({
            next: (response) => {
                this.priceCategories.set(arrayFromApi(response, "priceCategoriesList", "pricecategories", "ticketcategories"));
                this.setStatus("info", this.priceCategories().length ? "" : "No records to display");
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to load price categories.")),
        });
    }
    loadPromoCodes() {
        const organizationId = this.organizationId();
        this.eventService.getOrganizationPromoCodes(organizationId).subscribe({
            next: (response) => {
                this.promoCodes.set(promoCodesForCategory(arrayFromApi(response, "promoCodeList", "promocodes", "promoCodes"), "event").map((promoCode) => ({
                    ...promoCode,
                    activeText: promoCode.activate_code === true ||
                        stringValue(promoCode.status_state).toLowerCase() === "active"
                        ? "Active"
                        : "Inactive",
                })));
                this.setStatus("info", this.promoCodes().length ? "" : "No records to display");
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to load promo codes.")),
        });
    }
    loadOrders() {
        const organizationId = this.organizationId();
        this.eventService.getOrganizationEventOrders(organizationId).subscribe({
            next: (response) => {
                this.orders.set(arrayFromApi(response, "orderList", "ticketOrders", "orders"));
                this.setStatus("info", this.orders().length ? "" : "No records to display");
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to load event orders.")),
        });
    }
    tabFromRoute() {
        const tab = this.route.snapshot.data["eventTab"];
        return tab === "sponsorshiporders" ||
            tab === "attributes" ||
            tab === "pricecategory" ||
            tab === "promocodes" ||
            tab === "orders" ||
            tab === "tickettypes"
            ? tab
            : "events";
    }
    organizationId() {
        const session = this.sessions.session();
        return stringValue(organizationIdFor(session));
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    static ɵfac = function EventManagementPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || EventManagementPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: EventManagementPage, selectors: [["app-event-management-page"]], viewQuery: function EventManagementPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.grid = _t.first);
        } }, features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService])], decls: 22, vars: 7, consts: [["platformDateGrid1", "", "grid", ""], ["template", ""], ["grid", ""], ["platformDateGrid2", "", "grid", ""], ["content", ""], ["footerTemplate", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "event-admin-page"], [1, "terms-sections-list", "web-campaign-list-section"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/dashboard", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3"], ["ejs-button", "", "target", "_blank", "rel", "noopener", "class", "btn custom-btn addstoreBtn py-2 mb-3", 3, "href", 4, "ngIf"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["aria-label", "Event sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "event-sidebar"], [4, "ngFor", "ngForOf"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "tab-pane", "fade", "show", "active"], [1, "profile-settings"], [3, "title"], ["eventType", "event", 3, "events"], ["class", "crm-data-imp-box bg-light p-3 border-solid", 4, "ngIf"], ["header", "Additional Information", "width", "min(500px, 94vw)", 3, "isModal", "visible", "showCloseIcon", "closeOnEscape"], ["ejs-button", "", "target", "_blank", "rel", "noopener", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3", 3, "href"], [1, "home-config-status", 3, "ngClass"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "class", "web-campaign-menu-item", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["ejs-button", "", "routerLink", "/event/sponsorshippackages", "class", "web-campaign-menu-item", 4, "ngIf"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "click", "ngClass"], ["alt", "", "aria-hidden", "true", 3, "src"], ["ejs-button", "", "routerLink", "/event/sponsorshippackages", 1, "web-campaign-menu-item"], ["aria-hidden", "true", 1, "bi", "bi-heart-fill", "event-packages-tab-icon"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid"], [1, "tabel-data", "table-preview-box"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-wrap", "event-list-toolbar"], [1, "campaign-search", "web-search-box"], [1, "sr-only"], ["type", "text", 1, "searchtext", 3, "input", "placeholder", "showClearButton"], ["aria-hidden", "true"], ["ejs-button", "", "routerLink", "/event/add", "class", "btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3", 4, "ngIf"], ["ejs-button", "", "routerLink", "/event/attributes/add", "class", "btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3", 4, "ngIf"], ["ejs-button", "", "routerLink", "/event/pricecategory/add", "class", "btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3", 4, "ngIf"], ["ejs-button", "", "routerLink", "/event/promocodes/add", "class", "btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3", 4, "ngIf"], ["ejs-button", "", "type", "button", "class", "btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3", 3, "click", 4, "ngIf"], ["class", "table-responsive table-shield-box", 4, "ngIf"], ["class", "table-responsive table-shield-box", "tabindex", "0", "role", "region", "aria-label", "Event Ticket orders, scroll horizontally for all columns", 4, "ngIf"], ["ejs-button", "", "routerLink", "/event/add", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3"], ["ejs-button", "", "routerLink", "/event/attributes/add", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3"], ["ejs-button", "", "routerLink", "/event/pricecategory/add", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3"], ["ejs-button", "", "routerLink", "/event/promocodes/add", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3", 3, "click"], [1, "table-responsive", "table-shield-box"], ["role", "status"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "sortSettings", "searchSettings", "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowSelection", "enableHover"], ["field", "name", "headerText", "Name", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "campaign_name", "headerText", "Campaign Association", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "eventDateSort", "type", "number", "headerText", "Start Date / Time", "width", "180", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "event_end_datetime", "headerText", "End Date / Time", "width", "220", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "150", "textAlign", "Center", "headerTextAlign", "Center"], [1, "campaign-row-actions", "web-grid-actions"], ["title", "Edit Event", "aria-label", "Edit Event", 3, "routerLink"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "title", "Delete Event", "aria-label", "Delete Event", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowSelection", "enableHover"], ["field", "name", "headerText", "Name", "width", "150", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "description", "headerText", "Description", "width", "190", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "price", "headerText", "Price", "width", "130", "format", "C2", "type", "number", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "max_capacity", "headerText", "Capacity", "width", "110", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "availableText", "headerText", "Available", "width", "110", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "140", "textAlign", "Center", "headerTextAlign", "Center"], ["title", "Edit Ticket Type", "aria-label", "Edit Ticket Type", 3, "routerLink"], ["ejs-button", "", "type", "button", "title", "Delete Ticket Type", "aria-label", "Delete Ticket Type", 3, "click"], ["field", "name", "headerText", "Name", "width", "240", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "description", "headerText", "Description", "width", "240", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "160", "textAlign", "Center", "headerTextAlign", "Center"], ["title", "Edit Event Attribute", "aria-label", "Edit Event Attribute", 3, "routerLink"], ["ejs-button", "", "type", "button", "title", "Delete Event Attribute", "aria-label", "Delete Event Attribute", 3, "click"], ["field", "price", "headerText", "Price", "width", "120", "format", "C2", "type", "number", "textAlign", "Right", "headerTextAlign", "Right"], ["title", "Edit Price Category", "aria-label", "Edit Price Category", 3, "routerLink"], ["ejs-button", "", "type", "button", "title", "Delete Price Category", "aria-label", "Delete Price Category", 3, "click"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowSelection", "enableHover", "allowTextWrap"], ["field", "code", "headerText", "Code", "width", "150", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "events", "headerText", "Events", "width", "170", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "promo_type", "headerText", "Code Type", "width", "140", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "description", "headerText", "Description", "width", "200", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "activeText", "headerText", "Active", "width", "100", "textAlign", "Left", "headerTextAlign", "Left"], ["title", "Edit Promo Code", "aria-label", "Edit Promo Code", 3, "routerLink"], ["ejs-button", "", "type", "button", "title", "Delete Promo Code", "aria-label", "Delete Promo Code", 3, "click"], ["tabindex", "0", "role", "region", "aria-label", "Event Ticket orders, scroll horizontally for all columns", 1, "table-responsive", "table-shield-box"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "sortSettings", "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowSelection", "enableHover"], ["field", "order_number", "headerText", "Order Number", "width", "160", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "date", "type", "date", "format", "MM/dd/yyyy", "headerText", "Date", "width", "120", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "status_state", "headerText", "Status", "width", "100", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "email", "headerText", "Email", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "notes", "headerText", "Notes", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "120", "textAlign", "Center", "headerTextAlign", "Center"], ["ejs-button", "", "type", "button", "class", "btn-apply info-btn me-2", "title", "View Additional Info", "aria-label", "View Additional Info", 3, "click", 4, "ngIf"], ["title", "Edit Event Order", "aria-label", "Edit Event Order", 3, "routerLink"], ["ejs-button", "", "type", "button", "title", "View Additional Info", "aria-label", "View Additional Info", 1, "btn-apply", "info-btn", "me-2", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-info-circle"], ["header", "Additional Information", "width", "min(500px, 94vw)", 3, "close", "isModal", "visible", "showCloseIcon", "closeOnEscape"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", 3, "click"]], template: function EventManagementPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 6);
            i0.ɵɵelement(2, "app-event-workspace-banner");
            i0.ɵɵelementStart(3, "section", 7)(4, "article", 8)(5, "div", 9)(6, "div", 10)(7, "div", 11)(8, "a", 12);
            i0.ɵɵtext(9, "Go Back");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(10, EventManagementPage_a_10_Template, 2, 1, "a", 13);
            i0.ɵɵelementEnd()()();
            i0.ɵɵtemplate(11, EventManagementPage_p_11_Template, 2, 2, "p", 14);
            i0.ɵɵelementStart(12, "div", 15)(13, "aside", 16);
            i0.ɵɵtemplate(14, EventManagementPage_ng_container_14_Template, 5, 3, "ng-container", 17);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "section", 18)(16, "div", 19)(17, "div", 20);
            i0.ɵɵelement(18, "app-tab-section-heading", 21);
            i0.ɵɵconditionalCreate(19, EventManagementPage_Conditional_19_Template, 1, 1, "app-sponsorship-orders", 22);
            i0.ɵɵtemplate(20, EventManagementPage_div_20_Template, 19, 14, "div", 23);
            i0.ɵɵelementEnd()()()()()()();
            i0.ɵɵconditionalCreate(21, EventManagementPage_Conditional_21_Template, 5, 4, "ejs-dialog", 24);
        } if (rf & 2) {
            i0.ɵɵadvance(10);
            i0.ɵɵproperty("ngIf", ctx.showEventPageLink());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngForOf", ctx.visibleMenuSections());
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("title", ctx.activeLabel());
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.activeTab() === "sponsorshiporders" ? 19 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() !== "sponsorshiporders");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.showAdditionalInfo() ? 21 : -1);
        } }, dependencies: [SponsorshipOrdersComponent,
            EventWorkspaceBannerComponent,
            DialogModule, i1.DialogComponent, AccountWorkspaceHeaderComponent,
            TextBoxModule, i2.TextBoxComponent, ButtonModule, i3.ButtonComponent, GridModule, i4.GridComponent, i4.ColumnDirective, i4.ColumnsDirective, i4.AggregateColumnDirective, i4.AggregateColumnsDirective, NgClass,
            NgFor,
            NgIf,
            RouterLink,
            TabSectionHeadingComponent], styles: [".web-campaign-menu-item[_ngcontent-%COMP%] {\n  text-transform: none;\n}\n\n[_nghost-%COMP%]     .campaign-sync-grid .e-headercell .e-headertext, \n[_nghost-%COMP%]     .campaign-sync-grid .e-headercell .e-sortfilterdiv {\n  color: #fff;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(EventManagementPage, [{
        type: Component,
        args: [{ selector: "app-event-management-page", imports: [
                    SponsorshipOrdersComponent,
                    EventWorkspaceBannerComponent,
                    DialogModule,
                    AccountWorkspaceHeaderComponent,
                    TextBoxModule,
                    ButtonModule,
                    GridModule,
                    NgClass,
                    NgFor,
                    NgIf,
                    RouterLink,
                    TabSectionHeadingComponent,
                ], providers: [PageService, SearchService, SortService], template: "<app-account-workspace-header />\n\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page event-admin-page\"\n>\n  <app-event-workspace-banner />\n\n  <section class=\"terms-sections-list web-campaign-list-section\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              routerLink=\"/dashboard\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3\"\n              >Go Back</a\n            >\n            <a\n              ejs-button\n              *ngIf=\"showEventPageLink()\"\n              [href]=\"organizationEventUrl()\"\n              target=\"_blank\"\n              rel=\"noopener\"\n              class=\"btn custom-btn addstoreBtn py-2 mb-3\"\n              >Go To Event Page</a\n            >\n          </div>\n        </div>\n      </div>\n\n      <p\n        *ngIf=\"statusMessage()\"\n        class=\"home-config-status\"\n        [ngClass]=\"statusType()\"\n      >\n        {{ statusMessage() }}\n      </p>\n\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu event-sidebar\"\n          aria-label=\"Event sections\"\n        >\n          <ng-container *ngFor=\"let section of visibleMenuSections()\">\n            <div class=\"web-menu-section-heading\">{{ section.label }}</div>\n            <button\n              ejs-button\n              *ngFor=\"let item of eventItemsForSection(section.id)\"\n              type=\"button\"\n              class=\"web-campaign-menu-item\"\n              [ngClass]=\"{ active: activeTab() === item.id }\"\n              (click)=\"goToTab(item)\"\n            >\n              <img [src]=\"item.icon\" alt=\"\" aria-hidden=\"true\" />\n              <span>{{ item.label }}</span>\n            </button>\n            <a\n              ejs-button\n              *ngIf=\"section.id === 'event'\"\n              routerLink=\"/event/sponsorshippackages\"\n              class=\"web-campaign-menu-item\"\n              ><i class=\"bi bi-heart-fill event-packages-tab-icon\" aria-hidden=\"true\"></i><span>Sponsorships</span></a\n            >\n          </ng-container>\n        </aside>\n\n        <section class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"tab-pane fade show active\">\n            <div class=\"profile-settings\">\n              <app-tab-section-heading [title]=\"activeLabel()\" />\n              @if (activeTab() === 'sponsorshiporders') {\n              <app-sponsorship-orders [events]=\"events()\" eventType=\"event\" />\n              }\n              <div\n                *ngIf=\"activeTab() !== 'sponsorshiporders'\"\n                class=\"crm-data-imp-box bg-light p-3 border-solid\"\n              >\n                <div class=\"tabel-data table-preview-box\">\n                  <div\n                    class=\"table-top-btns d-flex justify-content-start flex-wrap event-list-toolbar\"\n                  >\n                    <label class=\"campaign-search web-search-box\">\n                      <span class=\"sr-only\">Search {{ activeLabel() }}</span>\n                      <ejs-textbox\n                        class=\"searchtext\"\n                        type=\"text\"\n                        [placeholder]=\"'Search ' + activeLabel() + '\u2026'\"\n                        (input)=\"search($any($event.event))\"\n                        [showClearButton]=\"true\"\n                      ></ejs-textbox>\n                      <span aria-hidden=\"true\"></span>\n                    </label>\n                    <a\n                      ejs-button\n                      *ngIf=\"activeTab() === 'events'\"\n                      routerLink=\"/event/add\"\n                      class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                      >Add Event</a\n                    >\n                    <a\n                      ejs-button\n                      *ngIf=\"activeTab() === 'attributes'\"\n                      routerLink=\"/event/attributes/add\"\n                      class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                      >Add Event Attribute</a\n                    >\n                    <a\n                      ejs-button\n                      *ngIf=\"activeTab() === 'pricecategory'\"\n                      routerLink=\"/event/pricecategory/add\"\n                      class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                      >Add Event Price Category</a\n                    >\n                    <a\n                      ejs-button\n                      *ngIf=\"activeTab() === 'promocodes'\"\n                      routerLink=\"/event/promocodes/add\"\n                      class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                      >Add Event Promo Code</a\n                    >\n                    <button\n                      ejs-button\n                      *ngIf=\"activeTab() === 'tickettypes'\"\n                      type=\"button\"\n                      class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                      (click)=\"addTicketType()\"\n                    >\n                      Add Ticket Type\n                    </button>\n                  </div>\n\n                  <div\n                    class=\"table-responsive table-shield-box\"\n                    *ngIf=\"activeTab() === 'events'\"\n                  >\n                    <p role=\"status\">{{ timeZoneNotice() }}</p>\n                    <ejs-grid #platformDateGrid1\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [sortSettings]=\"eventSortSettings\"\n                      [searchSettings]=\"{\n                        fields: ['name', 'campaign_name', 'event_datetime_str', 'event_datetime'],\n                      }\"\n                      [dataSource]=\"events()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"name\"\n                          headerText=\"Name\"\n                          width=\"220\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"campaign_name\"\n                          headerText=\"Campaign Association\"\n                          width=\"220\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          [sortComparer]=\"compareGridDates(platformDateGrid1, 'eventDateSort')\"\n                          field=\"eventDateSort\"\n                          type=\"number\"\n                          headerText=\"Start Date / Time\"\n                          width=\"180\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                          ><ng-template #template let-data\n                            >{{ formatEventTime(data.event_datetime, timeZone())\n                            }}</ng-template\n                          ></e-column\n                        >\n                        <e-column\n                          field=\"event_end_datetime\"\n                          headerText=\"End Date / Time\"\n                          width=\"220\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        >\n                          <ng-template #template let-data>{{ formatEventTime(data.event_end_datetime, timeZone()) }}</ng-template>\n                        </e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"150\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <div class=\"campaign-row-actions web-grid-actions\">\n                              <a\n                                title=\"Edit Event\"\n                                aria-label=\"Edit Event\"\n                                [routerLink]=\"['/event/edit', eventId(data)]\"\n                                ><i\n                                  class=\"bi bi-pencil-square\"\n                                  aria-hidden=\"true\"\n                                ></i\n                              ></a>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Delete Event\"\n                                aria-label=\"Delete Event\"\n                                (click)=\"deleteEvent(data)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <div\n                    class=\"table-responsive table-shield-box\"\n                    *ngIf=\"activeTab() === 'tickettypes'\"\n                  >\n                    <ejs-grid\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"ticketTypes()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"name\"\n                          headerText=\"Name\"\n                          width=\"150\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"description\"\n                          headerText=\"Description\"\n                          width=\"190\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"price\"\n                          headerText=\"Price\"\n                          width=\"130\"\n                          format=\"C2\"\n                          type=\"number\"\n                          textAlign=\"Right\"\n                          headerTextAlign=\"Right\"\n                        ></e-column>\n                        <e-column\n                          field=\"max_capacity\"\n                          headerText=\"Capacity\"\n                          width=\"110\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"availableText\"\n                          headerText=\"Available\"\n                          width=\"110\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"140\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <div class=\"campaign-row-actions web-grid-actions\">\n                              <a\n                                title=\"Edit Ticket Type\"\n                                aria-label=\"Edit Ticket Type\"\n                                [routerLink]=\"[\n                                  '/event',\n                                  selectedEventId(),\n                                  'tickettypes',\n                                  'edit',\n                                  ticketTypeId(data),\n                                ]\"\n                                ><i\n                                  class=\"bi bi-pencil-square\"\n                                  aria-hidden=\"true\"\n                                ></i\n                              ></a>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Delete Ticket Type\"\n                                aria-label=\"Delete Ticket Type\"\n                                (click)=\"deleteTicketType(data)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <div\n                    class=\"table-responsive table-shield-box\"\n                    *ngIf=\"activeTab() === 'attributes'\"\n                  >\n                    <ejs-grid\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"attributes()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"name\"\n                          headerText=\"Name\"\n                          width=\"240\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"description\"\n                          headerText=\"Description\"\n                          width=\"240\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"160\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <div class=\"campaign-row-actions web-grid-actions\">\n                              <a\n                                title=\"Edit Event Attribute\"\n                                aria-label=\"Edit Event Attribute\"\n                                [routerLink]=\"['/event/attributes/edit', attributeId(data)]\"\n                                ><i\n                                  class=\"bi bi-pencil-square\"\n                                  aria-hidden=\"true\"\n                                ></i\n                              ></a>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Delete Event Attribute\"\n                                aria-label=\"Delete Event Attribute\"\n                                (click)=\"deleteAttribute(data)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <div\n                    class=\"table-responsive table-shield-box\"\n                    *ngIf=\"activeTab() === 'pricecategory'\"\n                  >\n                    <ejs-grid\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"priceCategories()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"name\"\n                          headerText=\"Name\"\n                          width=\"220\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"description\"\n                          headerText=\"Description\"\n                          width=\"240\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"price\"\n                          headerText=\"Price\"\n                          width=\"120\"\n                          format=\"C2\"\n                          type=\"number\"\n                          textAlign=\"Right\"\n                          headerTextAlign=\"Right\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"160\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <div class=\"campaign-row-actions web-grid-actions\">\n                              <a\n                                title=\"Edit Price Category\"\n                                aria-label=\"Edit Price Category\"\n                                [routerLink]=\"['/event/pricecategory/edit', priceCategoryId(data)]\"\n                                ><i\n                                  class=\"bi bi-pencil-square\"\n                                  aria-hidden=\"true\"\n                                ></i\n                              ></a>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Delete Price Category\"\n                                aria-label=\"Delete Price Category\"\n                                (click)=\"deletePriceCategory(data)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <div\n                    class=\"table-responsive table-shield-box\"\n                    *ngIf=\"activeTab() === 'promocodes'\"\n                  >\n                    <ejs-grid\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"promoCodes()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                      [allowTextWrap]=\"true\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"code\"\n                          headerText=\"Code\"\n                          width=\"150\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"events\"\n                          headerText=\"Events\"\n                          width=\"170\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"promo_type\"\n                          headerText=\"Code Type\"\n                          width=\"140\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"description\"\n                          headerText=\"Description\"\n                          width=\"200\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"activeText\"\n                          headerText=\"Active\"\n                          width=\"100\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"140\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <div class=\"campaign-row-actions web-grid-actions\">\n                              <a\n                                title=\"Edit Promo Code\"\n                                aria-label=\"Edit Promo Code\"\n                                [routerLink]=\"['/event/promocodes/edit', promoCodeId(data)]\"\n                                ><i\n                                  class=\"bi bi-pencil-square\"\n                                  aria-hidden=\"true\"\n                                ></i\n                              ></a>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Delete Promo Code\"\n                                aria-label=\"Delete Promo Code\"\n                                (click)=\"deletePromoCode(data)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <div\n                    class=\"table-responsive table-shield-box\"\n                    tabindex=\"0\"\n                    role=\"region\"\n                    aria-label=\"Event Ticket orders, scroll horizontally for all columns\"\n                    *ngIf=\"activeTab() === 'orders'\"\n                  >\n                    <ejs-grid #platformDateGrid2\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [sortSettings]=\"{\n                        columns: [{ field: 'date', direction: 'Descending' }],\n                      }\"\n                      [dataSource]=\"orders()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"order_number\"\n                          headerText=\"Order Number\"\n                          width=\"160\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          [sortComparer]=\"compareGridDates(platformDateGrid2, 'date')\"\n                          field=\"date\"\n                          type=\"date\"\n                          format=\"MM/dd/yyyy\"\n                          headerText=\"Date\"\n                          width=\"120\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"status_state\"\n                          headerText=\"Status\"\n                          width=\"100\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"email\"\n                          headerText=\"Email\"\n                          width=\"220\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"notes\"\n                          headerText=\"Notes\"\n                          width=\"220\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"120\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <button\n                              ejs-button\n                              *ngIf=\"data.additional_info?.length\"\n                              type=\"button\"\n                              class=\"btn-apply info-btn me-2\"\n                              title=\"View Additional Info\"\n                              aria-label=\"View Additional Info\"\n                              (click)=\"\n                                additionalInfo.set(formatAdditionalInfo(data.additional_info));\n                                showAdditionalInfo.set(true)\n                              \"\n                            >\n                              <i\n                                class=\"bi bi-info-circle\"\n                                aria-hidden=\"true\"\n                              ></i>\n                            </button>\n                            <a\n                              title=\"Edit Event Order\"\n                              aria-label=\"Edit Event Order\"\n                              [routerLink]=\"['/event/orderedit', orderId(data)]\"\n                              ><i\n                                class=\"bi bi-pencil-square\"\n                                aria-hidden=\"true\"\n                              ></i\n                            ></a>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </div>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n@if (showAdditionalInfo()) {\n<ejs-dialog\n  header=\"Additional Information\"\n  [isModal]=\"true\"\n  [visible]=\"true\"\n  [showCloseIcon]=\"true\"\n  [closeOnEscape]=\"true\"\n  width=\"min(500px, 94vw)\"\n  (close)=\"showAdditionalInfo.set(false)\"\n>\n  <ng-template #content>\n    @for (detail of additionalInfo(); track $index) {\n    <p><strong>{{ detail.label }}:</strong> {{ detail.value }}</p>\n    }\n  </ng-template>\n  <ng-template #footerTemplate\n    ><button\n      ejs-button\n      type=\"button\"\n      class=\"btn custom-btn lightBtn\"\n      (click)=\"showAdditionalInfo.set(false)\"\n    >\n      Close\n    </button></ng-template\n  >\n</ejs-dialog>\n}\r\n", styles: [".web-campaign-menu-item {\n  text-transform: none;\n}\n\n:host ::ng-deep .campaign-sync-grid .e-headercell .e-headertext,\n:host ::ng-deep .campaign-sync-grid .e-headercell .e-sortfilterdiv {\n  color: #fff;\n}\n"] }]
    }], null, { grid: [{
            type: ViewChild,
            args: ["grid"]
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(EventManagementPage, { className: "EventManagementPage", filePath: "src/app/features/event/event-management.page.ts", lineNumber: 77 }); })();
function stringValue(value) {
    return typeof value === "string"
        ? value
        : value === null || value === undefined
            ? ""
            : String(value);
}
function errorMessage(error, fallback) {
    if (typeof error === "object" && error !== null) {
        const record = error;
        const nested = record["error"];
        if (typeof nested === "object" &&
            nested !== null &&
            nested["message"]) {
            return stringValue(nested["message"]);
        }
        if (record["message"]) {
            return stringValue(record["message"]);
        }
    }
    return fallback;
}
