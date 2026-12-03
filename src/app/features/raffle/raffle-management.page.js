import { finalize } from 'rxjs';
import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { SponsorshipOrdersComponent } from '../../shared/sponsorship/sponsorship-orders.component';
import { filterPackageEvents } from '../../shared/sponsorship/package-event-filter';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { SponsorshipPackagesComponent } from '../../shared/sponsorship/sponsorship-packages.component';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { promoCodesForCategory } from '../../shared/promo-codes/promo-code-list';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { confirmAction } from '../../shared/ui/confirm-action';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component, ViewChild, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, RadioButtonModule } from '@syncfusion/ej2-angular-buttons';
import { GridModule, PageService, SearchService, SortService, } from '@syncfusion/ej2-angular-grids';
import { appEnvironment } from '../../core/config/app-environment';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { TabSectionHeadingComponent } from '../../shared/ui/tab-section-heading/tab-section-heading.component';
import { arrayFromApi, objectFromApi, RaffleService, } from './raffle.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-dropdowns";
import * as i2 from "@syncfusion/ej2-angular-inputs";
import * as i3 from "@syncfusion/ej2-angular-buttons";
import * as i4 from "@syncfusion/ej2-angular-grids";
const _c0 = ["grid"];
const _c1 = a0 => ({ active: a0 });
const _c2 = () => ({ text: "name", value: "event_id" });
const _c3 = a0 => ["/raffle", a0, "prizes", "add"];
const _c4 = () => ({ field: "event_datetime_str", direction: "Descending" });
const _c5 = a0 => [a0];
const _c6 = a0 => ({ columns: a0 });
const _c7 = a0 => ["/raffle/edit", a0];
const _c8 = a0 => ["/raffle", a0, "prizes"];
const _c9 = (a0, a1) => ["/raffle", a0, "prizes", "edit", a1];
const _c10 = (a0, a1) => ["/raffle/winners", a0, "detail", a1];
const _c11 = a0 => ["/raffle/promocodes/edit", a0];
const _c12 = () => ({ field: "date_str", direction: "Descending" });
function RaffleManagementPage_a_30_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 40);
    i0.ɵɵtext(1, "Go To Raffle Page");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("href", ctx_r0.organizationRaffleUrl(), i0.ɵɵsanitizeUrl);
} }
function RaffleManagementPage_p_31_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 41);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function RaffleManagementPage_ng_container_34_button_3_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "i", 45);
} }
function RaffleManagementPage_ng_container_34_button_3_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 46);
} if (rf & 2) {
    const item_r3 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", item_r3.icon, i0.ɵɵsanitizeUrl);
} }
function RaffleManagementPage_ng_container_34_button_3_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 44);
    i0.ɵɵlistener("click", function RaffleManagementPage_ng_container_34_button_3_Template_button_click_0_listener() { const item_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.goToTab(item_r3)); });
    i0.ɵɵconditionalCreate(1, RaffleManagementPage_ng_container_34_button_3_Conditional_1_Template, 1, 0, "i", 45)(2, RaffleManagementPage_ng_container_34_button_3_Conditional_2_Template, 1, 1, "img", 46);
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(3, _c1, ctx_r0.activeTab() === item_r3.id));
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r3.id === "packages" ? 1 : 2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(item_r3.label);
} }
function RaffleManagementPage_ng_container_34_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 42);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, RaffleManagementPage_ng_container_34_button_3_Template, 5, 5, "button", 43);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const section_r4 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(section_r4.label);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.raffleItemsForSection(section_r4.id));
} }
function RaffleManagementPage_Conditional_39_ng_template_0_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 48)(1, "label", 49);
    i0.ɵɵtext(2, "Event");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ejs-dropdownlist", 50);
    i0.ɵɵlistener("change", function RaffleManagementPage_Conditional_39_ng_template_0_Template_ejs_dropdownlist_change_3_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectedRaffleId.set($event.value || "")); });
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵnextContext();
    const rafflePackages_r6 = i0.ɵɵreference(3);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.packageEvents())("fields", i0.ɵɵpureFunction0(6, _c2))("enabled", !rafflePackages_r6.busy())("value", ctx_r0.selectedRaffleId())("zIndex", 1100)("allowFiltering", true);
} }
function RaffleManagementPage_Conditional_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, RaffleManagementPage_Conditional_39_ng_template_0_Template, 4, 7, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelement(2, "app-sponsorship-packages", 47, 1);
} if (rf & 2) {
    const raffleEventSelector_r7 = i0.ɵɵreference(1);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("eventId", ctx_r0.selectedRaffleId())("eventSelector", raffleEventSelector_r7);
} }
function RaffleManagementPage_Conditional_40_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-sponsorship-orders", 38);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("events", ctx_r0.raffles());
} }
function RaffleManagementPage_div_41_a_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 63);
    i0.ɵɵtext(1, "Add Raffle");
    i0.ɵɵelementEnd();
} }
function RaffleManagementPage_div_41_a_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 64);
    i0.ɵɵtext(1, "Add Raffle Prize");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c3, ctx_r0.selectedRaffleId()));
} }
function RaffleManagementPage_div_41_a_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 65);
    i0.ɵɵtext(1, "Add Raffle Promo Code");
    i0.ɵɵelementEnd();
} }
function RaffleManagementPage_div_41_div_11_ng_template_9_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 72)(1, "a", 73);
    i0.ɵɵelement(2, "i", 74);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "a", 75);
    i0.ɵɵelement(4, "img", 76);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 77);
    i0.ɵɵlistener("click", function RaffleManagementPage_div_41_div_11_ng_template_9_Template_button_click_5_listener() { const data_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.deleteRaffle(data_r10)); });
    i0.ɵɵelement(6, "i", 78);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r10 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(2, _c7, ctx_r0.raffleId(data_r10)));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(4, _c8, ctx_r0.raffleId(data_r10)));
} }
function RaffleManagementPage_div_41_div_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 66)(1, "ejs-grid", 67, 2)(4, "e-columns");
    i0.ɵɵelement(5, "e-column", 68)(6, "e-column", 69)(7, "e-column", 70);
    i0.ɵɵelementStart(8, "e-column", 71);
    i0.ɵɵtemplate(9, RaffleManagementPage_div_41_div_11_ng_template_9_Template, 7, 6, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const platformDateGrid1_r11 = i0.ɵɵreference(2);
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(11, _c6, i0.ɵɵpureFunction1(9, _c5, i0.ɵɵpureFunction0(8, _c4))))("dataSource", ctx_r0.raffles())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid1_r11, "event_datetime_str"));
} }
function RaffleManagementPage_div_41_div_12_ng_template_9_img_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 87);
} if (rf & 2) {
    const data_r12 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("src", ctx_r0.imageUrl(data_r12), i0.ɵɵsanitizeUrl);
} }
function RaffleManagementPage_div_41_div_12_ng_template_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, RaffleManagementPage_div_41_div_12_ng_template_9_img_0_Template, 1, 1, "img", 86);
} if (rf & 2) {
    const data_r12 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("ngIf", ctx_r0.imageUrl(data_r12));
} }
function RaffleManagementPage_div_41_div_12_ng_template_12_Template(rf, ctx) { if (rf & 1) {
    const _r13 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 72)(1, "a", 88);
    i0.ɵɵelement(2, "i", 74);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 89);
    i0.ɵɵlistener("click", function RaffleManagementPage_div_41_div_12_ng_template_12_Template_button_click_3_listener() { const data_r14 = i0.ɵɵrestoreView(_r13).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.deletePrize(data_r14)); });
    i0.ɵɵelement(4, "i", 78);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r14 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction2(1, _c9, ctx_r0.selectedRaffleId(), ctx_r0.prizeId(data_r14)));
} }
function RaffleManagementPage_div_41_div_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 66)(1, "ejs-grid", 79, 4)(3, "e-columns");
    i0.ɵɵelement(4, "e-column", 80)(5, "e-column", 81)(6, "e-column", 82)(7, "e-column", 83);
    i0.ɵɵelementStart(8, "e-column", 84);
    i0.ɵɵtemplate(9, RaffleManagementPage_div_41_div_12_ng_template_9_Template, 1, 1, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "e-column", 85);
    i0.ɵɵtemplate(12, RaffleManagementPage_div_41_div_12_ng_template_12_Template, 5, 4, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.prizes())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false);
} }
function RaffleManagementPage_div_41_div_13_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 96)(1, "h3");
    i0.ɵɵtext(2, "Drawing Result");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "a", 100);
    i0.ɵɵtext(8, "Winner Details");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const winner_r16 = ctx;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("Winning ticket: ", winner_r16.ticket_number);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2(" ", winner_r16.winner_contact_info?.first_name, " ", winner_r16.winner_contact_info?.last_name, " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction2(4, _c10, ctx_r0.selectedRaffleId(), winner_r16.raffle_drawing_id));
} }
function RaffleManagementPage_div_41_div_13_ng_template_13_Template(rf, ctx) { if (rf & 1) {
    const _r17 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-radiobutton", 101);
    i0.ɵɵlistener("change", function RaffleManagementPage_div_41_div_13_ng_template_13_Template_ejs_radiobutton_change_0_listener() { const data_r18 = i0.ɵɵrestoreView(_r17).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.selectPrize(data_r18)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r18 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("value", ctx_r0.prizeId(data_r18))("checked", ctx_r0.selectedPrizeId() === ctx_r0.prizeId(data_r18))("disabled", ctx_r0.wheelSpinning() || ctx_r0.drawing() || !(data_r18.available_quantity > 0));
} }
function RaffleManagementPage_div_41_div_13_Template(rf, ctx) { if (rf & 1) {
    const _r15 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 90)(1, "div", 91)(2, "div", 92);
    i0.ɵɵelement(3, "img", 93);
    i0.ɵɵelementStart(4, "button", 94);
    i0.ɵɵlistener("click", function RaffleManagementPage_div_41_div_13_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.wheelSpinning() ? ctx_r0.drawPrize() : ctx_r0.startWheel()); });
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(6, "div", 95);
    i0.ɵɵconditionalCreate(7, RaffleManagementPage_div_41_div_13_Conditional_7_Template, 9, 7, "div", 96);
    i0.ɵɵelementStart(8, "div", 66)(9, "ejs-grid", 79, 4)(11, "e-columns")(12, "e-column", 97);
    i0.ɵɵtemplate(13, RaffleManagementPage_div_41_div_13_ng_template_13_Template, 1, 3, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(15, "e-column", 98)(16, "e-column", 80)(17, "e-column", 99);
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    let tmp_6_0;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("disabled", !ctx_r0.selectedPrizeId() || ctx_r0.drawing());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.drawing() ? "Drawing\u2026" : ctx_r0.wheelSpinning() ? "Stop Wheel" : "Start Wheel", " ");
    i0.ɵɵadvance(2);
    i0.ɵɵconditional((tmp_6_0 = ctx_r0.lastWinner()) ? 7 : -1, tmp_6_0);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r0.prizes())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false);
} }
function RaffleManagementPage_div_41_div_14_ng_template_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 108);
    i0.ɵɵelement(1, "i", 74);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r19 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction2(1, _c10, ctx_r0.selectedRaffleId(), ctx_r0.winnerId(data_r19)));
} }
function RaffleManagementPage_div_41_div_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 66)(1, "ejs-grid", 79, 4)(3, "e-columns");
    i0.ɵɵelement(4, "e-column", 102)(5, "e-column", 103)(6, "e-column", 104)(7, "e-column", 105)(8, "e-column", 106);
    i0.ɵɵelementStart(9, "e-column", 107);
    i0.ɵɵtemplate(10, RaffleManagementPage_div_41_div_14_ng_template_10_Template, 2, 4, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.winners())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false);
} }
function RaffleManagementPage_div_41_div_15_ng_template_10_Template(rf, ctx) { if (rf & 1) {
    const _r20 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 72)(1, "a", 115);
    i0.ɵɵelement(2, "i", 74);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 116);
    i0.ɵɵlistener("click", function RaffleManagementPage_div_41_div_15_ng_template_10_Template_button_click_3_listener() { const data_r21 = i0.ɵɵrestoreView(_r20).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.deletePromoCode(data_r21)); });
    i0.ɵɵelement(4, "i", 78);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r21 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c11, ctx_r0.promoCodeId(data_r21)));
} }
function RaffleManagementPage_div_41_div_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 66)(1, "ejs-grid", 79, 4)(3, "e-columns");
    i0.ɵɵelement(4, "e-column", 109)(5, "e-column", 110)(6, "e-column", 111)(7, "e-column", 112)(8, "e-column", 113);
    i0.ɵɵelementStart(9, "e-column", 114);
    i0.ɵɵtemplate(10, RaffleManagementPage_div_41_div_15_ng_template_10_Template, 5, 3, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.promoCodes())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false);
} }
function RaffleManagementPage_div_41_div_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 66)(1, "ejs-grid", 67, 5)(4, "e-columns");
    i0.ɵɵelement(5, "e-column", 117)(6, "e-column", 118)(7, "e-column", 119)(8, "e-column", 105)(9, "e-column", 120);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const platformDateGrid2_r22 = i0.ɵɵreference(2);
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(11, _c6, i0.ɵɵpureFunction1(9, _c5, i0.ɵɵpureFunction0(8, _c12))))("dataSource", ctx_r0.orders())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r0.pageSettings)("allowSelection", false)("enableHover", false);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid2_r22, "date_str"));
} }
function RaffleManagementPage_div_41_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 51)(1, "div", 52)(2, "div", 53)(3, "label", 54)(4, "span", 55);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "ejs-textbox", 56);
    i0.ɵɵlistener("input", function RaffleManagementPage_div_41_Template_ejs_textbox_input_6_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.search($event.event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelement(7, "span", 57);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(8, RaffleManagementPage_div_41_a_8_Template, 2, 0, "a", 58)(9, RaffleManagementPage_div_41_a_9_Template, 2, 3, "a", 59)(10, RaffleManagementPage_div_41_a_10_Template, 2, 0, "a", 60);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(11, RaffleManagementPage_div_41_div_11_Template, 11, 13, "div", 61)(12, RaffleManagementPage_div_41_div_12_Template, 14, 6, "div", 61)(13, RaffleManagementPage_div_41_div_13_Template, 18, 9, "div", 62)(14, RaffleManagementPage_div_41_div_14_Template, 12, 6, "div", 61)(15, RaffleManagementPage_div_41_div_15_Template, 12, 6, "div", 61)(16, RaffleManagementPage_div_41_div_16_Template, 10, 13, "div", 61);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1("Search ", ctx_r0.activeLabel());
    i0.ɵɵadvance();
    i0.ɵɵproperty("placeholder", "Search " + ctx_r0.activeLabel() + "\u2026")("showClearButton", true);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "raffles");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "prizes");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "promocodes");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "raffles");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "prizes");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "drawing");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "winners");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "promocodes");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.activeTab() === "orders");
} }
export class RaffleManagementPage {
    compareGridDates = compareGridDates;
    grid;
    sessions = inject(AuthSessionService);
    raffleService = inject(RaffleService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    activeTab = signal('raffles', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    raffles = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "raffles" }] : /* istanbul ignore next */ []));
    prizes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "prizes" }] : /* istanbul ignore next */ []));
    winners = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "winners" }] : /* istanbul ignore next */ []));
    promoCodes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "promoCodes" }] : /* istanbul ignore next */ []));
    orders = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "orders" }] : /* istanbul ignore next */ []));
    selectedRaffleId = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedRaffleId" }] : /* istanbul ignore next */ []));
    wheelSpinning = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "wheelSpinning" }] : /* istanbul ignore next */ []));
    drawing = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "drawing" }] : /* istanbul ignore next */ []));
    lastWinner = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "lastWinner" }] : /* istanbul ignore next */ []));
    selectedPrizeId = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedPrizeId" }] : /* istanbul ignore next */ []));
    pageSettings = { pageSize: 20, pageSizes: [10, 20, 50] };
    menuSections = [
        { id: 'raffle', label: 'Raffle' },
        { id: 'sales', label: 'Sales' },
        { id: 'activity', label: 'Orders' },
    ];
    baseMenu = [
        {
            id: 'raffles',
            label: 'Raffles',
            icon: PLATFORM_ICONS.rafflesDrawing,
            route: ['/raffle'],
            section: 'raffle',
        },
        {
            id: 'packages',
            label: 'Sponsorships',
            icon: '/assets/images/new-ui-image/sponsorship.png',
            route: ['/raffle/packages'],
            section: 'raffle',
        },
        {
            id: 'promocodes',
            label: 'Promo Codes',
            icon: PLATFORM_ICONS.promoCodes,
            route: ['/raffle/promocodes'],
            section: 'sales',
        },
        {
            id: 'orders',
            label: 'Ticket',
            icon: PLATFORM_ICONS.orders,
            route: ['/raffle/orders'],
            section: 'activity',
        },
        {
            id: 'packageorders',
            label: 'Sponsorship Package',
            icon: '/assets/images/new-ui-image/sponsorship.png',
            route: ['/raffle/packageorders'],
            section: 'activity',
        },
    ];
    ngOnInit() {
        this.activeTab.set(this.tabFromRoute());
        this.selectedRaffleId.set(stringValue(this.route.snapshot.paramMap.get('raffleid')));
        this.loadRaffles();
        this.loadActiveTab();
    }
    packageEvents() {
        return filterPackageEvents(this.raffles(), 'raffle');
    }
    search(event) {
        const value = event.target instanceof HTMLInputElement ? event.target.value : '';
        this.grid?.search(value);
    }
    goToTab(item) {
        void this.router.navigate(item.route);
    }
    activeLabel() {
        return this.menuItems().find((item) => item.id === this.activeTab())?.label ?? 'Raffles';
    }
    menuItems() {
        const raffleId = this.selectedRaffleId();
        if (!raffleId) {
            return this.baseMenu;
        }
        return [
            this.baseMenu[0],
            {
                id: 'prizes',
                label: 'Raffle Prizes',
                icon: PLATFORM_ICONS.rafflePrizes,
                route: ['/raffle', raffleId, 'prizes'],
                section: 'raffle',
            },
            {
                id: 'drawing',
                label: 'Raffle Drawing',
                icon: PLATFORM_ICONS.raffleDrawing,
                route: ['/raffle/drawing', raffleId],
                section: 'raffle',
            },
            {
                id: 'winners',
                label: 'Raffle Winners',
                icon: PLATFORM_ICONS.raffleWinners,
                route: ['/raffle/winners', raffleId],
                section: 'activity',
            },
            ...this.baseMenu.slice(1),
        ];
    }
    visibleMenuSections() {
        const items = this.menuItems();
        return this.menuSections.filter((section) => items.some((item) => item.section === section.id));
    }
    raffleItemsForSection(section) {
        return this.menuItems().filter((item) => item.section === section);
    }
    showRafflePageLink() {
        return this.raffles().some((raffle) => raffle.open === true || Boolean(raffle.qrcode_id));
    }
    organizationRaffleUrl() {
        return `${appEnvironment.campaignSiteUrl}/raffle?organizationid=${encodeURIComponent(this.organizationId())}`;
    }
    raffleId(raffle) {
        return stringValue(raffle.event_id ?? raffle.raffle_id ?? raffle.id);
    }
    prizeId(prize) {
        return stringValue(prize.raffle_prize_id ?? prize.prize_id ?? prize.id);
    }
    winnerId(winner) {
        return stringValue(winner.raffle_drawing_id ?? winner.drawing_id ?? winner.id);
    }
    promoCodeId(promoCode) {
        return stringValue(promoCode.promo_code_id ?? promoCode.id);
    }
    imageUrl(record) {
        return stringValue(record.image_url ?? record.image_uri ?? record.image);
    }
    selectPrize(prize) {
        if (!this.wheelSpinning() && !this.drawing() && Number(prize.available_quantity) > 0)
            this.selectedPrizeId.set(this.prizeId(prize));
    }
    startWheel() {
        if (this.drawing() || this.wheelSpinning())
            return;
        const raffle = this.raffles().find((raffle) => this.raffleId(raffle) === this.selectedRaffleId());
        const prize = this.prizes().find((prize) => this.prizeId(prize) === this.selectedPrizeId());
        const drawingTime = raffle?.drawing_datetime ?? '';
        const utcDrawingTime = /^\d{4}-\d{2}-\d{2}T/.test(drawingTime) && !/(Z|[+-]\d{2}:?\d{2})$/i.test(drawingTime)
            ? drawingTime + 'Z'
            : drawingTime;
        const date = new Date(utcDrawingTime).getTime();
        if (!raffle ||
            !Number.isFinite(date) ||
            date > Date.now() ||
            !prize ||
            Number(prize.available_quantity) <= 0) {
            this.setStatus('error', 'Choose an available prize after the raffle drawing time.');
            return;
        }
        this.lastWinner.set(null);
        this.wheelSpinning.set(true);
    }
    drawPrize() {
        if (!this.wheelSpinning() || this.drawing())
            return;
        const organizationId = this.organizationId();
        const raffleId = this.selectedRaffleId();
        const prizeId = this.selectedPrizeId();
        if (!organizationId || !raffleId || !prizeId) {
            this.setStatus('error', 'Select a raffle prize to draw.');
            return;
        }
        this.drawing.set(true);
        this.raffleService
            .drawRafflePrize(organizationId, raffleId, prizeId, this.sessions.session()?.accountType.toLowerCase() === 'staff'
            ? { owner_account_id: organizationId }
            : {})
            .pipe(finalize(() => {
            this.drawing.set(false);
            this.wheelSpinning.set(false);
        }))
            .subscribe({
            next: (response) => {
                const winner = objectFromApi(response, 'raffle_drawing');
                if (!winner.raffle_drawing_id || !winner.ticket_number) {
                    this.selectedPrizeId.set('');
                    this.loadPrizes(raffleId);
                    this.loadWinners(raffleId);
                    this.setStatus('error', 'The drawing response was incomplete. Check Winner History before drawing again.');
                    return;
                }
                this.lastWinner.set(winner);
                this.selectedPrizeId.set('');
                this.loadPrizes(raffleId);
                this.setStatus('success', 'Raffle prize drawing completed.');
                this.loadWinners(raffleId);
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to draw raffle prize.')),
        });
    }
    async deleteRaffle(raffle) {
        const organizationId = this.organizationId();
        const raffleId = this.raffleId(raffle);
        if (!organizationId || !raffleId || !(await confirmAction('Delete this raffle?'))) {
            return;
        }
        this.raffleService.deleteOrganizationRaffle(organizationId, raffleId).subscribe({
            next: () => {
                this.setStatus('success', 'Raffle deleted successfully.');
                this.loadRaffles();
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to delete raffle.')),
        });
    }
    async deletePrize(prize) {
        const organizationId = this.organizationId();
        const raffleId = this.selectedRaffleId();
        const prizeId = this.prizeId(prize);
        if (!organizationId ||
            !raffleId ||
            !prizeId ||
            !(await confirmAction('Delete this raffle prize?'))) {
            return;
        }
        this.raffleService.deleteOrganizationRafflePrize(organizationId, raffleId, prizeId).subscribe({
            next: () => {
                this.setStatus('success', 'Raffle prize deleted successfully.');
                this.loadPrizes(raffleId);
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to delete raffle prize.')),
        });
    }
    async deletePromoCode(promoCode) {
        const organizationId = this.organizationId();
        const promoCodeId = this.promoCodeId(promoCode);
        if (!organizationId || !promoCodeId || !(await confirmAction('Delete this promo code?'))) {
            return;
        }
        this.raffleService.deleteOrganizationPromoCode(organizationId, promoCodeId).subscribe({
            next: () => {
                this.setStatus('success', 'Promo code deleted successfully.');
                this.loadPromoCodes();
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to delete promo code.')),
        });
    }
    loadActiveTab() {
        const raffleId = this.selectedRaffleId();
        if (this.activeTab() === 'prizes' || this.activeTab() === 'drawing') {
            if (raffleId) {
                this.loadPrizes(raffleId);
            }
        }
        else if (this.activeTab() === 'winners') {
            if (raffleId) {
                this.loadWinners(raffleId);
            }
        }
        else if (this.activeTab() === 'promocodes') {
            this.loadPromoCodes();
        }
        else if (this.activeTab() === 'orders') {
            this.loadOrders();
        }
    }
    loadRaffles() {
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        this.setStatus('info', 'Loading raffles...');
        this.raffleService.getOrganizationRaffles(organizationId).subscribe({
            next: (response) => {
                this.raffles.set(arrayFromApi(response, 'raffleList', 'raffles', 'events').map((raffle) => ({
                    ...raffle,
                    event_id: this.raffleId(raffle),
                })));
                this.setStatus('info', this.raffles().length || this.activeTab() !== 'raffles' ? '' : 'No records to display');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load raffles.')),
        });
    }
    loadPrizes(raffleId) {
        const organizationId = this.organizationId();
        this.raffleService.getOrganizationRafflePrizes(organizationId, raffleId).subscribe({
            next: (response) => {
                this.prizes.set(arrayFromApi(response, 'rafflePrizeList', 'prizes', 'rafflePrizes'));
                this.setStatus('info', this.prizes().length ? '' : 'No records to display');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load raffle prizes.')),
        });
    }
    loadWinners(raffleId) {
        const organizationId = this.organizationId();
        this.raffleService.getOrganizationRaffleWinners(organizationId, raffleId).subscribe({
            next: (response) => {
                this.winners.set(arrayFromApi(response, 'winnersList', 'winners', 'drawings').map((winner) => ({
                    ...winner,
                    winnerName: [
                        winner.winner_contact_info?.first_name,
                        winner.winner_contact_info?.last_name,
                    ]
                        .filter(Boolean)
                        .join(' '),
                    email: winner.winner_contact_info?.email,
                })));
                this.setStatus('info', this.winners().length ? '' : 'No records to display');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load raffle winners.')),
        });
    }
    loadPromoCodes() {
        const organizationId = this.organizationId();
        this.raffleService.getOrganizationPromoCodes(organizationId).subscribe({
            next: (response) => {
                this.promoCodes.set(promoCodesForCategory(arrayFromApi(response, 'promoCodeList', 'promocodes', 'promoCodes'), 'raffle').map((promoCode) => ({
                    ...promoCode,
                    activeText: promoCode.activate_code === true ||
                        stringValue(promoCode.status_state).toLowerCase() === 'active'
                        ? 'Active'
                        : 'Inactive',
                })));
                this.setStatus('info', this.promoCodes().length ? '' : 'No records to display');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load promo codes.')),
        });
    }
    loadOrders() {
        const organizationId = this.organizationId();
        this.raffleService.getOrganizationRaffleOrders(organizationId).subscribe({
            next: (response) => {
                this.orders.set(arrayFromApi(response, 'orderList', 'raffleOrders', 'orders'));
                this.setStatus('info', this.orders().length ? '' : 'No records to display');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load raffle orders.')),
        });
    }
    tabFromRoute() {
        const tab = this.route.snapshot.data['raffleTab'];
        return tab === 'packages' ||
            tab === 'packageorders' ||
            tab === 'prizes' ||
            tab === 'drawing' ||
            tab === 'winners' ||
            tab === 'promocodes' ||
            tab === 'orders'
            ? tab
            : 'raffles';
    }
    organizationId() {
        const session = this.sessions.session();
        return stringValue(organizationIdFor(session));
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    static ɵfac = function RaffleManagementPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || RaffleManagementPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: RaffleManagementPage, selectors: [["app-raffle-management-page"]], viewQuery: function RaffleManagementPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.grid = _t.first);
        } }, features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService])], decls: 42, vars: 7, consts: [["raffleEventSelector", ""], ["rafflePackages", ""], ["platformDateGrid1", "", "grid", ""], ["template", ""], ["grid", ""], ["platformDateGrid2", "", "grid", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "raffle-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-raffle.png", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image", "raffle-guide-image"], ["module", "raffle"], [1, "terms-sections-list", "web-campaign-list-section"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/dashboard", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3"], ["ejs-button", "", "target", "_blank", "rel", "noopener", "class", "btn custom-btn addstoreBtn py-2 mb-3", 3, "href", 4, "ngIf"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["aria-label", "Raffle sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "raffle-sidebar"], [4, "ngFor", "ngForOf"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "tab-pane", "fade", "show", "active"], [1, "profile-settings"], [3, "title"], ["eventType", "raffle", 3, "events"], ["class", "crm-data-imp-box bg-light p-3 border-solid", 4, "ngIf"], ["ejs-button", "", "target", "_blank", "rel", "noopener", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3", 3, "href"], [1, "home-config-status", 3, "ngClass"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "class", "web-campaign-menu-item", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "click", "ngClass"], ["aria-hidden", "true", 1, "bi", "bi-heart-fill", "event-packages-tab-icon"], ["alt", "", "aria-hidden", "true", 3, "src"], ["eventType", "raffle", 3, "eventId", "eventSelector"], [1, "package-event-selector"], ["for", "raffle-package-event"], ["id", "raffle-package-event", "placeholder", "Select a raffle event", "popupHeight", "300px", 3, "change", "dataSource", "fields", "enabled", "value", "zIndex", "allowFiltering"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid"], [1, "tabel-data", "table-preview-box"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-wrap", "event-list-toolbar"], [1, "campaign-search", "web-search-box"], [1, "sr-only"], ["type", "text", 1, "searchtext", 3, "input", "placeholder", "showClearButton"], ["aria-hidden", "true"], ["ejs-button", "", "routerLink", "/raffle/add", "class", "btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3", 4, "ngIf"], ["ejs-button", "", "class", "btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3", 3, "routerLink", 4, "ngIf"], ["ejs-button", "", "routerLink", "/raffle/promocodes/add", "class", "btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3", 4, "ngIf"], ["class", "table-responsive table-shield-box", 4, "ngIf"], ["class", "row raffle-drawing-panel", 4, "ngIf"], ["ejs-button", "", "routerLink", "/raffle/add", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3"], ["ejs-button", "", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3", 3, "routerLink"], ["ejs-button", "", "routerLink", "/raffle/promocodes/add", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3"], [1, "table-responsive", "table-shield-box"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "sortSettings", "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowSelection", "enableHover"], ["field", "name", "headerText", "Name", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "campaign_name", "headerText", "Campaign Association", "width", "230", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "event_datetime_str", "headerText", "Event Date Time", "width", "180", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["headerText", "Action", "width", "180", "textAlign", "Center", "headerTextAlign", "Center"], [1, "campaign-row-actions", "web-grid-actions"], ["title", "Edit Raffle", "aria-label", "Edit Raffle", 3, "routerLink"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["title", "Prizes", "aria-label", "Raffle Prizes", 3, "routerLink"], ["src", "/assets/images/new-ui-image/trophy.png", "alt", "", "aria-hidden", "true", 1, "canonical-action-image"], ["ejs-button", "", "type", "button", "title", "Delete Raffle", "aria-label", "Delete Raffle", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowSelection", "enableHover"], ["field", "name", "headerText", "Name", "width", "210", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "description", "headerText", "Description", "width", "250", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "prize_value", "headerText", "Value", "width", "110", "format", "C2", "type", "number", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "quantity", "headerText", "Quantity", "width", "110", "textAlign", "Right", "headerTextAlign", "Right"], ["headerText", "Image", "width", "110", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "150", "textAlign", "Center", "headerTextAlign", "Center"], ["alt", "", "class", "raffle-grid-image", 3, "src", 4, "ngIf"], ["alt", "", 1, "raffle-grid-image", 3, "src"], ["title", "Edit Raffle Prize", "aria-label", "Edit Raffle Prize", 3, "routerLink"], ["ejs-button", "", "type", "button", "title", "Delete Raffle Prize", "aria-label", "Delete Raffle Prize", 3, "click"], [1, "row", "raffle-drawing-panel"], [1, "col-lg-4", "col-md-5", "col-sm-12", "col-12"], [1, "raffle-wheel-box"], ["src", "/assets/management-console/raffel.webp", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", 3, "click", "disabled"], [1, "col-lg-8", "col-md-7", "col-sm-12", "col-12"], ["role", "status", 1, "platform-panel"], ["headerText", "Select", "width", "90", "textAlign", "Center", "headerTextAlign", "Center"], ["field", "available_quantity", "headerText", "Available", "width", "100", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "prize_value", "headerText", "Value", "width", "120", "format", "C2", "type", "number", "textAlign", "Right", "headerTextAlign", "Right"], ["ejs-button", "", 3, "routerLink"], ["name", "rafflePrize", 3, "change", "value", "checked", "disabled"], ["field", "prize_name", "headerText", "Name", "width", "190", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "ticket_number", "headerText", "Ticket", "width", "150", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "winnerName", "headerText", "Winner", "width", "190", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "email", "headerText", "Email", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "status_state", "headerText", "Status", "width", "120", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "110", "textAlign", "Center", "headerTextAlign", "Center"], ["title", "Edit Winner Details", "aria-label", "Edit Winner Details", 3, "routerLink"], ["field", "code", "headerText", "Code", "width", "150", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "raffles", "headerText", "Raffles", "width", "170", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "promo_type", "headerText", "Code Type", "width", "140", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "description", "headerText", "Description", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "activeText", "headerText", "Active", "width", "100", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "140", "textAlign", "Center", "headerTextAlign", "Center"], ["title", "Edit Promo Code", "aria-label", "Edit Promo Code", 3, "routerLink"], ["ejs-button", "", "type", "button", "title", "Delete Promo Code", "aria-label", "Delete Promo Code", 3, "click"], ["field", "order_number", "headerText", "Order Number", "width", "160", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "date_str", "headerText", "Date", "width", "130", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "status_state", "headerText", "Status", "width", "120", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "total_amount", "headerText", "Amount", "width", "120", "format", "C2", "type", "number", "textAlign", "Right", "headerTextAlign", "Right"]], template: function RaffleManagementPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 6)(2, "section", 7)(3, "article", 8)(4, "div", 9)(5, "div", 10)(6, "div", 11)(7, "h1", 12);
            i0.ɵɵtext(8, " Raffle ");
            i0.ɵɵelementStart(9, "span", 13);
            i0.ɵɵtext(10, "Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 14)(12, "ol", 15)(13, "li", 16)(14, "a", 17);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 18);
            i0.ɵɵtext(17, "Raffle Management");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(18, "div", 10)(19, "div", 19)(20, "div", 20);
            i0.ɵɵelement(21, "img", 21)(22, "app-module-guide", 22);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(23, "section", 23)(24, "article", 24)(25, "div", 25)(26, "div", 26)(27, "div", 27)(28, "a", 28);
            i0.ɵɵtext(29, "Go Back");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(30, RaffleManagementPage_a_30_Template, 2, 1, "a", 29);
            i0.ɵɵelementEnd()()();
            i0.ɵɵtemplate(31, RaffleManagementPage_p_31_Template, 2, 2, "p", 30);
            i0.ɵɵelementStart(32, "div", 31)(33, "aside", 32);
            i0.ɵɵtemplate(34, RaffleManagementPage_ng_container_34_Template, 4, 2, "ng-container", 33);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(35, "section", 34)(36, "div", 35)(37, "div", 36);
            i0.ɵɵelement(38, "app-tab-section-heading", 37);
            i0.ɵɵconditionalCreate(39, RaffleManagementPage_Conditional_39_Template, 4, 2);
            i0.ɵɵconditionalCreate(40, RaffleManagementPage_Conditional_40_Template, 1, 1, "app-sponsorship-orders", 38);
            i0.ɵɵtemplate(41, RaffleManagementPage_div_41_Template, 17, 12, "div", 39);
            i0.ɵɵelementEnd()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(30);
            i0.ɵɵproperty("ngIf", ctx.showRafflePageLink());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngForOf", ctx.visibleMenuSections());
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("title", ctx.activeLabel());
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.activeTab() === "packages" ? 39 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.activeTab() === "packageorders" ? 40 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() !== "packages" && ctx.activeTab() !== "packageorders");
        } }, dependencies: [ModuleGuideComponent,
            SponsorshipOrdersComponent,
            SponsorshipPackagesComponent,
            DropDownListModule, i1.DropDownListComponent, AccountWorkspaceHeaderComponent,
            TextBoxModule, i2.TextBoxComponent, ButtonModule, i3.ButtonComponent, GridModule, i4.GridComponent, i4.ColumnDirective, i4.ColumnsDirective, i4.AggregateColumnDirective, i4.AggregateColumnsDirective, NgClass,
            NgFor,
            NgIf,
            RadioButtonModule, i3.RadioButtonComponent, RouterLink,
            TabSectionHeadingComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(RaffleManagementPage, [{
        type: Component,
        args: [{ selector: 'app-raffle-management-page', imports: [
                    ModuleGuideComponent,
                    SponsorshipOrdersComponent,
                    SponsorshipPackagesComponent,
                    DropDownListModule,
                    AccountWorkspaceHeaderComponent,
                    TextBoxModule,
                    ButtonModule,
                    GridModule,
                    NgClass,
                    NgFor,
                    NgIf,
                    RadioButtonModule,
                    RouterLink,
                    TabSectionHeadingComponent,
                ], providers: [PageService, SearchService, SortService], template: "<app-account-workspace-header />\n\n<main class=\"inside-body-content campaign-admin web-campaign-page raffle-admin-page\">\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              Raffle <span class=\"light-text\">Management</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/dashboard\">Management Console</a>\n                </li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">Raffle Management</li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-raffle.png\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image raffle-guide-image\"\n              />\n              <app-module-guide module=\"raffle\" />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list web-campaign-list-section\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              routerLink=\"/dashboard\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3\"\n              >Go Back</a\n            >\n            <a\n              ejs-button\n              *ngIf=\"showRafflePageLink()\"\n              [href]=\"organizationRaffleUrl()\"\n              target=\"_blank\"\n              rel=\"noopener\"\n              class=\"btn custom-btn addstoreBtn py-2 mb-3\"\n              >Go To Raffle Page</a\n            >\n          </div>\n        </div>\n      </div>\n\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu raffle-sidebar\"\n          aria-label=\"Raffle sections\"\n        >\n          <ng-container *ngFor=\"let section of visibleMenuSections()\">\n            <div class=\"web-menu-section-heading\">{{ section.label }}</div>\n            <button\n              ejs-button\n              *ngFor=\"let item of raffleItemsForSection(section.id)\"\n              type=\"button\"\n              class=\"web-campaign-menu-item\"\n              [ngClass]=\"{ active: activeTab() === item.id }\"\n              (click)=\"goToTab(item)\"\n            >\n              @if (item.id === 'packages') {\n                <i class=\"bi bi-heart-fill event-packages-tab-icon\" aria-hidden=\"true\"></i>\n              } @else {\n                <img [src]=\"item.icon\" alt=\"\" aria-hidden=\"true\" />\n              }\n              <span>{{ item.label }}</span>\n            </button>\n          </ng-container>\n        </aside>\n\n        <section class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"tab-pane fade show active\">\n            <div class=\"profile-settings\">\n              <app-tab-section-heading [title]=\"activeLabel()\" />\n              @if (activeTab() === 'packages') {\n                <ng-template #raffleEventSelector>\n                  <div class=\"package-event-selector\">\n                    <label for=\"raffle-package-event\">Event</label>\n                    <ejs-dropdownlist\n                      id=\"raffle-package-event\"\n                      [dataSource]=\"packageEvents()\"\n                      [fields]=\"{ text: 'name', value: 'event_id' }\"\n                      [enabled]=\"!rafflePackages.busy()\"\n                      [value]=\"selectedRaffleId()\"\n                      (change)=\"selectedRaffleId.set($event.value || '')\"\n                      placeholder=\"Select a raffle event\"\n                      popupHeight=\"300px\"\n                      [zIndex]=\"1100\"\n                      [allowFiltering]=\"true\"\n                    />\n                  </div>\n                </ng-template>\n                <app-sponsorship-packages\n                  #rafflePackages\n                  [eventId]=\"selectedRaffleId()\"\n                  eventType=\"raffle\"\n                  [eventSelector]=\"raffleEventSelector\"\n                />\n              }\n              @if (activeTab() === 'packageorders') {\n                <app-sponsorship-orders [events]=\"raffles()\" eventType=\"raffle\" />\n              }\n              <div\n                *ngIf=\"activeTab() !== 'packages' && activeTab() !== 'packageorders'\"\n                class=\"crm-data-imp-box bg-light p-3 border-solid\"\n              >\n                <div class=\"tabel-data table-preview-box\">\n                  <div\n                    class=\"table-top-btns d-flex justify-content-start flex-wrap event-list-toolbar\"\n                  >\n                    <label class=\"campaign-search web-search-box\">\n                      <span class=\"sr-only\">Search {{ activeLabel() }}</span>\n                      <ejs-textbox\n                        class=\"searchtext\"\n                        type=\"text\"\n                        [placeholder]=\"'Search ' + activeLabel() + '\u2026'\"\n                        (input)=\"search($any($event.event))\"\n                        [showClearButton]=\"true\"\n                      ></ejs-textbox>\n                      <span aria-hidden=\"true\"></span>\n                    </label>\n                    <a\n                      ejs-button\n                      *ngIf=\"activeTab() === 'raffles'\"\n                      routerLink=\"/raffle/add\"\n                      class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                      >Add Raffle</a\n                    >\n                    <a\n                      ejs-button\n                      *ngIf=\"activeTab() === 'prizes'\"\n                      [routerLink]=\"['/raffle', selectedRaffleId(), 'prizes', 'add']\"\n                      class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                      >Add Raffle Prize</a\n                    >\n                    <a\n                      ejs-button\n                      *ngIf=\"activeTab() === 'promocodes'\"\n                      routerLink=\"/raffle/promocodes/add\"\n                      class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                      >Add Raffle Promo Code</a\n                    >\n                  </div>\n\n                  <div class=\"table-responsive table-shield-box\" *ngIf=\"activeTab() === 'raffles'\">\n                    <ejs-grid\n                      #platformDateGrid1\n                      [sortSettings]=\"{\n                        columns: [{ field: 'event_datetime_str', direction: 'Descending' }],\n                      }\"\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"raffles()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"name\"\n                          headerText=\"Name\"\n                          width=\"220\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"campaign_name\"\n                          headerText=\"Campaign Association\"\n                          width=\"230\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          [sortComparer]=\"compareGridDates(platformDateGrid1, 'event_datetime_str')\"\n                          field=\"event_datetime_str\"\n                          headerText=\"Event Date Time\"\n                          width=\"180\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"180\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <div class=\"campaign-row-actions web-grid-actions\">\n                              <a\n                                title=\"Edit Raffle\"\n                                aria-label=\"Edit Raffle\"\n                                [routerLink]=\"['/raffle/edit', raffleId(data)]\"\n                                ><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i\n                              ></a>\n                              <a\n                                title=\"Prizes\"\n                                aria-label=\"Raffle Prizes\"\n                                [routerLink]=\"['/raffle', raffleId(data), 'prizes']\"\n                                ><img\n                                  class=\"canonical-action-image\"\n                                  src=\"/assets/images/new-ui-image/trophy.png\"\n                                  alt=\"\"\n                                  aria-hidden=\"true\"\n                              /></a>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Delete Raffle\"\n                                aria-label=\"Delete Raffle\"\n                                (click)=\"deleteRaffle(data)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <div class=\"table-responsive table-shield-box\" *ngIf=\"activeTab() === 'prizes'\">\n                    <ejs-grid\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"prizes()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"name\"\n                          headerText=\"Name\"\n                          width=\"210\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"description\"\n                          headerText=\"Description\"\n                          width=\"250\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"prize_value\"\n                          headerText=\"Value\"\n                          width=\"110\"\n                          format=\"C2\"\n                          type=\"number\"\n                          textAlign=\"Right\"\n                          headerTextAlign=\"Right\"\n                        ></e-column>\n                        <e-column\n                          field=\"quantity\"\n                          headerText=\"Quantity\"\n                          width=\"110\"\n                          textAlign=\"Right\"\n                          headerTextAlign=\"Right\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Image\"\n                          width=\"110\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        >\n                          <ng-template #template let-data>\n                            <img\n                              *ngIf=\"imageUrl(data)\"\n                              [src]=\"imageUrl(data)\"\n                              alt=\"\"\n                              class=\"raffle-grid-image\"\n                            />\n                          </ng-template>\n                        </e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"150\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <div class=\"campaign-row-actions web-grid-actions\">\n                              <a\n                                title=\"Edit Raffle Prize\"\n                                aria-label=\"Edit Raffle Prize\"\n                                [routerLink]=\"[\n                                  '/raffle',\n                                  selectedRaffleId(),\n                                  'prizes',\n                                  'edit',\n                                  prizeId(data),\n                                ]\"\n                                ><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i\n                              ></a>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Delete Raffle Prize\"\n                                aria-label=\"Delete Raffle Prize\"\n                                (click)=\"deletePrize(data)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <div class=\"row raffle-drawing-panel\" *ngIf=\"activeTab() === 'drawing'\">\n                    <div class=\"col-lg-4 col-md-5 col-sm-12 col-12\">\n                      <div class=\"raffle-wheel-box\">\n                        <img\n                          src=\"/assets/management-console/raffel.webp\"\n                          alt=\"\"\n                          aria-hidden=\"true\"\n                        />\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn custom-btn greenBtn py-2\"\n                          [disabled]=\"!selectedPrizeId() || drawing()\"\n                          (click)=\"wheelSpinning() ? drawPrize() : startWheel()\"\n                        >\n                          {{\n                            drawing() ? 'Drawing\u2026' : wheelSpinning() ? 'Stop Wheel' : 'Start Wheel'\n                          }}\n                        </button>\n                      </div>\n                    </div>\n                    <div class=\"col-lg-8 col-md-7 col-sm-12 col-12\">\n                      @if (lastWinner(); as winner) {\n                        <div class=\"platform-panel\" role=\"status\">\n                          <h3>Drawing Result</h3>\n                          <p>Winning ticket: {{ winner.ticket_number }}</p>\n                          <p>\n                            {{ winner.winner_contact_info?.first_name }}\n                            {{ winner.winner_contact_info?.last_name }}\n                          </p>\n                          <a\n                            ejs-button\n                            [routerLink]=\"[\n                              '/raffle/winners',\n                              selectedRaffleId(),\n                              'detail',\n                              winner.raffle_drawing_id,\n                            ]\"\n                            >Winner Details</a\n                          >\n                        </div>\n                      }\n                      <div class=\"table-responsive table-shield-box\">\n                        <ejs-grid\n                          #grid\n                          class=\"campaign-sync-grid table table-striped table-bordered\"\n                          [dataSource]=\"prizes()\"\n                          [allowSorting]=\"true\"\n                          [allowPaging]=\"true\"\n                          [pageSettings]=\"pageSettings\"\n                          [allowSelection]=\"false\"\n                          [enableHover]=\"false\"\n                        >\n                          <e-columns>\n                            <e-column\n                              headerText=\"Select\"\n                              width=\"90\"\n                              textAlign=\"Center\"\n                              headerTextAlign=\"Center\"\n                            >\n                              <ng-template #template let-data>\n                                <ejs-radiobutton\n                                  name=\"rafflePrize\"\n                                  [value]=\"prizeId(data)\"\n                                  [checked]=\"selectedPrizeId() === prizeId(data)\"\n                                  [disabled]=\"\n                                    wheelSpinning() || drawing() || !(data.available_quantity > 0)\n                                  \"\n                                  (change)=\"selectPrize(data)\"\n                                ></ejs-radiobutton>\n                              </ng-template>\n                            </e-column>\n                            <e-column\n                              field=\"available_quantity\"\n                              headerText=\"Available\"\n                              width=\"100\"\n                              textAlign=\"Right\"\n                              headerTextAlign=\"Right\"\n                            ></e-column>\n                            <e-column\n                              field=\"name\"\n                              headerText=\"Name\"\n                              width=\"210\"\n                              clipMode=\"EllipsisWithTooltip\"\n                              textAlign=\"Left\"\n                              headerTextAlign=\"Left\"\n                            ></e-column>\n                            <e-column\n                              field=\"prize_value\"\n                              headerText=\"Value\"\n                              width=\"120\"\n                              format=\"C2\"\n                              type=\"number\"\n                              textAlign=\"Right\"\n                              headerTextAlign=\"Right\"\n                            ></e-column>\n                          </e-columns>\n                        </ejs-grid>\n                      </div>\n                    </div>\n                  </div>\n\n                  <div class=\"table-responsive table-shield-box\" *ngIf=\"activeTab() === 'winners'\">\n                    <ejs-grid\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"winners()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"prize_name\"\n                          headerText=\"Name\"\n                          width=\"190\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"ticket_number\"\n                          headerText=\"Ticket\"\n                          width=\"150\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"winnerName\"\n                          headerText=\"Winner\"\n                          width=\"190\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"email\"\n                          headerText=\"Email\"\n                          width=\"220\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"status_state\"\n                          headerText=\"Status\"\n                          width=\"120\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"110\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <a\n                              title=\"Edit Winner Details\"\n                              aria-label=\"Edit Winner Details\"\n                              [routerLink]=\"[\n                                '/raffle/winners',\n                                selectedRaffleId(),\n                                'detail',\n                                winnerId(data),\n                              ]\"\n                              ><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i\n                            ></a>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <div\n                    class=\"table-responsive table-shield-box\"\n                    *ngIf=\"activeTab() === 'promocodes'\"\n                  >\n                    <ejs-grid\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"promoCodes()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"code\"\n                          headerText=\"Code\"\n                          width=\"150\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"raffles\"\n                          headerText=\"Raffles\"\n                          width=\"170\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"promo_type\"\n                          headerText=\"Code Type\"\n                          width=\"140\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"description\"\n                          headerText=\"Description\"\n                          width=\"220\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"activeText\"\n                          headerText=\"Active\"\n                          width=\"100\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"140\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <div class=\"campaign-row-actions web-grid-actions\">\n                              <a\n                                title=\"Edit Promo Code\"\n                                aria-label=\"Edit Promo Code\"\n                                [routerLink]=\"['/raffle/promocodes/edit', promoCodeId(data)]\"\n                                ><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i\n                              ></a>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Delete Promo Code\"\n                                aria-label=\"Delete Promo Code\"\n                                (click)=\"deletePromoCode(data)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n\n                  <div class=\"table-responsive table-shield-box\" *ngIf=\"activeTab() === 'orders'\">\n                    <ejs-grid\n                      #platformDateGrid2\n                      [sortSettings]=\"{ columns: [{ field: 'date_str', direction: 'Descending' }] }\"\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"orders()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"false\"\n                      [enableHover]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"order_number\"\n                          headerText=\"Order Number\"\n                          width=\"160\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          [sortComparer]=\"compareGridDates(platformDateGrid2, 'date_str')\"\n                          field=\"date_str\"\n                          headerText=\"Date\"\n                          width=\"130\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"status_state\"\n                          headerText=\"Status\"\n                          width=\"120\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"email\"\n                          headerText=\"Email\"\n                          width=\"220\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"total_amount\"\n                          headerText=\"Amount\"\n                          width=\"120\"\n                          format=\"C2\"\n                          type=\"number\"\n                          textAlign=\"Right\"\n                          headerTextAlign=\"Right\"\n                        ></e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </div>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, { grid: [{
            type: ViewChild,
            args: ['grid']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(RaffleManagementPage, { className: "RaffleManagementPage", filePath: "src/app/features/raffle/raffle-management.page.ts", lineNumber: 79 }); })();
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
