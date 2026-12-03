import { RaffleAuctionJourneyComponent } from './raffle-auction-journey.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AI_PURPOSE_MIN_CHARACTERS, aiPurposeMinLength } from '../../core/config/ai-purpose-settings';
import { confirmAction } from '../../shared/ui/confirm-action';
import { OutreachAssetsComponent } from './outreach-assets.component';
import { AccordionModule } from '@syncfusion/ej2-angular-navigations';
import { CampaignPublishedComponent } from './campaign-published.component';
import { CurrencyPipe, NgClass, NgFor, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault, NgTemplateOutlet, } from '@angular/common';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators, } from '@angular/forms';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { ButtonModule, RadioButtonModule, CheckBoxModule, SwitchModule, } from '@syncfusion/ej2-angular-buttons';
import { DatePickerModule, DateTimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule, MultiSelectModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, PageService, SearchService, SortService } from '@syncfusion/ej2-angular-grids';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { filter, finalize, timer } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { AiAssistantService, } from './ai-assistant.service';
import { EventService, objectFromApi } from '../event/event.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-calendars";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-popups";
import * as i4 from "@syncfusion/ej2-angular-dropdowns";
import * as i5 from "@syncfusion/ej2-angular-inputs";
import * as i6 from "@angular/forms";
const _c0 = a0 => ({ active: a0 });
const _c1 = () => ({});
const _c2 = a0 => ({ data: a0 });
const _c3 = a0 => ({ data: a0, title: "Event Recommendation" });
const _c4 = a0 => ({ data: a0, title: "Event Draft" });
const _c5 = a0 => ({ data: a0, title: "Campaigns" });
const _c6 = a0 => ({ data: a0, title: "Events" });
const _c7 = a0 => ({ data: a0, title: "Stores" });
const _c8 = a0 => ({ data: a0, title: "Raffles" });
const _c9 = a0 => ({ data: a0, title: "Auctions" });
const _c10 = a0 => ({ data: a0, title: "Classes" });
const _c11 = a0 => ({ data: a0, title: "Search Results" });
const _c12 = a0 => ({ data: a0, title: "Details" });
const _c13 = () => ["purpose", "event_purpose", "fundraising_purpose"];
const _c14 = () => [];
const _c15 = () => ({ text: "Individual", value: "individual" });
const _c16 = () => ({ text: "Group", value: "group" });
const _c17 = (a0, a1) => [a0, a1];
const _c18 = () => ({ text: "text", value: "value" });
const _c19 = () => ["onetime", "monthly"];
const _c20 = a0 => ({ data: a0, isDraft: true });
function AiAssistantPage_p_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 49);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function AiAssistantPage_ng_container_27_button_4_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 53);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_container_27_button_4_Template_button_click_0_listener() { const chat_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectConversation(chat_r3)); });
    i0.ɵɵelementStart(1, "i", 54);
    i0.ɵɵelement(2, "img", 55);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "small");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const chat_r3 = ctx.$implicit;
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(chat_r3.title || "Untitled Journey");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(chat_r3.journey_completion_state || "incomplete");
} }
function AiAssistantPage_ng_container_27_button_8_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 53);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_container_27_button_8_Template_button_click_0_listener() { const chat_r5 = i0.ɵɵrestoreView(_r4).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectConversation(chat_r5)); });
    i0.ɵɵelementStart(1, "i", 54);
    i0.ɵɵtext(2, "OK");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "small");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const chat_r5 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(chat_r5.title || "Untitled Journey");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.formatDate(chat_r5.journey_completed_at || chat_r5.create_date));
} }
function AiAssistantPage_ng_container_27_button_12_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 53);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_container_27_button_12_Template_button_click_0_listener() { const item_r7 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.openPerformance(item_r7)); });
    i0.ɵɵelementStart(1, "i", 54);
    i0.ɵɵtext(2, "M");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "small");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r7 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(item_r7["title"] || "Scheduled Outreach");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", ctx_r0.titleCase(item_r7["status_state"]), " - ", ctx_r0.formatDate(item_r7["schedule_date"]));
} }
function AiAssistantPage_ng_container_27_button_16_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 53);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_container_27_button_16_Template_button_click_0_listener() { const item_r9 = i0.ɵɵrestoreView(_r8).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.openPerformance(item_r9)); });
    i0.ɵɵelementStart(1, "i", 54);
    i0.ɵɵtext(2, "P");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "small");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r9 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(item_r9["title"] || "Completed Outreach");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.formatDate(item_r9["schedule_date"]));
} }
function AiAssistantPage_ng_container_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "section", 50)(2, "h2");
    i0.ɵɵtext(3, "Active Journeys");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(4, AiAssistantPage_ng_container_27_button_4_Template, 7, 2, "button", 51);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "section", 50)(6, "h2");
    i0.ɵɵtext(7, "Completed Journeys");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(8, AiAssistantPage_ng_container_27_button_8_Template, 7, 2, "button", 51);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "section", 50)(10, "h2", 52);
    i0.ɵɵtext(11, " Monitoring & Tracking ");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(12, AiAssistantPage_ng_container_27_button_12_Template, 7, 3, "button", 51);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "section", 50)(14, "h2");
    i0.ɵɵtext(15, "Performance Overview");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(16, AiAssistantPage_ng_container_27_button_16_Template, 7, 2, "button", 51);
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngForOf", ctx_r0.activeJourneys());
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngForOf", ctx_r0.completedJourneys());
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngForOf", ctx_r0.scheduledPending());
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngForOf", ctx_r0.scheduledCompleted());
} }
function AiAssistantPage_section_28_button_3_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 57);
    i0.ɵɵlistener("click", function AiAssistantPage_section_28_button_3_Template_button_click_0_listener() { const chat_r11 = i0.ɵɵrestoreView(_r10).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectConversation(chat_r11)); });
    i0.ɵɵelementStart(1, "i", 54);
    i0.ɵɵelement(2, "img", 58);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "small");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "button", 59);
    i0.ɵɵlistener("click", function AiAssistantPage_section_28_button_3_Template_button_click_7_listener($event) { const chat_r11 = i0.ɵɵrestoreView(_r10).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.deleteConversation(chat_r11, $event)); });
    i0.ɵɵtext(8, " x ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const chat_r11 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(3, _c0, chat_r11.conversation_id === ctx_r0.currentConversationId()));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(chat_r11.title || "Untitled Chat");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.formatDate(chat_r11.create_date));
} }
function AiAssistantPage_section_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 50)(1, "h2");
    i0.ɵɵtext(2, "History");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, AiAssistantPage_section_28_button_3_Template, 9, 5, "button", 56);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngForOf", ctx_r0.conversations());
} }
function AiAssistantPage_div_30_section_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 72);
    i0.ɵɵelement(1, "img", 73);
    i0.ɵɵelementStart(2, "h2");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" Hey ", ctx_r0.session()?.username || "there", "! How I can assist you? ");
} }
function AiAssistantPage_div_30_article_6_p_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const message_r13 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", message_r13.content, " ");
} }
function AiAssistantPage_div_30_article_6_div_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 79);
    i0.ɵɵelement(1, "span");
    i0.ɵɵelementStart(2, "div")(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 80);
    i0.ɵɵelement(6, "i");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const message_r13 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.journeyStep() === 3 && message_r13.isloading ? "Generating recommendation..." : ctx_r0.titleCase(message_r13.state || "processing"));
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("width", message_r13.percent || 35, "%");
} }
function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_2_Template(rf, ctx) { if (rf & 1) {
    const _r14 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-raffle-auction-journey", 96);
    i0.ɵɵlistener("action", function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_2_Template_app_raffle_auction_journey_action_0_listener($event) { i0.ɵɵrestoreView(_r14); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.actionEvent($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("type", block_r15.type || "")("data", block_r15.data || i0.ɵɵpureFunction0(3, _c1))("busy", ctx_r0.isLoading());
} }
function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_3_Template(rf, ctx) { if (rf & 1) {
    const _r16 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-raffle-auction-journey", 96);
    i0.ɵɵlistener("action", function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_3_Template_app_raffle_auction_journey_action_0_listener($event) { i0.ɵɵrestoreView(_r16); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.actionEvent($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("type", block_r15.type || "")("data", block_r15.data || i0.ɵɵpureFunction0(3, _c1))("busy", ctx_r0.isLoading());
} }
function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_4_Template(rf, ctx) { if (rf & 1) {
    const _r17 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-raffle-auction-journey", 96);
    i0.ɵɵlistener("action", function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_4_Template_app_raffle_auction_journey_action_0_listener($event) { i0.ɵɵrestoreView(_r17); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.actionEvent($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("type", block_r15.type || "")("data", block_r15.data || i0.ɵɵpureFunction0(3, _c1))("busy", ctx_r0.isLoading());
} }
function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_5_Template(rf, ctx) { if (rf & 1) {
    const _r18 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-raffle-auction-journey", 96);
    i0.ɵɵlistener("action", function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_5_Template_app_raffle_auction_journey_action_0_listener($event) { i0.ɵɵrestoreView(_r18); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.actionEvent($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("type", block_r15.type || "")("data", block_r15.data || i0.ɵɵpureFunction0(3, _c1))("busy", ctx_r0.isLoading());
} }
function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_6_Template(rf, ctx) { if (rf & 1) {
    const _r19 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-raffle-auction-journey", 96);
    i0.ɵɵlistener("action", function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_6_Template_app_raffle_auction_journey_action_0_listener($event) { i0.ɵɵrestoreView(_r19); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.actionEvent($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("type", block_r15.type || "")("data", block_r15.data || i0.ɵɵpureFunction0(3, _c1))("busy", ctx_r0.isLoading());
} }
function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_7_Template(rf, ctx) { if (rf & 1) {
    const _r20 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-raffle-auction-journey", 96);
    i0.ɵɵlistener("action", function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_7_Template_app_raffle_auction_journey_action_0_listener($event) { i0.ɵɵrestoreView(_r20); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.actionEvent($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("type", block_r15.type || "")("data", block_r15.data || i0.ɵɵpureFunction0(3, _c1))("busy", ctx_r0.isLoading());
} }
function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_8_Template(rf, ctx) { if (rf & 1) {
    const _r21 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-raffle-auction-journey", 96);
    i0.ɵɵlistener("action", function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_8_Template_app_raffle_auction_journey_action_0_listener($event) { i0.ɵɵrestoreView(_r21); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.actionEvent($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("type", block_r15.type || "")("data", block_r15.data || i0.ɵɵpureFunction0(3, _c1))("busy", ctx_r0.isLoading());
} }
function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_9_Template(rf, ctx) { if (rf & 1) {
    const _r22 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-raffle-auction-journey", 96);
    i0.ɵɵlistener("action", function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_9_Template_app_raffle_auction_journey_action_0_listener($event) { i0.ɵɵrestoreView(_r22); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.actionEvent($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("type", block_r15.type || "")("data", block_r15.data || i0.ɵɵpureFunction0(3, _c1))("busy", ctx_r0.isLoading());
} }
function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_10_Template(rf, ctx) { if (rf & 1) {
    const _r23 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-raffle-auction-journey", 96);
    i0.ɵɵlistener("action", function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_10_Template_app_raffle_auction_journey_action_0_listener($event) { i0.ɵɵrestoreView(_r23); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.actionEvent($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("type", block_r15.type || "")("data", block_r15.data || i0.ɵɵpureFunction0(3, _c1))("busy", ctx_r0.isLoading());
} }
function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_11_Template(rf, ctx) { if (rf & 1) {
    const _r24 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-raffle-auction-journey", 96);
    i0.ɵɵlistener("action", function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_11_Template_app_raffle_auction_journey_action_0_listener($event) { i0.ɵɵrestoreView(_r24); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.actionEvent($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("type", block_r15.type || "")("data", block_r15.data || i0.ɵɵpureFunction0(3, _c1))("busy", ctx_r0.isLoading());
} }
function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_12_Template(rf, ctx) { if (rf & 1) {
    const _r25 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-raffle-auction-journey", 96);
    i0.ɵɵlistener("action", function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_12_Template_app_raffle_auction_journey_action_0_listener($event) { i0.ɵɵrestoreView(_r25); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.actionEvent($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("type", block_r15.type || "")("data", block_r15.data || i0.ɵɵpureFunction0(3, _c1))("busy", ctx_r0.isLoading());
} }
function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_13_Template(rf, ctx) { if (rf & 1) {
    const _r26 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-raffle-auction-journey", 96);
    i0.ɵɵlistener("action", function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_13_Template_app_raffle_auction_journey_action_0_listener($event) { i0.ɵɵrestoreView(_r26); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.actionEvent($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("type", block_r15.type || "")("data", block_r15.data || i0.ɵɵpureFunction0(3, _c1))("busy", ctx_r0.isLoading());
} }
function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_14_Template(rf, ctx) { if (rf & 1) {
    const _r27 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-raffle-auction-journey", 96);
    i0.ɵɵlistener("action", function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_14_Template_app_raffle_auction_journey_action_0_listener($event) { i0.ɵɵrestoreView(_r27); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.actionEvent($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("type", block_r15.type || "")("data", block_r15.data || i0.ɵɵpureFunction0(3, _c1))("busy", ctx_r0.isLoading());
} }
function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_15_Template(rf, ctx) { if (rf & 1) {
    const _r28 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-raffle-auction-journey", 96);
    i0.ɵɵlistener("action", function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_15_Template_app_raffle_auction_journey_action_0_listener($event) { i0.ɵɵrestoreView(_r28); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.actionEvent($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("type", block_r15.type || "")("data", block_r15.data || i0.ɵɵpureFunction0(3, _c1))("busy", ctx_r0.isLoading());
} }
function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_16_Template(rf, ctx) { if (rf & 1) {
    const _r29 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-raffle-auction-journey", 96);
    i0.ɵɵlistener("action", function AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_16_Template_app_raffle_auction_journey_action_0_listener($event) { i0.ɵɵrestoreView(_r29); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.actionEvent($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("type", block_r15.type || "")("data", block_r15.data || i0.ɵɵpureFunction0(3, _c1))("busy", ctx_r0.isLoading());
} }
function AiAssistantPage_div_30_article_6_ng_container_6_p_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 97);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.blockText(block_r15), " ");
} }
function AiAssistantPage_div_30_article_6_ng_container_6_p_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 97);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.blockDataText(block_r15, "message"), " ");
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_19_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 98);
    i0.ɵɵtemplate(1, AiAssistantPage_div_30_article_6_ng_container_6_section_19_ng_container_1_Template, 1, 0, "ng-container", 99);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵnextContext(3);
    const campaignRecommendationTemplate_r30 = i0.ɵɵreference(50);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngTemplateOutlet", campaignRecommendationTemplate_r30)("ngTemplateOutletContext", i0.ɵɵpureFunction1(2, _c2, block_r15.data));
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_20_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 100);
    i0.ɵɵtemplate(1, AiAssistantPage_div_30_article_6_ng_container_6_section_20_ng_container_1_Template, 1, 0, "ng-container", 99);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵnextContext(3);
    const outreachRecommendationTemplate_r31 = i0.ɵɵreference(46);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngTemplateOutlet", outreachRecommendationTemplate_r31)("ngTemplateOutletContext", i0.ɵɵpureFunction1(2, _c2, block_r15.data));
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_21_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 98);
    i0.ɵɵtemplate(1, AiAssistantPage_div_30_article_6_ng_container_6_section_21_ng_container_1_Template, 1, 0, "ng-container", 99);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵnextContext(3);
    const draftTemplate_r32 = i0.ɵɵreference(69);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngTemplateOutlet", draftTemplate_r32)("ngTemplateOutletContext", i0.ɵɵpureFunction1(2, _c2, block_r15.data));
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_22_Template(rf, ctx) { if (rf & 1) {
    const _r33 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 101)(1, "app-campaign-published", 102);
    i0.ɵɵlistener("action", function AiAssistantPage_div_30_article_6_ng_container_6_section_22_Template_app_campaign_published_action_1_listener($event) { i0.ɵɵrestoreView(_r33); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.actionEvent($event)); });
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("data", block_r15.data || i0.ɵɵpureFunction0(3, _c1))("actions", ctx_r0.actions(block_r15.data))("busy", ctx_r0.isLoading());
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_23_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 98);
    i0.ɵɵtemplate(1, AiAssistantPage_div_30_article_6_ng_container_6_section_23_ng_container_1_Template, 1, 0, "ng-container", 99);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵnextContext(3);
    const eventTemplate_r34 = i0.ɵɵreference(71);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngTemplateOutlet", eventTemplate_r34)("ngTemplateOutletContext", i0.ɵɵpureFunction1(2, _c3, block_r15.data));
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_24_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 98);
    i0.ɵɵtemplate(1, AiAssistantPage_div_30_article_6_ng_container_6_section_24_ng_container_1_Template, 1, 0, "ng-container", 99);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵnextContext(3);
    const eventTemplate_r34 = i0.ɵɵreference(71);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngTemplateOutlet", eventTemplate_r34)("ngTemplateOutletContext", i0.ɵɵpureFunction1(2, _c4, block_r15.data));
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_25_Template(rf, ctx) { if (rf & 1) {
    const _r35 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 103)(1, "app-campaign-published", 104);
    i0.ɵɵlistener("action", function AiAssistantPage_div_30_article_6_ng_container_6_section_25_Template_app_campaign_published_action_1_listener($event) { i0.ɵɵrestoreView(_r35); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.actionEvent($event)); });
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("data", block_r15.data || i0.ɵɵpureFunction0(3, _c1))("actions", ctx_r0.actions(block_r15.data))("busy", ctx_r0.isLoading());
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_26_div_5_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r36 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 109);
    i0.ɵɵlistener("click", function AiAssistantPage_div_30_article_6_ng_container_6_section_26_div_5_button_1_Template_button_click_0_listener() { const action_r37 = i0.ɵɵrestoreView(_r36).$implicit; const ctx_r0 = i0.ɵɵnextContext(6); return i0.ɵɵresetView(ctx_r0.actionEvent(action_r37)); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const action_r37 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(6);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", action_r37["label"] || ctx_r0.eventActionLabel(action_r37), " ");
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_26_div_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 107);
    i0.ɵɵtemplate(1, AiAssistantPage_div_30_article_6_ng_container_6_section_26_div_5_button_1_Template, 2, 1, "button", 108);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext(2).$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.actions(block_r15.data));
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 105)(1, "strong");
    i0.ɵɵtext(2, "Event was not published");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(5, AiAssistantPage_div_30_article_6_ng_container_6_section_26_div_5_Template, 2, 1, "div", 106);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.blockDataText(block_r15, "message"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.actions(block_r15.data).length);
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_27_Template(rf, ctx) { if (rf & 1) {
    const _r38 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 110)(1, "app-outreach-assets", 111);
    i0.ɵɵlistener("schedule", function AiAssistantPage_div_30_article_6_ng_container_6_section_27_Template_app_outreach_assets_schedule_1_listener($event) { i0.ɵɵrestoreView(_r38); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.actionEvent($event)); });
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("data", block_r15.data || i0.ɵɵpureFunction0(4, _c1))("campaign", ctx_r0.outreachCampaignSummary(block_r15.data))("scheduled", ctx_r0.outreachAssetsScheduled(block_r15.data))("busy", ctx_r0.isLoading());
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_28_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 112);
    i0.ɵɵtemplate(1, AiAssistantPage_div_30_article_6_ng_container_6_section_28_ng_container_1_Template, 1, 0, "ng-container", 99);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵnextContext(3);
    const outreachScheduleTemplate_r39 = i0.ɵɵreference(75);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngTemplateOutlet", outreachScheduleTemplate_r39)("ngTemplateOutletContext", i0.ɵɵpureFunction1(2, _c2, block_r15.data));
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_29_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_29_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 113);
    i0.ɵɵtemplate(1, AiAssistantPage_div_30_article_6_ng_container_6_section_29_ng_container_1_Template, 1, 0, "ng-container", 99);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵnextContext(3);
    const entityListTemplate_r40 = i0.ɵɵreference(77);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngTemplateOutlet", entityListTemplate_r40)("ngTemplateOutletContext", i0.ɵɵpureFunction1(2, _c5, block_r15.data));
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_30_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_30_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 113);
    i0.ɵɵtemplate(1, AiAssistantPage_div_30_article_6_ng_container_6_section_30_ng_container_1_Template, 1, 0, "ng-container", 99);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵnextContext(3);
    const entityListTemplate_r40 = i0.ɵɵreference(77);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngTemplateOutlet", entityListTemplate_r40)("ngTemplateOutletContext", i0.ɵɵpureFunction1(2, _c6, block_r15.data));
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_31_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_31_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 113);
    i0.ɵɵtemplate(1, AiAssistantPage_div_30_article_6_ng_container_6_section_31_ng_container_1_Template, 1, 0, "ng-container", 99);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵnextContext(3);
    const entityListTemplate_r40 = i0.ɵɵreference(77);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngTemplateOutlet", entityListTemplate_r40)("ngTemplateOutletContext", i0.ɵɵpureFunction1(2, _c7, block_r15.data));
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_32_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 113);
    i0.ɵɵtemplate(1, AiAssistantPage_div_30_article_6_ng_container_6_section_32_ng_container_1_Template, 1, 0, "ng-container", 99);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵnextContext(3);
    const entityListTemplate_r40 = i0.ɵɵreference(77);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngTemplateOutlet", entityListTemplate_r40)("ngTemplateOutletContext", i0.ɵɵpureFunction1(2, _c8, block_r15.data));
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_33_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 113);
    i0.ɵɵtemplate(1, AiAssistantPage_div_30_article_6_ng_container_6_section_33_ng_container_1_Template, 1, 0, "ng-container", 99);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵnextContext(3);
    const entityListTemplate_r40 = i0.ɵɵreference(77);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngTemplateOutlet", entityListTemplate_r40)("ngTemplateOutletContext", i0.ɵɵpureFunction1(2, _c9, block_r15.data));
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_34_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_34_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 113);
    i0.ɵɵtemplate(1, AiAssistantPage_div_30_article_6_ng_container_6_section_34_ng_container_1_Template, 1, 0, "ng-container", 99);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵnextContext(3);
    const entityListTemplate_r40 = i0.ɵɵreference(77);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngTemplateOutlet", entityListTemplate_r40)("ngTemplateOutletContext", i0.ɵɵpureFunction1(2, _c10, block_r15.data));
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_35_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_35_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 113);
    i0.ɵɵtemplate(1, AiAssistantPage_div_30_article_6_ng_container_6_section_35_ng_container_1_Template, 1, 0, "ng-container", 99);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵnextContext(3);
    const entityListTemplate_r40 = i0.ɵɵreference(77);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngTemplateOutlet", entityListTemplate_r40)("ngTemplateOutletContext", i0.ɵɵpureFunction1(2, _c11, block_r15.data));
} }
function AiAssistantPage_div_30_article_6_ng_container_6_div_36_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "div", 114);
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("innerHTML", ctx_r0.blockText(block_r15), i0.ɵɵsanitizeHtml);
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_37_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function AiAssistantPage_div_30_article_6_ng_container_6_section_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 113);
    i0.ɵɵtemplate(1, AiAssistantPage_div_30_article_6_ng_container_6_section_37_ng_container_1_Template, 1, 0, "ng-container", 99);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵnextContext(3);
    const entityListTemplate_r40 = i0.ɵɵreference(77);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngTemplateOutlet", entityListTemplate_r40)("ngTemplateOutletContext", i0.ɵɵpureFunction1(2, _c12, block_r15.data));
} }
function AiAssistantPage_div_30_article_6_ng_container_6_div_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 115);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.blockText(block_r15), " ");
} }
function AiAssistantPage_div_30_article_6_ng_container_6_div_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 116);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.blockText(block_r15), " ");
} }
function AiAssistantPage_div_30_article_6_ng_container_6_p_40_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 97);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const block_r15 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.blockText(block_r15), " ");
} }
function AiAssistantPage_div_30_article_6_ng_container_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0)(1, 81);
    i0.ɵɵtemplate(2, AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_2_Template, 1, 4, "app-raffle-auction-journey", 82)(3, AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_3_Template, 1, 4, "app-raffle-auction-journey", 82)(4, AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_4_Template, 1, 4, "app-raffle-auction-journey", 82)(5, AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_5_Template, 1, 4, "app-raffle-auction-journey", 82)(6, AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_6_Template, 1, 4, "app-raffle-auction-journey", 82)(7, AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_7_Template, 1, 4, "app-raffle-auction-journey", 82)(8, AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_8_Template, 1, 4, "app-raffle-auction-journey", 82)(9, AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_9_Template, 1, 4, "app-raffle-auction-journey", 82)(10, AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_10_Template, 1, 4, "app-raffle-auction-journey", 82)(11, AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_11_Template, 1, 4, "app-raffle-auction-journey", 82)(12, AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_12_Template, 1, 4, "app-raffle-auction-journey", 82)(13, AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_13_Template, 1, 4, "app-raffle-auction-journey", 82)(14, AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_14_Template, 1, 4, "app-raffle-auction-journey", 82)(15, AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_15_Template, 1, 4, "app-raffle-auction-journey", 82)(16, AiAssistantPage_div_30_article_6_ng_container_6_app_raffle_auction_journey_16_Template, 1, 4, "app-raffle-auction-journey", 82)(17, AiAssistantPage_div_30_article_6_ng_container_6_p_17_Template, 2, 1, "p", 83)(18, AiAssistantPage_div_30_article_6_ng_container_6_p_18_Template, 2, 1, "p", 83)(19, AiAssistantPage_div_30_article_6_ng_container_6_section_19_Template, 2, 4, "section", 84)(20, AiAssistantPage_div_30_article_6_ng_container_6_section_20_Template, 2, 4, "section", 85)(21, AiAssistantPage_div_30_article_6_ng_container_6_section_21_Template, 2, 4, "section", 84)(22, AiAssistantPage_div_30_article_6_ng_container_6_section_22_Template, 2, 4, "section", 86)(23, AiAssistantPage_div_30_article_6_ng_container_6_section_23_Template, 2, 4, "section", 84)(24, AiAssistantPage_div_30_article_6_ng_container_6_section_24_Template, 2, 4, "section", 84)(25, AiAssistantPage_div_30_article_6_ng_container_6_section_25_Template, 2, 4, "section", 87)(26, AiAssistantPage_div_30_article_6_ng_container_6_section_26_Template, 6, 2, "section", 88)(27, AiAssistantPage_div_30_article_6_ng_container_6_section_27_Template, 2, 5, "section", 89)(28, AiAssistantPage_div_30_article_6_ng_container_6_section_28_Template, 2, 4, "section", 90)(29, AiAssistantPage_div_30_article_6_ng_container_6_section_29_Template, 2, 4, "section", 91)(30, AiAssistantPage_div_30_article_6_ng_container_6_section_30_Template, 2, 4, "section", 91)(31, AiAssistantPage_div_30_article_6_ng_container_6_section_31_Template, 2, 4, "section", 91)(32, AiAssistantPage_div_30_article_6_ng_container_6_section_32_Template, 2, 4, "section", 91)(33, AiAssistantPage_div_30_article_6_ng_container_6_section_33_Template, 2, 4, "section", 91)(34, AiAssistantPage_div_30_article_6_ng_container_6_section_34_Template, 2, 4, "section", 91)(35, AiAssistantPage_div_30_article_6_ng_container_6_section_35_Template, 2, 4, "section", 91)(36, AiAssistantPage_div_30_article_6_ng_container_6_div_36_Template, 1, 1, "div", 92)(37, AiAssistantPage_div_30_article_6_ng_container_6_section_37_Template, 2, 4, "section", 91)(38, AiAssistantPage_div_30_article_6_ng_container_6_div_38_Template, 2, 1, "div", 93)(39, AiAssistantPage_div_30_article_6_ng_container_6_div_39_Template, 2, 1, "div", 94)(40, AiAssistantPage_div_30_article_6_ng_container_6_p_40_Template, 2, 1, "p", 95);
    i0.ɵɵelementContainerEnd()();
} if (rf & 2) {
    const block_r15 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitch", block_r15.type);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "workshop_recommendation");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "workshop_draft");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "workshop_draft_review");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "workshop_draft_created");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "workshop_recommendation_failed");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "raffle_recommendation");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "raffle_draft");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "raffle_draft_review");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "raffle_draft_created");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "raffle_recommendation_failed");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "auction_recommendation");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "auction_draft");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "auction_draft_review");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "auction_draft_created");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "auction_recommendation_failed");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "text");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "journey_question");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "campaign_recommendation");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "outreach_recommendation");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "campaign_draft_review");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "campaign_publish_success");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "event_recommendation");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "event_draft");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "event_publish_success");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "event_publish_failed");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "outreach_assets");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "outreach_schedule");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "campaign_list");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "event_list");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "store_list");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "raffle_list");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "auction_list");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "class_list");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "web_search_results");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "markdown");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "detail_view");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "status");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngSwitchCase", "error");
} }
function AiAssistantPage_div_30_article_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 74)(1, "div", 75);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 76);
    i0.ɵɵtemplate(4, AiAssistantPage_div_30_article_6_p_4_Template, 2, 1, "p", 25)(5, AiAssistantPage_div_30_article_6_div_5_Template, 7, 3, "div", 77)(6, AiAssistantPage_div_30_article_6_ng_container_6_Template, 41, 39, "ng-container", 78);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const message_r13 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngClass", message_r13.role === "user" ? "user" : "assistant");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", message_r13.role === "user" ? "You" : "AI", " ");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", message_r13.content && !ctx_r0.normalizedBlocks(message_r13).length);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showProcessing(message_r13));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.normalizedBlocks(message_r13));
} }
function AiAssistantPage_div_30_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 60)(1, "button", 61);
    i0.ɵɵlistener("click", function AiAssistantPage_div_30_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r12); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.sidebarOpen.update(open => !open)); });
    i0.ɵɵelement(2, "i", 62);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 63, 8);
    i0.ɵɵtemplate(5, AiAssistantPage_div_30_section_5_Template, 4, 1, "section", 64)(6, AiAssistantPage_div_30_article_6_Template, 7, 5, "article", 65);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "form", 66);
    i0.ɵɵlistener("ngSubmit", function AiAssistantPage_div_30_Template_form_ngSubmit_7_listener() { i0.ɵɵrestoreView(_r12); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.sendMessage()); });
    i0.ɵɵelement(8, "ejs-textbox", 67);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(9, "button", 68);
    i0.ɵɵlistener("click", function AiAssistantPage_div_30_Template_button_click_9_listener() { i0.ɵɵrestoreView(_r12); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.toggleVoiceInput()); });
    i0.ɵɵelement(10, "i", 69);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "button", 70);
    i0.ɵɵelement(12, "i", 71);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("ai-conversation-empty", !ctx_r0.messages().length);
    i0.ɵɵadvance();
    i0.ɵɵattribute("aria-label", ctx_r0.sidebarOpen() ? "Collapse sidebar" : "Expand sidebar")("aria-expanded", ctx_r0.sidebarOpen());
    i0.ɵɵadvance();
    i0.ɵɵclassProp("bi-layout-sidebar", ctx_r0.sidebarOpen())("bi-layout-sidebar-reverse", !ctx_r0.sidebarOpen());
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", !ctx_r0.messages().length);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.visibleMessages());
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r0.chatForm);
    i0.ɵɵadvance();
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵclassProp("listening", ctx_r0.isListening());
    i0.ɵɵattribute("aria-pressed", ctx_r0.isListening())("aria-label", ctx_r0.isListening() ? "Stop voice input" : "Start voice input");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.isLoading() || ctx_r0.chatForm.controls.message.invalid);
} }
function AiAssistantPage_section_31_section_10_label_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label", 129);
    i0.ɵɵelement(1, "ejs-radiobutton", 130);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelement(2, "img", 131);
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const type_r41 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(5, _c0, ctx_r0.journeyForm.value["type"] === type_r41.value));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", type_r41.value)("label", type_r41.title);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", type_r41.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(type_r41.description);
} }
function AiAssistantPage_section_31_section_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 127);
    i0.ɵɵtemplate(1, AiAssistantPage_section_31_section_10_label_1_Template, 5, 7, "label", 128);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.journeyTypes);
} }
function AiAssistantPage_section_31_section_11_div_1_ejs_textbox_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "ejs-textbox", 141);
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const field_r42 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("formControlName", field_r42.name)("placeholder", field_r42.label || field_r42.name);
    i0.ɵɵcontrol();
} }
function AiAssistantPage_section_31_section_11_div_1_ejs_textbox_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "ejs-textbox", 142);
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const field_r42 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("formControlName", field_r42.name)("placeholder", field_r42.label || field_r42.name);
    i0.ɵɵcontrol();
} }
function AiAssistantPage_section_31_section_11_div_1_ejs_numerictextbox_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "ejs-numerictextbox", 143);
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const field_r42 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("formControlName", field_r42.name)("min", ctx_r0.numberValidation(field_r42, "min"))("max", ctx_r0.numberValidation(field_r42, "max"));
    i0.ɵɵcontrol();
} }
function AiAssistantPage_section_31_section_11_div_1_ejs_datepicker_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "ejs-datepicker", 144);
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const field_r42 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("formControlName", field_r42.name)("strictMode", true);
    i0.ɵɵcontrol();
} }
function AiAssistantPage_section_31_section_11_div_1_ejs_dropdownlist_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "ejs-dropdownlist", 145);
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const field_r42 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("formControlName", field_r42.name)("dataSource", field_r42.options || i0.ɵɵpureFunction0(4, _c14))("fields", ctx_r0.optionFields)("placeholder", field_r42.label || field_r42.name);
    i0.ɵɵcontrol();
} }
function AiAssistantPage_section_31_section_11_div_1_div_8_p_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 148);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const field_r42 = i0.ɵɵnextContext(2).$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.fieldError(field_r42), " ");
} }
function AiAssistantPage_section_31_section_11_div_1_div_8_span_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 149);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const field_r42 = i0.ɵɵnextContext(2).$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵclassProp("invalid", ctx_r0.characterCount(field_r42) < ctx_r0.minimumCharacters(field_r42));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2(" ", ctx_r0.characterCount(field_r42), " / ", ctx_r0.minimumCharacters(field_r42), " minimum ");
} }
function AiAssistantPage_section_31_section_11_div_1_div_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 146);
    i0.ɵɵtemplate(1, AiAssistantPage_section_31_section_11_div_1_div_8_p_1_Template, 2, 1, "p", 46)(2, AiAssistantPage_section_31_section_11_div_1_div_8_span_2_Template, 2, 4, "span", 147);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const field_r42 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.fieldError(field_r42));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.minimumCharacters(field_r42));
} }
function AiAssistantPage_section_31_section_11_div_1_p_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 148);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const field_r42 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.fieldError(field_r42), " ");
} }
function AiAssistantPage_section_31_section_11_div_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 134)(1, "label");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, AiAssistantPage_section_31_section_11_div_1_ejs_textbox_3_Template, 1, 2, "ejs-textbox", 135)(4, AiAssistantPage_section_31_section_11_div_1_ejs_textbox_4_Template, 1, 2, "ejs-textbox", 136)(5, AiAssistantPage_section_31_section_11_div_1_ejs_numerictextbox_5_Template, 1, 3, "ejs-numerictextbox", 137)(6, AiAssistantPage_section_31_section_11_div_1_ejs_datepicker_6_Template, 1, 2, "ejs-datepicker", 138)(7, AiAssistantPage_section_31_section_11_div_1_ejs_dropdownlist_7_Template, 1, 5, "ejs-dropdownlist", 139)(8, AiAssistantPage_section_31_section_11_div_1_div_8_Template, 3, 2, "div", 140)(9, AiAssistantPage_section_31_section_11_div_1_p_9_Template, 2, 1, "p", 46);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const field_r42 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵclassProp("platform-purpose-editor", i0.ɵɵpureFunction0(12, _c13).includes(field_r42.name))("ai-field-paragraph", ctx_r0.fieldType(field_r42) === "textarea");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(field_r42.label || ctx_r0.titleCase(field_r42.name));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.fieldType(field_r42) === "text");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.fieldType(field_r42) === "textarea");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.fieldType(field_r42) === "currency");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.fieldType(field_r42) === "date");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.fieldType(field_r42) === "select");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.fieldType(field_r42) === "textarea");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.fieldType(field_r42) !== "textarea" && ctx_r0.fieldError(field_r42));
} }
function AiAssistantPage_section_31_section_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 132);
    i0.ɵɵtemplate(1, AiAssistantPage_section_31_section_11_div_1_Template, 10, 13, "div", 133);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.journeyFields());
} }
function AiAssistantPage_section_31_button_13_Template(rf, ctx) { if (rf & 1) {
    const _r43 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 150);
    i0.ɵɵlistener("click", function AiAssistantPage_section_31_button_13_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r43); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.previousStep()); });
    i0.ɵɵtext(1, " Back ");
    i0.ɵɵelementEnd();
} }
function AiAssistantPage_section_31_button_14_Template(rf, ctx) { if (rf & 1) {
    const _r44 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 151);
    i0.ɵɵlistener("click", function AiAssistantPage_section_31_button_14_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r44); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.nextStep()); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r0.isLoading());
    i0.ɵɵattribute("aria-busy", ctx_r0.isLoading());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.isLoading() ? "Please wait..." : ctx_r0.journeyStep() === 1 ? "Next" : "Start Recommendation", " ");
} }
function AiAssistantPage_section_31_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 117)(1, "div", 118)(2, "div")(3, "p", 119);
    i0.ɵɵtext(4, "Journey");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2");
    i0.ɵɵtext(6, "Start Your Fundraising Journey");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "span", 120);
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "form", 121);
    i0.ɵɵtemplate(10, AiAssistantPage_section_31_section_10_Template, 2, 1, "section", 122)(11, AiAssistantPage_section_31_section_11_Template, 2, 1, "section", 123);
    i0.ɵɵelementStart(12, "div", 124);
    i0.ɵɵtemplate(13, AiAssistantPage_section_31_button_13_Template, 2, 0, "button", 125)(14, AiAssistantPage_section_31_button_14_Template, 2, 3, "button", 126);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate1("Step ", ctx_r0.journeyStep() === 1 ? 1 : 2, " / 2");
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r0.journeyForm);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.journeyStep() === 1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.journeyStep() === 2);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.journeyStep() > 1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.journeyStep() < 3);
} }
function AiAssistantPage_section_32_Template(rf, ctx) { if (rf & 1) {
    const _r45 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 152)(1, "div", 118)(2, "div")(3, "p", 119);
    i0.ɵɵtext(4, "Outreach");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2");
    i0.ɵɵtext(6, "Performance Overview");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(7, "form", 153);
    i0.ɵɵlistener("ngSubmit", function AiAssistantPage_section_32_Template_form_ngSubmit_7_listener() { i0.ɵɵrestoreView(_r45); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.loadPerformance()); });
    i0.ɵɵelementStart(8, "label");
    i0.ɵɵtext(9, "Completed Task");
    i0.ɵɵelement(10, "ejs-dropdownlist", 154);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "button", 155);
    i0.ɵɵtext(12, " View Performance ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "div", 156)(14, "div")(15, "span");
    i0.ɵɵtext(16, "Opened");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "strong");
    i0.ɵɵtext(18);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "small");
    i0.ɵɵtext(20);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(21, "div")(22, "span");
    i0.ɵɵtext(23, "Clicked");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "strong");
    i0.ɵɵtext(25);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "small");
    i0.ɵɵtext(27);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(28, "div")(29, "span");
    i0.ɵɵtext(30, "Converted");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(31, "strong");
    i0.ɵɵtext(32);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(33, "small");
    i0.ɵɵtext(34);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("formGroup", ctx_r0.performanceForm);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.completedAssets())("fields", ctx_r0.assetFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(ctx_r0.performance().opened);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", ctx_r0.performance().openRate, "%");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r0.performance().clicked);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", ctx_r0.performance().clickRate, "%");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r0.performance().converted);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.money(ctx_r0.performance().amount));
} }
function AiAssistantPage_button_41_Template(rf, ctx) { if (rf & 1) {
    const _r46 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 157);
    i0.ɵɵlistener("click", function AiAssistantPage_button_41_Template_button_click_0_listener() { const chat_r47 = i0.ɵɵrestoreView(_r46).$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectConversationFromSearch(chat_r47)); });
    i0.ɵɵelement(1, "span", 158);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const chat_r47 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(chat_r47.title || "Untitled Chat");
} }
function AiAssistantPage_p_42_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 159);
    i0.ɵɵtext(1, " No chats found. ");
    i0.ɵɵelementEnd();
} }
function AiAssistantPage_form_44_label_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Event Name");
    i0.ɵɵelement(2, "ejs-textbox", 43);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵcontrol();
} }
function AiAssistantPage_form_44_label_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1);
    i0.ɵɵelement(2, "ejs-textbox", 43);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", ctx_r0.eventEditKind() === "ticket" ? "Ticket" : "Sponsorship", " Name");
    i0.ɵɵadvance();
    i0.ɵɵcontrol();
} }
function AiAssistantPage_form_44_label_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Fundraising Goal");
    i0.ɵɵelement(2, "ejs-numerictextbox", 166);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("min", 1)("step", 0.01)("decimals", 2);
    i0.ɵɵcontrol();
} }
function AiAssistantPage_form_44_label_11_Template(rf, ctx) { if (rf & 1) {
    const _r49 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Event Date");
    i0.ɵɵelementStart(2, "ejs-datetimepicker", 167);
    i0.ɵɵlistener("change", function AiAssistantPage_form_44_label_11_Template_ejs_datetimepicker_change_2_listener($event) { i0.ɵɵrestoreView(_r49); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.eventEditForm.controls["event_date"].setValue(ctx_r0.dateTimeLocalValue($event.value))); });
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("value", ctx_r0.eventEditorDate());
} }
function AiAssistantPage_form_44_label_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label", 161);
    i0.ɵɵtext(1, "Location");
    i0.ɵɵelement(2, "ejs-textbox", 168);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵcontrol();
} }
function AiAssistantPage_form_44_label_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Price");
    i0.ɵɵelement(2, "ejs-numerictextbox", 169);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("min", 1)("step", 0.01)("decimals", 2);
    i0.ɵɵcontrol();
} }
function AiAssistantPage_form_44_label_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Attendees");
    i0.ɵɵelement(2, "ejs-numerictextbox", 170);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("min", 1)("step", 1)("decimals", 0);
    i0.ɵɵcontrol();
} }
function AiAssistantPage_form_44_label_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Type");
    i0.ɵɵelement(2, "ejs-dropdownlist", 171);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", i0.ɵɵpureFunction2(4, _c17, i0.ɵɵpureFunction0(2, _c15), i0.ɵɵpureFunction0(3, _c16)))("fields", i0.ɵɵpureFunction0(7, _c18));
    i0.ɵɵcontrol();
} }
function AiAssistantPage_form_44_label_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Quantity");
    i0.ɵɵelement(2, "ejs-numerictextbox", 172);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("min", 1)("step", 1)("decimals", 0);
    i0.ɵɵcontrol();
} }
function AiAssistantPage_form_44_label_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label", 161);
    i0.ɵɵtext(1, "Benefits");
    i0.ɵɵelement(2, "ejs-textbox", 173);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵcontrol();
} }
function AiAssistantPage_form_44_p_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 174);
    i0.ɵɵtext(1, " Complete all required fields with valid values. ");
    i0.ɵɵelementEnd();
} }
function AiAssistantPage_form_44_Template(rf, ctx) { if (rf & 1) {
    const _r48 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 42);
    i0.ɵɵlistener("ngSubmit", function AiAssistantPage_form_44_Template_form_ngSubmit_0_listener($event) { return $event.preventDefault(); });
    i0.ɵɵelementStart(1, "header")(2, "h2");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "div", 160);
    i0.ɵɵtemplate(5, AiAssistantPage_form_44_label_5_Template, 3, 0, "label", 25)(6, AiAssistantPage_form_44_label_6_Template, 3, 1, "label", 25);
    i0.ɵɵelementStart(7, "label", 161);
    i0.ɵɵtext(8, "Description");
    i0.ɵɵelement(9, "ejs-textbox", 44);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(10, AiAssistantPage_form_44_label_10_Template, 3, 3, "label", 25)(11, AiAssistantPage_form_44_label_11_Template, 3, 1, "label", 25)(12, AiAssistantPage_form_44_label_12_Template, 3, 0, "label", 162)(13, AiAssistantPage_form_44_label_13_Template, 3, 3, "label", 25)(14, AiAssistantPage_form_44_label_14_Template, 3, 3, "label", 25)(15, AiAssistantPage_form_44_label_15_Template, 3, 8, "label", 25)(16, AiAssistantPage_form_44_label_16_Template, 3, 3, "label", 25)(17, AiAssistantPage_form_44_label_17_Template, 3, 1, "label", 162);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(18, AiAssistantPage_form_44_p_18_Template, 2, 0, "p", 163);
    i0.ɵɵelementStart(19, "footer")(20, "button", 164);
    i0.ɵɵlistener("click", function AiAssistantPage_form_44_Template_button_click_20_listener() { i0.ɵɵrestoreView(_r48); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.saveEventEditor()); });
    i0.ɵɵtext(21, " Done Editing");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "button", 165);
    i0.ɵɵlistener("click", function AiAssistantPage_form_44_Template_button_click_22_listener() { i0.ɵɵrestoreView(_r48); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.closeEventEditor()); });
    i0.ɵɵtext(23, " Cancel ");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("formGroup", ctx_r0.eventEditForm);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("Edit ", ctx_r0.titleCase(ctx_r0.eventEditKind()));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.eventEditKind() === "event");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.eventEditKind() !== "event");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.eventEditKind() === "event");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.eventEditKind() === "event");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.eventEditKind() === "event");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.eventEditKind() !== "event");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.eventEditKind() === "ticket");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.eventEditKind() === "ticket");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.eventEditKind() === "sponsorship");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.eventEditKind() === "sponsorship");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.eventEditForm.invalid && ctx_r0.eventEditForm.touched);
} }
function AiAssistantPage_ng_template_45_article_0_p_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 200);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const outreach_r51 = i0.ɵɵnextContext().ngIf;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", outreach_r51["recommendation"], " ");
} }
function AiAssistantPage_ng_template_45_article_0_section_14_aside_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "aside");
    i0.ɵɵelement(1, "i", 203);
    i0.ɵɵelementStart(2, "div");
    i0.ɵɵtext(3, " Campaign Goal");
    i0.ɵɵelementStart(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵpipe(6, "currency");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const campaign_r53 = i0.ɵɵnextContext().ngIf;
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(6, 1, campaign_r53["goal_amount"]));
} }
function AiAssistantPage_ng_template_45_article_0_section_14_Template(rf, ctx) { if (rf & 1) {
    const _r52 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 201)(1, "img", 202);
    i0.ɵɵlistener("error", function AiAssistantPage_ng_template_45_article_0_section_14_Template_img_error_1_listener($event) { i0.ɵɵrestoreView(_r52); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.campaignDrawingFallback($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "div")(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h3");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(9, AiAssistantPage_ng_template_45_article_0_section_14_aside_9_Template, 7, 3, "aside", 25);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const campaign_r53 = ctx.ngIf;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", ctx_r0.campaignDrawing(campaign_r53), i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.titleCase(campaign_r53["resource_type"] || "campaign"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", campaign_r53["name"] || campaign_r53["resource_name"] || campaign_r53["purpose"] || campaign_r53["fundraising_purpose"] || "Outreach", " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", campaign_r53["headline"] || campaign_r53["tagline"] || campaign_r53["purpose"], " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", campaign_r53["goal_amount"] > 0);
} }
function AiAssistantPage_ng_template_45_article_0_label_22_Template(rf, ctx) { if (rf & 1) {
    const _r54 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label", 204)(1, "ejs-switch", 205);
    i0.ɵɵlistener("change", function AiAssistantPage_ng_template_45_article_0_label_22_Template_ejs_switch_change_1_listener($event) { i0.ɵɵrestoreView(_r54); const outreach_r51 = i0.ɵɵnextContext().ngIf; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectOutreachGroups(ctx_r0.arrayData(outreach_r51["donor_groups"]), $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "span")(3, "b");
    i0.ɵɵtext(4, "Select All");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "small");
    i0.ɵɵtext(6, "Include all donor groups");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const outreach_r51 = i0.ɵɵnextContext().ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("checked", ctx_r0.allOutreachGroupsSelected(ctx_r0.arrayData(outreach_r51["donor_groups"])))("disabled", ctx_r0.isLoading());
} }
function AiAssistantPage_ng_template_45_article_0_label_23_em_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "em");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const group_r56 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", group_r56["estimated_recipient_count"], " donors");
} }
function AiAssistantPage_ng_template_45_article_0_label_23_Template(rf, ctx) { if (rf & 1) {
    const _r55 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label", 204)(1, "ejs-switch", 205);
    i0.ɵɵlistener("change", function AiAssistantPage_ng_template_45_article_0_label_23_Template_ejs_switch_change_1_listener($event) { const group_r56 = i0.ɵɵrestoreView(_r55).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.selectOutreachGroups([group_r56], $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(4, AiAssistantPage_ng_template_45_article_0_label_23_em_4_Template, 2, 1, "em", 25);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const group_r56 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("checked", group_r56["selected"] === true)("disabled", ctx_r0.isLoading());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(group_r56["group_name"]);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", group_r56["estimated_recipient_count"] != null);
} }
function AiAssistantPage_ng_template_45_article_0_p_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, " No donor groups were included in this recommendation. ");
    i0.ɵɵelementEnd();
} }
function AiAssistantPage_ng_template_45_article_0_p_40_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, " No social posts are included in this recommendation. ");
    i0.ɵɵelementEnd();
} }
function AiAssistantPage_ng_template_45_article_0_ng_container_41_label_4_Template(rf, ctx) { if (rf & 1) {
    const _r58 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label", 204)(1, "ejs-switch", 206);
    i0.ɵɵlistener("change", function AiAssistantPage_ng_template_45_article_0_ng_container_41_label_4_Template_ejs_switch_change_1_listener($event) { const platform_r59 = i0.ɵɵrestoreView(_r58).$implicit; const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.selectOutreachGroups([platform_r59], $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const platform_r59 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵproperty("checked", platform_r59["selected"] === true);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(platform_r59["platform"]);
} }
function AiAssistantPage_ng_template_45_article_0_ng_container_41_Template(rf, ctx) { if (rf & 1) {
    const _r57 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "label");
    i0.ɵɵtext(2, "Social posts");
    i0.ɵɵelementStart(3, "ejs-numerictextbox", 191);
    i0.ɵɵlistener("change", function AiAssistantPage_ng_template_45_article_0_ng_container_41_Template_ejs_numerictextbox_change_3_listener($event) { i0.ɵɵrestoreView(_r57); const outreach_r51 = i0.ɵɵnextContext().ngIf; return i0.ɵɵresetView(outreach_r51["social_post_count"] = $event.value); });
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(4, AiAssistantPage_ng_template_45_article_0_ng_container_41_label_4_Template, 4, 2, "label", 188);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const outreach_r51 = i0.ɵɵnextContext().ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("value", ctx_r0.numberValue(outreach_r51["social_post_count"]))("min", 0)("decimals", 0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.arrayData(outreach_r51["social_platforms"]));
} }
function AiAssistantPage_ng_template_45_article_0_button_49_Template(rf, ctx) { if (rf & 1) {
    const _r60 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 197);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_template_45_article_0_button_49_Template_button_click_0_listener() { const action_r61 = i0.ɵɵrestoreView(_r60).$implicit; const outreach_r51 = i0.ɵɵnextContext().ngIf; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.submitOutreachAction(action_r61, outreach_r51)); });
    i0.ɵɵelement(1, "i", 207);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const action_r61 = ctx.$implicit;
    const outreach_r51 = i0.ɵɵnextContext().ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r0.isLoading() || !!ctx_r0.outreachValidation(outreach_r51));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", action_r61["label"] || "Create Outreach Draft");
} }
function AiAssistantPage_ng_template_45_article_0_p_53_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 208);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const outreach_r51 = i0.ɵɵnextContext().ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.outreachValidation(outreach_r51), " ");
} }
function AiAssistantPage_ng_template_45_article_0_Template(rf, ctx) { if (rf & 1) {
    const _r50 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 176)(1, "header", 177)(2, "span");
    i0.ɵɵtext(3, "AI");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div")(5, "h2");
    i0.ɵɵtext(6, "Outreach Plan Recommendation");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8, " Here's the recommended outreach plan to help you reach more supporters and maximize your impact. ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "div", 178);
    i0.ɵɵelement(10, "i", 179)(11, "i", 180)(12, "i", 181);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(13, AiAssistantPage_ng_template_45_article_0_p_13_Template, 2, 1, "p", 182)(14, AiAssistantPage_ng_template_45_article_0_section_14_Template, 10, 5, "section", 183);
    i0.ɵɵelementStart(15, "div", 184)(16, "section", 185)(17, "h3");
    i0.ɵɵelement(18, "i", 186);
    i0.ɵɵtext(19, " Schedule CRM Email ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "p");
    i0.ɵɵtext(21, "Select the donor groups to include in your emails.");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(22, AiAssistantPage_ng_template_45_article_0_label_22_Template, 7, 2, "label", 187)(23, AiAssistantPage_ng_template_45_article_0_label_23_Template, 5, 4, "label", 188)(24, AiAssistantPage_ng_template_45_article_0_p_24_Template, 2, 0, "p", 25);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "section", 185)(26, "h3");
    i0.ɵɵelement(27, "i", 189);
    i0.ɵɵtext(28, " Plan Settings ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "div", 190)(30, "label");
    i0.ɵɵtext(31, "Duration (weeks)");
    i0.ɵɵelementStart(32, "ejs-numerictextbox", 191);
    i0.ɵɵlistener("change", function AiAssistantPage_ng_template_45_article_0_Template_ejs_numerictextbox_change_32_listener($event) { const outreach_r51 = i0.ɵɵrestoreView(_r50).ngIf; return i0.ɵɵresetView(outreach_r51["duration_weeks"] = $event.value); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(33, "label");
    i0.ɵɵtext(34, "CRM emails");
    i0.ɵɵelementStart(35, "ejs-numerictextbox", 191);
    i0.ɵɵlistener("change", function AiAssistantPage_ng_template_45_article_0_Template_ejs_numerictextbox_change_35_listener($event) { const outreach_r51 = i0.ɵɵrestoreView(_r50).ngIf; return i0.ɵɵresetView(outreach_r51["email_count"] = $event.value); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(36, "div", 192)(37, "h4");
    i0.ɵɵelement(38, "i", 193);
    i0.ɵɵtext(39);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(40, AiAssistantPage_ng_template_45_article_0_p_40_Template, 2, 0, "p", 25)(41, AiAssistantPage_ng_template_45_article_0_ng_container_41_Template, 5, 4, "ng-container", 25);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(42, "div", 192)(43, "h4");
    i0.ɵɵelement(44, "i", 194);
    i0.ɵɵtext(45, " SMS Text Messages ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(46, "p");
    i0.ɵɵtext(47);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(48, "div", 195);
    i0.ɵɵtemplate(49, AiAssistantPage_ng_template_45_article_0_button_49_Template, 3, 2, "button", 196);
    i0.ɵɵelementStart(50, "button", 197);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_template_45_article_0_Template_button_click_50_listener() { const outreach_r51 = i0.ɵɵrestoreView(_r50).ngIf; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.undoEventChanges(outreach_r51)); });
    i0.ɵɵelement(51, "i", 198);
    i0.ɵɵtext(52, " Undo Changes ");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(53, AiAssistantPage_ng_template_45_article_0_p_53_Template, 2, 1, "p", 199);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const outreach_r51 = ctx.ngIf;
    const data_r62 = i0.ɵɵnextContext().data;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(13);
    i0.ɵɵproperty("ngIf", outreach_r51["recommendation"]);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.outreachCampaignSummary(data_r62));
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("ngIf", ctx_r0.arrayData(outreach_r51["donor_groups"]).length);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.arrayData(outreach_r51["donor_groups"]));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r0.arrayData(outreach_r51["donor_groups"]).length);
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("value", ctx_r0.numberValue(outreach_r51["duration_weeks"]))("min", 1)("decimals", 0);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("value", ctx_r0.numberValue(outreach_r51["email_count"]))("min", 0)("decimals", 0);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.numberValue(outreach_r51["social_post_count"]) > 0 ? "Social Posting Included" : "Social Posting Not Included", " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.numberValue(outreach_r51["social_post_count"]) === 0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.numberValue(outreach_r51["social_post_count"]) > 0);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate1(" ", outreach_r51["sms_reason"] || "SMS scheduling details are not provided in this recommendation.", " ");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r0.outreachActions(data_r62));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.isLoading() || !ctx_r0.hasEventChanges(outreach_r51));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r0.outreachValidation(outreach_r51));
} }
function AiAssistantPage_ng_template_45_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, AiAssistantPage_ng_template_45_article_0_Template, 54, 18, "article", 175);
} if (rf & 2) {
    const data_r62 = ctx.data;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngIf", ctx_r0.outreachValues(data_r62));
} }
function AiAssistantPage_ng_template_47_p_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r63 = i0.ɵɵnextContext().data;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", data_r63?.["result"]?.recommendation || data_r63?.["recommendation"], " ");
} }
function AiAssistantPage_ng_template_47_div_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div")(1, "dt");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "dd");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const field_r64 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵclassProp("ai-field-wide", ctx_r0.displayValue(field_r64.value).length > 120);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.titleCase(field_r64.key));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.displayValue(field_r64.value));
} }
function AiAssistantPage_ng_template_47_div_8_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r65 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 109);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_template_47_div_8_button_1_Template_button_click_0_listener() { const action_r66 = i0.ɵɵrestoreView(_r65).$implicit; const data_r63 = i0.ɵɵnextContext(2).data; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.actionEvent(action_r66, data_r63?.["result"]?.donor_groups)); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const action_r66 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", action_r66["label"] || ctx_r0.titleCase(action_r66["action_type"]), " ");
} }
function AiAssistantPage_ng_template_47_div_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 107);
    i0.ɵɵtemplate(1, AiAssistantPage_ng_template_47_div_8_button_1_Template, 2, 1, "button", 108);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r63 = i0.ɵɵnextContext().data;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.actions(data_r63));
} }
function AiAssistantPage_ng_template_47_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 209)(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(5, AiAssistantPage_ng_template_47_p_5_Template, 2, 1, "p", 25);
    i0.ɵɵelementStart(6, "dl", 210);
    i0.ɵɵtemplate(7, AiAssistantPage_ng_template_47_div_7_Template, 5, 4, "div", 211);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(8, AiAssistantPage_ng_template_47_div_8_Template, 2, 1, "div", 106);
} if (rf & 2) {
    const data_r63 = ctx.data;
    const title_r67 = ctx.title;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(title_r67);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.titleCase(data_r63?.["state"] || data_r63?.["status"] || "ready"));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", data_r63?.["result"]?.recommendation || data_r63?.["recommendation"]);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r0.visibleData(data_r63?.["result"] || data_r63));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.actions(data_r63).length);
} }
function AiAssistantPage_ng_template_49_div_0_section_8_Template(rf, ctx) { if (rf & 1) {
    const _r69 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 235)(1, "label");
    i0.ɵɵtext(2, "Campaign Name");
    i0.ɵɵelementStart(3, "ejs-textbox", 167);
    i0.ɵɵlistener("change", function AiAssistantPage_ng_template_49_div_0_section_8_Template_ejs_textbox_change_3_listener($event) { i0.ɵɵrestoreView(_r69); const campaign_r70 = i0.ɵɵnextContext().ngIf; return i0.ɵɵresetView(campaign_r70["name"] = $event.value); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "label");
    i0.ɵɵtext(5, "Headline");
    i0.ɵɵelementStart(6, "ejs-textbox", 167);
    i0.ɵɵlistener("change", function AiAssistantPage_ng_template_49_div_0_section_8_Template_ejs_textbox_change_6_listener($event) { i0.ɵɵrestoreView(_r69); const campaign_r70 = i0.ɵɵnextContext().ngIf; campaign_r70["headline"] = $event.value; return i0.ɵɵresetView(campaign_r70["tagline"] = $event.value); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "label");
    i0.ɵɵtext(8, "Story");
    i0.ɵɵelementStart(9, "ejs-textbox", 236);
    i0.ɵɵlistener("change", function AiAssistantPage_ng_template_49_div_0_section_8_Template_ejs_textbox_change_9_listener($event) { i0.ɵɵrestoreView(_r69); const campaign_r70 = i0.ɵɵnextContext().ngIf; campaign_r70["story"] = $event.value; return i0.ɵɵresetView(campaign_r70["description"] = $event.value); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "label");
    i0.ɵɵtext(11, "Fundraising Goal");
    i0.ɵɵelementStart(12, "ejs-numerictextbox", 237);
    i0.ɵɵlistener("change", function AiAssistantPage_ng_template_49_div_0_section_8_Template_ejs_numerictextbox_change_12_listener($event) { i0.ɵɵrestoreView(_r69); const campaign_r70 = i0.ɵɵnextContext().ngIf; return i0.ɵɵresetView(campaign_r70["goal_amount"] = $event.value); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "label");
    i0.ɵɵtext(14, "End Date");
    i0.ɵɵelementStart(15, "ejs-datepicker", 238);
    i0.ɵɵlistener("change", function AiAssistantPage_ng_template_49_div_0_section_8_Template_ejs_datepicker_change_15_listener($event) { i0.ɵɵrestoreView(_r69); const campaign_r70 = i0.ɵɵnextContext().ngIf; campaign_r70["end_date"] = $event.value; return i0.ɵɵresetView(campaign_r70["deadline"] = $event.value); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "ejs-checkbox", 239);
    i0.ɵɵlistener("change", function AiAssistantPage_ng_template_49_div_0_section_8_Template_ejs_checkbox_change_16_listener($event) { i0.ɵɵrestoreView(_r69); const campaign_r70 = i0.ɵɵnextContext().ngIf; return i0.ɵɵresetView(campaign_r70["is_open_ended"] = $event.checked); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "div", 240)(18, "button", 241);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_template_49_div_0_section_8_Template_button_click_18_listener() { i0.ɵɵrestoreView(_r69); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.campaignEditing.set(false)); });
    i0.ɵɵtext(19, " Done Editing ");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const campaign_r70 = i0.ɵɵnextContext().ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("value", campaign_r70["name"]);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("value", campaign_r70["headline"] || campaign_r70["tagline"]);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("multiline", true)("value", campaign_r70["story"] || campaign_r70["description"]);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("value", ctx_r0.numberValue(campaign_r70["goal_amount"]))("min", 1);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("value", ctx_r0.campaignEndDate(campaign_r70))("strictMode", true);
    i0.ɵɵadvance();
    i0.ɵɵproperty("checked", campaign_r70["is_open_ended"] === true);
} }
function AiAssistantPage_ng_template_49_div_0_p_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 148);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const campaign_r70 = i0.ɵɵnextContext().ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.campaignValidation(campaign_r70), " ");
} }
function AiAssistantPage_ng_template_49_div_0_h3_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h3");
    i0.ɵɵtext(1, "Campaign Draft Review");
    i0.ɵɵelementEnd();
} }
function AiAssistantPage_ng_template_49_div_0_p_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const campaign_r70 = i0.ɵɵnextContext().ngIf;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", campaign_r70["tagline"] || campaign_r70["headline"], " ");
} }
function AiAssistantPage_ng_template_49_div_0_p_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const campaign_r70 = i0.ɵɵnextContext().ngIf;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", campaign_r70["recommendation"] || campaign_r70["description"], " ");
} }
function AiAssistantPage_ng_template_49_div_0_section_52_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 242)(1, "header")(2, "span", 54);
    i0.ɵɵelement(3, "i", 243);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "h4");
    i0.ɵɵtext(5, "Campaign Story");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "p");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const campaign_r70 = i0.ɵɵnextContext().ngIf;
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(campaign_r70["story"] || campaign_r70["description"]);
} }
function AiAssistantPage_ng_template_49_div_0_p_53_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const campaign_r70 = i0.ɵɵnextContext().ngIf;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", campaign_r70["review_prompt"], " ");
} }
function AiAssistantPage_ng_template_49_div_0_ng_container_55_section_1_small_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 248);
    i0.ɵɵtext(1, "AI Recommended");
    i0.ɵɵelementEnd();
} }
function AiAssistantPage_ng_template_49_div_0_ng_container_55_section_1_article_10_strong_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "strong");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const tier_r72 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(tier_r72["name"] || tier_r72["title"]);
} }
function AiAssistantPage_ng_template_49_div_0_ng_container_55_section_1_article_10_span_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "/ month");
    i0.ɵɵelementEnd();
} }
function AiAssistantPage_ng_template_49_div_0_ng_container_55_section_1_article_10_Template(rf, ctx) { if (rf & 1) {
    const _r71 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 249)(1, "span", 250);
    i0.ɵɵelement(2, "i", 251);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 252);
    i0.ɵɵtemplate(4, AiAssistantPage_ng_template_49_div_0_ng_container_55_section_1_article_10_strong_4_Template, 2, 1, "strong", 25);
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "div", 253)(8, "strong");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(10, AiAssistantPage_ng_template_49_div_0_ng_container_55_section_1_article_10_span_10_Template, 2, 0, "span", 25);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div", 254)(12, "button", 255);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_template_49_div_0_ng_container_55_section_1_article_10_Template_button_click_12_listener() { const tier_r72 = i0.ɵɵrestoreView(_r71).$implicit; const campaign_r70 = i0.ɵɵnextContext(3).ngIf; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.openCampaignTier(campaign_r70, tier_r72)); });
    i0.ɵɵelement(13, "i", 256);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "button", 257);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_template_49_div_0_ng_container_55_section_1_article_10_Template_button_click_14_listener() { const tier_r72 = i0.ɵɵrestoreView(_r71).$implicit; const campaign_r70 = i0.ɵɵnextContext(3).ngIf; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.deleteCampaignTier(campaign_r70, tier_r72)); });
    i0.ɵɵelement(15, "i", 258);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const tier_r72 = ctx.$implicit;
    const frequency_r73 = i0.ɵɵnextContext(2).$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngIf", tier_r72["name"] || tier_r72["title"]);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(tier_r72["description"]);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.money(ctx_r0.numberValue(tier_r72["amount"])));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", frequency_r73 === "monthly");
} }
function AiAssistantPage_ng_template_49_div_0_ng_container_55_section_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 245)(1, "header")(2, "span", 54);
    i0.ɵɵelement(3, "i");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div")(5, "h4");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8, " Suggested donation amounts and descriptions for your campaign. ");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(9, AiAssistantPage_ng_template_49_div_0_ng_container_55_section_1_small_9_Template, 2, 0, "small", 246);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(10, AiAssistantPage_ng_template_49_div_0_ng_container_55_section_1_article_10_Template, 16, 4, "article", 247);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const frequency_r73 = i0.ɵɵnextContext().$implicit;
    const campaign_r70 = i0.ɵɵnextContext().ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵclassMap(frequency_r73 === "monthly" ? "bi bi-arrow-repeat" : "bi bi-heart");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", frequency_r73 === "monthly" ? "Monthly Giving" : "One-Time Giving", " ");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", !ctx_r0.hasEventChanges(campaign_r70));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.campaignTiers(campaign_r70, frequency_r73));
} }
function AiAssistantPage_ng_template_49_div_0_ng_container_55_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtemplate(1, AiAssistantPage_ng_template_49_div_0_ng_container_55_section_1_Template, 11, 5, "section", 244);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const frequency_r73 = ctx.$implicit;
    const campaign_r70 = i0.ɵɵnextContext().ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.campaignTiers(campaign_r70, frequency_r73).length);
} }
function AiAssistantPage_ng_template_49_div_0_section_56_ul_11_li_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵelement(1, "i", 228);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const reason_r75 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", reason_r75, " ");
} }
function AiAssistantPage_ng_template_49_div_0_section_56_ul_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ul");
    i0.ɵɵtemplate(1, AiAssistantPage_ng_template_49_div_0_section_56_ul_11_li_1_Template, 3, 1, "li", 78);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const campaign_r70 = i0.ɵɵnextContext(2).ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.campaignReasons(campaign_r70));
} }
function AiAssistantPage_ng_template_49_div_0_section_56_Template(rf, ctx) { if (rf & 1) {
    const _r74 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 259)(1, "header")(2, "span", 54);
    i0.ɵɵelement(3, "i", 260);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div")(5, "h4");
    i0.ɵɵtext(6, "Why This Strategy?");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(9, "p");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(11, AiAssistantPage_ng_template_49_div_0_section_56_ul_11_Template, 2, 1, "ul", 25);
    i0.ɵɵelementStart(12, "div", 261);
    i0.ɵɵelement(13, "i", 262);
    i0.ɵɵelementStart(14, "p");
    i0.ɵɵtext(15, " Monthly giving is not included in the current recommendation. You can add monthly giving if you would like to offer it. ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "button", 48);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_template_49_div_0_section_56_Template_button_click_16_listener() { i0.ɵɵrestoreView(_r74); const campaign_r70 = i0.ɵɵnextContext().ngIf; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.openCampaignTier(campaign_r70)); });
    i0.ɵɵtext(17, " + Add Monthly Giving (Optional) ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const campaign_r70 = i0.ɵɵnextContext().ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate1("", ctx_r0.campaignGivingLabel(campaign_r70), " Recommended");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", campaign_r70["strategy_reasoning"] || campaign_r70["reasoning"] || campaign_r70["recommendation"] || "Review the suggested giving options and adjust them to suit your campaign.", " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.campaignReasons(campaign_r70).length);
} }
function AiAssistantPage_ng_template_49_div_0_button_59_Template(rf, ctx) { if (rf & 1) {
    const _r76 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 151);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_template_49_div_0_button_59_Template_button_click_0_listener() { const action_r77 = i0.ɵɵrestoreView(_r76).$implicit; const campaign_r70 = i0.ɵɵnextContext().ngIf; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.submitCampaignAction(action_r77, campaign_r70)); });
    i0.ɵɵtext(1);
    i0.ɵɵelement(2, "i", 71);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const action_r77 = ctx.$implicit;
    const campaign_r70 = i0.ɵɵnextContext().ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r0.isLoading() || !!ctx_r0.campaignValidation(campaign_r70));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", action_r77["label"] || ctx_r0.titleCase(action_r77["action_type"]), " ");
} }
function AiAssistantPage_ng_template_49_div_0_Template(rf, ctx) { if (rf & 1) {
    const _r68 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 213)(1, "div", 214)(2, "span");
    i0.ɵɵtext(3, "1 \u00A0 AI Recommendation");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "span");
    i0.ɵɵtext(5, "2 \u00A0 Review & Edit");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "span");
    i0.ɵɵtext(7, "3 \u00A0 Publish");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(8, AiAssistantPage_ng_template_49_div_0_section_8_Template, 20, 9, "section", 215)(9, AiAssistantPage_ng_template_49_div_0_p_9_Template, 2, 1, "p", 46)(10, AiAssistantPage_ng_template_49_div_0_h3_10_Template, 2, 0, "h3", 25);
    i0.ɵɵelementStart(11, "div", 216)(12, "section", 217)(13, "div", 218)(14, "img", 202);
    i0.ɵɵlistener("error", function AiAssistantPage_ng_template_49_div_0_Template_img_error_14_listener($event) { i0.ɵɵrestoreView(_r68); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.campaignDrawingFallback($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "div")(16, "span", 219);
    i0.ɵɵtext(17, "Campaign");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "h3");
    i0.ɵɵtext(19);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(20, AiAssistantPage_ng_template_49_div_0_p_20_Template, 2, 1, "p", 25)(21, AiAssistantPage_ng_template_49_div_0_p_21_Template, 2, 1, "p", 25);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(22, "section", 220)(23, "header")(24, "h4");
    i0.ɵɵtext(25, "Campaign Details");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "button", 221);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_template_49_div_0_Template_button_click_26_listener() { i0.ɵɵrestoreView(_r68); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.campaignEditing.set(!ctx_r0.campaignEditing())); });
    i0.ɵɵelement(27, "i", 54);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(28, "p");
    i0.ɵɵelement(29, "i", 222);
    i0.ɵɵelementStart(30, "span")(31, "strong");
    i0.ɵɵtext(32, "End Date:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(33);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(34, "p");
    i0.ɵɵelement(35, "i", 223);
    i0.ɵɵelementStart(36, "span")(37, "strong");
    i0.ɵɵtext(38, "Giving Options:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(39);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(40, "aside", 224)(41, "div", 225)(42, "span", 226);
    i0.ɵɵelement(43, "i", 227);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(44, "div")(45, "small");
    i0.ɵɵtext(46, "AI Recommendation");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(47, "strong");
    i0.ɵɵtext(48);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(49, "p");
    i0.ɵɵelement(50, "i", 228);
    i0.ɵɵtext(51, " Goal-based donation recommendation included ");
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(52, AiAssistantPage_ng_template_49_div_0_section_52_Template, 8, 1, "section", 229)(53, AiAssistantPage_ng_template_49_div_0_p_53_Template, 2, 1, "p", 25);
    i0.ɵɵelementStart(54, "div", 230);
    i0.ɵɵtemplate(55, AiAssistantPage_ng_template_49_div_0_ng_container_55_Template, 2, 1, "ng-container", 78)(56, AiAssistantPage_ng_template_49_div_0_section_56_Template, 18, 3, "section", 231);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(57, "div", 232)(58, "div", 233);
    i0.ɵɵtemplate(59, AiAssistantPage_ng_template_49_div_0_button_59_Template, 3, 2, "button", 234);
    i0.ɵɵelementStart(60, "button", 151);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_template_49_div_0_Template_button_click_60_listener() { const campaign_r70 = i0.ɵɵrestoreView(_r68).ngIf; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.undoEventChanges(campaign_r70)); });
    i0.ɵɵtext(61, " Undo Changes ");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const campaign_r70 = ctx.ngIf;
    const ctx_r77 = i0.ɵɵnextContext();
    const data_r79 = ctx_r77.data;
    const isDraft_r80 = ctx_r77.isDraft;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("current", !isDraft_r80);
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("current", isDraft_r80);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngIf", ctx_r0.campaignEditing());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.campaignValidation(campaign_r70));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", isDraft_r80);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("src", ctx_r0.campaignDrawing(campaign_r70), i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(campaign_r70["name"] || "Recommended Campaign");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", campaign_r70["tagline"] || campaign_r70["headline"]);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !isDraft_r80);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("title", ctx_r0.campaignEditing() ? "Done Editing" : "Edit Campaign");
    i0.ɵɵattribute("aria-label", ctx_r0.campaignEditing() ? "Done editing campaign" : "Edit campaign details");
    i0.ɵɵadvance();
    i0.ɵɵclassMap(ctx_r0.campaignEditing() ? "bi bi-check-lg" : "bi bi-pencil-square");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(campaign_r70["is_open_ended"] ? "Open-ended" : campaign_r70["deadline"] || campaign_r70["end_date"] || "To be confirmed");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r0.campaignGivingLabel(campaign_r70));
    i0.ɵɵadvance(9);
    i0.ɵɵtextInterpolate(ctx_r0.campaignGivingLabel(campaign_r70));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngIf", isDraft_r80 && (campaign_r70["story"] || campaign_r70["description"]));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", isDraft_r80 && campaign_r70["review_prompt"]);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", i0.ɵɵpureFunction0(24, _c19));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r0.campaignTiers(campaign_r70, "monthly").length);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngForOf", ctx_r0.campaignActions(data_r79));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.isLoading() || !ctx_r0.hasEventChanges(campaign_r70));
} }
function AiAssistantPage_ng_template_49_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, AiAssistantPage_ng_template_49_div_0_Template, 62, 25, "div", 212);
} if (rf & 2) {
    const data_r79 = ctx.data;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngIf", ctx_r0.campaignValues(data_r79));
} }
function AiAssistantPage_p_62_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 148);
    i0.ɵɵtext(1, " Enter a description and an amount greater than zero. ");
    i0.ɵɵelementEnd();
} }
function AiAssistantPage_ng_template_68_ng_container_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
function AiAssistantPage_ng_template_68_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, AiAssistantPage_ng_template_68_ng_container_0_Template, 1, 0, "ng-container", 99);
} if (rf & 2) {
    const data_r81 = ctx.data;
    i0.ɵɵnextContext();
    const campaignRecommendationTemplate_r30 = i0.ɵɵreference(50);
    i0.ɵɵproperty("ngTemplateOutlet", campaignRecommendationTemplate_r30)("ngTemplateOutletContext", i0.ɵɵpureFunction1(2, _c20, data_r81));
} }
function AiAssistantPage_ng_template_70_ng_container_0_p_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 208);
    i0.ɵɵtext(1, " The event recommendation is incomplete. Please generate a new recommendation before creating a draft. ");
    i0.ɵɵelementEnd();
} }
function AiAssistantPage_ng_template_70_ng_container_0_div_2_aside_31_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "aside", 224)(1, "div", 225)(2, "span", 226);
    i0.ɵɵelement(3, "i", 227);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div")(5, "small");
    i0.ɵɵtext(6, "Fundraising Goal");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "strong");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(9, "p");
    i0.ɵɵelement(10, "i", 228);
    i0.ɵɵtext(11, " Goal-based pricing recommendation included ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const event_r83 = i0.ɵɵnextContext(2).ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(ctx_r0.money(ctx_r0.numberValue(event_r83["fundraising_goal"])));
} }
function AiAssistantPage_ng_template_70_ng_container_0_div_2_section_33_article_6_button_15_Template(rf, ctx) { if (rf & 1) {
    const _r86 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 279);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_template_70_ng_container_0_div_2_section_33_article_6_button_15_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r86); const itemIndex_r87 = i0.ɵɵnextContext().index; const event_r83 = i0.ɵɵnextContext(3).ngIf; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.removeEventItem(event_r83, "tickets", itemIndex_r87)); });
    i0.ɵɵelement(1, "i", 280);
    i0.ɵɵelementEnd();
} }
function AiAssistantPage_ng_template_70_ng_container_0_div_2_section_33_article_6_Template(rf, ctx) { if (rf & 1) {
    const _r84 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 274)(1, "img", 275);
    i0.ɵɵlistener("error", function AiAssistantPage_ng_template_70_ng_container_0_div_2_section_33_article_6_Template_img_error_1_listener($event) { i0.ɵɵrestoreView(_r84); const event_r83 = i0.ɵɵnextContext(3).ngIf; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.useEventFallback($event, event_r83)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "div", 252)(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "div", 253)(8, "strong");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "span");
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "div", 254)(13, "button", 276);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_template_70_ng_container_0_div_2_section_33_article_6_Template_button_click_13_listener() { const ticket_r85 = i0.ɵɵrestoreView(_r84).$implicit; const ctx_r0 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r0.openEventEditor(ticket_r85, "ticket")); });
    i0.ɵɵelement(14, "i", 277);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(15, AiAssistantPage_ng_template_70_ng_container_0_div_2_section_33_article_6_button_15_Template, 2, 0, "button", 278);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ticket_r85 = ctx.$implicit;
    const event_r83 = i0.ɵɵnextContext(3).ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", ctx_r0.eventImage(ticket_r85, event_r83), i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ticket_r85["name"]);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ticket_r85["description"]);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.money(ctx_r0.numberValue(ticket_r85["price"])));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", ticket_r85["attendees_per_ticket"] || 1, " person");
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngIf", ctx_r0.arrayData(event_r83["tickets"]).length > 1);
} }
function AiAssistantPage_ng_template_70_ng_container_0_div_2_section_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 245)(1, "header")(2, "span", 54);
    i0.ɵɵelement(3, "i", 270);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "h4");
    i0.ɵɵtext(5, "Registration & Tickets");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(6, AiAssistantPage_ng_template_70_ng_container_0_div_2_section_33_article_6_Template, 16, 6, "article", 271);
    i0.ɵɵelementStart(7, "p", 272);
    i0.ɵɵelement(8, "i", 273);
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const event_r83 = i0.ɵɵnextContext(2).ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("ngForOf", ctx_r0.arrayData(event_r83["tickets"]));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" Pricing is optimized based on similar events and your ", ctx_r0.money(ctx_r0.numberValue(event_r83["fundraising_goal"])), " goal. ");
} }
function AiAssistantPage_ng_template_70_ng_container_0_div_2_section_34_article_6_small_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const sponsor_r89 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.benefitSummary(sponsor_r89));
} }
function AiAssistantPage_ng_template_70_ng_container_0_div_2_section_34_article_6_Template(rf, ctx) { if (rf & 1) {
    const _r88 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 274)(1, "img", 275);
    i0.ɵɵlistener("error", function AiAssistantPage_ng_template_70_ng_container_0_div_2_section_34_article_6_Template_img_error_1_listener($event) { i0.ɵɵrestoreView(_r88); const event_r83 = i0.ɵɵnextContext(3).ngIf; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.useEventFallback($event, event_r83)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "div", 252)(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(7, AiAssistantPage_ng_template_70_ng_container_0_div_2_section_34_article_6_small_7_Template, 2, 1, "small", 25);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div", 253)(9, "strong");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div", 254)(12, "button", 284);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_template_70_ng_container_0_div_2_section_34_article_6_Template_button_click_12_listener() { const sponsor_r89 = i0.ɵɵrestoreView(_r88).$implicit; const ctx_r0 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r0.openEventEditor(sponsor_r89, "sponsorship")); });
    i0.ɵɵelement(13, "i", 277);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "button", 285);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_template_70_ng_container_0_div_2_section_34_article_6_Template_button_click_14_listener() { const itemIndex_r90 = i0.ɵɵrestoreView(_r88).index; const event_r83 = i0.ɵɵnextContext(3).ngIf; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.removeEventItem(event_r83, "sponsorships", itemIndex_r90)); });
    i0.ɵɵelement(15, "i", 280);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const sponsor_r89 = ctx.$implicit;
    const event_r83 = i0.ɵɵnextContext(3).ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", ctx_r0.eventImage(sponsor_r89, event_r83), i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(sponsor_r89["name"]);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(sponsor_r89["description"]);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.arrayData(sponsor_r89["benefits"]).length);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.money(ctx_r0.numberValue(sponsor_r89["price"])));
} }
function AiAssistantPage_ng_template_70_ng_container_0_div_2_section_34_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 245)(1, "header")(2, "span", 54);
    i0.ɵɵelement(3, "i", 281);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "h4");
    i0.ɵɵtext(5, "Sponsorship Opportunities");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(6, AiAssistantPage_ng_template_70_ng_container_0_div_2_section_34_article_6_Template, 16, 5, "article", 271);
    i0.ɵɵelementStart(7, "p", 282);
    i0.ɵɵelement(8, "i", 283);
    i0.ɵɵtext(9, " Sponsors help you reach your goal faster. ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const event_r83 = i0.ɵɵnextContext(2).ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("ngForOf", ctx_r0.arrayData(event_r83["sponsorships"]));
} }
function AiAssistantPage_ng_template_70_ng_container_0_div_2_div_36_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r91 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 151);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_template_70_ng_container_0_div_2_div_36_button_1_Template_button_click_0_listener() { const action_r92 = i0.ɵɵrestoreView(_r91).$implicit; const event_r83 = i0.ɵɵnextContext(3).ngIf; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.actionEvent(action_r92, event_r83)); });
    i0.ɵɵtext(1);
    i0.ɵɵelement(2, "i", 54);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const action_r92 = ctx.$implicit;
    const event_r83 = i0.ɵɵnextContext(3).ngIf;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r0.isLoading() || ctx_r0.isUndoEventAction(action_r92) && !ctx_r0.hasEventChanges(event_r83));
    i0.ɵɵattribute("aria-busy", ctx_r0.isLoading());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.isLoading() ? "Please wait..." : ctx_r0.eventActionLabel(action_r92), " ");
    i0.ɵɵadvance();
    i0.ɵɵclassMap(ctx_r0.isUndoEventAction(action_r92) ? "bi bi-arrow-counterclockwise" : "bi bi-arrow-right");
} }
function AiAssistantPage_ng_template_70_ng_container_0_div_2_div_36_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 233);
    i0.ɵɵtemplate(1, AiAssistantPage_ng_template_70_ng_container_0_div_2_div_36_button_1_Template, 3, 5, "button", 234);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r93 = i0.ɵɵnextContext(3).data;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.actions(data_r93));
} }
function AiAssistantPage_ng_template_70_ng_container_0_div_2_Template(rf, ctx) { if (rf & 1) {
    const _r82 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 264)(1, "div", 216)(2, "section", 217)(3, "div", 218)(4, "img", 265);
    i0.ɵɵlistener("error", function AiAssistantPage_ng_template_70_ng_container_0_div_2_Template_img_error_4_listener($event) { i0.ɵɵrestoreView(_r82); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.useEventFallback($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div")(6, "span", 219);
    i0.ɵɵtext(7, "Event");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "h3");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "p");
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(12, "section", 220)(13, "header")(14, "h4");
    i0.ɵɵtext(15, "Event Details");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "button", 266);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_template_70_ng_container_0_div_2_Template_button_click_16_listener() { i0.ɵɵrestoreView(_r82); const event_r83 = i0.ɵɵnextContext().ngIf; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.openEventEditor(event_r83, "event")); });
    i0.ɵɵelement(17, "i", 256);
    i0.ɵɵtext(18, " Edit ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "p");
    i0.ɵɵelement(20, "i", 222);
    i0.ɵɵelementStart(21, "span")(22, "strong");
    i0.ɵɵtext(23, "Event Date:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(24);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(25, "p");
    i0.ɵɵelement(26, "i", 267);
    i0.ɵɵelementStart(27, "span")(28, "strong");
    i0.ɵɵtext(29, "Location:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(30);
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(31, AiAssistantPage_ng_template_70_ng_container_0_div_2_aside_31_Template, 12, 1, "aside", 268);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "div", 230);
    i0.ɵɵtemplate(33, AiAssistantPage_ng_template_70_ng_container_0_div_2_section_33_Template, 10, 2, "section", 244)(34, AiAssistantPage_ng_template_70_ng_container_0_div_2_section_34_Template, 10, 1, "section", 244);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(35, "div", 232);
    i0.ɵɵtemplate(36, AiAssistantPage_ng_template_70_ng_container_0_div_2_div_36_Template, 2, 1, "div", 269);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const event_r83 = i0.ɵɵnextContext().ngIf;
    const data_r93 = i0.ɵɵnextContext().data;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("src", ctx_r0.eventTypeImage(event_r83), i0.ɵɵsanitizeUrl)("alt", event_r83["name"] || "Recommended event");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(event_r83["name"] || "Recommended Event");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(event_r83["description"]);
    i0.ɵɵadvance(13);
    i0.ɵɵtextInterpolate(ctx_r0.eventDate(event_r83) ? ctx_r0.formatDate(ctx_r0.eventDate(event_r83)) : "To be confirmed");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r0.eventLocation(event_r83) || "To be confirmed");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.numberValue(event_r83["fundraising_goal"]) > 0);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.arrayData(event_r83["tickets"]).length);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.arrayData(event_r83["sponsorships"]).length);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.actions(data_r93).length);
} }
function AiAssistantPage_ng_template_70_ng_container_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtemplate(1, AiAssistantPage_ng_template_70_ng_container_0_p_1_Template, 2, 0, "p", 199)(2, AiAssistantPage_ng_template_70_ng_container_0_div_2_Template, 37, 10, "div", 263);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const event_r83 = ctx.ngIf;
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !event_r83["name"]);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", event_r83["name"]);
} }
function AiAssistantPage_ng_template_70_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, AiAssistantPage_ng_template_70_ng_container_0_Template, 3, 2, "ng-container", 25);
} if (rf & 2) {
    const data_r93 = ctx.data;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngIf", ctx_r0.eventValues(data_r93));
} }
function AiAssistantPage_ng_template_72_div_9_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r94 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 151);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_template_72_div_9_button_1_Template_button_click_0_listener() { const action_r95 = i0.ɵɵrestoreView(_r94).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.actionEvent(action_r95)); });
    i0.ɵɵtext(1);
    i0.ɵɵelement(2, "i", 71);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const action_r95 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("disabled", ctx_r0.isLoading());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", action_r95["label"] || ctx_r0.titleCase(action_r95["action_type"]), " ");
} }
function AiAssistantPage_ng_template_72_div_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 291);
    i0.ɵɵtemplate(1, AiAssistantPage_ng_template_72_div_9_button_1_Template, 3, 2, "button", 234);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r96 = i0.ɵɵnextContext().data;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.actions(data_r96));
} }
function AiAssistantPage_ng_template_72_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 286)(1, "header", 287)(2, "span", 288);
    i0.ɵɵelement(3, "i", 289);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div")(5, "h3");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(9, AiAssistantPage_ng_template_72_div_9_Template, 2, 1, "div", 290);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r96 = ctx.data;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate1(" ", data_r96?.["title"] || data_r96?.["result"]?.["title"] || "Published Successfully", " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", data_r96?.["message"] || data_r96?.["result"]?.["message"] || "Your fundraising asset has been published.", " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.actions(data_r96).length);
} }
function AiAssistantPage_ng_template_74_article_0_p_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, " GiveAnywhere will execute scheduled tasks on their scheduled dates. Monitor progress from the Outreach dashboard. ");
    i0.ɵɵelementEnd();
} }
function AiAssistantPage_ng_template_74_article_0_li_36_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵelement(1, "i", 54);
    i0.ɵɵelementStart(2, "b");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const channel_r98 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵclassMap("bi " + channel_r98.icon);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(channel_r98.label);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", channel_r98.count, " scheduled ");
} }
function AiAssistantPage_ng_template_74_article_0_li_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵtext(1, " Channel details are not included in this response. ");
    i0.ɵɵelementEnd();
} }
function AiAssistantPage_ng_template_74_article_0_button_42_Template(rf, ctx) { if (rf & 1) {
    const _r99 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 23);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_template_74_article_0_button_42_Template_button_click_0_listener() { const url_r100 = i0.ɵɵrestoreView(_r99).ngIf; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.actionEvent({ url: url_r100 })); });
    i0.ɵɵtext(1, " Return to Campaign ");
    i0.ɵɵelementEnd();
} }
function AiAssistantPage_ng_template_74_article_0_Template(rf, ctx) { if (rf & 1) {
    const _r97 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 295)(1, "header", 296)(2, "span", 297);
    i0.ɵɵelement(3, "i", 54);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div")(5, "h2");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(9, AiAssistantPage_ng_template_74_article_0_p_9_Template, 2, 0, "p", 25);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "div", 298);
    i0.ɵɵelement(11, "i", 299)(12, "i", 300)(13, "i", 301);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "div", 302)(15, "div")(16, "div", 303)(17, "div");
    i0.ɵɵelement(18, "i", 304);
    i0.ɵɵelementStart(19, "span")(20, "strong");
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(22, "Scheduled Outreach Tasks");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(23, "div");
    i0.ɵɵelement(24, "i", 207);
    i0.ɵɵelementStart(25, "span")(26, "strong");
    i0.ɵɵtext(27);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(28, "First Activity Date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(29, "div");
    i0.ɵɵelement(30, "i", 305);
    i0.ɵɵelementStart(31, "span")(32, "strong");
    i0.ɵɵtext(33);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(34, "Plan Duration");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(35, "ul", 306);
    i0.ɵɵtemplate(36, AiAssistantPage_ng_template_74_article_0_li_36_Template, 5, 4, "li", 78)(37, AiAssistantPage_ng_template_74_article_0_li_37_Template, 2, 0, "li", 25);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(38, "div", 307)(39, "button", 23);
    i0.ɵɵlistener("click", function AiAssistantPage_ng_template_74_article_0_Template_button_click_39_listener() { i0.ɵɵrestoreView(_r97); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.openOutreachMonitoring()); });
    i0.ɵɵelement(40, "i", 308);
    i0.ɵɵtext(41, " View Outreach Dashboard \u2192");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(42, AiAssistantPage_ng_template_74_article_0_button_42_Template, 2, 0, "button", 309);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(43, "aside")(44, "h3");
    i0.ɵɵelement(45, "i", 262);
    i0.ɵɵtext(46, " What Happens Next? ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(47, "p");
    i0.ɵɵtext(48);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const summary_r101 = ctx.ngIf;
    const data_r102 = i0.ɵɵnextContext().data;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵclassMap(summary_r101.count === 0 ? "bi bi-info-circle" : "bi bi-check-lg");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", summary_r101.count === 0 ? "No Outreach Tasks Scheduled" : "Outreach Plan Ready!", " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", summary_r101.count === 0 ? "Your plan returned zero scheduled tasks. Review your outreach activities before expecting delivery." : "Your outreach plan has been approved and scheduled successfully.", " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", summary_r101.count !== 0);
    i0.ɵɵadvance(12);
    i0.ɵɵtextInterpolate(summary_r101.count ?? "\u2014");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(summary_r101.first ? ctx_r0.formatDate(summary_r101.first) : "Not available");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(summary_r101.weeks ? summary_r101.weeks + " Weeks" : "Not available");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngForOf", summary_r101.channels);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !summary_r101.channels.length);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("ngIf", ctx_r0.outreachCampaignUrl(data_r102));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate1(" ", summary_r101.count === 0 ? "No activities were scheduled by this response. Check the Outreach dashboard and review the plan before scheduling again." : "Check task status and results in Monitoring & Tracking and Performance Overview. Scheduled activities will run on their planned dates.", " ");
} }
function AiAssistantPage_ng_template_74_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, AiAssistantPage_ng_template_74_article_0_Template, 49, 12, "article", 292);
    i0.ɵɵelementStart(1, "section", 293);
    i0.ɵɵelement(2, "i", 223);
    i0.ɵɵelementStart(3, "div")(4, "h3");
    i0.ɵɵtext(5, "Thank you for taking action!");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p");
    i0.ɵɵtext(7, " Your outreach helps build awareness, engage supporters, and drive more giving. ");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(8, "footer", 294)(9, "p");
    i0.ɵɵtext(10, "Empowering Nonprofits. Enabling More Giving.");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r102 = ctx.data;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngIf", ctx_r0.outreachCompletion(data_r102));
} }
function AiAssistantPage_ng_template_76_article_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 312)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r103 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r103["name"] || item_r103["title"] || item_r103["name"] || item_r103["name"] || "Item");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r103["description"] || item_r103["status"] || item_r103["status_state"] || item_r103["date"]);
} }
function AiAssistantPage_ng_template_76_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 209)(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(3, "div", 310);
    i0.ɵɵtemplate(4, AiAssistantPage_ng_template_76_article_4_Template, 5, 2, "article", 311);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r104 = ctx.data;
    const title_r105 = ctx.title;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(title_r105);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r0.arrayData(data_r104?.["items"] || data_r104));
} }
export class AiAssistantPage {
    ai = inject(AiAssistantService);
    events = inject(EventService);
    destroyRef = inject(DestroyRef);
    fb = inject(FormBuilder);
    route = inject(ActivatedRoute);
    router = inject(Router);
    sessions = inject(AuthSessionService);
    session = this.sessions.session;
    activeView = signal('conversation', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeView" }] : /* istanbul ignore next */ []));
    sidebarTab = signal('journeys', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "sidebarTab" }] : /* istanbul ignore next */ []));
    searchVisible = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "searchVisible" }] : /* istanbul ignore next */ []));
    eventEditVisible = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "eventEditVisible" }] : /* istanbul ignore next */ []));
    eventEditKind = signal('event', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "eventEditKind" }] : /* istanbul ignore next */ []));
    conversations = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "conversations" }] : /* istanbul ignore next */ []));
    currentConversation = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "currentConversation" }] : /* istanbul ignore next */ []));
    messages = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "messages" }] : /* istanbul ignore next */ []));
    scheduledOutreach = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "scheduledOutreach" }] : /* istanbul ignore next */ []));
    completedAssets = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "completedAssets" }] : /* istanbul ignore next */ []));
    journeyStep = signal(1, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "journeyStep" }] : /* istanbul ignore next */ []));
    journeyFields = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "journeyFields" }] : /* istanbul ignore next */ []));
    journeyFormData = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "journeyFormData" }] : /* istanbul ignore next */ []));
    isLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isLoading" }] : /* istanbul ignore next */ []));
    isListening = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isListening" }] : /* istanbul ignore next */ []));
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    performance = signal({
        opened: 0,
        openRate: 0,
        clicked: 0,
        clickRate: 0,
        converted: 0,
        amount: 0,
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "performance" }] : /* istanbul ignore next */ []));
    currentConversationId = computed(() => this.currentConversation()?.conversation_id ??
        this.route.snapshot.paramMap.get('chatid') ??
        '', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "currentConversationId" }] : /* istanbul ignore next */ []));
    activeJourneys = computed(() => this.conversations().filter((chat) => String(chat.journey_completion_state ?? '').trim() === 'incomplete'), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeJourneys" }] : /* istanbul ignore next */ []));
    completedJourneys = computed(() => this.conversations().filter((chat) => String(chat.journey_completion_state ?? '').trim() === 'completed'), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "completedJourneys" }] : /* istanbul ignore next */ []));
    scheduledPending = computed(() => this.scheduledOutreach().filter((item) => String(item['status_state'] ?? '').trim() !== 'completed'), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "scheduledPending" }] : /* istanbul ignore next */ []));
    scheduledCompleted = computed(() => this.scheduledOutreach().filter((item) => String(item['status_state'] ?? '').trim() === 'completed'), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "scheduledCompleted" }] : /* istanbul ignore next */ []));
    reviewJourneyTypeField = computed(() => this.journeyFields().find((field) => field.name === 'event_type'), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "reviewJourneyTypeField" }] : /* istanbul ignore next */ []));
    reviewJourneyFields = computed(() => this.journeyFields().filter((field) => field.name !== 'event_type'), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "reviewJourneyFields" }] : /* istanbul ignore next */ []));
    optionFields = { text: 'label', value: 'value' };
    assetFields = { text: 'title', value: 'asset_id' };
    chatForm = this.fb.nonNullable.group({
        message: ['', Validators.required],
        conversation_id: [''],
    });
    journeyForm = this.fb.group({
        type: ['campaign', Validators.required],
    });
    performanceForm = this.fb.nonNullable.group({
        assetId: [''],
    });
    eventEditForm = this.fb.group({
        name: [''],
        description: ['', Validators.required],
        fundraising_goal: [null],
        event_date: [''],
        event_location: [''],
        price: [null],
        attendees_per_ticket: [1],
        type: ['individual'],
        quantity: [1],
        benefits: [''],
    });
    eventEditTarget = null;
    eventWorkingCopies = new WeakMap();
    campaignWorkingCopies = new WeakMap();
    campaignEditing = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "campaignEditing" }] : /* istanbul ignore next */ []));
    outreachWorkingCopies = new WeakMap();
    outreachValues(data) {
        const source = recordData(data);
        const cached = this.outreachWorkingCopies.get(source);
        if (cached)
            return cached;
        const copy = JSON.parse(JSON.stringify(recordData(source['result'] ?? source)));
        this.outreachWorkingCopies.set(source, copy);
        this.eventOriginals.set(copy, JSON.stringify(copy));
        return copy;
    }
    outreachAssetsScheduled(data) {
        let seen = false;
        for (const message of this.messages()) {
            for (const block of this.normalizedBlocks(message)) {
                if (block.type === 'outreach_assets' && block.data === data)
                    seen = true;
                if (seen &&
                    block.type === 'outreach_schedule' &&
                    (this.outreachCompletion(block.data).count ?? 0) > 0)
                    return true;
            }
        }
        return false;
    }
    outreachCampaignSummary(data) {
        const source = recordData(data);
        const parameters = recordData(source['parameters']);
        for (const message of [...this.messages()].reverse()) {
            const block = message.blocks?.find((item) => item.type === 'campaign_publish_success' || item.type === 'event_publish_success');
            if (block)
                return {
                    ...recordData(block.data?.['result'] ?? block.data),
                    ...parameters,
                    resource_type: block.type === 'event_publish_success' ? 'event' : 'campaign',
                };
        }
        return {
            ...parameters,
            resource_type: parameters['source_type'] || parameters['resource_type'] || 'campaign',
        };
    }
    outreachActions(data) {
        return this.actions(data).filter((action) => this.eventActionType(action) !== 'modify_outreach_recommendation');
    }
    outreachValidation(value) {
        if (!Number.isInteger(value['duration_weeks']) || this.numberValue(value['duration_weeks']) < 1)
            return 'Enter a duration of at least one week.';
        if (!Number.isInteger(value['email_count']) || this.numberValue(value['email_count']) < 0)
            return 'Enter a valid email count.';
        if (this.numberValue(value['email_count']) > 0 &&
            !arrayData(value['donor_groups']).some((group) => group['selected'] === true))
            return 'Select at least one donor group for CRM email.';
        return '';
    }
    submitOutreachAction(action, value) {
        if (this.outreachValidation(value))
            return;
        const recommendation = JSON.parse(JSON.stringify(value));
        delete recommendation['actions'];
        this.actionEvent({
            ...action,
            payload: { ...recordData(action['payload']), outreach_recommendation: recommendation },
        }, recommendation['donor_groups']);
    }
    allOutreachGroupsSelected(groups) {
        return groups.length > 0 && groups.every((group) => group['selected'] === true);
    }
    selectOutreachGroups(groups, event) {
        const selected = event.checked === true;
        groups.forEach((group) => (group['selected'] = selected));
    }
    campaignTierVisible = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "campaignTierVisible" }] : /* istanbul ignore next */ []));
    campaignTierForm = this.fb.group({
        name: [''],
        description: ['', Validators.required],
        amount: [null, [Validators.required, Validators.min(1)]],
    });
    campaignTierOwner = null;
    campaignTierTarget = null;
    eventOriginals = new WeakMap();
    normalizedEventBlocks = new WeakMap();
    searchControl = new FormControl('');
    sidebarOpen = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "sidebarOpen" }] : /* istanbul ignore next */ []));
    journeyTypes = [
        {
            value: 'campaign',
            title: 'Campaign',
            description: 'Raise money through an online fundraising campaign.',
            icon: '/assets/management-console/campaign.webp',
        },
        {
            value: 'event',
            title: 'Event',
            description: 'Organize fundraising events and sell tickets.',
            icon: '/assets/management-console/event.webp',
        },
        {
            value: 'auction',
            title: 'Auction',
            description: 'Run an auction experience for supporters.',
            icon: '/assets/management-console/auction.webp',
        },
        {
            value: 'store',
            title: 'Store',
            description: 'Create store items connected to fundraising.',
            icon: '/assets/management-console/store.webp',
        },
        {
            value: 'raffle',
            title: 'Raffle',
            description: 'Create a raffle fundraising experience.',
            icon: '/assets/management-console/raffel.webp',
        },
        {
            value: 'workshop',
            title: 'Workshop',
            description: 'Create class or workshop fundraising.',
            icon: '/assets/management-console/time-management.png',
        },
    ];
    speechRecognition = null;
    ngOnInit() {
        this.loadRecentConversations();
        this.loadScheduledOutreach();
        this.bindRouteChanges();
        this.bindSearch();
        this.destroyRef.onDestroy(() => this.stopVoiceInput());
    }
    newChat() {
        this.currentConversation.set(null);
        this.messages.set([]);
        this.chatForm.reset();
        this.activeView.set('conversation');
        this.router.navigate(['/ai-assistant']);
    }
    showJourney() {
        this.newChat();
        this.sidebarTab.set('journeys');
        this.activeView.set('journey');
        this.journeyStep.set(1);
        this.resetJourneyDynamicFields();
    }
    openSearchDialog() {
        this.sidebarTab.set('history');
        this.searchVisible.set(true);
    }
    closeSearchDialog() {
        this.searchVisible.set(false);
    }
    selectConversationFromSearch(conversation) {
        this.closeSearchDialog();
        this.selectConversation(conversation);
    }
    selectConversation(conversation) {
        const id = conversation.conversation_id;
        if (!id)
            return;
        this.sidebarTab.set('history');
        this.router.navigate(['/ai-assistant', id]);
    }
    sendMessage() {
        const session = this.requireSession();
        if (!session || this.chatForm.invalid || this.isLoading())
            return;
        const values = this.chatForm.getRawValue();
        this.sendRequest(session, {
            message: values.message.trim(),
            conversation_id: values.conversation_id || this.currentConversationId(),
        });
    }
    toggleVoiceInput() {
        if (this.isListening()) {
            this.stopVoiceInput();
            return;
        }
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            this.setStatus('error', 'Voice input is not supported by this browser.');
            return;
        }
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = false;
        recognition.lang = navigator.language || 'en-US';
        recognition.onresult = (event) => {
            let transcript = '';
            for (let index = event.resultIndex; index < event.results.length; index += 1) {
                transcript += event.results[index][0]?.transcript ?? '';
            }
            const current = this.chatForm.controls.message.value.trim();
            this.chatForm.controls.message.setValue(`${current}${current && transcript ? ' ' : ''}${transcript}`.trim());
        };
        recognition.onerror = (event) => {
            this.isListening.set(false);
            this.setStatus('error', event.error === 'not-allowed'
                ? 'Microphone permission is required for voice input.'
                : 'Voice input could not be started.');
        };
        recognition.onend = () => this.isListening.set(false);
        this.speechRecognition = recognition;
        try {
            recognition.start();
            this.isListening.set(true);
            this.statusMessage.set('');
        }
        catch {
            this.isListening.set(false);
        }
    }
    stopVoiceInput() {
        this.speechRecognition?.stop();
        this.speechRecognition = null;
        this.isListening.set(false);
    }
    nextStep() {
        if (this.journeyStep() === 1) {
            this.startJourney();
            return;
        }
        if (this.journeyStep() === 2 && this.journeyForm.invalid) {
            this.journeyForm.markAllAsTouched();
            return;
        }
        if (this.journeyStep() === 2) {
            this.confirmJourney();
            return;
        }
        this.journeyStep.set((this.journeyStep() + 1));
    }
    previousStep() {
        if (this.journeyStep() > 1)
            this.journeyStep.set((this.journeyStep() - 1));
    }
    startJourney() {
        const session = this.requireSession();
        if (!session)
            return;
        const channel = String(this.journeyForm.value['type'] ?? 'campaign');
        this.sendRequest(session, {
            action_type: 'start_journey',
            channel,
            message: this.journeyTypes.find((type) => type.value === channel)?.title
                ? `Start ${this.titleCase(channel)}`
                : channel,
        }, true);
    }
    confirmJourney() {
        const session = this.requireSession();
        if (!session || this.journeyForm.invalid || this.isLoading())
            return;
        const { type, ...formValues } = this.journeyForm.getRawValue();
        const data = this.journeyFormData();
        this.journeyStep.set(3);
        this.activeView.set('conversation');
        this.sendRequest(session, {
            chat_type: 'journey',
            journey_instance_id: data?.['journey_instance_id'],
            conversation_id: this.currentConversationId(),
            journey_type: data?.['journey_type'],
            channel: type,
            message: 'Start Recommendation',
            ui_action: 'submit_journey_intake',
            input_source: 'form',
            ui_submission: { data: formValues },
        }, true, true);
    }
    actionEvent(action, data = null) {
        const url = String(action['url'] ?? '').trim();
        const actionType = this.eventActionType(action);
        if (actionType === 'download_event_qr_code' || actionType === 'download_event_poster') {
            this.downloadEventAsset(actionType, recordData(action['payload']));
            return;
        }
        if (this.isUndoEventAction(action)) {
            this.undoEventChanges(recordData(data));
            return;
        }
        if (url) {
            if (actionType === 'download_qr_code' ||
                actionType === 'download_qrcode' ||
                actionType === 'download_poster') {
                const link = document.createElement('a');
                link.href = url;
                link.download = '';
                link.rel = 'noopener';
                link.click();
            }
            else {
                window.open(url, '_blank', 'noopener');
            }
            return;
        }
        const session = this.requireSession();
        if (!session)
            return;
        if (!actionType) {
            this.setStatus('error', `Unable to run ${String(action['label'] ?? 'this action')}: the response did not include an action type.`);
            return;
        }
        const payload = recordData(action['payload']);
        if (actionType === 'generate_outreach_assets')
            payload['selected_donor_groups'] = data ?? [];
        if (actionType === 'schedule_outreach_tasks')
            payload['crm_outreach_assets'] ??= data ?? [];
        if (actionType === 'modify_event_recommendation' || actionType === 'generate_event_draft') {
            payload['channel-data-updates'] = data ?? {};
        }
        this.sendRequest(session, {
            conversation_id: this.currentConversationId(),
            action_type: actionType,
            action_payload: payload,
            message: String(action['label'] ?? this.titleCase(actionType)),
        }, false, actionType === 'schedule_outreach_tasks');
    }
    async deleteConversation(conversation, event) {
        event.stopPropagation();
        const session = this.requireSession();
        const id = conversation.conversation_id;
        if (!session || !id || !(await confirmAction('Delete Chat?')))
            return;
        this.ai.deleteConversation(session, id).subscribe({
            next: () => {
                if (id === this.currentConversationId())
                    this.newChat();
                this.loadRecentConversations();
                this.setStatus('success', 'Chat deleted.');
            },
            error: () => this.setStatus('error', 'Unable to delete chat.'),
        });
    }
    openPerformance(item) {
        const conversationId = String(item['conversation_id'] ?? '');
        const assetId = String(item['outreach_schedule_id'] ?? item['asset_id'] ?? '');
        if (conversationId && assetId) {
            this.router.navigate(['/ai-assistant', conversationId, 'scheduled', assetId, 'completed']);
        }
    }
    loadPerformance() {
        const session = this.requireSession();
        const assetId = this.performanceForm.getRawValue().assetId;
        if (!session || !assetId)
            return;
        const escapedOrgId = sqlString(organizationIdFor(session));
        const escapedAssetId = sqlString(assetId);
        const query = `with filtered_data as (` +
            ` select * from vwcrmemaildelivery where deliverystatus='delivery'` +
            ` and hasactionsection is true and hastrackableaction is true` +
            ` and lower(sourcetype) = 'outreach-schedule'` +
            ` and organizationid in ('${escapedOrgId}')` +
            ` and sourcetypeid in ('${escapedAssetId}')` +
            ` ), cte_data as (` +
            ` select count(distinct emaildeliveryid) as trackable_mails` +
            ` ,count(distinct emaildeliveryid) Filter(where readstatus = 'read') as opened_mails` +
            ` ,count(distinct emaildeliveryid) Filter(where readstatus = 'read' and actionpage is true) as clicked_link_mails` +
            ` ,count(distinct emaildeliveryid) Filter(where readstatus = 'read' and transactiondate is not null ) as converted_mails` +
            ` ,sum(actionamount) as amount from filtered_data` +
            ` ) select trackable_mails, opened_mails` +
            ` ,coalesce(round(opened_mails*100.0/Nullif(trackable_mails,0),2),0) as open_rate` +
            ` ,clicked_link_mails` +
            ` ,coalesce(round(clicked_link_mails*100.0/Nullif(opened_mails,0),2),0) as ctr` +
            ` ,converted_mails` +
            ` ,coalesce(round(converted_mails*100.0/Nullif(clicked_link_mails,0),2),0) as conversion_rate` +
            ` ,amount` +
            ` ,round(coalesce(amount/nullif(converted_mails,0),0),2) as avgdonation from cte_data`;
        this.ai.runSql(query).subscribe({
            next: (response) => {
                const row = response.data_set?.[0] ?? {};
                this.performance.set({
                    opened: Number(row['opened_mails'] ?? 0),
                    openRate: Number(row['open_rate'] ?? 0),
                    clicked: Number(row['clicked_link_mails'] ?? 0),
                    clickRate: Number(row['ctr'] ?? 0),
                    converted: Number(row['converted_mails'] ?? 0),
                    amount: Number(row['amount'] ?? 0),
                });
            },
            error: () => this.setStatus('error', 'Unable to load outreach performance.'),
        });
    }
    visibleMessages() {
        const messages = this.messages();
        const normalize = (text) => String(text ?? '')
            .replace(/\s+/g, ' ')
            .trim();
        return messages.filter((message, index) => {
            if (message.role !== 'assistant')
                return true;
            const next = messages[index + 1];
            if (!next || next.role !== 'assistant')
                return true;
            const card = this.normalizedBlocks(next).find((block) => block.type === 'outreach_recommendation');
            if (!card)
                return true;
            const data = recordData(card.data);
            const recommendation = normalize(recordData(data['result'])['recommendation'] ?? data['recommendation']);
            const blocks = this.normalizedBlocks(message);
            const text = blocks.length === 1 && ['text', 'markdown'].includes(blocks[0].type || '')
                ? (blocks[0].data?.['text'] ?? blocks[0].text)
                : !blocks.length
                    ? message.content
                    : '';
            return !recommendation || normalize(text) !== recommendation;
        });
    }
    normalizedBlocks(message) {
        if (message.blocks?.length)
            return message.blocks.map((block) => this.normalizeAiBlock(block));
        const parsed = this.parseContent(message.content);
        if (recordData(parsed)['blocks'])
            return arrayData(recordData(parsed)['blocks']).map((block) => this.normalizeAiBlock(block));
        const completion = this.scheduleTextBlock(message.content || '');
        return completion ? [completion] : [];
    }
    scheduleTextBlock(text) {
        const match = text.match(/Created\s+(\d+)\s+scheduled outreach tasks?\b/i);
        return match && /outreach plan has been approved/i.test(text)
            ? { type: 'outreach_schedule', data: { scheduled_count: Number(match[1]) } }
            : null;
    }
    outreachCompletion(data) {
        const outer = recordData(data);
        const result = recordData(outer['result'] ?? outer);
        const items = arrayData(result['schedule_items']).filter((item) => String(item['status_state'] ?? '').toLowerCase() === 'scheduled');
        const dates = items
            .map((item) => Date.parse(String(item['scheduled_date'] ?? '')))
            .filter(Number.isFinite)
            .sort((a, b) => a - b);
        const count = Array.isArray(result['schedule_items'])
            ? items.length
            : typeof result['scheduled_count'] === 'number'
                ? result['scheduled_count']
                : null;
        const channels = [
            { label: 'Campaign emails', icon: 'bi-envelope', pattern: /email/i },
            { label: 'Social posts', icon: 'bi-share', pattern: /social|facebook|instagram|linkedin/i },
            { label: 'SMS messages', icon: 'bi-chat-dots', pattern: /sms|text.message/i },
        ]
            .map((channel) => ({
            ...channel,
            count: items.filter((item) => channel.pattern.test(String(item['task_type'] || item['asset_type'] || ''))).length,
        }))
            .filter((channel) => channel.count > 0);
        return {
            count,
            channels,
            first: dates.length ? new Date(dates[0]).toISOString() : '',
            weeks: dates.length
                ? Math.max(1, Math.ceil((dates[dates.length - 1] - dates[0]) / 604800000))
                : null,
        };
    }
    openOutreachMonitoring() {
        this.sidebarOpen.set(true);
        this.sidebarTab.set('journeys');
        this.loadScheduledOutreach();
        setTimeout(() => {
            const heading = document.getElementById('outreach-monitoring');
            heading?.scrollIntoView({ block: 'center' });
            heading?.focus();
        });
    }
    outreachCampaignUrl(data) {
        const outer = recordData(data);
        const result = recordData(outer['result'] ?? outer);
        const direct = String(result['campaign_url'] ?? '').trim();
        if (direct)
            return direct;
        for (const message of [...this.messages()].reverse()) {
            for (const block of message.blocks ?? []) {
                if (block.type === 'campaign_publish_success') {
                    const published = recordData(block.data?.['result'] ?? block.data);
                    return String(published['campaign_url'] ?? '').trim();
                }
            }
        }
        return '';
    }
    downloadEventAsset(actionType, payload) {
        const session = this.requireSession();
        const eventId = String(payload['event_id'] ?? '');
        if (!session || !eventId)
            return;
        this.events.getOrganizationEventDetails(organizationIdFor(session), eventId).subscribe({
            next: async (response) => {
                try {
                    const event = objectFromApi(response, 'event', 'ticket');
                    const qrUrl = event?.qrcode_url || String(payload['qrcode_url'] ?? '');
                    if (!qrUrl)
                        throw new Error('The event QR code is not available yet.');
                    const qrResponse = await fetch(qrUrl);
                    if (!qrResponse.ok)
                        throw new Error('Unable to download the event QR code.');
                    const qrBlob = await qrResponse.blob();
                    let blob = qrBlob;
                    let filename = `event-${eventId}-qr.${qrBlob.type.includes('svg') ? 'svg' : qrBlob.type.includes('jpeg') ? 'jpg' : 'png'}`;
                    if (actionType === 'download_event_poster') {
                        const qrData = await new Promise((resolve, reject) => {
                            const reader = new FileReader();
                            reader.onload = () => resolve(String(reader.result));
                            reader.onerror = () => reject(new Error('Unable to prepare the event poster.'));
                            reader.readAsDataURL(qrBlob);
                        });
                        const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
                        const title = escape(event?.name || payload['name'] || 'Event');
                        const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>${title}</title><style>body{font-family:Arial,sans-serif;color:#271234;text-align:center;max-width:760px;margin:40px auto;padding:32px;border:3px solid #542488}h1{font-size:38px}p{line-height:1.6;white-space:pre-line;overflow-wrap:anywhere}img{width:240px;height:240px;object-fit:contain}@media print{body{margin:0;border:0}}</style><body><p>GiveAnywhere</p><h1>${title}</h1><p>${escape(event?.event_datetime_str || event?.event_datetime)}</p><p>${escape(event?.location_name)}</p><p>${escape(event?.description)}</p><img src="${qrData}" alt="Event QR code"><p>Scan to view event details</p><p>${escape(payload['event_url'])}</p></body></html>`;
                        blob = new Blob([html], { type: 'text/html;charset=utf-8' });
                        filename = `event-${eventId}-poster.html`;
                    }
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement('a');
                    link.href = url;
                    link.download = filename;
                    link.click();
                    setTimeout(() => URL.revokeObjectURL(url), 1000);
                }
                catch (error) {
                    this.setStatus('error', error instanceof Error ? error.message : 'Unable to download event asset.');
                }
            },
            error: () => this.setStatus('error', 'Unable to load event details for download.'),
        });
    }
    showProcessing(message) {
        return (Boolean(message.isloading) &&
            !this.normalizedBlocks(message).some((block) => block.type === 'event_recommendation'));
    }
    normalizeAiBlock(block) {
        if (['text', 'markdown', 'status'].includes(block.type || '')) {
            const completion = this.scheduleTextBlock(String(block.data?.['text'] ?? block.text ?? ''));
            if (completion)
                return completion;
        }
        // Only legacy untyped/text responses need event-shape inference.
        // Published, draft, processing and failure cards retain their server type.
        if (block.type && !['text', 'markdown', 'json'].includes(block.type))
            return block;
        const cached = this.normalizedEventBlocks.get(block);
        if (cached)
            return cached;
        const sourceData = recordData(block.data);
        const sourceResult = recordData(sourceData['result']);
        const embeddedValues = recordData(sourceResult['recommended_values'] ??
            sourceData['recommended_values'] ??
            sourceData['parameters']);
        const raw = String(sourceData['text'] ?? block.text ?? '').trim();
        const parsed = Object.keys(embeddedValues).length ? embeddedValues : this.parseJsonRecord(raw);
        if (!parsed || !this.looksLikeEventRecommendation(parsed))
            return block;
        const actions = sourceData['actions'] ?? parsed['actions'] ?? [];
        const normalized = {
            type: 'event_recommendation',
            data: {
                ...sourceData,
                result: {
                    recommended_values: parsed,
                    actions,
                    image_url: parsed['image_url'] ?? parsed['imageurl'] ?? '',
                },
            },
        };
        this.normalizedEventBlocks.set(block, normalized);
        return normalized;
    }
    parseJsonRecord(value) {
        if (!value)
            return null;
        const normalized = value
            .replace(/^```(?:json)?\s*/i, '')
            .replace(/\s*```$/, '')
            .trim();
        try {
            const parsed = JSON.parse(normalized);
            return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
                ? parsed
                : null;
        }
        catch {
            return null;
        }
    }
    looksLikeEventRecommendation(value) {
        return (Boolean(value['name']) &&
            Boolean(value['event_type'] ||
                Array.isArray(value['tickets']) ||
                Array.isArray(value['sponsorships'])));
    }
    blockText(block) {
        return String(block.data?.['text'] ?? block.text ?? '');
    }
    blockDataText(block, key) {
        return String(block.data?.[key] ?? this.blockText(block));
    }
    visibleData(data) {
        const record = recordData(data);
        return Object.entries(record)
            .filter(([key, value]) => !['actions', 'blocks', 'items', 'tasks', 'donor_groups'].includes(key) &&
            value !== null &&
            value !== undefined &&
            typeof value !== 'object')
            .slice(0, 12)
            .map(([key, value]) => ({ key, value }));
    }
    actions(data) {
        const record = recordData(data);
        const nested = recordData(record['result']);
        const explicit = arrayData(record['actions'] ?? nested['actions']);
        if (explicit.length)
            return explicit;
        const available = Array.isArray(record['available_actions']) ? record['available_actions'] : [];
        return available
            .filter((action) => typeof action === 'string' && action.trim().length > 0)
            .map((action) => ({ action_type: action, label: this.titleCase(action) }));
    }
    arrayData(value) {
        return arrayData(value);
    }
    displayValue(value) {
        if (typeof value === 'number')
            return value.toLocaleString();
        if (typeof value === 'boolean')
            return value ? 'Yes' : 'No';
        return String(value ?? '');
    }
    eventValues(data) {
        const record = recordData(data);
        const working = this.eventWorkingCopies.get(record);
        if (working)
            return working;
        const result = recordData(record['result']);
        const draft = recordData(record['draft'] ?? result['draft']);
        // Merge the supported response shapes: empty metadata must not hide
        // populated recommendation or draft fields.
        const values = {
            ...recordData(record['parameters']),
            ...recordData(result['parameters']),
            ...result,
            ...draft,
            ...recordData(record['recommended_values']),
            ...recordData(result['recommended_values']),
        };
        const eventTypeIconUrl = this.firstText(values['event_type_icon_url'], values['event_type_image_url'], values['icon_url'], result['event_type_icon_url'], result['event_type_image_url'], result['icon_url'], record['event_type_icon_url'], record['event_type_image_url'], record['icon_url']);
        const imageUrl = this.firstText(values['imageurl'], values['image_url'], result['imageurl'], result['image_url'], record['imageurl'], record['image_url']);
        const displayValues = eventTypeIconUrl || imageUrl
            ? {
                ...values,
                event_type_icon_url: eventTypeIconUrl,
                imageurl: imageUrl,
                image_url: imageUrl,
            }
            : values;
        const copy = JSON.parse(JSON.stringify(displayValues));
        copy['name'] = this.firstText(copy['name'], copy['event_name']);
        delete copy['event_name'];
        this.eventWorkingCopies.set(record, copy);
        this.eventOriginals.set(copy, JSON.stringify(copy));
        return copy;
    }
    campaignValues(data) {
        const record = recordData(data);
        const cached = this.campaignWorkingCopies.get(record);
        if (cached)
            return cached;
        const result = recordData(record['result']);
        const merged = {
            ...record,
            ...recordData(record['parameters']),
            ...recordData(result['recommended_values']),
            ...result,
            ...recordData(record['draft'] ?? result['draft']),
        };
        const copy = JSON.parse(JSON.stringify(merged));
        copy['name'] = this.firstText(copy['name'], copy['campaign_name']);
        delete copy['campaign_name'];
        copy['goal_amount'] ??= copy['campaign_goal'];
        this.campaignWorkingCopies.set(record, copy);
        this.eventOriginals.set(copy, JSON.stringify(copy));
        return copy;
    }
    campaignEndDate(campaign) {
        const value = campaign['end_date'] ?? campaign['deadline'];
        const date = value ? new Date(String(value)) : null;
        return date && !Number.isNaN(date.getTime()) ? date : null;
    }
    campaignDrawing(campaign) {
        return (this.firstText(campaign['recommendation_drawing_url'], campaign['drawing_url'], recordData(campaign['recommendation_drawing'])['image_url']) || '/assets/management-console/campaign.webp');
    }
    campaignDrawingFallback(event) {
        const image = event.target;
        image.onerror = null;
        image.src = '/assets/management-console/campaign.webp';
    }
    campaignGivingLabel(campaign) {
        const monthly = this.campaignTiers(campaign, 'monthly').length > 0;
        const once = this.campaignTiers(campaign, 'onetime').length > 0;
        return monthly && once
            ? 'One-Time + Monthly Giving'
            : monthly
                ? 'Monthly Giving'
                : once
                    ? 'One-Time Giving'
                    : 'Choose Giving Options';
    }
    campaignReasons(campaign) {
        const reasons = campaign['recommendation_reasons'] ?? campaign['strategy_reasons'];
        return Array.isArray(reasons)
            ? reasons
                .map((reason) => typeof reason === 'string'
                ? reason
                : this.firstText(recordData(reason)['description'], recordData(reason)['reason']))
                .filter(Boolean)
            : [];
    }
    openCampaignTier(campaign, tier) {
        this.campaignTierOwner = campaign;
        this.campaignTierTarget = tier ?? null;
        this.campaignTierForm.reset({
            name: String(tier?.['name'] ?? tier?.['title'] ?? ''),
            description: String(tier?.['description'] ?? ''),
            amount: tier ? this.numberValue(tier['amount']) : null,
        });
        this.campaignTierVisible.set(true);
    }
    saveCampaignTier() {
        if (!this.campaignTierOwner || this.campaignTierForm.invalid) {
            this.campaignTierForm.markAllAsTouched();
            return;
        }
        const value = this.campaignTierForm.getRawValue();
        if (!value.description?.trim()) {
            this.campaignTierForm.controls.description.setErrors({ required: true });
            return;
        }
        if (this.campaignTierTarget)
            Object.assign(this.campaignTierTarget, value);
        else
            this.campaignTierOwner['donation_tiers'] = [
                ...this.arrayData(this.campaignTierOwner['donation_tiers']),
                { ...value, frequency: 'monthly' },
            ];
        this.updateCampaignGiving(this.campaignTierOwner);
        this.campaignTierVisible.set(false);
    }
    async deleteCampaignTier(campaign, tier) {
        if (!(await confirmAction('Delete this donation tier?')))
            return;
        campaign['donation_tiers'] = this.arrayData(campaign['donation_tiers']).filter((item) => item !== tier);
        this.updateCampaignGiving(campaign);
    }
    updateCampaignGiving(campaign) {
        const monthly = this.campaignTiers(campaign, 'monthly').length > 0;
        const once = this.campaignTiers(campaign, 'onetime').length > 0;
        campaign['giving_model'] = monthly ? (once ? 'both' : 'recurring') : 'one_time';
        campaign['supports_recurring'] = monthly;
    }
    campaignValidation(campaign) {
        if (!this.arrayData(campaign['donation_tiers']).length)
            return 'Add at least one donation tier before continuing.';
        if (!String(campaign['name'] ?? '').trim())
            return 'Enter a campaign name.';
        if (!String(campaign['story'] || campaign['description'] || '').trim())
            return 'Enter a campaign story.';
        if (this.numberValue(campaign['goal_amount']) <= 0)
            return 'Enter a fundraising goal greater than zero.';
        if ((campaign['end_date'] || campaign['deadline']) &&
            !campaign['is_open_ended'] &&
            !this.campaignEndDate(campaign))
            return 'Enter a valid end date.';
        if (this.arrayData(campaign['donation_tiers']).some((tier) => this.numberValue(tier['amount']) <= 0 || !String(tier['description'] ?? '').trim()))
            return 'Each donation tier needs a positive amount and description.';
        return '';
    }
    campaignActions(data) {
        return this.actions(data).filter((action) => !['edit_campaign_draft', 'modify_campaign_recommendation'].includes(this.eventActionType(action)));
    }
    submitCampaignAction(action, campaign) {
        if (this.campaignValidation(campaign) || this.isLoading())
            return;
        const edits = {};
        for (const key of [
            'name',
            'headline',
            'tagline',
            'story',
            'description',
            'goal_amount',
            'end_date',
            'deadline',
            'is_open_ended',
            'donation_tiers',
            'giving_model',
            'supports_recurring',
        ]) {
            if (campaign[key] !== undefined)
                edits[key] = campaign[key];
        }
        this.actionEvent({ ...action, payload: { ...recordData(action['payload']), ...edits } });
    }
    campaignTiers(campaign, frequency) {
        return arrayData(campaign['donation_tiers']).filter((tier) => {
            const value = String(tier['frequency'] ?? 'onetime')
                .toLowerCase()
                .replace(/[_-]/g, '');
            return frequency === 'monthly' ? value === 'monthly' : value === 'onetime';
        });
    }
    eventImage(item, event) {
        return (this.firstText(item['icon_url'], item['imageurl'], item['image_url'], item['event_type_icon_url'], item['event_type_image_url']) ||
            (event
                ? this.firstText(event['event_type_icon_url'], event['event_type_image_url'], event['icon_url'], event['imageurl'], event['image_url'])
                : '') ||
            '/assets/images/new-ui-image/event-placeholder.jpg');
    }
    eventTypeImage(event) {
        return (this.firstText(event['event_type_icon_url'], event['event_type_image_url'], event['event_icon_url'], event['event_icon_image_url']) || '/assets/images/new-ui-image/event-placeholder.jpg');
    }
    useEventFallback(domEvent, recommendation) {
        const image = domEvent.target;
        const eventTypeIcon = recommendation
            ? this.firstText(recommendation['event_type_icon_url'], recommendation['event_type_image_url'], recommendation['icon_url'])
            : '';
        if (image && eventTypeIcon && image.src !== eventTypeIcon) {
            image.src = eventTypeIcon;
            return;
        }
        if (image && !image.src.endsWith('/assets/images/new-ui-image/event-placeholder.jpg')) {
            image.src = '/assets/images/new-ui-image/event-placeholder.jpg';
        }
    }
    eventDate(event) {
        return event['event_date'] ?? event['event_datetime'] ?? event['event_start_date'] ?? '';
    }
    eventLocation(event) {
        return this.firstText(event['event_location'], event['location'], event['venue']);
    }
    openEventEditor(target, kind) {
        this.eventEditTarget = target;
        this.eventEditKind.set(kind);
        this.eventEditForm.reset({
            name: target['name'] ?? '',
            description: target['description'] ?? '',
            fundraising_goal: target['fundraising_goal'] ?? null,
            event_date: this.dateTimeLocalValue(this.eventDate(target)),
            event_location: this.eventLocation(target),
            price: target['price'] ?? null,
            attendees_per_ticket: target['attendees_per_ticket'] ?? 1,
            type: target['type'] ?? 'individual',
            quantity: target['quantity'] ?? 1,
            benefits: Array.isArray(target['benefits']) ? target['benefits'].join('\n') : '',
        });
        Object.values(this.eventEditForm.controls).forEach((control) => control.clearValidators());
        this.eventEditForm.controls['description'].setValidators([Validators.required]);
        if (kind === 'event') {
            this.eventEditForm.controls['event_date'].setValidators([Validators.required]);
            this.eventEditForm.controls['event_location'].setValidators([
                Validators.required,
                Validators.pattern(/\S/),
            ]);
            this.eventEditForm.controls['name'].setValidators([Validators.required]);
            this.eventEditForm.controls['fundraising_goal'].setValidators([
                Validators.required,
                Validators.min(1),
            ]);
        }
        else {
            this.eventEditForm.controls['name'].setValidators([Validators.required]);
            this.eventEditForm.controls['price'].setValidators([Validators.required, Validators.min(1)]);
            if (kind === 'ticket')
                this.eventEditForm.controls['attendees_per_ticket'].setValidators([
                    Validators.required,
                    Validators.min(1),
                ]);
            if (kind === 'sponsorship')
                this.eventEditForm.controls['quantity'].setValidators([
                    Validators.required,
                    Validators.min(1),
                ]);
        }
        Object.values(this.eventEditForm.controls).forEach((control) => control.updateValueAndValidity());
        this.eventEditVisible.set(true);
    }
    closeEventEditor() {
        this.eventEditVisible.set(false);
        this.eventEditTarget = null;
    }
    saveEventEditor() {
        if (!this.eventEditTarget)
            return;
        if (this.eventEditForm.invalid) {
            this.eventEditForm.markAllAsTouched();
            return;
        }
        const value = this.eventEditForm.getRawValue();
        const keys = this.eventEditKind() === 'event'
            ? ['name', 'description', 'fundraising_goal', 'event_date', 'event_location']
            : this.eventEditKind() === 'ticket'
                ? ['name', 'description', 'price', 'attendees_per_ticket', 'type']
                : ['name', 'description', 'price', 'quantity', 'benefits'];
        for (const key of keys) {
            this.eventEditTarget[key] =
                key === 'benefits'
                    ? String(value[key] ?? '')
                        .split(/\r?\n/)
                        .map((item) => item.trim())
                        .filter(Boolean)
                    : value[key];
        }
        this.closeEventEditor();
    }
    eventEditorDate() {
        const value = this.eventEditForm.controls['event_date'].value;
        const date = value ? new Date(String(value)) : null;
        return date && !isNaN(date.getTime()) ? date : null;
    }
    dateTimeLocalValue(value) {
        if (!value)
            return '';
        const date = new Date(String(value));
        if (Number.isNaN(date.getTime()))
            return String(value);
        const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
        return local.toISOString().slice(0, 16);
    }
    eventActionLabel(action) {
        const label = String(action['label'] ?? '');
        if (this.eventActionType(action).replace(/[_-]/g, '').toLowerCase() === 'stopjourney' ||
            /^stop\s+journey$/i.test(label.trim()))
            return 'Finish Here';
        return this.eventActionType(action) === 'modify_event_recommendation' ||
            /update\s+and\s+review\s+changes/i.test(label)
            ? 'Undo Changes'
            : label || this.titleCase(this.eventActionType(action));
    }
    eventActionType(action) {
        const explicitType = this.firstText(action['action_type'], action['actionType'], action['type'], action['id']);
        if (explicitType)
            return explicitType;
        const label = String(action['label'] ?? '').trim();
        if (/update(?:\s+and\s+review)?\s+changes/i.test(label))
            return 'modify_event_recommendation';
        if (/create\s+event\s+draft/i.test(label))
            return 'generate_event_draft';
        return '';
    }
    isUndoEventAction(action) {
        return this.eventActionType(action) === 'modify_event_recommendation';
    }
    hasEventChanges(event) {
        const original = this.eventOriginals.get(event);
        return original !== undefined && original !== JSON.stringify(event);
    }
    undoEventChanges(event) {
        const original = this.eventOriginals.get(event);
        if (!original)
            return;
        for (const key of Object.keys(event))
            delete event[key];
        Object.assign(event, JSON.parse(original));
        this.closeEventEditor();
    }
    firstText(...values) {
        return values.map((value) => String(value ?? '').trim()).find(Boolean) ?? '';
    }
    numberValue(value) {
        const number = Number(value);
        return Number.isFinite(number) ? number : 0;
    }
    benefitSummary(sponsor) {
        const benefits = Array.isArray(sponsor['benefits']) ? sponsor['benefits'] : [];
        return (benefits
            .map((benefit) => typeof benefit === 'object' && benefit !== null
            ? String(benefit['label'] ??
                benefit['name'] ??
                benefit['value'] ??
                '')
            : String(benefit ?? ''))
            .filter(Boolean)
            .join(' | ') || 'Benefits included');
    }
    editEventRecommendation(data, event) {
        const action = this.actions(data).find((item) => this.eventActionType(item) === 'modify_event_recommendation');
        if (action)
            this.actionEvent(action, event);
    }
    removeEventItem(event, key, index) {
        const items = event[key];
        if (Array.isArray(items))
            items.splice(index, 1);
    }
    fieldType(field) {
        const type = String(field.type ?? 'text').toLowerCase();
        const semanticName = `${field.name} ${field.label ?? ''}`.toLowerCase();
        if (type === 'dropdown' || type === 'select')
            return 'select';
        if (type === 'date')
            return 'date';
        if (type === 'currency' || type === 'number')
            return 'currency';
        if (type === 'textarea' ||
            type === 'long_text' ||
            /tell\s+(us\s+)?about|description|details|summary|story/.test(semanticName))
            return 'textarea';
        return 'text';
    }
    numberValidation(field, key) {
        const value = Number(field.validation?.[key]);
        return Number.isFinite(value) ? value : null;
    }
    fieldError(field) {
        const control = this.journeyForm.get(field.name);
        if (!control?.touched || !control.errors)
            return '';
        if (control.errors['required'])
            return `${field.label || this.titleCase(field.name)} is required`;
        if (control.errors['minlength'])
            return `Minimum ${field.validation?.['min_length']} characters required`;
        if (control.errors['maxlength'])
            return `Maximum ${field.validation?.['max_length']} characters allowed`;
        if (control.errors['min'])
            return `Value must be at least ${field.validation?.['min']}`;
        if (control.errors['max'])
            return `Value must be at most ${field.validation?.['max']}`;
        return 'Invalid value';
    }
    reviewValue(field) {
        const value = this.journeyForm.value[field.name];
        if (this.fieldType(field) === 'select') {
            const selected = field.options?.find((option) => String(option['value']) === String(value));
            return String(selected?.['label'] ?? value ?? '');
        }
        if (value instanceof Date)
            return value.toLocaleDateString();
        if (this.fieldType(field) === 'currency')
            return this.money(value);
        return String(value ?? '');
    }
    minimumCharacters(field) {
        const backendMinimum = Number(field.validation?.['min_length']);
        return field.name === 'purpose' ||
            field.name === 'event_purpose' ||
            field.name === 'fundraising_purpose'
            ? AI_PURPOSE_MIN_CHARACTERS
            : Number.isFinite(backendMinimum)
                ? backendMinimum
                : 0;
    }
    characterCount(field) {
        const value = String(this.journeyForm.get(field.name)?.value ?? '');
        return ['purpose', 'event_purpose', 'fundraising_purpose'].includes(field.name)
            ? value.trim().length : value.length;
    }
    selectedJourneyTypeLabel() {
        const selectedType = String(this.journeyForm.get('type')?.value ?? '');
        return (this.journeyTypes.find((type) => type.value === selectedType)?.title ??
            this.titleCase(selectedType));
    }
    reviewLabel(field) {
        const label = field.label || this.titleCase(field.name);
        return /tell\s+(us\s+)?about\s+your\s+event/i.test(label) ? 'Event Description' : label;
    }
    setOutreachApproval(tasks, event) {
        this.toggleAllTasks(tasks, { checked: event.target.checked });
    }
    toggleTask(task) {
        task['approved'] = task['approved'] === false;
    }
    toggleAllTasks(tasks, event) {
        tasks.forEach((task) => (task['approved'] = Boolean(event.checked)));
    }
    allApproved(tasks) {
        return tasks.length > 0 && tasks.every((task) => task['approved'] === true);
    }
    formatDate(value) {
        if (!value)
            return '';
        const date = new Date(String(value));
        return Number.isNaN(date.getTime()) ? '' : date.toLocaleString();
    }
    titleCase(value) {
        return String(value ?? '')
            .replace(/[_-]/g, ' ')
            .trim()
            .replace(/\w\S*/g, (part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase());
    }
    money(value) {
        return Number(value ?? 0).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
    }
    bindRouteChanges() {
        this.router.events
            .pipe(filter((event) => event instanceof NavigationEnd), takeUntilDestroyed(this.destroyRef))
            .subscribe(() => this.applyRoute());
        this.applyRoute();
    }
    bindSearch() {
        this.searchControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((query) => {
            const session = this.session();
            const value = String(query ?? '').trim();
            if (!session || value.length <= 3) {
                this.loadRecentConversations(false);
                return;
            }
            this.ai.searchConversations(session, value).subscribe({
                next: (response) => this.conversations.set(response.items ?? response.conversations ?? []),
                error: () => this.setStatus('error', 'Unable to search chats.'),
            });
        });
    }
    applyRoute() {
        const conversationId = this.route.snapshot.paramMap.get('chatid');
        const assetId = this.route.snapshot.paramMap.get('assetid');
        if (conversationId && assetId) {
            this.activeView.set('performance');
            this.loadCompletedAssets(conversationId, assetId);
            return;
        }
        if (conversationId) {
            this.activeView.set('conversation');
            this.loadConversation(conversationId);
            return;
        }
    }
    loadRecentConversations(showError = true) {
        const session = this.session();
        if (!session)
            return;
        this.ai.getRecentConversations(session).subscribe({
            next: (response) => this.conversations.set(response.conversations ?? []),
            error: () => {
                if (showError && this.messages().length)
                    this.setStatus('error', 'Unable to load AI conversations.');
            },
        });
    }
    loadConversation(conversationId) {
        const session = this.requireSession();
        if (!session)
            return;
        this.ai.getConversation(session, conversationId).subscribe({
            next: (response) => {
                const conversation = response.conversation ?? null;
                this.currentConversation.set(conversation);
                this.chatForm.patchValue({
                    conversation_id: conversation?.conversation_id ?? conversationId,
                });
                this.messages.set(conversation?.recent_messages ?? []);
            },
            error: () => this.setStatus('error', 'Unable to load conversation.'),
        });
    }
    loadScheduledOutreach() {
        const session = this.session();
        if (!session)
            return;
        this.ai.getScheduledOutreach(session).subscribe({
            next: (response) => this.scheduledOutreach.set([...(response.outreach_schedule ?? [])].sort((a, b) => String(a['schedule_date']).localeCompare(String(b['schedule_date'])))),
            error: () => this.scheduledOutreach.set([]),
        });
    }
    loadCompletedAssets(conversationId, assetId) {
        const session = this.requireSession();
        if (!session)
            return;
        this.ai.getCompletedOutreachAssets(session, conversationId).subscribe({
            next: (response) => {
                const assets = (response.outreach_schedule ?? []).filter((item) => String(item['status_state'] ?? '').trim() === 'completed');
                this.completedAssets.set(assets);
                this.performanceForm.patchValue({ assetId });
                this.loadPerformance();
            },
            error: () => this.setStatus('error', 'Unable to load completed outreach assets.'),
        });
    }
    sendRequest(session, request, fromJourney = false, refreshSchedule = false) {
        this.isLoading.set(true);
        const userMessage = String(request['message'] ?? '');
        this.messages.set([...this.messages(), { role: 'user', content: userMessage }]);
        this.ai
            .createSession(session, request)
            .pipe(finalize(() => this.chatForm.patchValue({ message: '' })))
            .subscribe({
            next: (response) => {
                const currentConversation = this.currentConversation();
                this.currentConversation.set({
                    ...currentConversation,
                    conversation_id: response.conversation_id ?? currentConversation?.conversation_id,
                    session_id: response.session_id ?? currentConversation?.session_id,
                });
                if (response.output)
                    this.messages.set([
                        ...this.messages(),
                        { role: 'assistant', content: response.output },
                    ]);
                if (response.session_id) {
                    const state = fromJourney && this.journeyStep() === 3
                        ? 'Generating recommendation...'
                        : 'processing';
                    this.messages.set([
                        ...this.messages(),
                        {
                            role: 'assistant',
                            session_id: response.session_id,
                            isloading: true,
                            state,
                            percent: 20,
                        },
                    ]);
                    this.pollStatus(session, response.session_id, fromJourney, refreshSchedule);
                }
                else {
                    this.isLoading.set(false);
                }
            },
            error: (error) => {
                this.isLoading.set(false);
                this.setStatus('error', this.errorMessage(error, 'Unable to send AI Assistant request.'));
            },
        });
    }
    pollStatus(session, sessionId, fromJourney, refreshSchedule) {
        this.ai.getSessionStatus(session, sessionId).subscribe({
            next: (response) => {
                this.replaceLoadingMessage(sessionId, response, response.session_state === 'processing' ||
                    response.session_state === 'queued' ||
                    response.session_state === 'created');
                if (response.session_state === 'processing' ||
                    response.session_state === 'queued' ||
                    response.session_state === 'created') {
                    timer(3000)
                        .pipe(takeUntilDestroyed(this.destroyRef))
                        .subscribe(() => this.pollStatus(session, sessionId, fromJourney, refreshSchedule));
                    return;
                }
                this.isLoading.set(false);
                if (response.conversation_id && !this.currentConversationId()) {
                    this.router.navigate(['/ai-assistant', response.conversation_id]);
                }
                if (fromJourney && this.journeyStep() === 1) {
                    this.createJourneyForm(response);
                    this.journeyStep.set(2);
                }
                else if (fromJourney && this.journeyStep() === 2) {
                    this.createJourneyForm(response, true);
                }
                else if (fromJourney && this.journeyStep() === 3) {
                    const intakeBlock = response.blocks?.find((block) => arrayData(recordData(block.data?.['ui'])['fields']).length > 0);
                    if (intakeBlock) {
                        this.createJourneyForm({ ...response, blocks: [intakeBlock] }, true);
                        this.journeyStep.set(2);
                        this.activeView.set('journey');
                        return;
                    }
                    this.activeView.set('conversation');
                    this.journeyStep.set(1);
                    this.resetJourneyDynamicFields();
                    this.loadRecentConversations(false);
                }
                if (refreshSchedule)
                    this.loadScheduledOutreach();
            },
            error: (error) => {
                const message = this.errorMessage(error, 'Unable to retrieve chat status.');
                this.replaceLoadingMessage(sessionId, {
                    session_id: sessionId,
                    state: 'failed',
                    percent: 100,
                    blocks: [{ type: 'error', data: { text: message } }],
                }, false);
                this.isLoading.set(false);
                this.setStatus('error', message);
            },
        });
    }
    replaceLoadingMessage(sessionId, response, isLoading) {
        this.messages.set(this.messages().map((message) => {
            if (message.session_id !== sessionId)
                return message;
            return {
                ...message,
                blocks: response.blocks ?? message.blocks,
                state: response.state ?? response.session_state ?? message.state,
                percent: response.percent ?? message.percent,
                isloading: isLoading,
            };
        }));
    }
    createJourneyForm(response, preserveExisting = false) {
        if (!preserveExisting)
            this.resetJourneyDynamicFields();
        const firstBlock = response.blocks?.[0];
        const data = firstBlock?.data ?? {};
        const fields = arrayData(recordData(data['ui'])['fields']);
        this.journeyFormData.set({ ...(preserveExisting ? this.journeyFormData() : {}), ...data });
        const existingFields = preserveExisting ? this.journeyFields() : [];
        this.journeyFields.set([
            ...existingFields.filter((existing) => !fields.some((field) => field.name === existing.name)),
            ...fields,
        ]);
        fields.forEach((field) => {
            const validators = [];
            if (field.required)
                validators.push(Validators.required);
            const minLength = this.minimumCharacters(field);
            const maxLength = Number(field.validation?.['max_length']);
            const min = Number(field.validation?.['min']);
            const max = Number(field.validation?.['max']);
            if (minLength > 0)
                validators.push(['purpose', 'event_purpose', 'fundraising_purpose'].includes(field.name)
                    ? aiPurposeMinLength : Validators.minLength(minLength));
            if (Number.isFinite(maxLength))
                validators.push(Validators.maxLength(maxLength));
            if (Number.isFinite(min))
                validators.push(Validators.min(min));
            if (Number.isFinite(max))
                validators.push(Validators.max(max));
            const existingControl = this.journeyForm.get(field.name);
            if (existingControl) {
                existingControl.setValidators(validators);
                existingControl.updateValueAndValidity();
            }
            else {
                this.journeyForm.addControl(field.name, new FormControl(field.value ?? field.default_value ?? '', { validators }));
            }
        });
    }
    resetJourneyDynamicFields() {
        Object.keys(this.journeyForm.controls)
            .filter((key) => key !== 'type')
            .forEach((key) => this.journeyForm.removeControl(key));
        this.journeyFields.set([]);
        this.journeyFormData.set(null);
    }
    parseContent(content) {
        if (typeof content !== 'string')
            return content;
        try {
            return JSON.parse(content);
        }
        catch {
            return content;
        }
    }
    requireSession() {
        const session = this.session();
        if (!organizationIdFor(session)) {
            this.setStatus('error', 'AI Assistant requires an organization account session.');
            return null;
        }
        return session;
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    errorMessage(error, fallback) {
        const root = recordData(error);
        const rawBody = root['error'];
        const body = recordData(rawBody);
        const parsedBody = typeof rawBody === 'string' ? (this.parseJsonRecord(rawBody) ?? {}) : body;
        return ([
            root['message'],
            body['message'],
            body['Message'],
            parsedBody['message'],
            parsedBody['Message'],
            body['error_description'],
            root['statusText'],
        ]
            .map((value) => String(value ?? '').trim())
            .find(Boolean) || fallback);
    }
    static ɵfac = function AiAssistantPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AiAssistantPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AiAssistantPage, selectors: [["app-ai-assistant-page"]], features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService])], decls: 78, vars: 34, consts: [["outreachRecommendationTemplate", ""], ["recommendationTemplate", ""], ["campaignRecommendationTemplate", ""], ["draftTemplate", ""], ["eventTemplate", ""], ["publishTemplate", ""], ["outreachScheduleTemplate", ""], ["entityListTemplate", ""], ["chatContainer", ""], [1, "ai-assistant-page"], [1, "sr-only"], [1, "terms-sections-list", "ai-workspace-section"], [1, "ai-content-box"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "ai-workspace"], [1, "ai-sidebar"], [1, "ai-sidebar-actions"], ["ejs-button", "", "type", "button", 1, "ai-menu-link", 3, "click"], ["src", "/assets/ai-assistant/search-chat.svg", "alt", "", "aria-hidden", "true"], ["src", "/assets/ai-assistant/new-chat.svg", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", 1, "ai-menu-link", 3, "click", "ngClass"], ["src", "/assets/ai-assistant/start-journey.svg", "alt", "", "aria-hidden", "true"], ["role", "tablist", "aria-label", "Assistant navigation", 1, "ai-sidebar-tabs"], ["ejs-button", "", "type", "button", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-signpost"], [4, "ngIf"], ["class", "ai-sidebar-group", 4, "ngIf"], [1, "ai-main-panel", 3, "ngSwitch"], ["class", "ai-conversation-panel", 3, "ai-conversation-empty", 4, "ngSwitchCase"], ["class", "ai-journey-panel", 4, "ngSwitchCase"], ["class", "ai-performance-panel", 4, "ngSwitchCase"], ["header", "Search chats", "width", "640px", 3, "close", "visible", "isModal", "showCloseIcon"], [1, "ai-search-modal-header"], ["placeholder", "Search chats...", 3, "formControl", "showClearButton"], ["ejs-button", "", "type", "button", "aria-label", "Close search", 1, "ai-search-close", 3, "click"], [1, "ai-search-modal-body"], [1, "ai-search-age-label"], ["ejs-button", "", "type", "button", "class", "ai-search-result", 3, "click", 4, "ngFor", "ngForOf"], ["class", "ai-search-empty", 4, "ngIf"], ["cssClass", "ai-event-edit-dialog", "width", "720px", 3, "close", "visible", "isModal", "showCloseIcon"], ["class", "ai-event-edit-modal", 3, "formGroup", "ngSubmit", 4, "ngIf"], ["width", "520px", "header", "Edit Donation Tier", 3, "close", "visible", "isModal", "showCloseIcon"], [1, "ai-event-edit-modal", 3, "ngSubmit", "formGroup"], ["formControlName", "name"], ["formControlName", "description", 3, "multiline"], ["formControlName", "amount", "format", "c2", 3, "min"], ["class", "ai-field-error", 4, "ngIf"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", 3, "click"], [1, "home-config-status", 3, "ngClass"], [1, "ai-sidebar-group"], ["ejs-button", "", "type", "button", "class", "ai-history-item", 3, "click", 4, "ngFor", "ngForOf"], ["id", "outreach-monitoring", "tabindex", "-1"], ["ejs-button", "", "type", "button", 1, "ai-history-item", 3, "click"], ["aria-hidden", "true"], ["src", "/assets/ai-assistant/ai-icon-main.png", "alt", ""], ["ejs-button", "", "type", "button", "class", "ai-history-item", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["ejs-button", "", "type", "button", 1, "ai-history-item", 3, "click", "ngClass"], ["src", "/assets/ai-assistant/search-chat.svg", "alt", ""], ["ejs-button", "", "type", "button", "title", "Delete conversation", "aria-label", "Delete conversation", 1, "ai-delete-chat", 3, "click"], [1, "ai-conversation-panel"], ["ejs-button", "", "type", "button", 1, "ai-sidebar-collapse", 3, "click"], ["aria-hidden", "true", 1, "bi"], [1, "ai-message-scroll"], ["class", "ai-empty-state", 4, "ngIf"], ["class", "ai-message", 3, "ngClass", 4, "ngFor", "ngForOf"], [1, "ai-input-row", 3, "ngSubmit", "formGroup"], ["formControlName", "message", "placeholder", "Ask anything here..."], ["ejs-button", "", "type", "button", 1, "ai-mic-button", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-mic-fill"], ["ejs-button", "", "type", "submit", "title", "Send message", "aria-label", "Send message", 1, "ai-send-button", 3, "disabled"], ["aria-hidden", "true", 1, "bi", "bi-arrow-right"], [1, "ai-empty-state"], ["src", "/assets/ai-assistant/ai-icon-main.png", "alt", "", "aria-hidden", "true", 1, "ai-empty-icon"], [1, "ai-message", 3, "ngClass"], [1, "ai-message-avatar"], [1, "ai-message-body"], ["class", "ai-processing", 4, "ngIf"], [4, "ngFor", "ngForOf"], [1, "ai-processing"], [1, "ai-progress"], [3, "ngSwitch"], [3, "type", "data", "busy", "action", 4, "ngSwitchCase"], ["class", "ai-block-text", 4, "ngSwitchCase"], ["class", "ai-structured-card ai-event-response", 4, "ngSwitchCase"], ["class", "ai-outreach-recommendation", 4, "ngSwitchCase"], ["class", "ai-structured-card ai-campaign-published", 4, "ngSwitchCase"], ["class", "ai-event-publish-result", 4, "ngSwitchCase"], ["class", "ai-error-block ai-journey-error", 4, "ngSwitchCase"], ["class", "ai-outreach-assets", 4, "ngSwitchCase"], ["class", "ai-outreach-complete", 4, "ngSwitchCase"], ["class", "ai-structured-card", 4, "ngSwitchCase"], ["class", "ai-block-text ai-markdown", 3, "innerHTML", 4, "ngSwitchCase"], ["class", "ai-status-block", 4, "ngSwitchCase"], ["class", "ai-error-block", 4, "ngSwitchCase"], ["class", "ai-block-text", 4, "ngSwitchDefault"], [3, "action", "type", "data", "busy"], [1, "ai-block-text"], [1, "ai-structured-card", "ai-event-response"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "ai-outreach-recommendation"], [1, "ai-structured-card", "ai-campaign-published"], [3, "action", "data", "actions", "busy"], [1, "ai-event-publish-result"], ["resourceType", "event", 3, "action", "data", "actions", "busy"], [1, "ai-error-block", "ai-journey-error"], ["class", "ai-action-row", 4, "ngIf"], [1, "ai-action-row"], ["ejs-button", "", "type", "button", "class", "btn custom-btn addstoreBtn py-2", 3, "click", 4, "ngFor", "ngForOf"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "click"], [1, "ai-outreach-assets"], [3, "schedule", "data", "campaign", "scheduled", "busy"], [1, "ai-outreach-complete"], [1, "ai-structured-card"], [1, "ai-block-text", "ai-markdown", 3, "innerHTML"], [1, "ai-status-block"], [1, "ai-error-block"], [1, "ai-journey-panel"], [1, "account-section-heading", "ai-section-heading"], [1, "eyebrow-title"], [1, "account-status-pill"], [1, "ai-journey-form", 3, "formGroup"], ["class", "ai-journey-types", 4, "ngIf"], ["class", "ai-dynamic-fields", 4, "ngIf"], [1, "ai-step-actions"], ["ejs-button", "", "type", "button", "class", "btn custom-btn lightBtn py-2", 3, "click", 4, "ngIf"], ["ejs-button", "", "type", "button", "class", "btn custom-btn ai-primary-button py-2", 3, "disabled", "click", 4, "ngIf"], [1, "ai-journey-types"], ["class", "ai-journey-card", 3, "ngClass", 4, "ngFor", "ngForOf"], [1, "ai-journey-card", 3, "ngClass"], ["name", "type", "formControlName", "type", 3, "value", "label"], ["alt", "", "aria-hidden", "true", 3, "src"], [1, "ai-dynamic-fields"], ["class", "ai-field", 3, "platform-purpose-editor", "ai-field-paragraph", 4, "ngFor", "ngForOf"], [1, "ai-field"], [3, "formControlName", "placeholder", 4, "ngIf"], ["multiline", "true", 3, "formControlName", "placeholder", 4, "ngIf"], ["format", "c2", "currency", "USD", 3, "formControlName", "min", "max", 4, "ngIf"], ["format", "MM/dd/yyyy", 3, "formControlName", "strictMode", 4, "ngIf"], [3, "formControlName", "dataSource", "fields", "placeholder", 4, "ngIf"], ["class", "ai-field-footer", 4, "ngIf"], [3, "formControlName", "placeholder"], ["multiline", "true", 3, "formControlName", "placeholder"], ["format", "c2", "currency", "USD", 3, "formControlName", "min", "max"], ["format", "MM/dd/yyyy", 3, "formControlName", "strictMode"], [3, "formControlName", "dataSource", "fields", "placeholder"], [1, "ai-field-footer"], ["class", "ai-character-count", 3, "invalid", 4, "ngIf"], [1, "ai-field-error"], [1, "ai-character-count"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", "py-2", 3, "click"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "ai-primary-button", "py-2", 3, "click", "disabled"], [1, "ai-performance-panel"], [1, "ai-filter-row", 3, "ngSubmit", "formGroup"], ["formControlName", "assetId", "placeholder", "Select completed task", 3, "dataSource", "fields"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "addstoreBtn", "py-2"], [1, "account-metrics", "ai-performance-metrics"], ["ejs-button", "", "type", "button", 1, "ai-search-result", 3, "click"], ["aria-hidden", "true", 1, "ai-search-result-icon"], [1, "ai-search-empty"], [1, "ai-event-edit-grid"], [1, "wide"], ["class", "wide", 4, "ngIf"], ["class", "ai-event-edit-error", 4, "ngIf"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "ai-event-edit-save", 3, "click"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "ai-event-edit-cancel", 3, "click"], ["formControlName", "fundraising_goal", "format", "n2", 3, "min", "step", "decimals"], [3, "change", "value"], ["formControlName", "event_location"], ["formControlName", "price", "format", "n2", 3, "min", "step", "decimals"], ["formControlName", "attendees_per_ticket", "format", "n0", 3, "min", "step", "decimals"], ["formControlName", "type", 3, "dataSource", "fields"], ["formControlName", "quantity", "format", "n0", 3, "min", "step", "decimals"], ["formControlName", "benefits", "placeholder", "Enter one benefit per line", 3, "multiline"], [1, "ai-event-edit-error"], ["class", "outreach-design", 4, "ngIf"], [1, "outreach-design"], [1, "outreach-design-banner"], ["aria-label", "Email, social and SMS", 1, "outreach-design-icons"], [1, "bi", "bi-envelope-heart"], [1, "bi", "bi-share"], [1, "bi", "bi-chat-dots"], ["class", "outreach-plan-text outreach-intro", 4, "ngIf"], ["class", "outreach-campaign", 4, "ngIf"], [1, "outreach-design-columns"], [1, "outreach-design-panel"], ["aria-hidden", "true", 1, "bi", "bi-envelope"], ["class", "outreach-group", 4, "ngIf"], ["class", "outreach-group", 4, "ngFor", "ngForOf"], ["aria-hidden", "true", 1, "bi", "bi-file-earmark-text"], [1, "outreach-plan-settings"], ["format", "n0", 3, "change", "value", "min", "decimals"], [1, "outreach-channel-note"], ["aria-hidden", "true", 1, "bi", "bi-share"], ["aria-hidden", "true", 1, "bi", "bi-chat-dots"], [1, "outreach-design-actions"], ["ejs-button", "", "type", "button", 3, "disabled", "click", 4, "ngFor", "ngForOf"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-arrow-counterclockwise"], ["role", "alert", 4, "ngIf"], [1, "outreach-plan-text", "outreach-intro"], [1, "outreach-campaign"], ["alt", "Campaign illustration", 3, "error", "src"], ["aria-hidden", "true", 1, "bi", "bi-bullseye"], [1, "outreach-group"], [3, "change", "checked", "disabled"], [3, "change", "checked"], ["aria-hidden", "true", 1, "bi", "bi-calendar-event"], ["role", "alert"], [1, "ai-card-header"], [1, "ai-key-values"], [3, "ai-field-wide", 4, "ngFor", "ngForOf"], ["class", "ai-event-recommendation ai-campaign-recommendation", 4, "ngIf"], [1, "ai-event-recommendation", "ai-campaign-recommendation"], ["aria-label", "Campaign workflow", 1, "campaign-workflow"], ["class", "ai-dynamic-fields ai-campaign-editor", 4, "ngIf"], [1, "ai-event-hero"], [1, "ai-event-overview"], [1, "ai-event-heading"], [1, "campaign-kind"], [1, "ai-event-summary-details"], ["ejs-button", "", "type", "button", 1, "ai-event-edit-main", 3, "click", "title"], ["aria-hidden", "true", 1, "bi", "bi-calendar3"], ["aria-hidden", "true", 1, "bi", "bi-heart"], [1, "ai-event-goal"], [1, "ai-event-goal-heading"], ["aria-hidden", "true", 1, "ai-event-target"], [1, "bi", "bi-bullseye"], ["aria-hidden", "true", 1, "bi", "bi-check-circle"], ["class", "ai-event-panel ai-campaign-story", 4, "ngIf"], [1, "ai-event-columns"], ["class", "ai-event-panel campaign-strategy", 4, "ngIf"], [1, "ai-event-footer"], [1, "ai-event-actions"], ["ejs-button", "", "type", "button", "class", "btn custom-btn ai-primary-button py-2", 3, "disabled", "click", 4, "ngFor", "ngForOf"], [1, "ai-dynamic-fields", "ai-campaign-editor"], [3, "change", "multiline", "value"], ["format", "c2", 3, "change", "value", "min"], [3, "change", "value", "strictMode"], ["label", "Open-ended campaign", 3, "change", "checked"], [1, "ai-action-row", "campaign-editor-actions"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "ai-primary-button", 3, "click"], [1, "ai-event-panel", "ai-campaign-story"], [1, "bi", "bi-file-text"], ["class", "ai-event-panel", 4, "ngIf"], [1, "ai-event-panel"], ["class", "campaign-recommended", 4, "ngIf"], ["class", "ai-event-line-item ai-campaign-tier", 4, "ngFor", "ngForOf"], [1, "campaign-recommended"], [1, "ai-event-line-item", "ai-campaign-tier"], ["aria-hidden", "true", 1, "ai-campaign-tier-icon"], [1, "bi", "bi-gift"], [1, "ai-event-item-copy"], [1, "ai-event-item-meta"], [1, "ai-event-item-actions"], ["ejs-button", "", "type", "button", "title", "Edit donation tier", "aria-label", "Edit donation tier", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "title", "Delete donation tier", "aria-label", "Delete donation tier", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], [1, "ai-event-panel", "campaign-strategy"], [1, "bi", "bi-lightbulb"], [1, "campaign-monthly-callout"], ["aria-hidden", "true", 1, "bi", "bi-info-circle-fill"], ["class", "ai-event-recommendation ai-branded-event", 4, "ngIf"], [1, "ai-event-recommendation", "ai-branded-event"], [3, "error", "src", "alt"], ["ejs-button", "", "type", "button", "title", "Edit event details", "aria-label", "Edit event details", 1, "ai-event-edit-main", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-geo-alt"], ["class", "ai-event-goal", 4, "ngIf"], ["class", "ai-event-actions", 4, "ngIf"], [1, "bi", "bi-ticket-perforated"], ["class", "ai-event-line-item", 4, "ngFor", "ngForOf"], [1, "ai-event-insight"], ["aria-hidden", "true", 1, "bi", "bi-lightbulb"], [1, "ai-event-line-item"], ["alt", "", "aria-hidden", "true", 3, "error", "src"], ["ejs-button", "", "type", "button", "title", "Edit ticket", "aria-label", "Edit ticket", 3, "click"], [1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "title", "Remove ticket", "aria-label", "Remove ticket", 3, "click", 4, "ngIf"], ["ejs-button", "", "type", "button", "title", "Remove ticket", "aria-label", "Remove ticket", 3, "click"], [1, "bi", "bi-trash2"], [1, "bi", "bi-bookmark-star"], [1, "ai-event-insight", "sponsor"], ["aria-hidden", "true", 1, "bi", "bi-trophy"], ["ejs-button", "", "type", "button", "title", "Edit sponsorship", "aria-label", "Edit sponsorship", 3, "click"], ["ejs-button", "", "type", "button", "title", "Remove sponsorship", "aria-label", "Remove sponsorship", 3, "click"], [1, "ai-publish-card"], [1, "ai-publish-heading"], ["aria-hidden", "true", 1, "ai-publish-icon"], [1, "bi", "bi-check-circle-fill"], ["class", "ai-event-actions ai-publish-actions", 4, "ngIf"], [1, "ai-event-actions", "ai-publish-actions"], ["class", "outreach-complete-card", 4, "ngIf"], [1, "outreach-thanks"], [1, "outreach-ready-footer"], [1, "outreach-complete-card"], [1, "outreach-ready-banner"], [1, "ready-check"], ["aria-label", "Email, social media and SMS", 1, "outreach-channel-art"], ["title", "Email", 1, "bi", "bi-envelope-heart"], ["title", "Social media", 1, "bi", "bi-share"], ["title", "SMS", 1, "bi", "bi-chat-dots"], [1, "outreach-ready-body"], [1, "outreach-stats"], ["aria-hidden", "true", 1, "bi", "bi-list-task"], ["aria-hidden", "true", 1, "bi", "bi-clock"], [1, "outreach-channel-status"], [1, "outreach-ready-actions"], ["aria-hidden", "true", 1, "bi", "bi-bar-chart"], ["ejs-button", "", "type", "button", 3, "click", 4, "ngIf"], [1, "ai-entity-list"], ["class", "ai-entity-row", 4, "ngFor", "ngForOf"], [1, "ai-entity-row"]], template: function AiAssistantPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main", 9)(1, "h1", 10);
            i0.ɵɵtext(2, "AI Assistant");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "section", 11)(4, "article", 12);
            i0.ɵɵtemplate(5, AiAssistantPage_p_5_Template, 2, 2, "p", 13);
            i0.ɵɵelementStart(6, "div", 14)(7, "aside", 15)(8, "div", 16)(9, "button", 17);
            i0.ɵɵlistener("click", function AiAssistantPage_Template_button_click_9_listener() { return ctx.openSearchDialog(); });
            i0.ɵɵelement(10, "img", 18);
            i0.ɵɵelementStart(11, "strong");
            i0.ɵɵtext(12, "Search Chat");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(13, "button", 17);
            i0.ɵɵlistener("click", function AiAssistantPage_Template_button_click_13_listener() { return ctx.newChat(); });
            i0.ɵɵelement(14, "img", 19);
            i0.ɵɵelementStart(15, "strong");
            i0.ɵɵtext(16, "New Chat");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(17, "button", 20);
            i0.ɵɵlistener("click", function AiAssistantPage_Template_button_click_17_listener() { return ctx.showJourney(); });
            i0.ɵɵelement(18, "img", 21);
            i0.ɵɵelementStart(19, "strong");
            i0.ɵɵtext(20, "New Journey");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(21, "div", 22)(22, "button", 23);
            i0.ɵɵlistener("click", function AiAssistantPage_Template_button_click_22_listener() { return ctx.sidebarTab.set("journeys"); });
            i0.ɵɵelement(23, "i", 24);
            i0.ɵɵtext(24, " Journeys ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(25, "button", 23);
            i0.ɵɵlistener("click", function AiAssistantPage_Template_button_click_25_listener() { return ctx.sidebarTab.set("history"); });
            i0.ɵɵtext(26, " History ");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(27, AiAssistantPage_ng_container_27_Template, 17, 4, "ng-container", 25)(28, AiAssistantPage_section_28_Template, 4, 1, "section", 26);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(29, "section", 27);
            i0.ɵɵtemplate(30, AiAssistantPage_div_30_Template, 13, 16, "div", 28)(31, AiAssistantPage_section_31_Template, 15, 6, "section", 29)(32, AiAssistantPage_section_32_Template, 35, 9, "section", 30);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(33, "ejs-dialog", 31);
            i0.ɵɵlistener("close", function AiAssistantPage_Template_ejs_dialog_close_33_listener() { return ctx.closeSearchDialog(); });
            i0.ɵɵelementStart(34, "div", 32);
            i0.ɵɵelement(35, "ejs-textbox", 33);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(36, "button", 34);
            i0.ɵɵlistener("click", function AiAssistantPage_Template_button_click_36_listener() { return ctx.closeSearchDialog(); });
            i0.ɵɵtext(37, " x ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(38, "div", 35)(39, "p", 36);
            i0.ɵɵtext(40, "Older");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(41, AiAssistantPage_button_41_Template, 4, 1, "button", 37)(42, AiAssistantPage_p_42_Template, 2, 0, "p", 38);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(43, "ejs-dialog", 39);
            i0.ɵɵlistener("close", function AiAssistantPage_Template_ejs_dialog_close_43_listener() { return ctx.closeEventEditor(); });
            i0.ɵɵtemplate(44, AiAssistantPage_form_44_Template, 24, 14, "form", 40);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(45, AiAssistantPage_ng_template_45_Template, 1, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor)(47, AiAssistantPage_ng_template_47_Template, 9, 5, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor)(49, AiAssistantPage_ng_template_49_Template, 1, 1, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementStart(51, "ejs-dialog", 41);
            i0.ɵɵlistener("close", function AiAssistantPage_Template_ejs_dialog_close_51_listener() { return ctx.campaignTierVisible.set(false); });
            i0.ɵɵelementStart(52, "form", 42);
            i0.ɵɵlistener("ngSubmit", function AiAssistantPage_Template_form_ngSubmit_52_listener() { return ctx.saveCampaignTier(); });
            i0.ɵɵelementStart(53, "label");
            i0.ɵɵtext(54, "Title (optional)");
            i0.ɵɵelement(55, "ejs-textbox", 43);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(56, "label");
            i0.ɵɵtext(57, "Description");
            i0.ɵɵelement(58, "ejs-textbox", 44);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(59, "label");
            i0.ɵɵtext(60, "Amount");
            i0.ɵɵelement(61, "ejs-numerictextbox", 45);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(62, AiAssistantPage_p_62_Template, 2, 0, "p", 46);
            i0.ɵɵelementStart(63, "footer")(64, "button", 47);
            i0.ɵɵtext(65, "Save Tier");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(66, "button", 48);
            i0.ɵɵlistener("click", function AiAssistantPage_Template_button_click_66_listener() { return ctx.campaignTierVisible.set(false); });
            i0.ɵɵtext(67, " Cancel ");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵtemplate(68, AiAssistantPage_ng_template_68_Template, 1, 4, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor)(70, AiAssistantPage_ng_template_70_Template, 1, 1, "ng-template", null, 4, i0.ɵɵtemplateRefExtractor)(72, AiAssistantPage_ng_template_72_Template, 10, 3, "ng-template", null, 5, i0.ɵɵtemplateRefExtractor)(74, AiAssistantPage_ng_template_74_Template, 11, 1, "ng-template", null, 6, i0.ɵɵtemplateRefExtractor)(76, AiAssistantPage_ng_template_76_Template, 5, 2, "ng-template", null, 7, i0.ɵɵtemplateRefExtractor);
        } if (rf & 2) {
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance();
            i0.ɵɵclassProp("sidebar-collapsed", !ctx.sidebarOpen());
            i0.ɵɵadvance(11);
            i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(32, _c0, ctx.activeView() === "journey"));
            i0.ɵɵadvance(5);
            i0.ɵɵclassProp("active", ctx.sidebarTab() === "journeys");
            i0.ɵɵadvance(3);
            i0.ɵɵclassProp("active", ctx.sidebarTab() === "history");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.sidebarTab() === "journeys");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.sidebarTab() === "history");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngSwitch", ctx.activeView());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngSwitchCase", "conversation");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngSwitchCase", "journey");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngSwitchCase", "performance");
            i0.ɵɵadvance();
            i0.ɵɵproperty("visible", ctx.searchVisible())("isModal", true)("showCloseIcon", true);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("formControl", ctx.searchControl)("showClearButton", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("ngForOf", ctx.conversations());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.conversations().length);
            i0.ɵɵadvance();
            i0.ɵɵproperty("visible", ctx.eventEditVisible())("isModal", true)("showCloseIcon", false);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.eventEditVisible());
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("visible", ctx.campaignTierVisible())("isModal", true)("showCloseIcon", true);
            i0.ɵɵadvance();
            i0.ɵɵproperty("formGroup", ctx.campaignTierForm);
            i0.ɵɵadvance(3);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("multiline", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("min", 1);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.campaignTierForm.invalid && ctx.campaignTierForm.touched);
        } }, dependencies: [RaffleAuctionJourneyComponent,
            DateTimePickerModule, i1.DateTimePickerComponent, SwitchModule, i2.SwitchComponent, OutreachAssetsComponent,
            AccordionModule,
            CampaignPublishedComponent,
            ButtonModule, i2.ButtonComponent, CheckBoxModule, i2.CheckBoxComponent, DatePickerModule, i1.DatePickerComponent, DialogModule, i3.DialogComponent, DropDownListModule, i4.DropDownListComponent, GridModule,
            MultiSelectModule,
            NgClass,
            NgFor,
            NgIf,
            NgSwitch,
            NgSwitchCase,
            NgSwitchDefault,
            NgTemplateOutlet,
            NumericTextBoxModule, i5.NumericTextBoxComponent, RadioButtonModule, i2.RadioButtonComponent, ReactiveFormsModule, i6.ɵNgNoValidate, i6.NgControlStatus, i6.NgControlStatusGroup, i6.FormControlDirective, i6.FormGroupDirective, i6.FormControlName, TextBoxModule, i5.TextBoxComponent, CurrencyPipe], styles: ["@import './campaign-recommendation.css';\n\n@import './response-cards.css';"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AiAssistantPage, [{
        type: Component,
        args: [{ selector: 'app-ai-assistant-page', imports: [
                    RaffleAuctionJourneyComponent,
                    DateTimePickerModule,
                    SwitchModule,
                    CurrencyPipe,
                    OutreachAssetsComponent,
                    AccordionModule,
                    CampaignPublishedComponent,
                    ButtonModule,
                    CheckBoxModule,
                    DatePickerModule,
                    DialogModule,
                    DropDownListModule,
                    GridModule,
                    MultiSelectModule,
                    NgClass,
                    NgFor,
                    NgIf,
                    NgSwitch,
                    NgSwitchCase,
                    NgSwitchDefault,
                    NgTemplateOutlet,
                    NumericTextBoxModule,
                    RadioButtonModule,
                    ReactiveFormsModule,
                    TextBoxModule,
                ], providers: [PageService, SearchService, SortService], template: "<main class=\"ai-assistant-page\">\r\n  <h1 class=\"sr-only\">AI Assistant</h1>\r\n  <section class=\"terms-sections-list ai-workspace-section\">\r\n    <article class=\"ai-content-box\">\r\n      <p\r\n        *ngIf=\"statusMessage()\"\r\n        class=\"home-config-status\"\r\n        [ngClass]=\"statusType()\"\r\n      >\r\n        {{ statusMessage() }}\r\n      </p>\r\n\r\n      <div class=\"ai-workspace\" [class.sidebar-collapsed]=\"!sidebarOpen()\">\r\n        <aside class=\"ai-sidebar\">\r\n          <div class=\"ai-sidebar-actions\">\r\n            <button\r\n              ejs-button\r\n              type=\"button\"\r\n              class=\"ai-menu-link\"\r\n              (click)=\"openSearchDialog()\"\r\n            >\r\n              <img\r\n                src=\"/assets/ai-assistant/search-chat.svg\"\r\n                alt=\"\"\r\n                aria-hidden=\"true\"\r\n              />\r\n              <strong>Search Chat</strong>\r\n            </button>\r\n            <button\r\n              ejs-button\r\n              type=\"button\"\r\n              class=\"ai-menu-link\"\r\n              (click)=\"newChat()\"\r\n            >\r\n              <img\r\n                src=\"/assets/ai-assistant/new-chat.svg\"\r\n                alt=\"\"\r\n                aria-hidden=\"true\"\r\n              />\r\n              <strong>New Chat</strong>\r\n            </button>\r\n            <button\r\n              ejs-button\r\n              type=\"button\"\r\n              class=\"ai-menu-link\"\r\n              [ngClass]=\"{ active: activeView() === 'journey' }\"\r\n              (click)=\"showJourney()\"\r\n            >\r\n              <img\r\n                src=\"/assets/ai-assistant/start-journey.svg\"\r\n                alt=\"\"\r\n                aria-hidden=\"true\"\r\n              />\r\n              <strong>New Journey</strong>\r\n            </button>\r\n          </div>\r\n\r\n          <div\r\n            class=\"ai-sidebar-tabs\"\r\n            role=\"tablist\"\r\n            aria-label=\"Assistant navigation\"\r\n          >\r\n            <button\r\n              ejs-button\r\n              type=\"button\"\r\n              [class.active]=\"sidebarTab() === 'journeys'\"\r\n              (click)=\"sidebarTab.set('journeys')\"\r\n            >\r\n              <i class=\"bi bi-signpost\" aria-hidden=\"true\"></i> Journeys\r\n            </button>\r\n            <button\r\n              ejs-button\r\n              type=\"button\"\r\n              [class.active]=\"sidebarTab() === 'history'\"\r\n              (click)=\"sidebarTab.set('history')\"\r\n            >\r\n              History\r\n            </button>\r\n          </div>\r\n\r\n          <ng-container *ngIf=\"sidebarTab() === 'journeys'\">\r\n            <section class=\"ai-sidebar-group\">\r\n              <h2>Active Journeys</h2>\r\n              <button\r\n                *ngFor=\"let chat of activeJourneys()\"\r\n                ejs-button\r\n                type=\"button\"\r\n                class=\"ai-history-item\"\r\n                (click)=\"selectConversation(chat)\"\r\n              >\r\n                <i aria-hidden=\"true\"\r\n                  ><img src=\"/assets/ai-assistant/ai-icon-main.png\" alt=\"\"\r\n                /></i>\r\n                <span>{{ chat.title || 'Untitled Journey' }}</span>\r\n                <small\r\n                  >{{ chat.journey_completion_state || 'incomplete' }}</small\r\n                >\r\n              </button>\r\n            </section>\r\n\r\n            <section class=\"ai-sidebar-group\">\r\n              <h2>Completed Journeys</h2>\r\n              <button\r\n                *ngFor=\"let chat of completedJourneys()\"\r\n                ejs-button\r\n                type=\"button\"\r\n                class=\"ai-history-item\"\r\n                (click)=\"selectConversation(chat)\"\r\n              >\r\n                <i aria-hidden=\"true\">OK</i>\r\n                <span>{{ chat.title || 'Untitled Journey' }}</span>\r\n                <small\r\n                  >{{ formatDate(chat.journey_completed_at || chat.create_date)\r\n                  }}</small\r\n                >\r\n              </button>\r\n            </section>\r\n\r\n            <section class=\"ai-sidebar-group\">\r\n              <h2 id=\"outreach-monitoring\" tabindex=\"-1\">\r\n                Monitoring &amp; Tracking\r\n              </h2>\r\n              <button\r\n                *ngFor=\"let item of scheduledPending()\"\r\n                ejs-button\r\n                type=\"button\"\r\n                class=\"ai-history-item\"\r\n                (click)=\"openPerformance(item)\"\r\n              >\r\n                <i aria-hidden=\"true\">M</i>\r\n                <span>{{ item['title'] || 'Scheduled Outreach' }}</span>\r\n                <small\r\n                  >{{ titleCase(item['status_state']) }} - {{\r\n                  formatDate(item['schedule_date']) }}</small\r\n                >\r\n              </button>\r\n            </section>\r\n\r\n            <section class=\"ai-sidebar-group\">\r\n              <h2>Performance Overview</h2>\r\n              <button\r\n                *ngFor=\"let item of scheduledCompleted()\"\r\n                ejs-button\r\n                type=\"button\"\r\n                class=\"ai-history-item\"\r\n                (click)=\"openPerformance(item)\"\r\n              >\r\n                <i aria-hidden=\"true\">P</i>\r\n                <span>{{ item['title'] || 'Completed Outreach' }}</span>\r\n                <small>{{ formatDate(item['schedule_date']) }}</small>\r\n              </button>\r\n            </section>\r\n          </ng-container>\r\n\r\n          <section *ngIf=\"sidebarTab() === 'history'\" class=\"ai-sidebar-group\">\r\n            <h2>History</h2>\r\n            <button\r\n              *ngFor=\"let chat of conversations()\"\r\n              ejs-button\r\n              type=\"button\"\r\n              class=\"ai-history-item\"\r\n              [ngClass]=\"{ active: chat.conversation_id === currentConversationId() }\"\r\n              (click)=\"selectConversation(chat)\"\r\n            >\r\n              <i aria-hidden=\"true\"\r\n                ><img src=\"/assets/ai-assistant/search-chat.svg\" alt=\"\"\r\n              /></i>\r\n              <span>{{ chat.title || 'Untitled Chat' }}</span>\r\n              <small>{{ formatDate(chat.create_date) }}</small>\r\n              <button\r\n                ejs-button\r\n                type=\"button\"\r\n                class=\"ai-delete-chat\"\r\n                title=\"Delete conversation\"\r\n                aria-label=\"Delete conversation\"\r\n                (click)=\"deleteConversation(chat, $event)\"\r\n              >\r\n                x\r\n              </button>\r\n            </button>\r\n          </section>\r\n        </aside>\r\n\r\n        <section class=\"ai-main-panel\" [ngSwitch]=\"activeView()\">\r\n          <div\r\n            *ngSwitchCase=\"'conversation'\"\r\n            class=\"ai-conversation-panel\"\r\n            [class.ai-conversation-empty]=\"!messages().length\"\r\n          >\r\n            <button\r\n              ejs-button\r\n              type=\"button\"\r\n              class=\"ai-sidebar-collapse\"\r\n              [attr.aria-label]=\"sidebarOpen() ? 'Collapse sidebar' : 'Expand sidebar'\"\r\n              [attr.aria-expanded]=\"sidebarOpen()\"\r\n              (click)=\"sidebarOpen.update((open) => !open)\"\r\n            >\r\n              <i\r\n                class=\"bi\"\r\n                [class.bi-layout-sidebar]=\"sidebarOpen()\"\r\n                [class.bi-layout-sidebar-reverse]=\"!sidebarOpen()\"\r\n                aria-hidden=\"true\"\r\n              ></i>\r\n            </button>\r\n            <div #chatContainer class=\"ai-message-scroll\">\r\n              <section *ngIf=\"!messages().length\" class=\"ai-empty-state\">\r\n                <img\r\n                  class=\"ai-empty-icon\"\r\n                  src=\"/assets/ai-assistant/ai-icon-main.png\"\r\n                  alt=\"\"\r\n                  aria-hidden=\"true\"\r\n                />\r\n                <h2>\r\n                  Hey {{ session()?.username || 'there' }}! How I can assist\r\n                  you?\r\n                </h2>\r\n              </section>\r\n\r\n              <article\r\n                *ngFor=\"let message of visibleMessages()\"\r\n                class=\"ai-message\"\r\n                [ngClass]=\"message.role === 'user' ? 'user' : 'assistant'\"\r\n              >\r\n                <div class=\"ai-message-avatar\">\r\n                  {{ message.role === 'user' ? 'You' : 'AI' }}\r\n                </div>\r\n                <div class=\"ai-message-body\">\r\n                  <p\r\n                    *ngIf=\"message.content && !normalizedBlocks(message).length\"\r\n                  >\r\n                    {{ message.content }}\r\n                  </p>\r\n                  <div *ngIf=\"showProcessing(message)\" class=\"ai-processing\">\r\n                    <span></span>\r\n                    <div>\r\n                      <strong\r\n                        >{{ journeyStep() === 3 && message.isloading ?\r\n                        'Generating recommendation...' : titleCase(message.state\r\n                        || 'processing') }}</strong\r\n                      >\r\n                      <div class=\"ai-progress\">\r\n                        <i [style.width.%]=\"message.percent || 35\"></i>\r\n                      </div>\r\n                    </div>\r\n                  </div>\r\n\r\n                  <ng-container *ngFor=\"let block of normalizedBlocks(message)\">\r\n                    <ng-container [ngSwitch]=\"block.type\">\r\n                      <app-raffle-auction-journey *ngSwitchCase=\"'workshop_recommendation'\" [type]=\"block.type || ''\" [data]=\"block.data || {}\" [busy]=\"isLoading()\" (action)=\"actionEvent($event)\" />\r\n                      <app-raffle-auction-journey *ngSwitchCase=\"'workshop_draft'\" [type]=\"block.type || ''\" [data]=\"block.data || {}\" [busy]=\"isLoading()\" (action)=\"actionEvent($event)\" />\r\n                      <app-raffle-auction-journey *ngSwitchCase=\"'workshop_draft_review'\" [type]=\"block.type || ''\" [data]=\"block.data || {}\" [busy]=\"isLoading()\" (action)=\"actionEvent($event)\" />\r\n                      <app-raffle-auction-journey *ngSwitchCase=\"'workshop_draft_created'\" [type]=\"block.type || ''\" [data]=\"block.data || {}\" [busy]=\"isLoading()\" (action)=\"actionEvent($event)\" />\r\n                      <app-raffle-auction-journey *ngSwitchCase=\"'workshop_recommendation_failed'\" [type]=\"block.type || ''\" [data]=\"block.data || {}\" [busy]=\"isLoading()\" (action)=\"actionEvent($event)\" />\r\n                      <app-raffle-auction-journey *ngSwitchCase=\"'raffle_recommendation'\" [type]=\"block.type || ''\" [data]=\"block.data || {}\" [busy]=\"isLoading()\" (action)=\"actionEvent($event)\" />\r\n                      <app-raffle-auction-journey *ngSwitchCase=\"'raffle_draft'\" [type]=\"block.type || ''\" [data]=\"block.data || {}\" [busy]=\"isLoading()\" (action)=\"actionEvent($event)\" />\r\n                      <app-raffle-auction-journey *ngSwitchCase=\"'raffle_draft_review'\" [type]=\"block.type || ''\" [data]=\"block.data || {}\" [busy]=\"isLoading()\" (action)=\"actionEvent($event)\" />\r\n                      <app-raffle-auction-journey *ngSwitchCase=\"'raffle_draft_created'\" [type]=\"block.type || ''\" [data]=\"block.data || {}\" [busy]=\"isLoading()\" (action)=\"actionEvent($event)\" />\r\n                      <app-raffle-auction-journey *ngSwitchCase=\"'raffle_recommendation_failed'\" [type]=\"block.type || ''\" [data]=\"block.data || {}\" [busy]=\"isLoading()\" (action)=\"actionEvent($event)\" />\r\n                      <app-raffle-auction-journey *ngSwitchCase=\"'auction_recommendation'\" [type]=\"block.type || ''\" [data]=\"block.data || {}\" [busy]=\"isLoading()\" (action)=\"actionEvent($event)\" />\r\n                      <app-raffle-auction-journey *ngSwitchCase=\"'auction_draft'\" [type]=\"block.type || ''\" [data]=\"block.data || {}\" [busy]=\"isLoading()\" (action)=\"actionEvent($event)\" />\r\n                      <app-raffle-auction-journey *ngSwitchCase=\"'auction_draft_review'\" [type]=\"block.type || ''\" [data]=\"block.data || {}\" [busy]=\"isLoading()\" (action)=\"actionEvent($event)\" />\r\n                      <app-raffle-auction-journey *ngSwitchCase=\"'auction_draft_created'\" [type]=\"block.type || ''\" [data]=\"block.data || {}\" [busy]=\"isLoading()\" (action)=\"actionEvent($event)\" />\r\n                      <app-raffle-auction-journey *ngSwitchCase=\"'auction_recommendation_failed'\" [type]=\"block.type || ''\" [data]=\"block.data || {}\" [busy]=\"isLoading()\" (action)=\"actionEvent($event)\" />\r\n                      <p *ngSwitchCase=\"'text'\" class=\"ai-block-text\">\r\n                        {{ blockText(block) }}\r\n                      </p>\r\n                      <p\r\n                        *ngSwitchCase=\"'journey_question'\"\r\n                        class=\"ai-block-text\"\r\n                      >\r\n                        {{ blockDataText(block, 'message') }}\r\n                      </p>\r\n                      <section\r\n                        *ngSwitchCase=\"'campaign_recommendation'\"\r\n                        class=\"ai-structured-card ai-event-response\"\r\n                      >\r\n                        <ng-container\r\n                          *ngTemplateOutlet=\"\r\n                            campaignRecommendationTemplate;\r\n                            context: { data: block.data }\r\n                          \"\r\n                        ></ng-container>\r\n                      </section>\r\n                      <section\r\n                        *ngSwitchCase=\"'outreach_recommendation'\"\r\n                        class=\"ai-outreach-recommendation\"\r\n                      >\r\n                        <ng-container\r\n                          *ngTemplateOutlet=\"\r\n                            outreachRecommendationTemplate;\r\n                            context: { data: block.data }\r\n                          \"\r\n                        ></ng-container>\r\n                      </section>\r\n                      <section\r\n                        *ngSwitchCase=\"'campaign_draft_review'\"\r\n                        class=\"ai-structured-card ai-event-response\"\r\n                      >\r\n                        <ng-container\r\n                          *ngTemplateOutlet=\"draftTemplate; context: { data: block.data }\"\r\n                        ></ng-container>\r\n                      </section>\r\n                      <section\r\n                        *ngSwitchCase=\"'campaign_publish_success'\"\r\n                        class=\"ai-structured-card ai-campaign-published\"\r\n                      >\r\n                        <app-campaign-published\r\n                          [data]=\"block.data || {}\"\r\n                          [actions]=\"actions(block.data)\"\r\n                          [busy]=\"isLoading()\"\r\n                          (action)=\"actionEvent($event)\"\r\n                        ></app-campaign-published>\r\n                      </section>\r\n                      <section\r\n                        *ngSwitchCase=\"'event_recommendation'\"\r\n                        class=\"ai-structured-card ai-event-response\"\r\n                      >\r\n                        <ng-container\r\n                          *ngTemplateOutlet=\"\r\n                            eventTemplate;\r\n                            context: { data: block.data, title: 'Event Recommendation' }\r\n                          \"\r\n                        ></ng-container>\r\n                      </section>\r\n                      <section\r\n                        *ngSwitchCase=\"'event_draft'\"\r\n                        class=\"ai-structured-card ai-event-response\"\r\n                      >\r\n                        <ng-container\r\n                          *ngTemplateOutlet=\"\r\n                            eventTemplate;\r\n                            context: { data: block.data, title: 'Event Draft' }\r\n                          \"\r\n                        ></ng-container>\r\n                      </section>\r\n                      <section\r\n                        *ngSwitchCase=\"'event_publish_success'\"\r\n                        class=\"ai-event-publish-result\"\r\n                      >\r\n                        <app-campaign-published\r\n                          resourceType=\"event\"\r\n                          [data]=\"block.data || {}\"\r\n                          [actions]=\"actions(block.data)\"\r\n                          [busy]=\"isLoading()\"\r\n                          (action)=\"actionEvent($event)\"\r\n                        ></app-campaign-published>\r\n                      </section>\r\n                      <section\r\n                        *ngSwitchCase=\"'event_publish_failed'\"\r\n                        class=\"ai-error-block ai-journey-error\"\r\n                      >\r\n                        <strong>Event was not published</strong>\r\n                        <p>{{ blockDataText(block, 'message') }}</p>\r\n                        <div\r\n                          class=\"ai-action-row\"\r\n                          *ngIf=\"actions(block.data).length\"\r\n                        >\r\n                          <button\r\n                            *ngFor=\"let action of actions(block.data)\"\r\n                            ejs-button\r\n                            type=\"button\"\r\n                            class=\"btn custom-btn addstoreBtn py-2\"\r\n                            (click)=\"actionEvent(action)\"\r\n                          >\r\n                            {{ action['label'] || eventActionLabel(action) }}\r\n                          </button>\r\n                        </div>\r\n                      </section>\r\n                      <section\r\n                        *ngSwitchCase=\"'outreach_assets'\"\r\n                        class=\"ai-outreach-assets\"\r\n                      >\r\n                        <app-outreach-assets\r\n                          [data]=\"block.data || {}\"\r\n                          [campaign]=\"outreachCampaignSummary(block.data)\"\r\n                          [scheduled]=\"outreachAssetsScheduled(block.data)\"\r\n                          [busy]=\"isLoading()\"\r\n                          (schedule)=\"actionEvent($event)\"\r\n                        ></app-outreach-assets>\r\n                      </section>\r\n                      <section\r\n                        *ngSwitchCase=\"'outreach_schedule'\"\r\n                        class=\"ai-outreach-complete\"\r\n                      >\r\n                        <ng-container\r\n                          *ngTemplateOutlet=\"\r\n                            outreachScheduleTemplate;\r\n                            context: { data: block.data }\r\n                          \"\r\n                        ></ng-container>\r\n                      </section>\r\n                      <section\r\n                        *ngSwitchCase=\"'campaign_list'\"\r\n                        class=\"ai-structured-card\"\r\n                      >\r\n                        <ng-container\r\n                          *ngTemplateOutlet=\"\r\n                            entityListTemplate;\r\n                            context: { data: block.data, title: 'Campaigns' }\r\n                          \"\r\n                        ></ng-container>\r\n                      </section>\r\n                      <section\r\n                        *ngSwitchCase=\"'event_list'\"\r\n                        class=\"ai-structured-card\"\r\n                      >\r\n                        <ng-container\r\n                          *ngTemplateOutlet=\"\r\n                            entityListTemplate;\r\n                            context: { data: block.data, title: 'Events' }\r\n                          \"\r\n                        ></ng-container>\r\n                      </section>\r\n                      <section\r\n                        *ngSwitchCase=\"'store_list'\"\r\n                        class=\"ai-structured-card\"\r\n                      >\r\n                        <ng-container\r\n                          *ngTemplateOutlet=\"\r\n                            entityListTemplate;\r\n                            context: { data: block.data, title: 'Stores' }\r\n                          \"\r\n                        ></ng-container>\r\n                      </section>\r\n                      <section\r\n                        *ngSwitchCase=\"'raffle_list'\"\r\n                        class=\"ai-structured-card\"\r\n                      >\r\n                        <ng-container\r\n                          *ngTemplateOutlet=\"\r\n                            entityListTemplate;\r\n                            context: { data: block.data, title: 'Raffles' }\r\n                          \"\r\n                        ></ng-container>\r\n                      </section>\r\n                      <section\r\n                        *ngSwitchCase=\"'auction_list'\"\r\n                        class=\"ai-structured-card\"\r\n                      >\r\n                        <ng-container\r\n                          *ngTemplateOutlet=\"\r\n                            entityListTemplate;\r\n                            context: { data: block.data, title: 'Auctions' }\r\n                          \"\r\n                        ></ng-container>\r\n                      </section>\r\n                      <section\r\n                        *ngSwitchCase=\"'class_list'\"\r\n                        class=\"ai-structured-card\"\r\n                      >\r\n                        <ng-container\r\n                          *ngTemplateOutlet=\"\r\n                            entityListTemplate;\r\n                            context: { data: block.data, title: 'Classes' }\r\n                          \"\r\n                        ></ng-container>\r\n                      </section>\r\n                      <section\r\n                        *ngSwitchCase=\"'web_search_results'\"\r\n                        class=\"ai-structured-card\"\r\n                      >\r\n                        <ng-container\r\n                          *ngTemplateOutlet=\"\r\n                            entityListTemplate;\r\n                            context: { data: block.data, title: 'Search Results' }\r\n                          \"\r\n                        ></ng-container>\r\n                      </section>\r\n                      <div\r\n                        *ngSwitchCase=\"'markdown'\"\r\n                        class=\"ai-block-text ai-markdown\"\r\n                        [innerHTML]=\"blockText(block)\"\r\n                      ></div>\r\n                      <section\r\n                        *ngSwitchCase=\"'detail_view'\"\r\n                        class=\"ai-structured-card\"\r\n                      >\r\n                        <ng-container\r\n                          *ngTemplateOutlet=\"\r\n                            entityListTemplate;\r\n                            context: { data: block.data, title: 'Details' }\r\n                          \"\r\n                        ></ng-container>\r\n                      </section>\r\n                      <div *ngSwitchCase=\"'status'\" class=\"ai-status-block\">\r\n                        {{ blockText(block) }}\r\n                      </div>\r\n                      <div *ngSwitchCase=\"'error'\" class=\"ai-error-block\">\r\n                        {{ blockText(block) }}\r\n                      </div>\r\n                      <p *ngSwitchDefault class=\"ai-block-text\">\r\n                        {{ blockText(block) }}\r\n                      </p>\r\n                    </ng-container>\r\n                  </ng-container>\r\n                </div>\r\n              </article>\r\n            </div>\r\n\r\n            <form\r\n              [formGroup]=\"chatForm\"\r\n              class=\"ai-input-row\"\r\n              (ngSubmit)=\"sendMessage()\"\r\n            >\r\n              <ejs-textbox\r\n                formControlName=\"message\"\r\n                placeholder=\"Ask anything here...\"\r\n              ></ejs-textbox>\r\n              <button\r\n                ejs-button\r\n                type=\"button\"\r\n                class=\"ai-mic-button\"\r\n                [class.listening]=\"isListening()\"\r\n                [attr.aria-pressed]=\"isListening()\"\r\n                [attr.aria-label]=\"isListening() ? 'Stop voice input' : 'Start voice input'\"\r\n                (click)=\"toggleVoiceInput()\"\r\n              >\r\n                <i class=\"bi bi-mic-fill\" aria-hidden=\"true\"></i>\r\n              </button>\r\n              <button\r\n                ejs-button\r\n                type=\"submit\"\r\n                class=\"ai-send-button\"\r\n                [disabled]=\"isLoading() || chatForm.controls.message.invalid\"\r\n                title=\"Send message\"\r\n                aria-label=\"Send message\"\r\n              >\r\n                <i class=\"bi bi-arrow-right\" aria-hidden=\"true\"></i>\r\n              </button>\r\n            </form>\r\n          </div>\r\n\r\n          <section *ngSwitchCase=\"'journey'\" class=\"ai-journey-panel\">\r\n            <div class=\"account-section-heading ai-section-heading\">\r\n              <div>\r\n                <p class=\"eyebrow-title\">Journey</p>\r\n                <h2>Start Your Fundraising Journey</h2>\r\n              </div>\r\n              <span class=\"account-status-pill\"\r\n                >Step {{ journeyStep() === 1 ? 1 : 2 }} / 2</span\r\n              >\r\n            </div>\r\n\r\n            <form [formGroup]=\"journeyForm\" class=\"ai-journey-form\">\r\n              <section *ngIf=\"journeyStep() === 1\" class=\"ai-journey-types\">\r\n                <label\r\n                  *ngFor=\"let type of journeyTypes\"\r\n                  class=\"ai-journey-card\"\r\n                  [ngClass]=\"{ active: journeyForm.value['type'] === type.value }\"\r\n                >\r\n                  <ejs-radiobutton\r\n                    name=\"type\"\r\n                    [value]=\"type.value\"\r\n                    [label]=\"type.title\"\r\n                    formControlName=\"type\"\r\n                  ></ejs-radiobutton>\r\n                  <img [src]=\"type.icon\" alt=\"\" aria-hidden=\"true\" />\r\n                  <p>{{ type.description }}</p>\r\n                </label>\r\n              </section>\r\n\r\n              <section *ngIf=\"journeyStep() === 2\" class=\"ai-dynamic-fields\">\r\n                <div\r\n                  *ngFor=\"let field of journeyFields()\"\r\n                  class=\"ai-field\"\r\n                  [class.platform-purpose-editor]=\"['purpose', 'event_purpose', 'fundraising_purpose'].includes(field.name)\"\r\n                  [class.ai-field-paragraph]=\"fieldType(field) === 'textarea'\"\r\n                >\r\n                  <label>{{ field.label || titleCase(field.name) }}</label>\r\n                  <ejs-textbox\r\n                    *ngIf=\"fieldType(field) === 'text'\"\r\n                    [formControlName]=\"field.name\"\r\n                    [placeholder]=\"field.label || field.name\"\r\n                  ></ejs-textbox>\r\n                  <ejs-textbox\r\n                    *ngIf=\"fieldType(field) === 'textarea'\"\r\n                    [formControlName]=\"field.name\"\r\n                    [placeholder]=\"field.label || field.name\"\r\n                    multiline=\"true\"\r\n                  ></ejs-textbox>\r\n                  <ejs-numerictextbox\r\n                    *ngIf=\"fieldType(field) === 'currency'\"\r\n                    [formControlName]=\"field.name\"\r\n                    format=\"c2\"\r\n                    currency=\"USD\"\r\n                    [min]=\"numberValidation(field, 'min')\"\r\n                    [max]=\"numberValidation(field, 'max')\"\r\n                  ></ejs-numerictextbox>\r\n                  <ejs-datepicker\r\n                    *ngIf=\"fieldType(field) === 'date'\"\r\n                    [formControlName]=\"field.name\"\r\n                    format=\"MM/dd/yyyy\"\r\n                    [strictMode]=\"true\"\r\n                  ></ejs-datepicker>\r\n                  <ejs-dropdownlist\r\n                    *ngIf=\"fieldType(field) === 'select'\"\r\n                    [formControlName]=\"field.name\"\r\n                    [dataSource]=\"field.options || []\"\r\n                    [fields]=\"optionFields\"\r\n                    [placeholder]=\"field.label || field.name\"\r\n                  ></ejs-dropdownlist>\r\n                  <div\r\n                    *ngIf=\"fieldType(field) === 'textarea'\"\r\n                    class=\"ai-field-footer\"\r\n                  >\r\n                    <p *ngIf=\"fieldError(field)\" class=\"ai-field-error\">\r\n                      {{ fieldError(field) }}\r\n                    </p>\r\n                    <span\r\n                      *ngIf=\"minimumCharacters(field)\"\r\n                      class=\"ai-character-count\"\r\n                      [class.invalid]=\"characterCount(field) < minimumCharacters(field)\"\r\n                    >\r\n                      {{ characterCount(field) }} / {{ minimumCharacters(field)\r\n                      }} minimum\r\n                    </span>\r\n                  </div>\r\n                  <p\r\n                    *ngIf=\"fieldType(field) !== 'textarea' && fieldError(field)\"\r\n                    class=\"ai-field-error\"\r\n                  >\r\n                    {{ fieldError(field) }}\r\n                  </p>\r\n                </div>\r\n              </section>\r\n\r\n              <div class=\"ai-step-actions\">\r\n                <button\r\n                  ejs-button\r\n                  type=\"button\"\r\n                  class=\"btn custom-btn lightBtn py-2\"\r\n                  *ngIf=\"journeyStep() > 1\"\r\n                  (click)=\"previousStep()\"\r\n                >\r\n                  Back\r\n                </button>\r\n                <button\r\n                  ejs-button\r\n                  type=\"button\"\r\n                  class=\"btn custom-btn ai-primary-button py-2\"\r\n                  *ngIf=\"journeyStep() < 3\"\r\n                  (click)=\"nextStep()\"\r\n                  [disabled]=\"isLoading()\"\r\n                  [attr.aria-busy]=\"isLoading()\"\r\n                >\r\n                  {{ isLoading() ? 'Please wait...' : journeyStep() === 1 ?\r\n                  'Next' : 'Start Recommendation' }}\r\n                </button>\r\n              </div>\r\n            </form>\r\n          </section>\r\n\r\n          <section *ngSwitchCase=\"'performance'\" class=\"ai-performance-panel\">\r\n            <div class=\"account-section-heading ai-section-heading\">\r\n              <div>\r\n                <p class=\"eyebrow-title\">Outreach</p>\r\n                <h2>Performance Overview</h2>\r\n              </div>\r\n            </div>\r\n            <form\r\n              [formGroup]=\"performanceForm\"\r\n              class=\"ai-filter-row\"\r\n              (ngSubmit)=\"loadPerformance()\"\r\n            >\r\n              <label\r\n                >Completed Task<ejs-dropdownlist\r\n                  formControlName=\"assetId\"\r\n                  [dataSource]=\"completedAssets()\"\r\n                  [fields]=\"assetFields\"\r\n                  placeholder=\"Select completed task\"\r\n                ></ejs-dropdownlist\r\n              ></label>\r\n              <button\r\n                ejs-button\r\n                type=\"submit\"\r\n                class=\"btn custom-btn addstoreBtn py-2\"\r\n              >\r\n                View Performance\r\n              </button>\r\n            </form>\r\n            <div class=\"account-metrics ai-performance-metrics\">\r\n              <div>\r\n                <span>Opened</span><strong>{{ performance().opened }}</strong\r\n                ><small>{{ performance().openRate }}%</small>\r\n              </div>\r\n              <div>\r\n                <span>Clicked</span><strong>{{ performance().clicked }}</strong\r\n                ><small>{{ performance().clickRate }}%</small>\r\n              </div>\r\n              <div>\r\n                <span>Converted</span\r\n                ><strong>{{ performance().converted }}</strong\r\n                ><small>{{ money(performance().amount) }}</small>\r\n              </div>\r\n            </div>\r\n          </section>\r\n        </section>\r\n      </div>\r\n    </article>\r\n  </section>\r\n</main>\r\n\r\n<ejs-dialog\r\n  [visible]=\"searchVisible()\"\r\n  [isModal]=\"true\"\r\n  header=\"Search chats\"\r\n  width=\"640px\"\r\n  [showCloseIcon]=\"true\"\r\n  (close)=\"closeSearchDialog()\"\r\n>\r\n  <div class=\"ai-search-modal-header\">\r\n    <ejs-textbox\r\n      [formControl]=\"searchControl\"\r\n      placeholder=\"Search chats...\"\r\n      [showClearButton]=\"true\"\r\n    ></ejs-textbox>\r\n    <button\r\n      ejs-button\r\n      type=\"button\"\r\n      class=\"ai-search-close\"\r\n      aria-label=\"Close search\"\r\n      (click)=\"closeSearchDialog()\"\r\n    >\r\n      x\r\n    </button>\r\n  </div>\r\n  <div class=\"ai-search-modal-body\">\r\n    <p class=\"ai-search-age-label\">Older</p>\r\n    <button\r\n      *ngFor=\"let chat of conversations()\"\r\n      ejs-button\r\n      type=\"button\"\r\n      class=\"ai-search-result\"\r\n      (click)=\"selectConversationFromSearch(chat)\"\r\n    >\r\n      <span class=\"ai-search-result-icon\" aria-hidden=\"true\"></span>\r\n      <span>{{ chat.title || 'Untitled Chat' }}</span>\r\n    </button>\r\n    <p *ngIf=\"!conversations().length\" class=\"ai-search-empty\">\r\n      No chats found.\r\n    </p>\r\n  </div>\r\n</ejs-dialog>\r\n\r\n<ejs-dialog\r\n  cssClass=\"ai-event-edit-dialog\"\r\n  width=\"720px\"\r\n  [visible]=\"eventEditVisible()\"\r\n  [isModal]=\"true\"\r\n  [showCloseIcon]=\"false\"\r\n  (close)=\"closeEventEditor()\"\r\n>\r\n  <form\r\n    *ngIf=\"eventEditVisible()\"\r\n    [formGroup]=\"eventEditForm\"\r\n    class=\"ai-event-edit-modal\"\r\n    (ngSubmit)=\"$event.preventDefault()\"\r\n  >\r\n    <header>\r\n      <h2>Edit {{ titleCase(eventEditKind()) }}</h2>\r\n    </header>\r\n    <div class=\"ai-event-edit-grid\">\r\n      <label *ngIf=\"eventEditKind() === 'event'\"\r\n        >Event Name<ejs-textbox formControlName=\"name\"\r\n      /></label>\r\n      <label *ngIf=\"eventEditKind() !== 'event'\"\r\n        >{{ eventEditKind() === 'ticket' ? 'Ticket' : 'Sponsorship' }}\r\n        Name<ejs-textbox formControlName=\"name\"\r\n      /></label>\r\n      <label class=\"wide\"\r\n        >Description<ejs-textbox\r\n          formControlName=\"description\"\r\n          [multiline]=\"true\"\r\n      /></label>\r\n      <label *ngIf=\"eventEditKind() === 'event'\"\r\n        >Fundraising Goal<ejs-numerictextbox\r\n          formControlName=\"fundraising_goal\"\r\n          [min]=\"1\"\r\n          [step]=\"0.01\"\r\n          [decimals]=\"2\"\r\n          format=\"n2\"\r\n      /></label>\r\n      <label *ngIf=\"eventEditKind() === 'event'\"\r\n        >Event Date<ejs-datetimepicker\r\n          [value]=\"eventEditorDate()\"\r\n          (change)=\"\r\n            eventEditForm.controls['event_date'].setValue(dateTimeLocalValue($event.value))\r\n          \"\r\n      /></label>\r\n      <label *ngIf=\"eventEditKind() === 'event'\" class=\"wide\"\r\n        >Location<ejs-textbox formControlName=\"event_location\"\r\n      /></label>\r\n      <label *ngIf=\"eventEditKind() !== 'event'\"\r\n        >Price<ejs-numerictextbox\r\n          formControlName=\"price\"\r\n          [min]=\"1\"\r\n          [step]=\"0.01\"\r\n          [decimals]=\"2\"\r\n          format=\"n2\"\r\n      /></label>\r\n      <label *ngIf=\"eventEditKind() === 'ticket'\"\r\n        >Attendees<ejs-numerictextbox\r\n          formControlName=\"attendees_per_ticket\"\r\n          [min]=\"1\"\r\n          [step]=\"1\"\r\n          [decimals]=\"0\"\r\n          format=\"n0\"\r\n      /></label>\r\n      <label *ngIf=\"eventEditKind() === 'ticket'\"\r\n        >Type<ejs-dropdownlist\r\n          formControlName=\"type\"\r\n          [dataSource]=\"[\r\n            { text: 'Individual', value: 'individual' },\r\n            { text: 'Group', value: 'group' },\r\n          ]\"\r\n          [fields]=\"{ text: 'text', value: 'value' }\"\r\n      /></label>\r\n      <label *ngIf=\"eventEditKind() === 'sponsorship'\"\r\n        >Quantity<ejs-numerictextbox\r\n          formControlName=\"quantity\"\r\n          [min]=\"1\"\r\n          [step]=\"1\"\r\n          [decimals]=\"0\"\r\n          format=\"n0\"\r\n      /></label>\r\n      <label *ngIf=\"eventEditKind() === 'sponsorship'\" class=\"wide\"\r\n        >Benefits<ejs-textbox\r\n          formControlName=\"benefits\"\r\n          [multiline]=\"true\"\r\n          placeholder=\"Enter one benefit per line\"\r\n      /></label>\r\n    </div>\r\n    <p\r\n      *ngIf=\"eventEditForm.invalid && eventEditForm.touched\"\r\n      class=\"ai-event-edit-error\"\r\n    >\r\n      Complete all required fields with valid values.\r\n    </p>\r\n    <footer>\r\n      <button\r\n        ejs-button\r\n        type=\"button\"\r\n        class=\"btn custom-btn ai-event-edit-save\"\r\n        (click)=\"saveEventEditor()\"\r\n      >\r\n        Done Editing</button\r\n      ><button\r\n        ejs-button\r\n        type=\"button\"\r\n        class=\"btn custom-btn ai-event-edit-cancel\"\r\n        (click)=\"closeEventEditor()\"\r\n      >\r\n        Cancel\r\n      </button>\r\n    </footer>\r\n  </form>\r\n</ejs-dialog>\r\n\r\n<ng-template #outreachRecommendationTemplate let-data=\"data\">\r\n  <article class=\"outreach-design\" *ngIf=\"outreachValues(data) as outreach\">\r\n    <header class=\"outreach-design-banner\">\r\n      <span>AI</span>\r\n      <div>\r\n        <h2>Outreach Plan Recommendation</h2>\r\n        <p>\r\n          Here's the recommended outreach plan to help you reach more supporters\r\n          and maximize your impact.\r\n        </p>\r\n      </div>\r\n      <div class=\"outreach-design-icons\" aria-label=\"Email, social and SMS\">\r\n        <i class=\"bi bi-envelope-heart\"></i><i class=\"bi bi-share\"></i\r\n        ><i class=\"bi bi-chat-dots\"></i>\r\n      </div>\r\n    </header>\r\n    <p\r\n      class=\"outreach-plan-text outreach-intro\"\r\n      *ngIf=\"outreach['recommendation']\"\r\n    >\r\n      {{ outreach['recommendation'] }}\r\n    </p>\r\n    <section\r\n      class=\"outreach-campaign\"\r\n      *ngIf=\"outreachCampaignSummary(data) as campaign\"\r\n    >\r\n      <img\r\n        [src]=\"campaignDrawing(campaign)\"\r\n        (error)=\"campaignDrawingFallback($event)\"\r\n        alt=\"Campaign illustration\"\r\n      />\r\n      <div>\r\n        <span>{{ titleCase(campaign['resource_type'] || 'campaign') }}</span>\r\n        <h3>\r\n          {{ campaign['name'] || campaign['resource_name'] ||\r\n          campaign['purpose'] || campaign['fundraising_purpose'] || 'Outreach'\r\n          }}\r\n        </h3>\r\n        <p>\r\n          {{ campaign['headline'] || campaign['tagline'] || campaign['purpose']\r\n          }}\r\n        </p>\r\n      </div>\r\n      <aside *ngIf=\"campaign['goal_amount'] > 0\">\r\n        <i class=\"bi bi-bullseye\" aria-hidden=\"true\"></i>\r\n        <div>\r\n          Campaign Goal<strong>{{ campaign['goal_amount'] | currency }}</strong>\r\n        </div>\r\n      </aside>\r\n    </section>\r\n    <div class=\"outreach-design-columns\">\r\n      <section class=\"outreach-design-panel\">\r\n        <h3>\r\n          <i class=\"bi bi-envelope\" aria-hidden=\"true\"></i> Schedule CRM Email\r\n        </h3>\r\n        <p>Select the donor groups to include in your emails.</p>\r\n        <label\r\n          class=\"outreach-group\"\r\n          *ngIf=\"arrayData(outreach['donor_groups']).length\"\r\n          ><ejs-switch\r\n            [checked]=\"allOutreachGroupsSelected(arrayData(outreach['donor_groups']))\"\r\n            (change)=\"selectOutreachGroups(arrayData(outreach['donor_groups']), $event)\"\r\n            [disabled]=\"isLoading()\"\r\n          /><span\r\n            ><b>Select All</b><small>Include all donor groups</small></span\r\n          ></label\r\n        >\r\n        <label\r\n          class=\"outreach-group\"\r\n          *ngFor=\"let group of arrayData(outreach['donor_groups'])\"\r\n          ><ejs-switch\r\n            [checked]=\"group['selected'] === true\"\r\n            (change)=\"selectOutreachGroups([group], $event)\"\r\n            [disabled]=\"isLoading()\"\r\n          /><span>{{ group['group_name'] }}</span\r\n          ><em *ngIf=\"group['estimated_recipient_count'] != null\"\r\n            >{{ group['estimated_recipient_count'] }} donors</em\r\n          ></label\r\n        >\r\n        <p *ngIf=\"!arrayData(outreach['donor_groups']).length\">\r\n          No donor groups were included in this recommendation.\r\n        </p>\r\n      </section>\r\n      <section class=\"outreach-design-panel\">\r\n        <h3>\r\n          <i class=\"bi bi-file-earmark-text\" aria-hidden=\"true\"></i> Plan\r\n          Settings\r\n        </h3>\r\n        <div class=\"outreach-plan-settings\">\r\n          <label\r\n            >Duration (weeks)<ejs-numerictextbox\r\n              [value]=\"numberValue(outreach['duration_weeks'])\"\r\n              [min]=\"1\"\r\n              [decimals]=\"0\"\r\n              format=\"n0\"\r\n              (change)=\"outreach['duration_weeks'] = $event.value\"\r\n            ></ejs-numerictextbox></label\r\n          ><label\r\n            >CRM emails<ejs-numerictextbox\r\n              [value]=\"numberValue(outreach['email_count'])\"\r\n              [min]=\"0\"\r\n              [decimals]=\"0\"\r\n              format=\"n0\"\r\n              (change)=\"outreach['email_count'] = $event.value\"\r\n            ></ejs-numerictextbox\r\n          ></label>\r\n        </div>\r\n        <div class=\"outreach-channel-note\">\r\n          <h4>\r\n            <i class=\"bi bi-share\" aria-hidden=\"true\"></i>\r\n            {{ numberValue(outreach['social_post_count']) > 0 ? 'Social Posting\r\n            Included' : 'Social Posting Not Included' }}\r\n          </h4>\r\n          <p *ngIf=\"numberValue(outreach['social_post_count']) === 0\">\r\n            No social posts are included in this recommendation.\r\n          </p>\r\n          <ng-container *ngIf=\"numberValue(outreach['social_post_count']) > 0\"\r\n            ><label\r\n              >Social posts<ejs-numerictextbox\r\n                [value]=\"numberValue(outreach['social_post_count'])\"\r\n                [min]=\"0\"\r\n                [decimals]=\"0\"\r\n                format=\"n0\"\r\n                (change)=\"outreach['social_post_count'] = $event.value\"\r\n              ></ejs-numerictextbox></label\r\n            ><label\r\n              class=\"outreach-group\"\r\n              *ngFor=\"let platform of arrayData(outreach['social_platforms'])\"\r\n              ><ejs-switch\r\n                [checked]=\"platform['selected'] === true\"\r\n                (change)=\"selectOutreachGroups([platform], $event)\"\r\n              /><span>{{ platform['platform'] }}</span></label\r\n            ></ng-container\r\n          >\r\n        </div>\r\n        <div class=\"outreach-channel-note\">\r\n          <h4>\r\n            <i class=\"bi bi-chat-dots\" aria-hidden=\"true\"></i> SMS Text Messages\r\n          </h4>\r\n          <p>\r\n            {{ outreach['sms_reason'] || 'SMS scheduling details are not\r\n            provided in this recommendation.' }}\r\n          </p>\r\n        </div>\r\n      </section>\r\n    </div>\r\n    <div class=\"outreach-design-actions\">\r\n      <button\r\n        *ngFor=\"let action of outreachActions(data)\"\r\n        ejs-button\r\n        type=\"button\"\r\n        [disabled]=\"isLoading() || !!outreachValidation(outreach)\"\r\n        (click)=\"submitOutreachAction(action, outreach)\"\r\n      >\r\n        <i class=\"bi bi-calendar-event\" aria-hidden=\"true\"></i>\r\n        {{ action['label'] || 'Create Outreach Draft' }}</button\r\n      ><button\r\n        ejs-button\r\n        type=\"button\"\r\n        [disabled]=\"isLoading() || !hasEventChanges(outreach)\"\r\n        (click)=\"undoEventChanges(outreach)\"\r\n      >\r\n        <i class=\"bi bi-arrow-counterclockwise\" aria-hidden=\"true\"></i> Undo\r\n        Changes\r\n      </button>\r\n    </div>\r\n    <p role=\"alert\" *ngIf=\"outreachValidation(outreach)\">\r\n      {{ outreachValidation(outreach) }}\r\n    </p>\r\n  </article>\r\n</ng-template>\r\n<ng-template #recommendationTemplate let-data=\"data\" let-title=\"title\">\r\n  <div class=\"ai-card-header\">\r\n    <h3>{{ title }}</h3>\r\n    <span>{{ titleCase(data?.['state'] || data?.['status'] || 'ready') }}</span>\r\n  </div>\r\n  <p *ngIf=\"data?.['result']?.recommendation || data?.['recommendation']\">\r\n    {{ data?.['result']?.recommendation || data?.['recommendation'] }}\r\n  </p>\r\n  <dl class=\"ai-key-values\">\r\n    <div\r\n      *ngFor=\"let field of visibleData(data?.['result'] || data)\"\r\n      [class.ai-field-wide]=\"displayValue(field.value).length > 120\"\r\n    >\r\n      <dt>{{ titleCase(field.key) }}</dt>\r\n      <dd>{{ displayValue(field.value) }}</dd>\r\n    </div>\r\n  </dl>\r\n  <div class=\"ai-action-row\" *ngIf=\"actions(data).length\">\r\n    <button\r\n      *ngFor=\"let action of actions(data)\"\r\n      ejs-button\r\n      type=\"button\"\r\n      class=\"btn custom-btn addstoreBtn py-2\"\r\n      (click)=\"actionEvent(action, data?.['result']?.donor_groups)\"\r\n    >\r\n      {{ action['label'] || titleCase(action['action_type']) }}\r\n    </button>\r\n  </div>\r\n</ng-template>\r\n\r\n<ng-template\r\n  #campaignRecommendationTemplate\r\n  let-data=\"data\"\r\n  let-isDraft=\"isDraft\"\r\n>\r\n  <div\r\n    class=\"ai-event-recommendation ai-campaign-recommendation\"\r\n    *ngIf=\"campaignValues(data) as campaign\"\r\n  >\r\n    <div class=\"campaign-workflow\" aria-label=\"Campaign workflow\">\r\n      <span [class.current]=\"!isDraft\">1 &nbsp; AI Recommendation</span\r\n      ><span [class.current]=\"isDraft\">2 &nbsp; Review &amp; Edit</span\r\n      ><span>3 &nbsp; Publish</span>\r\n    </div>\r\n    <section\r\n      *ngIf=\"campaignEditing()\"\r\n      class=\"ai-dynamic-fields ai-campaign-editor\"\r\n    >\r\n      <label\r\n        >Campaign Name<ejs-textbox\r\n          [value]=\"campaign['name']\"\r\n          (change)=\"campaign['name'] = $event.value\"\r\n        ></ejs-textbox\r\n      ></label>\r\n      <label\r\n        >Headline<ejs-textbox\r\n          [value]=\"campaign['headline'] || campaign['tagline']\"\r\n          (change)=\"campaign['headline'] = $event.value; campaign['tagline'] = $event.value\"\r\n        ></ejs-textbox\r\n      ></label>\r\n      <label\r\n        >Story<ejs-textbox\r\n          [multiline]=\"true\"\r\n          [value]=\"campaign['story'] || campaign['description']\"\r\n          (change)=\"campaign['story'] = $event.value; campaign['description'] = $event.value\"\r\n        ></ejs-textbox\r\n      ></label>\r\n      <label\r\n        >Fundraising Goal<ejs-numerictextbox\r\n          [value]=\"numberValue(campaign['goal_amount'])\"\r\n          [min]=\"1\"\r\n          format=\"c2\"\r\n          (change)=\"campaign['goal_amount'] = $event.value\"\r\n        ></ejs-numerictextbox\r\n      ></label>\r\n      <label\r\n        >End Date<ejs-datepicker\r\n          [value]=\"campaignEndDate(campaign)\"\r\n          [strictMode]=\"true\"\r\n          (change)=\"campaign['end_date'] = $event.value; campaign['deadline'] = $event.value\"\r\n        ></ejs-datepicker\r\n      ></label>\r\n      <ejs-checkbox\r\n        label=\"Open-ended campaign\"\r\n        [checked]=\"campaign['is_open_ended'] === true\"\r\n        (change)=\"campaign['is_open_ended'] = $event.checked\"\r\n      ></ejs-checkbox>\r\n      <div class=\"ai-action-row campaign-editor-actions\">\r\n        <button\r\n          ejs-button\r\n          type=\"button\"\r\n          class=\"btn custom-btn ai-primary-button\"\r\n          (click)=\"campaignEditing.set(false)\"\r\n        >\r\n          Done Editing\r\n        </button>\r\n      </div>\r\n    </section>\r\n    <p class=\"ai-field-error\" *ngIf=\"campaignValidation(campaign)\">\r\n      {{ campaignValidation(campaign) }}\r\n    </p>\r\n    <h3 *ngIf=\"isDraft\">Campaign Draft Review</h3>\r\n    <div class=\"ai-event-hero\">\r\n      <section class=\"ai-event-overview\">\r\n        <div class=\"ai-event-heading\">\r\n          <img\r\n            [src]=\"campaignDrawing(campaign)\"\r\n            (error)=\"campaignDrawingFallback($event)\"\r\n            alt=\"Campaign illustration\"\r\n          />\r\n          <div>\r\n            <span class=\"campaign-kind\">Campaign</span>\r\n            <h3>{{ campaign['name'] || 'Recommended Campaign' }}</h3>\r\n            <p *ngIf=\"campaign['tagline'] || campaign['headline']\">\r\n              {{ campaign['tagline'] || campaign['headline'] }}\r\n            </p>\r\n            <p *ngIf=\"!isDraft\">\r\n              {{ campaign['recommendation'] || campaign['description'] }}\r\n            </p>\r\n          </div>\r\n        </div>\r\n      </section>\r\n      <section class=\"ai-event-summary-details\">\r\n        <header>\r\n          <h4>Campaign Details</h4>\r\n          <button\r\n            ejs-button\r\n            type=\"button\"\r\n            class=\"ai-event-edit-main\"\r\n            [attr.aria-label]=\"\r\n              campaignEditing() ? 'Done editing campaign' : 'Edit campaign details'\r\n            \"\r\n            [title]=\"campaignEditing() ? 'Done Editing' : 'Edit Campaign'\"\r\n            (click)=\"campaignEditing.set(!campaignEditing())\"\r\n          >\r\n            <i\r\n              [class]=\"campaignEditing() ? 'bi bi-check-lg' : 'bi bi-pencil-square'\"\r\n              aria-hidden=\"true\"\r\n            ></i>\r\n          </button>\r\n        </header>\r\n        <p>\r\n          <i class=\"bi bi-calendar3\" aria-hidden=\"true\"></i\r\n          ><span\r\n            ><strong>End Date:</strong>{{ campaign['is_open_ended'] ?\r\n            'Open-ended' : campaign['deadline'] || campaign['end_date'] || 'To\r\n            be confirmed' }}</span\r\n          >\r\n        </p>\r\n        <p>\r\n          <i class=\"bi bi-heart\" aria-hidden=\"true\"></i\r\n          ><span\r\n            ><strong>Giving Options:</strong>{{ campaignGivingLabel(campaign)\r\n            }}</span\r\n          >\r\n        </p>\r\n      </section>\r\n      <aside class=\"ai-event-goal\">\r\n        <div class=\"ai-event-goal-heading\">\r\n          <span class=\"ai-event-target\" aria-hidden=\"true\"\r\n            ><i class=\"bi bi-bullseye\"></i\r\n          ></span>\r\n          <div>\r\n            <small>AI Recommendation</small\r\n            ><strong>{{ campaignGivingLabel(campaign) }}</strong>\r\n          </div>\r\n        </div>\r\n        <p>\r\n          <i class=\"bi bi-check-circle\" aria-hidden=\"true\"></i> Goal-based\r\n          donation recommendation included\r\n        </p>\r\n      </aside>\r\n    </div>\r\n    <section\r\n      *ngIf=\"isDraft && (campaign['story'] || campaign['description'])\"\r\n      class=\"ai-event-panel ai-campaign-story\"\r\n    >\r\n      <header>\r\n        <span aria-hidden=\"true\"><i class=\"bi bi-file-text\"></i></span>\r\n        <h4>Campaign Story</h4>\r\n      </header>\r\n      <p>{{ campaign['story'] || campaign['description'] }}</p>\r\n    </section>\r\n    <p *ngIf=\"isDraft && campaign['review_prompt']\">\r\n      {{ campaign['review_prompt'] }}\r\n    </p>\r\n    <div class=\"ai-event-columns\">\r\n      <ng-container *ngFor=\"let frequency of ['onetime', 'monthly']\">\r\n        <section\r\n          class=\"ai-event-panel\"\r\n          *ngIf=\"campaignTiers(campaign, frequency).length\"\r\n        >\r\n          <header>\r\n            <span aria-hidden=\"true\"\r\n              ><i\r\n                [class]=\"frequency === 'monthly' ? 'bi bi-arrow-repeat' : 'bi bi-heart'\"\r\n              ></i\r\n            ></span>\r\n            <div>\r\n              <h4>\r\n                {{ frequency === 'monthly' ? 'Monthly Giving' : 'One-Time\r\n                Giving' }}\r\n              </h4>\r\n              <p>\r\n                Suggested donation amounts and descriptions for your campaign.\r\n              </p>\r\n            </div>\r\n            <small\r\n              class=\"campaign-recommended\"\r\n              *ngIf=\"!hasEventChanges(campaign)\"\r\n              >AI Recommended</small\r\n            >\r\n          </header>\r\n          <article\r\n            class=\"ai-event-line-item ai-campaign-tier\"\r\n            *ngFor=\"let tier of campaignTiers(campaign, frequency)\"\r\n          >\r\n            <span class=\"ai-campaign-tier-icon\" aria-hidden=\"true\"\r\n              ><i class=\"bi bi-gift\"></i\r\n            ></span>\r\n            <div class=\"ai-event-item-copy\">\r\n              <strong *ngIf=\"tier['name'] || tier['title']\"\r\n                >{{ tier['name'] || tier['title'] }}</strong\r\n              >\r\n              <p>{{ tier['description'] }}</p>\r\n            </div>\r\n            <div class=\"ai-event-item-meta\">\r\n              <strong>{{ money(numberValue(tier['amount'])) }}</strong\r\n              ><span *ngIf=\"frequency === 'monthly'\">/ month</span>\r\n            </div>\r\n            <div class=\"ai-event-item-actions\">\r\n              <button\r\n                ejs-button\r\n                type=\"button\"\r\n                title=\"Edit donation tier\"\r\n                aria-label=\"Edit donation tier\"\r\n                (click)=\"openCampaignTier(campaign, tier)\"\r\n              >\r\n                <i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i></button\r\n              ><button\r\n                ejs-button\r\n                type=\"button\"\r\n                title=\"Delete donation tier\"\r\n                aria-label=\"Delete donation tier\"\r\n                (click)=\"deleteCampaignTier(campaign, tier)\"\r\n              >\r\n                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\r\n              </button>\r\n            </div>\r\n          </article>\r\n        </section>\r\n      </ng-container>\r\n      <section\r\n        class=\"ai-event-panel campaign-strategy\"\r\n        *ngIf=\"!campaignTiers(campaign, 'monthly').length\"\r\n      >\r\n        <header>\r\n          <span aria-hidden=\"true\"><i class=\"bi bi-lightbulb\"></i></span>\r\n          <div>\r\n            <h4>Why This Strategy?</h4>\r\n            <p>{{ campaignGivingLabel(campaign) }} Recommended</p>\r\n          </div>\r\n        </header>\r\n        <p>\r\n          {{ campaign['strategy_reasoning'] || campaign['reasoning'] ||\r\n          campaign['recommendation'] || 'Review the suggested giving options and\r\n          adjust them to suit your campaign.' }}\r\n        </p>\r\n        <ul *ngIf=\"campaignReasons(campaign).length\">\r\n          <li *ngFor=\"let reason of campaignReasons(campaign)\">\r\n            <i class=\"bi bi-check-circle\" aria-hidden=\"true\"></i>{{ reason }}\r\n          </li>\r\n        </ul>\r\n        <div class=\"campaign-monthly-callout\">\r\n          <i class=\"bi bi-info-circle-fill\" aria-hidden=\"true\"></i>\r\n          <p>\r\n            Monthly giving is not included in the current recommendation. You\r\n            can add monthly giving if you would like to offer it.\r\n          </p>\r\n        </div>\r\n        <button\r\n          ejs-button\r\n          type=\"button\"\r\n          class=\"btn custom-btn lightBtn\"\r\n          (click)=\"openCampaignTier(campaign)\"\r\n        >\r\n          + Add Monthly Giving (Optional)\r\n        </button>\r\n      </section>\r\n    </div>\r\n    <div class=\"ai-event-footer\">\r\n      <div class=\"ai-event-actions\">\r\n        <button\r\n          *ngFor=\"let action of campaignActions(data)\"\r\n          ejs-button\r\n          type=\"button\"\r\n          class=\"btn custom-btn ai-primary-button py-2\"\r\n          [disabled]=\"isLoading() || !!campaignValidation(campaign)\"\r\n          (click)=\"submitCampaignAction(action, campaign)\"\r\n        >\r\n          {{ action['label'] || titleCase(action['action_type']) }}\r\n          <i class=\"bi bi-arrow-right\" aria-hidden=\"true\"></i></button\r\n        ><button\r\n          ejs-button\r\n          type=\"button\"\r\n          class=\"btn custom-btn ai-primary-button py-2\"\r\n          [disabled]=\"isLoading() || !hasEventChanges(campaign)\"\r\n          (click)=\"undoEventChanges(campaign)\"\r\n        >\r\n          Undo Changes\r\n        </button>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</ng-template>\r\n\r\n<ejs-dialog\r\n  [visible]=\"campaignTierVisible()\"\r\n  [isModal]=\"true\"\r\n  width=\"520px\"\r\n  [showCloseIcon]=\"true\"\r\n  header=\"Edit Donation Tier\"\r\n  (close)=\"campaignTierVisible.set(false)\"\r\n>\r\n  <form\r\n    [formGroup]=\"campaignTierForm\"\r\n    class=\"ai-event-edit-modal\"\r\n    (ngSubmit)=\"saveCampaignTier()\"\r\n  >\r\n    <label\r\n      >Title (optional)<ejs-textbox formControlName=\"name\"></ejs-textbox\r\n    ></label>\r\n    <label\r\n      >Description<ejs-textbox\r\n        formControlName=\"description\"\r\n        [multiline]=\"true\"\r\n      ></ejs-textbox\r\n    ></label>\r\n    <label\r\n      >Amount<ejs-numerictextbox\r\n        formControlName=\"amount\"\r\n        format=\"c2\"\r\n        [min]=\"1\"\r\n      ></ejs-numerictextbox\r\n    ></label>\r\n    <p\r\n      *ngIf=\"campaignTierForm.invalid && campaignTierForm.touched\"\r\n      class=\"ai-field-error\"\r\n    >\r\n      Enter a description and an amount greater than zero.\r\n    </p>\r\n    <footer>\r\n      <button ejs-button type=\"submit\" class=\"btn custom-btn\">Save Tier</button\r\n      ><button\r\n        ejs-button\r\n        type=\"button\"\r\n        class=\"btn custom-btn lightBtn\"\r\n        (click)=\"campaignTierVisible.set(false)\"\r\n      >\r\n        Cancel\r\n      </button>\r\n    </footer>\r\n  </form>\r\n</ejs-dialog>\r\n\r\n<ng-template #draftTemplate let-data=\"data\">\r\n  <ng-container\r\n    *ngTemplateOutlet=\"campaignRecommendationTemplate; context: { data: data, isDraft: true }\"\r\n  ></ng-container>\r\n</ng-template>\r\n\r\n<ng-template #eventTemplate let-data=\"data\" let-title=\"title\">\r\n  <ng-container *ngIf=\"eventValues(data) as event\">\r\n    <p *ngIf=\"!event['name']\" role=\"alert\">\r\n      The event recommendation is incomplete. Please generate a new\r\n      recommendation before creating a draft.\r\n    </p>\r\n    <div class=\"ai-event-recommendation ai-branded-event\" *ngIf=\"event['name']\">\r\n      <div class=\"ai-event-hero\">\r\n        <section class=\"ai-event-overview\">\r\n          <div class=\"ai-event-heading\">\r\n            <img\r\n              [src]=\"eventTypeImage(event)\"\r\n              (error)=\"useEventFallback($event)\"\r\n              [alt]=\"event['name'] || 'Recommended event'\"\r\n            />\r\n            <div>\r\n              <span class=\"campaign-kind\">Event</span>\r\n              <h3>{{ event['name'] || 'Recommended Event' }}</h3>\r\n              <p>{{ event['description'] }}</p>\r\n            </div>\r\n          </div>\r\n        </section>\r\n        <section class=\"ai-event-summary-details\">\r\n          <header>\r\n            <h4>Event Details</h4>\r\n            <button\r\n              ejs-button\r\n              type=\"button\"\r\n              class=\"ai-event-edit-main\"\r\n              title=\"Edit event details\"\r\n              aria-label=\"Edit event details\"\r\n              (click)=\"openEventEditor(event, 'event')\"\r\n            >\r\n              <i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i> Edit\r\n            </button>\r\n          </header>\r\n          <p>\r\n            <i class=\"bi bi-calendar3\" aria-hidden=\"true\"></i\r\n            ><span\r\n              ><strong>Event Date:</strong>{{ eventDate(event) ?\r\n              formatDate(eventDate(event)) : 'To be confirmed' }}</span\r\n            >\r\n          </p>\r\n          <p>\r\n            <i class=\"bi bi-geo-alt\" aria-hidden=\"true\"></i\r\n            ><span\r\n              ><strong>Location:</strong>{{ eventLocation(event) || 'To be\r\n              confirmed' }}</span\r\n            >\r\n          </p>\r\n        </section>\r\n        <aside\r\n          class=\"ai-event-goal\"\r\n          *ngIf=\"numberValue(event['fundraising_goal']) > 0\"\r\n        >\r\n          <div class=\"ai-event-goal-heading\">\r\n            <span class=\"ai-event-target\" aria-hidden=\"true\"\r\n              ><i class=\"bi bi-bullseye\"></i\r\n            ></span>\r\n            <div>\r\n              <small>Fundraising Goal</small\r\n              ><strong\r\n                >{{ money(numberValue(event['fundraising_goal'])) }}</strong\r\n              >\r\n            </div>\r\n          </div>\r\n          <p>\r\n            <i class=\"bi bi-check-circle\" aria-hidden=\"true\"></i> Goal-based\r\n            pricing recommendation included\r\n          </p>\r\n        </aside>\r\n      </div>\r\n\r\n      <div class=\"ai-event-columns\">\r\n        <section\r\n          class=\"ai-event-panel\"\r\n          *ngIf=\"arrayData(event['tickets']).length\"\r\n        >\r\n          <header>\r\n            <span aria-hidden=\"true\"\r\n              ><i class=\"bi bi-ticket-perforated\"></i\r\n            ></span>\r\n            <h4>Registration &amp; Tickets</h4>\r\n          </header>\r\n          <article\r\n            *ngFor=\"let ticket of arrayData(event['tickets']); let itemIndex = index\"\r\n            class=\"ai-event-line-item\"\r\n          >\r\n            <img\r\n              [src]=\"eventImage(ticket, event)\"\r\n              (error)=\"useEventFallback($event, event)\"\r\n              alt=\"\"\r\n              aria-hidden=\"true\"\r\n            />\r\n            <div class=\"ai-event-item-copy\">\r\n              <strong>{{ ticket['name'] }}</strong>\r\n              <p>{{ ticket['description'] }}</p>\r\n            </div>\r\n            <div class=\"ai-event-item-meta\">\r\n              <strong>{{ money(numberValue(ticket['price'])) }}</strong\r\n              ><span>{{ ticket['attendees_per_ticket'] || 1 }} person</span>\r\n              <div class=\"ai-event-item-actions\">\r\n                <button\r\n                  ejs-button\r\n                  type=\"button\"\r\n                  title=\"Edit ticket\"\r\n                  aria-label=\"Edit ticket\"\r\n                  (click)=\"openEventEditor(ticket, 'ticket')\"\r\n                >\r\n                  <i class=\"bi bi-pencil-square\"></i></button\r\n                ><button\r\n                  ejs-button\r\n                  *ngIf=\"arrayData(event['tickets']).length > 1\"\r\n                  type=\"button\"\r\n                  title=\"Remove ticket\"\r\n                  aria-label=\"Remove ticket\"\r\n                  (click)=\"removeEventItem(event, 'tickets', itemIndex)\"\r\n                >\r\n                  <i class=\"bi bi-trash2\"></i>\r\n                </button>\r\n              </div>\r\n            </div>\r\n          </article>\r\n          <p class=\"ai-event-insight\">\r\n            <i class=\"bi bi-lightbulb\" aria-hidden=\"true\"></i> Pricing is\r\n            optimized based on similar events and your {{\r\n            money(numberValue(event['fundraising_goal'])) }} goal.\r\n          </p>\r\n        </section>\r\n\r\n        <section\r\n          class=\"ai-event-panel\"\r\n          *ngIf=\"arrayData(event['sponsorships']).length\"\r\n        >\r\n          <header>\r\n            <span aria-hidden=\"true\"><i class=\"bi bi-bookmark-star\"></i></span>\r\n            <h4>Sponsorship Opportunities</h4>\r\n          </header>\r\n          <article\r\n            *ngFor=\"let sponsor of arrayData(event['sponsorships']); let itemIndex = index\"\r\n            class=\"ai-event-line-item\"\r\n          >\r\n            <img\r\n              [src]=\"eventImage(sponsor, event)\"\r\n              (error)=\"useEventFallback($event, event)\"\r\n              alt=\"\"\r\n              aria-hidden=\"true\"\r\n            />\r\n            <div class=\"ai-event-item-copy\">\r\n              <strong>{{ sponsor['name'] }}</strong>\r\n              <p>{{ sponsor['description'] }}</p>\r\n              <small *ngIf=\"arrayData(sponsor['benefits']).length\"\r\n                >{{ benefitSummary(sponsor) }}</small\r\n              >\r\n            </div>\r\n            <div class=\"ai-event-item-meta\">\r\n              <strong>{{ money(numberValue(sponsor['price'])) }}</strong>\r\n              <div class=\"ai-event-item-actions\">\r\n                <button\r\n                  ejs-button\r\n                  type=\"button\"\r\n                  title=\"Edit sponsorship\"\r\n                  aria-label=\"Edit sponsorship\"\r\n                  (click)=\"openEventEditor(sponsor, 'sponsorship')\"\r\n                >\r\n                  <i class=\"bi bi-pencil-square\"></i></button\r\n                ><button\r\n                  ejs-button\r\n                  type=\"button\"\r\n                  title=\"Remove sponsorship\"\r\n                  aria-label=\"Remove sponsorship\"\r\n                  (click)=\"removeEventItem(event, 'sponsorships', itemIndex)\"\r\n                >\r\n                  <i class=\"bi bi-trash2\"></i>\r\n                </button>\r\n              </div>\r\n            </div>\r\n          </article>\r\n          <p class=\"ai-event-insight sponsor\">\r\n            <i class=\"bi bi-trophy\" aria-hidden=\"true\"></i> Sponsors help you\r\n            reach your goal faster.\r\n          </p>\r\n        </section>\r\n      </div>\r\n\r\n      <div class=\"ai-event-footer\">\r\n        <div class=\"ai-event-actions\" *ngIf=\"actions(data).length\">\r\n          <button\r\n            *ngFor=\"let action of actions(data)\"\r\n            ejs-button\r\n            type=\"button\"\r\n            class=\"btn custom-btn ai-primary-button py-2\"\r\n            (click)=\"actionEvent(action, event)\"\r\n            [disabled]=\"isLoading() || (isUndoEventAction(action) && !hasEventChanges(event))\"\r\n            [attr.aria-busy]=\"isLoading()\"\r\n          >\r\n            {{ isLoading() ? 'Please wait...' : eventActionLabel(action) }}\r\n            <i\r\n              [class]=\"\r\n                isUndoEventAction(action) ? 'bi bi-arrow-counterclockwise' : 'bi bi-arrow-right'\r\n              \"\r\n              aria-hidden=\"true\"\r\n            ></i>\r\n          </button>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </ng-container>\r\n</ng-template>\r\n\r\n<ng-template #publishTemplate let-data=\"data\">\r\n  <section class=\"ai-publish-card\">\r\n    <header class=\"ai-publish-heading\">\r\n      <span class=\"ai-publish-icon\" aria-hidden=\"true\"\r\n        ><i class=\"bi bi-check-circle-fill\"></i\r\n      ></span>\r\n      <div>\r\n        <h3>\r\n          {{ data?.['title'] || data?.['result']?.['title'] || 'Published\r\n          Successfully' }}\r\n        </h3>\r\n        <p>\r\n          {{ data?.['message'] || data?.['result']?.['message'] || 'Your\r\n          fundraising asset has been published.' }}\r\n        </p>\r\n      </div>\r\n    </header>\r\n    <div\r\n      class=\"ai-event-actions ai-publish-actions\"\r\n      *ngIf=\"actions(data).length\"\r\n    >\r\n      <button\r\n        *ngFor=\"let action of actions(data)\"\r\n        ejs-button\r\n        type=\"button\"\r\n        class=\"btn custom-btn ai-primary-button py-2\"\r\n        [disabled]=\"isLoading()\"\r\n        (click)=\"actionEvent(action)\"\r\n      >\r\n        {{ action['label'] || titleCase(action['action_type']) }}\r\n        <i class=\"bi bi-arrow-right\" aria-hidden=\"true\"></i>\r\n      </button>\r\n    </div>\r\n  </section>\r\n</ng-template>\r\n\r\n<ng-template #outreachScheduleTemplate let-data=\"data\">\r\n  <article\r\n    class=\"outreach-complete-card\"\r\n    *ngIf=\"outreachCompletion(data) as summary\"\r\n  >\r\n    <header class=\"outreach-ready-banner\">\r\n      <span class=\"ready-check\"\r\n        ><i\r\n          [class]=\"summary.count === 0 ? 'bi bi-info-circle' : 'bi bi-check-lg'\"\r\n          aria-hidden=\"true\"\r\n        ></i\r\n      ></span>\r\n      <div>\r\n        <h2>\r\n          {{ summary.count === 0 ? 'No Outreach Tasks Scheduled' : 'Outreach\r\n          Plan Ready!' }}\r\n        </h2>\r\n        <p>\r\n          {{ summary.count === 0 ? 'Your plan returned zero scheduled tasks.\r\n          Review your outreach activities before expecting delivery.' : 'Your\r\n          outreach plan has been approved and scheduled successfully.' }}\r\n        </p>\r\n        <p *ngIf=\"summary.count !== 0\">\r\n          GiveAnywhere will execute scheduled tasks on their scheduled dates.\r\n          Monitor progress from the Outreach dashboard.\r\n        </p>\r\n      </div>\r\n      <div\r\n        class=\"outreach-channel-art\"\r\n        aria-label=\"Email, social media and SMS\"\r\n      >\r\n        <i class=\"bi bi-envelope-heart\" title=\"Email\"></i\r\n        ><i class=\"bi bi-share\" title=\"Social media\"></i\r\n        ><i class=\"bi bi-chat-dots\" title=\"SMS\"></i>\r\n      </div>\r\n    </header>\r\n    <div class=\"outreach-ready-body\">\r\n      <div>\r\n        <div class=\"outreach-stats\">\r\n          <div>\r\n            <i class=\"bi bi-list-task\" aria-hidden=\"true\"></i\r\n            ><span\r\n              ><strong>{{ summary.count ?? '\u2014' }}</strong>Scheduled Outreach\r\n              Tasks</span\r\n            >\r\n          </div>\r\n          <div>\r\n            <i class=\"bi bi-calendar-event\" aria-hidden=\"true\"></i\r\n            ><span\r\n              ><strong\r\n                >{{ summary.first ? formatDate(summary.first) : 'Not available'\r\n                }}</strong\r\n              >First Activity Date</span\r\n            >\r\n          </div>\r\n          <div>\r\n            <i class=\"bi bi-clock\" aria-hidden=\"true\"></i\r\n            ><span\r\n              ><strong\r\n                >{{ summary.weeks ? summary.weeks + ' Weeks' : 'Not available'\r\n                }}</strong\r\n              >Plan Duration</span\r\n            >\r\n          </div>\r\n        </div>\r\n        <ul class=\"outreach-channel-status\">\r\n          <li *ngFor=\"let channel of summary.channels\">\r\n            <i [class]=\"'bi ' + channel.icon\" aria-hidden=\"true\"></i\r\n            ><b>{{ channel.label }}</b>\r\n            {{ channel.count }} scheduled\r\n          </li>\r\n          <li *ngIf=\"!summary.channels.length\">\r\n            Channel details are not included in this response.\r\n          </li>\r\n        </ul>\r\n        <div class=\"outreach-ready-actions\">\r\n          <button ejs-button type=\"button\" (click)=\"openOutreachMonitoring()\">\r\n            <i class=\"bi bi-bar-chart\" aria-hidden=\"true\"></i> View Outreach\r\n            Dashboard \u2192</button\r\n          ><button\r\n            *ngIf=\"outreachCampaignUrl(data) as url\"\r\n            ejs-button\r\n            type=\"button\"\r\n            (click)=\"actionEvent({ url: url })\"\r\n          >\r\n            Return to Campaign\r\n          </button>\r\n        </div>\r\n      </div>\r\n      <aside>\r\n        <h3>\r\n          <i class=\"bi bi-info-circle-fill\" aria-hidden=\"true\"></i> What Happens\r\n          Next?\r\n        </h3>\r\n        <p>\r\n          {{ summary.count === 0 ? 'No activities were scheduled by this\r\n          response. Check the Outreach dashboard and review the plan before\r\n          scheduling again.' : 'Check task status and results in Monitoring &\r\n          Tracking and Performance Overview. Scheduled activities will run on\r\n          their planned dates.' }}\r\n        </p>\r\n      </aside>\r\n    </div>\r\n  </article>\r\n  <section class=\"outreach-thanks\">\r\n    <i class=\"bi bi-heart\" aria-hidden=\"true\"></i>\r\n    <div>\r\n      <h3>Thank you for taking action!</h3>\r\n      <p>\r\n        Your outreach helps build awareness, engage supporters, and drive more\r\n        giving.\r\n      </p>\r\n    </div>\r\n  </section>\r\n  <footer class=\"outreach-ready-footer\">\r\n    <p>Empowering Nonprofits. Enabling More Giving.</p>\r\n  </footer>\r\n</ng-template>\r\n<ng-template #entityListTemplate let-data=\"data\" let-title=\"title\">\r\n  <div class=\"ai-card-header\">\r\n    <h3>{{ title }}</h3>\r\n  </div>\r\n  <div class=\"ai-entity-list\">\r\n    <article\r\n      *ngFor=\"let item of arrayData(data?.['items'] || data)\"\r\n      class=\"ai-entity-row\"\r\n    >\r\n      <strong\r\n        >{{ item['name'] || item['title'] || item['name'] || item['name'] ||\r\n        'Item' }}</strong\r\n      >\r\n      <span\r\n        >{{ item['description'] || item['status'] || item['status_state'] ||\r\n        item['date'] }}</span\r\n      >\r\n    </article>\r\n  </div>\r\n</ng-template>\r\n", styles: ["@import './campaign-recommendation.css';\n\n@import './response-cards.css';\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AiAssistantPage, { className: "AiAssistantPage", filePath: "src/app/features/ai-assistant/ai-assistant.page.ts", lineNumber: 106 }); })();
function recordData(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value)
        ? value
        : {};
}
function arrayData(value) {
    return Array.isArray(value)
        ? value.filter((item) => typeof item === 'object' && item !== null && !Array.isArray(item))
        : [];
}
function sqlString(value) {
    return String(value ?? '').replace(/'/g, "''");
}
