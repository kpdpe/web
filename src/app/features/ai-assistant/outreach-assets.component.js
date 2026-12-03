import { organizationIdFor } from '../../core/auth/auth-session.service';
import { confirmAction } from '../../shared/ui/confirm-action';
import { EventService, objectFromApi } from '../event/event.service';
import { Component, Input, Output, EventEmitter, inject, DestroyRef, } from '@angular/core';
import { NgFor, NgIf, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { CampaignService } from '../campaign/campaign.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-popups";
import * as i4 from "@syncfusion/ej2-angular-inputs";
function OutreachAssetsComponent_aside_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "aside");
    i0.ɵɵelement(1, "i", 21);
    i0.ɵɵelementStart(2, "div");
    i0.ɵɵtext(3);
    i0.ɵɵelementStart(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵpipe(6, "currency");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", ctx_r0.resourceLabel, " Goal");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(6, 2, ctx_r0.goal));
} }
function OutreachAssetsComponent_ng_container_24_section_1_article_17_small_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r5 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(item_r5.platform);
} }
function OutreachAssetsComponent_ng_container_24_section_1_article_17_small_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r5 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Day ", ctx_r0.task(item_r5).day_number);
} }
function OutreachAssetsComponent_ng_container_24_section_1_article_17_div_19_b_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "b");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r5 = i0.ɵɵnextContext(2).$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Subject: ", item_r5.subject);
} }
function OutreachAssetsComponent_ng_container_24_section_1_article_17_div_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 38);
    i0.ɵɵtemplate(1, OutreachAssetsComponent_ng_container_24_section_1_article_17_div_19_b_1_Template, 2, 1, "b", 8);
    i0.ɵɵelementStart(2, "p");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r5 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", item_r5.subject);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r5.body || item_r5.content || ctx_r0.task(item_r5).description);
} }
function OutreachAssetsComponent_ng_container_24_section_1_article_17_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 29)(1, "div", 30)(2, "span", 31);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "ejs-checkbox", 32);
    i0.ɵɵlistener("change", function OutreachAssetsComponent_ng_container_24_section_1_article_17_Template_ejs_checkbox_change_4_listener($event) { const item_r5 = i0.ɵɵrestoreView(_r4).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.toggleItem(item_r5, $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 33)(6, "b");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "p");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(10, OutreachAssetsComponent_ng_container_24_section_1_article_17_small_10_Template, 2, 1, "small", 8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div", 34);
    i0.ɵɵelement(12, "i", 13);
    i0.ɵɵelementStart(13, "span");
    i0.ɵɵtext(14);
    i0.ɵɵtemplate(15, OutreachAssetsComponent_ng_container_24_section_1_article_17_small_15_Template, 2, 1, "small", 8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "div", 35)(17, "button", 36);
    i0.ɵɵlistener("click", function OutreachAssetsComponent_ng_container_24_section_1_article_17_Template_button_click_17_listener() { const item_r5 = i0.ɵɵrestoreView(_r4).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.expand(item_r5)); });
    i0.ɵɵelement(18, "i");
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(19, OutreachAssetsComponent_ng_container_24_section_1_article_17_div_19_Template, 4, 2, "div", 37);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const index_r6 = ctx.index;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(index_r6 + 1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("checked", ctx_r0.selected(item_r5))("disabled", ctx_r0.busy || ctx_r0.locked);
    i0.ɵɵattribute("aria-label", "Include " + ctx_r0.label(item_r5));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.label(item_r5));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.preview(item_r5));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", item_r5.platform);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("Week ", item_r5.week_number || ctx_r0.task(item_r5).week_number);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.task(item_r5).day_number);
    i0.ɵɵadvance(2);
    i0.ɵɵattribute("aria-label", "Expand " + ctx_r0.label(item_r5))("aria-expanded", ctx_r0.expanded.has(item_r5.asset_id));
    i0.ɵɵadvance();
    i0.ɵɵclassMap(ctx_r0.expanded.has(item_r5.asset_id) ? "bi bi-chevron-up" : "bi bi-chevron-down");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.expanded.has(item_r5.asset_id));
} }
function OutreachAssetsComponent_ng_container_24_section_1_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 23)(1, "header");
    i0.ɵɵelement(2, "i", 24);
    i0.ɵɵelementStart(3, "div")(4, "h3");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "span", 25);
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "label", 26)(11, "ejs-checkbox", 27);
    i0.ɵɵlistener("change", function OutreachAssetsComponent_ng_container_24_section_1_Template_ejs_checkbox_change_11_listener($event) { i0.ɵɵrestoreView(_r2); const channel_r3 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.toggleAll(channel_r3.key, $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "div")(13, "b");
    i0.ɵɵtext(14, "Select All");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "small");
    i0.ɵɵtext(16, "Include all assets in this channel");
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(17, OutreachAssetsComponent_ng_container_24_section_1_article_17_Template, 20, 14, "article", 28);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const channel_r3 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵclassMap("bi " + channel_r3.icon);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(channel_r3.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", ctx_r0.items(channel_r3.key).length, " assets generated. Review and select the assets to include.");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", ctx_r0.selectedCount(channel_r3.key), " of ", ctx_r0.items(channel_r3.key).length, " selected");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("checked", ctx_r0.selectedCount(channel_r3.key) === ctx_r0.items(channel_r3.key).length)("indeterminate", ctx_r0.selectedCount(channel_r3.key) > 0 && ctx_r0.selectedCount(channel_r3.key) < ctx_r0.items(channel_r3.key).length)("disabled", ctx_r0.busy || ctx_r0.locked);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("ngForOf", ctx_r0.items(channel_r3.key));
} }
function OutreachAssetsComponent_ng_container_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtemplate(1, OutreachAssetsComponent_ng_container_24_section_1_Template, 18, 10, "section", 22);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const channel_r3 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.items(channel_r3.key).length);
} }
function OutreachAssetsComponent_p_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "No supported outreach assets are available for review.");
    i0.ɵɵelementEnd();
} }
function OutreachAssetsComponent_p_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 39);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.storageError);
} }
function OutreachAssetsComponent_ng_container_39_p_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵelement(1, "i");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const channel_r7 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵclassMap("bi " + channel_r7.icon);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2(" ", ctx_r0.selectedCount(channel_r7.key), " ", channel_r7.key === "emails" ? "CRM emails" : "social posts", " selected");
} }
function OutreachAssetsComponent_ng_container_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtemplate(1, OutreachAssetsComponent_ng_container_39_p_1_Template, 3, 4, "p", 8);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const channel_r7 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.items(channel_r7.key).length);
} }
function OutreachAssetsComponent_p_40_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵelement(1, "i", 40);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.groups, " donor groups selected");
} }
function OutreachAssetsComponent_p_41_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵelement(1, "i", 13);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.duration, "-week campaign duration");
} }
function OutreachAssetsComponent_p_42_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵelement(1, "i", 21);
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "currency");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2(" ", ctx_r0.resourceLabel, " goal: ", i0.ɵɵpipeBind1(3, 2, ctx_r0.goal));
} }
function OutreachAssetsComponent_div_55_label_1_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Subject");
    i0.ɵɵelementStart(2, "ejs-textbox", 46);
    i0.ɵɵtwoWayListener("ngModelChange", function OutreachAssetsComponent_div_55_label_1_Template_ejs_textbox_ngModelChange_2_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r0.editValue.subject, $event) || (ctx_r0.editValue.subject = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.editValue.subject);
    i0.ɵɵcontrol();
} }
function OutreachAssetsComponent_div_55_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 41);
    i0.ɵɵtemplate(1, OutreachAssetsComponent_div_55_label_1_Template, 3, 1, "label", 8);
    i0.ɵɵelementStart(2, "label");
    i0.ɵɵtext(3, "Content");
    i0.ɵɵelementStart(4, "ejs-textbox", 42);
    i0.ɵɵtwoWayListener("ngModelChange", function OutreachAssetsComponent_div_55_Template_ejs_textbox_ngModelChange_4_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r0.editValue.content, $event) || (ctx_r0.editValue.content = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div")(6, "label");
    i0.ɵɵtext(7, "Week");
    i0.ɵɵelementStart(8, "ejs-numerictextbox", 43);
    i0.ɵɵtwoWayListener("ngModelChange", function OutreachAssetsComponent_div_55_Template_ejs_numerictextbox_ngModelChange_8_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r0.editValue.week_number, $event) || (ctx_r0.editValue.week_number = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "label");
    i0.ɵɵtext(10, "Day");
    i0.ɵɵelementStart(11, "ejs-numerictextbox", 44);
    i0.ɵɵtwoWayListener("ngModelChange", function OutreachAssetsComponent_div_55_Template_ejs_numerictextbox_ngModelChange_11_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r0.editValue.day_number, $event) || (ctx_r0.editValue.day_number = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "p", 45);
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "button", 36);
    i0.ɵɵlistener("click", function OutreachAssetsComponent_div_55_Template_button_click_14_listener() { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.saveEdit()); });
    i0.ɵɵtext(15, "Done Editing");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "button", 36);
    i0.ɵɵlistener("click", function OutreachAssetsComponent_div_55_Template_button_click_16_listener() { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.editing = null); });
    i0.ɵɵtext(17, "Cancel");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.editValue.key === "emails");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.editValue.content);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.editValue.week_number);
    i0.ɵɵproperty("min", 1)("decimals", 0);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.editValue.day_number);
    i0.ɵɵproperty("min", 1)("max", 7)("decimals", 0);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.editError);
} }
export class OutreachAssetsComponent {
    data = {};
    campaign = {};
    busy = false;
    scheduled = false;
    schedule = new EventEmitter();
    campaigns = inject(CampaignService);
    events = inject(EventService);
    sessions = inject(AuthSessionService);
    destroy = inject(DestroyRef);
    original = {};
    working = {};
    loaded = null;
    savedCampaign = {};
    storageKey = '';
    storageError = '';
    locked = false;
    expanded = new Set();
    editing = null;
    editValue = {};
    editError = '';
    imageFailed = false;
    channels = [
        { key: 'emails', title: 'CRM Email Assets', icon: 'bi-envelope' },
        { key: 'social_posts', title: 'Social Post Assets', icon: 'bi-share' },
    ];
    ngOnChanges() {
        if (this.scheduled && this.loaded === this.data) {
            this.locked = true;
            this.editing = null;
            this.persist();
            return;
        }
        if (this.loaded === this.data)
            return;
        this.loaded = this.data;
        const result = this.data['result'] || this.data;
        this.original = this.clone(result);
        this.working = this.clone(result);
        this.locked = false;
        const action = (result.actions || []).find((a) => a.action_type === 'schedule_outreach_tasks');
        const id = action?.payload?.journey_instance_id;
        this.storageKey = id
            ? `giveanywhere-outreach-review:${this.sessions.session()?.accountId}:${id}`
            : '';
        try {
            const saved = this.storageKey && localStorage.getItem(this.storageKey);
            if (saved) {
                const state = JSON.parse(saved);
                if (JSON.stringify(state.original) === JSON.stringify(this.original)) {
                    this.working = state.working;
                    this.locked = state.locked === true;
                }
            }
        }
        catch {
            this.storageError = 'Local draft recovery is unavailable.';
        }
        if (this.scheduled) {
            this.locked = true;
            this.persist();
        }
        const campaignId = this.campaign['event_id'] || this.campaign['campaign_id'] || action?.payload?.resource_id;
        if (campaignId && this.resourceLabel === 'Event') {
            const session = this.sessions.session();
            if (session)
                this.events
                    .getOrganizationEventDetails(organizationIdFor(session), campaignId)
                    .pipe(takeUntilDestroyed(this.destroy))
                    .subscribe({
                    next: (info) => (this.savedCampaign = objectFromApi(info, 'event', 'ticket') || {}),
                    error: () => { },
                });
            return;
        }
        if (campaignId)
            this.campaigns
                .getCampaignInfo(campaignId)
                .pipe(takeUntilDestroyed(this.destroy))
                .subscribe({
                next: (info) => (this.savedCampaign = info['campaign_info'] || info['data'] || info),
                error: () => { },
            });
    }
    clone(value) {
        return JSON.parse(JSON.stringify(value));
    }
    items(key) {
        return this.working[key] || [];
    }
    task(item) {
        return ((this.working['tasks'] || []).find((task) => task.asset_id === item.asset_id) || item);
    }
    selected(item) {
        return this.task(item).approved === true;
    }
    selectedCount(key) {
        return this.items(key).filter((item) => this.selected(item)).length;
    }
    get dirty() {
        return JSON.stringify(this.original) !== JSON.stringify(this.working);
    }
    get count() {
        return this.channels.reduce((sum, c) => sum + this.selectedCount(c.key), 0);
    }
    get resourceLabel() {
        return this.campaign['resource_type'] === 'event' ? 'Event' : 'Campaign';
    }
    get title() {
        return (this.savedCampaign['name'] ||
            this.campaign['name'] ||
            this.campaign['event_name'] ||
            this.savedCampaign['campaign'] ||
            this.campaign['campaign_name'] ||
            this.campaign['purpose'] ||
            this.campaign['fundraising_purpose'] ||
            'Campaign Outreach');
    }
    get image() {
        return ((!this.imageFailed &&
            (this.savedCampaign['image_url'] ||
                this.campaign['image_url'] ||
                this.campaign['recommendation_drawing_url'])) ||
            '/assets/management-console/campaign.webp');
    }
    get goal() {
        return Number(this.savedCampaign['goal_amount'] || this.campaign['goal_amount'] || 0);
    }
    get groups() {
        return new Set(this.items('emails')
            .filter((i) => this.selected(i))
            .flatMap((i) => i.donor_groups || [])).size;
    }
    get duration() {
        return Number(this.data['parameters']?.duration_weeks || this.working['duration_weeks'] || 0);
    }
    label(item) {
        return this.task(item).title || item.subject || item.platform || 'Outreach asset';
    }
    preview(item) {
        return item.subject || item.content || this.task(item).description || '';
    }
    persist() {
        if (!this.storageKey)
            return;
        try {
            localStorage.setItem(this.storageKey, JSON.stringify({ original: this.original, working: this.working, locked: this.locked }));
        }
        catch {
            this.storageError = 'Changes are kept for this visit but could not be saved locally.';
        }
    }
    toggle(item, checked) {
        if (this.locked)
            return;
        item.approved = checked;
        this.task(item).approved = checked;
        this.persist();
    }
    toggleAll(key, event) {
        this.items(key).forEach((i) => this.toggle(i, 'checked' in event
            ? event.checked === true
            : event.target.checked));
    }
    toggleItem(item, event) {
        this.toggle(item, 'checked' in event
            ? event.checked === true
            : event.target.checked);
    }
    async remove(key, item) {
        if (this.locked ||
            !(await confirmAction(`Remove "${this.label(item)}" from this outreach plan?`)))
            return;
        this.working[key] = this.items(key).filter((i) => i !== item);
        this.working['tasks'] = (this.working['tasks'] || []).filter((t) => t.asset_id !== item.asset_id);
        this.persist();
    }
    undo() {
        if (this.locked)
            return;
        this.working = this.clone(this.original);
        this.editing = null;
        this.expanded.clear();
        this.persist();
    }
    expand(item) {
        this.expanded.has(item.asset_id)
            ? this.expanded.delete(item.asset_id)
            : this.expanded.add(item.asset_id);
    }
    edit(item, key) {
        if (this.locked)
            return;
        this.editing = item;
        this.editError = '';
        this.editValue = {
            key,
            subject: item.subject || '',
            content: item.body || item.content || '',
            week_number: item.week_number || this.task(item).week_number || 1,
            day_number: this.task(item).day_number || 1,
        };
    }
    saveEdit() {
        const v = this.editValue;
        if (!v.content.trim() ||
            (v.key === 'emails' && !v.subject.trim()) ||
            !Number.isInteger(v.week_number) ||
            v.week_number < 1 ||
            !Number.isInteger(v.day_number) ||
            v.day_number < 1 ||
            v.day_number > 7) {
            this.editError = 'Enter content, a subject for email, a positive week, and day 1–7.';
            return;
        }
        const item = this.editing;
        item.week_number = v.week_number;
        this.task(item).week_number = v.week_number;
        this.task(item).day_number = v.day_number;
        if (v.key === 'emails') {
            item.subject = v.subject;
            item.body = v.content;
        }
        else
            item.content = v.content;
        this.editing = null;
        this.persist();
    }
    get validation() {
        if (this.selectedCount('social_posts'))
            return 'Social scheduling is not yet implemented in this workflow. Disable social posts to schedule emails.';
        if (!this.count)
            return 'Select at least one outreach asset before scheduling.';
        for (const channel of this.channels)
            for (const item of this.items(channel.key).filter((i) => this.selected(i))) {
                if (!item.asset_id ||
                    !(item.body || item.content || '').trim() ||
                    (channel.key === 'emails' && !(item.subject || '').trim()))
                    return 'Complete the selected asset content before scheduling.';
            }
        return '';
    }
    submit() {
        if (this.busy || this.locked || this.validation)
            return;
        const action = (this.working['actions'] || []).find((a) => a.action_type === 'schedule_outreach_tasks');
        if (!action)
            return;
        const selected = (key) => this.items(key)
            .filter((i) => this.selected(i))
            .map((i) => ({
            ...this.task(i),
            ...i,
            day_number: this.task(i).day_number,
            approved: true,
            task_type: key === 'emails' ? 'send_email' : 'social_post',
            asset_type: key === 'emails' ? 'crm_email' : 'social_post',
        }));
        this.schedule.emit({
            ...action,
            payload: {
                ...action.payload,
                crm_outreach_assets: selected('emails'),
                social_posts: selected('social_posts'),
            },
        });
    }
    static ɵfac = function OutreachAssetsComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || OutreachAssetsComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: OutreachAssetsComponent, selectors: [["app-outreach-assets"]], inputs: { data: "data", campaign: "campaign", busy: "busy", scheduled: "scheduled" }, outputs: { schedule: "schedule" }, features: [i0.ɵɵNgOnChangesFeature], decls: 56, vars: 24, consts: [[1, "assets-hero"], ["aria-hidden", "true", 1, "bi", "bi-files"], [1, "channel-art"], [1, "bi", "bi-envelope-heart"], [1, "bi", "bi-share"], [1, "bi", "bi-chat-dots"], [1, "campaign"], [3, "error", "src", "alt"], [4, "ngIf"], [1, "assets-layout"], [4, "ngFor", "ngForOf"], [1, "asset-actions"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], [1, "bi", "bi-calendar-event"], [1, "bi", "bi-arrow-counterclockwise"], ["role", "status", 4, "ngIf"], [1, "summary"], [1, "bi", "bi-bar-chart"], [1, "bi", "bi-lightbulb"], ["width", "620px", "header", "Edit Outreach Asset", 3, "close", "visible", "isModal", "showCloseIcon"], ["class", "asset-editor", 4, "ngIf"], [1, "bi", "bi-bullseye"], ["class", "channel", 4, "ngIf"], [1, "channel"], ["aria-hidden", "true"], [1, "selected-count"], [1, "select-all"], [3, "change", "checked", "indeterminate", "disabled"], ["class", "asset", 4, "ngFor", "ngForOf"], [1, "asset"], [1, "asset-row"], [1, "number"], [3, "change", "checked", "disabled"], [1, "asset-title"], [1, "week"], [1, "item-actions"], ["ejs-button", "", "type", "button", 3, "click"], ["class", "asset-content", 4, "ngIf"], [1, "asset-content"], ["role", "status"], [1, "bi", "bi-people"], [1, "asset-editor"], [3, "ngModelChange", "multiline", "ngModel"], ["format", "n0", 3, "ngModelChange", "ngModel", "min", "decimals"], ["format", "n0", 3, "ngModelChange", "ngModel", "min", "max", "decimals"], ["role", "alert"], [3, "ngModelChange", "ngModel"]], template: function OutreachAssetsComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "header");
            i0.ɵɵelement(2, "i", 1);
            i0.ɵɵelementStart(3, "div")(4, "h2");
            i0.ɵɵtext(5, "Outreach Plan Assets");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "p");
            i0.ɵɵtext(7);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(8, "div", 2);
            i0.ɵɵelement(9, "i", 3)(10, "i", 4)(11, "i", 5);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(12, "div", 6)(13, "img", 7);
            i0.ɵɵlistener("error", function OutreachAssetsComponent_Template_img_error_13_listener() { return ctx.imageFailed = true; });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "div")(15, "span");
            i0.ɵɵtext(16);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "h3");
            i0.ɵɵtext(18);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "p");
            i0.ɵɵtext(20);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(21, OutreachAssetsComponent_aside_21_Template, 7, 4, "aside", 8);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(22, "div", 9)(23, "main");
            i0.ɵɵtemplate(24, OutreachAssetsComponent_ng_container_24_Template, 2, 1, "ng-container", 10)(25, OutreachAssetsComponent_p_25_Template, 2, 0, "p", 8);
            i0.ɵɵelementStart(26, "div", 11)(27, "button", 12);
            i0.ɵɵlistener("click", function OutreachAssetsComponent_Template_button_click_27_listener() { return ctx.submit(); });
            i0.ɵɵelement(28, "i", 13);
            i0.ɵɵtext(29, " Approve & Schedule \u2192");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "button", 12);
            i0.ɵɵlistener("click", function OutreachAssetsComponent_Template_button_click_30_listener() { return ctx.undo(); });
            i0.ɵɵelement(31, "i", 14);
            i0.ɵɵtext(32, " Undo Changes");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(33, OutreachAssetsComponent_p_33_Template, 2, 1, "p", 15);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(34, "aside", 16)(35, "section")(36, "h3");
            i0.ɵɵelement(37, "i", 17);
            i0.ɵɵtext(38, " Outreach Plan Summary");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(39, OutreachAssetsComponent_ng_container_39_Template, 2, 1, "ng-container", 10)(40, OutreachAssetsComponent_p_40_Template, 3, 1, "p", 8)(41, OutreachAssetsComponent_p_41_Template, 3, 1, "p", 8)(42, OutreachAssetsComponent_p_42_Template, 4, 4, "p", 8);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(43, "section")(44, "h3");
            i0.ɵɵtext(45);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(46, "p");
            i0.ɵɵtext(47);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(48, "section")(49, "h3");
            i0.ɵɵelement(50, "i", 18);
            i0.ɵɵtext(51, " Tip");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(52, "p");
            i0.ɵɵtext(53, "Select the outreach assets to include before scheduling. Expand an item to review its content. Undo restores the original selections.");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(54, "ejs-dialog", 19);
            i0.ɵɵlistener("close", function OutreachAssetsComponent_Template_ejs_dialog_close_54_listener() { return ctx.editing = null; });
            i0.ɵɵtemplate(55, OutreachAssetsComponent_div_55_Template, 18, 11, "div", 20);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate1("I generated the outreach assets for your ", ctx.resourceLabel.toLowerCase(), ". Please review them before scheduling.");
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("src", ctx.image, i0.ɵɵsanitizeUrl)("alt", ctx.title + " campaign image");
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.resourceLabel);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.title);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.savedCampaign["tagline"] || ctx.campaign["headline"] || ctx.campaign["tagline"]);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.goal);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngForOf", ctx.channels);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.items("emails").length && !ctx.items("social_posts").length);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.busy || ctx.locked || !!ctx.validation);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("disabled", ctx.busy || ctx.locked || !ctx.dirty);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.storageError);
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("ngForOf", ctx.channels);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.groups);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.duration);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.goal);
            i0.ɵɵadvance();
            i0.ɵɵclassProp("ready", !ctx.validation);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.locked ? "Plan Submitted" : ctx.validation ? "Review Required" : "Ready to Schedule");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.locked ? "Manage scheduled activities from the Outreach dashboard." : ctx.validation || "Review your assets, make any final changes, then approve and schedule to start reaching your supporters.");
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("visible", !!ctx.editing)("isModal", true)("showCloseIcon", true);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.editing);
        } }, dependencies: [NgFor,
            NgIf,
            FormsModule, i1.NgControlStatus, i1.NgModel, ButtonModule, i2.ButtonComponent, CheckBoxModule, i2.CheckBoxComponent, DialogModule, i3.DialogComponent, NumericTextBoxModule, i4.NumericTextBoxComponent, TextBoxModule, i4.TextBoxComponent, CurrencyPipe], styles: ["[_nghost-%COMP%]{display:block;color:#101047;--%NS%purple:var(--%NS%color-purple);--%NS%green:var(--%NS%color-green)}h2[_ngcontent-%COMP%], h3[_ngcontent-%COMP%], p[_ngcontent-%COMP%]{margin:0}p[_ngcontent-%COMP%]{line-height:1.6;color:#586690;font-size:14px}.assets-hero[_ngcontent-%COMP%], .assets-layout[_ngcontent-%COMP%]{padding:20px;border:1px solid #e1e7fa;border-radius:14px;background:white;margin-bottom:12px}.assets-hero[_ngcontent-%COMP%] > header[_ngcontent-%COMP%]{display:flex;align-items:center;gap:24px;padding:20px;background:linear-gradient(120deg,#fff,#f1fbf6);border-radius:12px}.assets-hero[_ngcontent-%COMP%]   header[_ngcontent-%COMP%] > i[_ngcontent-%COMP%]{font-size:38px;border-radius:50%;padding:20px;background:#eee8ff;color:var(--%NS%purple)}h2[_ngcontent-%COMP%]{font-size:30px;margin-bottom:10px}.channel-art[_ngcontent-%COMP%]{margin-left:auto;display:flex;gap:16px;font-size:32px;color:var(--%NS%purple)}.campaign[_ngcontent-%COMP%]{display:flex;align-items:center;gap:24px;padding-top:20px}.campaign[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:170px;height:110px;border-radius:10px;object-fit:cover}.campaign[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{flex:1}.campaign[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{padding:4px 10px;border-radius:8px;background:#eee8ff;color:var(--%NS%purple)}.campaign[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{font-size:24px;margin:10px 0}.campaign[_ngcontent-%COMP%]   aside[_ngcontent-%COMP%]{display:flex;gap:20px;align-items:center;background:#eefaf4;color:#008653;padding:20px 28px;border-radius:12px}.campaign[_ngcontent-%COMP%]   aside[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:38px}.campaign[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block;font-size:30px}.assets-layout[_ngcontent-%COMP%]{display:grid;grid-template-columns:minmax(0,2.1fr) minmax(230px,1fr);gap:24px}.channel[_ngcontent-%COMP%]{margin-bottom:24px}.channel[_ngcontent-%COMP%] > header[_ngcontent-%COMP%]{display:flex;align-items:center;gap:16px;margin-bottom:18px}.channel[_ngcontent-%COMP%]   header[_ngcontent-%COMP%] > i[_ngcontent-%COMP%]{font-size:28px;color:var(--%NS%purple);padding:14px;background:#f2edff;border-radius:50%}h3[_ngcontent-%COMP%]{font-size:20px}.selected-count[_ngcontent-%COMP%]{margin-left:auto;color:#008653;background:#e8f9ef;padding:10px;border-radius:10px;white-space:nowrap;font-size:12px}.select-all[_ngcontent-%COMP%], .asset[_ngcontent-%COMP%]{border:1px solid #e1e7fa;border-radius:10px;margin-bottom:8px}.select-all[_ngcontent-%COMP%]{display:flex;align-items:center;gap:20px;padding:16px}.select-all[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{display:block;color:#586690;margin-top:4px}input[role=switch][_ngcontent-%COMP%]{appearance:none;position:relative;width:40px;height:24px;border:1px solid #aaa;border-radius:20px;background:#ddd;flex:none;cursor:pointer}input[role=switch][_ngcontent-%COMP%]:before{content:'';position:absolute;left:2px;top:2px;width:18px;height:18px;border-radius:50%;background:white}input[role=switch][_ngcontent-%COMP%]:checked:before{transform:translateX(16px)}.asset-row[_ngcontent-%COMP%]{display:flex;align-items:center;gap:14px;padding:14px}.number[_ngcontent-%COMP%]{background:#eee8ff;color:var(--%NS%purple);width:30px;height:30px;display:grid;place-items:center;border-radius:50%;flex:none}.asset-title[_ngcontent-%COMP%]{min-width:0;flex:1}.asset-title[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px}.week[_ngcontent-%COMP%]{display:flex;gap:12px;font-size:13px;flex:none}.week[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:22px;color:var(--%NS%purple)}.week[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{display:block;color:#586690;margin-top:5px}.item-actions[_ngcontent-%COMP%]{display:flex;gap:6px}.item-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{border:0;border-radius:8px;background:#f6f3fc;color:var(--%NS%purple);width:36px;height:40px;cursor:pointer}.asset-content[_ngcontent-%COMP%]{padding:20px;border-top:1px solid #e1e7fa;overflow-wrap:anywhere}.asset-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{white-space:pre-wrap}.summary[_ngcontent-%COMP%]   section[_ngcontent-%COMP%]{padding:22px;border-radius:12px;background:#f6f3ff;margin-bottom:14px}.summary[_ngcontent-%COMP%]   section.ready[_ngcontent-%COMP%]{background:#eefaf4}.summary[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{font-size:18px;margin-bottom:12px}.summary[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:10px 0}.summary[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--%NS%purple);margin-right:8px}.asset-actions[_ngcontent-%COMP%]{border-top:1px solid #e1e7fa;padding-top:18px;display:flex;gap:16px}[_nghost-%COMP%]   .asset-actions[_ngcontent-%COMP%]   .e-btn[_ngcontent-%COMP%]{padding:14px 20px;min-height:48px;background:white;border:1px solid var(--%NS%purple);border-radius:9px;color:var(--%NS%purple);text-transform:none}[_nghost-%COMP%]   .asset-actions[_ngcontent-%COMP%]   .e-btn[_ngcontent-%COMP%]:first-child{background:var(--%NS%purple);color:white}[_nghost-%COMP%]   button[_ngcontent-%COMP%]:disabled{opacity:.45;cursor:default}button[_ngcontent-%COMP%]:focus-visible, input[_ngcontent-%COMP%]:focus-visible{outline:3px solid #008653;outline-offset:3px}.asset-editor[_ngcontent-%COMP%]{display:grid;gap:18px}.asset-editor[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{display:flex;gap:20px}.asset-editor[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{display:block}.asset-editor[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{min-height:44px}\n@media(max-width:1100px){.assets-layout[_ngcontent-%COMP%]{grid-template-columns:1fr}.channel-art[_ngcontent-%COMP%]{display:none}.campaign[_ngcontent-%COMP%]{flex-wrap:wrap}}\n@media(max-width:650px){.assets-hero[_ngcontent-%COMP%], .assets-layout[_ngcontent-%COMP%]{padding:12px}.assets-hero[_ngcontent-%COMP%] > header[_ngcontent-%COMP%]{padding:12px;gap:12px}h2[_ngcontent-%COMP%]{font-size:24px}.assets-hero[_ngcontent-%COMP%]   header[_ngcontent-%COMP%] > i[_ngcontent-%COMP%]{font-size:24px;padding:12px}.campaign[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100px;height:90px}.campaign[_ngcontent-%COMP%]   aside[_ngcontent-%COMP%]{width:100%}.asset-row[_ngcontent-%COMP%]{flex-wrap:wrap;gap:10px}.asset-title[_ngcontent-%COMP%]{flex-basis:50%}.week[_ngcontent-%COMP%]{margin-left:40px}.item-actions[_ngcontent-%COMP%]{margin-left:auto}.channel[_ngcontent-%COMP%] > header[_ngcontent-%COMP%]{flex-wrap:wrap}.selected-count[_ngcontent-%COMP%]{margin-left:0}.asset-actions[_ngcontent-%COMP%]{flex-direction:column}.asset-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{width:100%}}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(OutreachAssetsComponent, [{
        type: Component,
        args: [{ selector: 'app-outreach-assets', imports: [
                    NgFor,
                    NgIf,
                    CurrencyPipe,
                    FormsModule,
                    ButtonModule,
                    CheckBoxModule,
                    DialogModule,
                    NumericTextBoxModule,
                    TextBoxModule,
                ], template: "<section class=\"assets-hero\"><header><i class=\"bi bi-files\" aria-hidden=\"true\"></i><div><h2>Outreach Plan Assets</h2><p>I generated the outreach assets for your {{ resourceLabel.toLowerCase() }}. Please review them before scheduling.</p></div><div class=\"channel-art\"><i class=\"bi bi-envelope-heart\"></i><i class=\"bi bi-share\"></i><i class=\"bi bi-chat-dots\"></i></div></header><div class=\"campaign\"><img [src]=\"image\" (error)=\"imageFailed=true\" [alt]=\"title + ' campaign image'\"><div><span>{{ resourceLabel }}</span><h3>{{ title }}</h3><p>{{ savedCampaign['tagline'] || campaign['headline'] || campaign['tagline'] }}</p></div><aside *ngIf=\"goal\"><i class=\"bi bi-bullseye\"></i><div>{{ resourceLabel }} Goal<strong>{{ goal | currency }}</strong></div></aside></div></section>\r\n<div class=\"assets-layout\"><main><ng-container *ngFor=\"let channel of channels\"><section class=\"channel\" *ngIf=\"items(channel.key).length\"><header><i [class]=\"'bi '+channel.icon\" aria-hidden=\"true\"></i><div><h3>{{ channel.title }}</h3><p>{{ items(channel.key).length }} assets generated. Review and select the assets to include.</p></div><span class=\"selected-count\">{{ selectedCount(channel.key) }} of {{ items(channel.key).length }} selected</span></header><label class=\"select-all\"><ejs-checkbox [checked]=\"selectedCount(channel.key)===items(channel.key).length\" [indeterminate]=\"selectedCount(channel.key)>0 && selectedCount(channel.key)<items(channel.key).length\" [disabled]=\"busy || locked\" (change)=\"toggleAll(channel.key,$event)\" /><div><b>Select All</b><small>Include all assets in this channel</small></div></label>\r\n<article class=\"asset\" *ngFor=\"let item of items(channel.key); let index=index\"><div class=\"asset-row\"><span class=\"number\">{{ index+1 }}</span><ejs-checkbox [attr.aria-label]=\"'Include '+label(item)\" [checked]=\"selected(item)\" [disabled]=\"busy || locked\" (change)=\"toggleItem(item,$event)\" /><div class=\"asset-title\"><b>{{ label(item) }}</b><p>{{ preview(item) }}</p><small *ngIf=\"item.platform\">{{ item.platform }}</small></div><div class=\"week\"><i class=\"bi bi-calendar-event\"></i><span>Week {{ item.week_number || task(item).week_number }}<small *ngIf=\"task(item).day_number\">Day {{ task(item).day_number }}</small></span></div><div class=\"item-actions\"><button ejs-button type=\"button\" [attr.aria-label]=\"'Expand '+label(item)\" [attr.aria-expanded]=\"expanded.has(item.asset_id)\" (click)=\"expand(item)\"><i [class]=\"expanded.has(item.asset_id)?'bi bi-chevron-up':'bi bi-chevron-down'\"></i></button></div></div><div class=\"asset-content\" *ngIf=\"expanded.has(item.asset_id)\"><b *ngIf=\"item.subject\">Subject: {{ item.subject }}</b><p>{{ item.body || item.content || task(item).description }}</p></div></article></section></ng-container>\r\n<p *ngIf=\"!items('emails').length && !items('social_posts').length\">No supported outreach assets are available for review.</p>\r\n<div class=\"asset-actions\"><button ejs-button type=\"button\" [disabled]=\"busy || locked || !!validation\" (click)=\"submit()\"><i class=\"bi bi-calendar-event\"></i> Approve &amp; Schedule \u2192</button><button ejs-button type=\"button\" [disabled]=\"busy || locked || !dirty\" (click)=\"undo()\"><i class=\"bi bi-arrow-counterclockwise\"></i> Undo Changes</button></div><p role=\"status\" *ngIf=\"storageError\">{{ storageError }}</p></main>\r\n<aside class=\"summary\"><section><h3><i class=\"bi bi-bar-chart\"></i> Outreach Plan Summary</h3><ng-container *ngFor=\"let channel of channels\"><p *ngIf=\"items(channel.key).length\"><i [class]=\"'bi '+channel.icon\"></i> {{ selectedCount(channel.key) }} {{ channel.key==='emails'?'CRM emails':'social posts' }} selected</p></ng-container><p *ngIf=\"groups\"><i class=\"bi bi-people\"></i> {{ groups }} donor groups selected</p><p *ngIf=\"duration\"><i class=\"bi bi-calendar-event\"></i> {{ duration }}-week campaign duration</p><p *ngIf=\"goal\"><i class=\"bi bi-bullseye\"></i> {{ resourceLabel }} goal: {{ goal | currency }}</p></section><section [class.ready]=\"!validation\"><h3>{{ locked ? 'Plan Submitted' : validation ? 'Review Required' : 'Ready to Schedule' }}</h3><p>{{ locked ? 'Manage scheduled activities from the Outreach dashboard.' : validation || 'Review your assets, make any final changes, then approve and schedule to start reaching your supporters.' }}</p></section><section><h3><i class=\"bi bi-lightbulb\"></i> Tip</h3><p>Select the outreach assets to include before scheduling. Expand an item to review its content. Undo restores the original selections.</p></section></aside></div>\r\n<ejs-dialog [visible]=\"!!editing\" [isModal]=\"true\" [showCloseIcon]=\"true\" width=\"620px\" header=\"Edit Outreach Asset\" (close)=\"editing=null\"><div class=\"asset-editor\" *ngIf=\"editing\"><label *ngIf=\"editValue.key==='emails'\">Subject<ejs-textbox [(ngModel)]=\"editValue.subject\"></ejs-textbox></label><label>Content<ejs-textbox [multiline]=\"true\" [(ngModel)]=\"editValue.content\"></ejs-textbox></label><div><label>Week<ejs-numerictextbox [(ngModel)]=\"editValue.week_number\" [min]=\"1\" [decimals]=\"0\" format=\"n0\"></ejs-numerictextbox></label><label>Day<ejs-numerictextbox [(ngModel)]=\"editValue.day_number\" [min]=\"1\" [max]=\"7\" [decimals]=\"0\" format=\"n0\"></ejs-numerictextbox></label></div><p role=\"alert\">{{ editError }}</p><button ejs-button type=\"button\" (click)=\"saveEdit()\">Done Editing</button><button ejs-button type=\"button\" (click)=\"editing=null\">Cancel</button></div></ejs-dialog>\r\n", styles: [":host{display:block;color:#101047;--purple:var(--color-purple);--green:var(--color-green)}h2,h3,p{margin:0}p{line-height:1.6;color:#586690;font-size:14px}.assets-hero,.assets-layout{padding:20px;border:1px solid #e1e7fa;border-radius:14px;background:white;margin-bottom:12px}.assets-hero>header{display:flex;align-items:center;gap:24px;padding:20px;background:linear-gradient(120deg,#fff,#f1fbf6);border-radius:12px}.assets-hero header>i{font-size:38px;border-radius:50%;padding:20px;background:#eee8ff;color:var(--purple)}h2{font-size:30px;margin-bottom:10px}.channel-art{margin-left:auto;display:flex;gap:16px;font-size:32px;color:var(--purple)}.campaign{display:flex;align-items:center;gap:24px;padding-top:20px}.campaign img{width:170px;height:110px;border-radius:10px;object-fit:cover}.campaign>div{flex:1}.campaign span{padding:4px 10px;border-radius:8px;background:#eee8ff;color:var(--purple)}.campaign h3{font-size:24px;margin:10px 0}.campaign aside{display:flex;gap:20px;align-items:center;background:#eefaf4;color:#008653;padding:20px 28px;border-radius:12px}.campaign aside i{font-size:38px}.campaign strong{display:block;font-size:30px}.assets-layout{display:grid;grid-template-columns:minmax(0,2.1fr) minmax(230px,1fr);gap:24px}.channel{margin-bottom:24px}.channel>header{display:flex;align-items:center;gap:16px;margin-bottom:18px}.channel header>i{font-size:28px;color:var(--purple);padding:14px;background:#f2edff;border-radius:50%}h3{font-size:20px}.selected-count{margin-left:auto;color:#008653;background:#e8f9ef;padding:10px;border-radius:10px;white-space:nowrap;font-size:12px}.select-all,.asset{border:1px solid #e1e7fa;border-radius:10px;margin-bottom:8px}.select-all{display:flex;align-items:center;gap:20px;padding:16px}.select-all small{display:block;color:#586690;margin-top:4px}input[role=switch]{appearance:none;position:relative;width:40px;height:24px;border:1px solid #aaa;border-radius:20px;background:#ddd;flex:none;cursor:pointer}input[role=switch]:before{content:'';position:absolute;left:2px;top:2px;width:18px;height:18px;border-radius:50%;background:white}input[role=switch]:checked:before{transform:translateX(16px)}.asset-row{display:flex;align-items:center;gap:14px;padding:14px}.number{background:#eee8ff;color:var(--purple);width:30px;height:30px;display:grid;place-items:center;border-radius:50%;flex:none}.asset-title{min-width:0;flex:1}.asset-title p{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px}.week{display:flex;gap:12px;font-size:13px;flex:none}.week i{font-size:22px;color:var(--purple)}.week small{display:block;color:#586690;margin-top:5px}.item-actions{display:flex;gap:6px}.item-actions button{border:0;border-radius:8px;background:#f6f3fc;color:var(--purple);width:36px;height:40px;cursor:pointer}.asset-content{padding:20px;border-top:1px solid #e1e7fa;overflow-wrap:anywhere}.asset-content p{white-space:pre-wrap}.summary section{padding:22px;border-radius:12px;background:#f6f3ff;margin-bottom:14px}.summary section.ready{background:#eefaf4}.summary h3{font-size:18px;margin-bottom:12px}.summary p{margin:10px 0}.summary i{color:var(--purple);margin-right:8px}.asset-actions{border-top:1px solid #e1e7fa;padding-top:18px;display:flex;gap:16px}:host .asset-actions .e-btn{padding:14px 20px;min-height:48px;background:white;border:1px solid var(--purple);border-radius:9px;color:var(--purple);text-transform:none}:host .asset-actions .e-btn:first-child{background:var(--purple);color:white}:host button:disabled{opacity:.45;cursor:default}button:focus-visible,input:focus-visible{outline:3px solid #008653;outline-offset:3px}.asset-editor{display:grid;gap:18px}.asset-editor>div{display:flex;gap:20px}.asset-editor label{display:block}.asset-editor button{min-height:44px}\n@media(max-width:1100px){.assets-layout{grid-template-columns:1fr}.channel-art{display:none}.campaign{flex-wrap:wrap}}\n@media(max-width:650px){.assets-hero,.assets-layout{padding:12px}.assets-hero>header{padding:12px;gap:12px}h2{font-size:24px}.assets-hero header>i{font-size:24px;padding:12px}.campaign img{width:100px;height:90px}.campaign aside{width:100%}.asset-row{flex-wrap:wrap;gap:10px}.asset-title{flex-basis:50%}.week{margin-left:40px}.item-actions{margin-left:auto}.channel>header{flex-wrap:wrap}.selected-count{margin-left:0}.asset-actions{flex-direction:column}.asset-actions button{width:100%}}\r\n"] }]
    }], null, { data: [{
            type: Input
        }], campaign: [{
            type: Input
        }], busy: [{
            type: Input
        }], scheduled: [{
            type: Input
        }], schedule: [{
            type: Output
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(OutreachAssetsComponent, { className: "OutreachAssetsComponent", filePath: "src/app/features/ai-assistant/outreach-assets.component.ts", lineNumber: 59 }); })();
