import { CommonModule } from '@angular/common';
import { Component, Input, inject, signal } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { GridModule } from '@syncfusion/ej2-angular-grids';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { SponsorshipService } from './sponsorship.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-dropdowns";
import * as i3 from "@syncfusion/ej2-angular-inputs";
import * as i4 from "@syncfusion/ej2-angular-grids";
import * as i5 from "@syncfusion/ej2-angular-popups";
import * as i6 from "@angular/common";
const _c0 = () => ({ text: "name", value: "event_id" });
const _c1 = () => ["/ticket"];
const _c2 = a0 => ({ ticketid: a0 });
function SponsorshipOrdersComponent_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵattribute("role", ctx_r0.failed() ? "alert" : "status");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.message());
} }
function SponsorshipOrdersComponent_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Select an event to view its sponsorship orders.");
    i0.ɵɵelementEnd();
} }
function SponsorshipOrdersComponent_Conditional_10_ng_template_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
    i0.ɵɵpipe(1, "date");
} if (rf & 2) {
    const order_r3 = ctx.$implicit;
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(1, 1, order_r3.create_date, "medium"));
} }
function SponsorshipOrdersComponent_Conditional_10_ng_template_20_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 9);
    i0.ɵɵlistener("click", function SponsorshipOrdersComponent_Conditional_10_ng_template_20_Template_button_click_0_listener() { const order_r5 = i0.ɵɵrestoreView(_r4).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.open(order_r5)); });
    i0.ɵɵtext(1, "View / issue");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r0.claiming());
} }
function SponsorshipOrdersComponent_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 8)(1, "button", 9);
    i0.ɵɵlistener("click", function SponsorshipOrdersComponent_Conditional_10_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.load()); });
    i0.ɵɵtext(2, "Refresh orders");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4, "Newest orders first");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "div", 10)(6, "ejs-grid", 11)(7, "e-columns")(8, "e-column", 12);
    i0.ɵɵtemplate(9, SponsorshipOrdersComponent_Conditional_10_ng_template_9_Template, 2, 4, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(11, "e-column", 13)(12, "e-column", 14)(13, "e-column", 15)(14, "e-column", 16)(15, "e-column", 17)(16, "e-column", 18)(17, "e-column", 19)(18, "e-column", 20);
    i0.ɵɵelementStart(19, "e-column", 21);
    i0.ɵɵtemplate(20, SponsorshipOrdersComponent_Conditional_10_ng_template_20_Template, 2, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(22, "div", 22)(23, "button", 9);
    i0.ɵɵlistener("click", function SponsorshipOrdersComponent_Conditional_10_Template_button_click_23_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.previous()); });
    i0.ɵɵtext(24, "Previous");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "span");
    i0.ɵɵtext(26);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "button", 9);
    i0.ɵɵlistener("click", function SponsorshipOrdersComponent_Conditional_10_Template_button_click_27_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.next()); });
    i0.ɵɵtext(28, "Next");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.loading() || ctx_r0.claiming());
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("dataSource", ctx_r0.rows())("allowSorting", false)("allowPaging", false);
    i0.ɵɵadvance(17);
    i0.ɵɵproperty("disabled", ctx_r0.page() === 1 || ctx_r0.loading() || ctx_r0.claiming());
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("Page ", ctx_r0.page());
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", !ctx_r0.nextCursor() || ctx_r0.loading() || ctx_r0.claiming());
} }
function SponsorshipOrdersComponent_Conditional_11_ng_template_1_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵattribute("role", ctx_r0.failed() ? "alert" : "status");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.message());
} }
function SponsorshipOrdersComponent_Conditional_11_ng_template_1_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label", 23);
    i0.ɵɵtext(1, "Attendee tickets to issue (up to 50 at a time)");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "ejs-numerictextbox", 24);
    i0.ɵɵlistener("change", function SponsorshipOrdersComponent_Conditional_11_ng_template_1_Conditional_5_Template_ejs_numerictextbox_change_2_listener($event) { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.quantity.set($event.value || 0)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4, "Each ticket admits one attendee. These are included admissions, not raffle entries.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 25);
    i0.ɵɵlistener("click", function SponsorshipOrdersComponent_Conditional_11_ng_template_1_Conditional_5_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.issue()); });
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const order_r8 = i0.ɵɵnextContext(2);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("value", ctx_r0.quantity())("min", 1)("max", ctx_r0.remaining(order_r8) < 50 ? ctx_r0.remaining(order_r8) : 50)("decimals", 0)("enabled", !ctx_r0.claiming() && !ctx_r0.retryClaim());
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r0.claiming());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.claiming() ? "Issuing\u2026" : ctx_r0.retryClaim() ? "Retry claim" : "Issue attendee tickets", " ");
} }
function SponsorshipOrdersComponent_Conditional_11_ng_template_1_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "No admissions are available to issue for this order.");
    i0.ɵɵelementEnd();
} }
function SponsorshipOrdersComponent_Conditional_11_ng_template_1_Conditional_7_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li")(1, "a", 26);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ticket_r9 = ctx.$implicit;
    const ɵ$index_111_r10 = ctx.$index;
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction0(3, _c1))("queryParams", i0.ɵɵpureFunction1(4, _c2, ticket_r9));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Open attendee ticket ", ɵ$index_111_r10 + 1);
} }
function SponsorshipOrdersComponent_Conditional_11_ng_template_1_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ol");
    i0.ɵɵrepeaterCreate(1, SponsorshipOrdersComponent_Conditional_11_ng_template_1_Conditional_7_For_2_Template, 3, 6, "li", null, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const order_r8 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(order_r8.ticket_ids);
} }
function SponsorshipOrdersComponent_Conditional_11_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "p");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(4, SponsorshipOrdersComponent_Conditional_11_ng_template_1_Conditional_4_Template, 2, 2, "p");
    i0.ɵɵconditionalCreate(5, SponsorshipOrdersComponent_Conditional_11_ng_template_1_Conditional_5_Template, 7, 7)(6, SponsorshipOrdersComponent_Conditional_11_ng_template_1_Conditional_6_Template, 2, 0, "p");
    i0.ɵɵconditionalCreate(7, SponsorshipOrdersComponent_Conditional_11_ng_template_1_Conditional_7_Template, 3, 0, "ol");
    i0.ɵɵelementStart(8, "button", 9);
    i0.ɵɵlistener("click", function SponsorshipOrdersComponent_Conditional_11_ng_template_1_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r6); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.close()); });
    i0.ɵɵtext(9, "Close");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const order_r8 = i0.ɵɵnextContext();
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", order_r8.package_name, " \u2014 ", order_r8.email);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", order_r8.admissions_claimed, " issued of ", order_r8.included_admissions, " included admissions.");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.message() ? 4 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.eventType !== "auction" && (ctx_r0.retryClaim() || order_r8.claimable && ctx_r0.remaining(order_r8) > 0) ? 5 : 6);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(order_r8.ticket_ids.length ? 7 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.claiming());
} }
function SponsorshipOrdersComponent_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-dialog", 7);
    i0.ɵɵtemplate(1, SponsorshipOrdersComponent_Conditional_11_ng_template_1_Template, 10, 8, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("visible", true)("isModal", true)("showCloseIcon", false)("closeOnEscape", false);
} }
export class SponsorshipOrdersComponent {
    events = [];
    eventType = 'event';
    service = inject(SponsorshipService);
    sessions = inject(AuthSessionService);
    route = inject(ActivatedRoute);
    request;
    claimRequest;
    cursor = '';
    previousCursors = [];
    eventId = signal(this.route.snapshot.queryParamMap.get('eventid') || this.route.snapshot.queryParamMap.get('event_id') || '', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "eventId" }] : /* istanbul ignore next */ []));
    rows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rows" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    claiming = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "claiming" }] : /* istanbul ignore next */ []));
    message = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []));
    failed = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "failed" }] : /* istanbul ignore next */ []));
    nextCursor = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "nextCursor" }] : /* istanbul ignore next */ []));
    page = signal(1, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    selected = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selected" }] : /* istanbul ignore next */ []));
    quantity = signal(1, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "quantity" }] : /* istanbul ignore next */ []));
    retryClaim = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "retryClaim" }] : /* istanbul ignore next */ []));
    pending;
    pendingClaims = new Map();
    eventOptions = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "eventOptions" }] : /* istanbul ignore next */ []));
    initialized = false;
    ngOnChanges() {
        this.eventOptions.set(this.events.map(event => ({ event_id: event.event_id || event.raffle_id || event.id || '', name: event.name || 'Untitled event' })).filter(event => !!event.event_id));
        if (!this.initialized && this.events.length) {
            this.initialized = true;
            if (this.eventId())
                this.selectEvent(this.eventId());
        }
    }
    ngOnDestroy() { this.request?.unsubscribe(); this.claimRequest?.unsubscribe(); }
    selectEvent(value) {
        if (this.claiming())
            return;
        this.eventId.set(value || '');
        this.cursor = '';
        this.previousCursors = [];
        this.page.set(1);
        this.selected.set(null);
        this.load();
    }
    load() {
        this.request?.unsubscribe();
        this.loading.set(false);
        this.rows.set([]);
        this.nextCursor.set('');
        this.message.set('');
        this.failed.set(false);
        const organization = organizationIdFor(this.sessions.session());
        if (!organization) {
            this.failed.set(true);
            this.message.set('No organization context is available.');
            return;
        }
        if (!this.eventId()) {
            this.loading.set(false);
            return;
        }
        this.loading.set(true);
        this.request = this.service.getSponsorshipOrders(organization, this.eventId(), this.eventType, this.cursor).subscribe({
            next: response => {
                this.rows.set(response.orders);
                this.nextCursor.set(response.next_cursor || '');
                this.loading.set(false);
            },
            error: () => { this.loading.set(false); this.failed.set(true); this.message.set('Unable to load sponsorship orders. Retry to refresh.'); },
        });
    }
    next() {
        if (!this.nextCursor() || this.loading())
            return;
        this.previousCursors.push(this.cursor);
        this.cursor = this.nextCursor();
        this.page.update(page => page + 1);
        this.load();
    }
    previous() {
        if (!this.previousCursors.length || this.loading())
            return;
        this.cursor = this.previousCursors.pop();
        this.page.update(page => page - 1);
        this.load();
    }
    remaining(order) { return Math.max(0, order.included_admissions - order.admissions_claimed); }
    open(order) {
        this.selected.set(order);
        this.pending = this.pendingClaims.get(this.storageKey(order));
        try {
            const stored = sessionStorage.getItem(this.storageKey(order));
            if (stored) {
                const value = JSON.parse(stored);
                if (typeof value.claim_id === 'string' && Number.isInteger(value.quantity) && value.quantity > 0 && value.quantity <= 50)
                    this.pending = value;
            }
        }
        catch { /* A retry stays available in memory when storage is unavailable. */ }
        this.quantity.set(this.pending?.quantity ?? 1);
        this.retryClaim.set(!!this.pending);
    }
    close() { if (!this.claiming())
        this.selected.set(null); }
    issue() {
        if (this.eventType === 'auction')
            return;
        const order = this.selected();
        const organization = organizationIdFor(this.sessions.session());
        if (!order || !organization || this.claiming())
            return;
        const quantity = this.pending?.quantity ?? this.quantity();
        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 50 || (!this.pending && quantity > this.remaining(order)))
            return;
        this.pending ??= { claim_id: crypto.randomUUID(), quantity };
        this.pendingClaims.set(this.storageKey(order), this.pending);
        try {
            sessionStorage.setItem(this.storageKey(order), JSON.stringify(this.pending));
        }
        catch { /* Keep the same in-memory retry identity. */ }
        this.claiming.set(true);
        this.message.set('');
        this.claimRequest = this.service.claimSponsorshipAdmissions(organization, order.order_id, {
            ...this.pending, event_id: this.eventId(), event_type: this.eventType,
        }).subscribe({
            next: response => {
                this.claiming.set(false);
                this.clearPending(order);
                const updated = { ...order, admissions_claimed: Math.max(order.admissions_claimed, response.admissions_claimed),
                    ticket_ids: [...new Set([...order.ticket_ids, ...response.ticket_ids])] };
                this.rows.update(rows => rows.map(row => row.order_id === order.order_id ? updated : row));
                this.selected.set(updated);
                this.failed.set(false);
                this.message.set('Attendee tickets issued. Open the tickets below.');
            },
            error: error => {
                this.claiming.set(false);
                this.failed.set(true);
                if (error.status >= 400 && error.status < 500) {
                    this.clearPending(order);
                    this.selected.set(null);
                    this.message.set('Tickets could not be issued. Refresh the order to check its current allowance and permissions.');
                }
                else {
                    this.retryClaim.set(true);
                    this.message.set('The result could not be confirmed. Retry this claim to recover the same tickets safely.');
                }
            },
        });
    }
    clearPending(order) {
        this.pendingClaims.delete(this.storageKey(order));
        this.pending = undefined;
        this.retryClaim.set(false);
        try {
            sessionStorage.removeItem(this.storageKey(order));
        }
        catch { /* Storage is optional. */ }
    }
    storageKey(order) {
        return `sponsorship-claim:${organizationIdFor(this.sessions.session())}:${order.event_id}:${order.order_id}`;
    }
    static ɵfac = function SponsorshipOrdersComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SponsorshipOrdersComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SponsorshipOrdersComponent, selectors: [["app-sponsorship-orders"]], inputs: { events: "events", eventType: "eventType" }, features: [i0.ɵɵNgOnChangesFeature], decls: 12, vars: 11, consts: [["template", ""], ["content", ""], [1, "platform-section-title", "platform-section-title-green"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid"], ["for", "sponsorship-order-event"], ["id", "sponsorship-order-event", "placeholder", "Select an event", 3, "change", "dataSource", "fields", "value", "enabled"], ["role", "status", 3, "hidden"], ["header", "Included admission tickets", "width", "560px", 3, "visible", "isModal", "showCloseIcon", "closeOnEscape"], [1, "table-top-btns", "d-flex", "flex-wrap", "gap-2", "my-3"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], [1, "tabel-data", "table-preview-box"], ["data-server-sort", "create_date:Descending", "width", "100%", 3, "dataSource", "allowSorting", "allowPaging"], ["field", "create_date", "headerText", "Purchased", "width", "180", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "order_id", "headerText", "Order", "width", "230", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "package_name", "headerText", "Package", "width", "200", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "email", "headerText", "Purchaser", "width", "230", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "payment_state", "headerText", "Payment", "width", "160", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "quantity", "headerText", "Packages", "width", "120", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "base_amount", "headerText", "Package amount", "format", "C2", "width", "155", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "included_admissions", "headerText", "Included", "width", "110", "textAlign", "Right", "headerTextAlign", "Right"], ["field", "admissions_claimed", "headerText", "Issued", "width", "100", "textAlign", "Right", "headerTextAlign", "Right"], ["headerText", "Tickets", "width", "160", "textAlign", "Center", "headerTextAlign", "Center"], ["aria-label", "Order pages", 1, "d-flex", "flex-wrap", "gap-2", "align-items-center", "my-3"], ["for", "sponsorship-claim-quantity"], ["id", "sponsorship-claim-quantity", "format", "n0", 3, "change", "value", "min", "max", "decimals", "enabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", 3, "click", "disabled"], ["target", "_blank", "rel", "noopener", 3, "routerLink", "queryParams"]], template: function SponsorshipOrdersComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "h2", 2);
            i0.ɵɵtext(1, "Orders");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(2, "div", 3)(3, "label", 4);
            i0.ɵɵtext(4);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "ejs-dropdownlist", 5);
            i0.ɵɵlistener("change", function SponsorshipOrdersComponent_Template_ejs_dropdownlist_change_5_listener($event) { return ctx.selectEvent($event.value); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "p", 6);
            i0.ɵɵtext(7, "Loading sponsorship orders\u2026");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(8, SponsorshipOrdersComponent_Conditional_8_Template, 2, 2, "p");
            i0.ɵɵconditionalCreate(9, SponsorshipOrdersComponent_Conditional_9_Template, 2, 0, "p");
            i0.ɵɵconditionalCreate(10, SponsorshipOrdersComponent_Conditional_10_Template, 29, 7);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(11, SponsorshipOrdersComponent_Conditional_11_Template, 3, 4, "ejs-dialog", 7);
        } if (rf & 2) {
            let tmp_9_0;
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.eventType === "raffle" ? "Raffle" : "Event");
            i0.ɵɵadvance();
            i0.ɵɵproperty("dataSource", ctx.eventOptions())("fields", i0.ɵɵpureFunction0(10, _c0))("value", ctx.eventId())("enabled", !ctx.claiming());
            i0.ɵɵadvance();
            i0.ɵɵproperty("hidden", !ctx.loading());
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.message() ? 8 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(!ctx.eventId() ? 9 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.eventId() ? 10 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_9_0 = ctx.selected()) ? 11 : -1, tmp_9_0);
        } }, dependencies: [CommonModule, RouterLink, ButtonModule, i1.ButtonComponent, DropDownListModule, i2.DropDownListComponent, NumericTextBoxModule, i3.NumericTextBoxComponent, GridModule, i4.GridComponent, i4.ColumnDirective, i4.ColumnsDirective, i4.AggregateColumnDirective, i4.AggregateColumnsDirective, DialogModule, i5.DialogComponent, i6.DatePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SponsorshipOrdersComponent, [{
        type: Component,
        args: [{ selector: 'app-sponsorship-orders', imports: [CommonModule, RouterLink, ButtonModule, DropDownListModule, NumericTextBoxModule, GridModule, DialogModule], template: "<h2 class=\"platform-section-title platform-section-title-green\">Orders</h2>\n<div class=\"crm-data-imp-box bg-light p-3 border-solid\">\n  <label for=\"sponsorship-order-event\">{{ eventType === 'raffle' ? 'Raffle' : 'Event' }}</label>\n  <ejs-dropdownlist id=\"sponsorship-order-event\" [dataSource]=\"eventOptions()\" [fields]=\"{text: 'name', value: 'event_id'}\"\n    [value]=\"eventId()\" [enabled]=\"!claiming()\" (change)=\"selectEvent($event.value)\" placeholder=\"Select an event\" />\n  <p role=\"status\" [hidden]=\"!loading()\">Loading sponsorship orders\u2026</p>\n  @if (message()) { <p [attr.role]=\"failed() ? 'alert' : 'status'\">{{ message() }}</p> }\n  @if (!eventId()) { <p>Select an event to view its sponsorship orders.</p> }\n  @if (eventId()) {\n    <div class=\"table-top-btns d-flex flex-wrap gap-2 my-3\">\n      <button ejs-button type=\"button\" (click)=\"load()\" [disabled]=\"loading() || claiming()\">Refresh orders</button>\n      <span>Newest orders first</span>\n    </div>\n    <div class=\"tabel-data table-preview-box\">\n      <ejs-grid [dataSource]=\"rows()\" [allowSorting]=\"false\" [allowPaging]=\"false\" data-server-sort=\"create_date:Descending\" width=\"100%\">\n        <e-columns>\n          <e-column field=\"create_date\" headerText=\"Purchased\" width=\"180\" textAlign=\"Left\" headerTextAlign=\"Left\">\n            <ng-template #template let-order>{{ order.create_date | date:'medium' }}</ng-template>\n          </e-column>\n          <e-column field=\"order_id\" headerText=\"Order\" width=\"230\" textAlign=\"Left\" headerTextAlign=\"Left\" />\n          <e-column field=\"package_name\" headerText=\"Package\" width=\"200\" textAlign=\"Left\" headerTextAlign=\"Left\" />\n          <e-column field=\"email\" headerText=\"Purchaser\" width=\"230\" textAlign=\"Left\" headerTextAlign=\"Left\" />\n          <e-column field=\"payment_state\" headerText=\"Payment\" width=\"160\" textAlign=\"Left\" headerTextAlign=\"Left\" />\n          <e-column field=\"quantity\" headerText=\"Packages\" width=\"120\" textAlign=\"Right\" headerTextAlign=\"Right\" />\n          <e-column field=\"base_amount\" headerText=\"Package amount\" format=\"C2\" width=\"155\" textAlign=\"Right\" headerTextAlign=\"Right\" />\n          <e-column field=\"included_admissions\" headerText=\"Included\" width=\"110\" textAlign=\"Right\" headerTextAlign=\"Right\" />\n          <e-column field=\"admissions_claimed\" headerText=\"Issued\" width=\"100\" textAlign=\"Right\" headerTextAlign=\"Right\" />\n          <e-column headerText=\"Tickets\" width=\"160\" textAlign=\"Center\" headerTextAlign=\"Center\">\n            <ng-template #template let-order>\n              <button ejs-button type=\"button\" (click)=\"open(order)\" [disabled]=\"claiming()\">View / issue</button>\n            </ng-template>\n          </e-column>\n        </e-columns>\n      </ejs-grid>\n    </div>\n    <div class=\"d-flex flex-wrap gap-2 align-items-center my-3\" aria-label=\"Order pages\">\n      <button ejs-button type=\"button\" (click)=\"previous()\" [disabled]=\"page() === 1 || loading() || claiming()\">Previous</button>\n      <span>Page {{ page() }}</span>\n      <button ejs-button type=\"button\" (click)=\"next()\" [disabled]=\"!nextCursor() || loading() || claiming()\">Next</button>\n    </div>\n  }\n</div>\n@if (selected(); as order) {\n  <ejs-dialog header=\"Included admission tickets\" [visible]=\"true\" [isModal]=\"true\" width=\"560px\"\n    [showCloseIcon]=\"false\" [closeOnEscape]=\"false\">\n    <ng-template #content>\n      <p>{{ order.package_name }} \u2014 {{ order.email }}</p>\n      <p>{{ order.admissions_claimed }} issued of {{ order.included_admissions }} included admissions.</p>\n      @if (message()) { <p [attr.role]=\"failed() ? 'alert' : 'status'\">{{ message() }}</p> }\n      @if (eventType !== 'auction' && (retryClaim() || (order.claimable && remaining(order) > 0))) {\n        <label for=\"sponsorship-claim-quantity\">Attendee tickets to issue (up to 50 at a time)</label>\n        <ejs-numerictextbox id=\"sponsorship-claim-quantity\" [value]=\"quantity()\" [min]=\"1\" [max]=\"remaining(order) < 50 ? remaining(order) : 50\"\n          [decimals]=\"0\" format=\"n0\" [enabled]=\"!claiming() && !retryClaim()\" (change)=\"quantity.set($event.value || 0)\" />\n        <p>Each ticket admits one attendee. These are included admissions, not raffle entries.</p>\n        <button ejs-button type=\"button\" class=\"btn custom-btn\" [disabled]=\"claiming()\" (click)=\"issue()\">\n          {{ claiming() ? 'Issuing\u2026' : retryClaim() ? 'Retry claim' : 'Issue attendee tickets' }}\n        </button>\n      } @else { <p>No admissions are available to issue for this order.</p> }\n      @if (order.ticket_ids.length) {\n        <ol>\n          @for (ticket of order.ticket_ids; track ticket; let index = $index) {\n            <li><a [routerLink]=\"['/ticket']\" [queryParams]=\"{ticketid: ticket}\" target=\"_blank\" rel=\"noopener\">Open attendee ticket {{ index + 1 }}</a></li>\n          }\n        </ol>\n      }\n      <button ejs-button type=\"button\" (click)=\"close()\" [disabled]=\"claiming()\">Close</button>\n    </ng-template>\n  </ejs-dialog>\n}\n", styles: ["/* Shared platform styles own the grid, controls, and dialog presentation. */\n"] }]
    }], null, { events: [{
            type: Input
        }], eventType: [{
            type: Input
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SponsorshipOrdersComponent, { className: "SponsorshipOrdersComponent", filePath: "src/app/shared/sponsorship/sponsorship-orders.component.ts", lineNumber: 20 }); })();
