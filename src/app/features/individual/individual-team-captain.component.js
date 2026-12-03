import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import { Component, DestroyRef, Input, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { TeamsGeneralInformationComponent } from './teams-general-information.component';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink, convertToParamMap } from '@angular/router';
import { catchError, combineLatest, finalize, of, switchMap, Subject, takeUntil, BehaviorSubject, map, } from 'rxjs';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { confirmAction } from '../../shared/ui/confirm-action';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { GridModule, PageService, SearchService, SortService, ToolbarService, } from '@syncfusion/ej2-angular-grids';
import { IndividualService } from './individual.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-navigations";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-grids";
import * as i4 from "@angular/forms";
import * as i5 from "@syncfusion/ej2-angular-inputs";
import * as i6 from "@syncfusion/ej2-angular-popups";
const _c0 = () => ({ text: "Information", iconCss: "bi bi-info-circle" });
const _c1 = () => ({ text: "Manage Members", iconCss: "bi bi-people" });
const _c2 = () => ({ "aria-label": "Invitation email addresses" });
const _c3 = () => [20, 50, 100, 200];
const _c4 = a0 => ({ pageSize: 20, pageSizes: a0 });
const _c5 = () => ["Search"];
const _c6 = () => ({ "aria-label": "Member name" });
const _c7 = () => ({ "aria-label": "Member message" });
function IndividualTeamCaptainComponent_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0, 2);
} if (rf & 2) {
    i0.ɵɵnextContext();
    const members_r1 = i0.ɵɵreference(3);
    i0.ɵɵproperty("ngTemplateOutlet", members_r1);
} }
function IndividualTeamCaptainComponent_Conditional_1_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-teams-general-information", 8);
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("campaignId", ctx_r2.campaignId)("teamId", ctx_r2.teamId);
} }
function IndividualTeamCaptainComponent_Conditional_1_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0, 2);
} if (rf & 2) {
    i0.ɵɵnextContext(2);
    const members_r1 = i0.ɵɵreference(3);
    i0.ɵɵproperty("ngTemplateOutlet", members_r1);
} }
function IndividualTeamCaptainComponent_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-individual-feature-shell", 3)(1, "div", 4)(2, "a", 5);
    i0.ɵɵtext(3, "Go Back");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "ejs-tab", 6);
    i0.ɵɵlistener("selected", function IndividualTeamCaptainComponent_Conditional_1_Template_ejs_tab_selected_4_listener($event) { i0.ɵɵrestoreView(_r2); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.activeTab.set($event.selectedIndex)); });
    i0.ɵɵelementStart(5, "e-tabitems");
    i0.ɵɵelement(6, "e-tabitem", 7)(7, "e-tabitem", 7);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(8, IndividualTeamCaptainComponent_Conditional_1_Conditional_8_Template, 1, 2, "app-teams-general-information", 8)(9, IndividualTeamCaptainComponent_Conditional_1_Conditional_9_Template, 1, 1, "ng-container", 2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("header", i0.ɵɵpureFunction0(3, _c0));
    i0.ɵɵadvance();
    i0.ɵɵproperty("header", i0.ɵɵpureFunction0(4, _c1));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.activeTab() === 0 ? 8 : 9);
} }
function IndividualTeamCaptainComponent_ng_template_2_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 12);
    i0.ɵɵtext(1, " Enter at least one valid email address. Separate addresses with semicolons. ");
    i0.ɵɵelementEnd();
} }
function IndividualTeamCaptainComponent_ng_template_2_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 14);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.actionMessage());
} }
function IndividualTeamCaptainComponent_ng_template_2_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 15);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.actionError());
} }
function IndividualTeamCaptainComponent_ng_template_2_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 14);
    i0.ɵɵtext(1, "Loading team members\u2026");
    i0.ɵɵelementEnd();
} }
function IndividualTeamCaptainComponent_ng_template_2_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "p", 15);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 22);
    i0.ɵɵlistener("click", function IndividualTeamCaptainComponent_ng_template_2_Conditional_10_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r5); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.retry()); });
    i0.ɵɵtext(3, "Retry");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.errorMessage());
} }
function IndividualTeamCaptainComponent_ng_template_2_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 14);
    i0.ɵɵtext(1, "No team members have joined yet.");
    i0.ɵɵelementEnd();
} }
function IndividualTeamCaptainComponent_ng_template_2_ng_template_18_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 23);
    i0.ɵɵlistener("click", function IndividualTeamCaptainComponent_ng_template_2_ng_template_18_Template_button_click_0_listener() { const member_r7 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.editMember(member_r7)); });
    i0.ɵɵelement(1, "i", 24);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 25);
    i0.ɵɵlistener("click", function IndividualTeamCaptainComponent_ng_template_2_ng_template_18_Template_button_click_2_listener() { const member_r7 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.deleteMember(member_r7)); });
    i0.ɵɵelement(3, "i", 26);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r2.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r2.busy());
} }
function IndividualTeamCaptainComponent_ng_template_2_Conditional_20_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 12);
    i0.ɵɵtext(1, "Name is required.");
    i0.ɵɵelementEnd();
} }
function IndividualTeamCaptainComponent_ng_template_2_Conditional_20_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 12);
    i0.ɵɵtext(1, "Message is required.");
    i0.ɵɵelementEnd();
} }
function IndividualTeamCaptainComponent_ng_template_2_Conditional_20_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 15);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.actionError());
} }
function IndividualTeamCaptainComponent_ng_template_2_Conditional_20_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 21)(1, "form", 27);
    i0.ɵɵlistener("ngSubmit", function IndividualTeamCaptainComponent_ng_template_2_Conditional_20_Template_form_ngSubmit_1_listener() { i0.ɵɵrestoreView(_r8); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.updateMember()); });
    i0.ɵɵelementStart(2, "label", 28);
    i0.ɵɵtext(3, "Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "ejs-textbox", 29);
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(5, IndividualTeamCaptainComponent_ng_template_2_Conditional_20_Conditional_5_Template, 2, 0, "p", 12);
    i0.ɵɵelementStart(6, "label", 30);
    i0.ɵɵtext(7, "Message");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(8, "ejs-textbox", 31);
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(9, IndividualTeamCaptainComponent_ng_template_2_Conditional_20_Conditional_9_Template, 2, 0, "p", 12);
    i0.ɵɵconditionalCreate(10, IndividualTeamCaptainComponent_ng_template_2_Conditional_20_Conditional_10_Template, 2, 1, "p", 15);
    i0.ɵɵelementStart(11, "div", 32)(12, "button", 33);
    i0.ɵɵtext(13, " Update ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "button", 34);
    i0.ɵɵlistener("click", function IndividualTeamCaptainComponent_ng_template_2_Conditional_20_Template_button_click_14_listener() { i0.ɵɵrestoreView(_r8); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.cancelEdit()); });
    i0.ɵɵtext(15, " Cancel ");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("visible", true)("isModal", true)("showCloseIcon", false)("closeOnEscape", false);
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r2.memberForm);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(14, _c6))("readonly", ctx_r2.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.memberForm.controls.name.touched && ctx_r2.memberForm.controls.name.invalid ? 5 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(15, _c7))("readonly", ctx_r2.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.memberForm.controls.message.touched && ctx_r2.memberForm.controls.message.invalid ? 9 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.actionError() ? 10 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r2.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r2.busy());
} }
function IndividualTeamCaptainComponent_ng_template_2_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 9);
    i0.ɵɵlistener("ngSubmit", function IndividualTeamCaptainComponent_ng_template_2_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r4); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.sendInvitations()); });
    i0.ɵɵelementStart(1, "label", 10);
    i0.ɵɵtext(2, "Enter Email");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ejs-textbox", 11);
    i0.ɵɵlistener("keydown.space", function IndividualTeamCaptainComponent_ng_template_2_Template_ejs_textbox_keydown_space_3_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.addSemicolon($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(4, IndividualTeamCaptainComponent_ng_template_2_Conditional_4_Template, 2, 0, "p", 12);
    i0.ɵɵelementStart(5, "button", 13);
    i0.ɵɵtext(6, " Send Invitations ");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(7, IndividualTeamCaptainComponent_ng_template_2_Conditional_7_Template, 2, 1, "p", 14);
    i0.ɵɵconditionalCreate(8, IndividualTeamCaptainComponent_ng_template_2_Conditional_8_Template, 2, 1, "p", 15);
    i0.ɵɵconditionalCreate(9, IndividualTeamCaptainComponent_ng_template_2_Conditional_9_Template, 2, 0, "p", 14)(10, IndividualTeamCaptainComponent_ng_template_2_Conditional_10_Template, 4, 1)(11, IndividualTeamCaptainComponent_ng_template_2_Conditional_11_Template, 2, 0, "p", 14);
    i0.ɵɵelementStart(12, "div", 16)(13, "ejs-grid", 17)(14, "e-columns");
    i0.ɵɵelement(15, "e-column", 18)(16, "e-column", 19);
    i0.ɵɵelementStart(17, "e-column", 20);
    i0.ɵɵtemplate(18, IndividualTeamCaptainComponent_ng_template_2_ng_template_18_Template, 4, 2, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵconditionalCreate(20, IndividualTeamCaptainComponent_ng_template_2_Conditional_20_Template, 16, 16, "ejs-dialog", 21);
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵproperty("formGroup", ctx_r2.inviteForm);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(15, _c2))("readonly", ctx_r2.busy());
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.inviteForm.controls.emails.touched && ctx_r2.inviteForm.controls.emails.invalid ? 4 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r2.busy() || ctx_r2.loading() || !!ctx_r2.errorMessage());
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r2.actionMessage() ? 7 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.actionError() && !ctx_r2.editing() ? 8 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.loading() ? 9 : ctx_r2.errorMessage() ? 10 : ctx_r2.rows().length === 0 ? 11 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("height", 320)("dataSource", ctx_r2.rows())("allowPaging", true)("allowSorting", true)("pageSettings", i0.ɵɵpureFunction1(17, _c4, i0.ɵɵpureFunction0(16, _c3)))("toolbar", i0.ɵɵpureFunction0(19, _c5));
    i0.ɵɵadvance(7);
    i0.ɵɵconditional(ctx_r2.editing() ? 20 : -1);
} }
export class IndividualTeamCaptainComponent {
    // Hosts reuse these member actions without the individual dashboard shell.
    embedded = false;
    memberCampaignId = '';
    memberTeamId = '';
    inputContext = new BehaviorSubject(undefined);
    activeTab = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
    route = inject(ActivatedRoute);
    individual = inject(IndividualService);
    destroyRef = inject(DestroyRef);
    refreshVersion = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "refreshVersion" }] : /* istanbul ignore next */ []));
    refreshChanges = toObservable(this.refreshVersion);
    rows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rows" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    errorMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
    sessions = inject(AuthSessionService);
    sessionChanges = toObservable(this.sessions.session);
    cancelAction = new Subject();
    contextVersion = 0;
    campaignId = '';
    teamId = '';
    forms = inject(FormBuilder);
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    actionError = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "actionError" }] : /* istanbul ignore next */ []));
    actionMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "actionMessage" }] : /* istanbul ignore next */ []));
    editing = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editing" }] : /* istanbul ignore next */ []));
    inviteForm = this.forms.nonNullable.group({
        emails: ['', Validators.required],
    });
    memberForm = this.forms.nonNullable.group({
        memberId: ['', Validators.required],
        name: ['', [Validators.required, Validators.pattern(/\S/)]],
        message: ['', [Validators.required, Validators.pattern(/\S/)]],
    });
    ngOnChanges() {
        this.inputContext.next();
    }
    ngOnInit() {
        const context = combineLatest([this.route.paramMap, this.inputContext]).pipe(map(([params]) => this.embedded
            ? convertToParamMap({
                campaignid: this.memberCampaignId,
                teamid: this.memberTeamId,
            })
            : params));
        // Route/account changes invalidate open confirmations and cancel in-flight actions.
        combineLatest([context, this.sessionChanges])
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(([params]) => {
            this.contextVersion++;
            this.cancelAction.next();
            this.campaignId = params.get('campaignid')?.trim() ?? '';
            this.teamId = params.get('teamid')?.trim() ?? '';
            this.busy.set(false);
            this.editing.set(false);
            this.inviteForm.reset();
            this.memberForm.reset();
            this.actionError.set('');
            this.actionMessage.set('');
        });
        this.destroyRef.onDestroy(() => {
            this.contextVersion++;
        });
        combineLatest([context, this.refreshChanges])
            .pipe(switchMap(([params]) => {
            this.rows.set([]);
            this.errorMessage.set('');
            const campaignId = params.get('campaignid')?.trim();
            const teamId = params.get('teamid')?.trim();
            if (!campaignId || !teamId) {
                this.errorMessage.set('This team link is missing its campaign or team ID.');
                this.loading.set(false);
                return of(null);
            }
            this.loading.set(true);
            return this.individual.getCampaignTeamMembers(campaignId, teamId).pipe(catchError(() => {
                this.errorMessage.set('Unable to load team members. Please retry.');
                return of(null);
            }), finalize(() => this.loading.set(false)));
        }), takeUntilDestroyed(this.destroyRef))
            .subscribe((response) => {
            if (response === null && this.errorMessage())
                return;
            if (!Array.isArray(response) ||
                response.some((member) => !member || typeof member !== 'object' || Array.isArray(member))) {
                this.errorMessage.set('The server returned invalid team member data. Please retry.');
                return;
            }
            this.rows.set(response);
        });
    }
    retry() {
        this.refreshVersion.update((value) => value + 1);
    }
    addSemicolon(event) {
        event.preventDefault();
        const value = this.inviteForm.controls.emails.value.trimEnd();
        if (value && !value.endsWith(';'))
            this.inviteForm.controls.emails.setValue(value + '; ');
    }
    sendInvitations() {
        if (!this.canAct())
            return;
        this.inviteForm.markAllAsTouched();
        const emails = this.inviteForm.controls.emails.value
            .split(';')
            .map((email) => email.trim())
            .filter(Boolean);
        if (!emails.length || emails.some((email) => Validators.email(this.forms.control(email)))) {
            this.inviteForm.controls.emails.setErrors({ invalidEmails: true });
            return;
        }
        this.performAction(this.individual.inviteCampaignTeamMembers(this.campaignId, this.teamId, emails), () => {
            this.inviteForm.reset();
            this.actionMessage.set('Invitations sent successfully.');
        });
    }
    editMember(member) {
        if (!this.canAct() || !this.belongsToCurrentTeam(member))
            return;
        if (!this.sessions.isAuthenticated()) {
            this.actionError.set('Sign in to update a team member.');
            return;
        }
        this.memberForm.reset({
            memberId: String(member['team_member_id']),
            name: String(member['name'] ?? ''),
            message: String(member['message'] ?? ''),
        });
        this.actionError.set('');
        this.editing.set(true);
    }
    cancelEdit() {
        if (this.busy())
            return;
        this.editing.set(false);
        this.memberForm.reset();
    }
    updateMember() {
        if (!this.canAct() || !this.editing() || !this.sessions.isAuthenticated())
            return;
        this.memberForm.markAllAsTouched();
        if (this.memberForm.invalid)
            return;
        const { memberId, name, message } = this.memberForm.getRawValue();
        if (!this.rows().some((member) => member['team_member_id'] === memberId))
            return;
        this.performAction(this.individual.updateCampaignTeamMember(this.campaignId, this.teamId, memberId, name.trim(), message.trim()), () => {
            this.editing.set(false);
            this.memberForm.reset();
            this.actionMessage.set('Team member updated successfully.');
            this.retry();
        });
    }
    async deleteMember(member) {
        if (!this.canAct() || !this.belongsToCurrentTeam(member))
            return;
        const version = this.contextVersion;
        this.busy.set(true);
        const confirmed = await confirmAction('Delete this team member?');
        if (version !== this.contextVersion)
            return;
        this.busy.set(false);
        if (!confirmed)
            return;
        this.performAction(this.individual.deleteCampaignTeamMember(this.campaignId, this.teamId, String(member['team_member_id'])), () => {
            this.actionMessage.set('Team member deleted successfully.');
            this.retry();
        });
    }
    canAct() {
        return (!this.busy() &&
            !this.loading() &&
            !this.errorMessage() &&
            Boolean(this.campaignId && this.teamId));
    }
    belongsToCurrentTeam(member) {
        // Syncfusion templates can supply a copy of a data row. Match its stable
        // identifier against the loaded team, rather than JavaScript object identity.
        const loadedMember = this.rows().find(row => row['team_member_id'] === member['team_member_id']);
        return (!!loadedMember &&
            typeof member['team_member_id'] === 'string' &&
            Boolean(member['team_member_id'].trim()) &&
            (!loadedMember['team_id'] || loadedMember['team_id'] === this.teamId) &&
            (!member['team_id'] || member['team_id'] === this.teamId));
    }
    performAction(request, onSuccess) {
        this.busy.set(true);
        this.actionError.set('');
        this.actionMessage.set('');
        request
            .pipe(takeUntil(this.cancelAction), takeUntilDestroyed(this.destroyRef), finalize(() => this.busy.set(false)))
            .subscribe({
            next: onSuccess,
            error: () => this.actionError.set('Unable to complete this action. Your entries are retained; please retry.'),
        });
    }
    static ɵfac = function IndividualTeamCaptainComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || IndividualTeamCaptainComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IndividualTeamCaptainComponent, selectors: [["app-individual-team-captain"]], inputs: { embedded: "embedded", memberCampaignId: "memberCampaignId", memberTeamId: "memberTeamId" }, features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService, ToolbarService]), i0.ɵɵNgOnChangesFeature], decls: 4, vars: 1, consts: [["members", ""], ["template", ""], [3, "ngTemplateOutlet"], ["title", "Team", "titleLight", "Fundraising", "active", "sponsortracking", "heroImage", "/assets/individual-dashboard/donwload-QR.png"], [1, "individual-web-actions"], ["ejs-button", "", "routerLink", "/individualdashboard/sponsortracking", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2"], [3, "selected"], [3, "header"], [3, "campaignId", "teamId"], [1, "tabel-data", "table-preview-box", 3, "ngSubmit", "formGroup"], ["for", "team-invitation-emails", 1, "form-label"], ["id", "team-invitation-emails", "formControlName", "emails", "placeholder", "email1@example.org; email2@example.org", 3, "keydown.space", "htmlAttributes", "readonly"], [1, "e-error"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "greenBtn", "py-2", 3, "disabled"], ["role", "status"], ["role", "alert"], [1, "table-responsive", "table-shield-box", "individual-table-wrap"], ["width", "100%", 1, "campaign-sync-grid", "team-members-grid", 3, "height", "dataSource", "allowPaging", "allowSorting", "pageSettings", "toolbar"], ["field", "name", "headerText", "Member", "width", "180", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "member_email", "headerText", "Email", "width", "260", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "180", "textAlign", "Center", "headerTextAlign", "Center"], ["header", "Update Team Member", "width", "500px", 3, "visible", "isModal", "showCloseIcon", "closeOnEscape"], ["ejs-button", "", "type", "button", 3, "click"], ["ejs-button", "", "type", "button", "aria-label", "Edit Member", "title", "Edit Member", 1, "btn-apply", "editbtn", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "aria-label", "Delete Member", "title", "Delete Member", 1, "btn-apply", "deleteBtnList", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], [3, "ngSubmit", "formGroup"], ["for", "team-member-name", 1, "form-label"], ["id", "team-member-name", "formControlName", "name", 3, "htmlAttributes", "readonly"], ["for", "team-member-message", 1, "form-label"], ["id", "team-member-message", "formControlName", "message", 3, "htmlAttributes", "readonly"], [1, "team-member-actions"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "greenBtn", 3, "disabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", 3, "click", "disabled"]], template: function IndividualTeamCaptainComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵconditionalCreate(0, IndividualTeamCaptainComponent_Conditional_0_Template, 1, 1, "ng-container", 2)(1, IndividualTeamCaptainComponent_Conditional_1_Template, 10, 5, "app-individual-feature-shell", 3);
            i0.ɵɵtemplate(2, IndividualTeamCaptainComponent_ng_template_2_Template, 21, 20, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
        } if (rf & 2) {
            i0.ɵɵconditional(ctx.embedded ? 0 : 1);
        } }, dependencies: [NgTemplateOutlet,
            TabModule, i1.TabComponent, i1.TabItemDirective, i1.TabItemsDirective, TeamsGeneralInformationComponent,
            ButtonModule, i2.ButtonComponent, GridModule, i3.GridComponent, i3.ColumnDirective, i3.ColumnsDirective, i3.AggregateColumnDirective, i3.AggregateColumnsDirective, IndividualFeatureShellComponent,
            RouterLink,
            ReactiveFormsModule, i4.ɵNgNoValidate, i4.NgControlStatus, i4.NgControlStatusGroup, i4.FormGroupDirective, i4.FormControlName, TextBoxModule, i5.TextBoxComponent, DialogModule, i6.DialogComponent], styles: [".table-preview-box[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n}\n.table-preview-box[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  margin-top: 1rem;\n}\n.team-member-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  margin-top: 1.5rem;\n}\n.individual-table-wrap[_ngcontent-%COMP%] {\n  max-width: 100%;\n  min-width: 0;\n  max-height: none;\n  overflow: visible;\n}\n\n\n\n[_nghost-%COMP%]     .individual-table-wrap .team-members-grid.e-grid {\n  width: 100%;\n  max-width: 100%;\n  min-width: 0 !important;\n}\n\n[_nghost-%COMP%]     .individual-table-wrap .team-members-grid.e-grid .e-gridcontent > .e-content {\n  overflow-x: auto !important;\n}\n\n[_nghost-%COMP%]     .individual-table-wrap .team-members-grid.e-grid .e-headercontent {\n  overflow-x: hidden;\n}\n\n[_nghost-%COMP%]     .individual-table-wrap .team-members-grid.e-grid .e-headercontent .e-table, \n[_nghost-%COMP%]     .individual-table-wrap .team-members-grid.e-grid .e-content .e-table {\n  min-width: 620px;\n}\n\n[_nghost-%COMP%]     .individual-table-wrap .team-members-grid.e-grid .e-gridpager {\n  max-width: 100%;\n  overflow-x: auto;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IndividualTeamCaptainComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-team-captain', imports: [
                    NgTemplateOutlet,
                    TabModule,
                    TeamsGeneralInformationComponent,
                    ButtonModule,
                    GridModule,
                    IndividualFeatureShellComponent,
                    RouterLink,
                    ReactiveFormsModule,
                    TextBoxModule,
                    DialogModule,
                ], providers: [PageService, SearchService, SortService, ToolbarService], template: "@if (embedded) {\n  <ng-container [ngTemplateOutlet]=\"members\" />\n} @else {\n  <app-individual-feature-shell\n    title=\"Team\"\n    titleLight=\"Fundraising\"\n    active=\"sponsortracking\"\n    heroImage=\"/assets/individual-dashboard/donwload-QR.png\"\n  >\n    <div class=\"individual-web-actions\">\n      <a\n        ejs-button\n        routerLink=\"/individualdashboard/sponsortracking\"\n        class=\"ga-back-button btn custom-btn lightBtn py-2\"\n        >Go Back</a\n      >\n    </div>\n    <ejs-tab (selected)=\"activeTab.set($event.selectedIndex)\">\n      <e-tabitems>\n        <e-tabitem\n          [header]=\"{\n            text: 'Information',\n            iconCss: 'bi bi-info-circle',\n          }\"\n        />\n        <e-tabitem\n          [header]=\"{ text: 'Manage Members', iconCss: 'bi bi-people' }\"\n        />\n      </e-tabitems>\n    </ejs-tab>\n    @if (activeTab() === 0) {\n      <app-teams-general-information\n        [campaignId]=\"campaignId\"\n        [teamId]=\"teamId\"\n      />\n    } @else {\n      <ng-container [ngTemplateOutlet]=\"members\" />\n    }\n  </app-individual-feature-shell>\n}\n<ng-template #members>\n  <form\n    class=\"tabel-data table-preview-box\"\n    [formGroup]=\"inviteForm\"\n    (ngSubmit)=\"sendInvitations()\"\n  >\n    <label class=\"form-label\" for=\"team-invitation-emails\">Enter Email</label>\n    <ejs-textbox\n      id=\"team-invitation-emails\"\n      formControlName=\"emails\"\n      [htmlAttributes]=\"{ 'aria-label': 'Invitation email addresses' }\"\n      placeholder=\"email1@example.org; email2@example.org\"\n      (keydown.space)=\"addSemicolon($event)\"\n      [readonly]=\"busy()\"\n    />\n    @if (\n      inviteForm.controls.emails.touched && inviteForm.controls.emails.invalid\n    ) {\n      <p class=\"e-error\">\n        Enter at least one valid email address. Separate addresses with\n        semicolons.\n      </p>\n    }\n    <button\n      ejs-button\n      type=\"submit\"\n      class=\"btn custom-btn greenBtn py-2\"\n      [disabled]=\"busy() || loading() || !!errorMessage()\"\n    >\n      Send Invitations\n    </button>\n  </form>\n  @if (actionMessage()) {\n    <p role=\"status\">{{ actionMessage() }}</p>\n  }\n  @if (actionError() && !editing()) {\n    <p role=\"alert\">{{ actionError() }}</p>\n  }\n  @if (loading()) {\n    <p role=\"status\">Loading team members\u2026</p>\n  } @else if (errorMessage()) {\n    <p role=\"alert\">{{ errorMessage() }}</p>\n    <button ejs-button type=\"button\" (click)=\"retry()\">Retry</button>\n  } @else if (rows().length === 0) {\n    <p role=\"status\">No team members have joined yet.</p>\n  }\n  <div class=\"table-responsive table-shield-box individual-table-wrap\">\n    <ejs-grid\n      class=\"campaign-sync-grid team-members-grid\"\n      width=\"100%\"\n      [height]=\"320\"\n      [dataSource]=\"rows()\"\n      [allowPaging]=\"true\"\n      [allowSorting]=\"true\"\n      [pageSettings]=\"{ pageSize: 20, pageSizes: [20, 50, 100, 200] }\"\n      [toolbar]=\"['Search']\"\n    >\n      <e-columns>\n        <e-column\n          field=\"name\"\n          headerText=\"Member\"\n          width=\"180\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        ></e-column>\n        <e-column\n          field=\"member_email\"\n          headerText=\"Email\"\n          width=\"260\"\n          textAlign=\"Left\"\n          headerTextAlign=\"Left\"\n        ></e-column>\n        <e-column\n          headerText=\"Action\"\n          width=\"180\"\n          textAlign=\"Center\"\n          headerTextAlign=\"Center\"\n        >\n          <ng-template #template let-member>\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"btn-apply editbtn\"\n              aria-label=\"Edit Member\"\n              title=\"Edit Member\"\n              [disabled]=\"busy()\"\n              (click)=\"editMember(member)\"\n            >\n              <i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i>\n            </button>\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"btn-apply deleteBtnList\"\n              aria-label=\"Delete Member\"\n              title=\"Delete Member\"\n              [disabled]=\"busy()\"\n              (click)=\"deleteMember(member)\"\n            >\n              <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n            </button>\n          </ng-template>\n        </e-column>\n      </e-columns>\n    </ejs-grid>\n  </div>\n  @if (editing()) {\n    <ejs-dialog\n      header=\"Update Team Member\"\n      [visible]=\"true\"\n      [isModal]=\"true\"\n      width=\"500px\"\n      [showCloseIcon]=\"false\"\n      [closeOnEscape]=\"false\"\n    >\n      <form [formGroup]=\"memberForm\" (ngSubmit)=\"updateMember()\">\n        <label class=\"form-label\" for=\"team-member-name\">Name</label>\n        <ejs-textbox\n          id=\"team-member-name\"\n          formControlName=\"name\"\n          [htmlAttributes]=\"{ 'aria-label': 'Member name' }\"\n          [readonly]=\"busy()\"\n        />\n        @if (\n          memberForm.controls.name.touched && memberForm.controls.name.invalid\n        ) {\n          <p class=\"e-error\">Name is required.</p>\n        }\n        <label class=\"form-label\" for=\"team-member-message\">Message</label>\n        <ejs-textbox\n          id=\"team-member-message\"\n          formControlName=\"message\"\n          [htmlAttributes]=\"{ 'aria-label': 'Member message' }\"\n          [readonly]=\"busy()\"\n        />\n        @if (\n          memberForm.controls.message.touched &&\n          memberForm.controls.message.invalid\n        ) {\n          <p class=\"e-error\">Message is required.</p>\n        }\n        @if (actionError()) {\n          <p role=\"alert\">{{ actionError() }}</p>\n        }\n        <div class=\"team-member-actions\">\n          <button\n            ejs-button\n            type=\"submit\"\n            class=\"btn custom-btn greenBtn\"\n            [disabled]=\"busy()\"\n          >\n            Update\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"btn custom-btn pinkBtn\"\n            [disabled]=\"busy()\"\n            (click)=\"cancelEdit()\"\n          >\n            Cancel\n          </button>\n        </div>\n      </form>\n    </ejs-dialog>\n  }\n</ng-template>\n", styles: [".table-preview-box {\n  margin-bottom: 1.5rem;\n}\n.table-preview-box button {\n  margin-top: 1rem;\n}\n.team-member-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  margin-top: 1.5rem;\n}\n.individual-table-wrap {\n  max-width: 100%;\n  min-width: 0;\n  max-height: none;\n  overflow: visible;\n}\n\n/* Override the global campaign grid clipping rule on the actual data scroller.\n   Syncfusion synchronizes this element's scrollLeft with the column header. */\n:host ::ng-deep .individual-table-wrap .team-members-grid.e-grid {\n  width: 100%;\n  max-width: 100%;\n  min-width: 0 !important;\n}\n\n:host ::ng-deep .individual-table-wrap .team-members-grid.e-grid .e-gridcontent > .e-content {\n  overflow-x: auto !important;\n}\n\n:host ::ng-deep .individual-table-wrap .team-members-grid.e-grid .e-headercontent {\n  overflow-x: hidden;\n}\n\n:host ::ng-deep .individual-table-wrap .team-members-grid.e-grid .e-headercontent .e-table,\n:host ::ng-deep .individual-table-wrap .team-members-grid.e-grid .e-content .e-table {\n  min-width: 620px;\n}\n\n:host ::ng-deep .individual-table-wrap .team-members-grid.e-grid .e-gridpager {\n  max-width: 100%;\n  overflow-x: auto;\n}\n"] }]
    }], null, { embedded: [{
            type: Input
        }], memberCampaignId: [{
            type: Input
        }], memberTeamId: [{
            type: Input
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IndividualTeamCaptainComponent, { className: "IndividualTeamCaptainComponent", filePath: "src/app/features/individual/individual-team-captain.component.ts", lineNumber: 57 }); })();
