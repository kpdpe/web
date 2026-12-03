import { Component, DestroyRef, effect, inject, signal } from '@angular/core';
import { ReadMoreComponent } from '../../shared/ui/read-more.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { finalize, of, Subject, switchMap, takeUntil } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { SponsorshipService } from '../../shared/sponsorship/sponsorship.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-inputs";
import * as i3 from "@syncfusion/ej2-angular-popups";
import * as i4 from "@angular/forms";
function SponsorComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" - ", ctx_r0.value("campaign"));
} }
function SponsorComponent_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 1);
    i0.ɵɵtext(1, "Loading\u2026");
    i0.ɵɵelementEnd();
} }
function SponsorComponent_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function SponsorComponent_Conditional_8_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 13);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("src", ctx_r0.value("image_url"), i0.ɵɵsanitizeUrl);
} }
function SponsorComponent_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, SponsorComponent_Conditional_8_Conditional_0_Template, 1, 1, "img", 13);
    i0.ɵɵelementStart(1, "h2");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵelement(4, "app-read-more", 14);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵconditional(ctx_r0.value("image_url") ? 0 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.value("tagline"));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("content", ctx_r0.value("description"))("limit", 120)("completeWords", true);
} }
function SponsorComponent_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Open a campaign sponsorship link to download its poster or QR code.");
    i0.ɵɵelementEnd();
} }
function SponsorComponent_Conditional_37_Conditional_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function SponsorComponent_Conditional_37_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 15);
    i0.ɵɵlistener("close", function SponsorComponent_Conditional_37_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.guestDialog.set(false)); });
    i0.ɵɵelementStart(1, "p");
    i0.ɵɵtext(2, "To Track Your Support Effort, Sign Up or Sign In");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4, "Banking Information Is Not Required To Sponsor");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6, "Sign Up / Sign In Before Download To Track My Support");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 16)(8, "button", 17);
    i0.ɵɵlistener("click", function SponsorComponent_Conditional_37_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.authenticate("signin")); });
    i0.ɵɵtext(9, "Sign In");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "button", 17);
    i0.ɵɵlistener("click", function SponsorComponent_Conditional_37_Template_button_click_10_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.authenticate("signup")); });
    i0.ɵɵtext(11, "Sign Up");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "p");
    i0.ɵɵtext(13, "Continue Download Without Tracking My Support");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "button", 18);
    i0.ɵɵlistener("click", function SponsorComponent_Conditional_37_Template_button_click_14_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.continueDownload()); });
    i0.ɵɵtext(15, "Continue Download");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(16, SponsorComponent_Conditional_37_Conditional_16_Template, 2, 1, "p", 2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("isModal", true)("visible", true)("showCloseIcon", true);
    i0.ɵɵadvance(14);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r0.error() ? 16 : -1);
} }
function SponsorComponent_Conditional_38_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function SponsorComponent_Conditional_38_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 19);
    i0.ɵɵlistener("close", function SponsorComponent_Conditional_38_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.noteDialog.set(false)); });
    i0.ɵɵelementStart(1, "form", 20);
    i0.ɵɵlistener("ngSubmit", function SponsorComponent_Conditional_38_Template_form_ngSubmit_1_listener() { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.downloadPersonalized()); });
    i0.ɵɵelementStart(2, "label", 21);
    i0.ɵɵtext(3, "Message (Optional)");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "ejs-textbox", 22);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(5, "button", 23);
    i0.ɵɵtext(6, "Continue");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(7, SponsorComponent_Conditional_38_Conditional_7_Template, 2, 1, "p", 2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("isModal", true)("visible", true)("showCloseIcon", true);
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r0.note);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r0.error() ? 7 : -1);
} }
export class SponsorComponent {
    route = inject(ActivatedRoute);
    router = inject(Router);
    service = inject(SponsorshipService);
    downloads = inject(AssetDownloadService);
    destroyRef = inject(DestroyRef);
    sessions = inject(AuthSessionService);
    cancelDownload = new Subject();
    cancelCampaign = new Subject();
    campaign = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "campaign" }] : /* istanbul ignore next */ []));
    ownerName = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "ownerName" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    guestDialog = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "guestDialog" }] : /* istanbul ignore next */ []));
    noteDialog = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "noteDialog" }] : /* istanbul ignore next */ []));
    note = new FormGroup({ message: new FormControl('', { nonNullable: true }) });
    qrcodeId = '';
    pendingKind = 'poster';
    constructor() {
        effect(() => {
            this.sessions.session();
            this.cancelDownload.next();
            this.noteDialog.set(false);
            this.guestDialog.set(false);
            this.note.reset();
        });
    }
    ngOnInit() {
        this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
            this.cancelDownload.next();
            this.cancelCampaign.next();
            this.qrcodeId = params.get('campaignId')?.trim() || '';
            this.campaign.set(null);
            this.ownerName.set('');
            this.error.set('');
            this.noteDialog.set(false);
            this.guestDialog.set(false);
            this.note.reset();
            if (!this.qrcodeId)
                return;
            this.loading.set(true);
            this.service
                .getSponsorCampaign(this.qrcodeId)
                .pipe(takeUntil(this.cancelCampaign), takeUntilDestroyed(this.destroyRef), finalize(() => this.loading.set(false)))
                .subscribe({
                next: (response) => {
                    const open = this.findCampaign(response['open_campaigns']);
                    const individual = this.findCampaign(response['individual_campaigns']);
                    this.campaign.set(individual || open);
                    this.ownerName.set(String(individual ? response['owner_name'] || '' : response['organization'] || '').trim());
                    if (!this.campaign())
                        this.error.set('This campaign is unavailable.');
                },
                error: () => this.error.set('Unable to load this campaign. Please try again.'),
            });
        });
    }
    value(key) {
        return String(this.campaign()?.[key] || '').trim();
    }
    requestDownload(kind) {
        if (!this.campaign() || this.busy())
            return;
        this.pendingKind = kind;
        this.error.set('');
        if (!this.sessions.isAuthenticated()) {
            this.guestDialog.set(true);
            return;
        }
        if (!['individual', 'user'].includes(this.sessions.session()?.accountType.toLowerCase() || '')) {
            this.error.set('Sign in to an individual account to track sponsorship.');
            return;
        }
        if (kind === 'qrcode') {
            this.downloadPersonalized(kind);
            return;
        }
        this.busy.set(true);
        this.note.reset();
        this.service
            .getPersonalNote(this.qrcodeId)
            .pipe(takeUntil(this.cancelDownload), takeUntilDestroyed(this.destroyRef), finalize(() => this.busy.set(false)))
            .subscribe({
            next: (response) => {
                this.note.controls.message.setValue(response?.message || '');
                this.noteDialog.set(true);
            },
            error: () => {
                this.error.set('Unable to load your previous personal note. You can enter a new note.');
                this.noteDialog.set(true);
            },
        });
    }
    continueDownload() {
        if (this.busy())
            return;
        const kind = this.pendingKind;
        this.saveDownload(of(this.value(kind === 'poster' ? 'poster_url' : 'qrcode_url')), kind);
    }
    downloadPersonalized(kind = 'poster') {
        if (this.busy() || !this.campaign())
            return;
        this.saveDownload(this.service.downloadSponsorCampaign(this.qrcodeId, kind, this.note.controls.message.value), kind);
    }
    authenticate(kind) {
        void this.router.navigate([kind === 'signin' ? '/auth/login' : '/signup'], {
            queryParams: { returnUrl: this.router.url },
        });
    }
    saveDownload(request, kind) {
        this.busy.set(true);
        this.error.set('');
        const accountId = this.sessions.session()?.accountId;
        const qrcodeId = this.qrcodeId;
        request
            .pipe(switchMap((response) => {
            const data = response;
            const url = typeof response === 'string'
                ? response
                : data?.['url'] || data?.['qrcode_url'] || data?.['poster_url'];
            return this.downloads.fetchBlob(String(url || '').trim());
        }), takeUntil(this.cancelDownload), takeUntilDestroyed(this.destroyRef), finalize(() => this.busy.set(false)))
            .subscribe({
            next: (blob) => {
                if (accountId !== this.sessions.session()?.accountId || qrcodeId !== this.qrcodeId)
                    return;
                this.downloads.save(blob, kind);
                this.guestDialog.set(false);
                this.noteDialog.set(false);
                this.note.reset();
            },
            error: () => this.error.set('Unable to download. Please try again. Your personal note has been kept.'),
        });
    }
    findCampaign(value) {
        return Array.isArray(value)
            ? value.find((row) => String(row?.qrcode_id || '').trim() === this.qrcodeId) || null
            : null;
    }
    static ɵfac = function SponsorComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SponsorComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SponsorComponent, selectors: [["app-sponsor"]], decls: 39, vars: 10, consts: [[1, "sponsor-page"], ["role", "status"], ["role", "alert"], [1, "sponsor-layout"], [1, "sponsor-card"], [1, "download-options"], ["src", "/assets/home-page-configuration/download-poster-ftr.png", "alt", "Poster Download"], ["ejs-button", "", "cssClass", "e-primary", 3, "click", "disabled"], ["src", "/assets/home-page-configuration/download-qr-code.png", "alt", "QR Code Download"], [1, "learn-more"], ["routerLink", "/feature/donationandpromotion/donorposter"], ["header", "Track Sponsorship Support?", "width", "700px", 3, "isModal", "visible", "showCloseIcon"], ["header", "Add Personal Note To Poster", "width", "500px", 3, "isModal", "visible", "showCloseIcon"], ["alt", "Campaign", 1, "campaign-image", 3, "src"], [3, "content", "limit", "completeWords"], ["header", "Track Sponsorship Support?", "width", "700px", 3, "close", "isModal", "visible", "showCloseIcon"], [1, "dialog-actions"], ["ejs-button", "", 3, "click"], ["ejs-button", "", 3, "click", "disabled"], ["header", "Add Personal Note To Poster", "width", "500px", 3, "close", "isModal", "visible", "showCloseIcon"], [3, "ngSubmit", "formGroup"], ["for", "sponsor-note"], ["id", "sponsor-note", "formControlName", "message", "placeholder", "Enter personal note to display on poster ( Max 40 Characters)", 3, "multiline"], ["ejs-button", "", "type", "submit", 3, "disabled"]], template: function SponsorComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main", 0)(1, "h1");
            i0.ɵɵtext(2);
            i0.ɵɵconditionalCreate(3, SponsorComponent_Conditional_3_Template, 2, 1, "span");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(4, SponsorComponent_Conditional_4_Template, 2, 0, "p", 1);
            i0.ɵɵconditionalCreate(5, SponsorComponent_Conditional_5_Template, 2, 1, "p", 2);
            i0.ɵɵelementStart(6, "div", 3)(7, "section", 4);
            i0.ɵɵconditionalCreate(8, SponsorComponent_Conditional_8_Template, 5, 5)(9, SponsorComponent_Conditional_9_Template, 2, 0, "p");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "section", 4)(11, "h2");
            i0.ɵɵtext(12, "Sponsorship is a great way to engage your community");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "p");
            i0.ɵɵtext(14, " Sponsorship expands the fundraising reach and increases awareness about causes that you support. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "div", 5)(16, "article");
            i0.ɵɵelement(17, "img", 6);
            i0.ɵɵelementStart(18, "h3");
            i0.ɵɵtext(19, "Poster Download");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(20, "p");
            i0.ɵɵtext(21, " It will enable you to download a ready to print Scan To Donate poster to display in spaces and places where you have influence(Breakroom-Waiting room-Anywhere!) ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(22, "button", 7);
            i0.ɵɵlistener("click", function SponsorComponent_Template_button_click_22_listener() { return ctx.requestDownload("poster"); });
            i0.ɵɵtext(23, " Download Poster ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(24, "article");
            i0.ɵɵelement(25, "img", 8);
            i0.ɵɵelementStart(26, "h3");
            i0.ɵɵtext(27, "QR Code Download");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(28, "p");
            i0.ɵɵtext(29, "It will enable you to create Scan To Donate experiences Anywhere!!!");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "button", 7);
            i0.ɵɵlistener("click", function SponsorComponent_Template_button_click_30_listener() { return ctx.requestDownload("qrcode"); });
            i0.ɵɵtext(31, " Download QR Code ");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(32, "div", 9)(33, "strong");
            i0.ɵɵtext(34, "Learn More:");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(35, "a", 10);
            i0.ɵɵtext(36, "Take a Tour");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵconditionalCreate(37, SponsorComponent_Conditional_37_Template, 17, 5, "ejs-dialog", 11);
            i0.ɵɵconditionalCreate(38, SponsorComponent_Conditional_38_Template, 8, 7, "ejs-dialog", 12);
        } if (rf & 2) {
            i0.ɵɵattribute("aria-busy", ctx.busy() || ctx.loading());
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1(" ", ctx.ownerName() || "Sponsor", " ");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.value("campaign") ? 3 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.busy() || ctx.loading() ? 4 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.error() ? 5 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.campaign() ? 8 : !ctx.loading() ? 9 : -1);
            i0.ɵɵadvance(14);
            i0.ɵɵproperty("disabled", ctx.busy() || !ctx.campaign());
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("disabled", ctx.busy() || !ctx.campaign());
            i0.ɵɵadvance(7);
            i0.ɵɵconditional(ctx.guestDialog() ? 37 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.noteDialog() ? 38 : -1);
        } }, dependencies: [ReadMoreComponent,
            ButtonModule, i1.ButtonComponent, TextBoxModule, i2.TextBoxComponent, DialogModule, i3.DialogComponent, ReactiveFormsModule, i4.ɵNgNoValidate, i4.NgControlStatus, i4.NgControlStatusGroup, i4.FormGroupDirective, i4.FormControlName, RouterLink], styles: ["[_nghost-%COMP%] {\n  display: block;\n  background: #f5f9ff;\n}\n.sponsor-page[_ngcontent-%COMP%] {\n  max-width: 1300px;\n  margin: auto;\n  padding: 3rem 1rem;\n  color: #0f0e5b;\n}\nh1[_ngcontent-%COMP%] {\n  font-size: 32px;\n  overflow-wrap: anywhere;\n}\nh2[_ngcontent-%COMP%] {\n  font-size: 24px;\n}\np[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #404353;\n}\n.sponsor-layout[_ngcontent-%COMP%], \n.download-options[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 1rem;\n}\n.sponsor-card[_ngcontent-%COMP%] {\n  padding: 1rem;\n  border: 1px solid #ddd;\n  border-radius: 6px;\n  background: white;\n}\n.campaign-image[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 200px;\n  object-fit: cover;\n  border-radius: 6px;\n}\n.download-options[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  border: 1px solid #ddd;\n  border-radius: 6px;\n  padding: 0.75rem;\n}\n.download-options[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  object-fit: contain;\n  height: 150px;\n}\n.download-options[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  margin-top: auto;\n  white-space: normal;\n}\n.learn-more[_ngcontent-%COMP%] {\n  margin-top: 1rem;\n  padding: 1rem;\n  background: #dbeaed;\n  display: flex;\n  justify-content: space-between;\n}\n.dialog-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n}\nform[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  margin-top: 1rem;\n}\n@media (max-width: 760px) {\n  .sponsor-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 420px) {\n  .download-options[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SponsorComponent, [{
        type: Component,
        args: [{ selector: 'app-sponsor', imports: [
                    ReadMoreComponent,
                    ButtonModule,
                    TextBoxModule,
                    DialogModule,
                    ReactiveFormsModule,
                    RouterLink,
                ], template: "<main class=\"sponsor-page\" [attr.aria-busy]=\"busy() || loading()\">\n  <h1>\n    {{ ownerName() || 'Sponsor' }}\n    @if (value('campaign')) {\n      <span> - {{ value('campaign') }}</span>\n    }\n  </h1>\n  @if (busy() || loading()) {\n    <p role=\"status\">Loading\u2026</p>\n  }\n  @if (error()) {\n    <p role=\"alert\">{{ error() }}</p>\n  }\n  <div class=\"sponsor-layout\">\n    <section class=\"sponsor-card\">\n      @if (campaign()) {\n        @if (value('image_url')) {\n          <img class=\"campaign-image\" [src]=\"value('image_url')\" alt=\"Campaign\" />\n        }\n        <h2>{{ value('tagline') }}</h2>\n        <p><app-read-more [content]=\"value('description')\" [limit]=\"120\" [completeWords]=\"true\" /></p>\n      } @else if (!loading()) {\n        <p>Open a campaign sponsorship link to download its poster or QR code.</p>\n      }\n    </section>\n    <section class=\"sponsor-card\">\n      <h2>Sponsorship is a great way to engage your community</h2>\n      <p>\n        Sponsorship expands the fundraising reach and increases awareness about causes that you\n        support.\n      </p>\n      <div class=\"download-options\">\n        <article>\n          <img\n            src=\"/assets/home-page-configuration/download-poster-ftr.png\"\n            alt=\"Poster Download\"\n          />\n          <h3>Poster Download</h3>\n          <p>\n            It will enable you to download a ready to print Scan To Donate poster to display in\n            spaces and places where you have influence(Breakroom-Waiting room-Anywhere!)\n          </p>\n          <button\n            ejs-button\n            cssClass=\"e-primary\"\n            [disabled]=\"busy() || !campaign()\"\n            (click)=\"requestDownload('poster')\"\n          >\n            Download Poster\n          </button>\n        </article>\n        <article>\n          <img src=\"/assets/home-page-configuration/download-qr-code.png\" alt=\"QR Code Download\" />\n          <h3>QR Code Download</h3>\n          <p>It will enable you to create Scan To Donate experiences Anywhere!!!</p>\n          <button\n            ejs-button\n            cssClass=\"e-primary\"\n            [disabled]=\"busy() || !campaign()\"\n            (click)=\"requestDownload('qrcode')\"\n          >\n            Download QR Code\n          </button>\n        </article>\n      </div>\n      <div class=\"learn-more\">\n        <strong>Learn More:</strong>\n        <a routerLink=\"/feature/donationandpromotion/donorposter\">Take a Tour</a>\n      </div>\n    </section>\n  </div>\n</main>\n@if (guestDialog()) {\n  <ejs-dialog\n    header=\"Track Sponsorship Support?\"\n    width=\"700px\"\n    [isModal]=\"true\"\n    [visible]=\"true\"\n    [showCloseIcon]=\"true\"\n    (close)=\"guestDialog.set(false)\"\n  >\n    <p>To Track Your Support Effort, Sign Up or Sign In</p>\n    <p>Banking Information Is Not Required To Sponsor</p>\n    <p>Sign Up / Sign In Before Download To Track My Support</p>\n    <div class=\"dialog-actions\">\n      <button ejs-button (click)=\"authenticate('signin')\">Sign In</button>\n      <button ejs-button (click)=\"authenticate('signup')\">Sign Up</button>\n    </div>\n    <p>Continue Download Without Tracking My Support</p>\n    <button ejs-button [disabled]=\"busy()\" (click)=\"continueDownload()\">Continue Download</button>\n    @if (error()) {\n      <p role=\"alert\">{{ error() }}</p>\n    }\n  </ejs-dialog>\n}\n@if (noteDialog()) {\n  <ejs-dialog\n    header=\"Add Personal Note To Poster\"\n    width=\"500px\"\n    [isModal]=\"true\"\n    [visible]=\"true\"\n    [showCloseIcon]=\"true\"\n    (close)=\"noteDialog.set(false)\"\n  >\n    <form [formGroup]=\"note\" (ngSubmit)=\"downloadPersonalized()\">\n      <label for=\"sponsor-note\">Message (Optional)</label>\n      <ejs-textbox\n        id=\"sponsor-note\"\n        formControlName=\"message\"\n        [multiline]=\"true\"\n        placeholder=\"Enter personal note to display on poster ( Max 40 Characters)\"\n      ></ejs-textbox>\n      <button ejs-button type=\"submit\" [disabled]=\"busy()\">Continue</button>\n    </form>\n    @if (error()) {\n      <p role=\"alert\">{{ error() }}</p>\n    }\n  </ejs-dialog>\n}\n", styles: [":host {\n  display: block;\n  background: #f5f9ff;\n}\n.sponsor-page {\n  max-width: 1300px;\n  margin: auto;\n  padding: 3rem 1rem;\n  color: #0f0e5b;\n}\nh1 {\n  font-size: 32px;\n  overflow-wrap: anywhere;\n}\nh2 {\n  font-size: 24px;\n}\np {\n  font-size: 14px;\n  color: #404353;\n}\n.sponsor-layout,\n.download-options {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 1rem;\n}\n.sponsor-card {\n  padding: 1rem;\n  border: 1px solid #ddd;\n  border-radius: 6px;\n  background: white;\n}\n.campaign-image {\n  width: 100%;\n  height: 200px;\n  object-fit: cover;\n  border-radius: 6px;\n}\n.download-options article {\n  display: flex;\n  flex-direction: column;\n  border: 1px solid #ddd;\n  border-radius: 6px;\n  padding: 0.75rem;\n}\n.download-options img {\n  width: 100%;\n  object-fit: contain;\n  height: 150px;\n}\n.download-options button {\n  margin-top: auto;\n  white-space: normal;\n}\n.learn-more {\n  margin-top: 1rem;\n  padding: 1rem;\n  background: #dbeaed;\n  display: flex;\n  justify-content: space-between;\n}\n.dialog-actions {\n  display: flex;\n  gap: 1rem;\n}\nform button {\n  margin-top: 1rem;\n}\n@media (max-width: 760px) {\n  .sponsor-layout {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 420px) {\n  .download-options {\n    grid-template-columns: 1fr;\n  }\n}\n"] }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SponsorComponent, { className: "SponsorComponent", filePath: "src/app/features/sponsor/sponsor.component.ts", lineNumber: 27 }); })();
