import { Component, DestroyRef, Input, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subject, finalize, takeUntil } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { IndividualService } from './individual.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-inputs";
const _c0 = () => ({ "aria-label": "Team Tag Line" });
const _c1 = () => ({ "aria-label": "Team Message" });
function TeamsGeneralInformationComponent_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 0);
    i0.ɵɵtext(1, "Loading team information\u2026");
    i0.ɵɵelementEnd();
} }
function TeamsGeneralInformationComponent_Conditional_1_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 4);
    i0.ɵɵlistener("click", function TeamsGeneralInformationComponent_Conditional_1_Conditional_2_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.load()); });
    i0.ɵɵtext(1, "Retry");
    i0.ɵɵelementEnd();
} }
function TeamsGeneralInformationComponent_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(2, TeamsGeneralInformationComponent_Conditional_1_Conditional_2_Template, 2, 0, "button", 3);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.error());
    i0.ɵɵadvance();
    i0.ɵɵconditional(!ctx_r1.team() ? 2 : -1);
} }
function TeamsGeneralInformationComponent_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 0);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.message());
} }
function TeamsGeneralInformationComponent_Conditional_3_Conditional_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 8);
    i0.ɵɵtext(1, "Enter a team tag line of 1\u201320 characters.");
    i0.ɵɵelementEnd();
} }
function TeamsGeneralInformationComponent_Conditional_3_Conditional_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 8);
    i0.ɵɵtext(1, "Enter a team message of 1\u201365 characters.");
    i0.ɵɵelementEnd();
} }
function TeamsGeneralInformationComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 5);
    i0.ɵɵlistener("ngSubmit", function TeamsGeneralInformationComponent_Conditional_3_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.save()); });
    i0.ɵɵelementStart(1, "dl")(2, "dt");
    i0.ɵɵtext(3, "Team Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "dd");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "dt");
    i0.ɵɵtext(7, "Team Captain");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "dd");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "dt");
    i0.ɵɵtext(11, "Team Captain Email");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "dd");
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "label", 6);
    i0.ɵɵtext(15, "Team Tag Line");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(16, "ejs-textbox", 7);
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(17, TeamsGeneralInformationComponent_Conditional_3_Conditional_17_Template, 2, 0, "p", 8);
    i0.ɵɵelementStart(18, "label", 9);
    i0.ɵɵtext(19, "Team Message");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(20, "ejs-textbox", 10);
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(21, TeamsGeneralInformationComponent_Conditional_3_Conditional_21_Template, 2, 0, "p", 8);
    i0.ɵɵelementStart(22, "button", 11);
    i0.ɵɵtext(23, " Update Team ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const info_r4 = ctx;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("formGroup", ctx_r1.form);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(info_r4["name"]);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(info_r4["captain_name"]);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(info_r4["captain_email"]);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("readonly", ctx_r1.busy())("htmlAttributes", i0.ɵɵpureFunction0(12, _c0));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.form.controls.tagline.touched && ctx_r1.form.controls.tagline.invalid ? 17 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(13, _c1))("multiline", true)("readonly", ctx_r1.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.form.controls.message.touched && ctx_r1.form.controls.message.invalid ? 21 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy());
} }
/** The external captain editor preserves the source's read-only identity and goal fields. */
export class TeamsGeneralInformationComponent {
    campaignId = '';
    teamId = '';
    individual = inject(IndividualService);
    destroyRef = inject(DestroyRef);
    cancel = new Subject();
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    message = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []));
    team = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "team" }] : /* istanbul ignore next */ []));
    form = new FormBuilder().nonNullable.group({
        tagline: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(20)]],
        message: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(65)]],
    });
    ngOnChanges() {
        this.load();
    }
    load() {
        this.cancel.next();
        this.team.set(null);
        this.form.reset();
        this.error.set('');
        this.message.set('');
        if (!this.campaignId.trim() || !this.teamId.trim()) {
            this.error.set('This team link is missing its campaign or team ID.');
            return;
        }
        this.loading.set(true);
        this.individual
            .getCampaignTeamDetails(this.campaignId.trim(), this.teamId.trim())
            .pipe(takeUntil(this.cancel), takeUntilDestroyed(this.destroyRef), finalize(() => this.loading.set(false)))
            .subscribe({
            next: (team) => {
                if (!team ||
                    typeof team !== 'object' ||
                    Array.isArray(team) ||
                    (team['team_id'] && team['team_id'] !== this.teamId.trim()) ||
                    (team['campaign_id'] && team['campaign_id'] !== this.campaignId.trim())) {
                    this.error.set('The server returned invalid team information.');
                    return;
                }
                this.team.set(team);
                this.form.reset({
                    tagline: String(team['tagline'] ?? ''),
                    message: String(team['message'] ?? ''),
                });
            },
            error: () => this.error.set('Unable to load team information. Please retry.'),
        });
    }
    save() {
        this.form.markAllAsTouched();
        const team = this.team();
        if (!team || this.form.invalid || this.busy() || this.loading())
            return;
        const values = this.form.getRawValue();
        const request = {
            name: team['name'],
            captain_name: team['captain_name'],
            captain_email: team['captain_email'],
            has_target_goal: team['has_target_goal'],
            goal_amount: team['has_target_goal'] ? team['goal_amount'] : 0,
            tagline: values.tagline.trim(),
            message: values.message.trim(),
        };
        this.busy.set(true);
        this.error.set('');
        this.message.set('');
        this.individual
            .updateCampaignTeam(this.campaignId.trim(), this.teamId.trim(), request)
            .pipe(takeUntil(this.cancel), takeUntilDestroyed(this.destroyRef), finalize(() => this.busy.set(false)))
            .subscribe({
            next: () => {
                this.team.set({ ...team, ...request });
                this.message.set('Team updated successfully.');
            },
            error: () => this.error.set('Unable to update the team. Your entries are retained; please retry.'),
        });
    }
    static ɵfac = function TeamsGeneralInformationComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || TeamsGeneralInformationComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: TeamsGeneralInformationComponent, selectors: [["app-teams-general-information"]], inputs: { campaignId: "campaignId", teamId: "teamId" }, features: [i0.ɵɵNgOnChangesFeature], decls: 4, vars: 4, consts: [["role", "status"], [1, "tabel-data", "table-preview-box", 3, "formGroup"], ["role", "alert"], ["ejs-button", "", "type", "button"], ["ejs-button", "", "type", "button", 3, "click"], [1, "tabel-data", "table-preview-box", 3, "ngSubmit", "formGroup"], ["for", "team-tagline"], ["id", "team-tagline", "formControlName", "tagline", 3, "readonly", "htmlAttributes"], [1, "e-error"], ["for", "team-message"], ["id", "team-message", "formControlName", "message", 3, "htmlAttributes", "multiline", "readonly"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "greenBtn", 3, "disabled"]], template: function TeamsGeneralInformationComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵconditionalCreate(0, TeamsGeneralInformationComponent_Conditional_0_Template, 2, 0, "p", 0);
            i0.ɵɵconditionalCreate(1, TeamsGeneralInformationComponent_Conditional_1_Template, 3, 2);
            i0.ɵɵconditionalCreate(2, TeamsGeneralInformationComponent_Conditional_2_Template, 2, 1, "p", 0);
            i0.ɵɵconditionalCreate(3, TeamsGeneralInformationComponent_Conditional_3_Template, 24, 14, "form", 1);
        } if (rf & 2) {
            let tmp_3_0;
            i0.ɵɵconditional(ctx.loading() ? 0 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.error() ? 1 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.message() ? 2 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_3_0 = ctx.team()) ? 3 : -1, tmp_3_0);
        } }, dependencies: [ReactiveFormsModule, i1.ɵNgNoValidate, i1.NgControlStatus, i1.NgControlStatusGroup, i1.FormGroupDirective, i1.FormControlName, ButtonModule, i2.ButtonComponent, TextBoxModule, i3.TextBoxComponent], styles: ["[_nghost-%COMP%] {\n  display: block;\n  min-width: 0;\n}\nform[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 12px;\n  max-width: 760px;\n}\ndt[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\ndd[_ngcontent-%COMP%] {\n  margin: 0 0 12px;\n  overflow-wrap: anywhere;\n}\nbutton[_ngcontent-%COMP%] {\n  justify-self: start;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(TeamsGeneralInformationComponent, [{
        type: Component,
        args: [{ selector: 'app-teams-general-information', imports: [ReactiveFormsModule, ButtonModule, TextBoxModule], template: "@if (loading()) {\n  <p role=\"status\">Loading team information\u2026</p>\n}\n@if (error()) {\n  <p role=\"alert\">{{ error() }}</p>\n  @if (!team()) {\n    <button ejs-button type=\"button\" (click)=\"load()\">Retry</button>\n  }\n}\n@if (message()) {\n  <p role=\"status\">{{ message() }}</p>\n}\n@if (team(); as info) {\n  <form class=\"tabel-data table-preview-box\" [formGroup]=\"form\" (ngSubmit)=\"save()\">\n    <dl>\n      <dt>Team Name</dt>\n      <dd>{{ info['name'] }}</dd>\n      <dt>Team Captain</dt>\n      <dd>{{ info['captain_name'] }}</dd>\n      <dt>Team Captain Email</dt>\n      <dd>{{ info['captain_email'] }}</dd>\n    </dl>\n    <label for=\"team-tagline\">Team Tag Line</label>\n    <ejs-textbox\n      id=\"team-tagline\"\n      formControlName=\"tagline\"\n      [readonly]=\"busy()\"\n      [htmlAttributes]=\"{ 'aria-label': 'Team Tag Line' }\"\n    />\n    @if (form.controls.tagline.touched && form.controls.tagline.invalid) {\n      <p class=\"e-error\">Enter a team tag line of 1\u201320 characters.</p>\n    }\n    <label for=\"team-message\">Team Message</label>\n    <ejs-textbox\n      id=\"team-message\"\n      [htmlAttributes]=\"{ 'aria-label': 'Team Message' }\"\n      formControlName=\"message\"\n      [multiline]=\"true\"\n      [readonly]=\"busy()\"\n    />\n    @if (form.controls.message.touched && form.controls.message.invalid) {\n      <p class=\"e-error\">Enter a team message of 1\u201365 characters.</p>\n    }\n    <button ejs-button type=\"submit\" class=\"btn custom-btn greenBtn\" [disabled]=\"busy()\">\n      Update Team\n    </button>\n  </form>\n}\n", styles: [":host {\n  display: block;\n  min-width: 0;\n}\nform {\n  display: grid;\n  gap: 12px;\n  max-width: 760px;\n}\ndt {\n  font-weight: 600;\n}\ndd {\n  margin: 0 0 12px;\n  overflow-wrap: anywhere;\n}\nbutton {\n  justify-self: start;\n}\n"] }]
    }], null, { campaignId: [{
            type: Input
        }], teamId: [{
            type: Input
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(TeamsGeneralInformationComponent, { className: "TeamsGeneralInformationComponent", filePath: "src/app/features/individual/teams-general-information.component.ts", lineNumber: 16 }); })();
