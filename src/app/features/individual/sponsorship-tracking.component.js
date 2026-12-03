import { compareGridDates } from "../../shared/ui/grid-date-sort";
import { Component, inject, signal, ViewChild } from "@angular/core";
import { RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { ButtonModule } from "@syncfusion/ej2-angular-buttons";
import { GridModule, PageService, SortService, SearchService, ToolbarService, } from "@syncfusion/ej2-angular-grids";
import { TextBoxModule, UploaderModule, } from "@syncfusion/ej2-angular-inputs";
import { DialogModule } from "@syncfusion/ej2-angular-popups";
import { AuthSessionService } from "../../core/auth/auth-session.service";
import { IndividualService } from "./individual.service";
import { SponsorTeamFundraisingComponent } from "./sponsor-team-fundraising.component";
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-grids";
import * as i3 from "@syncfusion/ej2-angular-inputs";
import * as i4 from "@angular/forms";
import * as i5 from "@syncfusion/ej2-angular-popups";
const _c0 = ["platformDateGrid1"];
const _c1 = () => ({ field: "create_date", direction: "Descending" });
const _c2 = a0 => [a0];
const _c3 = a0 => ({ columns: a0 });
const _c4 = () => ({ pageSize: 10 });
function SponsorshipTrackingComponent_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function SponsorshipTrackingComponent_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 3);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.message());
} }
function SponsorshipTrackingComponent_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 3);
    i0.ɵɵtext(1, "Please wait\u2026");
    i0.ɵɵelementEnd();
} }
function SponsorshipTrackingComponent_Conditional_3_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-sponsor-team-fundraising", 6);
} if (rf & 2) {
    const sponsor_r3 = i0.ɵɵnextContext();
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("campaignId", ctx_r0.teamCampaignId(sponsor_r3));
} }
function SponsorshipTrackingComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "h2");
    i0.ɵɵtext(1, "Team Fundraising");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 5);
    i0.ɵɵlistener("click", function SponsorshipTrackingComponent_Conditional_3_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.teamSponsor.set(null)); });
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(4, SponsorshipTrackingComponent_Conditional_3_Conditional_4_Template, 1, 1, "app-sponsor-team-fundraising", 6);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.selected() ? "Back to Sponsor Edit" : "Back to Sponsorships", " ");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.teamCampaignId(ctx) ? 4 : -1);
} }
function SponsorshipTrackingComponent_Conditional_4_Conditional_3_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 16);
    i0.ɵɵlistener("click", function SponsorshipTrackingComponent_Conditional_4_Conditional_3_Conditional_0_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r5); const sponsor_r6 = i0.ɵɵnextContext(); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.teamSponsor.set(sponsor_r6)); });
    i0.ɵɵtext(1, " Add Team ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
} }
function SponsorshipTrackingComponent_Conditional_4_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, SponsorshipTrackingComponent_Conditional_4_Conditional_3_Conditional_0_Template, 2, 1, "button", 17);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵconditional(ctx_r0.teamCampaignId(ctx) ? 0 : -1);
} }
function SponsorshipTrackingComponent_Conditional_4_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 10);
    i0.ɵɵtext(1, "Motivation text is required");
    i0.ɵɵelementEnd();
} }
function SponsorshipTrackingComponent_Conditional_4_Conditional_16_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelement(0, "img", 18);
    i0.ɵɵelementStart(1, "button", 19);
    i0.ɵɵlistener("keydown", function SponsorshipTrackingComponent_Conditional_4_Conditional_16_Template_button_keydown_1_listener($event) { return $event.stopPropagation(); })("click", function SponsorshipTrackingComponent_Conditional_4_Conditional_16_Template_button_click_1_listener($event) { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(2); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r0.removeImage()); });
    i0.ɵɵelement(2, "i", 20);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("src", ctx_r0.form.controls.campaign_image_url.value, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy());
} }
function SponsorshipTrackingComponent_Conditional_4_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 10);
    i0.ɵɵtext(1, "Please select Motivation Image");
    i0.ɵɵelementEnd();
} }
function SponsorshipTrackingComponent_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 7);
    i0.ɵɵlistener("ngSubmit", function SponsorshipTrackingComponent_Conditional_4_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.save()); });
    i0.ɵɵelementStart(1, "h2");
    i0.ɵɵtext(2, "Edit Sponsorship");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(3, SponsorshipTrackingComponent_Conditional_4_Conditional_3_Template, 1, 1);
    i0.ɵɵelementStart(4, "h3");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "label");
    i0.ɵɵtext(7, "Support Tagline");
    i0.ɵɵelement(8, "ejs-textbox", 8);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "label");
    i0.ɵɵtext(10, "Why Choose To Sponsor");
    i0.ɵɵelement(11, "ejs-textbox", 9);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(12, SponsorshipTrackingComponent_Conditional_4_Conditional_12_Template, 2, 0, "small", 10);
    i0.ɵɵelementStart(13, "div", 11)(14, "label");
    i0.ɵɵtext(15, "Image");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(16, SponsorshipTrackingComponent_Conditional_4_Conditional_16_Template, 3, 2);
    i0.ɵɵelementStart(17, "ejs-uploader", 12);
    i0.ɵɵlistener("selected", function SponsorshipTrackingComponent_Conditional_4_Template_ejs_uploader_selected_17_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectImage($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(18, SponsorshipTrackingComponent_Conditional_4_Conditional_18_Template, 2, 0, "small", 10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "label");
    i0.ɵɵtext(20, "Video Link");
    i0.ɵɵelement(21, "ejs-textbox", 13);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "div", 14)(23, "button", 15);
    i0.ɵɵtext(24, " Save ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "button", 16);
    i0.ɵɵlistener("click", function SponsorshipTrackingComponent_Conditional_4_Template_button_click_25_listener() { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selected.set(null)); });
    i0.ɵɵtext(26, " Cancel ");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    let tmp_2_0;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("formGroup", ctx_r0.form);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional((tmp_2_0 = ctx_r0.selected()) ? 3 : -1, tmp_2_0);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.selected()?.["organization"] || ctx_r0.selected()?.["campaign_name"] || "Sponsored Campaign", " ");
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.form.controls.reason.invalid && ctx_r0.form.controls.reason.touched ? 12 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵconditional(ctx_r0.form.controls.campaign_image_url.value ? 16 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("autoUpload", false)("multiple", false)("enabled", !ctx_r0.busy());
    i0.ɵɵadvance();
    i0.ɵɵconditional(!ctx_r0.form.controls.campaign_image_url.value ? 18 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy() || ctx_r0.form.invalid);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
} }
function SponsorshipTrackingComponent_Conditional_5_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 35);
    i0.ɵɵlistener("close", function SponsorshipTrackingComponent_Conditional_5_Conditional_0_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.pendingDelete.set(null)); });
    i0.ɵɵelementStart(1, "p");
    i0.ɵɵtext(2, "Delete this sponsored campaign?");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 16);
    i0.ɵɵlistener("click", function SponsorshipTrackingComponent_Conditional_5_Conditional_0_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.confirmDelete()); });
    i0.ɵɵtext(4, "Delete");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 16);
    i0.ɵɵlistener("click", function SponsorshipTrackingComponent_Conditional_5_Conditional_0_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.pendingDelete.set(null)); });
    i0.ɵɵtext(6, " Cancel ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("visible", true)("isModal", true)("width", 420)("showCloseIcon", !ctx_r0.busy())("closeOnEscape", !ctx_r0.busy());
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
} }
function SponsorshipTrackingComponent_Conditional_5_ng_template_18_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 38);
    i0.ɵɵelement(1, "i", 42);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("href", ctx, i0.ɵɵsanitizeUrl);
} }
function SponsorshipTrackingComponent_Conditional_5_ng_template_18_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 36);
    i0.ɵɵlistener("click", function SponsorshipTrackingComponent_Conditional_5_ng_template_18_Template_button_click_0_listener() { const row_r11 = i0.ɵɵrestoreView(_r10).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.teamSponsor.set(row_r11)); });
    i0.ɵɵelement(1, "i", 37);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(2, SponsorshipTrackingComponent_Conditional_5_ng_template_18_Conditional_2_Template, 2, 1, "a", 38);
    i0.ɵɵelementStart(3, "button", 39);
    i0.ɵɵlistener("click", function SponsorshipTrackingComponent_Conditional_5_ng_template_18_Template_button_click_3_listener() { const row_r11 = i0.ɵɵrestoreView(_r10).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.edit(row_r11)); });
    i0.ɵɵelement(4, "i", 40);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 41);
    i0.ɵɵlistener("click", function SponsorshipTrackingComponent_Conditional_5_ng_template_18_Template_button_click_5_listener() { const row_r11 = i0.ɵɵrestoreView(_r10).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.pendingDelete.set(row_r11)); });
    i0.ɵɵelement(6, "i", 20);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    let tmp_6_0;
    const row_r11 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy() || !ctx_r0.teamCampaignId(row_r11));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional((tmp_6_0 = ctx_r0.sponsorUrl(row_r11)) ? 2 : -1, tmp_6_0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy() || !ctx_r0.sponsorId(row_r11));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy() || !ctx_r0.sponsorId(row_r11));
} }
function SponsorshipTrackingComponent_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵconditionalCreate(0, SponsorshipTrackingComponent_Conditional_5_Conditional_0_Template, 7, 7, "ejs-dialog", 21);
    i0.ɵɵelementStart(1, "div", 22)(2, "label", 23)(3, "span", 24);
    i0.ɵɵtext(4, "Search sponsors");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "ejs-textbox", 25);
    i0.ɵɵlistener("input", function SponsorshipTrackingComponent_Conditional_5_Template_ejs_textbox_input_5_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.searchSponsors($event.value)); })("change", function SponsorshipTrackingComponent_Conditional_5_Template_ejs_textbox_change_5_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.searchSponsors($event.value)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelement(6, "span", 26);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "a", 27);
    i0.ɵɵtext(8, "Add Sponsor");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "div", 28)(10, "ejs-grid", 29, 0)(12, "e-columns");
    i0.ɵɵelement(13, "e-column", 30)(14, "e-column", 31)(15, "e-column", 32)(16, "e-column", 33);
    i0.ɵɵelementStart(17, "e-column", 34);
    i0.ɵɵtemplate(18, SponsorshipTrackingComponent_Conditional_5_ng_template_18_Template, 7, 4, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    let tmp_3_0;
    const platformDateGrid1_r12 = i0.ɵɵreference(11);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵconditional((tmp_3_0 = ctx_r0.pendingDelete()) ? 0 : -1, tmp_3_0);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("showClearButton", true);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("dataSource", ctx_r0.rows())("allowPaging", true)("allowSorting", true)("allowSelection", false)("enableHover", false)("sortSettings", i0.ɵɵpureFunction1(14, _c3, i0.ɵɵpureFunction1(12, _c2, i0.ɵɵpureFunction0(11, _c1))))("pageSettings", i0.ɵɵpureFunction0(16, _c4));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid1_r12, "create_date"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("allowSorting", false);
} }
export class SponsorshipTrackingComponent {
    grid;
    searchSponsors(value) {
        this.grid?.search(value ?? '');
    }
    compareGridDates = compareGridDates;
    sessions = inject(AuthSessionService);
    individual = inject(IndividualService);
    rows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rows" }] : /* istanbul ignore next */ []));
    selected = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selected" }] : /* istanbul ignore next */ []));
    teamSponsor = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "teamSponsor" }] : /* istanbul ignore next */ []));
    teamCampaignId(row) {
        return String(row["campaign_id"] || row["campaignId"] || row["id"] || "").trim();
    }
    pendingDelete = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pendingDelete" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    error = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    message = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []));
    image = null;
    deleteImage = false;
    defaultTagline = "support my nonprofit";
    defaultMotivation = "Asking friends to support a nonprofit is also a powerful act of advocacy. A personal endorsement carries trust and credibility that no advertisement ever could. When people see someone they know and respect standing behind a cause, they are more likely to learn about it, believe in it, and take action themselves. I believe this nonprofit is doing good work. Help Me support them.";
    form = inject(FormBuilder).nonNullable.group({
        tagline: [""],
        reason: ["", [Validators.required, Validators.pattern(/\S/)]],
        campaign_image_url: ["", Validators.required],
        campaign_video_url: [""],
    });
    ngOnInit() {
        this.load();
    }
    sponsorId(row) {
        return String(row["sponsored_campaign_id"] || row["campaign_id"] || "").trim();
    }
    sponsorUrl(row) {
        const value = String(row["learnmore_url"] || "").trim();
        if (!value)
            return "";
        try {
            const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(value) ? value : `https://${value}`);
            return ["http:", "https:"].includes(url.protocol) ? url.href : "";
        }
        catch {
            return "";
        }
    }
    load() {
        const session = this.sessions.session();
        if (!session)
            return;
        this.busy.set(true);
        this.individual.loadSponsorships(session).subscribe({
            next: (rows) => {
                this.rows.set(rows.map((row) => ({
                    ...row,
                    create_date: row["create_date"]
                        ? new Date(String(row["create_date"]))
                        : null,
                })));
                this.busy.set(false);
            },
            error: () => {
                this.error.set("Unable to load sponsorships. Please try again.");
                this.busy.set(false);
            },
        });
    }
    edit(row) {
        const session = this.sessions.session();
        if (!session || !this.sponsorId(row) || this.busy())
            return;
        this.error.set("");
        this.message.set("");
        this.busy.set(true);
        this.individual.getSponsorship(session, this.sponsorId(row)).subscribe({
            next: (detail) => {
                this.image = null;
                this.deleteImage = false;
                this.selected.set({
                    ...row,
                    ...detail,
                    sponsored_campaign_id: this.sponsorId(row),
                });
                this.form.reset({
                    tagline: String(detail["tagline"] || this.defaultTagline),
                    reason: String(detail["reason"] || this.defaultMotivation),
                    campaign_image_url: String(detail["campaign_image_url"] || ""),
                    campaign_video_url: String(detail["campaign_video_url"] || ""),
                });
                this.busy.set(false);
            },
            error: () => {
                this.error.set("Unable to load sponsorship details. Please try again.");
                this.busy.set(false);
            },
        });
    }
    save() {
        const session = this.sessions.session(), row = this.selected();
        if (!session || !row || this.busy() || this.form.invalid)
            return;
        this.busy.set(true);
        this.error.set("");
        this.individual
            .saveSponsorship(session, this.sponsorId(row), {
            campaign_id: row["campaign_id"],
            campaign_name: row["campaign_name"],
            ...this.form.getRawValue(),
            tagline: this.form.controls.tagline.value.trim() || this.defaultTagline,
            reason: this.form.controls.reason.value.trim(),
            delete_campaign_image: this.deleteImage,
            ...(this.image
                ? { campaign_image: this.image, campaign_image_url: "" }
                : {}),
        })
            .subscribe({
            next: () => {
                this.selected.set(null);
                this.message.set("Sponsorship updated successfully.");
                this.load();
            },
            error: () => {
                this.error.set("Unable to save sponsorship. Your edits have been kept.");
                this.busy.set(false);
            },
        });
    }
    selectImage(event) {
        const file = event.filesData?.[0];
        if (!file || file.statusCode === "0" || !(file.rawFile instanceof Blob))
            return;
        const reader = new FileReader();
        this.busy.set(true);
        reader.onload = () => {
            const data = String(reader.result || "");
            this.image = data.split(",")[1] || null;
            this.deleteImage = false;
            this.form.controls.campaign_image_url.setValue(data);
            this.busy.set(false);
        };
        reader.onerror = () => {
            this.error.set("Unable to read the image. Please try again.");
            this.busy.set(false);
        };
        reader.readAsDataURL(file.rawFile);
    }
    removeImage() {
        this.image = null;
        this.deleteImage = true;
        this.form.controls.campaign_image_url.setValue("");
    }
    confirmDelete() {
        const session = this.sessions.session(), row = this.pendingDelete();
        if (!session || !row || this.busy() || !this.sponsorId(row))
            return;
        this.busy.set(true);
        this.error.set("");
        this.individual
            .deleteSponsorship(session, String(row["campaign_id"] || this.sponsorId(row)))
            .subscribe({
            next: () => {
                this.pendingDelete.set(null);
                this.message.set("Sponsorship deleted successfully.");
                this.load();
            },
            error: () => {
                this.error.set("Unable to delete sponsorship. Please try again.");
                this.busy.set(false);
            },
        });
    }
    static ɵfac = function SponsorshipTrackingComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SponsorshipTrackingComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SponsorshipTrackingComponent, selectors: [["app-sponsorship-tracking"]], viewQuery: function SponsorshipTrackingComponent_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.grid = _t.first);
        } }, features: [i0.ɵɵProvidersFeature([PageService, SortService, SearchService, ToolbarService])], decls: 6, vars: 4, consts: [["platformDateGrid1", ""], ["template", ""], ["role", "alert"], ["role", "status"], [1, "individual-form-panel", 3, "formGroup"], ["ejs-button", "", "type", "button", 3, "click"], [3, "campaignId"], [1, "individual-form-panel", 3, "ngSubmit", "formGroup"], ["formControlName", "tagline"], ["formControlName", "reason", 3, "multiline"], [1, "e-error"], [1, "store-logo-box"], ["allowedExtensions", ".jpg,.jpeg,.bmp,.gif,.png", 3, "selected", "autoUpload", "multiple", "enabled"], ["formControlName", "campaign_video_url"], [1, "individual-actions"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "greenBtn", 3, "disabled"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], ["ejs-button", "", "type", "button", 3, "disabled"], ["alt", "Campaign Image", 1, "img-fluid", "uploadFileImgStoreLogo", 3, "src"], ["ejs-button", "", "type", "button", "title", "Remove Image", "aria-label", "Remove Image", 1, "btn", "deleteBtnList", "btn-trash-action-image", "p-0", "platform-image-delete", 3, "keydown", "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], ["header", "Delete Sponsored Campaign", 3, "visible", "isModal", "width", "showCloseIcon", "closeOnEscape"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-wrap"], [1, "campaign-search", "web-search-box"], [1, "sr-only"], ["placeholder", "Search...", "aria-label", "Search sponsors", 3, "input", "change", "showClearButton"], ["aria-hidden", "true"], ["ejs-button", "", "routerLink", "/sponsornonprofit", 1, "btn", "custom-btn", "addstoreBtn", "py-2"], [1, "table-responsive", "table-shield-box", "individual-table-wrap"], [1, "campaign-sync-grid", 3, "dataSource", "allowPaging", "allowSorting", "allowSelection", "enableHover", "sortSettings", "pageSettings"], ["field", "create_date", "headerText", "Date", "width", "120", "type", "dateTime", "format", "MM/dd/yyyy", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "organization", "headerText", "Organization", "width", "220", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "campaign_name", "headerText", "Campaign", "width", "220", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "sponsored_amount", "headerText", "Amount Raised", "width", "150", "format", "C2", "textAlign", "Right", "headerTextAlign", "Right"], ["headerText", "Actions", "width", "300", "textAlign", "Center", "headerTextAlign", "Center", 3, "allowSorting"], ["header", "Delete Sponsored Campaign", 3, "close", "visible", "isModal", "width", "showCloseIcon", "closeOnEscape"], ["ejs-button", "", "type", "button", "title", "Manage Teams", "aria-label", "Manage Teams", 1, "btn-apply", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-people"], ["target", "_blank", "rel", "noopener noreferrer", "title", "View Sponsor", "aria-label", "View Sponsor", 1, "btn-apply", "globalbtn", "p-0", 3, "href"], ["ejs-button", "", "type", "button", "title", "Edit Sponsorship", "aria-label", "Edit Sponsorship", 1, "btn-apply", "editbtn", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "title", "Delete Sponsorship", "aria-label", "Delete Sponsorship", 1, "btn-apply", "deleteBtnList", "btn-trash-action", "p-0", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-globe"]], template: function SponsorshipTrackingComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵconditionalCreate(0, SponsorshipTrackingComponent_Conditional_0_Template, 2, 1, "p", 2);
            i0.ɵɵconditionalCreate(1, SponsorshipTrackingComponent_Conditional_1_Template, 2, 1, "p", 3);
            i0.ɵɵconditionalCreate(2, SponsorshipTrackingComponent_Conditional_2_Template, 2, 0, "p", 3);
            i0.ɵɵconditionalCreate(3, SponsorshipTrackingComponent_Conditional_3_Template, 5, 2)(4, SponsorshipTrackingComponent_Conditional_4_Template, 27, 12, "form", 4)(5, SponsorshipTrackingComponent_Conditional_5_Template, 20, 17);
        } if (rf & 2) {
            let tmp_3_0;
            i0.ɵɵconditional(ctx.error() ? 0 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.message() ? 1 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.busy() ? 2 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_3_0 = ctx.teamSponsor()) ? 3 : ctx.selected() ? 4 : 5, tmp_3_0);
        } }, dependencies: [RouterLink,
            SponsorTeamFundraisingComponent,
            ButtonModule, i1.ButtonComponent, GridModule, i2.GridComponent, i2.ColumnDirective, i2.ColumnsDirective, i2.AggregateColumnDirective, i2.AggregateColumnsDirective, TextBoxModule, i3.TextBoxComponent, UploaderModule, i3.UploaderComponent, ReactiveFormsModule, i4.ɵNgNoValidate, i4.NgControlStatus, i4.NgControlStatusGroup, i4.FormGroupDirective, i4.FormControlName, DialogModule, i5.DialogComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SponsorshipTrackingComponent, [{
        type: Component,
        args: [{ selector: "app-sponsorship-tracking", imports: [
                    RouterLink,
                    SponsorTeamFundraisingComponent,
                    ButtonModule,
                    GridModule,
                    TextBoxModule,
                    UploaderModule,
                    ReactiveFormsModule,
                    DialogModule,
                ], providers: [PageService, SortService, SearchService, ToolbarService], template: "@if (error()) {\n  <p role=\"alert\">{{ error() }}</p>\n}\n@if (message()) {\n  <p role=\"status\">{{ message() }}</p>\n}\n@if (busy()) {\n  <p role=\"status\">Please wait\u2026</p>\n}\n@if (teamSponsor(); as sponsor) {\n  <h2>Team Fundraising</h2>\n  <button ejs-button type=\"button\" (click)=\"teamSponsor.set(null)\">\n    {{ selected() ? 'Back to Sponsor Edit' : 'Back to Sponsorships' }}\n  </button>\n  @if (teamCampaignId(sponsor)) {\n    <app-sponsor-team-fundraising [campaignId]=\"teamCampaignId(sponsor)\" />\n  }\n} @else if (selected()) {\n  <form class=\"individual-form-panel\" [formGroup]=\"form\" (ngSubmit)=\"save()\">\n    <h2>Edit Sponsorship</h2>\n    @if (selected(); as sponsor) {\n      @if (teamCampaignId(sponsor)) {\n        <button ejs-button type=\"button\" [disabled]=\"busy()\" (click)=\"teamSponsor.set(sponsor)\">\n          Add Team\n        </button>\n      }\n    }\n    <h3>\n      {{ selected()?.['organization'] || selected()?.['campaign_name'] || 'Sponsored Campaign' }}\n    </h3>\n    <label>Support Tagline<ejs-textbox formControlName=\"tagline\" /></label>\n    <label>Why Choose To Sponsor<ejs-textbox formControlName=\"reason\" [multiline]=\"true\" /></label>\n    @if (form.controls.reason.invalid && form.controls.reason.touched) {\n      <small class=\"e-error\">Motivation text is required</small>\n    }\n    <div class=\"store-logo-box\">\n      <label>Image</label>\n      @if (form.controls.campaign_image_url.value) {\n        <img\n          [src]=\"form.controls.campaign_image_url.value\"\n          alt=\"Campaign Image\"\n          class=\"img-fluid uploadFileImgStoreLogo\"\n        />\n        <button\n          (keydown)=\"$event.stopPropagation()\"\n          ejs-button\n          type=\"button\"\n          title=\"Remove Image\"\n          aria-label=\"Remove Image\"\n          [disabled]=\"busy()\"\n          (click)=\"$event.stopPropagation(); removeImage()\"\n          class=\"btn deleteBtnList btn-trash-action-image p-0 platform-image-delete\"\n        >\n          <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n        </button>\n      }\n      <ejs-uploader\n        [autoUpload]=\"false\"\n        [multiple]=\"false\"\n        [enabled]=\"!busy()\"\n        allowedExtensions=\".jpg,.jpeg,.bmp,.gif,.png\"\n        (selected)=\"selectImage($event)\"\n      />\n      @if (!form.controls.campaign_image_url.value) {\n        <small class=\"e-error\">Please select Motivation Image</small>\n      }\n    </div>\n    <label>Video Link<ejs-textbox formControlName=\"campaign_video_url\" /></label>\n    <div class=\"individual-actions\">\n      <button\n        ejs-button\n        type=\"submit\"\n        [disabled]=\"busy() || form.invalid\"\n        class=\"btn custom-btn greenBtn\"\n      >\n        Save\n      </button>\n      <button ejs-button type=\"button\" [disabled]=\"busy()\" (click)=\"selected.set(null)\">\n        Cancel\n      </button>\n    </div>\n  </form>\n} @else {\n  @if (pendingDelete(); as row) {\n    <ejs-dialog\n      header=\"Delete Sponsored Campaign\"\n      [visible]=\"true\"\n      [isModal]=\"true\"\n      [width]=\"420\"\n      [showCloseIcon]=\"!busy()\"\n      [closeOnEscape]=\"!busy()\"\n      (close)=\"pendingDelete.set(null)\"\n    >\n      <p>Delete this sponsored campaign?</p>\n      <button ejs-button type=\"button\" [disabled]=\"busy()\" (click)=\"confirmDelete()\">Delete</button>\n      <button ejs-button type=\"button\" [disabled]=\"busy()\" (click)=\"pendingDelete.set(null)\">\n        Cancel\n      </button>\n    </ejs-dialog>\n  }\n  <div class=\"table-top-btns d-flex justify-content-start flex-wrap\">\n    <label class=\"campaign-search web-search-box\">\n      <span class=\"sr-only\">Search sponsors</span>\n      <ejs-textbox\n        placeholder=\"Search...\"\n        aria-label=\"Search sponsors\"\n        [showClearButton]=\"true\"\n        (input)=\"searchSponsors($event.value)\"\n        (change)=\"searchSponsors($event.value)\"\n      />\n      <span aria-hidden=\"true\"></span>\n    </label>\n    <a ejs-button routerLink=\"/sponsornonprofit\" class=\"btn custom-btn addstoreBtn py-2\"\n      >Add Sponsor</a\n    >\n  </div>\n  <div class=\"table-responsive table-shield-box individual-table-wrap\">\n    <ejs-grid\n      #platformDateGrid1\n      class=\"campaign-sync-grid\"\n      [dataSource]=\"rows()\"\n      [allowPaging]=\"true\"\n      [allowSorting]=\"true\"\n      [allowSelection]=\"false\"\n      [enableHover]=\"false\"\n      [sortSettings]=\"{\n        columns: [{ field: 'create_date', direction: 'Descending' }],\n      }\"\n      [pageSettings]=\"{ pageSize: 10 }\"\n    >\n      <e-columns>\n        <e-column\n          [sortComparer]=\"compareGridDates(platformDateGrid1, 'create_date')\"\n          field=\"create_date\"\n          headerText=\"Date\"\n          width=\"120\"\n          type=\"dateTime\"\n          format=\"MM/dd/yyyy\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          field=\"organization\"\n          headerText=\"Organization\"\n          width=\"220\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          field=\"campaign_name\"\n          headerText=\"Campaign\"\n          width=\"220\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          field=\"sponsored_amount\"\n          headerText=\"Amount Raised\"\n          width=\"150\"\n          format=\"C2\"\n          textAlign=\"Right\"\n          headerTextAlign=\"Right\"\n        />\n        <e-column\n          headerText=\"Actions\"\n          width=\"300\"\n          [allowSorting]=\"false\"\n          textAlign=\"Center\"\n          headerTextAlign=\"Center\"\n        >\n          <ng-template #template let-row>\n            <button\n              ejs-button\n              type=\"button\"\n              [disabled]=\"busy() || !teamCampaignId(row)\"\n              (click)=\"teamSponsor.set(row)\"\n              class=\"btn-apply\"\n              title=\"Manage Teams\"\n              aria-label=\"Manage Teams\"\n            >\n              <i class=\"bi bi-people\" aria-hidden=\"true\"></i>\n            </button>\n            @if (sponsorUrl(row); as url) {\n              <a\n                [href]=\"url\"\n                target=\"_blank\"\n                rel=\"noopener noreferrer\"\n                class=\"btn-apply globalbtn p-0\"\n                title=\"View Sponsor\"\n                aria-label=\"View Sponsor\"\n                ><i class=\"bi bi-globe\" aria-hidden=\"true\"></i\n              ></a>\n            }\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"btn-apply editbtn\"\n              title=\"Edit Sponsorship\"\n              aria-label=\"Edit Sponsorship\"\n              [disabled]=\"busy() || !sponsorId(row)\"\n              (click)=\"edit(row)\"\n            >\n              <i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i>\n            </button>\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"btn-apply deleteBtnList btn-trash-action p-0\"\n              title=\"Delete Sponsorship\"\n              aria-label=\"Delete Sponsorship\"\n              [disabled]=\"busy() || !sponsorId(row)\"\n              (click)=\"pendingDelete.set(row)\"\n            >\n              <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n            </button>\n          </ng-template>\n        </e-column>\n      </e-columns>\n    </ejs-grid>\n  </div>\n}\n" }]
    }], null, { grid: [{
            type: ViewChild,
            args: ['platformDateGrid1']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SponsorshipTrackingComponent, { className: "SponsorshipTrackingComponent", filePath: "src/app/features/individual/sponsorship-tracking.component.ts", lineNumber: 40 }); })();
