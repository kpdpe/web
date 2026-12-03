import { Component, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { Subscription } from 'rxjs';
import { CampaignService } from '../campaign/campaign.service';
import { confirmAction } from '../../shared/ui/confirm-action';
import { AssetDownloadService, fetchAssetWithFallback } from '../../shared/downloads/asset-download.service';
import { safeDownloadUrl } from '../../shared/downloads/download-response';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
const _c0 = (a0, a1, a2) => ["/operations/campaigns", a0, a1, a2, "edit"];
function CampaignSupportActionsComponent_Conditional_0_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "a", 7);
    i0.ɵɵtext(1, "View Public Page");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 8);
    i0.ɵɵlistener("click", function CampaignSupportActionsComponent_Conditional_0_Conditional_1_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r2); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.copyLink()); });
    i0.ɵɵtext(3, "Copy Link");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("href", ctx, i0.ɵɵsanitizeUrl);
} }
function CampaignSupportActionsComponent_Conditional_0_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "a", 7);
    i0.ɵɵtext(1, "View QR Code");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 9);
    i0.ɵɵlistener("click", function CampaignSupportActionsComponent_Conditional_0_Conditional_2_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r4); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.download("qrcode")); });
    i0.ɵɵtext(3, "Download QR Code");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("href", ctx, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r2.downloading());
} }
function CampaignSupportActionsComponent_Conditional_0_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 9);
    i0.ɵɵlistener("click", function CampaignSupportActionsComponent_Conditional_0_Conditional_8_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r5); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.download("poster")); });
    i0.ɵɵtext(1, "Download Poster");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r2.downloading());
} }
function CampaignSupportActionsComponent_Conditional_0_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 8);
    i0.ɵɵlistener("click", function CampaignSupportActionsComponent_Conditional_0_Conditional_9_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r6); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.checkStatus()); });
    i0.ɵɵtext(1, "Check Refresh Status");
    i0.ɵɵelementEnd();
} }
function CampaignSupportActionsComponent_Conditional_0_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 6);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.message());
} }
function CampaignSupportActionsComponent_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 0);
    i0.ɵɵconditionalCreate(1, CampaignSupportActionsComponent_Conditional_0_Conditional_1_Template, 4, 1);
    i0.ɵɵconditionalCreate(2, CampaignSupportActionsComponent_Conditional_0_Conditional_2_Template, 4, 2);
    i0.ɵɵelementStart(3, "a", 1);
    i0.ɵɵelement(4, "i", 2);
    i0.ɵɵtext(5, " Edit");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 3);
    i0.ɵɵlistener("click", function CampaignSupportActionsComponent_Conditional_0_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r1); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.refreshPoster()); });
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(8, CampaignSupportActionsComponent_Conditional_0_Conditional_8_Template, 2, 1, "button", 4);
    i0.ɵɵconditionalCreate(9, CampaignSupportActionsComponent_Conditional_0_Conditional_9_Template, 2, 0, "button", 5);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(10, CampaignSupportActionsComponent_Conditional_0_Conditional_10_Template, 2, 1, "p", 6);
} if (rf & 2) {
    let tmp_2_0;
    let tmp_3_0;
    const record_r7 = ctx;
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_2_0 = ctx_r2.validUrl(record_r7.public_url)) ? 1 : -1, tmp_2_0);
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_3_0 = ctx_r2.validUrl(record_r7.qrcode_url)) ? 2 : -1, tmp_3_0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction3(8, _c0, ctx_r2.context().organization.organization_id, record_r7.record_type, record_r7.record_id));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r2.state() === "confirming" || ctx_r2.state() === "processing" || ctx_r2.state() === "unknown");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.state() === "processing" ? "Refreshing\u2026" : "Refresh Poster");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.validUrl(ctx_r2.poster()) ? 8 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.state() === "unknown" ? 9 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.message() ? 10 : -1);
} }
export class CampaignSupportActionsComponent {
    context = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "context" }] : /* istanbul ignore next */ []));
    campaigns = inject(CampaignService);
    downloads = inject(AssetDownloadService);
    requests = new Subscription();
    job = '';
    state = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []));
    message = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []));
    poster = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "poster" }] : /* istanbul ignore next */ []));
    downloading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "downloading" }] : /* istanbul ignore next */ []));
    constructor() {
        effect(onCleanup => {
            const context = this.context();
            this.requests = new Subscription();
            this.job = '';
            this.state.set('');
            this.message.set('');
            this.poster.set(context.record?.poster_url ?? '');
            this.downloading.set(false);
            onCleanup(() => this.requests.unsubscribe());
        });
    }
    validUrl(value) { return safeDownloadUrl(value ?? ''); }
    async copyLink() {
        const context = this.context();
        const url = this.validUrl(context.record?.public_url);
        if (!url)
            return;
        try {
            await navigator.clipboard.writeText(url);
            if (this.context() === context)
                this.message.set('Link copied.');
        }
        catch {
            if (this.context() === context)
                this.message.set('Unable to copy. Open the public page and copy its address.');
        }
    }
    download(kind) {
        const context = this.context();
        const url = kind === 'poster' ? this.poster() : context.record?.qrcode_url ?? '';
        if (!this.validUrl(url) || this.downloading())
            return;
        this.downloading.set(true);
        this.requests.add(fetchAssetWithFallback(this.downloads, url, {
            isCurrent: () => this.context() === context,
            onFallback: () => this.message.set('The file opened in a new tab. Use your browser to save it.'),
        }).subscribe({
            next: blob => { if (this.context() === context)
                this.downloads.save(blob, kind); },
            error: () => { this.downloading.set(false); this.message.set('Unable to download this file. Retry.'); },
            complete: () => this.downloading.set(false),
        }));
    }
    async refreshPoster() {
        if (['confirming', 'processing', 'unknown'].includes(this.state()))
            return;
        const context = this.context();
        if (!context.record)
            return;
        this.state.set('confirming');
        const confirmed = await confirmAction('Refresh the poster using the latest saved campaign information?');
        if (this.requests.closed || this.context() !== context)
            return;
        if (!confirmed) {
            this.state.set('');
            return;
        }
        this.job = crypto.randomUUID();
        this.state.set('processing');
        this.message.set('Refreshing the poster from the latest saved information…');
        this.requests.add(this.campaigns.refreshPlatformCampaignPoster(context, this.job).subscribe({
            next: job => this.applyJob(job),
            error: () => { this.state.set('unknown'); this.message.set('The request did not return a confirmed result. Check its status before retrying.'); this.checkStatus(); },
        }));
    }
    checkStatus() {
        if (!this.job)
            return;
        this.requests.add(this.campaigns.getPlatformCampaignOperation(this.context(), this.job).subscribe({
            next: job => this.applyJob(job),
            error: () => { this.state.set('unknown'); this.message.set('Unable to confirm the refresh result. Check status again before starting another refresh.'); },
        }));
    }
    applyJob(job) {
        const state = job.state ?? job.result;
        if (state === 'completed') {
            const url = this.validUrl(job.poster_url ?? job.after?.poster_url);
            if (url)
                this.poster.set(url);
            this.state.set('completed');
            this.message.set(job.warning || 'Poster refreshed successfully.');
        }
        else if (state === 'failed') {
            this.state.set('failed');
            this.message.set('Poster refresh failed. The existing poster was preserved. You can retry.');
        }
        else if (state === 'expired') {
            this.state.set('failed');
            this.message.set('The refresh lease expired without publication. You can retry.');
        }
        else {
            this.state.set('unknown');
            this.message.set('The refresh is still processing. Check status again shortly.');
        }
    }
    static ɵfac = function CampaignSupportActionsComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CampaignSupportActionsComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CampaignSupportActionsComponent, selectors: [["app-campaign-support-actions"]], inputs: { context: [1, "context"] }, decls: 1, vars: 1, consts: [["aria-label", "Selected record actions", 1, "platform-page-actions"], ["aria-label", "Edit selected record", 3, "routerLink"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "cssClass", "e-primary", 3, "click", "disabled"], ["ejs-button", "", "type", "button", 3, "disabled"], ["ejs-button", "", "type", "button"], ["role", "status"], ["target", "_blank", "rel", "noopener noreferrer", 3, "href"], ["ejs-button", "", "type", "button", 3, "click"], ["ejs-button", "", "type", "button", 3, "click", "disabled"]], template: function CampaignSupportActionsComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵconditionalCreate(0, CampaignSupportActionsComponent_Conditional_0_Template, 11, 12);
        } if (rf & 2) {
            let tmp_0_0;
            i0.ɵɵconditional((tmp_0_0 = ctx.context().record) ? 0 : -1, tmp_0_0);
        } }, dependencies: [RouterLink, ButtonModule, i1.ButtonComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CampaignSupportActionsComponent, [{
        type: Component,
        args: [{ selector: 'app-campaign-support-actions', imports: [RouterLink, ButtonModule], template: "@if (context().record; as record) {\n  <div class=\"platform-page-actions\" aria-label=\"Selected record actions\">\n    @if (validUrl(record.public_url); as url) {\n      <a [href]=\"url\" target=\"_blank\" rel=\"noopener noreferrer\">View Public Page</a>\n      <button ejs-button type=\"button\" (click)=\"copyLink()\">Copy Link</button>\n    }\n    @if (validUrl(record.qrcode_url); as url) {\n      <a [href]=\"url\" target=\"_blank\" rel=\"noopener noreferrer\">View QR Code</a>\n      <button ejs-button type=\"button\" [disabled]=\"downloading()\" (click)=\"download('qrcode')\">Download QR Code</button>\n    }\n    <a [routerLink]=\"['/operations/campaigns', context().organization.organization_id, record.record_type, record.record_id, 'edit']\" aria-label=\"Edit selected record\"><i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i> Edit</a>\n    <button ejs-button type=\"button\" cssClass=\"e-primary\" [disabled]=\"state() === 'confirming' || state() === 'processing' || state() === 'unknown'\" (click)=\"refreshPoster()\">{{ state() === 'processing' ? 'Refreshing\u2026' : 'Refresh Poster' }}</button>\n    @if (validUrl(poster())) { <button ejs-button type=\"button\" [disabled]=\"downloading()\" (click)=\"download('poster')\">Download Poster</button> }\n    @if (state() === 'unknown') { <button ejs-button type=\"button\" (click)=\"checkStatus()\">Check Refresh Status</button> }\n  </div>\n  @if (message()) { <p role=\"status\">{{ message() }}</p> }\n}\n", styles: ["/* Rendering uses shared platform styles. */\n"] }]
    }], () => [], { context: [{ type: i0.Input, args: [{ isSignal: true, alias: "context", required: true }] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CampaignSupportActionsComponent, { className: "CampaignSupportActionsComponent", filePath: "src/app/features/operations/campaign-support-actions.component.ts", lineNumber: 25 }); })();
