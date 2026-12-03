import { assertApiSuccess } from '../../core/api/api-response';
import { compareGridDates } from "../../shared/ui/grid-date-sort";
import { Component, DestroyRef, Input, inject, signal, } from "@angular/core";
import { takeUntilDestroyed, toObservable } from "@angular/core/rxjs-interop";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { ButtonModule, CheckBoxModule } from "@syncfusion/ej2-angular-buttons";
import { GridModule, PageService, SearchService, SortService, ToolbarService, } from "@syncfusion/ej2-angular-grids";
import { NumericTextBoxModule, TextBoxModule, } from "@syncfusion/ej2-angular-inputs";
import { TabModule } from "@syncfusion/ej2-angular-navigations";
import { Subject, finalize, takeUntil, map } from "rxjs";
import { AuthSessionService } from "../../core/auth/auth-session.service";
import { appEnvironment } from "../../core/config/app-environment";
import { confirmAction } from "../../shared/ui/confirm-action";
import { IndividualService } from "./individual.service";
import { IndividualTeamCaptainComponent } from "./individual-team-captain.component";
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-grids";
import * as i3 from "@syncfusion/ej2-angular-inputs";
import * as i4 from "@angular/forms";
import * as i5 from "@syncfusion/ej2-angular-navigations";
const _c0 = () => ({ text: "Information", iconCss: "bi bi-info-circle" });
const _c1 = () => ({ text: "Manage Members", iconCss: "bi bi-people" });
const _c2 = () => ({ "aria-label": "Team Name" });
const _c3 = () => ({ "aria-label": "Team Tag Line" });
const _c4 = () => ({ "aria-label": "Goal Amount" });
const _c5 = () => ({ "aria-label": "Team Message" });
const _c6 = () => ["Search"];
const _c7 = () => [20, 50, 100, 200];
const _c8 = a0 => ({ pageSize: 20, pageSizes: a0 });
const _c9 = () => ({ field: "create_date", direction: "Descending" });
const _c10 = a0 => [a0];
const _c11 = a0 => ({ columns: a0 });
function SponsorTeamFundraisingComponent_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function SponsorTeamFundraisingComponent_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 3);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.message());
} }
function SponsorTeamFundraisingComponent_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 3);
    i0.ɵɵtext(1, "Loading\u2026");
    i0.ɵɵelementEnd();
} }
function SponsorTeamFundraisingComponent_Conditional_3_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-individual-team-captain", 7);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("embedded", true)("memberCampaignId", ctx_r0.campaignId)("memberTeamId", ctx_r0.editingTeamId());
} }
function SponsorTeamFundraisingComponent_Conditional_3_Conditional_5_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 13);
    i0.ɵɵtext(1, "Team name is required.");
    i0.ɵɵelementEnd();
} }
function SponsorTeamFundraisingComponent_Conditional_3_Conditional_5_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 13);
    i0.ɵɵtext(1, "Enter a goal of at least $1.");
    i0.ɵɵelementEnd();
} }
function SponsorTeamFundraisingComponent_Conditional_3_Conditional_5_Conditional_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 13);
    i0.ɵɵtext(1, " Message and tag line may be empty, but cannot contain only spaces. ");
    i0.ɵɵelementEnd();
} }
function SponsorTeamFundraisingComponent_Conditional_3_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 10);
    i0.ɵɵlistener("ngSubmit", function SponsorTeamFundraisingComponent_Conditional_3_Conditional_5_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.save()); });
    i0.ɵɵelementStart(1, "label", 11);
    i0.ɵɵtext(2, "Team Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-textbox", 12);
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(4, SponsorTeamFundraisingComponent_Conditional_3_Conditional_5_Conditional_4_Template, 2, 0, "p", 13);
    i0.ɵɵelementStart(5, "label", 14);
    i0.ɵɵtext(6, "Team Tag Line");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(7, "ejs-textbox", 15);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelement(8, "ejs-checkbox", 16);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(9, "label", 17);
    i0.ɵɵtext(10, "Goal Amount");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(11, "ejs-numerictextbox", 18);
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(12, SponsorTeamFundraisingComponent_Conditional_3_Conditional_5_Conditional_12_Template, 2, 0, "p", 13);
    i0.ɵɵelementStart(13, "label", 19);
    i0.ɵɵtext(14, "Team Message");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(15, "ejs-textbox", 20);
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(16, SponsorTeamFundraisingComponent_Conditional_3_Conditional_5_Conditional_16_Template, 2, 0, "p", 13);
    i0.ɵɵelementStart(17, "button", 21);
    i0.ɵɵtext(18);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("formGroup", ctx_r0.form);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("readonly", ctx_r0.busy())("htmlAttributes", i0.ɵɵpureFunction0(17, _c2));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.form.controls.name.touched && ctx_r0.form.controls.name.invalid ? 4 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("readonly", ctx_r0.busy())("htmlAttributes", i0.ɵɵpureFunction0(18, _c3));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(19, _c4))("min", 1)("readonly", ctx_r0.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.form.controls.goal_amount.touched && ctx_r0.form.controls.goal_amount.invalid ? 12 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(20, _c5))("multiline", true)("readonly", ctx_r0.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.form.controls.message.touched && ctx_r0.form.controls.message.invalid || ctx_r0.form.controls.tagline.touched && ctx_r0.form.controls.tagline.invalid ? 16 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy() || !!ctx_r0.editingTeamId() && !ctx_r0.detailsReady());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.editingTeamId() ? "Update" : "Save", " Team ");
} }
function SponsorTeamFundraisingComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-tab", 4);
    i0.ɵɵlistener("selected", function SponsorTeamFundraisingComponent_Conditional_3_Template_ejs_tab_selected_0_listener($event) { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.activeTab.set($event.selectedIndex)); });
    i0.ɵɵelementStart(1, "e-tabitems");
    i0.ɵɵelement(2, "e-tabitem", 5)(3, "e-tabitem", 6);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(4, SponsorTeamFundraisingComponent_Conditional_3_Conditional_4_Template, 1, 3, "app-individual-team-captain", 7)(5, SponsorTeamFundraisingComponent_Conditional_3_Conditional_5_Template, 19, 21, "form", 8);
    i0.ɵɵelementStart(6, "button", 9);
    i0.ɵɵlistener("click", function SponsorTeamFundraisingComponent_Conditional_3_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.closeEditor()); });
    i0.ɵɵtext(7, " Back to Teams ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("selectedItem", ctx_r0.activeTab());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("header", i0.ɵɵpureFunction0(6, _c0));
    i0.ɵɵadvance();
    i0.ɵɵproperty("header", i0.ɵɵpureFunction0(7, _c1))("disabled", !ctx_r0.editingTeamId() || ctx_r0.busy() || !ctx_r0.detailsReady());
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.activeTab() === 1 && ctx_r0.editingTeamId() && !ctx_r0.busy() && ctx_r0.detailsReady() ? 4 : ctx_r0.activeTab() === 0 ? 5 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
} }
function SponsorTeamFundraisingComponent_Conditional_4_ng_template_14_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 30);
    i0.ɵɵtext(1, "Go to Team");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("href", ctx, i0.ɵɵsanitizeUrl);
} }
function SponsorTeamFundraisingComponent_Conditional_4_ng_template_14_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵconditionalCreate(0, SponsorTeamFundraisingComponent_Conditional_4_ng_template_14_Conditional_0_Template, 2, 1, "a", 30);
    i0.ɵɵelementStart(1, "button", 9);
    i0.ɵɵlistener("click", function SponsorTeamFundraisingComponent_Conditional_4_ng_template_14_Template_button_click_1_listener() { const row_r6 = i0.ɵɵrestoreView(_r5).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.edit(row_r6)); });
    i0.ɵɵtext(2, " Edit Team ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 9);
    i0.ɵɵlistener("click", function SponsorTeamFundraisingComponent_Conditional_4_ng_template_14_Template_button_click_3_listener() { const row_r6 = i0.ɵɵrestoreView(_r5).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.edit(row_r6, true)); });
    i0.ɵɵtext(4, " Manage Members ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 31);
    i0.ɵɵlistener("click", function SponsorTeamFundraisingComponent_Conditional_4_ng_template_14_Template_button_click_5_listener() { const row_r6 = i0.ɵɵrestoreView(_r5).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.delete(row_r6)); });
    i0.ɵɵelement(6, "i", 32);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    let tmp_5_0;
    const row_r6 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵconditional((tmp_5_0 = ctx_r0.teamUrl(row_r6)) ? 0 : -1, tmp_5_0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy() || !ctx_r0.teamId(row_r6));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy() || !ctx_r0.teamId(row_r6));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy() || !ctx_r0.teamId(row_r6));
} }
function SponsorTeamFundraisingComponent_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 22)(1, "button", 9);
    i0.ɵɵlistener("click", function SponsorTeamFundraisingComponent_Conditional_4_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.add()); });
    i0.ɵɵtext(2, " Add Team ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 9);
    i0.ɵɵlistener("click", function SponsorTeamFundraisingComponent_Conditional_4_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.load()); });
    i0.ɵɵtext(4, " Refresh Teams ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "div", 23)(6, "ejs-grid", 24, 0)(8, "e-columns");
    i0.ɵɵelement(9, "e-column", 25)(10, "e-column", 26)(11, "e-column", 27)(12, "e-column", 28);
    i0.ɵɵelementStart(13, "e-column", 29);
    i0.ɵɵtemplate(14, SponsorTeamFundraisingComponent_Conditional_4_ng_template_14_Template, 7, 4, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const platformDateGrid1_r7 = i0.ɵɵreference(7);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy() || ctx_r0.loading() || !ctx_r0.campaignId.trim());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy() || ctx_r0.loading());
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.rows())("allowPaging", true)("allowSorting", true)("toolbar", i0.ɵɵpureFunction0(9, _c6))("pageSettings", i0.ɵɵpureFunction1(11, _c8, i0.ɵɵpureFunction0(10, _c7)))("sortSettings", i0.ɵɵpureFunction1(16, _c11, i0.ɵɵpureFunction1(14, _c10, i0.ɵɵpureFunction0(13, _c9))));
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid1_r7, "create_date"));
} }
export class SponsorTeamFundraisingComponent {
    compareGridDates = compareGridDates;
    campaignId = "";
    individual = inject(IndividualService);
    sessions = inject(AuthSessionService);
    destroyRef = inject(DestroyRef);
    cancel = new Subject();
    contextVersion = 0;
    rows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rows" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    error = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    message = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []));
    editing = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editing" }] : /* istanbul ignore next */ []));
    editingTeamId = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editingTeamId" }] : /* istanbul ignore next */ []));
    activeTab = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
    detailsReady = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "detailsReady" }] : /* istanbul ignore next */ []));
    form = new FormBuilder().nonNullable.group({
        name: ["", [Validators.required, Validators.pattern(/\S/)]],
        tagline: ["", Validators.pattern(/\S/)],
        message: ["", Validators.pattern(/\S/)],
        has_target_goal: [false],
        goal_amount: [0],
    });
    constructor() {
        // Account changes also invalidate open confirmations, saved-team selection and requests.
        toObservable(this.sessions.session)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(() => this.load());
        this.form.controls.has_target_goal.valueChanges
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((enabled) => this.updateGoalValidation(enabled));
        this.destroyRef.onDestroy(() => this.contextVersion++);
    }
    ngOnChanges() {
        this.load();
    }
    load() {
        this.contextVersion++;
        this.cancel.next();
        this.busy.set(false);
        this.rows.set([]);
        this.closeEditor();
        this.error.set("");
        const individualId = this.sessions.session()?.accountId?.trim();
        if (!individualId ||
            !this.sessions.isAuthenticated() ||
            !this.campaignId.trim())
            return;
        this.loading.set(true);
        this.individual
            .getIndividualSponsoredTeams(individualId)
            .pipe(takeUntil(this.cancel), takeUntilDestroyed(this.destroyRef), finalize(() => this.loading.set(false)))
            .subscribe({
            next: (response) => {
                const data = response;
                const rows = Array.isArray(response)
                    ? response
                    : (data?.teams ?? data?.data);
                if (!Array.isArray(rows) ||
                    rows.some((row) => !row || typeof row !== "object" || Array.isArray(row))) {
                    this.error.set("The server returned invalid team data. Please retry.");
                    return;
                }
                this.rows.set(rows.filter((row) => this.teamCampaignId(row) === this.campaignId.trim()));
            },
            error: () => this.error.set("Unable to load sponsored teams. Please retry."),
        });
    }
    teamId(row) {
        return String(row["team_id"] || row["teamid"] || row["id"] || "").trim();
    }
    teamCampaignId(row) {
        return String(row["campaign_id"] ||
            row["campaignId"] ||
            row["qrcode_id"] ||
            row["qrcodeId"] ||
            "").trim();
    }
    teamUrl(row) {
        const organizationId = String(row["account_id"] ||
            row["organization_id"] ||
            row["owner_account_id"] ||
            "").trim();
        if (!organizationId || !this.teamId(row) || !this.teamCampaignId(row))
            return "";
        const url = new URL("/team", appEnvironment.campaignSiteUrl);
        url.search = new URLSearchParams({
            teamid: this.teamId(row),
            qrcode_id: this.teamCampaignId(row),
            organizationid: organizationId,
        }).toString();
        return url.href;
    }
    add() {
        if (!this.canAct())
            return;
        this.closeEditor();
        this.editing.set(true);
    }
    edit(row, members = false) {
        if (!this.canAct() || !this.rows().includes(row) || !this.teamId(row))
            return;
        this.closeEditor();
        this.editingTeamId.set(this.teamId(row));
        this.editing.set(true);
        this.activeTab.set(members ? 1 : 0);
        this.perform(this.individual.getIndividualSponsoredTeam(this.sessions.session().accountId, this.teamId(row)), (response) => {
            const team = (Array.isArray(response) ? response[0] : response);
            if (!team ||
                typeof team !== "object" ||
                Array.isArray(team) ||
                (this.teamId(team) && this.teamId(team) !== this.editingTeamId()) ||
                (this.teamCampaignId(team) &&
                    this.teamCampaignId(team) !== this.campaignId.trim())) {
                this.closeEditor();
                this.error.set("The server returned invalid team information.");
                return;
            }
            this.form.reset({
                name: String(team["name"] ?? ""),
                tagline: String(team["tagline"] ?? ""),
                message: String(team["message"] ?? ""),
                has_target_goal: Boolean(team["has_target_goal"]),
                goal_amount: Number(team["goal_amount"] ?? 0),
            });
            this.updateGoalValidation(Boolean(team["has_target_goal"]));
            this.detailsReady.set(true);
        });
    }
    save() {
        if (!this.canAct() ||
            !this.editing() ||
            (this.editingTeamId() && !this.detailsReady()))
            return;
        this.form.markAllAsTouched();
        if (this.form.invalid)
            return;
        const values = this.form.getRawValue();
        const teamId = this.editingTeamId();
        this.perform(this.individual.saveIndividualSponsoredTeam(this.sessions.session().accountId, teamId, {
            campaign_id: this.campaignId.trim(),
            team: {
                ...values,
                name: values.name.trim(),
                message: values.message.trim(),
                tagline: values.tagline.trim(),
                goal_amount: values.has_target_goal ? values.goal_amount : 0,
            },
        }), () => {
            this.message.set(teamId ? "Team updated successfully." : "Team created successfully.");
            this.load();
        });
    }
    async delete(row) {
        if (!this.canAct() || !this.rows().includes(row) || !this.teamId(row))
            return;
        const version = this.contextVersion;
        this.busy.set(true);
        const confirmed = await confirmAction("Delete this sponsored team?");
        if (version !== this.contextVersion)
            return;
        this.busy.set(false);
        if (!confirmed)
            return;
        this.perform(this.individual.deleteIndividualSponsoredTeam(this.sessions.session().accountId, this.teamId(row)), () => {
            this.message.set("Team deleted successfully.");
            this.load();
        });
    }
    closeEditor() {
        this.editing.set(false);
        this.editingTeamId.set("");
        this.detailsReady.set(false);
        this.activeTab.set(0);
        this.form.reset();
        this.updateGoalValidation(false);
    }
    updateGoalValidation(enabled) {
        const goal = this.form.controls.goal_amount;
        if (enabled) {
            goal.setValidators([Validators.required, Validators.min(1)]);
            goal.enable({ emitEvent: false });
        }
        else {
            goal.clearValidators();
            goal.disable({ emitEvent: false });
        }
        goal.updateValueAndValidity({ emitEvent: false });
    }
    canAct() {
        return (!this.busy() &&
            !this.loading() &&
            this.sessions.isAuthenticated() &&
            Boolean(this.sessions.session()?.accountId && this.campaignId.trim()));
    }
    perform(request, success) {
        this.busy.set(true);
        this.error.set("");
        this.message.set("");
        request
            .pipe(map(assertApiSuccess), takeUntil(this.cancel), takeUntilDestroyed(this.destroyRef), finalize(() => this.busy.set(false)))
            .subscribe({
            next: success,
            error: () => this.error.set("Unable to complete the team action. Your entries are retained; please retry."),
        });
    }
    static ɵfac = function SponsorTeamFundraisingComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SponsorTeamFundraisingComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SponsorTeamFundraisingComponent, selectors: [["app-sponsor-team-fundraising"]], inputs: { campaignId: "campaignId" }, features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService, ToolbarService]), i0.ɵɵNgOnChangesFeature], decls: 5, vars: 4, consts: [["platformDateGrid1", ""], ["template", ""], ["role", "alert"], ["role", "status"], [3, "selected", "selectedItem"], [3, "header"], [3, "header", "disabled"], [3, "embedded", "memberCampaignId", "memberTeamId"], [3, "formGroup"], ["ejs-button", "", "type", "button", 3, "click", "disabled"], [3, "ngSubmit", "formGroup"], ["for", "sponsor-team-name"], ["id", "sponsor-team-name", "formControlName", "name", 3, "readonly", "htmlAttributes"], [1, "e-error"], ["for", "sponsor-team-tagline"], ["id", "sponsor-team-tagline", "formControlName", "tagline", 3, "readonly", "htmlAttributes"], ["label", "Target Goal", "formControlName", "has_target_goal", 3, "disabled"], ["for", "sponsor-team-goal"], ["id", "sponsor-team-goal", "formControlName", "goal_amount", "format", "c2", "currency", "USD", 3, "htmlAttributes", "min", "readonly"], ["for", "sponsor-team-message"], ["id", "sponsor-team-message", "formControlName", "message", 3, "htmlAttributes", "multiline", "readonly"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "greenBtn", 3, "disabled"], [1, "team-actions"], [1, "table-responsive"], [1, "campaign-sync-grid", 3, "dataSource", "allowPaging", "allowSorting", "toolbar", "pageSettings", "sortSettings"], ["field", "name", "headerText", "Team Name", "width", "180", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "captain_name", "headerText", "Team Captain", "width", "150", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "campaign_name", "headerText", "Campaign", "width", "180", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "create_date", "headerText", "Created On", "width", "160", "type", "dateTime", "format", "MM/dd/yyyy hh:mm a", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["headerText", "Actions", "width", "320", "textAlign", "Center", "headerTextAlign", "Center"], ["ejs-button", "", 3, "href"], ["ejs-button", "", "type", "button", "aria-label", "Delete", "title", "Delete", 1, "platform-delete-action", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-trash2"]], template: function SponsorTeamFundraisingComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵconditionalCreate(0, SponsorTeamFundraisingComponent_Conditional_0_Template, 2, 1, "p", 2);
            i0.ɵɵconditionalCreate(1, SponsorTeamFundraisingComponent_Conditional_1_Template, 2, 1, "p", 3);
            i0.ɵɵconditionalCreate(2, SponsorTeamFundraisingComponent_Conditional_2_Template, 2, 0, "p", 3);
            i0.ɵɵconditionalCreate(3, SponsorTeamFundraisingComponent_Conditional_3_Template, 8, 8)(4, SponsorTeamFundraisingComponent_Conditional_4_Template, 16, 18);
        } if (rf & 2) {
            i0.ɵɵconditional(ctx.error() ? 0 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.message() ? 1 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.loading() || ctx.busy() ? 2 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.editing() ? 3 : 4);
        } }, dependencies: [ButtonModule, i1.ButtonComponent, CheckBoxModule, i1.CheckBoxComponent, GridModule, i2.GridComponent, i2.ColumnDirective, i2.ColumnsDirective, i2.AggregateColumnDirective, i2.AggregateColumnsDirective, NumericTextBoxModule, i3.NumericTextBoxComponent, TextBoxModule, i3.TextBoxComponent, ReactiveFormsModule, i4.ɵNgNoValidate, i4.NgControlStatus, i4.NgControlStatusGroup, i4.FormGroupDirective, i4.FormControlName, TabModule, i5.TabComponent, i5.TabItemDirective, i5.TabItemsDirective, IndividualTeamCaptainComponent], styles: ["[_nghost-%COMP%] {\n  display: block;\n  min-width: 0;\n}\n.table-responsive[_ngcontent-%COMP%] {\n  max-width: 100%;\n  overflow-x: auto;\n}\nform[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 12px;\n  max-width: 760px;\n  margin-bottom: 16px;\n}\n.team-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin: 16px 0;\n}\nform[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  justify-self: start;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SponsorTeamFundraisingComponent, [{
        type: Component,
        args: [{ selector: "app-sponsor-team-fundraising", imports: [
                    ButtonModule,
                    CheckBoxModule,
                    GridModule,
                    NumericTextBoxModule,
                    TextBoxModule,
                    ReactiveFormsModule,
                    TabModule,
                    IndividualTeamCaptainComponent,
                ], providers: [PageService, SearchService, SortService, ToolbarService], template: "@if (error()) {\n  <p role=\"alert\">{{ error() }}</p>\n}\n@if (message()) {\n  <p role=\"status\">{{ message() }}</p>\n}\n@if (loading() || busy()) {\n  <p role=\"status\">Loading\u2026</p>\n}\n@if (editing()) {\n  <ejs-tab\n    [selectedItem]=\"activeTab()\"\n    (selected)=\"activeTab.set($event.selectedIndex)\"\n  >\n    <e-tabitems>\n      <e-tabitem\n        [header]=\"{ text: 'Information', iconCss: 'bi bi-info-circle' }\"\n      />\n      <e-tabitem\n        [header]=\"{ text: 'Manage Members', iconCss: 'bi bi-people' }\"\n        [disabled]=\"!editingTeamId() || busy() || !detailsReady()\"\n      />\n    </e-tabitems>\n  </ejs-tab>\n  @if (activeTab() === 1 && editingTeamId() && !busy() && detailsReady()) {\n    <app-individual-team-captain\n      [embedded]=\"true\"\n      [memberCampaignId]=\"campaignId\"\n      [memberTeamId]=\"editingTeamId()\"\n    />\n  } @else if (activeTab() === 0) {\n    <form [formGroup]=\"form\" (ngSubmit)=\"save()\">\n      <label for=\"sponsor-team-name\">Team Name</label>\n      <ejs-textbox\n        id=\"sponsor-team-name\"\n        formControlName=\"name\"\n        [readonly]=\"busy()\"\n        [htmlAttributes]=\"{ 'aria-label': 'Team Name' }\"\n      />\n      @if (form.controls.name.touched && form.controls.name.invalid) {\n        <p class=\"e-error\">Team name is required.</p>\n      }\n      <label for=\"sponsor-team-tagline\">Team Tag Line</label>\n      <ejs-textbox\n        id=\"sponsor-team-tagline\"\n        formControlName=\"tagline\"\n        [readonly]=\"busy()\"\n        [htmlAttributes]=\"{ 'aria-label': 'Team Tag Line' }\"\n      />\n      <ejs-checkbox\n        label=\"Target Goal\"\n        formControlName=\"has_target_goal\"\n        [disabled]=\"busy()\"\n      />\n      <label for=\"sponsor-team-goal\">Goal Amount</label>\n      <ejs-numerictextbox\n        id=\"sponsor-team-goal\"\n        [htmlAttributes]=\"{ 'aria-label': 'Goal Amount' }\"\n        formControlName=\"goal_amount\"\n        format=\"c2\"\n        currency=\"USD\"\n        [min]=\"1\"\n        [readonly]=\"busy()\"\n      />\n      @if (\n        form.controls.goal_amount.touched && form.controls.goal_amount.invalid\n      ) {\n        <p class=\"e-error\">Enter a goal of at least $1.</p>\n      }\n      <label for=\"sponsor-team-message\">Team Message</label>\n      <ejs-textbox\n        id=\"sponsor-team-message\"\n        [htmlAttributes]=\"{ 'aria-label': 'Team Message' }\"\n        formControlName=\"message\"\n        [multiline]=\"true\"\n        [readonly]=\"busy()\"\n      />\n      @if (\n        (form.controls.message.touched && form.controls.message.invalid) ||\n        (form.controls.tagline.touched && form.controls.tagline.invalid)\n      ) {\n        <p class=\"e-error\">\n          Message and tag line may be empty, but cannot contain only spaces.\n        </p>\n      }\n      <button\n        ejs-button\n        type=\"submit\"\n        class=\"btn custom-btn greenBtn\"\n        [disabled]=\"busy() || (!!editingTeamId() && !detailsReady())\"\n      >\n        {{ editingTeamId() ? \"Update\" : \"Save\" }} Team\n      </button>\n    </form>\n  }\n  <button ejs-button type=\"button\" [disabled]=\"busy()\" (click)=\"closeEditor()\">\n    Back to Teams\n  </button>\n} @else {\n  <div class=\"team-actions\">\n    <button\n      ejs-button\n      type=\"button\"\n      [disabled]=\"busy() || loading() || !campaignId.trim()\"\n      (click)=\"add()\"\n    >\n      Add Team\n    </button>\n    <button\n      ejs-button\n      type=\"button\"\n      [disabled]=\"busy() || loading()\"\n      (click)=\"load()\"\n    >\n      Refresh Teams\n    </button>\n  </div>\n  <div class=\"table-responsive\">\n    <ejs-grid #platformDateGrid1\n      class=\"campaign-sync-grid\"\n      [dataSource]=\"rows()\"\n      [allowPaging]=\"true\"\n      [allowSorting]=\"true\"\n      [toolbar]=\"['Search']\"\n      [pageSettings]=\"{ pageSize: 20, pageSizes: [20, 50, 100, 200] }\"\n      [sortSettings]=\"{\n        columns: [{ field: 'create_date', direction: 'Descending' }],\n      }\"\n    >\n      <e-columns>\n        <e-column\n          field=\"name\"\n          headerText=\"Team Name\"\n          width=\"180\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          field=\"captain_name\"\n          headerText=\"Team Captain\"\n          width=\"150\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          field=\"campaign_name\"\n          headerText=\"Campaign\"\n          width=\"180\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          [sortComparer]=\"compareGridDates(platformDateGrid1, 'create_date')\"\n          field=\"create_date\"\n          headerText=\"Created On\"\n          width=\"160\"\n          type=\"dateTime\"\n          format=\"MM/dd/yyyy hh:mm a\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        />\n        <e-column\n          headerText=\"Actions\"\n          width=\"320\"\n          textAlign=\"Center\"\n          headerTextAlign=\"Center\"\n        >\n          <ng-template #template let-row>\n            @if (teamUrl(row); as url) {\n              <a ejs-button [href]=\"url\">Go to Team</a>\n            }\n            <button\n              ejs-button\n              type=\"button\"\n              [disabled]=\"busy() || !teamId(row)\"\n              (click)=\"edit(row)\"\n            >\n              Edit Team\n            </button>\n            <button\n              ejs-button\n              type=\"button\"\n              [disabled]=\"busy() || !teamId(row)\"\n              (click)=\"edit(row, true)\"\n            >\n              Manage Members\n            </button>\n            <button\n              ejs-button\n              type=\"button\"\n              [disabled]=\"busy() || !teamId(row)\"\n              (click)=\"delete(row)\"\n              class=\"platform-delete-action\"\n              aria-label=\"Delete\"\n              title=\"Delete\"\n            >\n              <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n            </button>\n          </ng-template>\n        </e-column>\n      </e-columns>\n    </ejs-grid>\n  </div>\n}\n", styles: [":host {\n  display: block;\n  min-width: 0;\n}\n.table-responsive {\n  max-width: 100%;\n  overflow-x: auto;\n}\nform {\n  display: grid;\n  gap: 12px;\n  max-width: 760px;\n  margin-bottom: 16px;\n}\n.team-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin: 16px 0;\n}\nform button {\n  justify-self: start;\n}\n"] }]
    }], () => [], { campaignId: [{
            type: Input
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SponsorTeamFundraisingComponent, { className: "SponsorTeamFundraisingComponent", filePath: "src/app/features/individual/sponsor-team-fundraising.component.ts", lineNumber: 49 }); })();
