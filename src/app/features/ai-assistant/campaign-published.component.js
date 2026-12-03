import { organizationIdFor } from '../../core/auth/auth-session.service';
import { toDataURL } from 'qrcode';
import { CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { Component, DestroyRef, Input, Output, EventEmitter, Injector, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { CampaignService } from '../campaign/campaign.service';
import { EventService, objectFromApi } from '../event/event.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
const _c0 = () => ["bi-envelope", "bi-share", "bi-people-fill", "bi-bar-chart-fill"];
function CampaignPublishedComponent_div_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 31);
    i0.ɵɵelement(1, "i", 32);
    i0.ɵɵelementStart(2, "div")(3, "b");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "currency");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", ctx_r0.resourceLabel, " Goal");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(7, 2, ctx_r0.goal));
} }
function CampaignPublishedComponent_img_13_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "img", 33);
    i0.ɵɵlistener("error", function CampaignPublishedComponent_img_13_Template_img_error_0_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.imageFailed()); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("src", ctx_r0.image, i0.ɵɵsanitizeUrl)("alt", ctx_r0.title + " image");
} }
function CampaignPublishedComponent_ng_template_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 34);
    i0.ɵɵelement(1, "i", 35);
    i0.ɵɵelementEnd();
} }
function CampaignPublishedComponent_p_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.tagline);
} }
function CampaignPublishedComponent_p_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.description);
} }
function CampaignPublishedComponent_p_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵelement(1, "i", 36);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.eventDate);
} }
function CampaignPublishedComponent_p_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵelement(1, "i", 37);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.location);
} }
function CampaignPublishedComponent_ng_container_36_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 38);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 39);
    i0.ɵɵlistener("click", function CampaignPublishedComponent_ng_container_36_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.copyLink()); });
    i0.ɵɵelement(4, "i", 40);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "span", 41);
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("href", ctx_r0.url, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.url);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.copied() ? "Copied!" : "Copy Link");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.copied() ? "Link copied." : ctx_r0.copyError());
} }
function CampaignPublishedComponent_ng_template_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 42);
    i0.ɵɵtext(1, "The link is not available in this response.");
    i0.ɵɵelementEnd();
} }
function CampaignPublishedComponent_img_47_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "img", 43);
    i0.ɵɵlistener("error", function CampaignPublishedComponent_img_47_Template_img_error_0_listener() { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.qrFailed.set(true)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("src", ctx_r0.qr, i0.ɵɵsanitizeUrl)("alt", ctx_r0.resourceLabel + " QR code");
} }
function CampaignPublishedComponent_button_48_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 39);
    i0.ɵɵlistener("click", function CampaignPublishedComponent_button_48_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.downloadQr()); });
    i0.ɵɵtext(1, "Download QR Code");
    i0.ɵɵelementEnd();
} }
function CampaignPublishedComponent_p_49_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 42);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.loading() ? "Loading QR code\u2026" : "QR preview is currently unavailable.");
} }
function CampaignPublishedComponent_button_50_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 39);
    i0.ɵɵlistener("click", function CampaignPublishedComponent_button_50_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r6); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.qrFailed.set(false)); });
    i0.ɵɵtext(1, "Retry QR Preview");
    i0.ɵɵelementEnd();
} }
function CampaignPublishedComponent_header_52_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "header", 44)(1, "span", 45);
    i0.ɵɵelement(2, "i", 46);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div")(4, "h2");
    i0.ɵɵtext(5, "Recommended Next Steps");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p");
    i0.ɵɵtext(7, "Here are a few ways to build momentum and reach more supporters.");
    i0.ɵɵelementEnd()()();
} }
function CampaignPublishedComponent_li_54_p_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const step_r7 = i0.ɵɵnextContext().$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.stepDescription(step_r7));
} }
function CampaignPublishedComponent_li_54_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li")(1, "span", 47);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "i", 48);
    i0.ɵɵelementStart(4, "div")(5, "h3");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(7, CampaignPublishedComponent_li_54_p_7_Template, 2, 1, "p", 13);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const step_r7 = ctx.$implicit;
    const i_r8 = ctx.index;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i_r8 + 1);
    i0.ɵɵadvance();
    i0.ɵɵclassMap("bi " + i0.ɵɵpureFunction0(5, _c0)[i_r8 % 4]);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.stepTitle(step_r7));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.stepDescription(step_r7));
} }
function CampaignPublishedComponent_button_56_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 49);
    i0.ɵɵlistener("click", function CampaignPublishedComponent_button_56_Template_button_click_0_listener() { const item_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.type(item_r10).includes("qr") && ctx_r0.qr ? ctx_r0.downloadQr() : ctx_r0.action.emit(item_r10)); });
    i0.ɵɵelement(1, "i", 45);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r10 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("primary", ctx_r0.primary(item_r10))("finish", ctx_r0.finish(item_r10));
    i0.ɵɵproperty("disabled", ctx_r0.busy);
    i0.ɵɵadvance();
    i0.ɵɵclassMap("bi " + ctx_r0.icon(item_r10));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.finish(item_r10) ? "Finish Here" : item_r10["label"]);
} }
export class CampaignPublishedComponent {
    data = {};
    actions = [];
    busy = false;
    resourceType = 'campaign';
    action = new EventEmitter();
    campaigns = inject(CampaignService);
    injector = inject(Injector);
    destroyRef = inject(DestroyRef);
    loadedId = '';
    info = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "info" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    failedImages = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "failedImages" }] : /* istanbul ignore next */ []));
    qrFailed = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "qrFailed" }] : /* istanbul ignore next */ []));
    generatedQr = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "generatedQr" }] : /* istanbul ignore next */ []));
    qrTarget = '';
    copied = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "copied" }] : /* istanbul ignore next */ []));
    copyError = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "copyError" }] : /* istanbul ignore next */ []));
    get result() { return this.data['result'] || this.data; }
    get resourceLabel() { return this.resourceType === 'event' ? 'Event' : 'Campaign'; }
    get heading() { return this.resourceType === 'event' ? (this.result['title'] || 'Event Created') : 'Campaign Published Successfully!'; }
    get successMessage() { return this.resourceType === 'event' ? (this.result['message'] || this.data['message'] || 'Your event has been created. Review it before opening registration.') : 'Your campaign is now live and ready to accept donations.'; }
    get statusLabel() { return this.resourceType === 'event' ? (this.info()['open'] === true ? 'Registration Open' : this.info()['open'] === false ? 'Registration Closed' : 'Created') : 'Live'; }
    get title() { return this.info()['name'] || this.info()['campaign'] || this.result['name'] || this.result['event_name'] || this.result['campaign_name'] || this.resourceLabel; }
    get tagline() { return this.info()['tagline'] || this.result['headline'] || this.result['tagline'] || ''; }
    get description() { return this.info()['description'] || this.result['description'] || ''; }
    get goal() { return Number(this.info()['goal_amount'] ?? this.result['goal_amount'] ?? this.data['parameters']?.fundraising_goal ?? 0); }
    get url() { return String(this.result['short_url'] || this.result['event_url'] || this.result['campaign_url'] || '').trim(); }
    get eventDate() { const value = this.info()['event_datetime'] || this.info()['event_start_date'] || this.data['parameters']?.event_date; if (!value)
        return ''; const date = new Date(value); return Number.isNaN(date.getTime()) ? '' : date.toLocaleString(); }
    get location() { return this.info()['location_name'] || this.data['parameters']?.event_location || ''; }
    get qr() {
        const saved = [this.result['qr_code_url'], this.result['qrcode_url'], this.info()['qrcode_url'], this.info()['qr_code_url']]
            .find(value => typeof value === 'string' && value.trim());
        return !this.qrFailed() && saved ? saved.trim() : this.generatedQr();
    }
    async generateQr() {
        const target = this.url;
        if (target === this.qrTarget)
            return;
        this.qrTarget = target;
        this.generatedQr.set('');
        if (!/^https?:\/\//i.test(target))
            return;
        try {
            const image = await toDataURL(target, { width: 320, margin: 4, errorCorrectionLevel: 'M', color: { dark: '#000000', light: '#ffffff' } });
            if (this.qrTarget === target)
                this.generatedQr.set(image);
        }
        catch { /* Keep the unavailable state if the real link cannot be encoded. */ }
    }
    downloadQr() {
        const link = document.createElement('a');
        link.href = this.generatedQr() || this.qr;
        if (!link.href)
            return;
        link.download = `${this.resourceType}-qr.png`;
        link.click();
    }
    get image() {
        return [this.info()['image_url'], this.info()['imageurl'], this.result['hero_image_url'], this.result['image_url'], this.result['imageurl'], this.result['image_uri'], this.result['recommendation_drawing_url'], this.data['parameters']?.image_url, this.data['parameters']?.imageurl, this.resourceType === 'event' ? '/assets/management-console/event.webp' : '/assets/management-console/campaign.webp']
            .find(value => typeof value === 'string' && value.trim() && !this.failedImages().includes(value)) || '';
    }
    ngOnChanges() {
        void this.generateQr();
        const id = String(this.result['event_id'] || this.result['campaign_id'] || '').trim();
        if (!id || id === this.loadedId)
            return;
        this.loadedId = id;
        this.info.set({});
        this.loading.set(true);
        this.failedImages.set([]);
        this.qrFailed.set(false);
        if (this.resourceType === 'event') {
            const session = this.injector.get(AuthSessionService).session();
            if (!session) {
                this.loading.set(false);
                return;
            }
            this.injector.get(EventService).getOrganizationEventDetails(organizationIdFor(session), id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
                next: response => { if (id !== this.loadedId)
                    return; this.info.set(objectFromApi(response, 'event', 'ticket') || {}); this.loading.set(false); },
                error: () => { if (id === this.loadedId)
                    this.loading.set(false); },
            });
            return;
        }
        this.campaigns.getCampaignInfo(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: response => {
                if (id !== this.loadedId)
                    return;
                const value = response['campaign_info'] || response['data'] || response;
                this.info.set(typeof value === 'object' && value ? value : {});
                this.loading.set(false);
            },
            error: () => { if (id === this.loadedId)
                this.loading.set(false); },
        });
    }
    imageFailed() { this.failedImages.update(values => [...values, this.image]); }
    async copyLink() {
        this.copied.set(false);
        this.copyError.set('');
        try {
            await navigator.clipboard.writeText(this.url);
            this.copied.set(true);
        }
        catch {
            this.copyError.set('Select and copy the link above. Automatic copying is unavailable.');
        }
    }
    type(item) { return String(item['action_type'] || '').replace(/[^a-z]/gi, '').toLowerCase(); }
    primary(item) { return this.type(item) === 'createoutreachplan'; }
    finish(item) { return this.type(item) === 'stopjourney'; }
    icon(item) {
        const type = this.type(item);
        return type.includes('outreach') ? 'bi-calendar-event' : type.includes('stop') ? 'bi-flag' : type.includes('poster') ? 'bi-image' : type.includes('download') ? 'bi-download' : 'bi-eye';
    }
    stepTitle(step) { return typeof step === 'string' ? step : step?.title || step?.label || ''; }
    stepDescription(step) { return typeof step === 'object' ? step?.description || '' : ''; }
    static ɵfac = function CampaignPublishedComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CampaignPublishedComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CampaignPublishedComponent, selectors: [["app-campaign-published"]], inputs: { data: "data", actions: "actions", busy: "busy", resourceType: "resourceType" }, outputs: { action: "action" }, features: [i0.ɵɵNgOnChangesFeature], decls: 60, vars: 24, consts: [["missingImage", ""], ["missingLink", ""], [1, "published-panel"], [1, "success-banner"], ["aria-hidden", "true", 1, "success-check"], [1, "bi", "bi-check-lg"], [1, "success-copy"], ["aria-hidden", "true", 1, "bi", "bi-stars", "celebration"], ["class", "goal", 4, "ngIf"], [1, "published-overview"], [1, "campaign-summary"], [3, "src", "alt", "error", 4, "ngIf", "ngIfElse"], [1, "campaign-label"], [4, "ngIf"], [1, "live"], ["aria-hidden", "true", 1, "bi", "bi-circle-fill"], [1, "asset-card"], ["aria-hidden", "true", 1, "bi", "bi-link-45deg"], [4, "ngIf", "ngIfElse"], [1, "asset-card", "qr-card"], ["aria-hidden", "true", 1, "bi", "bi-qr-code"], ["width", "150", "height", "150", 3, "src", "alt", "error", 4, "ngIf"], ["ejs-button", "", "type", "button", 3, "click", 4, "ngIf"], ["role", "status", 4, "ngIf"], [1, "published-panel", "next-panel"], ["class", "next-heading", 4, "ngIf"], [1, "next-steps"], [4, "ngFor", "ngForOf"], [1, "published-actions"], ["ejs-button", "", "type", "button", 3, "primary", "finish", "disabled", "click", 4, "ngFor", "ngForOf"], [1, "published-footer"], [1, "goal"], ["aria-hidden", "true", 1, "bi", "bi-bullseye"], [3, "error", "src", "alt"], [1, "image-placeholder"], ["aria-hidden", "true", 1, "bi", "bi-megaphone"], ["aria-hidden", "true", 1, "bi", "bi-calendar-event"], ["aria-hidden", "true", 1, "bi", "bi-geo-alt"], ["target", "_blank", "rel", "noopener noreferrer", 1, "campaign-url", 3, "href"], ["ejs-button", "", "type", "button", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-files"], ["role", "status", 1, "copy-status"], ["role", "status"], ["width", "150", "height", "150", 3, "error", "src", "alt"], [1, "next-heading"], ["aria-hidden", "true"], [1, "bi", "bi-list-ul"], [1, "step-number"], ["aria-hidden", "true", 1, "bi"], ["ejs-button", "", "type", "button", 3, "click", "disabled"]], template: function CampaignPublishedComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 2)(1, "header", 3)(2, "span", 4);
            i0.ɵɵelement(3, "i", 5);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "div", 6)(5, "h2");
            i0.ɵɵtext(6);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "p");
            i0.ɵɵtext(8);
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(9, "i", 7);
            i0.ɵɵtemplate(10, CampaignPublishedComponent_div_10_Template, 8, 4, "div", 8);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "div", 9)(12, "section", 10);
            i0.ɵɵtemplate(13, CampaignPublishedComponent_img_13_Template, 1, 2, "img", 11)(14, CampaignPublishedComponent_ng_template_14_Template, 2, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementStart(16, "div")(17, "span", 12);
            i0.ɵɵtext(18);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "h3");
            i0.ɵɵtext(20);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(21, CampaignPublishedComponent_p_21_Template, 2, 1, "p", 13)(22, CampaignPublishedComponent_p_22_Template, 2, 1, "p", 13)(23, CampaignPublishedComponent_p_23_Template, 3, 1, "p", 13)(24, CampaignPublishedComponent_p_24_Template, 3, 1, "p", 13);
            i0.ɵɵelementStart(25, "span", 14);
            i0.ɵɵelement(26, "i", 15);
            i0.ɵɵtext(27);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(28, "section", 16)(29, "header");
            i0.ɵɵelement(30, "i", 17);
            i0.ɵɵelementStart(31, "div")(32, "h3");
            i0.ɵɵtext(33);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(34, "p");
            i0.ɵɵtext(35, "Share this link to help spread the word.");
            i0.ɵɵelementEnd()()();
            i0.ɵɵtemplate(36, CampaignPublishedComponent_ng_container_36_Template, 8, 4, "ng-container", 18)(37, CampaignPublishedComponent_ng_template_37_Template, 2, 0, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(39, "section", 19)(40, "header");
            i0.ɵɵelement(41, "i", 20);
            i0.ɵɵelementStart(42, "div")(43, "h3");
            i0.ɵɵtext(44, "QR Code");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(45, "p");
            i0.ɵɵtext(46);
            i0.ɵɵelementEnd()()();
            i0.ɵɵtemplate(47, CampaignPublishedComponent_img_47_Template, 1, 2, "img", 21)(48, CampaignPublishedComponent_button_48_Template, 2, 0, "button", 22)(49, CampaignPublishedComponent_p_49_Template, 2, 1, "p", 23)(50, CampaignPublishedComponent_button_50_Template, 2, 0, "button", 22);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(51, "section", 24);
            i0.ɵɵtemplate(52, CampaignPublishedComponent_header_52_Template, 8, 0, "header", 25);
            i0.ɵɵelementStart(53, "ol", 26);
            i0.ɵɵtemplate(54, CampaignPublishedComponent_li_54_Template, 8, 6, "li", 27);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(55, "div", 28);
            i0.ɵɵtemplate(56, CampaignPublishedComponent_button_56_Template, 3, 8, "button", 29);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(57, "footer", 30)(58, "p");
            i0.ɵɵtext(59, "Empowering Nonprofits. Enabling More Giving.");
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            const missingImage_r11 = i0.ɵɵreference(15);
            const missingLink_r12 = i0.ɵɵreference(38);
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.heading);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.successMessage);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.goal > 0);
            i0.ɵɵadvance(2);
            i0.ɵɵattribute("aria-busy", ctx.loading());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.image)("ngIfElse", missingImage_r11);
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.resourceLabel);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.title);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.tagline);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.description);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.resourceType === "event" && ctx.eventDate);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.resourceType === "event" && ctx.location);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", ctx.statusLabel);
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1("", ctx.resourceLabel, " Link");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.url)("ngIfElse", missingLink_r12);
            i0.ɵɵadvance(10);
            i0.ɵɵtextInterpolate1("Scan to view this ", ctx.resourceType, ".");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.qr);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.qr);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.qr);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.qr && ctx.qrFailed());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.result["recommended_next_steps"]?.length);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngForOf", ctx.result["recommended_next_steps"]);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngForOf", ctx.actions);
        } }, dependencies: [NgFor, NgIf, ButtonModule, i1.ButtonComponent, CurrencyPipe], styles: ["[_nghost-%COMP%]{display:block;--%NS%brand:var(--%NS%color-purple,#5b2ca0);--%NS%ink:#101047;--%NS%muted:#586690;color:var(--%NS%ink)}\n.published-panel[_ngcontent-%COMP%]{background:#fff;border:1px solid #e1e7fa;border-radius:16px;padding:14px;margin-bottom:14px}\n.success-banner[_ngcontent-%COMP%]{display:flex;align-items:center;gap:22px;padding:24px 26px;background:linear-gradient(110deg,#f0faf5,#f5fcf9);border-radius:14px}\n.success-check[_ngcontent-%COMP%]{display:grid;place-items:center;flex:none;width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,#00ac73,#008a4e);color:white;font-size:36px}\n.success-copy[_ngcontent-%COMP%]{flex:1}.success-copy[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:clamp(24px,2.2vw,36px);line-height:1.2;margin:0 0 8px;font-weight:750;letter-spacing:-.7px}\np[_ngcontent-%COMP%]{color:var(--%NS%muted);line-height:1.55;margin:8px 0}h3[_ngcontent-%COMP%]{color:var(--%NS%ink)}\n.success-copy[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:17px;margin:0}.celebration[_ngcontent-%COMP%]{font-size:44px;color:var(--%NS%brand)}\n.goal[_ngcontent-%COMP%]{display:flex;align-items:center;gap:18px;padding:18px 22px;background:#e1f8ee;border-radius:14px;color:#008653;flex:none}.goal[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:38px}.goal[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{display:block}.goal[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block;font-size:30px}\n.published-overview[_ngcontent-%COMP%]{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(0,1fr) minmax(0,.8fr);gap:18px;padding:20px 8px 0}\n.campaign-summary[_ngcontent-%COMP%]{display:flex;align-items:flex-start;gap:20px;padding-right:14px;border-right:1px solid #e1e7fa;min-width:0}\n.campaign-summary[_ngcontent-%COMP%] > img[_ngcontent-%COMP%], .image-placeholder[_ngcontent-%COMP%]{width:30%;max-width:210px;aspect-ratio:1;object-fit:cover;border-radius:12px;flex-shrink:0}.image-placeholder[_ngcontent-%COMP%]{display:grid;place-items:center;background:#f0eafa;font-size:40px;color:var(--%NS%brand)}\n.campaign-summary[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{font-size:25px;line-height:1.25;margin:12px 0 8px}.campaign-summary[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:14px;overflow-wrap:anywhere}.campaign-label[_ngcontent-%COMP%]{display:inline-block;background:#f0eafa;border-radius:8px;color:var(--%NS%brand);padding:4px 12px;font-size:13px}.live[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:9px;background:#dff7eb;color:#008653;border-radius:10px;padding:7px 13px;font-weight:700;margin-top:8px}.live[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px}\n.asset-card[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;background:linear-gradient(140deg,#f2efff,#f7f5fe);border-radius:12px;padding:18px 14px;min-width:0}.asset-card[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]{display:flex;gap:12px;align-self:stretch}.asset-card[_ngcontent-%COMP%]   header[_ngcontent-%COMP%] > i[_ngcontent-%COMP%]{font-size:28px;color:var(--%NS%brand)}.asset-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{font-size:16px;margin:0}.asset-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:13px;margin:5px 0 14px}.campaign-url[_ngcontent-%COMP%]{display:block;align-self:stretch;padding:14px 12px;background:white;border:1px solid #d4dff3;border-radius:10px;overflow-wrap:anywhere;color:var(--%NS%brand);margin:8px 0 18px;font-size:13px}.qr-card[_ngcontent-%COMP%] > img[_ngcontent-%COMP%]{padding:8px;background:white;border-radius:10px;max-width:100%;object-fit:contain}.copy-status[_ngcontent-%COMP%]{font-size:12px;margin-top:8px;color:var(--%NS%muted)}\n[_nghost-%COMP%]   button.e-btn[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:44px;border:1px solid var(--%NS%brand);border-radius:10px;background:white;color:var(--%NS%brand);padding:10px 16px;font-size:14px;text-transform:none;box-shadow:none;white-space:normal}[_nghost-%COMP%]   button.e-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:20px}[_nghost-%COMP%]   button.e-btn[_ngcontent-%COMP%]:focus-visible, a[_ngcontent-%COMP%]:focus-visible{outline:3px solid #008653;outline-offset:3px}[_nghost-%COMP%]   button.e-btn[_ngcontent-%COMP%]:disabled{opacity:.5}\n.next-panel[_ngcontent-%COMP%]{padding:18px 24px 24px}.next-heading[_ngcontent-%COMP%]{display:flex;align-items:center;gap:20px;margin-bottom:14px}.next-heading[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{display:grid;place-items:center;width:60px;height:60px;flex:none;background:#eee8ff;color:var(--%NS%brand);font-size:30px;border-radius:50%}.next-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0;font-size:26px}.next-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:3px 0 0;font-size:15px}.next-steps[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;list-style:none;padding:0;margin:0 0 22px}.next-steps[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:flex;align-items:center;gap:18px;padding:14px;border:1px solid #e1e7fa;border-radius:12px}.step-number[_ngcontent-%COMP%]{display:grid;place-items:center;width:44px;height:44px;flex:none;background:#f0eafa;color:var(--%NS%brand);border-radius:50%;font-size:23px;font-weight:700}.next-steps[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] > i[_ngcontent-%COMP%]{font-size:27px;color:var(--%NS%brand)}.next-steps[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{font-size:15px;line-height:1.4;margin:0}.next-steps[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:13px;margin:5px 0 0}\n.published-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:12px}[_nghost-%COMP%]   .published-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:1 1 150px;min-height:50px}[_nghost-%COMP%]   .published-actions[_ngcontent-%COMP%]   button.primary[_ngcontent-%COMP%]{background:var(--%NS%brand);color:white}\n.published-footer[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:22px 12px;background:linear-gradient(165deg,transparent 35%,#f0ecff 65%,#eaf9f2);border-radius:16px}.published-footer[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:220px;max-width:100%}.published-footer[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:12px;margin:4px 0}\n@media(max-width:1100px){.published-overview[_ngcontent-%COMP%]{grid-template-columns:1fr 1fr}.campaign-summary[_ngcontent-%COMP%]{grid-column:1/-1;border:0}.success-banner[_ngcontent-%COMP%]{flex-wrap:wrap}.celebration[_ngcontent-%COMP%]{display:none}.goal[_ngcontent-%COMP%]{padding:12px}.goal[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{font-size:25px}}\n@media(max-width:600px){.published-panel[_ngcontent-%COMP%], .next-panel[_ngcontent-%COMP%]{padding:12px}.success-banner[_ngcontent-%COMP%]{padding:16px;gap:12px}.success-check[_ngcontent-%COMP%]{width:42px;height:42px;font-size:25px}.success-copy[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:24px}.success-copy[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:14px}.goal[_ngcontent-%COMP%]{width:100%}.published-overview[_ngcontent-%COMP%]{grid-template-columns:1fr;padding:14px 0 0}.campaign-summary[_ngcontent-%COMP%]{flex-direction:column;padding:0}.campaign-summary[_ngcontent-%COMP%] > img[_ngcontent-%COMP%]{width:100%;max-width:100%;max-height:220px}.next-steps[_ngcontent-%COMP%]{grid-template-columns:1fr}.next-heading[_ngcontent-%COMP%]{gap:12px}.next-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:22px}.next-heading[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{width:42px;height:42px;font-size:24px}.next-steps[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{gap:10px}.published-actions[_ngcontent-%COMP%]{flex-direction:column}[_nghost-%COMP%]   .published-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:auto;width:100%}.published-actions[_ngcontent-%COMP%]   .finish[_ngcontent-%COMP%]{order:1}.published-footer[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-start}}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CampaignPublishedComponent, [{
        type: Component,
        args: [{ selector: 'app-campaign-published', imports: [CurrencyPipe, NgFor, NgIf, ButtonModule], template: "<section class=\"published-panel\">\r\n  <header class=\"success-banner\">\r\n    <span class=\"success-check\" aria-hidden=\"true\"><i class=\"bi bi-check-lg\"></i></span>\r\n    <div class=\"success-copy\"><h2>{{ heading }}</h2><p>{{ successMessage }}</p></div>\r\n    <i class=\"bi bi-stars celebration\" aria-hidden=\"true\"></i>\r\n    <div class=\"goal\" *ngIf=\"goal > 0\"><i class=\"bi bi-bullseye\" aria-hidden=\"true\"></i><div><b>{{ resourceLabel }} Goal</b><strong>{{ goal | currency }}</strong></div></div>\r\n  </header>\r\n  <div class=\"published-overview\">\r\n    <section class=\"campaign-summary\" [attr.aria-busy]=\"loading()\">\r\n      <img *ngIf=\"image; else missingImage\" [src]=\"image\" (error)=\"imageFailed()\" [alt]=\"title + ' image'\">\r\n      <ng-template #missingImage><div class=\"image-placeholder\"><i class=\"bi bi-megaphone\" aria-hidden=\"true\"></i></div></ng-template>\r\n      <div><span class=\"campaign-label\">{{ resourceLabel }}</span><h3>{{ title }}</h3><p *ngIf=\"tagline\">{{ tagline }}</p><p *ngIf=\"description\">{{ description }}</p><p *ngIf=\"resourceType === 'event' && eventDate\"><i class=\"bi bi-calendar-event\" aria-hidden=\"true\"></i> {{ eventDate }}</p><p *ngIf=\"resourceType === 'event' && location\"><i class=\"bi bi-geo-alt\" aria-hidden=\"true\"></i> {{ location }}</p><span class=\"live\"><i class=\"bi bi-circle-fill\" aria-hidden=\"true\"></i> {{ statusLabel }}</span></div>\r\n    </section>\r\n    <section class=\"asset-card\"><header><i class=\"bi bi-link-45deg\" aria-hidden=\"true\"></i><div><h3>{{ resourceLabel }} Link</h3><p>Share this link to help spread the word.</p></div></header>\r\n      <ng-container *ngIf=\"url; else missingLink\"><a class=\"campaign-url\" [href]=\"url\" target=\"_blank\" rel=\"noopener noreferrer\">{{ url }}</a><button ejs-button type=\"button\" (click)=\"copyLink()\"><i class=\"bi bi-files\" aria-hidden=\"true\"></i> {{ copied() ? 'Copied!' : 'Copy Link' }}</button><span role=\"status\" class=\"copy-status\">{{ copied() ? 'Link copied.' : copyError() }}</span></ng-container>\r\n      <ng-template #missingLink><p role=\"status\">The link is not available in this response.</p></ng-template>\r\n    </section>\r\n    <section class=\"asset-card qr-card\"><header><i class=\"bi bi-qr-code\" aria-hidden=\"true\"></i><div><h3>QR Code</h3><p>Scan to view this {{ resourceType }}.</p></div></header>\r\n      <img *ngIf=\"qr\" [src]=\"qr\" (error)=\"qrFailed.set(true)\" [alt]=\"resourceLabel + ' QR code'\" width=\"150\" height=\"150\">\r\n      <button *ngIf=\"qr\" ejs-button type=\"button\" (click)=\"downloadQr()\">Download QR Code</button>\r\n      <p role=\"status\" *ngIf=\"!qr\">{{ loading() ? 'Loading QR code\u2026' : 'QR preview is currently unavailable.' }}</p>\r\n      <button *ngIf=\"!qr && qrFailed()\" ejs-button type=\"button\" (click)=\"qrFailed.set(false)\">Retry QR Preview</button>\r\n    </section>\r\n  </div>\r\n</section>\r\n<section class=\"published-panel next-panel\">\r\n  <header class=\"next-heading\" *ngIf=\"result['recommended_next_steps']?.length\"><span aria-hidden=\"true\"><i class=\"bi bi-list-ul\"></i></span><div><h2>Recommended Next Steps</h2><p>Here are a few ways to build momentum and reach more supporters.</p></div></header>\r\n  <ol class=\"next-steps\"><li *ngFor=\"let step of result['recommended_next_steps']; let i = index\"><span class=\"step-number\">{{ i + 1 }}</span><i class=\"bi\" [class]=\"'bi ' + (['bi-envelope', 'bi-share', 'bi-people-fill', 'bi-bar-chart-fill'][i % 4])\" aria-hidden=\"true\"></i><div><h3>{{ stepTitle(step) }}</h3><p *ngIf=\"stepDescription(step)\">{{ stepDescription(step) }}</p></div></li></ol>\r\n  <div class=\"published-actions\"><button *ngFor=\"let item of actions\" ejs-button type=\"button\" [class.primary]=\"primary(item)\" [class.finish]=\"finish(item)\" [disabled]=\"busy\" (click)=\"type(item).includes('qr') && qr ? downloadQr() : action.emit(item)\"><i [class]=\"'bi ' + icon(item)\" aria-hidden=\"true\"></i>{{ finish(item) ? 'Finish Here' : item['label'] }}</button></div>\r\n</section>\r\n<footer class=\"published-footer\"><p>Empowering Nonprofits. Enabling More Giving.</p></footer>\r\n", styles: [":host{display:block;--brand:var(--color-purple,#5b2ca0);--ink:#101047;--muted:#586690;color:var(--ink)}\n.published-panel{background:#fff;border:1px solid #e1e7fa;border-radius:16px;padding:14px;margin-bottom:14px}\n.success-banner{display:flex;align-items:center;gap:22px;padding:24px 26px;background:linear-gradient(110deg,#f0faf5,#f5fcf9);border-radius:14px}\n.success-check{display:grid;place-items:center;flex:none;width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,#00ac73,#008a4e);color:white;font-size:36px}\n.success-copy{flex:1}.success-copy h2{font-size:clamp(24px,2.2vw,36px);line-height:1.2;margin:0 0 8px;font-weight:750;letter-spacing:-.7px}\np{color:var(--muted);line-height:1.55;margin:8px 0}h3{color:var(--ink)}\n.success-copy p{font-size:17px;margin:0}.celebration{font-size:44px;color:var(--brand)}\n.goal{display:flex;align-items:center;gap:18px;padding:18px 22px;background:#e1f8ee;border-radius:14px;color:#008653;flex:none}.goal i{font-size:38px}.goal b{display:block}.goal strong{display:block;font-size:30px}\n.published-overview{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(0,1fr) minmax(0,.8fr);gap:18px;padding:20px 8px 0}\n.campaign-summary{display:flex;align-items:flex-start;gap:20px;padding-right:14px;border-right:1px solid #e1e7fa;min-width:0}\n.campaign-summary>img,.image-placeholder{width:30%;max-width:210px;aspect-ratio:1;object-fit:cover;border-radius:12px;flex-shrink:0}.image-placeholder{display:grid;place-items:center;background:#f0eafa;font-size:40px;color:var(--brand)}\n.campaign-summary h3{font-size:25px;line-height:1.25;margin:12px 0 8px}.campaign-summary p{font-size:14px;overflow-wrap:anywhere}.campaign-label{display:inline-block;background:#f0eafa;border-radius:8px;color:var(--brand);padding:4px 12px;font-size:13px}.live{display:inline-flex;align-items:center;gap:9px;background:#dff7eb;color:#008653;border-radius:10px;padding:7px 13px;font-weight:700;margin-top:8px}.live i{font-size:12px}\n.asset-card{display:flex;flex-direction:column;align-items:center;background:linear-gradient(140deg,#f2efff,#f7f5fe);border-radius:12px;padding:18px 14px;min-width:0}.asset-card header{display:flex;gap:12px;align-self:stretch}.asset-card header>i{font-size:28px;color:var(--brand)}.asset-card h3{font-size:16px;margin:0}.asset-card p{font-size:13px;margin:5px 0 14px}.campaign-url{display:block;align-self:stretch;padding:14px 12px;background:white;border:1px solid #d4dff3;border-radius:10px;overflow-wrap:anywhere;color:var(--brand);margin:8px 0 18px;font-size:13px}.qr-card>img{padding:8px;background:white;border-radius:10px;max-width:100%;object-fit:contain}.copy-status{font-size:12px;margin-top:8px;color:var(--muted)}\n:host button.e-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:44px;border:1px solid var(--brand);border-radius:10px;background:white;color:var(--brand);padding:10px 16px;font-size:14px;text-transform:none;box-shadow:none;white-space:normal}:host button.e-btn i{font-size:20px}:host button.e-btn:focus-visible,a:focus-visible{outline:3px solid #008653;outline-offset:3px}:host button.e-btn:disabled{opacity:.5}\n.next-panel{padding:18px 24px 24px}.next-heading{display:flex;align-items:center;gap:20px;margin-bottom:14px}.next-heading>span{display:grid;place-items:center;width:60px;height:60px;flex:none;background:#eee8ff;color:var(--brand);font-size:30px;border-radius:50%}.next-heading h2{margin:0;font-size:26px}.next-heading p{margin:3px 0 0;font-size:15px}.next-steps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;list-style:none;padding:0;margin:0 0 22px}.next-steps li{display:flex;align-items:center;gap:18px;padding:14px;border:1px solid #e1e7fa;border-radius:12px}.step-number{display:grid;place-items:center;width:44px;height:44px;flex:none;background:#f0eafa;color:var(--brand);border-radius:50%;font-size:23px;font-weight:700}.next-steps li>i{font-size:27px;color:var(--brand)}.next-steps h3{font-size:15px;line-height:1.4;margin:0}.next-steps p{font-size:13px;margin:5px 0 0}\n.published-actions{display:flex;flex-wrap:wrap;gap:12px}:host .published-actions button{flex:1 1 150px;min-height:50px}:host .published-actions button.primary{background:var(--brand);color:white}\n.published-footer{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:22px 12px;background:linear-gradient(165deg,transparent 35%,#f0ecff 65%,#eaf9f2);border-radius:16px}.published-footer img{width:220px;max-width:100%}.published-footer p{font-size:12px;margin:4px 0}\n@media(max-width:1100px){.published-overview{grid-template-columns:1fr 1fr}.campaign-summary{grid-column:1/-1;border:0}.success-banner{flex-wrap:wrap}.celebration{display:none}.goal{padding:12px}.goal strong{font-size:25px}}\n@media(max-width:600px){.published-panel,.next-panel{padding:12px}.success-banner{padding:16px;gap:12px}.success-check{width:42px;height:42px;font-size:25px}.success-copy h2{font-size:24px}.success-copy p{font-size:14px}.goal{width:100%}.published-overview{grid-template-columns:1fr;padding:14px 0 0}.campaign-summary{flex-direction:column;padding:0}.campaign-summary>img{width:100%;max-width:100%;max-height:220px}.next-steps{grid-template-columns:1fr}.next-heading{gap:12px}.next-heading h2{font-size:22px}.next-heading>span{width:42px;height:42px;font-size:24px}.next-steps li{gap:10px}.published-actions{flex-direction:column}:host .published-actions button{flex:auto;width:100%}.published-actions .finish{order:1}.published-footer{flex-direction:column;align-items:flex-start}}\r\n"] }]
    }], null, { data: [{
            type: Input
        }], actions: [{
            type: Input
        }], busy: [{
            type: Input
        }], resourceType: [{
            type: Input
        }], action: [{
            type: Output
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CampaignPublishedComponent, { className: "CampaignPublishedComponent", filePath: "src/app/features/ai-assistant/campaign-published.component.ts", lineNumber: 18 }); })();
