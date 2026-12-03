import { SupportComponent } from './support/support.component';
import { Component, effect, inject, input, signal } from '@angular/core';
import { DatePipe, JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { CampaignService } from '../campaign/campaign.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-inputs";
const _c0 = a0 => [a0];
const _c1 = () => ({ maxlength: "4000" });
const _c2 = (a0, a1, a2) => ({ case_type: "channel", organization: a0, record: a1, channel: a2 });
const _c3 = (a0, a1) => ({ before: a0, after: a1 });
const _forTrack0 = ($index, $item) => $item.operation_id;
function CampaignSupportHistoryComponent_For_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-operations-support", 0);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("showSummary", false)("initialFilters", i0.ɵɵpureFunction3(2, _c2, ctx_r0.context().organization.organization_id, ctx_r0.context().record?.record_id || "", ctx_r0.context().record?.record_type === "general_fund" ? "campaign" : ctx_r0.context().record?.record_type || ""));
} }
function CampaignSupportHistoryComponent_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 5);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.saved());
} }
function CampaignSupportHistoryComponent_Conditional_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 6);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function CampaignSupportHistoryComponent_Conditional_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 5);
    i0.ɵɵtext(1, "Loading internal activity\u2026");
    i0.ɵɵelementEnd();
} }
function CampaignSupportHistoryComponent_For_29_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const item_r2 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵtextInterpolate2(" \u00B7 ", item_r2.record_type, ": ", item_r2.record_id, " ");
} }
function CampaignSupportHistoryComponent_For_29_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r2 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(item_r2.note);
} }
function CampaignSupportHistoryComponent_For_29_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "details")(1, "summary");
    i0.ɵɵtext(2, "Recorded changes");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "pre");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "json");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r2 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, i0.ɵɵpureFunction2(3, _c3, item_r2.before, item_r2.after)));
} }
function CampaignSupportHistoryComponent_For_29_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 7)(1, "p")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p");
    i0.ɵɵtext(7);
    i0.ɵɵconditionalCreate(8, CampaignSupportHistoryComponent_For_29_Conditional_8_Template, 1, 2);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(9, CampaignSupportHistoryComponent_For_29_Conditional_9_Template, 2, 1, "p", 8);
    i0.ɵɵconditionalCreate(10, CampaignSupportHistoryComponent_For_29_Conditional_10_Template, 6, 6, "details");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r2 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(item_r2.action === "support_note" ? "Support note" : item_r2.action);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2(" \u00B7 ", item_r2.result, " \u00B7 ", i0.ɵɵpipeBind3(5, 7, item_r2.timestamp, "medium", "UTC"), " UTC");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("Operator: ", item_r2.operator_id, " ");
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r2.record_id ? 8 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r2.note ? 9 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r2.before || item_r2.after ? 10 : -1);
} }
function CampaignSupportHistoryComponent_ForEmpty_30_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "No internal activity on this page.");
    i0.ɵɵelementEnd();
} }
function CampaignSupportHistoryComponent_ForEmpty_30_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, CampaignSupportHistoryComponent_ForEmpty_30_Conditional_0_Template, 2, 0, "p");
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵconditional(!ctx_r0.loading() && !ctx_r0.error() ? 0 : -1);
} }
export class CampaignSupportHistoryComponent {
    context = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "context" }] : /* istanbul ignore next */ []));
    campaigns = inject(CampaignService);
    requests = new Subscription();
    pageRequest;
    attempt = '';
    cursors = [''];
    page = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    items = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "items" }] : /* istanbul ignore next */ []));
    nextCursor = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "nextCursor" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    note = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "note" }] : /* istanbul ignore next */ []));
    saved = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saved" }] : /* istanbul ignore next */ []));
    constructor() {
        effect(onCleanup => {
            const context = this.context();
            this.requests = new Subscription();
            this.cursors = [''];
            this.page.set(0);
            this.note.set('');
            this.attempt = '';
            this.saved.set('');
            this.saving.set(false);
            this.load(context, '');
            onCleanup(() => this.requests.unsubscribe());
        });
    }
    changeNote(value) { this.note.set(value); this.attempt = ''; this.saved.set(''); }
    reload() { this.cursors = ['']; this.page.set(0); this.load(this.context(), ''); }
    move(forward) {
        if (this.loading())
            return;
        if (forward && this.nextCursor()) {
            this.cursors.push(this.nextCursor());
            this.page.update(value => value + 1);
        }
        else if (!forward && this.page() > 0) {
            this.cursors.pop();
            this.page.update(value => value - 1);
        }
        else
            return;
        this.load(this.context(), this.cursors[this.page()]);
    }
    saveNote() {
        const note = this.note().trim();
        if (!note || note.length > 4000 || this.saving())
            return;
        const context = this.context();
        this.saving.set(true);
        this.error.set('');
        this.attempt ||= crypto.randomUUID();
        this.requests.add(this.campaigns.addPlatformCampaignNote(context, note, this.attempt).subscribe({
            next: () => { this.saving.set(false); this.note.set(''); this.attempt = ''; this.saved.set('Internal note saved.'); this.reload(); },
            error: () => { this.saving.set(false); this.error.set('Unable to confirm that the note was saved. Retry the unchanged note to safely check the same operation.'); },
        }));
    }
    load(context, cursor) {
        this.pageRequest?.unsubscribe();
        this.items.set([]);
        this.nextCursor.set('');
        this.loading.set(true);
        this.error.set('');
        this.pageRequest = this.campaigns.getPlatformCampaignActivity(context.organization.organization_id, cursor).subscribe({
            next: page => {
                if (!Array.isArray(page.items) || page.items.some(row => row.organization_id !== context.organization.organization_id)) {
                    this.error.set('Activity did not match the selected organization.');
                    this.loading.set(false);
                    return;
                }
                this.items.set(page.items);
                this.nextCursor.set(page.next_cursor);
                this.loading.set(false);
            },
            error: () => { this.loading.set(false); this.error.set('Unable to load internal activity. Retry.'); },
        });
        this.requests.add(this.pageRequest);
    }
    static ɵfac = function CampaignSupportHistoryComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CampaignSupportHistoryComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CampaignSupportHistoryComponent, selectors: [["app-campaign-support-history"]], inputs: { context: [1, "context"] }, decls: 31, vars: 17, consts: [["mode", "channel", 3, "showSummary", "initialFilters"], ["for", "campaign-support-note"], ["id", "campaign-support-note", 3, "ngModelChange", "multiline", "ngModel", "enabled", "htmlAttributes"], [1, "platform-page-actions"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], ["role", "status"], ["role", "alert"], [1, "platform-information-section"], [1, "platform-support-note"]], template: function CampaignSupportHistoryComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "h3");
            i0.ɵɵtext(1, "Channel Support Cases");
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(2, CampaignSupportHistoryComponent_For_3_Template, 1, 6, "app-operations-support", 0, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵelementStart(4, "h3");
            i0.ɵɵtext(5, "Internal Support Notes");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "p");
            i0.ɵɵtext(7, "Visible only to authorized platform operators. Do not include credentials, payment-card details, or unnecessary donor information.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "label", 1);
            i0.ɵɵtext(9);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "ejs-textbox", 2);
            i0.ɵɵlistener("ngModelChange", function CampaignSupportHistoryComponent_Template_ejs_textbox_ngModelChange_10_listener($event) { return ctx.changeNote($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(11, "div", 3)(12, "button", 4);
            i0.ɵɵlistener("click", function CampaignSupportHistoryComponent_Template_button_click_12_listener() { return ctx.saveNote(); });
            i0.ɵɵtext(13);
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(14, CampaignSupportHistoryComponent_Conditional_14_Template, 2, 1, "p", 5);
            i0.ɵɵconditionalCreate(15, CampaignSupportHistoryComponent_Conditional_15_Template, 2, 1, "p", 6);
            i0.ɵɵelementStart(16, "h3");
            i0.ɵɵtext(17, "Recent Activity & Audit History");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(18, "p");
            i0.ɵɵtext(19, "Organization-wide history, newest first. Times are UTC. Notes are retained with their original operator identity.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(20, "div", 3)(21, "button", 4);
            i0.ɵɵlistener("click", function CampaignSupportHistoryComponent_Template_button_click_21_listener() { return ctx.reload(); });
            i0.ɵɵtext(22, "Refresh History");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "button", 4);
            i0.ɵɵlistener("click", function CampaignSupportHistoryComponent_Template_button_click_23_listener() { return ctx.move(false); });
            i0.ɵɵtext(24, "Newer");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(25, "button", 4);
            i0.ɵɵlistener("click", function CampaignSupportHistoryComponent_Template_button_click_25_listener() { return ctx.move(true); });
            i0.ɵɵtext(26, "Older");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(27, CampaignSupportHistoryComponent_Conditional_27_Template, 2, 0, "p", 5);
            i0.ɵɵrepeaterCreate(28, CampaignSupportHistoryComponent_For_29_Template, 11, 11, "article", 7, _forTrack0, false, CampaignSupportHistoryComponent_ForEmpty_30_Template, 1, 1);
        } if (rf & 2) {
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(i0.ɵɵpureFunction1(14, _c0, ctx.context().organization.organization_id + ":" + (ctx.context().record?.record_id || "")));
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate(ctx.context().record ? "Note for selected record" : "Organization note");
            i0.ɵɵadvance();
            i0.ɵɵproperty("multiline", true)("ngModel", ctx.note())("enabled", !ctx.saving())("htmlAttributes", i0.ɵɵpureFunction0(16, _c1));
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.saving() || !ctx.note().trim() || ctx.note().length > 4000);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.saving() ? "Saving\u2026" : "Save Internal Note");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.saved() ? 14 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.error() ? 15 : -1);
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("disabled", ctx.loading());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.loading() || ctx.page() === 0);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.loading() || !ctx.nextCursor());
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.loading() ? 27 : -1);
            i0.ɵɵadvance();
            i0.ɵɵrepeater(ctx.items());
        } }, dependencies: [SupportComponent, FormsModule, i1.NgControlStatus, i1.NgModel, ButtonModule, i2.ButtonComponent, TextBoxModule, i3.TextBoxComponent, DatePipe, JsonPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CampaignSupportHistoryComponent, [{
        type: Component,
        args: [{ selector: 'app-campaign-support-history', imports: [SupportComponent, DatePipe, JsonPipe, FormsModule, ButtonModule, TextBoxModule], template: "<h3>Channel Support Cases</h3>\r\n@for (recordKey of [context().organization.organization_id + ':' + (context().record?.record_id || '')]; track recordKey) {\r\n  <app-operations-support mode=\"channel\" [showSummary]=\"false\" [initialFilters]=\"{ case_type: 'channel', organization: context().organization.organization_id, record: context().record?.record_id || '', channel: context().record?.record_type === 'general_fund' ? 'campaign' : context().record?.record_type || '' }\" />\r\n}\r\n<h3>Internal Support Notes</h3>\r\n<p>Visible only to authorized platform operators. Do not include credentials, payment-card details, or unnecessary donor information.</p>\r\n<label for=\"campaign-support-note\">{{ context().record ? 'Note for selected record' : 'Organization note' }}</label>\r\n<ejs-textbox id=\"campaign-support-note\" [multiline]=\"true\" [ngModel]=\"note()\" (ngModelChange)=\"changeNote($event)\" [enabled]=\"!saving()\" [htmlAttributes]=\"{ maxlength: '4000' }\" />\r\n<div class=\"platform-page-actions\"><button ejs-button type=\"button\" [disabled]=\"saving() || !note().trim() || note().length > 4000\" (click)=\"saveNote()\">{{ saving() ? 'Saving\u2026' : 'Save Internal Note' }}</button></div>\r\n@if (saved()) { <p role=\"status\">{{ saved() }}</p> }\r\n@if (error()) { <p role=\"alert\">{{ error() }}</p> }\r\n<h3>Recent Activity &amp; Audit History</h3>\r\n<p>Organization-wide history, newest first. Times are UTC. Notes are retained with their original operator identity.</p>\r\n<div class=\"platform-page-actions\">\r\n  <button ejs-button type=\"button\" [disabled]=\"loading()\" (click)=\"reload()\">Refresh History</button>\r\n  <button ejs-button type=\"button\" [disabled]=\"loading() || page() === 0\" (click)=\"move(false)\">Newer</button>\r\n  <button ejs-button type=\"button\" [disabled]=\"loading() || !nextCursor()\" (click)=\"move(true)\">Older</button>\r\n</div>\r\n@if (loading()) { <p role=\"status\">Loading internal activity\u2026</p> }\r\n@for (item of items(); track item.operation_id) {\r\n  <article class=\"platform-information-section\">\r\n    <p><strong>{{ item.action === 'support_note' ? 'Support note' : item.action }}</strong> \u00B7 {{ item.result }} \u00B7 {{ item.timestamp | date:'medium':'UTC' }} UTC</p>\r\n    <p>Operator: {{ item.operator_id }} @if (item.record_id) { \u00B7 {{ item.record_type }}: {{ item.record_id }} }</p>\r\n    @if (item.note) { <p class=\"platform-support-note\">{{ item.note }}</p> }\r\n    @if (item.before || item.after) {\r\n      <details><summary>Recorded changes</summary><pre>{{ { before: item.before, after: item.after } | json }}</pre></details>\r\n    }\r\n  </article>\r\n} @empty { @if (!loading() && !error()) { <p>No internal activity on this page.</p> } }\r\n", styles: ["/* Shared platform rendering. */\n"] }]
    }], () => [], { context: [{ type: i0.Input, args: [{ isSignal: true, alias: "context", required: true }] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CampaignSupportHistoryComponent, { className: "CampaignSupportHistoryComponent", filePath: "src/app/features/operations/campaign-support-history.component.ts", lineNumber: 32 }); })();
