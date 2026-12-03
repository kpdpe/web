import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, combineLatest, finalize, of, startWith, Subject, switchMap, takeUntil, } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { appEnvironment } from '../../core/config/app-environment';
import { IndividualService } from './individual.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@angular/forms";
import * as i3 from "@syncfusion/ej2-angular-inputs";
import * as i4 from "@syncfusion/ej2-angular-popups";
const _c0 = () => ({ "aria-label": "Member Name" });
const _c1 = () => ({ "aria-label": "Member Message" });
const _c2 = () => ({ "aria-label": "Horizontal position" });
const _c3 = () => ({ "aria-label": "Vertical position" });
const _c4 = () => ({ "aria-label": "Zoom" });
function IndividualTeamInviteComponent_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1, "Loading\u2026");
    i0.ɵɵelementEnd();
} }
function IndividualTeamInviteComponent_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 3);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function IndividualTeamInviteComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 5);
    i0.ɵɵlistener("click", function IndividualTeamInviteComponent_Conditional_3_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.retry()); });
    i0.ɵɵtext(1, "Retry");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "a", 6);
    i0.ɵɵtext(3, "Go Back");
    i0.ɵɵelementEnd();
} }
function IndividualTeamInviteComponent_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1, "You have joined the team successfully.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "a", 7);
    i0.ɵɵtext(3, "Go to Team");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("href", ctx_r0.joinedUrl(), i0.ɵɵsanitizeUrl);
} }
function IndividualTeamInviteComponent_Conditional_5_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 9);
} if (rf & 2) {
    const info_r4 = i0.ɵɵnextContext();
    i0.ɵɵproperty("src", info_r4["organization_logo"], i0.ɵɵsanitizeUrl);
} }
function IndividualTeamInviteComponent_Conditional_5_Conditional_17_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Profile Image");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "app-file-picker", 18, 0);
    i0.ɵɵlistener("selected", function IndividualTeamInviteComponent_Conditional_5_Conditional_17_Template_app_file_picker_selected_2_listener($event) { i0.ɵɵrestoreView(_r5); const picker_r6 = i0.ɵɵreference(3); const ctx_r0 = i0.ɵɵnextContext(2); ctx_r0.selectImage($event); return i0.ɵɵresetView(picker_r6.clear()); });
    i0.ɵɵelementEnd();
} }
function IndividualTeamInviteComponent_Conditional_5_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 11);
    i0.ɵɵelement(1, "img", 19);
    i0.ɵɵelementStart(2, "button", 20);
    i0.ɵɵlistener("keydown", function IndividualTeamInviteComponent_Conditional_5_Conditional_18_Template_button_keydown_2_listener($event) { return $event.stopPropagation(); })("click", function IndividualTeamInviteComponent_Conditional_5_Conditional_18_Template_button_click_2_listener($event) { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(2); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r0.removeImage()); });
    i0.ɵɵelement(3, "i", 21);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", ctx_r0.preview(), i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy());
} }
function IndividualTeamInviteComponent_Conditional_5_Conditional_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 14);
    i0.ɵɵtext(1, "Name is required.");
    i0.ɵɵelementEnd();
} }
function IndividualTeamInviteComponent_Conditional_5_Conditional_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 14);
    i0.ɵɵtext(1, "Message is required.");
    i0.ɵɵelementEnd();
} }
function IndividualTeamInviteComponent_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 8);
    i0.ɵɵconditionalCreate(1, IndividualTeamInviteComponent_Conditional_5_Conditional_1_Template, 1, 1, "img", 9);
    i0.ɵɵelementStart(2, "h2");
    i0.ɵɵtext(3, "Join Team Fundraiser");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "p");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "p");
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "p");
    i0.ɵɵtext(13, " Once you join, you\u2019ll receive a confirmation email with details on how your fundraising efforts will be tracked and recognized. ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "form", 10);
    i0.ɵɵlistener("ngSubmit", function IndividualTeamInviteComponent_Conditional_5_Template_form_ngSubmit_14_listener() { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.accept()); });
    i0.ɵɵelementStart(15, "p");
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(17, IndividualTeamInviteComponent_Conditional_5_Conditional_17_Template, 4, 0);
    i0.ɵɵconditionalCreate(18, IndividualTeamInviteComponent_Conditional_5_Conditional_18_Template, 4, 2, "div", 11);
    i0.ɵɵelementStart(19, "label", 12);
    i0.ɵɵtext(20, "Member Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(21, "ejs-textbox", 13);
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(22, IndividualTeamInviteComponent_Conditional_5_Conditional_22_Template, 2, 0, "p", 14);
    i0.ɵɵelementStart(23, "label", 15);
    i0.ɵɵtext(24, "Member Message");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(25, "ejs-textbox", 16);
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(26, IndividualTeamInviteComponent_Conditional_5_Conditional_26_Template, 2, 0, "p", 14);
    i0.ɵɵelementStart(27, "button", 17);
    i0.ɵɵtext(28, " Accept Invitation ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const info_r4 = ctx;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵconditional(info_r4["organization_logo"] ? 1 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("Campaign: ", info_r4["team"].campaign_name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Team: ", info_r4["team"].name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("Team Captain: ", info_r4["team"].captain_name, " (", info_r4["team"].captain_email, ")");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Thank you for joining the ", info_r4["organization_display_name"], " Team Fundraiser!");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("formGroup", ctx_r0.form);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Invitation for ", ctx_r0.form.controls.email.value);
    i0.ɵɵadvance();
    i0.ɵɵconditional(!ctx_r0.busy() ? 17 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.preview() ? 18 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("readonly", ctx_r0.busy())("htmlAttributes", i0.ɵɵpureFunction0(17, _c0));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.form.controls.name.touched && ctx_r0.form.controls.name.invalid ? 22 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("readonly", ctx_r0.busy())("htmlAttributes", i0.ɵɵpureFunction0(18, _c1));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.form.controls.message.touched && ctx_r0.form.controls.message.invalid ? 26 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy() || ctx_r0.cropping() || ctx_r0.imageLoading());
} }
function IndividualTeamInviteComponent_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 4);
    i0.ɵɵelement(1, "img", 22);
    i0.ɵɵelementStart(2, "label", 23);
    i0.ɵɵtext(3, "Horizontal position");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "ejs-numerictextbox", 24);
    i0.ɵɵlistener("change", function IndividualTeamInviteComponent_Conditional_6_Template_ejs_numerictextbox_change_4_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); ctx_r0.cropX = $event.value ?? 50; return i0.ɵɵresetView(ctx_r0.updateCrop()); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "label", 25);
    i0.ɵɵtext(6, "Vertical position");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "ejs-numerictextbox", 26);
    i0.ɵɵlistener("change", function IndividualTeamInviteComponent_Conditional_6_Template_ejs_numerictextbox_change_7_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); ctx_r0.cropY = $event.value ?? 50; return i0.ɵɵresetView(ctx_r0.updateCrop()); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "label", 27);
    i0.ɵɵtext(9, "Zoom");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "ejs-numerictextbox", 28);
    i0.ɵɵlistener("change", function IndividualTeamInviteComponent_Conditional_6_Template_ejs_numerictextbox_change_10_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); ctx_r0.cropZoom = $event.value ?? 1; return i0.ɵɵresetView(ctx_r0.updateCrop()); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div", 29)(12, "button", 30);
    i0.ɵɵlistener("click", function IndividualTeamInviteComponent_Conditional_6_Template_button_click_12_listener() { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.confirmCrop()); });
    i0.ɵɵtext(13, " Crop ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "button", 5);
    i0.ɵɵlistener("click", function IndividualTeamInviteComponent_Conditional_6_Template_button_click_14_listener() { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.cancelCrop()); });
    i0.ɵɵtext(15, "Cancel");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("visible", true)("isModal", true)("closeOnEscape", false);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", ctx_r0.cropPreview(), i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(18, _c2))("min", 0)("max", 100)("value", ctx_r0.cropX);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(19, _c3))("min", 0)("max", 100)("value", ctx_r0.cropY);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(20, _c4))("min", 1)("max", 4)("step", 0.1)("value", ctx_r0.cropZoom);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", !ctx_r0.cropPreview());
} }
export class IndividualTeamInviteComponent {
    route = inject(ActivatedRoute);
    individual = inject(IndividualService);
    destroyRef = inject(DestroyRef);
    cancelAction = new Subject();
    reload = new Subject();
    imageVersion = 0;
    image;
    form = new FormBuilder().nonNullable.group({
        email: ['', [Validators.required, Validators.email]],
        name: ['', [Validators.required, Validators.pattern(/\S/)]],
        message: ['', [Validators.required, Validators.pattern(/\S/)]],
        profile_image: [''],
    });
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    teamInfo = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "teamInfo" }] : /* istanbul ignore next */ []));
    joinedUrl = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "joinedUrl" }] : /* istanbul ignore next */ []));
    preview = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "preview" }] : /* istanbul ignore next */ []));
    cropPreview = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "cropPreview" }] : /* istanbul ignore next */ []));
    cropping = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "cropping" }] : /* istanbul ignore next */ []));
    imageLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "imageLoading" }] : /* istanbul ignore next */ []));
    cropX = 50;
    cropY = 50;
    cropZoom = 1;
    campaignId = '';
    teamId = '';
    ngOnInit() {
        this.destroyRef.onDestroy(() => this.imageVersion++);
        combineLatest([this.route.queryParamMap, this.reload.pipe(startWith(undefined))])
            .pipe(switchMap(([params]) => {
            this.cancelAction.next();
            this.removeImage();
            this.form.reset({ email: params.get('email')?.trim() ?? '' });
            this.campaignId = params.get('campaignid')?.trim() ?? '';
            this.teamId = params.get('teamid')?.trim() ?? '';
            this.teamInfo.set(null);
            this.joinedUrl.set('');
            this.error.set('');
            if (!this.campaignId || !this.teamId || this.form.controls.email.invalid) {
                this.error.set('This invitation is missing a valid email, campaign, or team ID.');
                return of(null);
            }
            this.loading.set(true);
            return this.individual.getCampaignTeamDashboardInfo(this.campaignId, this.teamId).pipe(catchError(() => {
                this.error.set('Unable to load this invitation. Please reopen the invitation link to retry.');
                return of(null);
            }), finalize(() => this.loading.set(false)));
        }), takeUntilDestroyed(this.destroyRef))
            .subscribe((info) => {
            const team = info?.['team'];
            if (!team ||
                team['team_id'] !== this.teamId ||
                team['campaign_id'] !== this.campaignId ||
                typeof team['account_id'] !== 'string' ||
                !team['account_id'].trim()) {
                if (!this.error())
                    this.error.set('This invitation has no valid team information.');
                return;
            }
            this.teamInfo.set(info);
        });
    }
    retry() {
        this.reload.next();
    }
    accept() {
        this.form.markAllAsTouched();
        if (this.form.invalid ||
            !this.teamInfo() ||
            this.busy() ||
            this.loading() ||
            this.cropping() ||
            this.imageLoading() ||
            this.joinedUrl())
            return;
        const values = this.form.getRawValue();
        this.busy.set(true);
        this.error.set('');
        this.individual
            .addCampaignTeamMember(this.campaignId, this.teamId, {
            email: values.email.trim(),
            name: values.name.trim(),
            message: values.message.trim(),
            profile_image: values.profile_image,
        })
            .pipe(takeUntil(this.cancelAction), takeUntilDestroyed(this.destroyRef), finalize(() => this.busy.set(false)))
            .subscribe({
            next: (response) => {
                if (typeof response?.['team_member_id'] !== 'string' ||
                    !response['team_member_id'].trim()) {
                    this.error.set('The server did not confirm membership. Please retry.');
                    return;
                }
                const team = this.teamInfo()['team'];
                const url = new URL('/team', appEnvironment.campaignSiteUrl);
                url.search = new URLSearchParams({
                    teamid: team.team_id,
                    qrcode_id: team.campaign_id,
                    organizationid: team.account_id,
                    memberid: String(response['team_member_id']),
                }).toString();
                this.joinedUrl.set(url.href);
                this.navigateToTeam(url.href);
            },
            error: () => this.error.set('Unable to accept the invitation. Your entries are retained; please retry.'),
        });
    }
    navigateToTeam(url) {
        window.location.assign(url);
    }
    selectImage(file) {
        if (this.busy() || this.joinedUrl())
            return;
        this.cancelCrop();
        const version = ++this.imageVersion;
        if (!/\.(jpe?g|bmp|gif|png)$/i.test(file.name)) {
            this.error.set('Select a JPG, BMP, GIF, or PNG image.');
            return;
        }
        this.imageLoading.set(true);
        const reader = new FileReader();
        const fail = () => {
            if (version !== this.imageVersion)
                return;
            this.imageLoading.set(false);
            this.error.set('Unable to read this image. Please select another image.');
        };
        reader.onerror = fail;
        reader.onload = () => {
            if (version !== this.imageVersion)
                return;
            const image = new Image();
            image.onerror = fail;
            image.onload = () => {
                if (version !== this.imageVersion)
                    return;
                this.imageLoading.set(false);
                if (Math.min(image.naturalWidth, image.naturalHeight) < 200) {
                    this.error.set('Select an image at least 200 × 200 pixels.');
                    return;
                }
                this.image = image;
                this.cropX = this.cropY = 50;
                this.cropZoom = 1;
                this.error.set('');
                this.cropping.set(true);
                this.updateCrop();
            };
            image.src = String(reader.result);
        };
        reader.readAsDataURL(file);
    }
    updateCrop() {
        if (!this.image)
            return;
        const size = Math.min(this.image.naturalWidth, this.image.naturalHeight) / Math.max(1, this.cropZoom || 1);
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 200;
        const context = canvas.getContext('2d');
        if (!context)
            return;
        context.fillStyle = '#fff';
        context.fillRect(0, 0, 200, 200);
        context.beginPath();
        context.arc(100, 100, 100, 0, Math.PI * 2);
        context.clip();
        context.drawImage(this.image, ((this.image.naturalWidth - size) * Math.min(100, Math.max(0, this.cropX || 0))) / 100, ((this.image.naturalHeight - size) * Math.min(100, Math.max(0, this.cropY || 0))) / 100, size, size, 0, 0, 200, 200);
        this.cropPreview.set(canvas.toDataURL('image/jpeg'));
    }
    confirmCrop() {
        if (!this.cropPreview())
            return;
        this.preview.set(this.cropPreview());
        this.form.controls.profile_image.setValue(this.cropPreview().split(',')[1]);
        this.cancelCrop();
    }
    cancelCrop() {
        this.imageVersion++;
        this.imageLoading.set(false);
        this.cropping.set(false);
        this.cropPreview.set('');
        this.image = undefined;
    }
    removeImage() {
        this.cancelCrop();
        this.preview.set('');
        this.form.controls.profile_image.setValue('');
    }
    static ɵfac = function IndividualTeamInviteComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || IndividualTeamInviteComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IndividualTeamInviteComponent, selectors: [["app-individual-team-invite"]], decls: 7, vars: 5, consts: [["picker", ""], ["title", "Team", "titleLight", "Invitation", "active", "sponsortracking", "heroImage", "/assets/individual-dashboard/donwload-QR.png"], ["role", "status"], ["role", "alert"], ["header", "Crop Profile Image", "width", "440px", 3, "visible", "isModal", "closeOnEscape"], ["ejs-button", "", "type", "button", 3, "click"], ["ejs-button", "", "routerLink", "/dashboard", 1, "ga-back-button"], ["ejs-button", "", 3, "href"], [1, "invitation-details"], ["alt", "Organization logo", 1, "organization-logo", 3, "src"], [1, "individual-form-panel", 3, "ngSubmit", "formGroup"], [1, "platform-image-control"], ["for", "invitation-name"], ["id", "invitation-name", "formControlName", "name", 3, "readonly", "htmlAttributes"], [1, "e-error"], ["for", "invitation-message"], ["id", "invitation-message", "formControlName", "message", 3, "readonly", "htmlAttributes"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", 3, "disabled"], ["accept", ".jpg,.jpeg,.bmp,.gif,.png", 3, "selected"], ["alt", "Cropped profile image", 1, "profile-preview", 3, "src"], ["title", "Delete image", "aria-label", "Delete image", "ejs-button", "", "type", "button", 1, "platform-image-delete", 3, "keydown", "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], ["alt", "Profile crop preview", 1, "profile-preview", 3, "src"], ["for", "crop-x"], ["id", "crop-x", 3, "change", "htmlAttributes", "min", "max", "value"], ["for", "crop-y"], ["id", "crop-y", 3, "change", "htmlAttributes", "min", "max", "value"], ["for", "crop-zoom"], ["id", "crop-zoom", 3, "change", "htmlAttributes", "min", "max", "step", "value"], [1, "crop-actions"], ["ejs-button", "", "type", "button", 3, "click", "disabled"]], template: function IndividualTeamInviteComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "app-individual-feature-shell", 1);
            i0.ɵɵconditionalCreate(1, IndividualTeamInviteComponent_Conditional_1_Template, 2, 0, "p", 2);
            i0.ɵɵconditionalCreate(2, IndividualTeamInviteComponent_Conditional_2_Template, 2, 1, "p", 3);
            i0.ɵɵconditionalCreate(3, IndividualTeamInviteComponent_Conditional_3_Template, 4, 0);
            i0.ɵɵconditionalCreate(4, IndividualTeamInviteComponent_Conditional_4_Template, 4, 1)(5, IndividualTeamInviteComponent_Conditional_5_Template, 29, 19);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(6, IndividualTeamInviteComponent_Conditional_6_Template, 16, 21, "ejs-dialog", 4);
        } if (rf & 2) {
            let tmp_3_0;
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.loading() || ctx.imageLoading() ? 1 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.error() ? 2 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(!ctx.loading() && !ctx.teamInfo() ? 3 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.joinedUrl() ? 4 : (tmp_3_0 = ctx.teamInfo()) ? 5 : -1, tmp_3_0);
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.cropping() ? 6 : -1);
        } }, dependencies: [ButtonModule, i1.ButtonComponent, IndividualFeatureShellComponent,
            ReactiveFormsModule, i2.ɵNgNoValidate, i2.NgControlStatus, i2.NgControlStatusGroup, i2.FormGroupDirective, i2.FormControlName, TextBoxModule, i3.TextBoxComponent, NumericTextBoxModule, i3.NumericTextBoxComponent, DialogModule, i4.DialogComponent, FilePickerComponent,
            RouterLink], styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n.individual-form-panel[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 12px;\n  max-width: 680px;\n}\n.invitation-details[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n.organization-logo[_ngcontent-%COMP%] {\n  max-width: 160px;\n  max-height: 100px;\n  object-fit: contain;\n}\n.profile-preview[_ngcontent-%COMP%] {\n  display: block;\n  width: 200px;\n  height: 200px;\n  border-radius: 50%;\n  max-width: 100%;\n  object-fit: cover;\n  margin: 12px auto;\n}\n.crop-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-top: 20px;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IndividualTeamInviteComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-team-invite', imports: [
                    ButtonModule,
                    IndividualFeatureShellComponent,
                    ReactiveFormsModule,
                    TextBoxModule,
                    NumericTextBoxModule,
                    DialogModule,
                    FilePickerComponent,
                    RouterLink,
                ], template: "<app-individual-feature-shell\n  title=\"Team\"\n  titleLight=\"Invitation\"\n  active=\"sponsortracking\"\n  heroImage=\"/assets/individual-dashboard/donwload-QR.png\"\n>\n  @if (loading() || imageLoading()) {\n    <p role=\"status\">Loading\u2026</p>\n  }\n  @if (error()) {\n    <p role=\"alert\">{{ error() }}</p>\n  }\n  @if (!loading() && !teamInfo()) {\n    <button ejs-button type=\"button\" (click)=\"retry()\">Retry</button>\n    <a ejs-button class=\"ga-back-button\" routerLink=\"/dashboard\">Go Back</a>\n  }\n  @if (joinedUrl()) {\n    <p role=\"status\">You have joined the team successfully.</p>\n    <a ejs-button [href]=\"joinedUrl()\">Go to Team</a>\n  } @else if (teamInfo(); as info) {\n    <section class=\"invitation-details\">\n      @if (info['organization_logo']) {\n        <img class=\"organization-logo\" [src]=\"info['organization_logo']\" alt=\"Organization logo\" />\n      }\n      <h2>Join Team Fundraiser</h2>\n      <p>Campaign: {{ info['team'].campaign_name }}</p>\n      <p>Team: {{ info['team'].name }}</p>\n      <p>Team Captain: {{ info['team'].captain_name }} ({{ info['team'].captain_email }})</p>\n      <p>Thank you for joining the {{ info['organization_display_name'] }} Team Fundraiser!</p>\n      <p>\n        Once you join, you\u2019ll receive a confirmation email with details on how your fundraising\n        efforts will be tracked and recognized.\n      </p>\n    </section>\n    <form class=\"individual-form-panel\" [formGroup]=\"form\" (ngSubmit)=\"accept()\">\n      <p>Invitation for {{ form.controls.email.value }}</p>\n      @if (!busy()) {\n        <label>Profile Image</label>\n        <app-file-picker\n          #picker\n          accept=\".jpg,.jpeg,.bmp,.gif,.png\"\n          (selected)=\"selectImage($event); picker.clear()\"\n        />\n      }\n      @if (preview()) {\n        <div class=\"platform-image-control\">\n          <img class=\"profile-preview\" [src]=\"preview()\" alt=\"Cropped profile image\" />\n          <button\n            (keydown)=\"$event.stopPropagation()\"\n            title=\"Delete image\"\n            aria-label=\"Delete image\"\n            class=\"platform-image-delete\"\n            ejs-button\n            type=\"button\"\n            [disabled]=\"busy()\"\n            (click)=\"$event.stopPropagation(); removeImage()\"\n          >\n            <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n          </button>\n        </div>\n      }\n      <label for=\"invitation-name\">Member Name</label>\n      <ejs-textbox\n        id=\"invitation-name\"\n        formControlName=\"name\"\n        [readonly]=\"busy()\"\n        [htmlAttributes]=\"{ 'aria-label': 'Member Name' }\"\n      />\n      @if (form.controls.name.touched && form.controls.name.invalid) {\n        <p class=\"e-error\">Name is required.</p>\n      }\n      <label for=\"invitation-message\">Member Message</label>\n      <ejs-textbox\n        id=\"invitation-message\"\n        formControlName=\"message\"\n        [readonly]=\"busy()\"\n        [htmlAttributes]=\"{ 'aria-label': 'Member Message' }\"\n      />\n      @if (form.controls.message.touched && form.controls.message.invalid) {\n        <p class=\"e-error\">Message is required.</p>\n      }\n      <button\n        ejs-button\n        type=\"submit\"\n        class=\"btn custom-btn\"\n        [disabled]=\"busy() || cropping() || imageLoading()\"\n      >\n        Accept Invitation\n      </button>\n    </form>\n  }\n</app-individual-feature-shell>\n@if (cropping()) {\n  <ejs-dialog\n    header=\"Crop Profile Image\"\n    [visible]=\"true\"\n    [isModal]=\"true\"\n    width=\"440px\"\n    [closeOnEscape]=\"false\"\n  >\n    <img class=\"profile-preview\" [src]=\"cropPreview()\" alt=\"Profile crop preview\" />\n    <label for=\"crop-x\">Horizontal position</label>\n    <ejs-numerictextbox\n      id=\"crop-x\"\n      [htmlAttributes]=\"{ 'aria-label': 'Horizontal position' }\"\n      [min]=\"0\"\n      [max]=\"100\"\n      [value]=\"cropX\"\n      (change)=\"cropX = $event.value ?? 50; updateCrop()\"\n    />\n    <label for=\"crop-y\">Vertical position</label>\n    <ejs-numerictextbox\n      id=\"crop-y\"\n      [htmlAttributes]=\"{ 'aria-label': 'Vertical position' }\"\n      [min]=\"0\"\n      [max]=\"100\"\n      [value]=\"cropY\"\n      (change)=\"cropY = $event.value ?? 50; updateCrop()\"\n    />\n    <label for=\"crop-zoom\">Zoom</label>\n    <ejs-numerictextbox\n      id=\"crop-zoom\"\n      [htmlAttributes]=\"{ 'aria-label': 'Zoom' }\"\n      [min]=\"1\"\n      [max]=\"4\"\n      [step]=\"0.1\"\n      [value]=\"cropZoom\"\n      (change)=\"cropZoom = $event.value ?? 1; updateCrop()\"\n    />\n    <div class=\"crop-actions\">\n      <button ejs-button type=\"button\" (click)=\"confirmCrop()\" [disabled]=\"!cropPreview()\">\n        Crop\n      </button>\n      <button ejs-button type=\"button\" (click)=\"cancelCrop()\">Cancel</button>\n    </div>\n  </ejs-dialog>\n}\n", styles: [":host {\n  display: block;\n}\n.individual-form-panel {\n  display: grid;\n  gap: 12px;\n  max-width: 680px;\n}\n.invitation-details {\n  margin-bottom: 24px;\n}\n.organization-logo {\n  max-width: 160px;\n  max-height: 100px;\n  object-fit: contain;\n}\n.profile-preview {\n  display: block;\n  width: 200px;\n  height: 200px;\n  border-radius: 50%;\n  max-width: 100%;\n  object-fit: cover;\n  margin: 12px auto;\n}\n.crop-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-top: 20px;\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IndividualTeamInviteComponent, { className: "IndividualTeamInviteComponent", filePath: "src/app/features/individual/individual-team-invite.component.ts", lineNumber: 53 }); })();
