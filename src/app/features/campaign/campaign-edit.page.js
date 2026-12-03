import { IntakeBankAccountComponent, } from '../../shared/ui/intake-bank-account.component';
import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { AI_PURPOSE_MIN_CHARACTERS, aiPurposeMinLength, } from '../../core/config/ai-purpose-settings';
import { CodeSnippetDialogComponent, } from '../../shared/downloads/code-snippet-dialog.component';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { IndividualTeamCaptainComponent } from '../individual/individual-team-captain.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { SpeechToTextComponent } from '../../shared/ui/speech-to-text.component';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { DatePickerModule } from '@syncfusion/ej2-angular-calendars';
import { confirmAction } from '../../shared/ui/confirm-action';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component, DestroyRef, ViewChild, computed, effect, inject, signal, untracked, } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { FormBuilder, ReactiveFormsModule, Validators, } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule, MultiSelectAllModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { ColorPickerModule, NumericTextBoxModule, TextBoxModule, } from '@syncfusion/ej2-angular-inputs';
import { AccordionModule, TabModule } from '@syncfusion/ej2-angular-navigations';
import { EMPTY, Subject, catchError, exhaustMap, filter, finalize, map, switchMap, take, takeUntil, timeout, timer, } from 'rxjs';
import { appEnvironment } from '../../core/config/app-environment';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { TabSectionHeadingComponent } from '../../shared/ui/tab-section-heading/tab-section-heading.component';
import { CampaignService, } from './campaign.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-navigations";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-calendars";
import * as i4 from "@syncfusion/ej2-angular-inputs";
import * as i5 from "@syncfusion/ej2-angular-dropdowns";
import * as i6 from "@syncfusion/ej2-angular-grids";
import * as i7 from "@angular/forms";
const _c0 = ["fileInput"];
const _c1 = a0 => ({ active: a0 });
const _c2 = () => ({ maxlength: "500" });
const _c3 = (a0, a1) => ({ "is-invalid": a0, "is-valid": a1 });
const _c4 = () => ({ field: "create_date", direction: "Descending" });
const _c5 = a0 => [a0];
const _c6 = a0 => ({ columns: a0 });
const _c7 = () => [];
const _c8 = () => ({ field: "create_date_str", direction: "Descending" });
const _c9 = () => ({ text: "Information", iconCss: "bi bi-info-circle" });
const _c10 = () => ({ text: "Manage Members", iconCss: "bi bi-people" });
function CampaignEditPage_a_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 45);
    i0.ɵɵtext(1, "Go To Campaign Page");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("href", ctx_r0.publicCampaignUrl(), i0.ɵɵsanitizeUrl);
} }
function CampaignEditPage_p_34_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 46);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.statusType());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function CampaignEditPage_button_39_img_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 49);
} }
function CampaignEditPage_button_39_ng_template_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 50);
} if (rf & 2) {
    const tab_r3 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", tab_r3.icon, i0.ɵɵsanitizeUrl);
} }
function CampaignEditPage_button_39_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 47);
    i0.ɵɵlistener("click", function CampaignEditPage_button_39_Template_button_click_0_listener() { const tab_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectTab(tab_r3.id)); });
    i0.ɵɵtemplate(1, CampaignEditPage_button_39_img_1_Template, 1, 0, "img", 48)(2, CampaignEditPage_button_39_ng_template_2_Template, 1, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementStart(4, "span");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const tab_r3 = ctx.$implicit;
    const campaignTabIcon_r4 = i0.ɵɵreference(3);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(4, _c1, ctx_r0.activeTab() === tab_r3.id));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", tab_r3.id === "information")("ngIfElse", campaignTabIcon_r4);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(tab_r3.label);
} }
function CampaignEditPage_section_42_div_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 57)(1, "div", 58)(2, "div", 59);
    i0.ɵɵelement(3, "i", 60);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 61)(5, "div", 62)(6, "label", 63);
    i0.ɵɵtext(7, "Expert Mode");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "small", 64);
    i0.ɵɵtext(9, "Turn on Expert Mode to create your campaign without AI.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(10, "ejs-switch", 65);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(10);
    i0.ɵɵproperty("disabled", ctx_r0.aiRecommendationLoading());
    i0.ɵɵcontrol();
} }
function CampaignEditPage_section_42_section_3_small_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 84);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.aiRecommendationMessage());
} }
function CampaignEditPage_section_42_section_3_button_25_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 85);
    i0.ɵɵlistener("click", function CampaignEditPage_section_42_section_3_button_25_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r6); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.nextCampaignStep()); });
    i0.ɵɵtext(1, " Next ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("disabled", ctx_r0.aiRecommendationLoading());
} }
function CampaignEditPage_section_42_section_3_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 66)(1, "div", 67)(2, "div", 68);
    i0.ɵɵtext(3, "1");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div")(5, "span", 69);
    i0.ɵɵtext(6, "Purpose");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "h2", 70);
    i0.ɵɵtext(8, "Tell us about your campaign.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "p", 71);
    i0.ɵɵtext(10, " Share a simple statement. Our AI will do the rest. ");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(11, "div", 72)(12, "label", 73);
    i0.ɵɵtext(13, "Purpose");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "div", 74);
    i0.ɵɵelement(15, "ejs-textbox", 75);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(16, "app-speech-to-text", 76);
    i0.ɵɵlistener("textChange", function CampaignEditPage_section_42_section_3_Template_app_speech_to_text_textChange_16_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.appendSpeech($event)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(17, "div", 77)(18, "small", 78);
    i0.ɵɵtext(19);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(20, CampaignEditPage_section_42_section_3_small_20_Template, 2, 1, "small", 79);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(21, "div", 80)(22, "button", 81);
    i0.ɵɵlistener("click", function CampaignEditPage_section_42_section_3_Template_button_click_22_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.generateAiRecommendation()); });
    i0.ɵɵelement(23, "i", 82);
    i0.ɵɵtext(24);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(25, CampaignEditPage_section_42_section_3_button_25_Template, 2, 1, "button", 83);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(15);
    i0.ɵɵproperty("multiline", true)("htmlAttributes", i0.ɵɵpureFunction0(7, _c2));
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("Enter at least ", ctx_r0.purposeMinimum, " characters.");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.aiRecommendationMessage());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.aiRecommendationLoading());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.aiRecommendationLoading() ? "Generating..." : "Start Recommendation", " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.aiCampaignDataReady());
} }
function CampaignEditPage_section_42_section_4_div_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 67)(1, "div", 68);
    i0.ɵɵtext(2, "2");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div")(4, "span", 69);
    i0.ɵɵtext(5, "Campaign Draft Step");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "h2", 70);
    i0.ɵɵtext(7, "Our Recommendation");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "p", 71);
    i0.ɵɵtext(9, " Review and edit your campaign details before publishing. ");
    i0.ɵɵelementEnd()()();
} }
function CampaignEditPage_section_42_section_4_div_2_small_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 149);
    i0.ɵɵtext(1, "Name is required");
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_42_section_4_div_2_small_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 149);
    i0.ɵɵtext(1, "Tagline is required");
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_42_section_4_div_2_div_23_small_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 149);
    i0.ɵɵtext(1, "Amount goal must be a positive number");
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_42_section_4_div_2_div_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 150);
    i0.ɵɵelement(1, "ejs-numerictextbox", 151);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(2, CampaignEditPage_section_42_section_4_div_2_div_23_small_2_Template, 2, 0, "small", 96);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵproperty("min", 0);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showFieldError("goal_amount"));
} }
function CampaignEditPage_section_42_section_4_div_2_div_32_small_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 149);
    i0.ɵɵtext(1, "Start Date is required");
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_42_section_4_div_2_div_32_small_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 149);
    i0.ɵɵtext(1, "End Date is required");
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_42_section_4_div_2_div_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 152)(1, "div")(2, "label", 153);
    i0.ɵɵtext(3, "Start Date");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "ejs-datepicker", 154);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(5, CampaignEditPage_section_42_section_4_div_2_div_32_small_5_Template, 2, 0, "small", 96);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div")(7, "label", 155);
    i0.ɵɵtext(8, "End Date");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(9, "ejs-datepicker", 156);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(10, CampaignEditPage_section_42_section_4_div_2_div_32_small_10_Template, 2, 0, "small", 96);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showFieldError("start_date"));
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showFieldError("end_date"));
} }
function CampaignEditPage_section_42_section_4_div_2_small_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 149);
    i0.ɵɵtext(1, "Description is required");
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_42_section_4_div_2_img_45_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 157);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵproperty("src", ctx_r0.imagePreview(), i0.ɵɵsanitizeUrl);
} }
function CampaignEditPage_section_42_section_4_div_2_button_46_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 158);
    i0.ɵɵlistener("keydown", function CampaignEditPage_section_42_section_4_div_2_button_46_Template_button_keydown_0_listener($event) { return $event.stopPropagation(); })("click", function CampaignEditPage_section_42_section_4_div_2_button_46_Template_button_click_0_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(4); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r0.removeImage($event)); });
    i0.ɵɵelement(1, "i", 159);
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_42_section_4_div_2_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 90)(1, "div", 91)(2, "section", 92)(3, "h2");
    i0.ɵɵtext(4, "Campaign Details");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 93)(6, "label", 94);
    i0.ɵɵtext(7, "Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(8, "ejs-textbox", 95);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(9, CampaignEditPage_section_42_section_4_div_2_small_9_Template, 2, 0, "small", 96);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "div", 93)(11, "label", 97);
    i0.ɵɵtext(12, "Tagline");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(13, "ejs-textbox", 98);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(14, CampaignEditPage_section_42_section_4_div_2_small_14_Template, 2, 0, "small", 96);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "div", 99)(16, "div", 100);
    i0.ɵɵelement(17, "i", 101);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "div", 61)(19, "div", 62)(20, "label", 102);
    i0.ɵɵtext(21, "Goal");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(22, "ejs-switch", 103);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(23, CampaignEditPage_section_42_section_4_div_2_div_23_Template, 3, 2, "div", 104);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(24, "div", 99)(25, "div", 105);
    i0.ɵɵelement(26, "i", 106);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "div", 61)(28, "div", 62)(29, "label", 107);
    i0.ɵɵtext(30, "Deadline");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(31, "ejs-switch", 108);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(32, CampaignEditPage_section_42_section_4_div_2_div_32_Template, 11, 2, "div", 109);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(33, "div", 110)(34, "label", 111);
    i0.ɵɵtext(35, "Campaign Description");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(36, "ejs-textbox", 112);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(37, CampaignEditPage_section_42_section_4_div_2_small_37_Template, 2, 0, "small", 96);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(38, "section", 113)(39, "h2");
    i0.ɵɵtext(40, "Media & Visibility");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(41, "div", 93)(42, "label", 114);
    i0.ɵɵtext(43, "Image");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(44, "div", 115);
    i0.ɵɵtemplate(45, CampaignEditPage_section_42_section_4_div_2_img_45_Template, 1, 1, "img", 116)(46, CampaignEditPage_section_42_section_4_div_2_button_46_Template, 2, 0, "button", 117);
    i0.ɵɵelementStart(47, "app-file-picker", 118);
    i0.ɵɵlistener("selected", function CampaignEditPage_section_42_section_4_div_2_Template_app_file_picker_selected_47_listener($event) { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.uploadImage($event)); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(48, "div", 93)(49, "label", 119);
    i0.ɵɵtext(50, "YouTube Video Link");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(51, "ejs-textbox", 120);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(52, "div", 99)(53, "div", 121);
    i0.ɵɵelement(54, "i", 122);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(55, "div", 123)(56, "div")(57, "label", 124);
    i0.ɵɵtext(58, "Show Detail");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(59, "small");
    i0.ɵɵtext(60, "Display amount raised and contributions.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(61, "ejs-switch", 125);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(62, "div", 99)(63, "div", 126);
    i0.ɵɵelement(64, "i", 127);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(65, "div", 123)(66, "div")(67, "label", 128);
    i0.ɵɵtext(68, "Enable Social Sharing");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(69, "small");
    i0.ɵɵtext(70, "Allow donors to share the campaign.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(71, "ejs-switch", 129);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(72, "div", 130)(73, "h3", 131);
    i0.ɵɵtext(74, "Call To Action Buttons");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(75, "small", 132);
    i0.ɵɵelement(76, "i", 133);
    i0.ɵɵtext(77, " Turn off all buttons if you want donors to use the QR code only.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(78, "div", 134)(79, "label", 135);
    i0.ɵɵtext(80, "Give Now");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(81, "ejs-switch", 136);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(82, "div", 134)(83, "label", 137);
    i0.ɵɵtext(84, "Recurring Donation");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(85, "ejs-switch", 138);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(86, "div", 134)(87, "label", 139);
    i0.ɵɵtext(88, "Pledge Future Donation");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(89, "ejs-switch", 140);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(90, "div", 134)(91, "label", 141);
    i0.ɵɵtext(92, "Sponsor");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(93, "ejs-switch", 142);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(94, "p", 143);
    i0.ɵɵelement(95, "i", 133);
    i0.ɵɵtext(96, " You can edit all campaign details before publishing. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(97, "div", 144)(98, "button", 145);
    i0.ɵɵlistener("click", function CampaignEditPage_section_42_section_4_div_2_Template_button_click_98_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.backCampaignStep()); });
    i0.ɵɵelement(99, "i", 146);
    i0.ɵɵtext(100, " Previous ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(101, "button", 147);
    i0.ɵɵlistener("click", function CampaignEditPage_section_42_section_4_div_2_Template_button_click_101_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.saveCampaign(false)); });
    i0.ɵɵtext(102, " Save ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(103, "button", 148);
    i0.ɵɵlistener("click", function CampaignEditPage_section_42_section_4_div_2_Template_button_click_103_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.saveCampaign(true)); });
    i0.ɵɵtext(104, " Publish ");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(8);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showFieldError("name"));
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showFieldError("tagline"));
    i0.ɵɵadvance(8);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.campaignForm.controls.has_target_goal.value);
    i0.ɵɵadvance(8);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.campaignForm.controls.has_target_timeframe.value);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showFieldError("description"));
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("ngIf", ctx_r0.imagePreview());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.imagePreview());
    i0.ɵɵadvance(5);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(10);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(10);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(10);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("disabled", ctx_r0.saving() || ctx_r0.aiRecommendationLoading());
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r0.saving() || ctx_r0.aiRecommendationLoading());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.campaignForm.invalid || ctx_r0.saving() || ctx_r0.aiRecommendationLoading());
} }
function CampaignEditPage_section_42_section_4_div_3_small_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 149);
    i0.ɵɵtext(1, "Name is required");
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_42_section_4_div_3_small_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 149);
    i0.ɵɵtext(1, "Tagline is required");
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_42_section_4_div_3_small_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 215);
    i0.ɵɵtext(1, "Amount goal must be a positive number");
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_42_section_4_div_3_small_40_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 149);
    i0.ɵɵtext(1, "Start Date is required");
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_42_section_4_div_3_small_47_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 149);
    i0.ɵɵtext(1, "End Date is required");
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_42_section_4_div_3_small_52_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 149);
    i0.ɵɵtext(1, "Description is required");
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_42_section_4_div_3_ng_container_60_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 216);
    i0.ɵɵelement(2, "img", 217);
    i0.ɵɵelementStart(3, "button", 218);
    i0.ɵɵlistener("keydown", function CampaignEditPage_section_42_section_4_div_3_ng_container_60_Template_button_keydown_3_listener($event) { return $event.stopPropagation(); })("click", function CampaignEditPage_section_42_section_4_div_3_ng_container_60_Template_button_click_3_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r0 = i0.ɵɵnextContext(4); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r0.removeImage($event)); });
    i0.ɵɵelement(4, "i", 159);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("src", ctx_r0.imagePreview(), i0.ɵɵsanitizeUrl);
} }
function CampaignEditPage_section_42_section_4_div_3_ng_template_61_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 219);
    i0.ɵɵelement(1, "img", 220);
    i0.ɵɵelementStart(2, "p");
    i0.ɵɵtext(3, "Upload image or Drag image here");
    i0.ɵɵelementEnd()();
} }
function CampaignEditPage_section_42_section_4_div_3_div_69_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 197)(1, "label", 221);
    i0.ɵɵtext(2, "Make available on Web Page");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-switch", 222);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
} }
function CampaignEditPage_section_42_section_4_div_3_button_104_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 223);
    i0.ɵɵlistener("click", function CampaignEditPage_section_42_section_4_div_3_button_104_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r12); const ctx_r0 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r0.saveCampaign(false)); });
    i0.ɵɵtext(1, " SAVE DRAFT ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(4);
    i0.ɵɵproperty("disabled", ctx_r0.saving());
} }
function CampaignEditPage_section_42_section_4_div_3_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 160)(1, "div", 161)(2, "h2", 162);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "div", 91)(5, "section", 92)(6, "h2");
    i0.ɵɵtext(7, "Campaign Details");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div", 163)(9, "label", 164);
    i0.ɵɵtext(10, "Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(11, "ejs-textbox", 165);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(12, CampaignEditPage_section_42_section_4_div_3_small_12_Template, 2, 0, "small", 96);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "div", 163)(14, "label", 166);
    i0.ɵɵtext(15, "Tagline");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(16, "ejs-textbox", 167);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(17, CampaignEditPage_section_42_section_4_div_3_small_17_Template, 2, 0, "small", 96);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "div", 168);
    i0.ɵɵelement(19, "ejs-switch", 169);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(20, "label", 170);
    i0.ɵɵtext(21, "Has Target Goal ");
    i0.ɵɵelementStart(22, "span", 171);
    i0.ɵɵtext(23, "*");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(24, "div", 172)(25, "span", 173);
    i0.ɵɵtext(26, "$");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(27, "ejs-numerictextbox", 174);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(28, CampaignEditPage_section_42_section_4_div_3_small_28_Template, 2, 0, "small", 175);
    i0.ɵɵelementStart(29, "div", 168);
    i0.ɵɵelement(30, "ejs-switch", 176);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(31, "label", 177);
    i0.ɵɵtext(32, "Has Timeframe");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(33, "div", 178)(34, "div", 179)(35, "div", 163)(36, "label", 180);
    i0.ɵɵtext(37, "Start Date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(38, "span", 181);
    i0.ɵɵelement(39, "ejs-datepicker", 182);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(40, CampaignEditPage_section_42_section_4_div_3_small_40_Template, 2, 0, "small", 96);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(41, "div", 183)(42, "div", 163)(43, "label", 184);
    i0.ɵɵtext(44, "End Date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(45, "span", 181);
    i0.ɵɵelement(46, "ejs-datepicker", 185);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(47, CampaignEditPage_section_42_section_4_div_3_small_47_Template, 2, 0, "small", 96);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(48, "div", 186)(49, "label", 187);
    i0.ɵɵtext(50, "Description");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(51, "ejs-textbox", 188);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(52, CampaignEditPage_section_42_section_4_div_3_small_52_Template, 2, 0, "small", 96);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(53, "section", 113)(54, "h2");
    i0.ɵɵtext(55, "Media & Visibility");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(56, "div", 189)(57, "label", 114);
    i0.ɵɵtext(58, "Image");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(59, "div", 190);
    i0.ɵɵlistener("click", function CampaignEditPage_section_42_section_4_div_3_Template_div_click_59_listener() { i0.ɵɵrestoreView(_r9); const fileInput_r10 = i0.ɵɵreference(64); return i0.ɵɵresetView(fileInput_r10.click()); });
    i0.ɵɵtemplate(60, CampaignEditPage_section_42_section_4_div_3_ng_container_60_Template, 5, 1, "ng-container", 191)(61, CampaignEditPage_section_42_section_4_div_3_ng_template_61_Template, 4, 0, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementStart(63, "app-file-picker", 192, 2);
    i0.ɵɵlistener("selected", function CampaignEditPage_section_42_section_4_div_3_Template_app_file_picker_selected_63_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.uploadImage($event)); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(65, "div", 163)(66, "label", 193);
    i0.ɵɵtext(67, "YouTube Video Link");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(68, "ejs-textbox", 194);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(69, CampaignEditPage_section_42_section_4_div_3_div_69_Template, 4, 0, "div", 195);
    i0.ɵɵelement(70, "hr", 196);
    i0.ɵɵelementStart(71, "div", 197)(72, "label", 198);
    i0.ɵɵtext(73, "Show Detail");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(74, "ejs-switch", 199);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(75, "div", 197)(76, "label", 200);
    i0.ɵɵtext(77, "Enable Social Sharing");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(78, "ejs-switch", 201);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(79, "div", 93)(80, "label", 202);
    i0.ɵɵtext(81, "Call To Action Buttons");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(82, "small", 203)(83, "span", 204);
    i0.ɵɵtext(84, "\u25C7");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(85, " Turn off all buttons if you want donors to use the QR code only.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(86, "div", 205)(87, "div", 206)(88, "label", 114);
    i0.ɵɵtext(89, "Give Now");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(90, "ejs-switch", 207);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(91, "div", 206)(92, "label", 114);
    i0.ɵɵtext(93, "Recurring Donation");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(94, "ejs-switch", 208);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(95, "div", 206)(96, "label", 114);
    i0.ɵɵtext(97, "Pledge Future Donation");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(98, "ejs-switch", 209);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(99, "div", 210)(100, "label", 114);
    i0.ɵɵtext(101, "Sponsor");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(102, "ejs-switch", 211);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵelementStart(103, "div", 212);
    i0.ɵɵtemplate(104, CampaignEditPage_section_42_section_4_div_3_button_104_Template, 2, 1, "button", 213);
    i0.ɵɵelementStart(105, "button", 214);
    i0.ɵɵlistener("click", function CampaignEditPage_section_42_section_4_div_3_Template_button_click_105_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.saveCampaign(true)); });
    i0.ɵɵtext(106);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const uploadPlaceholder_r13 = i0.ɵɵreference(62);
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.isEditMode() ? "Edit Campaign" : "Create Campaign", " ");
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction2(18, _c3, ctx_r0.showFieldError("name"), ctx_r0.campaignForm.controls.name.valid));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showFieldError("name"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction2(21, _c3, ctx_r0.showFieldError("tagline"), ctx_r0.campaignForm.controls.tagline.valid));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showFieldError("tagline"));
    i0.ɵɵadvance(2);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("min", 0);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showFieldError("goal_amount"));
    i0.ɵɵadvance(2);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(9);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showFieldError("start_date"));
    i0.ɵɵadvance(6);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showFieldError("end_date"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("multiline", true)("ngClass", i0.ɵɵpureFunction2(24, _c3, ctx_r0.showFieldError("description"), ctx_r0.campaignForm.controls.description.valid));
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showFieldError("description"));
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("ngIf", ctx_r0.imagePreview())("ngIfElse", uploadPlaceholder_r13);
    i0.ɵɵadvance(8);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.isEditMode());
    i0.ɵɵadvance(5);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(12);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", !ctx_r0.isEditMode());
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.campaignForm.invalid || ctx_r0.saving());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.isEditMode() ? "Update Campaign" : "PUBLISH", " ");
} }
function CampaignEditPage_section_42_section_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 86);
    i0.ɵɵtemplate(1, CampaignEditPage_section_42_section_4_div_1_Template, 10, 0, "div", 87)(2, CampaignEditPage_section_42_section_4_div_2_Template, 105, 11, "div", 88)(3, CampaignEditPage_section_42_section_4_div_3_Template, 107, 27, "div", 89);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r0.isEditMode() && !ctx_r0.expertModeToggle());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r0.isEditMode() && !ctx_r0.expertModeToggle());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.isEditMode() || ctx_r0.expertModeToggle());
} }
function CampaignEditPage_section_42_section_5_a_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 234);
    i0.ɵɵtext(1, "View Campaign");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("href", ctx_r0.publicCampaignUrl(), i0.ɵɵsanitizeUrl);
} }
function CampaignEditPage_section_42_section_5_Template(rf, ctx) { if (rf & 1) {
    const _r14 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 224)(1, "div", 67)(2, "div", 225);
    i0.ɵɵtext(3, "3");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div")(5, "span", 226);
    i0.ɵɵtext(6, "Publish Campaign Step");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "h2", 70);
    i0.ɵɵtext(8, "Congratulations, Your Campaign is Live!");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "p", 71);
    i0.ɵɵtext(10, " Your campaign has been successfully created. ");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(11, "div", 227)(12, "div", 228);
    i0.ɵɵelement(13, "i", 229);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "h3");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "p", 230);
    i0.ɵɵtext(17, "Your campaign is ready to share.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "div", 231)(19, "button", 232);
    i0.ɵɵlistener("click", function CampaignEditPage_section_42_section_5_Template_button_click_19_listener() { i0.ɵɵrestoreView(_r14); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.startNewCampaign()); });
    i0.ɵɵtext(20, " Create Campaign ");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(21, CampaignEditPage_section_42_section_5_a_21_Template, 2, 1, "a", 233);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(15);
    i0.ɵɵtextInterpolate(ctx_r0.campaignForm.controls.name.value || "Campaign");
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("ngIf", ctx_r0.publicCampaignUrl());
} }
function CampaignEditPage_section_42_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 51);
    i0.ɵɵtemplate(1, CampaignEditPage_section_42_div_1_Template, 11, 1, "div", 52);
    i0.ɵɵelementStart(2, "div", 53);
    i0.ɵɵlistener("keydown.enter", function CampaignEditPage_section_42_Template_div_keydown_enter_2_listener($event) { return $event.preventDefault(); });
    i0.ɵɵtemplate(3, CampaignEditPage_section_42_section_3_Template, 26, 8, "section", 54)(4, CampaignEditPage_section_42_section_4_Template, 4, 3, "section", 55)(5, CampaignEditPage_section_42_section_5_Template, 22, 2, "section", 56);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("formGroup", ctx_r0.campaignForm);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r0.isEditMode());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", !ctx_r0.isEditMode() && !ctx_r0.expertModeToggle() && ctx_r0.currentCampaignStep() === 1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.isEditMode() || ctx_r0.expertModeToggle() || ctx_r0.currentCampaignStep() === 2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r0.openedForEditing && ctx_r0.campaignPublished() && ctx_r0.currentCampaignStep() === 3);
} }
function CampaignEditPage_section_43_form_10_Template(rf, ctx) { if (rf & 1) {
    const _r16 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 250);
    i0.ɵɵlistener("ngSubmit", function CampaignEditPage_section_43_form_10_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r16); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.saveUpdate()); });
    i0.ɵɵelementStart(1, "div", 251)(2, "div", 252)(3, "label", 114);
    i0.ɵɵtext(4, "Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(5, "ejs-textbox", 253);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 252)(7, "label", 114);
    i0.ɵɵtext(8, "Description");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(9, "ejs-textbox", 254);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "div", 255)(11, "button", 256);
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "button", 257);
    i0.ɵɵlistener("click", function CampaignEditPage_section_43_form_10_Template_button_click_13_listener() { i0.ɵɵrestoreView(_r16); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.toggleUpdateForm()); });
    i0.ɵɵtext(14, " Cancel ");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("formGroup", ctx_r0.updateForm);
    i0.ɵɵadvance(5);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.updateForm.invalid || ctx_r0.saving());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.editingUpdateId() ? "Update" : "Save", " ");
} }
function CampaignEditPage_section_43_ng_template_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const data_r17 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵtextInterpolate(ctx_r0.formatDisplayDate(data_r17.create_date));
} }
function CampaignEditPage_section_43_ng_template_21_Template(rf, ctx) { if (rf & 1) {
    const _r18 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 258);
    i0.ɵɵlistener("click", function CampaignEditPage_section_43_ng_template_21_Template_button_click_0_listener() { const data_r19 = i0.ɵɵrestoreView(_r18).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.editUpdate(data_r19)); });
    i0.ɵɵelement(1, "i", 259);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 260);
    i0.ɵɵlistener("click", function CampaignEditPage_section_43_ng_template_21_Template_button_click_2_listener() { const data_r19 = i0.ɵɵrestoreView(_r18).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.deleteUpdate(data_r19)); });
    i0.ɵɵelement(3, "i", 159);
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_43_Template(rf, ctx) { if (rf & 1) {
    const _r15 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 235)(1, "div", 236)(2, "div", 237)(3, "label", 238)(4, "span", 239);
    i0.ɵɵtext(5, "Search campaign updates");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "ejs-textbox", 240);
    i0.ɵɵlistener("input", function CampaignEditPage_section_43_Template_ejs_textbox_input_6_listener($event) { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.updateSearch.set(ctx_r0.inputValue($event.event))); });
    i0.ɵɵelementEnd();
    i0.ɵɵelement(7, "span", 241);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "button", 242);
    i0.ɵɵlistener("click", function CampaignEditPage_section_43_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.toggleUpdateForm()); });
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(10, CampaignEditPage_section_43_form_10_Template, 15, 4, "form", 243);
    i0.ɵɵelementStart(11, "div", 244)(12, "ejs-grid", 245, 3)(14, "e-columns")(15, "e-column", 246);
    i0.ɵɵtemplate(16, CampaignEditPage_section_43_ng_template_16_Template, 1, 1, "ng-template", null, 4, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(18, "e-column", 247)(19, "e-column", 248);
    i0.ɵɵelementStart(20, "e-column", 249);
    i0.ɵɵtemplate(21, CampaignEditPage_section_43_ng_template_21_Template, 4, 0, "ng-template", null, 4, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()()()();
} if (rf & 2) {
    const platformDateGrid1_r20 = i0.ɵɵreference(13);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("value", ctx_r0.updateSearch())("showClearButton", true);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.showUpdateForm() ? "Close" : "Add Updates", " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showUpdateForm());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(15, _c6, i0.ɵɵpureFunction1(13, _c5, i0.ɵɵpureFunction0(12, _c4))))("dataSource", ctx_r0.filteredUpdates())("allowPaging", true)("allowSorting", true)("pageSettings", ctx_r0.pageSettings)("enableHover", false)("allowSelection", false);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid1_r20, "create_date"));
} }
function CampaignEditPage_section_44_ng_template_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtext(1, "Color");
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_44_ng_template_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 283)(1, "div", 284)(2, "label");
    i0.ɵɵtext(3, "Background Color");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 285);
    i0.ɵɵelement(5, "input", 286);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(6, "span");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "p");
    i0.ɵɵtext(9, "Note: Affects the background.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "div", 284)(11, "label");
    i0.ɵɵtext(12, "Primary Color");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "div", 285);
    i0.ɵɵelement(14, "input", 287);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(15, "span");
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(17, "p");
    i0.ɵɵtext(18, "Note: Affects the header and interactive elements.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "div", 284)(20, "label");
    i0.ɵɵtext(21, "Button Color");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "div", 285);
    i0.ɵɵelement(23, "input", 288);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(24, "span");
    i0.ɵɵtext(25);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(26, "p");
    i0.ɵɵtext(27, "Note: Affects the buttons on your form.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(28, "div", 284)(29, "label");
    i0.ɵɵtext(30, "Button Text Color");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(31, "div", 285);
    i0.ɵɵelement(32, "input", 289);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(33, "span");
    i0.ɵɵtext(34);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(35, "p");
    i0.ɵɵtext(36, "Note: Affects the buttons on your form.");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(5);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.intakeForm.controls.backgroundColor.value);
    i0.ɵɵadvance(7);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.intakeForm.controls.primaryColor.value);
    i0.ɵɵadvance(7);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.intakeForm.controls.buttonColor.value);
    i0.ɵɵadvance(7);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.intakeForm.controls.buttonTextColor.value);
} }
function CampaignEditPage_section_44_ng_template_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtext(1, "Layout");
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_44_ng_template_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 283)(1, "label", 290)(2, "span");
    i0.ɵɵtext(3, "Display Image");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "ejs-switch", 291);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "label");
    i0.ɵɵtext(6, "Call To Action ");
    i0.ɵɵelement(7, "ejs-textbox", 292);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
} }
function CampaignEditPage_section_44_ng_template_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtext(1, "Amounts");
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_44_ng_template_18_For_5_Template(rf, ctx) { if (rf & 1) {
    const _r23 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 294)(1, "label");
    i0.ɵɵtext(2, "Amount ");
    i0.ɵɵelement(3, "ejs-numerictextbox", 298);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "label");
    i0.ɵɵtext(5, "Description ");
    i0.ɵɵelement(6, "ejs-textbox", 299);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "button", 300);
    i0.ɵɵlistener("click", function CampaignEditPage_section_44_ng_template_18_For_5_Template_button_click_7_listener() { const ɵ$index_911_r24 = i0.ɵɵrestoreView(_r23).$index; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.removeDonationAmount(ɵ$index_911_r24)); });
    i0.ɵɵelement(8, "i", 159);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ɵ$index_911_r24 = ctx.$index;
    i0.ɵɵproperty("formGroupName", ɵ$index_911_r24);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("min", 1);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
} }
function CampaignEditPage_section_44_ng_template_18_Template(rf, ctx) { if (rf & 1) {
    const _r22 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 283)(1, "div", 293)(2, "h4");
    i0.ɵɵtext(3, "Predefined Amounts");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(4, CampaignEditPage_section_44_ng_template_18_For_5_Template, 9, 2, "div", 294, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementStart(6, "button", 295);
    i0.ɵɵlistener("click", function CampaignEditPage_section_44_ng_template_18_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r22); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.addDonationAmount()); });
    i0.ɵɵtext(7, " Add Amount ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "label");
    i0.ɵɵtext(9, "Minimum Donation Amount ");
    i0.ɵɵelement(10, "ejs-numerictextbox", 296);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "label", 290)(12, "span");
    i0.ɵɵtext(13, "Allow Custom Donation");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(14, "ejs-switch", 297);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵrepeater(ctx_r0.intakeForm.controls.predefinedAmounts.controls);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("min", 1);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
} }
function CampaignEditPage_section_44_ng_template_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtext(1, "Payment Methods");
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_44_ng_template_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 283)(1, "label", 290)(2, "span");
    i0.ɵɵtext(3, "Payer Cover Fee");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "ejs-switch", 301);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "label", 290)(6, "span");
    i0.ɵɵtext(7, "ACH Payment");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(8, "ejs-switch", 302);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "label", 290)(10, "span");
    i0.ɵɵtext(11, "Venmo Payment");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(12, "ejs-switch", 303);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "label", 290)(14, "span");
    i0.ɵɵtext(15, "PayPal Payment");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(16, "ejs-switch", 304);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
} }
function CampaignEditPage_section_44_ng_template_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtext(1, "Intervals and Labels");
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_44_ng_template_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 283)(1, "label");
    i0.ɵɵtext(2, "Donation Button Label ");
    i0.ɵɵelement(3, "ejs-dropdownlist", 305);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "label");
    i0.ɵɵtext(5, "Donation Intervals ");
    i0.ɵɵelement(6, "ejs-multiselect", 306);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "label");
    i0.ɵɵtext(8, "Default Interval ");
    i0.ɵɵelement(9, "ejs-dropdownlist", 307);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "label");
    i0.ɵɵtext(11, "Recommended Interval ");
    i0.ɵɵelement(12, "ejs-dropdownlist", 308);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.intakeButtonLabels)("allowFiltering", true)("zIndex", 1100);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.intakeIntervals)("showSelectAll", true)("allowFiltering", true)("zIndex", 1100);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.intakeForm.controls.recurringFrequencies.value || i0.ɵɵpureFunction0(14, _c7))("allowFiltering", true)("zIndex", 1100);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.intakeForm.controls.recurringFrequencies.value || i0.ɵɵpureFunction0(15, _c7))("showClearButton", true)("allowFiltering", true)("zIndex", 1100);
    i0.ɵɵcontrol();
} }
function CampaignEditPage_section_44_ng_template_31_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtext(1, "Tracking and Additional Payment Methods");
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_44_ng_template_33_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Tracking Label ");
    i0.ɵɵelement(2, "ejs-textbox", 314);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "label");
    i0.ɵɵtext(4, "Tracking Codes ");
    i0.ɵɵelement(5, "ejs-textbox", 315);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
} }
function CampaignEditPage_section_44_ng_template_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 283)(1, "label");
    i0.ɵɵtext(2, "Allow Tracking Code ");
    i0.ɵɵelement(3, "ejs-switch", 309);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(4, CampaignEditPage_section_44_ng_template_33_Conditional_4_Template, 6, 0);
    i0.ɵɵelementStart(5, "label");
    i0.ɵɵtext(6, "Google and Apple Pay ");
    i0.ɵɵelement(7, "ejs-switch", 310);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "label");
    i0.ɵɵtext(9, "Crypto - Stablecoin ");
    i0.ɵɵelement(10, "ejs-switch", 311);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "label");
    i0.ɵɵtext(12, "PayPal Commerce PayPal ");
    i0.ɵɵelement(13, "ejs-switch", 312);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "label");
    i0.ɵɵtext(15, "PayPal Commerce Venmo ");
    i0.ɵɵelement(16, "ejs-switch", 313);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.intakeForm.controls.allowTrackingCode.value ? 4 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
} }
function CampaignEditPage_section_44_ng_template_36_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtext(1, "Bank Account");
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_44_ng_template_38_Template(rf, ctx) { if (rf & 1) {
    const _r25 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-intake-bank-account", 316);
    i0.ɵɵlistener("selectedChange", function CampaignEditPage_section_44_ng_template_38_Template_app_intake_bank_account_selectedChange_0_listener($event) { i0.ɵɵrestoreView(_r25); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.intakeBankAccount.set($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("organizationId", ctx_r0.organizationId())("selected", ctx_r0.intakeBankAccount());
} }
function CampaignEditPage_section_44_Template(rf, ctx) { if (rf & 1) {
    const _r21 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 235)(1, "form", 261);
    i0.ɵɵlistener("ngSubmit", function CampaignEditPage_section_44_Template_form_ngSubmit_1_listener() { i0.ɵɵrestoreView(_r21); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.saveIntake()); });
    i0.ɵɵelementStart(2, "div", 262)(3, "ejs-accordion", 263)(4, "e-accordionitems")(5, "e-accordionitem", 264);
    i0.ɵɵtemplate(6, CampaignEditPage_section_44_ng_template_6_Template, 2, 0, "ng-template", null, 5, i0.ɵɵtemplateRefExtractor)(8, CampaignEditPage_section_44_ng_template_8_Template, 37, 4, "ng-template", null, 6, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "e-accordionitem");
    i0.ɵɵtemplate(11, CampaignEditPage_section_44_ng_template_11_Template, 2, 0, "ng-template", null, 5, i0.ɵɵtemplateRefExtractor)(13, CampaignEditPage_section_44_ng_template_13_Template, 8, 0, "ng-template", null, 6, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "e-accordionitem");
    i0.ɵɵtemplate(16, CampaignEditPage_section_44_ng_template_16_Template, 2, 0, "ng-template", null, 5, i0.ɵɵtemplateRefExtractor)(18, CampaignEditPage_section_44_ng_template_18_Template, 15, 1, "ng-template", null, 6, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "e-accordionitem");
    i0.ɵɵtemplate(21, CampaignEditPage_section_44_ng_template_21_Template, 2, 0, "ng-template", null, 5, i0.ɵɵtemplateRefExtractor)(23, CampaignEditPage_section_44_ng_template_23_Template, 17, 0, "ng-template", null, 6, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "e-accordionitem");
    i0.ɵɵtemplate(26, CampaignEditPage_section_44_ng_template_26_Template, 2, 0, "ng-template", null, 5, i0.ɵɵtemplateRefExtractor)(28, CampaignEditPage_section_44_ng_template_28_Template, 13, 16, "ng-template", null, 6, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "e-accordionitem");
    i0.ɵɵtemplate(31, CampaignEditPage_section_44_ng_template_31_Template, 2, 0, "ng-template", null, 5, i0.ɵɵtemplateRefExtractor)(33, CampaignEditPage_section_44_ng_template_33_Template, 17, 1, "ng-template", null, 6, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(35, "e-accordionitem");
    i0.ɵɵtemplate(36, CampaignEditPage_section_44_ng_template_36_Template, 2, 0, "ng-template", null, 5, i0.ɵɵtemplateRefExtractor)(38, CampaignEditPage_section_44_ng_template_38_Template, 1, 2, "ng-template", null, 6, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(40, "div", 265)(41, "div", 266)(42, "div", 267);
    i0.ɵɵtext(43);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(44, "div", 268)(45, "span");
    i0.ɵɵtext(46, "Contact Info & Amount Frequency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(47, "strong");
    i0.ɵɵtext(48, "1 / 2");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(49, "div", 269)(50, "h3");
    i0.ɵɵtext(51);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(52, "p")(53, "strong");
    i0.ɵɵtext(54, "i");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(55, " You can log in to edit your recurring donation any time. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(56, "label", 270)(57, "span");
    i0.ɵɵtext(58, "$");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(59, "ejs-textbox", 271);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(60, "div", 272)(61, "h4");
    i0.ɵɵtext(62, "Contact & Account Details");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(63, "span");
    i0.ɵɵtext(64, "Login");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(65, "label");
    i0.ɵɵtext(66, "Name:");
    i0.ɵɵelement(67, "ejs-textbox", 273);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(68, "label");
    i0.ɵɵtext(69, "Email:");
    i0.ɵɵelement(70, "ejs-textbox", 274);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(71, "label", 275);
    i0.ɵɵelement(72, "ejs-checkbox", 276);
    i0.ɵɵtext(73, " I want to create an account to manage my donations.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(74, "button", 277);
    i0.ɵɵtext(75, " CONTINUE TO PAYMENT ");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(76, "div", 278);
    i0.ɵɵtext(77, " Powered By | ");
    i0.ɵɵelement(78, "img", 279);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(79, "div", 280)(80, "button", 281);
    i0.ɵɵtext(81, " Save And Preview");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(82, "button", 282);
    i0.ɵɵlistener("click", function CampaignEditPage_section_44_Template_button_click_82_listener() { i0.ɵɵrestoreView(_r21); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.resetIntakeDefaults()); });
    i0.ɵɵtext(83, " Reset To Default ");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r0.intakeForm);
    i0.ɵɵadvance(39);
    i0.ɵɵstyleProp("background", ctx_r0.intakeForm.controls.backgroundColor.value);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.session()?.username || "Campaign", " ");
    i0.ɵɵadvance();
    i0.ɵɵstyleProp("background", ctx_r0.intakeForm.controls.primaryColor.value);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.intakeForm.controls.callToAction.value || "Enter Donation Amount", " ");
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("readonly", true);
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("readonly", true);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("readonly", true);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", true);
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("background", ctx_r0.intakeForm.controls.buttonColor.value)("color", ctx_r0.intakeForm.controls.buttonTextColor.value);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("disabled", !ctx_r0.campaignId() || ctx_r0.intakeForm.invalid || ctx_r0.saving());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.saving());
} }
function CampaignEditPage_section_45_Template(rf, ctx) { if (rf & 1) {
    const _r26 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 317)(1, "div", 318)(2, "div", 28)(3, "div", 319)(4, "div", 320)(5, "h5", 321);
    i0.ɵɵtext(6, " Offline Contribution ");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(7, "div", 322)(8, "div", 323)(9, "div", 324)(10, "form", 325);
    i0.ɵɵlistener("ngSubmit", function CampaignEditPage_section_45_Template_form_ngSubmit_10_listener() { i0.ɵɵrestoreView(_r26); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.saveContribution()); });
    i0.ɵɵelementStart(11, "div", 163)(12, "label", 114);
    i0.ɵɵtext(13, "Source");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(14, "ejs-dropdownlist", 326);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "div", 163)(16, "label", 114);
    i0.ɵɵtext(17, "Amount");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(18, "ejs-numerictextbox", 327);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "div", 163)(20, "label", 114);
    i0.ɵɵtext(21, "Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(22, "ejs-textbox", 328);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "div", 163)(24, "label", 114);
    i0.ɵɵtext(25, "Email");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(26, "ejs-textbox", 329);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "div", 330)(28, "button", 331);
    i0.ɵɵtext(29, " Submit ");
    i0.ɵɵelementEnd()()()()()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(10);
    i0.ɵɵproperty("formGroup", ctx_r0.contributionForm);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r0.outsideContributionSources)("fields", ctx_r0.selectFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("min", 0.01);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", !ctx_r0.campaignId() || ctx_r0.contributionForm.invalid || ctx_r0.saving());
} }
function CampaignEditPage_section_46_Conditional_10_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    const _r29 = i0.ɵɵgetCurrentView();
    i0.ɵɵelement(0, "app-individual-team-captain", 340);
    i0.ɵɵelementStart(1, "button", 295);
    i0.ɵɵlistener("click", function CampaignEditPage_section_46_Conditional_10_Conditional_4_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r29); const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.cancelTeamEdit()); });
    i0.ɵɵtext(2, "Back to Teams");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("embedded", true)("memberCampaignId", ctx_r0.campaignId())("memberTeamId", ctx_r0.editingTeamId());
} }
function CampaignEditPage_section_46_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    const _r28 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-tab", 337);
    i0.ɵɵlistener("selected", function CampaignEditPage_section_46_Conditional_10_Template_ejs_tab_selected_0_listener($event) { i0.ɵɵrestoreView(_r28); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.teamEditorTab.set($event.selectedIndex)); });
    i0.ɵɵelementStart(1, "e-tabitems");
    i0.ɵɵelement(2, "e-tabitem", 338)(3, "e-tabitem", 339);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(4, CampaignEditPage_section_46_Conditional_10_Conditional_4_Template, 3, 3);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("selectedItem", ctx_r0.teamEditorTab());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("header", i0.ɵɵpureFunction0(5, _c9));
    i0.ɵɵadvance();
    i0.ɵɵproperty("header", i0.ɵɵpureFunction0(6, _c10))("disabled", !ctx_r0.editingTeamId().trim() || !ctx_r0.campaignId().trim());
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.teamEditorTab() === 1 && ctx_r0.editingTeamId().trim() && ctx_r0.campaignId().trim() ? 4 : -1);
} }
function CampaignEditPage_section_46_form_11_Template(rf, ctx) { if (rf & 1) {
    const _r30 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 341);
    i0.ɵɵlistener("ngSubmit", function CampaignEditPage_section_46_form_11_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r30); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.saveTeam()); });
    i0.ɵɵelementStart(1, "div", 251)(2, "div", 342)(3, "div", 11)(4, "div", 189)(5, "label", 114);
    i0.ɵɵtext(6, "Team Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(7, "ejs-textbox", 343);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div", 189)(9, "label", 114);
    i0.ɵɵtext(10, "Team Captain");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(11, "ejs-textbox", 344);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "div", 189)(13, "label", 114);
    i0.ɵɵtext(14, "Team Captain Email");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(15, "ejs-textbox", 345);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(16, "div", 342)(17, "div", 11)(18, "div", 346)(19, "label", 347)(20, "span");
    i0.ɵɵtext(21, "Target Goal");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(22, "ejs-switch", 348);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelement(23, "ejs-numerictextbox", 349);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "div", 189)(25, "label", 114);
    i0.ɵɵtext(26, "Team Tag Line");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(27, "ejs-textbox", 350);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "div", 189)(29, "label", 114);
    i0.ɵɵtext(30, "Team Message");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(31, "ejs-textbox", 351);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(32, "div", 352)(33, "button", 256);
    i0.ɵɵtext(34, " Save Team ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(35, "button", 257);
    i0.ɵɵlistener("click", function CampaignEditPage_section_46_form_11_Template_button_click_35_listener() { i0.ɵɵrestoreView(_r30); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.cancelTeamEdit()); });
    i0.ɵɵtext(36, " Cancel ");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("formGroup", ctx_r0.teamForm);
    i0.ɵɵadvance(7);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(7);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("min", 0);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", !ctx_r0.campaignId() || ctx_r0.teamForm.invalid || ctx_r0.saving() || ctx_r0.teamLoading() || ctx_r0.teamLoadFailed());
} }
function CampaignEditPage_section_46_ng_template_20_Template(rf, ctx) { if (rf & 1) {
    const _r31 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 353);
    i0.ɵɵlistener("click", function CampaignEditPage_section_46_ng_template_20_Template_button_click_0_listener() { const data_r32 = i0.ɵɵrestoreView(_r31).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.editTeam(data_r32)); });
    i0.ɵɵelement(1, "i", 259);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 354);
    i0.ɵɵlistener("click", function CampaignEditPage_section_46_ng_template_20_Template_button_click_2_listener() { const data_r32 = i0.ɵɵrestoreView(_r31).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.deleteTeam(data_r32)); });
    i0.ɵɵelement(3, "i", 159);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 355);
    i0.ɵɵlistener("click", function CampaignEditPage_section_46_ng_template_20_Template_button_click_4_listener() { const data_r32 = i0.ɵɵrestoreView(_r31).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.openTeamHome(data_r32)); });
    i0.ɵɵelement(5, "i", 356);
    i0.ɵɵelementEnd();
} }
function CampaignEditPage_section_46_Template(rf, ctx) { if (rf & 1) {
    const _r27 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 332)(1, "div", 236)(2, "div", 237)(3, "label", 238)(4, "span", 239);
    i0.ɵɵtext(5, "Search teams");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "ejs-textbox", 240);
    i0.ɵɵlistener("input", function CampaignEditPage_section_46_Template_ejs_textbox_input_6_listener($event) { i0.ɵɵrestoreView(_r27); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.teamSearch.set(ctx_r0.inputValue($event.event))); });
    i0.ɵɵelementEnd();
    i0.ɵɵelement(7, "span", 241);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "button", 242);
    i0.ɵɵlistener("click", function CampaignEditPage_section_46_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r27); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.showTeamForm.set(!ctx_r0.showTeamForm())); });
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(10, CampaignEditPage_section_46_Conditional_10_Template, 5, 7);
    i0.ɵɵtemplate(11, CampaignEditPage_section_46_form_11_Template, 37, 4, "form", 333);
    i0.ɵɵelementStart(12, "div", 244)(13, "ejs-grid", 245, 7)(15, "e-columns");
    i0.ɵɵelement(16, "e-column", 247)(17, "e-column", 334)(18, "e-column", 335);
    i0.ɵɵelementStart(19, "e-column", 336);
    i0.ɵɵtemplate(20, CampaignEditPage_section_46_ng_template_20_Template, 6, 0, "ng-template", null, 4, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()()()();
} if (rf & 2) {
    const platformDateGrid2_r33 = i0.ɵɵreference(14);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("value", ctx_r0.teamSearch())("showClearButton", true);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.showTeamForm() ? "Close" : "Add Team", " ");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.showTeamForm() ? 10 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.showTeamForm() && ctx_r0.teamEditorTab() === 0);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(16, _c6, i0.ɵɵpureFunction1(14, _c5, i0.ɵɵpureFunction0(13, _c8))))("dataSource", ctx_r0.filteredTeams())("allowPaging", true)("allowSorting", true)("pageSettings", ctx_r0.pageSettings)("enableHover", false)("allowSelection", false);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid2_r33, "create_date_str"));
} }
function CampaignEditPage_section_47_button_72_Template(rf, ctx) { if (rf & 1) {
    const _r35 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 369);
    i0.ɵɵlistener("click", function CampaignEditPage_section_47_button_72_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r35); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.downloadAsset("donate_block", "iframe")); });
    i0.ɵɵtext(1, " Download Campaign Iframe ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r0.downloadingAsset());
} }
function CampaignEditPage_section_47_Template(rf, ctx) { if (rf & 1) {
    const _r34 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 235)(1, "div", 357)(2, "div", 11)(3, "div", 358)(4, "h6", 359);
    i0.ɵɵtext(5, "Download QR Code/Scan & Give");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 360)(7, "div", 361)(8, "div", 362)(9, "div", 363)(10, "div", 364);
    i0.ɵɵelement(11, "img", 365);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "div", 366)(13, "div")(14, "h6", 367);
    i0.ɵɵtext(15, "Poster Download");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "p", 368);
    i0.ɵɵtext(17, " Download a ready-to-print Scan To Donate poster to display anywhere. ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(18, "button", 369);
    i0.ɵɵlistener("click", function CampaignEditPage_section_47_Template_button_click_18_listener() { i0.ɵɵrestoreView(_r34); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.downloadAsset("campaign_poster", "poster")); });
    i0.ɵɵelement(19, "span", 370);
    i0.ɵɵtext(20, " Download Poster ");
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵelementStart(21, "div", 361)(22, "div", 362)(23, "div", 363)(24, "div", 364);
    i0.ɵɵelement(25, "img", 371);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "div", 366)(27, "div")(28, "h6", 367);
    i0.ɵɵtext(29, "QR Code Download");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "p", 368);
    i0.ɵɵtext(31, " Create Scan To Donate experiences anywhere. ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(32, "button", 369);
    i0.ɵɵlistener("click", function CampaignEditPage_section_47_Template_button_click_32_listener() { i0.ɵɵrestoreView(_r34); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.downloadAsset("campaign_qrcode", "qrcode")); });
    i0.ɵɵelement(33, "span", 370);
    i0.ɵɵtext(34, " Download QR Code ");
    i0.ɵɵelementEnd()()()()()()();
    i0.ɵɵelementStart(35, "div", 358)(36, "h6", 359);
    i0.ɵɵtext(37, "Intake Customizations");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(38, "div", 360)(39, "div", 361)(40, "div", 362)(41, "div", 363)(42, "div", 364);
    i0.ɵɵelement(43, "img", 372);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(44, "div", 366)(45, "div")(46, "h6", 367);
    i0.ɵɵtext(47, "HTML Button");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(48, "p", 368);
    i0.ɵɵtext(49, " Place on your page to redirect to your customized donation page. ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(50, "button", 369);
    i0.ɵɵlistener("click", function CampaignEditPage_section_47_Template_button_click_50_listener() { i0.ɵɵrestoreView(_r34); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.downloadAsset("donate_button", "donate_button")); });
    i0.ɵɵelement(51, "span", 370);
    i0.ɵɵtext(52, " Download Button ");
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵelementStart(53, "div", 361)(54, "div", 362)(55, "div", 363)(56, "div", 364);
    i0.ɵɵelement(57, "img", 373);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(58, "div", 366)(59, "div")(60, "h6", 367);
    i0.ɵɵtext(61, "HTML Donation Page");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(62, "p", 368);
    i0.ɵɵtext(63, " Place on your page to iFrame the Donation Page. ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(64, "button", 369);
    i0.ɵɵlistener("click", function CampaignEditPage_section_47_Template_button_click_64_listener() { i0.ɵɵrestoreView(_r34); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.downloadAsset("donate_page", "iframe")); });
    i0.ɵɵelement(65, "span", 370);
    i0.ɵɵtext(66, " Download iFrame Donation Page ");
    i0.ɵɵelementEnd()()()()()()()()();
    i0.ɵɵelementStart(67, "div", 374)(68, "button", 369);
    i0.ɵɵlistener("click", function CampaignEditPage_section_47_Template_button_click_68_listener() { i0.ɵɵrestoreView(_r34); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.downloadAsset("contact_qrcode", "qrcode")); });
    i0.ɵɵtext(69, " Download Contact QR Code ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(70, "button", 369);
    i0.ɵɵlistener("click", function CampaignEditPage_section_47_Template_button_click_70_listener() { i0.ɵɵrestoreView(_r34); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.downloadAsset("contact_block", "iframe")); });
    i0.ɵɵtext(71, " Download Contact Iframe ");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(72, CampaignEditPage_section_47_button_72_Template, 2, 1, "button", 375);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(18);
    i0.ɵɵproperty("disabled", ctx_r0.downloadingAsset());
    i0.ɵɵadvance(14);
    i0.ɵɵproperty("disabled", ctx_r0.downloadingAsset());
    i0.ɵɵadvance(18);
    i0.ɵɵproperty("disabled", ctx_r0.downloadingAsset());
    i0.ɵɵadvance(14);
    i0.ɵɵproperty("disabled", ctx_r0.downloadingAsset());
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("disabled", ctx_r0.downloadingAsset());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.downloadingAsset());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.campaignForm.controls.show_campaign.value);
} }
function CampaignEditPage_Conditional_48_Template(rf, ctx) { if (rf & 1) {
    const _r36 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-code-snippet-dialog", 376);
    i0.ɵɵlistener("closed", function CampaignEditPage_Conditional_48_Template_app_code_snippet_dialog_closed_0_listener() { i0.ɵɵrestoreView(_r36); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.downloadSnippet.set(null)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("snippet", ctx);
} }
export class CampaignEditPage {
    purposeMinimum = AI_PURPOSE_MIN_CHARACTERS;
    compareGridDates = compareGridDates;
    fileInput;
    sessions = inject(AuthSessionService);
    campaignService = inject(CampaignService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    fb = inject(FormBuilder);
    assetDownloads = inject(AssetDownloadService);
    downloadDestroyRef = inject(DestroyRef);
    cancelDownloads = new Subject();
    downloadSession = this.sessions.session();
    downloadCampaign = '';
    downloadingAsset = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "downloadingAsset" }] : /* istanbul ignore next */ []));
    copyingDownloadCode = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "copyingDownloadCode" }] : /* istanbul ignore next */ []));
    campaignId = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "campaignId" }] : /* istanbul ignore next */ []));
    openedForEditing = Boolean(this.route.snapshot.paramMap.get('campaignId'));
    activeTab = signal('information', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
    imagePreview = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "imagePreview" }] : /* istanbul ignore next */ []));
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    aiRecommendationLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "aiRecommendationLoading" }] : /* istanbul ignore next */ []));
    cancelRecommendation = new Subject();
    generatedGivingModel = null;
    generatedDonationTiers = [];
    aiRecommendationMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "aiRecommendationMessage" }] : /* istanbul ignore next */ []));
    aiCampaignDataReady = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "aiCampaignDataReady" }] : /* istanbul ignore next */ []));
    currentCampaignStep = signal(1, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "currentCampaignStep" }] : /* istanbul ignore next */ []));
    expertModeToggle = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "expertModeToggle" }] : /* istanbul ignore next */ []));
    campaignPublished = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "campaignPublished" }] : /* istanbul ignore next */ []));
    publicCampaignUrl = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "publicCampaignUrl" }] : /* istanbul ignore next */ []));
    updates = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "updates" }] : /* istanbul ignore next */ []));
    updateSearch = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "updateSearch" }] : /* istanbul ignore next */ []));
    showUpdateForm = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "showUpdateForm" }] : /* istanbul ignore next */ []));
    editingUpdateId = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editingUpdateId" }] : /* istanbul ignore next */ []));
    teams = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "teams" }] : /* istanbul ignore next */ []));
    teamSearch = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "teamSearch" }] : /* istanbul ignore next */ []));
    showTeamForm = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "showTeamForm" }] : /* istanbul ignore next */ []));
    editingTeamId = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editingTeamId" }] : /* istanbul ignore next */ []));
    teamLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "teamLoading" }] : /* istanbul ignore next */ []));
    teamLoadFailed = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "teamLoadFailed" }] : /* istanbul ignore next */ []));
    teamLoadVersion = 0;
    teamEditorTab = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "teamEditorTab" }] : /* istanbul ignore next */ []));
    downloadOutput = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "downloadOutput" }] : /* istanbul ignore next */ []));
    downloadSnippet = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "downloadSnippet" }] : /* istanbul ignore next */ []));
    session = this.sessions.session;
    organizationId = computed(() => organizationIdFor(this.sessions.session()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "organizationId" }] : /* istanbul ignore next */ []));
    pageSettings = { pageSize: 20, pageSizes: [10, 20, 50] };
    selectFields = { text: 'Contribution', value: 'Contribution' };
    outsideContributionSources = [
        { Id: 'OC1', Contribution: 'Grant' },
        { Id: 'OC2', Contribution: 'Individual' },
        { Id: 'OC3', Contribution: 'Nonprofit Religious' },
        { Id: 'OC4', Contribution: 'Nonprofit' },
        { Id: 'OC5', Contribution: 'Organization' },
    ];
    campaignTabs = [
        {
            id: 'information',
            label: 'Information',
            icon: PLATFORM_ICONS.generalInformation,
        },
        {
            id: 'updates',
            label: 'Manage Campaign Updates',
            icon: PLATFORM_ICONS.manageCampaignUpdates,
        },
        {
            id: 'intake',
            label: 'Donation Intake',
            icon: PLATFORM_ICONS.donationIntake,
        },
        {
            id: 'outside',
            label: 'Add Offline Contributions',
            icon: PLATFORM_ICONS.addOutsideContributions,
        },
        {
            id: 'teams',
            label: 'Team Fundraising',
            icon: PLATFORM_ICONS.teamsFundraising,
        },
        { id: 'downloads', label: 'Downloads', icon: PLATFORM_ICONS.downloads },
    ];
    visibleTabs = computed(() => this.isEditMode()
        ? this.campaignTabs
        : this.campaignTabs.filter((tab) => tab.id === 'information'), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "visibleTabs" }] : /* istanbul ignore next */ []));
    activeTabLabel = computed(() => this.campaignTabs.find((tab) => tab.id === this.activeTab())?.label ?? 'Campaign Management', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTabLabel" }] : /* istanbul ignore next */ []));
    filteredUpdates = computed(() => filterRows(this.updates(), this.updateSearch()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "filteredUpdates" }] : /* istanbul ignore next */ []));
    filteredTeams = computed(() => filterRows(this.teams(), this.teamSearch()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "filteredTeams" }] : /* istanbul ignore next */ []));
    campaignForm = this.fb.group({
        expert_mode: [false],
        campaign_ai_input: ['', [aiPurposeMinLength, Validators.maxLength(500)]],
        name: ['', [requiredTrimmedValidator]],
        tagline: ['', [requiredTrimmedValidator]],
        description: ['', [requiredTrimmedValidator]],
        has_target_timeframe: [false],
        start_date: [null],
        end_date: [null],
        has_target_goal: [true],
        goal_amount: [null],
        image: [''],
        image_uri: [''],
        delete_image: [false],
        show_details: [false],
        show_campaign: [false],
        social_media_sharing: [true],
        video_url: [''],
        give_now: [true],
        recurring_donation: [true],
        pledge_future_donation: [true],
        sponsor: [true],
    });
    updateForm = this.fb.group({
        name: ['', Validators.required],
        description: ['', Validators.required],
    });
    intakeIntervals = [
        'onetime',
        'daily',
        'weekly',
        'bi-weekly',
        '1st and 16th',
        'monthly',
        'quarterly',
        'annually',
    ];
    intakeButtonLabels = ['donate', 'give', 'pay'];
    intakeLoaded = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "intakeLoaded" }] : /* istanbul ignore next */ []));
    intakeBankAccount = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "intakeBankAccount" }] : /* istanbul ignore next */ []));
    intakeForm = this.fb.group({
        backgroundColor: ['#502488', Validators.required],
        primaryColor: ['#3AB04C', Validators.required],
        buttonColor: ['#3AB04C', Validators.required],
        buttonTextColor: ['#FFFFFF', Validators.required],
        displayImage: [false],
        callToAction: ['Enter Donation Amount'],
        buttonLabel: ['donate'],
        defaultFrequency: ['onetime'],
        recommendedFrequency: [''],
        recurringFrequencies: [['onetime'], Validators.required],
        trackingLabel: [''],
        trackingCodes: [''],
        allowTrackingCode: [false],
        allowSwiftPayments: [false],
        allowCryptoPayment: [false],
        allowPaypalCommercePaypalPayment: [false],
        allowPaypalCommerceVenmoPayment: [false],
        predefinedAmounts: this.fb.array([
            this.donationAmount(25),
            this.donationAmount(50),
            this.donationAmount(100),
        ]),
        allowCustomDonation: [true],
        minimumDonationAmount: [1, [Validators.required, Validators.min(1)]],
        payerCoverFee: [true],
        allowAchPayment: [false],
        allowVenmoPayment: [false],
        allowPaypalPayment: [false],
    });
    contributionForm = this.fb.group({
        source: ['', Validators.required],
        amount: [0, [Validators.required, Validators.min(0.01)]],
        giver_name: ['', Validators.required],
        giver_email: ['', [Validators.required, Validators.email]],
    });
    teamForm = this.fb.group({
        name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(20)]],
        captain_name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(20)]],
        captain_email: ['', [Validators.required, Validators.email]],
        has_target_goal: [false],
        goal_amount: [0],
        tagline: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(20)]],
        message: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(65)]],
    });
    constructor() {
        effect(() => {
            const session = this.sessions.session();
            const campaign = this.campaignId();
            if (session !== this.downloadSession || campaign !== this.downloadCampaign) {
                this.downloadSession = session;
                this.downloadCampaign = campaign;
                untracked(() => {
                    this.cancelDownloads.next();
                    this.downloadOutput.set('');
                    this.downloadSnippet.set(null);
                });
            }
        });
    }
    ngOnInit() {
        this.syncTeamGoal();
        this.teamForm.controls.has_target_goal.valueChanges
            .pipe(takeUntilDestroyed(this.downloadDestroyRef))
            .subscribe(() => this.syncTeamGoal());
        this.campaignId.set(this.route.snapshot.paramMap.get('campaignId') ?? '');
        const requestedTab = this.route.snapshot.data['campaignTab'];
        if (isCampaignTabId(requestedTab))
            this.activeTab.set(requestedTab);
        if (this.route.snapshot.data['showUpdateForm'] === true)
            this.showUpdateForm.set(true);
        this.syncConditionalValidators();
        this.campaignForm.controls.expert_mode.valueChanges.subscribe((expertMode) => this.setCampaignMode(Boolean(expertMode), false));
        this.campaignForm.controls.has_target_goal.valueChanges.subscribe(() => this.syncConditionalValidators());
        this.campaignForm.controls.has_target_timeframe.valueChanges.subscribe(() => this.syncConditionalValidators());
        if (this.isEditMode()) {
            this.loadCampaign();
            this.loadTabData();
        }
    }
    isEditMode() {
        return Boolean(this.campaignId());
    }
    selectTab(tab) {
        if (!this.isEditMode() && tab !== 'information')
            return;
        this.activeTab.set(tab);
        if (tab === 'updates')
            this.loadUpdates();
        if (tab === 'intake')
            this.loadIntake();
        if (tab === 'teams')
            this.loadTeams();
    }
    showFieldError(controlName) {
        const control = this.campaignForm.controls[controlName];
        return control.invalid && (control.touched || control.dirty);
    }
    inputValue(event) {
        return event.target instanceof HTMLInputElement ? event.target.value : '';
    }
    formatDisplayDate(value) {
        return formatDisplayDate(value);
    }
    generateAiRecommendation() {
        if (this.aiRecommendationLoading())
            return;
        const organizationId = organizationIdFor(this.sessions.session());
        const cause = stringValue(this.campaignForm.controls.campaign_ai_input.value).trim();
        if (!organizationId || cause.length < AI_PURPOSE_MIN_CHARACTERS || cause.length > 500) {
            this.aiRecommendationMessage.set(`Enter a purpose between ${AI_PURPOSE_MIN_CHARACTERS} and 500 characters before generating.`);
            return;
        }
        this.aiRecommendationLoading.set(true);
        this.aiCampaignDataReady.set(false);
        this.aiRecommendationMessage.set('Generating recommendation...');
        this.campaignService
            .generateCampaignRecommendation(organizationId, {
            account_id: organizationId,
            channel: 'campaign',
            cause_statement: cause,
            requested_fields: [
                'name',
                'tagline',
                'description',
                'goal_amount',
                'start_date',
                'end_date',
                'image',
                'image_uri',
                'giving_model',
            ],
            existing_values: this.campaignForm.getRawValue(),
            generate_images: true,
        })
            .pipe(switchMap((response) => {
            if (response['success'] === false || !response['recommendation_id']) {
                throw new Error(stringValue(response['message']) || 'Unable to start campaign generation.');
            }
            return timer(0, 3000).pipe(exhaustMap(() => this.campaignService.getCampaignRecommendationStatus(organizationId, String(response['recommendation_id']))), map((statusResponse) => {
                const result = recordValue(statusResponse['recommendation_result'] ?? statusResponse);
                if (statusResponse['success'] === false ||
                    ['failed', 'error'].includes(stringValue(result?.['status']).toLowerCase())) {
                    throw new Error(stringValue(statusResponse['message'] || result?.['image_error']) ||
                        'Campaign generation failed. Please retry.');
                }
                return result;
            }), filter((result) => Boolean(result?.['recommended_values'] &&
                !['pending', 'processing'].includes(stringValue(result['image_status']).toLowerCase()) &&
                !['pending', 'processing'].includes(stringValue(result['status']).toLowerCase()))), take(1));
        }), timeout(180000), takeUntil(this.cancelRecommendation), takeUntilDestroyed(this.downloadDestroyRef), finalize(() => this.aiRecommendationLoading.set(false)))
            .subscribe({
            next: (response) => {
                this.applyAiRecommendation(response);
                this.aiRecommendationLoading.set(false);
                this.aiCampaignDataReady.set(true);
                this.currentCampaignStep.set(2);
                this.aiRecommendationMessage.set('Recommendation applied. Review before publishing.');
            },
            error: (error) => {
                this.aiRecommendationLoading.set(false);
                this.aiRecommendationMessage.set(errorMessage(error, 'AI recommendation is unavailable.'));
            },
        });
    }
    setCampaignMode(expertMode, patchControl = true) {
        this.cancelRecommendation.next();
        this.generatedGivingModel = null;
        this.generatedDonationTiers = [];
        this.expertModeToggle.set(Boolean(expertMode));
        if (patchControl && this.campaignForm.controls.expert_mode.value !== expertMode) {
            this.campaignForm.controls.expert_mode.setValue(expertMode, {
                emitEvent: false,
            });
        }
        this.aiCampaignDataReady.set(false);
        this.aiRecommendationMessage.set('');
        this.campaignPublished.set(false);
        this.currentCampaignStep.set(expertMode ? 2 : 1);
        if (!this.isEditMode()) {
            this.campaignForm.reset({
                campaign_ai_input: '',
                expert_mode: expertMode,
                name: '',
                tagline: '',
                description: '',
                has_target_timeframe: false,
                start_date: null,
                end_date: null,
                has_target_goal: true,
                goal_amount: null,
                image: '',
                image_uri: '',
                delete_image: false,
                show_details: false,
                show_campaign: false,
                social_media_sharing: true,
                video_url: '',
                give_now: true,
                recurring_donation: true,
                pledge_future_donation: true,
                sponsor: true,
            }, { emitEvent: false });
            this.imagePreview.set('');
        }
    }
    nextCampaignStep() {
        if (this.aiRecommendationLoading())
            return;
        if (this.currentCampaignStep() === 1 && !this.aiCampaignDataReady()) {
            this.generateAiRecommendation();
            return;
        }
        this.currentCampaignStep.set(Math.min(this.currentCampaignStep() + 1, 3));
    }
    backCampaignStep() {
        if (this.saving() || this.aiRecommendationLoading() || this.currentCampaignStep() !== 2)
            return;
        this.currentCampaignStep.set(1);
    }
    startNewCampaign() {
        this.campaignId.set('');
        this.publicCampaignUrl.set('');
        this.setCampaignMode(false);
        void this.router.navigate(['/campaign/add']);
    }
    uploadImage(file) {
        if (!file)
            return;
        const reader = new FileReader();
        reader.onload = () => {
            const result = typeof reader.result === 'string' ? reader.result : '';
            this.imagePreview.set(result);
            this.campaignForm.patchValue({
                image: result.includes(',') ? (result.split(',')[1] ?? '') : result,
                image_uri: file.name,
                delete_image: false,
            });
        };
        reader.readAsDataURL(file);
    }
    removeImage(event) {
        event?.stopPropagation();
        this.imagePreview.set('');
        this.campaignForm.patchValue({
            image: '',
            image_uri: '',
            delete_image: true,
        });
        this.fileInput?.clear();
    }
    saveCampaign(publish) {
        if (this.saving())
            return;
        const session = this.sessions.session();
        if (!session) {
            this.setStatus('error', 'Your session is no longer available.');
            return;
        }
        if (publish && this.campaignForm.invalid) {
            this.campaignForm.markAllAsTouched();
            this.setStatus('error', 'Please complete required campaign fields.');
            return;
        }
        this.saving.set(true);
        this.setStatus('info', publish ? 'Publishing campaign...' : 'Saving campaign...');
        const action = this.isEditMode()
            ? this.campaignService.updateCampaign(session, this.campaignId(), this.toCampaignDetails(publish))
            : this.campaignService.createCampaign(session, this.toCampaignDetails(publish));
        action.pipe(finalize(() => this.saving.set(false))).subscribe({
            next: (response) => this.handleSaveSuccess(response, publish),
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to save campaign.')),
        });
    }
    toggleUpdateForm() {
        const show = !this.showUpdateForm();
        this.showUpdateForm.set(show);
        if (!show) {
            this.editingUpdateId.set('');
            this.updateForm.reset();
        }
    }
    saveUpdate() {
        if (this.saving())
            return;
        if (!this.campaignId() || this.updateForm.invalid) {
            this.updateForm.markAllAsTouched();
            return;
        }
        const payload = {
            ...this.updateForm.getRawValue(),
            source_type: 'donate',
            method: '',
        };
        const updateId = this.editingUpdateId();
        const save$ = updateId
            ? this.campaignService.updateCampaignUpdate(this.campaignId(), updateId, payload)
            : this.campaignService.saveCampaignUpdate(this.campaignId(), payload);
        this.saving.set(true);
        save$.pipe(finalize(() => this.saving.set(false))).subscribe({
            next: () => {
                this.setStatus('success', 'Campaign update saved.');
                this.updateForm.reset();
                this.editingUpdateId.set('');
                this.showUpdateForm.set(false);
                this.loadUpdates();
            },
            error: () => this.setStatus('error', 'Unable to save campaign update.'),
        });
    }
    editUpdate(update) {
        this.editingUpdateId.set(updateIdOf(update));
        this.updateForm.patchValue({
            name: update.name ?? '',
            description: update.description ?? '',
        });
        this.showUpdateForm.set(true);
    }
    async deleteUpdate(update) {
        const updateId = updateIdOf(update);
        if (!this.campaignId() || !updateId || !(await confirmAction('Delete this campaign update?')))
            return;
        this.campaignService.deleteCampaignUpdate(this.campaignId(), updateId).subscribe({
            next: () => {
                this.setStatus('success', 'Campaign update deleted.');
                this.loadUpdates();
            },
            error: () => this.setStatus('error', 'Unable to delete campaign update.'),
        });
    }
    saveIntake() {
        if (!this.intakeLoaded()) {
            this.setStatus('error', 'Load the saved intake settings before saving. Reopen the Intake tab to retry.');
            return;
        }
        const settings = this.intakeForm.getRawValue();
        if ((!settings.allowCustomDonation && settings.predefinedAmounts.length === 0) ||
            !(settings.recurringFrequencies ?? []).includes(settings.defaultFrequency ?? '') ||
            (settings.recommendedFrequency &&
                !(settings.recurringFrequencies ?? []).includes(settings.recommendedFrequency))) {
            this.setStatus('error', 'Provide a donation amount or allow custom donations, and choose default and recommended intervals from the enabled intervals.');
            return;
        }
        if (this.saving())
            return;
        if (!this.campaignId() || this.intakeForm.invalid) {
            this.intakeForm.markAllAsTouched();
            return;
        }
        this.saving.set(true);
        this.campaignService
            .updateCampaignIntakeSettings(this.campaignId(), {
            intake_settings: this.intakePayload(),
        })
            .pipe(finalize(() => this.saving.set(false)))
            .subscribe({
            next: () => this.setStatus('success', 'Intake page settings updated.'),
            error: () => this.setStatus('error', 'Unable to update intake settings.'),
        });
    }
    async resetIntakeDefaults() {
        if (this.saving() ||
            !(await confirmAction('Reset intake settings to their defaults?')) ||
            this.saving())
            return;
        if (this.saving())
            return;
        const defaults = {
            backgroundColor: '#502488',
            primaryColor: '#3AB04C',
            buttonColor: '#3AB04C',
            buttonTextColor: '#FFFFFF',
            displayImage: false,
            callToAction: 'Enter Donation Amount',
            allowCustomDonation: true,
            minimumDonationAmount: 1,
            payerCoverFee: true,
            allowAchPayment: false,
            allowVenmoPayment: false,
            allowPaypalPayment: false,
        };
        if (!this.campaignId()) {
            this.intakeForm.reset(defaults);
            return;
        }
        this.saving.set(true);
        this.campaignService
            .resetCampaignIntakeSettings(this.campaignId())
            .pipe(finalize(() => this.saving.set(false)))
            .subscribe({
            next: () => {
                this.intakeForm.reset(defaults);
                this.loadIntake();
                this.setStatus('success', 'Intake page settings reset to default.');
            },
            error: () => this.setStatus('error', 'Unable to reset intake settings.'),
        });
    }
    saveContribution() {
        if (this.saving())
            return;
        if (!this.campaignId() || this.contributionForm.invalid) {
            this.contributionForm.markAllAsTouched();
            return;
        }
        this.saving.set(true);
        this.campaignService
            .addOutsideContribution(this.campaignId(), this.contributionForm.getRawValue())
            .pipe(finalize(() => this.saving.set(false)))
            .subscribe({
            next: () => {
                this.setStatus('success', 'Contributor added successfully.');
                this.contributionForm.reset({
                    source: '',
                    amount: 0,
                    giver_name: '',
                    giver_email: '',
                });
            },
            error: () => this.setStatus('error', 'Unable to add offline contribution.'),
        });
    }
    syncTeamGoal() {
        const goal = this.teamForm.controls.goal_amount;
        if (this.teamForm.controls.has_target_goal.value) {
            goal.setValidators([Validators.required, Validators.min(1)]);
            goal.enable({ emitEvent: false });
        }
        else {
            goal.clearValidators();
            goal.setValue(0, { emitEvent: false });
            goal.disable({ emitEvent: false });
        }
        goal.updateValueAndValidity({ emitEvent: false });
    }
    saveTeam() {
        if (this.teamLoading() || this.teamLoadFailed())
            return;
        this.syncTeamGoal();
        const goal = this.teamForm.controls.goal_amount;
        goal.setValidators(this.teamForm.controls.has_target_goal.value ? [Validators.required, Validators.min(1)] : []);
        goal.updateValueAndValidity();
        if (this.saving() || !this.campaignId() || this.teamForm.invalid) {
            this.teamForm.markAllAsTouched();
            if (this.teamForm.invalid)
                this.setStatus('error', 'Complete the required team fields: names and tag line up to 20 characters, message up to 65, and a target goal of at least $1 when enabled.');
            return;
        }
        const teamId = this.editingTeamId();
        const value = this.teamForm.getRawValue();
        const session = this.sessions.session();
        const organizationId = organizationIdFor(session);
        if (!session?.accountId || !organizationId)
            return;
        const request = {
            team: {
                ...value,
                name: value.name?.trim(),
                captain_name: value.captain_name?.trim(),
                captain_email: value.captain_email?.trim(),
                tagline: value.tagline?.trim(),
                message: value.message?.trim(),
                goal_amount: value.has_target_goal ? value.goal_amount : 0,
            },
            ...(!teamId
                ? {
                    account_id: session.accountId,
                    ...(session.accountType.toLowerCase() === 'staff'
                        ? { owner_account_id: organizationId }
                        : {}),
                }
                : {}),
        };
        const save$ = teamId
            ? this.campaignService.updateCampaignTeam(this.campaignId(), teamId, request)
            : this.campaignService.saveCampaignTeam(this.campaignId(), request);
        this.saving.set(true);
        save$.pipe(finalize(() => this.saving.set(false))).subscribe({
            next: () => {
                this.setStatus('success', teamId ? 'Team updated successfully.' : 'Team created successfully.');
                this.cancelTeamEdit();
                this.loadTeams();
            },
            error: () => this.setStatus('error', 'Unable to save team.'),
        });
    }
    editTeam(team) {
        if (this.saving())
            return;
        const teamId = team.team_id?.trim();
        const campaignId = this.campaignId();
        if (!teamId || !campaignId) {
            this.setStatus('error', 'Team or campaign identifier is missing. Reload the team list.');
            return;
        }
        const version = ++this.teamLoadVersion;
        this.editingTeamId.set(teamId);
        this.teamEditorTab.set(0);
        this.showTeamForm.set(true);
        this.teamLoadFailed.set(false);
        this.teamLoading.set(true);
        this.setStatus('info', 'Loading team details…');
        this.campaignService.getCampaignTeamDetails(campaignId, teamId).subscribe({
            next: (details) => {
                if (version !== this.teamLoadVersion)
                    return;
                this.teamLoading.set(false);
                if (!details?.name) {
                    this.teamLoadFailed.set(true);
                    this.setStatus('error', 'Team details were not returned. Close and reopen the team editor.');
                    return;
                }
                this.teamForm.patchValue({
                    name: details.name ?? '',
                    captain_name: details.captain_name ?? '',
                    captain_email: details.captain_email ?? '',
                    has_target_goal: details.has_target_goal === true,
                    goal_amount: details.has_target_goal ? (details.goal_amount ?? 0) : 0,
                    tagline: details.tagline ?? '',
                    message: details.message ?? details.description ?? '',
                });
                this.syncTeamGoal();
                this.setStatus('info', '');
            },
            error: () => {
                if (version !== this.teamLoadVersion)
                    return;
                this.teamLoading.set(false);
                this.teamLoadFailed.set(true);
                this.setStatus('error', 'Unable to load team details. Close and reopen the team editor.');
            },
        });
    }
    cancelTeamEdit() {
        ++this.teamLoadVersion;
        this.teamLoading.set(false);
        this.teamLoadFailed.set(false);
        this.teamEditorTab.set(0);
        this.editingTeamId.set('');
        this.teamForm.reset({
            name: '',
            captain_name: '',
            captain_email: '',
            has_target_goal: false,
            goal_amount: 0,
            tagline: '',
            message: '',
        });
        this.showTeamForm.set(false);
    }
    async deleteTeam(team) {
        const teamId = team.team_id ?? '';
        if (!this.campaignId() || !teamId || !(await confirmAction('Delete this team?')))
            return;
        this.campaignService.deleteCampaignTeam(this.campaignId(), teamId).subscribe({
            next: () => {
                this.setStatus('success', 'Team deleted successfully.');
                this.loadTeams();
            },
            error: () => this.setStatus('error', 'Unable to delete team.'),
        });
    }
    openTeamHome(team) {
        const teamId = team.team_id ?? '';
        const campaignId = team.campaign_id ?? this.campaignId();
        const organizationId = team.account_id ?? organizationIdFor(this.sessions.session());
        if (teamId && campaignId && organizationId)
            window.open(`${appEnvironment.campaignSiteUrl}/team?teamid=${teamId}&qrcode_id=${campaignId}&organizationid=${organizationId}`, '_blank');
    }
    downloadAsset(eventType, resultType) {
        const organizationId = organizationIdFor(this.sessions.session());
        const campaignId = this.campaignId();
        const session = this.sessions.session();
        const currentContext = () => session === this.sessions.session() && campaignId === this.campaignId();
        if (!organizationId || !campaignId) {
            this.setStatus('error', 'No selected campaign is available for downloads.');
            return;
        }
        this.cancelDownloads.next();
        this.downloadingAsset.set(true);
        this.downloadSession = session;
        this.downloadCampaign = campaignId;
        this.downloadOutput.set('');
        this.setStatus('info', 'Preparing download...');
        this.campaignService
            .getOrganizationDownload(organizationId, eventType.toLowerCase(), campaignId)
            .pipe(switchMap((response) => {
            if (!currentContext())
                return EMPTY;
            const value = extractDownloadValue(response);
            if (!value.trim())
                throw new Error('The server did not return this download. Please retry.');
            if (resultType === 'poster' || resultType === 'qrcode') {
                return this.assetDownloads.fetchBlob(value).pipe(catchError(() => {
                    if (!currentContext())
                        return EMPTY;
                    this.assetDownloads.openFallback(value);
                    this.setStatus('info', 'Opened the file link. Use your browser to save the file.');
                    return EMPTY;
                }));
            }
            this.downloadOutput.set(value);
            this.downloadSnippet.set({ code: value, filename: eventType });
            this.setStatus('success', 'Code snippet ready to copy or download.');
            return EMPTY;
        }), takeUntil(this.cancelDownloads), takeUntilDestroyed(this.downloadDestroyRef), finalize(() => this.downloadingAsset.set(false)))
            .subscribe({
            next: (blob) => {
                if (!currentContext() || (resultType !== 'poster' && resultType !== 'qrcode'))
                    return;
                try {
                    this.assetDownloads.save(blob, resultType);
                    this.setStatus('success', 'Download started.');
                }
                catch {
                    this.setStatus('error', 'Unable to save this file. Please retry.');
                }
            },
            error: (error) => {
                if (currentContext()) {
                    this.setStatus('error', error instanceof Error ? error.message : 'Unable to download this asset.');
                }
            },
        });
    }
    async copyDownloadCode() {
        if (this.copyingDownloadCode() || !this.downloadOutput().trim())
            return;
        const session = this.sessions.session();
        const campaignId = this.campaignId();
        const code = this.downloadOutput();
        const currentContext = () => !this.downloadDestroyRef.destroyed &&
            session === this.sessions.session() &&
            campaignId === this.campaignId() &&
            code === this.downloadOutput();
        this.copyingDownloadCode.set(true);
        try {
            await navigator.clipboard.writeText(code);
            if (currentContext())
                this.setStatus('success', 'Code snippet copied to clipboard.');
        }
        catch {
            if (currentContext())
                this.setStatus('error', 'Unable to copy automatically. Select and copy the code from the read-only field.');
        }
        finally {
            this.copyingDownloadCode.set(false);
        }
    }
    appendSpeech(text) {
        const control = this.campaignForm.controls.campaign_ai_input;
        control.setValue([control.value, text].filter(Boolean).join(' ').trim());
        control.markAsDirty();
    }
    loadCampaign() {
        const organizationId = organizationIdFor(this.sessions.session());
        if (!organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        this.setStatus('info', 'Loading campaign...');
        this.campaignService.getCampaigns(organizationId).subscribe({
            next: (campaigns) => {
                const campaign = arrayFromResponse(campaigns, 'campaigns').find((item) => campaignIdOf(item) === this.campaignId());
                if (!campaign) {
                    this.setStatus('error', 'Campaign was not found.');
                    return;
                }
                this.applyCampaign(campaign);
                this.setStatus('info', '');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load campaign.')),
        });
    }
    loadTabData() {
        this.loadUpdates();
        this.loadIntake();
        this.loadTeams();
    }
    loadUpdates() {
        if (!this.campaignId())
            return;
        this.campaignService.getCampaignUpdates(this.campaignId()).subscribe({
            next: (updates) => {
                const rows = arrayFromResponse(updates, 'updates');
                this.updates.set(rows);
                const updateId = this.route.snapshot.paramMap.get('updateId') ?? '';
                const selectedUpdate = updateId
                    ? rows.find((update) => stringValue(update.update_id) === updateId)
                    : undefined;
                if (selectedUpdate)
                    this.editUpdate(selectedUpdate);
            },
            error: () => {
                this.updates.set([]);
                this.setStatus('error', 'Unable to load updates. Please retry.');
            },
        });
    }
    loadIntake() {
        this.intakeLoaded.set(false);
        if (!this.campaignId())
            return;
        this.campaignService.getCampaignIntakeSettings(this.campaignId()).subscribe({
            next: (settings) => this.patchIntakeSettings(recordFromResponse(settings, 'intake_settings')),
            error: () => this.setStatus('error', 'Unable to load intake settings. Reopen the Intake tab to retry.'),
        });
    }
    loadTeams() {
        if (!this.campaignId())
            return;
        this.campaignService.getCampaignTeams(this.campaignId()).subscribe({
            next: (teams) => this.teams.set(arrayFromResponse(teams, 'teams')
                .map(toCampaignTeamRow)
                .sort(sortByCreateDateDescending)),
            error: () => {
                this.teams.set([]);
                this.setStatus('error', 'Unable to load teams. Please retry.');
            },
        });
    }
    applyCampaign(campaign) {
        this.generatedGivingModel = campaign.giving_model ?? null;
        this.generatedDonationTiers = campaign.donation_tiers ?? [];
        const buttons = campaign.call_to_action_buttons ?? defaultCallToActionButtons();
        this.campaignForm.patchValue({
            name: stringValue(campaign.name),
            tagline: stringValue(campaign.tagline),
            description: stringValue(campaign.description),
            has_target_timeframe: campaign.has_target_timeframe === true,
            start_date: inputDateValue(campaign.start_date),
            end_date: inputDateValue(campaign.end_date),
            has_target_goal: campaign.has_target_goal !== false,
            goal_amount: numberOrNull(campaign.goal_amount),
            image: '',
            image_uri: stringValue(campaign.image_uri),
            delete_image: false,
            show_details: campaign.show_details === true,
            show_campaign: campaign.show_campaign === true,
            social_media_sharing: campaign.social_media_sharing !== false,
            video_url: stringValue(campaign.video_url),
            give_now: buttons.give_now !== false,
            recurring_donation: buttons.recurring_donation !== false,
            pledge_future_donation: buttons.pledge_future_donation !== false,
            sponsor: buttons.sponsor !== false,
        });
        this.imagePreview.set(stringValue(campaign.image_url));
        this.publicCampaignUrl.set(publicCampaignUrlFor(campaign, this.campaignId(), organizationIdFor(this.sessions.session())));
        this.syncConditionalValidators();
    }
    applyAiRecommendation(response) {
        const details = recordValue(response['recommended_values'] ??
            response['campaign_details'] ??
            response['campaign'] ??
            response);
        if (!details)
            return;
        this.campaignForm.patchValue({
            name: stringValue(details['campaign_name'] ?? details['name'] ?? this.campaignForm.controls.name.value),
            tagline: stringValue(details['tagline'] ?? this.campaignForm.controls.tagline.value),
            description: stringValue(details['description'] ?? this.campaignForm.controls.description.value),
            goal_amount: numberOrNull(details['goal_amount']) ?? this.campaignForm.controls.goal_amount.value,
        });
        this.generatedGivingModel = stringValue(details['giving_model']) || null;
        this.generatedDonationTiers = Array.isArray(details['donation_tiers'])
            ? details['donation_tiers']
            : [];
        if (details['end_date'])
            this.campaignForm.controls.end_date.setValue(inputDateValue(String(details['end_date'])));
        const images = response['images'];
        const image = Array.isArray(images) ? recordValue(images[0]) : undefined;
        if (image) {
            this.campaignForm.patchValue({
                image: '',
                image_uri: stringValue(image['image_uri']).trim(),
            });
            this.imagePreview.set(stringValue(image['image_url']).trim());
        }
    }
    handleSaveSuccess(response, publish) {
        const campaignId = stringValue(response['campaign_id'] || response['qrcode_id'] || response['id'] || this.campaignId());
        if (response['success'] === false || response['errorMessage'] || !campaignId) {
            this.setStatus('error', stringValue(response['errorMessage'] || response['message']) ||
                'The server did not confirm the saved campaign. Please reload before retrying.');
            return;
        }
        const campaignUrl = stringValue(response['campaign_url']);
        if (campaignId && !this.campaignId())
            this.campaignId.set(campaignId);
        if (campaignUrl)
            this.publicCampaignUrl.set(campaignUrl);
        else if (campaignId)
            this.publicCampaignUrl.set(`${appEnvironment.campaignSiteUrl}/campaign?qrcode_id=${encodeURIComponent(campaignId)}&organizationid=${encodeURIComponent(organizationIdFor(this.sessions.session()))}`);
        if (publish) {
            this.campaignPublished.set(true);
            this.currentCampaignStep.set(3);
            this.setStatus('success', this.isEditMode() ? 'Campaign updated successfully.' : 'Campaign published successfully.');
            return;
        }
        this.setStatus('success', 'Campaign saved successfully.');
        void this.router.navigate(['/campaign']);
    }
    toCampaignDetails(publish) {
        const value = this.campaignForm.getRawValue();
        return {
            campaign_ai_input: stringValue(value.campaign_ai_input),
            name: stringValue(value.name).trim(),
            tagline: stringValue(value.tagline).trim(),
            description: stringValue(value.description).trim(),
            start_date: value.has_target_timeframe ? formatForApi(value.start_date) : '1-1-0001',
            end_date: value.has_target_timeframe ? formatForApi(value.end_date) : '1-1-0001',
            goal_amount: value.has_target_goal ? Number(value.goal_amount ?? 0) : 0,
            image: stringValue(value.image),
            image_uri: stringValue(value.image_uri),
            delete_image: Boolean(value.delete_image),
            has_target_timeframe: Boolean(value.has_target_timeframe),
            has_target_goal: Boolean(value.has_target_goal),
            show_details: Boolean(value.show_details),
            show_campaign: publish || Boolean(value.show_campaign),
            social_media_sharing: Boolean(value.social_media_sharing),
            video_url: stringValue(value.video_url),
            call_to_action_buttons: {
                give_now: Boolean(value.give_now),
                recurring_donation: Boolean(value.recurring_donation),
                pledge_future_donation: Boolean(value.pledge_future_donation),
                sponsor: Boolean(value.sponsor),
            },
            giving_model: this.generatedGivingModel,
            donation_tiers: this.generatedDonationTiers,
        };
    }
    donationAmount(amount = 1, description = '') {
        return this.fb.group({
            amount: [amount, [Validators.required, Validators.min(1)]],
            description: [description],
        });
    }
    addDonationAmount() {
        this.intakeForm.controls.predefinedAmounts.push(this.donationAmount());
    }
    removeDonationAmount(index) {
        this.intakeForm.controls.predefinedAmounts.removeAt(index);
    }
    patchIntakeSettings(settings) {
        this.intakeLoaded.set(true);
        this.intakeBankAccount.set(recordValue(settings['campaign_bank_account']) ?? null);
        const amounts = this.intakeForm.controls.predefinedAmounts;
        amounts.clear();
        if (Array.isArray(settings['predefined_amounts'])) {
            for (const item of settings['predefined_amounts']) {
                const amount = recordValue(item);
                amounts.push(this.donationAmount(numberValue(amount?.['amount'], 0), stringValue(amount?.['description'])));
            }
        }
        this.intakeForm.patchValue({
            backgroundColor: stringValue(settings['background_color']) || '#502488',
            primaryColor: stringValue(settings['primary_color']) || '#3AB04C',
            buttonColor: stringValue(settings['button_color']) || '#3AB04C',
            buttonTextColor: stringValue(settings['button_text_color']) || '#FFFFFF',
            displayImage: booleanValue(settings['display_image']),
            callToAction: stringValue(settings['call_to_action']) || 'Enter Donation Amount',
            buttonLabel: stringValue(settings['button_label']) || 'donate',
            defaultFrequency: stringValue(settings['default_frequency']) || 'onetime',
            recommendedFrequency: stringValue(settings['recommended_frequency']) || '',
            recurringFrequencies: Array.isArray(settings['recurring_frequencies'])
                ? settings['recurring_frequencies'].map(String)
                : ['onetime'],
            trackingLabel: stringValue(recordValue(settings['tracking_code'])?.['label']),
            trackingCodes: Array.isArray(recordValue(settings['tracking_code'])?.['code_list'])
                ? recordValue(settings['tracking_code'])['code_list'].map(String).join(', ')
                : '',
            allowTrackingCode: booleanValue(settings['allow_tracking_code']),
            allowSwiftPayments: booleanValue(settings['allow_swift_payments']),
            allowCryptoPayment: booleanValue(settings['allow_crypto_payment']),
            allowPaypalCommercePaypalPayment: booleanValue(settings['allow_paypal_commerce_paypal_payment']),
            allowPaypalCommerceVenmoPayment: booleanValue(settings['allow_paypal_commerce_venmo_payment']),
            allowCustomDonation: settings['allow_custom_donation'] === undefined
                ? true
                : booleanValue(settings['allow_custom_donation']),
            minimumDonationAmount: numberValue(settings['minimum_donation_amount'], 1),
            payerCoverFee: settings['payer_cover_fee'] === undefined
                ? true
                : booleanValue(settings['payer_cover_fee']),
            allowAchPayment: booleanValue(settings['allow_ach_payment']),
            allowVenmoPayment: booleanValue(settings['allow_venmo_payment']),
            allowPaypalPayment: booleanValue(settings['allow_paypal_payment']),
        });
    }
    intakePayload() {
        const value = this.intakeForm.getRawValue();
        return {
            campaign_bank_account: this.intakeBankAccount(),
            background_color: value.backgroundColor,
            primary_color: value.primaryColor,
            button_color: value.buttonColor,
            button_text_color: value.buttonTextColor,
            display_image: value.displayImage,
            call_to_action: value.callToAction,
            button_label: value.buttonLabel,
            default_frequency: value.defaultFrequency,
            recommended_frequency: value.recommendedFrequency,
            recurring_frequencies: value.recurringFrequencies,
            tracking_code: value.allowTrackingCode
                ? {
                    label: value.trackingLabel,
                    codes: splitCsv(value.trackingCodes).join(','),
                    code_list: splitCsv(value.trackingCodes),
                }
                : undefined,
            allow_tracking_code: value.allowTrackingCode,
            allow_swift_payments: value.allowSwiftPayments,
            allow_crypto_payment: value.allowCryptoPayment,
            allow_paypal_commerce_paypal_payment: value.allowPaypalCommercePaypalPayment,
            allow_paypal_commerce_venmo_payment: value.allowPaypalCommerceVenmoPayment,
            predefined_amounts: value.predefinedAmounts,
            allow_custom_donation: value.allowCustomDonation,
            minimum_donation_amount: value.minimumDonationAmount,
            payer_cover_fee: value.payerCoverFee,
            allow_ach_payment: value.allowAchPayment,
            allow_venmo_payment: value.allowVenmoPayment,
            allow_paypal_payment: value.allowPaypalPayment,
        };
    }
    syncConditionalValidators() {
        const goalAmount = this.campaignForm.controls.goal_amount;
        const startDate = this.campaignForm.controls.start_date;
        const endDate = this.campaignForm.controls.end_date;
        goalAmount.setValidators(this.campaignForm.controls.has_target_goal.value
            ? [Validators.required, positiveNumberValidator]
            : [positiveNumberValidator]);
        startDate.setValidators(this.campaignForm.controls.has_target_timeframe.value ? [Validators.required] : []);
        endDate.setValidators(this.campaignForm.controls.has_target_timeframe.value ? [Validators.required] : []);
        goalAmount.updateValueAndValidity({ emitEvent: false });
        startDate.updateValueAndValidity({ emitEvent: false });
        endDate.updateValueAndValidity({ emitEvent: false });
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    static ɵfac = function CampaignEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CampaignEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CampaignEditPage, selectors: [["app-campaign-edit-page"]], viewQuery: function CampaignEditPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.fileInput = _t.first);
        } }, features: [i0.ɵɵProvidersFeature([PageService, SortService])], decls: 49, vars: 13, consts: [["campaignTabIcon", ""], ["uploadPlaceholder", ""], ["fileInput", ""], ["platformDateGrid1", ""], ["template", ""], ["header", ""], ["content", ""], ["platformDateGrid2", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/campaign"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/management-console/campaign.webp", "alt", "", "aria-hidden", "true", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image"], ["module", "campaign"], [1, "terms-sections-list"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table", "mb-lg-0", "mb-md-0", "mb-sm-3", "mb-3"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/campaign", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3", "align-self-center"], ["ejs-button", "", "target", "_blank", "rel", "noopener", "class", "btn custom-btn addstoreBtn py-2 mb-3 align-self-center", 3, "href", 4, "ngIf"], ["class", "home-config-status", 3, "ngClass", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["aria-label", "Campaign Management sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "class", "web-campaign-menu-item", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "tab-content", "flex-auto", "w-lg-auto", "w-md-auto", "w-sm-100", "w-100", "profileSetting-list-Content", "campaign-edit-content"], [3, "title"], ["class", "profile-settings web-campaign-create-page", 3, "formGroup", 4, "ngIf"], ["class", "profile-settings web-campaign-tab-panel", 4, "ngIf"], ["class", "profile-settings web-campaign-tab-panel platform-offline-contribution", 4, "ngIf"], ["class", "profile-settings web-campaign-tab-panel platform-team-fundraising", 4, "ngIf"], [3, "snippet"], ["ejs-button", "", "target", "_blank", "rel", "noopener", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3", "align-self-center", 3, "href"], [1, "home-config-status", 3, "ngClass"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "click", "ngClass"], ["src", "/assets/images/new-ui-image/general-information.png", "alt", "", "aria-hidden", "true", 4, "ngIf", "ngIfElse"], ["src", "/assets/images/new-ui-image/general-information.png", "alt", "", "aria-hidden", "true"], ["alt", "", "aria-hidden", "true", 3, "src"], [1, "profile-settings", "web-campaign-create-page", 3, "formGroup"], ["class", "campaign-expert-mode-row web-create-expert-row", 4, "ngIf"], [1, "campaign-flow-wrapper", "campaign-flow-form", "AIupdateformcamp", 3, "keydown.enter"], ["class", "campaign-step campaign-step-1", 4, "ngIf"], ["class", "campaign-step campaign-step-2", 4, "ngIf"], ["class", "campaign-step campaign-step-3", 4, "ngIf"], [1, "campaign-expert-mode-row", "web-create-expert-row"], [1, "campaign-setting-row", "justify-content-between"], ["aria-hidden", "true", 1, "campaign-setting-icon", "campaign-expert-source-icon"], [1, "bi", "bi-person-gear"], [1, "campaign-setting-content"], [1, "campaign-setting-top"], ["for", "expert-mode-toggle"], [1, "text-muted"], ["id", "expert-mode-toggle", "formControlName", "expert_mode", 3, "disabled"], [1, "campaign-step", "campaign-step-1"], [1, "campaign-step-header"], [1, "campaign-step-number"], [1, "campaign-step-label"], [1, "campaign-step-title"], [1, "campaign-step-description"], [1, "campaign-cause-card"], ["for", "campaign-ai-input", 1, "campaign-field-label"], [1, "campaign-cause-input-wrapper"], ["id", "campaign-ai-input", "cssClass", "campaign-cause-textarea platform-purpose-editor", "placeholder", "Tell us about your campaign.", "formControlName", "campaign_ai_input", 3, "multiline", "htmlAttributes"], [3, "textChange"], [1, "campaign-field-footer"], [1, "text-muted", "campaign-purpose-requirement"], ["class", "text-success", 4, "ngIf"], [1, "campaign-step-actions", "justify-content-end"], ["ejs-button", "", "type", "button", "cssClass", "campaign-start-recommendation", 1, "btn", "custom-btn", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-stars", "me-2"], ["ejs-button", "", "type", "button", "class", "btn campaign-next-button", 3, "disabled", "click", 4, "ngIf"], [1, "text-success"], ["ejs-button", "", "type", "button", 1, "btn", "campaign-next-button", 3, "click", "disabled"], [1, "campaign-step", "campaign-step-2"], ["class", "campaign-step-header", 4, "ngIf"], ["class", "campaign-source-recommendation", 4, "ngIf"], ["class", "tabel-data table-preview-box campaign-draft-card web-create-campaign-card", 4, "ngIf"], [1, "campaign-source-recommendation"], [1, "platform-information-grid", "channel-information-grid"], ["aria-label", "Campaign Details", 1, "platform-information-section", "platform-information-details"], [1, "form-group", "mb-3"], ["for", "recommended-name", 1, "form-lable-update"], ["id", "recommended-name", "placeholder", "Name", "formControlName", "name"], ["class", "e-error", 4, "ngIf"], ["for", "recommended-tagline", 1, "form-lable-update"], ["id", "recommended-tagline", "placeholder", "Tagline", "formControlName", "tagline"], [1, "campaign-setting-row"], [1, "campaign-setting-icon", "goal-icon"], ["aria-hidden", "true", 1, "bi", "bi-bullseye"], ["for", "recommended-goal-toggle"], ["id", "recommended-goal-toggle", "formControlName", "has_target_goal"], ["class", "mt-2", 4, "ngIf"], [1, "campaign-setting-icon", "calendar-icon"], ["aria-hidden", "true", 1, "bi", "bi-calendar-event"], ["for", "recommended-deadline-toggle"], ["id", "recommended-deadline-toggle", "formControlName", "has_target_timeframe"], ["class", "campaign-recommendation-dates", 4, "ngIf"], [1, "form-group", "mb-3", "platform-information-description"], ["for", "recommended-description", 1, "form-lable-update"], ["id", "recommended-description", "placeholder", "Description", "formControlName", "description", 3, "multiline"], ["aria-label", "Media & Visibility", 1, "platform-information-section"], [1, "form-lable-update"], [1, "campaign-recommendation-image"], ["alt", "Image", 3, "src", 4, "ngIf"], ["title", "Delete image", "ejs-button", "", "type", "button", "class", "campaign-image-delete platform-image-delete", "aria-label", "Delete campaign image", 3, "keydown", "click", 4, "ngIf"], ["accept", ".jpg,.jpeg,.bmp,.gif,.png", 3, "selected"], ["for", "recommended-video", 1, "form-lable-update"], ["id", "recommended-video", "placeholder", "Paste Your YouTube Video Link", "formControlName", "video_url"], [1, "campaign-setting-icon", "detail-icon"], ["aria-hidden", "true", 1, "bi", "bi-bar-chart-line"], [1, "campaign-setting-content", "campaign-setting-top"], ["for", "recommended-details"], ["id", "recommended-details", "formControlName", "show_details"], [1, "campaign-setting-icon", "social-icon"], ["aria-hidden", "true", 1, "bi", "bi-share"], ["for", "recommended-sharing"], ["id", "recommended-sharing", "formControlName", "social_media_sharing"], [1, "campaign-cta-settings"], [1, "campaign-cta-title"], [1, "campaign-cta-note"], ["aria-hidden", "true", 1, "bi", "bi-info-circle", "me-1"], [1, "campaign-cta-row"], ["for", "recommended-give"], ["id", "recommended-give", "formControlName", "give_now"], ["for", "recommended-recurring"], ["id", "recommended-recurring", "formControlName", "recurring_donation"], ["for", "recommended-pledge"], ["id", "recommended-pledge", "formControlName", "pledge_future_donation"], ["for", "recommended-sponsor"], ["id", "recommended-sponsor", "formControlName", "sponsor"], [1, "campaign-edit-note"], [1, "campaign-draft-actions"], ["ejs-button", "", "type", "button", 1, "btn", "campaign-prev-btn", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-arrow-left", "me-2"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", 3, "click", "disabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "campaign-publish-btn", 3, "click", "disabled"], [1, "e-error"], [1, "mt-2"], ["aria-label", "Goal amount", "format", "c2", "placeholder", "Enter goal amount", "formControlName", "goal_amount", 3, "min"], [1, "campaign-recommendation-dates"], ["for", "recommended-start"], ["id", "recommended-start", "placeholder", "Start date", "format", "MM/dd/yyyy", "formControlName", "start_date"], ["for", "recommended-end"], ["id", "recommended-end", "placeholder", "End date", "format", "MM/dd/yyyy", "formControlName", "end_date"], ["alt", "Image", 3, "src"], ["title", "Delete image", "ejs-button", "", "type", "button", "aria-label", "Delete campaign image", 1, "campaign-image-delete", "platform-image-delete", 3, "keydown", "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], [1, "tabel-data", "table-preview-box", "campaign-draft-card", "web-create-campaign-card"], [1, "campaign-draft-header"], [1, "section-title", "fs-4", "my-2"], [1, "form-group", "mb-2"], ["for", "campaign-name", 1, "form-lable-update"], ["id", "campaign-name", "cssClass", "web-textbox", "placeholder", "Name", "formControlName", "name", 3, "ngClass"], ["for", "campaign-tagline", 1, "form-lable-update"], ["id", "campaign-tagline", "cssClass", "web-textbox", "placeholder", "Tagline", "formControlName", "tagline", 3, "ngClass"], [1, "platform-information-toggle", "mb-2"], ["id", "checkTargetGoal", "formControlName", "has_target_goal"], ["for", "checkTargetGoal", 1, "form-check-label"], [1, "required-star"], [1, "input-group", "mb-2", "campaign-goal-input"], [1, "input-group-text"], ["id", "target-goal", "cssClass", "web-numericbox", "placeholder", "Write your goal here...", "format", "n2", "formControlName", "goal_amount", 3, "min"], ["class", "e-error d-block mb-2", 4, "ngIf"], ["id", "checkTargetTimeframe", "formControlName", "has_target_timeframe"], ["for", "checkTargetTimeframe", 1, "form-check-label"], [1, "row", "w-100", "m-0", "campaign-date-row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "ps-lg-0", "ps-md-0", "ps-sm-0", "ps-2", "pe-2"], ["for", "start-date", 1, "form-lable-update"], [1, "campaign-date-input-wrap"], ["id", "start-date", "placeholder", "mm/dd/yyyy", "format", "MM/dd/yyyy", "formControlName", "start_date"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "pe-lg-0", "pe-md-0", "pe-sm-0", "pe-2", "ps-2"], ["for", "end-date", 1, "form-lable-update"], ["id", "end-date", "placeholder", "mm/dd/yyyy", "format", "MM/dd/yyyy", "formControlName", "end_date"], [1, "form-group", "mb-2", "platform-information-description"], ["for", "campaign-description", 1, "form-lable-update"], ["id", "campaign-description", "cssClass", "web-textbox", "placeholder", "Description", "formControlName", "description", 3, "multiline", "ngClass"], [1, "form-group", "mb-2", "col-sm-12"], [1, "store-logo-box", "position-relative", "text-center", "campaign-image-upload", 3, "click"], [4, "ngIf", "ngIfElse"], ["accept", ".jpg,.jpeg,.bmp,.gif,.png", "hidden", "", 3, "selected"], ["for", "campaign-video", 1, "form-lable-update"], ["id", "campaign-video", "cssClass", "web-textbox", "placeholder", "Paste Your Youtube Video Link", "formControlName", "video_url"], ["class", "form-group mb-2 d-flex align-items-center justify-content-between", 4, "ngIf"], [1, "my-3", "campaign-dashed-divider"], [1, "form-group", "mb-2", "d-flex", "align-items-center", "justify-content-between"], ["for", "show-details", 1, "form-lable-update"], ["id", "show-details", "formControlName", "show_details"], ["for", "social-sharing", 1, "form-lable-update"], ["id", "social-sharing", "formControlName", "social_media_sharing"], [1, "form-lable-update", "fw-bold"], [1, "d-block", "mb-3", "bg-warning", "bg-opacity-25", "d-flex", "align-items-center", "p-2", "rounded-2", "text-sm", "text-dark", "campaign-warning-note"], ["aria-hidden", "true", 1, "warning-diamond"], [1, "actionBorder_checkup", "web-cta-actions"], [1, "d-flex", "justify-content-between", "mb-2"], ["formControlName", "give_now"], ["formControlName", "recurring_donation"], ["formControlName", "pledge_future_donation"], [1, "d-flex", "justify-content-between"], ["formControlName", "sponsor"], [1, "campaign-draft-header-actions"], ["ejs-button", "", "type", "button", "class", "btn custom-btn greenBtn py-2 px-3 me-2", 3, "disabled", "click", 4, "ngIf"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "py-2", "px-3", "campaign-publish-btn", 3, "click", "disabled"], [1, "e-error", "d-block", "mb-2"], [1, "campaign-uploaded-image"], ["alt", "Image", 1, "img-fluid", "uploadFileImgStoreLogo", 3, "src"], ["aria-label", "Delete image", "ejs-button", "", "type", "button", "title", "Delete image", 1, "btn", "deleteBtnList", "btn-trash-action-image", "p-0", "campaign-image-delete", "platform-image-delete", 3, "keydown", "click"], [1, "campaign-upload-placeholder"], ["src", "/assets/home-page-configuration/upload_img.svg", "alt", "", "aria-hidden", "true", 1, "campaign-upload-cloud-icon"], ["for", "show-campaign", 1, "form-lable-update"], ["id", "show-campaign", "formControlName", "show_campaign"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", "px-3", "me-2", 3, "click", "disabled"], [1, "campaign-step", "campaign-step-3"], [1, "campaign-step-number", "bg-white"], [1, "campaign-step-label", "green-txt"], [1, "campaign-publish-card", "p-4"], [1, "campaign-success-icon"], ["aria-hidden", "true", 1, "bi", "bi-check-lg"], [1, "campaign-live-text"], [1, "campaign-publish-actions", "mt-4", "d-flex", "align-items-center", "justify-content-center", "gap-3", "flex-wrap"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "py-2", "px-3", "campaign-publish-btn", 3, "click"], ["ejs-button", "", "target", "_blank", "rel", "noopener", "class", "btn custom-btn py-2 px-3", 3, "href", 4, "ngIf"], ["ejs-button", "", "target", "_blank", "rel", "noopener", 1, "btn", "custom-btn", "py-2", "px-3", 3, "href"], [1, "profile-settings", "web-campaign-tab-panel"], [1, "tabel-data", "table-preview-box", "section-tab-block"], [1, "table-top-btns", "d-flex", "justify-content-between", "flex-wrap"], [1, "campaign-search", "web-search-box", "mb-3"], [1, "sr-only"], ["type", "text", "placeholder", "Search...", 3, "input", "value", "showClearButton"], ["aria-hidden", "true"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3", 3, "click"], ["class", "edit-store-form-update web-campaign-inline-form mb-4", 3, "formGroup", "ngSubmit", 4, "ngIf"], [1, "table-responsive"], [1, "table", "table-striped", "table-bordered", "home-config-web-table-grid", 3, "sortSettings", "dataSource", "allowPaging", "allowSorting", "pageSettings", "enableHover", "allowSelection"], ["field", "create_date", "headerText", "Date", "width", "120", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "name", "headerText", "Name", "width", "150", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "description", "headerText", "Description", "width", "150", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Actions", "width", "120", "textAlign", "Center", "headerTextAlign", "Center"], [1, "edit-store-form-update", "web-campaign-inline-form", "mb-4", 3, "ngSubmit", "formGroup"], [1, "form-row", "row", "w-100", "m-0"], [1, "form-group", "mb-2", "col-lg-6", "col-md-12", "col-sm-12", "col-12"], ["formControlName", "name", "placeholder", "Update name"], ["formControlName", "description", "placeholder", "Update description", 3, "multiline"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-3", "col-sm-12"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-2", 3, "disabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", "py-2", 3, "click"], ["ejs-button", "", "type", "button", "title", "Edit Campaign Update", 1, "btn", "btn-apply", "editbtn", "p-0", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "title", "Delete Campaign Update", 1, "btn", "btn-apply", "deleteBtnList", "btn-trash-action", "p-0", "m-1", 3, "click"], [1, "home-config-intake-grid", "home-config-intake-customizer", 3, "ngSubmit", "formGroup"], [1, "home-config-accordion-column"], [1, "home-config-accordion"], ["expanded", "true"], [1, "home-config-intake-preview"], [1, "home-config-preview-card"], [1, "home-config-preview-org"], [1, "home-config-preview-progress"], [1, "home-config-preview-body"], [1, "home-config-preview-amount"], ["value", "Enter amount", 3, "readonly"], [1, "home-config-preview-subhead"], ["value", "Name", 3, "readonly"], ["value", "Email", 3, "readonly"], [1, "home-config-preview-checkbox"], [3, "disabled"], ["ejs-button", "", "type", "button"], [1, "home-config-preview-powered"], ["src", "/assets/giveanywhere-logo.png", "alt", "GiveAnywhere"], [1, "home-config-submit"], ["ejs-button", "", "type", "submit", 1, "home-config-btn", "home-config-btn-save", 3, "disabled"], ["ejs-button", "", "type", "button", 1, "home-config-btn", "home-config-btn-reset", 3, "click", "disabled"], [1, "home-config-accordion-content"], [1, "home-config-color-setting"], [1, "home-config-color-field"], ["ejs-colorpicker", "", "type", "color", "formControlName", "backgroundColor", "mode", "Palette"], ["ejs-colorpicker", "", "type", "color", "formControlName", "primaryColor", "mode", "Palette"], ["ejs-colorpicker", "", "type", "color", "formControlName", "buttonColor", "mode", "Palette"], ["ejs-colorpicker", "", "type", "color", "formControlName", "buttonTextColor", "mode", "Palette"], [1, "home-config-checkline"], ["formControlName", "displayImage"], ["formControlName", "callToAction", "placeholder", "Call To Action"], ["formArrayName", "predefinedAmounts", 1, "platform-donation-amounts"], [1, "platform-donation-amount-row", 3, "formGroupName"], ["ejs-button", "", "type", "button", 3, "click"], ["format", "n2", "formControlName", "minimumDonationAmount", 3, "min"], ["formControlName", "allowCustomDonation"], ["formControlName", "amount", "format", "c2", 3, "min"], ["formControlName", "description", "placeholder", "What this donation supports"], ["ejs-button", "", "type", "button", "aria-label", "Remove donation amount", 3, "click"], ["formControlName", "payerCoverFee"], ["formControlName", "allowAchPayment"], ["formControlName", "allowVenmoPayment"], ["formControlName", "allowPaypalPayment"], ["formControlName", "buttonLabel", "popupHeight", "300px", 3, "dataSource", "allowFiltering", "zIndex"], ["formControlName", "recurringFrequencies", "mode", "CheckBox", "popupHeight", "300px", 3, "dataSource", "showSelectAll", "allowFiltering", "zIndex"], ["formControlName", "defaultFrequency", "popupHeight", "300px", 3, "dataSource", "allowFiltering", "zIndex"], ["formControlName", "recommendedFrequency", "popupHeight", "300px", 3, "dataSource", "showClearButton", "allowFiltering", "zIndex"], ["formControlName", "allowTrackingCode"], ["formControlName", "allowSwiftPayments"], ["formControlName", "allowCryptoPayment"], ["formControlName", "allowPaypalCommercePaypalPayment"], ["formControlName", "allowPaypalCommerceVenmoPayment"], ["formControlName", "trackingLabel"], ["formControlName", "trackingCodes", "placeholder", "Comma-separated codes"], [3, "selectedChange", "organizationId", "selected"], [1, "profile-settings", "web-campaign-tab-panel", "platform-offline-contribution"], [1, "tabel-data", "table-preview-box", "pb-3", "mt-lg-0", "mt-md-0", "mt-sm-3", "mt-3"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-wrap"], [1, "lightBtnText", "boldtext", "py-2", "mb-3", "px-0", "me-auto", "align-self-center"], [1, "pre-grid-view"], [1, "d-flex", "justify-content-start", "all-media-boxes-content"], [1, "col-lg-12", "col-md-12", "col-sm-12", "col-12"], [3, "ngSubmit", "formGroup"], ["formControlName", "source", "placeholder", "Select the source", "popupHeight", "220px", 3, "dataSource", "fields"], ["format", "c2", "currency", "USD", "decimals", "2", "formControlName", "amount", 3, "min"], ["formControlName", "giver_name", "placeholder", "Name of the contributor"], ["formControlName", "giver_email", "placeholder", "Email of the contributor"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-lg-nowrap", "flex-wrap", "mt-4"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "greenBtn", "py-2", "me-lg-3", "me-md-0", "me-sm-0", "me-0", "mb-3", "w-lg-auto", "w-md-auto", "w-50", 3, "disabled"], [1, "profile-settings", "web-campaign-tab-panel", "platform-team-fundraising"], ["class", "edit-store-form-update web-team-form mb-4", 3, "formGroup", "ngSubmit", 4, "ngIf"], ["field", "campaign_name", "headerText", "Campaign Association", "width", "150", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "create_date_str", "headerText", "Date Time", "width", "150", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["headerText", "Action", "width", "160", "textAlign", "Center", "headerTextAlign", "Center"], [3, "selected", "selectedItem"], [3, "header"], [3, "header", "disabled"], [3, "embedded", "memberCampaignId", "memberTeamId"], [1, "edit-store-form-update", "web-team-form", "mb-4", 3, "ngSubmit", "formGroup"], [1, "form-group", "mb-2", "col-lg-6", "col-md-10", "col-sm-12", "col-12"], ["formControlName", "name", "placeholder", "Team Name"], ["formControlName", "captain_name", "placeholder", "Team Captain"], ["formControlName", "captain_email", "placeholder", "Team Captain Email"], [1, "form-group", "mb-2", "required-optional", "mt-2"], [1, "form-lable-update", "d-flex", "align-items-center"], ["formControlName", "has_target_goal", 1, "ms-2"], ["placeholder", "Target Goal Amount", "format", "c2", "currency", "USD", "decimals", "2", "formControlName", "goal_amount", 3, "min"], ["formControlName", "tagline", "placeholder", "Team Tag Line"], ["formControlName", "message", "placeholder", "Message", 3, "multiline"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-lg-nowrap", "flex-wrap", "mt-4", "col-sm-12"], ["ejs-button", "", "type", "button", "title", "Edit Team", 1, "btn", "btn-apply", "editbtn", "p-0", 3, "click"], ["ejs-button", "", "type", "button", "title", "Delete Team", 1, "btn", "btn-apply", "deleteBtnList", "btn-trash-action", "p-0", "m-1", 3, "click"], ["ejs-button", "", "type", "button", "title", "Open Team Page", 1, "btn", "btn-apply", "editbtn", "p-0", "ms-1", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-box-arrow-up-right"], [1, "tabel-data", "table-preview-box", "web-downloads-panel"], [1, "col-lg-6", "col-md-12", "col-sm-12", "col-12", "mb-4", "p-0"], [1, "titlecard-donation", "text-center"], [1, "row", "mt-4"], [1, "col-lg-12", "col-md-12", "col-sm-12", "col-12", "mb-4"], [1, "report-card-donation"], [1, "card-donation-box", "p-0", "grid-card-blog"], [1, "img-posters", "position-relative", "w-100"], ["src", "/assets/home-page-configuration/download-poster-ftr.png", "alt", "Poster Download", 1, "carddonationImage"], [1, "downloadinfo_content"], [1, "titlecard-donation"], [1, "money-text-para", "mb-0"], ["ejs-button", "", "type", "button", 1, "btn", "dwn-btns", 3, "click", "disabled"], ["aria-hidden", "true", 1, "download-arrow"], ["src", "/assets/home-page-configuration/download-qr-code.png", "alt", "QR Code Download", 1, "carddonationImage"], ["src", "/assets/home-page-configuration/donate-button-download.png", "alt", "HTML Button", 1, "carddonationImage"], ["src", "/assets/home-page-configuration/donwload-html.png", "alt", "HTML Donation Page", 1, "carddonationImage"], [1, "home-config-download-code"], ["ejs-button", "", "type", "button", "class", "btn dwn-btns", 3, "disabled", "click", 4, "ngIf"], [3, "closed", "snippet"]], template: function CampaignEditPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 8)(2, "section", 9)(3, "article", 10)(4, "div", 11)(5, "div", 12)(6, "div", 13)(7, "h1", 14);
            i0.ɵɵtext(8);
            i0.ɵɵelementStart(9, "span", 15);
            i0.ɵɵtext(10, "Campaign");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 16)(12, "ol", 17)(13, "li", 18)(14, "a", 19);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 18)(17, "a", 20);
            i0.ɵɵtext(18, "Campaign Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "li", 21);
            i0.ɵɵtext(20);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(21, "div", 12)(22, "div", 22)(23, "div", 23);
            i0.ɵɵelement(24, "img", 24)(25, "app-module-guide", 25);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(26, "section", 26)(27, "article", 27)(28, "div", 28)(29, "div", 29)(30, "div", 30)(31, "a", 31);
            i0.ɵɵtext(32, "Go Back");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(33, CampaignEditPage_a_33_Template, 2, 1, "a", 32);
            i0.ɵɵelementEnd()()();
            i0.ɵɵtemplate(34, CampaignEditPage_p_34_Template, 2, 2, "p", 33);
            i0.ɵɵelementStart(35, "div", 34)(36, "aside", 35)(37, "div", 36);
            i0.ɵɵtext(38, "Campaign");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(39, CampaignEditPage_button_39_Template, 6, 6, "button", 37);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(40, "section", 38);
            i0.ɵɵelement(41, "app-tab-section-heading", 39);
            i0.ɵɵtemplate(42, CampaignEditPage_section_42_Template, 6, 5, "section", 40)(43, CampaignEditPage_section_43_Template, 23, 17, "section", 41)(44, CampaignEditPage_section_44_Template, 84, 17, "section", 41)(45, CampaignEditPage_section_45_Template, 30, 5, "section", 42)(46, CampaignEditPage_section_46_Template, 22, 18, "section", 43)(47, CampaignEditPage_section_47_Template, 73, 7, "section", 41);
            i0.ɵɵelementEnd()()()();
            i0.ɵɵconditionalCreate(48, CampaignEditPage_Conditional_48_Template, 1, 1, "app-code-snippet-dialog", 44);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            let tmp_12_0;
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.isEditMode() ? "Edit" : "Add New", " ");
            i0.ɵɵadvance(12);
            i0.ɵɵtextInterpolate1(" ", ctx.activeTabLabel(), " ");
            i0.ɵɵadvance(13);
            i0.ɵɵproperty("ngIf", ctx.publicCampaignUrl());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("ngForOf", ctx.visibleTabs());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("title", ctx.activeTabLabel());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "information");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "updates");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "intake");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "outside");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "teams");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "downloads");
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_12_0 = ctx.downloadSnippet()) ? 48 : -1, tmp_12_0);
        } }, dependencies: [ModuleGuideComponent,
            IntakeBankAccountComponent,
            CodeSnippetDialogComponent,
            IndividualTeamCaptainComponent,
            TabModule, i1.TabComponent, i1.TabItemDirective, i1.TabItemsDirective, SpeechToTextComponent,
            AccountWorkspaceHeaderComponent,
            CheckBoxModule, i2.CheckBoxComponent, DatePickerModule, i3.DatePickerComponent, FilePickerComponent,
            AccordionModule, i1.AccordionComponent, i1.AccordionItemDirective, i1.AccordionItemsDirective, ButtonModule, i2.ButtonComponent, ColorPickerModule, i4.ColorPickerComponent, DropDownListModule, i5.DropDownListComponent, GridModule, i6.GridComponent, i6.ColumnDirective, i6.ColumnsDirective, i6.AggregateColumnDirective, i6.AggregateColumnsDirective, MultiSelectAllModule, i5.MultiSelectComponent, NgClass,
            NgFor,
            NgIf,
            NumericTextBoxModule, i4.NumericTextBoxComponent, ReactiveFormsModule, i7.ɵNgNoValidate, i7.DefaultValueAccessor, i7.NgControlStatus, i7.NgControlStatusGroup, i7.FormGroupDirective, i7.FormControlName, i7.FormGroupName, i7.FormArrayName, RouterLink,
            SwitchModule, i2.SwitchComponent, TabSectionHeadingComponent,
            TextBoxModule, i4.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CampaignEditPage, [{
        type: Component,
        args: [{ selector: 'app-campaign-edit-page', imports: [
                    ModuleGuideComponent,
                    IntakeBankAccountComponent,
                    CodeSnippetDialogComponent,
                    IndividualTeamCaptainComponent,
                    TabModule,
                    SpeechToTextComponent,
                    AccountWorkspaceHeaderComponent,
                    CheckBoxModule,
                    DatePickerModule,
                    FilePickerComponent,
                    AccordionModule,
                    ButtonModule,
                    ColorPickerModule,
                    DropDownListModule,
                    GridModule,
                    MultiSelectAllModule,
                    NgClass,
                    NgFor,
                    NgIf,
                    NumericTextBoxModule,
                    ReactiveFormsModule,
                    RouterLink,
                    SwitchModule,
                    TabSectionHeadingComponent,
                    TextBoxModule,
                ], providers: [PageService, SortService], template: "<app-account-workspace-header />\n\n<main class=\"inside-body-content campaign-admin web-campaign-page web-campaign-edit-page\">\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              {{ isEditMode() ? 'Edit' : 'Add New' }}\n              <span class=\"light-text\">Campaign</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/dashboard\">Management Console</a>\n                </li>\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/campaign\">Campaign Management</a>\n                </li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  {{ activeTabLabel() }}\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/management-console/campaign.webp\"\n                alt=\"\"\n                aria-hidden=\"true\"\n                class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image\"\n              />\n              <app-module-guide module=\"campaign\" />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table mb-lg-0 mb-md-0 mb-sm-3 mb-3\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              routerLink=\"/campaign\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3 align-self-center\"\n              >Go Back</a\n            >\n            <a\n              ejs-button\n              *ngIf=\"publicCampaignUrl()\"\n              [href]=\"publicCampaignUrl()\"\n              target=\"_blank\"\n              rel=\"noopener\"\n              class=\"btn custom-btn addstoreBtn py-2 mb-3 align-self-center\"\n              >Go To Campaign Page</a\n            >\n          </div>\n        </div>\n      </div>\n\n      <p *ngIf=\"statusMessage()\" class=\"home-config-status\" [ngClass]=\"statusType()\">\n        {{ statusMessage() }}\n      </p>\n\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu\"\n          aria-label=\"Campaign Management sections\"\n        >\n          <div class=\"web-menu-section-heading\">Campaign</div>\n          <button\n            ejs-button\n            *ngFor=\"let tab of visibleTabs()\"\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [ngClass]=\"{ active: activeTab() === tab.id }\"\n            (click)=\"selectTab(tab.id)\"\n          >\n            <img\n              *ngIf=\"tab.id === 'information'; else campaignTabIcon\"\n              src=\"/assets/images/new-ui-image/general-information.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            />\n            <ng-template #campaignTabIcon>\n              <img [src]=\"tab.icon\" alt=\"\" aria-hidden=\"true\" />\n            </ng-template>\n            <span>{{ tab.label }}</span>\n          </button>\n        </aside>\n\n        <section\n          class=\"tab-content flex-auto w-lg-auto w-md-auto w-sm-100 w-100 profileSetting-list-Content campaign-edit-content\"\n        >\n          <app-tab-section-heading [title]=\"activeTabLabel()\" />\n          <section\n            *ngIf=\"activeTab() === 'information'\"\n            class=\"profile-settings web-campaign-create-page\"\n            [formGroup]=\"campaignForm\"\n          >\n            <div *ngIf=\"!isEditMode()\" class=\"campaign-expert-mode-row web-create-expert-row\">\n              <div class=\"campaign-setting-row justify-content-between\">\n                <div class=\"campaign-setting-icon campaign-expert-source-icon\" aria-hidden=\"true\">\n                  <i class=\"bi bi-person-gear\"></i>\n                </div>\n                <div class=\"campaign-setting-content\">\n                  <div class=\"campaign-setting-top\">\n                    <label for=\"expert-mode-toggle\">Expert Mode</label>\n                  </div>\n                  <small class=\"text-muted\"\n                    >Turn on Expert Mode to create your campaign without AI.</small\n                  >\n                </div>\n                <ejs-switch\n                  id=\"expert-mode-toggle\"\n                  formControlName=\"expert_mode\"\n                  [disabled]=\"aiRecommendationLoading()\"\n                ></ejs-switch>\n              </div>\n            </div>\n\n            <div\n              class=\"campaign-flow-wrapper campaign-flow-form AIupdateformcamp\"\n              (keydown.enter)=\"$event.preventDefault()\"\n            >\n              <section\n                class=\"campaign-step campaign-step-1\"\n                *ngIf=\"!isEditMode() && !expertModeToggle() && currentCampaignStep() === 1\"\n              >\n                <div class=\"campaign-step-header\">\n                  <div class=\"campaign-step-number\">1</div>\n                  <div>\n                    <span class=\"campaign-step-label\">Purpose</span>\n                    <h2 class=\"campaign-step-title\">Tell us about your campaign.</h2>\n                    <p class=\"campaign-step-description\">\n                      Share a simple statement. Our AI will do the rest.\n                    </p>\n                  </div>\n                </div>\n                <div class=\"campaign-cause-card\">\n                  <label for=\"campaign-ai-input\" class=\"campaign-field-label\">Purpose</label>\n                  <div class=\"campaign-cause-input-wrapper\">\n                    <ejs-textbox\n                      id=\"campaign-ai-input\"\n                      cssClass=\"campaign-cause-textarea platform-purpose-editor\"\n                      [multiline]=\"true\"\n                      placeholder=\"Tell us about your campaign.\"\n                      [htmlAttributes]=\"{ maxlength: '500' }\"\n                      formControlName=\"campaign_ai_input\"\n                    />\n                    <app-speech-to-text (textChange)=\"appendSpeech($event)\" />\n                  </div>\n                  <div class=\"campaign-field-footer\">\n                    <small class=\"text-muted campaign-purpose-requirement\"\n                      >Enter at least {{ purposeMinimum }} characters.</small\n                    >\n                    <small class=\"text-success\" *ngIf=\"aiRecommendationMessage()\">{{\n                      aiRecommendationMessage()\n                    }}</small>\n                  </div>\n                </div>\n                <div class=\"campaign-step-actions justify-content-end\">\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"btn custom-btn\"\n                    [disabled]=\"aiRecommendationLoading()\"\n                    cssClass=\"campaign-start-recommendation\"\n                    (click)=\"generateAiRecommendation()\"\n                  >\n                    <i class=\"bi bi-stars me-2\" aria-hidden=\"true\"></i>\n                    {{ aiRecommendationLoading() ? 'Generating...' : 'Start Recommendation' }}\n                  </button>\n                  <button\n                    ejs-button\n                    *ngIf=\"aiCampaignDataReady()\"\n                    type=\"button\"\n                    class=\"btn campaign-next-button\"\n                    [disabled]=\"aiRecommendationLoading()\"\n                    (click)=\"nextCampaignStep()\"\n                  >\n                    Next\n                  </button>\n                </div>\n              </section>\n\n              <section\n                class=\"campaign-step campaign-step-2\"\n                *ngIf=\"isEditMode() || expertModeToggle() || currentCampaignStep() === 2\"\n              >\n                <div class=\"campaign-step-header\" *ngIf=\"!isEditMode() && !expertModeToggle()\">\n                  <div class=\"campaign-step-number\">2</div>\n                  <div>\n                    <span class=\"campaign-step-label\">Campaign Draft Step</span>\n                    <h2 class=\"campaign-step-title\">Our Recommendation</h2>\n                    <p class=\"campaign-step-description\">\n                      Review and edit your campaign details before publishing.\n                    </p>\n                  </div>\n                </div>\n\n                <div\n                  class=\"campaign-source-recommendation\"\n                  *ngIf=\"!isEditMode() && !expertModeToggle()\"\n                >\n                  <div class=\"platform-information-grid channel-information-grid\">\n                    <section\n                      class=\"platform-information-section platform-information-details\"\n                      aria-label=\"Campaign Details\"\n                    >\n                      <h2>Campaign Details</h2>\n\n                      <div class=\"form-group mb-3\">\n                        <label for=\"recommended-name\" class=\"form-lable-update\">Name</label>\n                        <ejs-textbox\n                          id=\"recommended-name\"\n                          placeholder=\"Name\"\n                          formControlName=\"name\"\n                        />\n                        <small class=\"e-error\" *ngIf=\"showFieldError('name')\"\n                          >Name is required</small\n                        >\n                      </div>\n                      <div class=\"form-group mb-3\">\n                        <label for=\"recommended-tagline\" class=\"form-lable-update\">Tagline</label>\n                        <ejs-textbox\n                          id=\"recommended-tagline\"\n                          placeholder=\"Tagline\"\n                          formControlName=\"tagline\"\n                        />\n                        <small class=\"e-error\" *ngIf=\"showFieldError('tagline')\"\n                          >Tagline is required</small\n                        >\n                      </div>\n\n                      <div class=\"campaign-setting-row\">\n                        <div class=\"campaign-setting-icon goal-icon\">\n                          <i class=\"bi bi-bullseye\" aria-hidden=\"true\"></i>\n                        </div>\n                        <div class=\"campaign-setting-content\">\n                          <div class=\"campaign-setting-top\">\n                            <label for=\"recommended-goal-toggle\">Goal</label>\n                            <ejs-switch\n                              id=\"recommended-goal-toggle\"\n                              formControlName=\"has_target_goal\"\n                            />\n                          </div>\n                          <div class=\"mt-2\" *ngIf=\"campaignForm.controls.has_target_goal.value\">\n                            <ejs-numerictextbox\n                              aria-label=\"Goal amount\"\n                              [min]=\"0\"\n                              format=\"c2\"\n                              placeholder=\"Enter goal amount\"\n                              formControlName=\"goal_amount\"\n                            />\n                            <small class=\"e-error\" *ngIf=\"showFieldError('goal_amount')\"\n                              >Amount goal must be a positive number</small\n                            >\n                          </div>\n                        </div>\n                      </div>\n                      <div class=\"campaign-setting-row\">\n                        <div class=\"campaign-setting-icon calendar-icon\">\n                          <i class=\"bi bi-calendar-event\" aria-hidden=\"true\"></i>\n                        </div>\n                        <div class=\"campaign-setting-content\">\n                          <div class=\"campaign-setting-top\">\n                            <label for=\"recommended-deadline-toggle\">Deadline</label>\n                            <ejs-switch\n                              id=\"recommended-deadline-toggle\"\n                              formControlName=\"has_target_timeframe\"\n                            />\n                          </div>\n                          <div\n                            class=\"campaign-recommendation-dates\"\n                            *ngIf=\"campaignForm.controls.has_target_timeframe.value\"\n                          >\n                            <div>\n                              <label for=\"recommended-start\">Start Date</label>\n                              <ejs-datepicker\n                                id=\"recommended-start\"\n                                placeholder=\"Start date\"\n                                format=\"MM/dd/yyyy\"\n                                formControlName=\"start_date\"\n                              />\n                              <small class=\"e-error\" *ngIf=\"showFieldError('start_date')\"\n                                >Start Date is required</small\n                              >\n                            </div>\n                            <div>\n                              <label for=\"recommended-end\">End Date</label>\n                              <ejs-datepicker\n                                id=\"recommended-end\"\n                                placeholder=\"End date\"\n                                format=\"MM/dd/yyyy\"\n                                formControlName=\"end_date\"\n                              />\n                              <small class=\"e-error\" *ngIf=\"showFieldError('end_date')\"\n                                >End Date is required</small\n                              >\n                            </div>\n                          </div>\n                        </div>\n                      </div>\n                      <div class=\"form-group mb-3 platform-information-description\">\n                        <label for=\"recommended-description\" class=\"form-lable-update\"\n                          >Campaign Description</label\n                        >\n                        <ejs-textbox\n                          id=\"recommended-description\"\n                          placeholder=\"Description\"\n                          [multiline]=\"true\"\n                          formControlName=\"description\"\n                        />\n                        <small class=\"e-error\" *ngIf=\"showFieldError('description')\"\n                          >Description is required</small\n                        >\n                      </div>\n                    </section>\n                    <section\n                      class=\"platform-information-section\"\n                      aria-label=\"Media &amp; Visibility\"\n                    >\n                      <h2>Media &amp; Visibility</h2>\n                      <div class=\"form-group mb-3\">\n                        <label class=\"form-lable-update\">Image</label>\n                        <div class=\"campaign-recommendation-image\">\n                          <img *ngIf=\"imagePreview()\" [src]=\"imagePreview()\" alt=\"Image\" />\n                          <button\n                            (keydown)=\"$event.stopPropagation()\"\n                            title=\"Delete image\"\n                            ejs-button\n                            type=\"button\"\n                            *ngIf=\"imagePreview()\"\n                            class=\"campaign-image-delete platform-image-delete\"\n                            aria-label=\"Delete campaign image\"\n                            (click)=\"$event.stopPropagation(); removeImage($event)\"\n                          >\n                            <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                          </button>\n                          <app-file-picker\n                            accept=\".jpg,.jpeg,.bmp,.gif,.png\"\n                            (selected)=\"uploadImage($event)\"\n                          />\n                        </div>\n                      </div>\n                      <div class=\"form-group mb-3\">\n                        <label for=\"recommended-video\" class=\"form-lable-update\"\n                          >YouTube Video Link</label\n                        >\n                        <ejs-textbox\n                          id=\"recommended-video\"\n                          placeholder=\"Paste Your YouTube Video Link\"\n                          formControlName=\"video_url\"\n                        />\n                      </div>\n\n                      <div class=\"campaign-setting-row\">\n                        <div class=\"campaign-setting-icon detail-icon\">\n                          <i class=\"bi bi-bar-chart-line\" aria-hidden=\"true\"></i>\n                        </div>\n                        <div class=\"campaign-setting-content campaign-setting-top\">\n                          <div>\n                            <label for=\"recommended-details\">Show Detail</label\n                            ><small>Display amount raised and contributions.</small>\n                          </div>\n                          <ejs-switch id=\"recommended-details\" formControlName=\"show_details\" />\n                        </div>\n                      </div>\n                      <div class=\"campaign-setting-row\">\n                        <div class=\"campaign-setting-icon social-icon\">\n                          <i class=\"bi bi-share\" aria-hidden=\"true\"></i>\n                        </div>\n                        <div class=\"campaign-setting-content campaign-setting-top\">\n                          <div>\n                            <label for=\"recommended-sharing\">Enable Social Sharing</label\n                            ><small>Allow donors to share the campaign.</small>\n                          </div>\n                          <ejs-switch\n                            id=\"recommended-sharing\"\n                            formControlName=\"social_media_sharing\"\n                          />\n                        </div>\n                      </div>\n                      <div class=\"campaign-cta-settings\">\n                        <h3 class=\"campaign-cta-title\">Call To Action Buttons</h3>\n                        <small class=\"campaign-cta-note\"\n                          ><i class=\"bi bi-info-circle me-1\" aria-hidden=\"true\"></i> Turn off all\n                          buttons if you want donors to use the QR code only.</small\n                        >\n                        <div class=\"campaign-cta-row\">\n                          <label for=\"recommended-give\">Give Now</label\n                          ><ejs-switch id=\"recommended-give\" formControlName=\"give_now\" />\n                        </div>\n                        <div class=\"campaign-cta-row\">\n                          <label for=\"recommended-recurring\">Recurring Donation</label\n                          ><ejs-switch\n                            id=\"recommended-recurring\"\n                            formControlName=\"recurring_donation\"\n                          />\n                        </div>\n                        <div class=\"campaign-cta-row\">\n                          <label for=\"recommended-pledge\">Pledge Future Donation</label\n                          ><ejs-switch\n                            id=\"recommended-pledge\"\n                            formControlName=\"pledge_future_donation\"\n                          />\n                        </div>\n                        <div class=\"campaign-cta-row\">\n                          <label for=\"recommended-sponsor\">Sponsor</label\n                          ><ejs-switch id=\"recommended-sponsor\" formControlName=\"sponsor\" />\n                        </div>\n                      </div>\n                    </section>\n                  </div>\n                  <p class=\"campaign-edit-note\">\n                    <i class=\"bi bi-info-circle me-1\" aria-hidden=\"true\"></i> You can edit all\n                    campaign details before publishing.\n                  </p>\n                  <div class=\"campaign-draft-actions\">\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn campaign-prev-btn\"\n                      [disabled]=\"saving() || aiRecommendationLoading()\"\n                      (click)=\"backCampaignStep()\"\n                    >\n                      <i class=\"bi bi-arrow-left me-2\" aria-hidden=\"true\"></i> Previous\n                    </button>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn\"\n                      [disabled]=\"saving() || aiRecommendationLoading()\"\n                      (click)=\"saveCampaign(false)\"\n                    >\n                      Save\n                    </button>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn campaign-publish-btn\"\n                      [disabled]=\"campaignForm.invalid || saving() || aiRecommendationLoading()\"\n                      (click)=\"saveCampaign(true)\"\n                    >\n                      Publish\n                    </button>\n                  </div>\n                </div>\n\n                <div\n                  *ngIf=\"isEditMode() || expertModeToggle()\"\n                  class=\"tabel-data table-preview-box campaign-draft-card web-create-campaign-card\"\n                >\n                  <div class=\"campaign-draft-header\">\n                    <h2 class=\"section-title fs-4 my-2\">\n                      {{ isEditMode() ? 'Edit Campaign' : 'Create Campaign' }}\n                    </h2>\n                  </div>\n\n                  <div class=\"platform-information-grid channel-information-grid\">\n                    <section\n                      class=\"platform-information-section platform-information-details\"\n                      aria-label=\"Campaign Details\"\n                    >\n                      <h2>Campaign Details</h2>\n                      <div class=\"form-group mb-2\">\n                        <label class=\"form-lable-update\" for=\"campaign-name\">Name</label>\n                        <ejs-textbox\n                          id=\"campaign-name\"\n                          cssClass=\"web-textbox\"\n                          placeholder=\"Name\"\n                          formControlName=\"name\"\n                          [ngClass]=\"{\n                            'is-invalid': showFieldError('name'),\n                            'is-valid': campaignForm.controls.name.valid,\n                          }\"\n                        ></ejs-textbox>\n                        <small class=\"e-error\" *ngIf=\"showFieldError('name')\"\n                          >Name is required</small\n                        >\n                      </div>\n                      <div class=\"form-group mb-2\">\n                        <label class=\"form-lable-update\" for=\"campaign-tagline\">Tagline</label>\n                        <ejs-textbox\n                          id=\"campaign-tagline\"\n                          cssClass=\"web-textbox\"\n                          placeholder=\"Tagline\"\n                          formControlName=\"tagline\"\n                          [ngClass]=\"{\n                            'is-invalid': showFieldError('tagline'),\n                            'is-valid': campaignForm.controls.tagline.valid,\n                          }\"\n                        ></ejs-textbox>\n                        <small class=\"e-error\" *ngIf=\"showFieldError('tagline')\"\n                          >Tagline is required</small\n                        >\n                      </div>\n\n                      <div class=\"platform-information-toggle mb-2\">\n                        <ejs-switch\n                          id=\"checkTargetGoal\"\n                          formControlName=\"has_target_goal\"\n                        ></ejs-switch>\n                        <label class=\"form-check-label\" for=\"checkTargetGoal\"\n                          >Has Target Goal <span class=\"required-star\">*</span></label\n                        >\n                      </div>\n                      <div class=\"input-group mb-2 campaign-goal-input\">\n                        <span class=\"input-group-text\">$</span>\n                        <ejs-numerictextbox\n                          id=\"target-goal\"\n                          cssClass=\"web-numericbox\"\n                          placeholder=\"Write your goal here...\"\n                          [min]=\"0\"\n                          format=\"n2\"\n                          formControlName=\"goal_amount\"\n                        ></ejs-numerictextbox>\n                      </div>\n                      <small class=\"e-error d-block mb-2\" *ngIf=\"showFieldError('goal_amount')\"\n                        >Amount goal must be a positive number</small\n                      >\n\n                      <div class=\"platform-information-toggle mb-2\">\n                        <ejs-switch\n                          id=\"checkTargetTimeframe\"\n                          formControlName=\"has_target_timeframe\"\n                        ></ejs-switch>\n                        <label class=\"form-check-label\" for=\"checkTargetTimeframe\"\n                          >Has Timeframe</label\n                        >\n                      </div>\n                      <div class=\"row w-100 m-0 campaign-date-row\">\n                        <div\n                          class=\"col-lg-6 col-md-6 col-sm-6 col-12 ps-lg-0 ps-md-0 ps-sm-0 ps-2 pe-2\"\n                        >\n                          <div class=\"form-group mb-2\">\n                            <label class=\"form-lable-update\" for=\"start-date\">Start Date</label>\n                            <span class=\"campaign-date-input-wrap\">\n                              <ejs-datepicker\n                                id=\"start-date\"\n                                placeholder=\"mm/dd/yyyy\"\n                                format=\"MM/dd/yyyy\"\n                                formControlName=\"start_date\"\n                              />\n                            </span>\n                            <small class=\"e-error\" *ngIf=\"showFieldError('start_date')\"\n                              >Start Date is required</small\n                            >\n                          </div>\n                        </div>\n                        <div\n                          class=\"col-lg-6 col-md-6 col-sm-6 col-12 pe-lg-0 pe-md-0 pe-sm-0 pe-2 ps-2\"\n                        >\n                          <div class=\"form-group mb-2\">\n                            <label class=\"form-lable-update\" for=\"end-date\">End Date</label>\n                            <span class=\"campaign-date-input-wrap\">\n                              <ejs-datepicker\n                                id=\"end-date\"\n                                placeholder=\"mm/dd/yyyy\"\n                                format=\"MM/dd/yyyy\"\n                                formControlName=\"end_date\"\n                              />\n                            </span>\n                            <small class=\"e-error\" *ngIf=\"showFieldError('end_date')\"\n                              >End Date is required</small\n                            >\n                          </div>\n                        </div>\n                      </div>\n\n                      <div class=\"form-group mb-2 platform-information-description\">\n                        <label class=\"form-lable-update\" for=\"campaign-description\"\n                          >Description</label\n                        >\n                        <ejs-textbox\n                          id=\"campaign-description\"\n                          cssClass=\"web-textbox\"\n                          placeholder=\"Description\"\n                          [multiline]=\"true\"\n                          formControlName=\"description\"\n                          [ngClass]=\"{\n                            'is-invalid': showFieldError('description'),\n                            'is-valid': campaignForm.controls.description.valid,\n                          }\"\n                        ></ejs-textbox>\n                        <small class=\"e-error\" *ngIf=\"showFieldError('description')\"\n                          >Description is required</small\n                        >\n                      </div>\n                    </section>\n                    <section\n                      class=\"platform-information-section\"\n                      aria-label=\"Media &amp; Visibility\"\n                    >\n                      <h2>Media &amp; Visibility</h2>\n                      <div class=\"form-group mb-2 col-sm-12\">\n                        <label class=\"form-lable-update\">Image</label>\n                        <div\n                          class=\"store-logo-box position-relative text-center campaign-image-upload\"\n                          (click)=\"fileInput.click()\"\n                        >\n                          <ng-container *ngIf=\"imagePreview(); else uploadPlaceholder\">\n                            <div class=\"campaign-uploaded-image\">\n                              <img\n                                [src]=\"imagePreview()\"\n                                class=\"img-fluid uploadFileImgStoreLogo\"\n                                alt=\"Image\"\n                              />\n                              <button\n                                (keydown)=\"$event.stopPropagation()\"\n                                aria-label=\"Delete image\"\n                                ejs-button\n                                type=\"button\"\n                                class=\"btn deleteBtnList btn-trash-action-image p-0 campaign-image-delete platform-image-delete\"\n                                title=\"Delete image\"\n                                (click)=\"$event.stopPropagation(); removeImage($event)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-container>\n                          <ng-template #uploadPlaceholder>\n                            <div class=\"campaign-upload-placeholder\">\n                              <img\n                                src=\"/assets/home-page-configuration/upload_img.svg\"\n                                alt=\"\"\n                                aria-hidden=\"true\"\n                                class=\"campaign-upload-cloud-icon\"\n                              />\n                              <p>Upload image or Drag image here</p>\n                            </div>\n                          </ng-template>\n                          <app-file-picker\n                            #fileInput\n                            accept=\".jpg,.jpeg,.bmp,.gif,.png\"\n                            hidden\n                            (selected)=\"uploadImage($event)\"\n                          ></app-file-picker>\n                        </div>\n                      </div>\n                      <div class=\"form-group mb-2\">\n                        <label class=\"form-lable-update\" for=\"campaign-video\"\n                          >YouTube Video Link</label\n                        >\n                        <ejs-textbox\n                          id=\"campaign-video\"\n                          cssClass=\"web-textbox\"\n                          placeholder=\"Paste Your Youtube Video Link\"\n                          formControlName=\"video_url\"\n                        ></ejs-textbox>\n                      </div>\n                      <div\n                        class=\"form-group mb-2 d-flex align-items-center justify-content-between\"\n                        *ngIf=\"isEditMode()\"\n                      >\n                        <label class=\"form-lable-update\" for=\"show-campaign\"\n                          >Make available on Web Page</label\n                        >\n                        <ejs-switch id=\"show-campaign\" formControlName=\"show_campaign\"></ejs-switch>\n                      </div>\n\n                      <hr class=\"my-3 campaign-dashed-divider\" />\n\n                      <div\n                        class=\"form-group mb-2 d-flex align-items-center justify-content-between\"\n                      >\n                        <label class=\"form-lable-update\" for=\"show-details\">Show Detail</label>\n                        <ejs-switch id=\"show-details\" formControlName=\"show_details\"></ejs-switch>\n                      </div>\n                      <div\n                        class=\"form-group mb-2 d-flex align-items-center justify-content-between\"\n                      >\n                        <label class=\"form-lable-update\" for=\"social-sharing\"\n                          >Enable Social Sharing</label\n                        >\n                        <ejs-switch\n                          id=\"social-sharing\"\n                          formControlName=\"social_media_sharing\"\n                        ></ejs-switch>\n                      </div>\n\n                      <div class=\"form-group mb-3\">\n                        <label class=\"form-lable-update fw-bold\">Call To Action Buttons</label>\n                        <small\n                          class=\"d-block mb-3 bg-warning bg-opacity-25 d-flex align-items-center p-2 rounded-2 text-sm text-dark campaign-warning-note\"\n                          ><span class=\"warning-diamond\" aria-hidden=\"true\">\u25C7</span> Turn off all\n                          buttons if you want donors to use the QR code only.</small\n                        >\n                        <div class=\"actionBorder_checkup web-cta-actions\">\n                          <div class=\"d-flex justify-content-between mb-2\">\n                            <label class=\"form-lable-update\">Give Now</label\n                            ><ejs-switch formControlName=\"give_now\"></ejs-switch>\n                          </div>\n                          <div class=\"d-flex justify-content-between mb-2\">\n                            <label class=\"form-lable-update\">Recurring Donation</label\n                            ><ejs-switch formControlName=\"recurring_donation\"></ejs-switch>\n                          </div>\n                          <div class=\"d-flex justify-content-between mb-2\">\n                            <label class=\"form-lable-update\">Pledge Future Donation</label\n                            ><ejs-switch formControlName=\"pledge_future_donation\"></ejs-switch>\n                          </div>\n                          <div class=\"d-flex justify-content-between\">\n                            <label class=\"form-lable-update\">Sponsor</label\n                            ><ejs-switch formControlName=\"sponsor\"></ejs-switch>\n                          </div>\n                        </div>\n                      </div>\n                    </section>\n                  </div>\n                  <div class=\"campaign-draft-header-actions\">\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn greenBtn py-2 px-3 me-2\"\n                      *ngIf=\"!isEditMode()\"\n                      [disabled]=\"saving()\"\n                      (click)=\"saveCampaign(false)\"\n                    >\n                      SAVE DRAFT\n                    </button>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn py-2 px-3 campaign-publish-btn\"\n                      [disabled]=\"campaignForm.invalid || saving()\"\n                      (click)=\"saveCampaign(true)\"\n                    >\n                      {{ isEditMode() ? 'Update Campaign' : 'PUBLISH' }}\n                    </button>\n                  </div>\n                </div>\n              </section>\n\n              <section\n                class=\"campaign-step campaign-step-3\"\n                *ngIf=\"!openedForEditing && campaignPublished() && currentCampaignStep() === 3\"\n              >\n                <div class=\"campaign-step-header\">\n                  <div class=\"campaign-step-number bg-white\">3</div>\n                  <div>\n                    <span class=\"campaign-step-label green-txt\">Publish Campaign Step</span>\n                    <h2 class=\"campaign-step-title\">Congratulations, Your Campaign is Live!</h2>\n                    <p class=\"campaign-step-description\">\n                      Your campaign has been successfully created.\n                    </p>\n                  </div>\n                </div>\n                <div class=\"campaign-publish-card p-4\">\n                  <div class=\"campaign-success-icon\">\n                    <i class=\"bi bi-check-lg\" aria-hidden=\"true\"></i>\n                  </div>\n                  <h3>{{ campaignForm.controls.name.value || 'Campaign' }}</h3>\n                  <p class=\"campaign-live-text\">Your campaign is ready to share.</p>\n                  <div\n                    class=\"campaign-publish-actions mt-4 d-flex align-items-center justify-content-center gap-3 flex-wrap\"\n                  >\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn py-2 px-3 campaign-publish-btn\"\n                      (click)=\"startNewCampaign()\"\n                    >\n                      Create Campaign\n                    </button>\n                    <a\n                      ejs-button\n                      *ngIf=\"publicCampaignUrl()\"\n                      [href]=\"publicCampaignUrl()\"\n                      target=\"_blank\"\n                      rel=\"noopener\"\n                      class=\"btn custom-btn py-2 px-3\"\n                      >View Campaign</a\n                    >\n                  </div>\n                </div>\n              </section>\n            </div>\n          </section>\n\n          <section\n            *ngIf=\"activeTab() === 'updates'\"\n            class=\"profile-settings web-campaign-tab-panel\"\n          >\n            <div class=\"tabel-data table-preview-box section-tab-block\">\n              <div class=\"table-top-btns d-flex justify-content-between flex-wrap\">\n                <label class=\"campaign-search web-search-box mb-3\">\n                  <span class=\"sr-only\">Search campaign updates</span>\n                  <ejs-textbox\n                    type=\"text\"\n                    placeholder=\"Search...\"\n                    [value]=\"updateSearch()\"\n                    (input)=\"updateSearch.set(inputValue($any($event.event)))\"\n                    [showClearButton]=\"true\"\n                  ></ejs-textbox>\n                  <span aria-hidden=\"true\"></span>\n                </label>\n                <button\n                  ejs-button\n                  type=\"button\"\n                  class=\"btn custom-btn addstoreBtn py-2 mb-3\"\n                  (click)=\"toggleUpdateForm()\"\n                >\n                  {{ showUpdateForm() ? 'Close' : 'Add Updates' }}\n                </button>\n              </div>\n              <form\n                *ngIf=\"showUpdateForm()\"\n                [formGroup]=\"updateForm\"\n                (ngSubmit)=\"saveUpdate()\"\n                class=\"edit-store-form-update web-campaign-inline-form mb-4\"\n              >\n                <div class=\"form-row row w-100 m-0\">\n                  <div class=\"form-group mb-2 col-lg-6 col-md-12 col-sm-12 col-12\">\n                    <label class=\"form-lable-update\">Name</label>\n                    <ejs-textbox formControlName=\"name\" placeholder=\"Update name\"></ejs-textbox>\n                  </div>\n                  <div class=\"form-group mb-2 col-lg-6 col-md-12 col-sm-12 col-12\">\n                    <label class=\"form-lable-update\">Description</label>\n                    <ejs-textbox\n                      [multiline]=\"true\"\n                      formControlName=\"description\"\n                      placeholder=\"Update description\"\n                    ></ejs-textbox>\n                  </div>\n                  <div\n                    class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-3 col-sm-12\"\n                  >\n                    <button\n                      ejs-button\n                      class=\"btn custom-btn greenBtn py-2 me-2\"\n                      type=\"submit\"\n                      [disabled]=\"updateForm.invalid || saving()\"\n                    >\n                      {{ editingUpdateId() ? 'Update' : 'Save' }}\n                    </button>\n                    <button\n                      ejs-button\n                      class=\"btn custom-btn pinkBtn py-2\"\n                      type=\"button\"\n                      (click)=\"toggleUpdateForm()\"\n                    >\n                      Cancel\n                    </button>\n                  </div>\n                </div>\n              </form>\n              <div class=\"table-responsive\">\n                <ejs-grid\n                  #platformDateGrid1\n                  [sortSettings]=\"{ columns: [{ field: 'create_date', direction: 'Descending' }] }\"\n                  class=\"table table-striped table-bordered home-config-web-table-grid\"\n                  [dataSource]=\"filteredUpdates()\"\n                  [allowPaging]=\"true\"\n                  [allowSorting]=\"true\"\n                  [pageSettings]=\"pageSettings\"\n                  [enableHover]=\"false\"\n                  [allowSelection]=\"false\"\n                >\n                  <e-columns>\n                    <e-column\n                      [sortComparer]=\"compareGridDates(platformDateGrid1, 'create_date')\"\n                      field=\"create_date\"\n                      headerText=\"Date\"\n                      width=\"120\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                      ><ng-template #template let-data>{{\n                        formatDisplayDate(data.create_date)\n                      }}</ng-template></e-column\n                    >\n                    <e-column\n                      field=\"name\"\n                      headerText=\"Name\"\n                      width=\"150\"\n                      clipMode=\"EllipsisWithTooltip\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                    ></e-column>\n                    <e-column\n                      field=\"description\"\n                      headerText=\"Description\"\n                      width=\"150\"\n                      clipMode=\"EllipsisWithTooltip\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                    ></e-column>\n                    <e-column\n                      headerText=\"Actions\"\n                      width=\"120\"\n                      textAlign=\"Center\"\n                      headerTextAlign=\"Center\"\n                    >\n                      <ng-template #template let-data>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn btn-apply editbtn p-0\"\n                          title=\"Edit Campaign Update\"\n                          (click)=\"editUpdate(data)\"\n                        >\n                          <i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i>\n                        </button>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn btn-apply deleteBtnList btn-trash-action p-0 m-1\"\n                          title=\"Delete Campaign Update\"\n                          (click)=\"deleteUpdate(data)\"\n                        >\n                          <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                        </button>\n                      </ng-template>\n                    </e-column>\n                  </e-columns>\n                </ejs-grid>\n              </div>\n            </div>\n          </section>\n\n          <section *ngIf=\"activeTab() === 'intake'\" class=\"profile-settings web-campaign-tab-panel\">\n            <form\n              [formGroup]=\"intakeForm\"\n              (ngSubmit)=\"saveIntake()\"\n              class=\"home-config-intake-grid home-config-intake-customizer\"\n            >\n              <div class=\"home-config-accordion-column\">\n                <ejs-accordion class=\"home-config-accordion\">\n                  <e-accordionitems>\n                    <e-accordionitem expanded=\"true\"\n                      ><ng-template #header><div>Color</div></ng-template\n                      ><ng-template #content\n                        ><div class=\"home-config-accordion-content\">\n                          <div class=\"home-config-color-setting\">\n                            <label>Background Color</label>\n                            <div class=\"home-config-color-field\">\n                              <input\n                                ejs-colorpicker\n                                type=\"color\"\n                                formControlName=\"backgroundColor\"\n                                mode=\"Palette\"\n                              /><span>{{ intakeForm.controls.backgroundColor.value }}</span>\n                            </div>\n                            <p>Note: Affects the background.</p>\n                          </div>\n                          <div class=\"home-config-color-setting\">\n                            <label>Primary Color</label>\n                            <div class=\"home-config-color-field\">\n                              <input\n                                ejs-colorpicker\n                                type=\"color\"\n                                formControlName=\"primaryColor\"\n                                mode=\"Palette\"\n                              /><span>{{ intakeForm.controls.primaryColor.value }}</span>\n                            </div>\n                            <p>Note: Affects the header and interactive elements.</p>\n                          </div>\n                          <div class=\"home-config-color-setting\">\n                            <label>Button Color</label>\n                            <div class=\"home-config-color-field\">\n                              <input\n                                ejs-colorpicker\n                                type=\"color\"\n                                formControlName=\"buttonColor\"\n                                mode=\"Palette\"\n                              /><span>{{ intakeForm.controls.buttonColor.value }}</span>\n                            </div>\n                            <p>Note: Affects the buttons on your form.</p>\n                          </div>\n                          <div class=\"home-config-color-setting\">\n                            <label>Button Text Color</label>\n                            <div class=\"home-config-color-field\">\n                              <input\n                                ejs-colorpicker\n                                type=\"color\"\n                                formControlName=\"buttonTextColor\"\n                                mode=\"Palette\"\n                              /><span>{{ intakeForm.controls.buttonTextColor.value }}</span>\n                            </div>\n                            <p>Note: Affects the buttons on your form.</p>\n                          </div>\n                        </div></ng-template\n                      ></e-accordionitem\n                    >\n                    <e-accordionitem\n                      ><ng-template #header><div>Layout</div></ng-template\n                      ><ng-template #content\n                        ><div class=\"home-config-accordion-content\">\n                          <label class=\"home-config-checkline\"\n                            ><span>Display Image</span\n                            ><ejs-switch formControlName=\"displayImage\"></ejs-switch></label\n                          ><label\n                            >Call To Action\n                            <ejs-textbox\n                              formControlName=\"callToAction\"\n                              placeholder=\"Call To Action\"\n                            ></ejs-textbox\n                          ></label></div></ng-template\n                    ></e-accordionitem>\n                    <e-accordionitem\n                      ><ng-template #header><div>Amounts</div></ng-template\n                      ><ng-template #content\n                        ><div class=\"home-config-accordion-content\">\n                          <div formArrayName=\"predefinedAmounts\" class=\"platform-donation-amounts\">\n                            <h4>Predefined Amounts</h4>\n                            @for (\n                              amount of intakeForm.controls.predefinedAmounts.controls;\n                              track amount;\n                              let index = $index\n                            ) {\n                              <div [formGroupName]=\"index\" class=\"platform-donation-amount-row\">\n                                <label\n                                  >Amount\n                                  <ejs-numerictextbox\n                                    formControlName=\"amount\"\n                                    [min]=\"1\"\n                                    format=\"c2\"\n                                  ></ejs-numerictextbox\n                                ></label>\n                                <label\n                                  >Description\n                                  <ejs-textbox\n                                    formControlName=\"description\"\n                                    placeholder=\"What this donation supports\"\n                                  ></ejs-textbox\n                                ></label>\n                                <button\n                                  ejs-button\n                                  type=\"button\"\n                                  (click)=\"removeDonationAmount(index)\"\n                                  aria-label=\"Remove donation amount\"\n                                >\n                                  <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                                </button>\n                              </div>\n                            }\n                            <button ejs-button type=\"button\" (click)=\"addDonationAmount()\">\n                              Add Amount\n                            </button>\n                          </div>\n                          <label\n                            >Minimum Donation Amount\n                            <ejs-numerictextbox\n                              [min]=\"1\"\n                              format=\"n2\"\n                              formControlName=\"minimumDonationAmount\"\n                            ></ejs-numerictextbox></label\n                          ><label class=\"home-config-checkline\"\n                            ><span>Allow Custom Donation</span\n                            ><ejs-switch formControlName=\"allowCustomDonation\"></ejs-switch\n                          ></label></div></ng-template\n                    ></e-accordionitem>\n                    <e-accordionitem\n                      ><ng-template #header><div>Payment Methods</div></ng-template\n                      ><ng-template #content\n                        ><div class=\"home-config-accordion-content\">\n                          <label class=\"home-config-checkline\"\n                            ><span>Payer Cover Fee</span\n                            ><ejs-switch formControlName=\"payerCoverFee\"></ejs-switch></label\n                          ><label class=\"home-config-checkline\"\n                            ><span>ACH Payment</span\n                            ><ejs-switch formControlName=\"allowAchPayment\"></ejs-switch></label\n                          ><label class=\"home-config-checkline\"\n                            ><span>Venmo Payment</span\n                            ><ejs-switch formControlName=\"allowVenmoPayment\"></ejs-switch></label\n                          ><label class=\"home-config-checkline\"\n                            ><span>PayPal Payment</span\n                            ><ejs-switch formControlName=\"allowPaypalPayment\"></ejs-switch\n                          ></label></div></ng-template\n                    ></e-accordionitem>\n\n                    <e-accordionitem>\n                      <ng-template #header><div>Intervals and Labels</div></ng-template>\n                      <ng-template #content\n                        ><div class=\"home-config-accordion-content\">\n                          <label\n                            >Donation Button Label\n                            <ejs-dropdownlist\n                              [dataSource]=\"intakeButtonLabels\"\n                              formControlName=\"buttonLabel\"\n                              [allowFiltering]=\"true\"\n                              popupHeight=\"300px\"\n                              [zIndex]=\"1100\"\n                            ></ejs-dropdownlist\n                          ></label>\n                          <label\n                            >Donation Intervals\n                            <ejs-multiselect\n                              [dataSource]=\"intakeIntervals\"\n                              formControlName=\"recurringFrequencies\"\n                              mode=\"CheckBox\"\n                              [showSelectAll]=\"true\"\n                              [allowFiltering]=\"true\"\n                              popupHeight=\"300px\"\n                              [zIndex]=\"1100\"\n                            ></ejs-multiselect\n                          ></label>\n                          <label\n                            >Default Interval\n                            <ejs-dropdownlist\n                              [dataSource]=\"intakeForm.controls.recurringFrequencies.value || []\"\n                              formControlName=\"defaultFrequency\"\n                              [allowFiltering]=\"true\"\n                              popupHeight=\"300px\"\n                              [zIndex]=\"1100\"\n                            ></ejs-dropdownlist\n                          ></label>\n                          <label\n                            >Recommended Interval\n                            <ejs-dropdownlist\n                              [dataSource]=\"intakeForm.controls.recurringFrequencies.value || []\"\n                              formControlName=\"recommendedFrequency\"\n                              [showClearButton]=\"true\"\n                              [allowFiltering]=\"true\"\n                              popupHeight=\"300px\"\n                              [zIndex]=\"1100\"\n                            ></ejs-dropdownlist\n                          ></label></div\n                      ></ng-template>\n                    </e-accordionitem>\n                    <e-accordionitem>\n                      <ng-template #header\n                        ><div>Tracking and Additional Payment Methods</div></ng-template\n                      >\n                      <ng-template #content\n                        ><div class=\"home-config-accordion-content\">\n                          <label\n                            >Allow Tracking Code\n                            <ejs-switch formControlName=\"allowTrackingCode\"></ejs-switch\n                          ></label>\n                          @if (intakeForm.controls.allowTrackingCode.value) {\n                            <label\n                              >Tracking Label\n                              <ejs-textbox formControlName=\"trackingLabel\"></ejs-textbox\n                            ></label>\n                            <label\n                              >Tracking Codes\n                              <ejs-textbox\n                                formControlName=\"trackingCodes\"\n                                placeholder=\"Comma-separated codes\"\n                              ></ejs-textbox\n                            ></label>\n                          }\n                          <label\n                            >Google and Apple Pay\n                            <ejs-switch formControlName=\"allowSwiftPayments\"></ejs-switch\n                          ></label>\n                          <label\n                            >Crypto - Stablecoin\n                            <ejs-switch formControlName=\"allowCryptoPayment\"></ejs-switch\n                          ></label>\n                          <label\n                            >PayPal Commerce PayPal\n                            <ejs-switch\n                              formControlName=\"allowPaypalCommercePaypalPayment\"\n                            ></ejs-switch\n                          ></label>\n                          <label\n                            >PayPal Commerce Venmo\n                            <ejs-switch\n                              formControlName=\"allowPaypalCommerceVenmoPayment\"\n                            ></ejs-switch\n                          ></label></div\n                      ></ng-template>\n                    </e-accordionitem>\n                    <e-accordionitem\n                      ><ng-template #header><div>Bank Account</div></ng-template\n                      ><ng-template #content\n                        ><app-intake-bank-account\n                          [organizationId]=\"organizationId()\"\n                          [selected]=\"intakeBankAccount()\"\n                          (selectedChange)=\"\n                            intakeBankAccount.set($event)\n                          \" /></ng-template></e-accordionitem\n                  ></e-accordionitems>\n                </ejs-accordion>\n              </div>\n              <div\n                class=\"home-config-intake-preview\"\n                [style.background]=\"intakeForm.controls.backgroundColor.value\"\n              >\n                <div class=\"home-config-preview-card\">\n                  <div class=\"home-config-preview-org\">\n                    {{ session()?.username || 'Campaign' }}\n                  </div>\n                  <div\n                    class=\"home-config-preview-progress\"\n                    [style.background]=\"intakeForm.controls.primaryColor.value\"\n                  >\n                    <span>Contact Info &amp; Amount Frequency</span><strong>1 / 2</strong>\n                  </div>\n                  <div class=\"home-config-preview-body\">\n                    <h3>\n                      {{\n                        intakeForm.controls.callToAction.value ||\n                          'Enter\n                      Donation Amount'\n                      }}\n                    </h3>\n                    <p>\n                      <strong>i</strong> You can log in to edit your recurring donation any time.\n                    </p>\n                    <label class=\"home-config-preview-amount\"\n                      ><span>$</span><ejs-textbox value=\"Enter amount\" [readonly]=\"true\"\n                    /></label>\n                    <div class=\"home-config-preview-subhead\">\n                      <h4>Contact &amp; Account Details</h4>\n                      <span>Login</span>\n                    </div>\n                    <label>Name:<ejs-textbox value=\"Name\" [readonly]=\"true\" /></label\n                    ><label>Email:<ejs-textbox value=\"Email\" [readonly]=\"true\" /></label\n                    ><label class=\"home-config-preview-checkbox\"\n                      ><ejs-checkbox [disabled]=\"true\"></ejs-checkbox> I want to create an account\n                      to manage my donations.</label\n                    ><button\n                      ejs-button\n                      type=\"button\"\n                      [style.background]=\"intakeForm.controls.buttonColor.value\"\n                      [style.color]=\"intakeForm.controls.buttonTextColor.value\"\n                    >\n                      CONTINUE TO PAYMENT\n                    </button>\n                  </div>\n                </div>\n                <div class=\"home-config-preview-powered\">\n                  Powered By |\n                  <img src=\"/assets/giveanywhere-logo.png\" alt=\"GiveAnywhere\" />\n                </div>\n              </div>\n              <div class=\"home-config-submit\">\n                <button\n                  ejs-button\n                  class=\"home-config-btn home-config-btn-save\"\n                  type=\"submit\"\n                  [disabled]=\"!campaignId() || intakeForm.invalid || saving()\"\n                >\n                  Save And Preview</button\n                ><button\n                  ejs-button\n                  class=\"home-config-btn home-config-btn-reset\"\n                  type=\"button\"\n                  (click)=\"resetIntakeDefaults()\"\n                  [disabled]=\"saving()\"\n                >\n                  Reset To Default\n                </button>\n              </div>\n            </form>\n          </section>\n\n          <section\n            *ngIf=\"activeTab() === 'outside'\"\n            class=\"profile-settings web-campaign-tab-panel platform-offline-contribution\"\n          >\n            <div class=\"tabel-data table-preview-box pb-3 mt-lg-0 mt-md-0 mt-sm-3 mt-3\">\n              <div class=\"data-entries-store-lists\">\n                <div class=\"action-buttons-top-table\">\n                  <div class=\"table-top-btns d-flex justify-content-start flex-wrap\">\n                    <h5 class=\"lightBtnText boldtext py-2 mb-3 px-0 me-auto align-self-center\">\n                      Offline Contribution\n                    </h5>\n                  </div>\n                </div>\n              </div>\n              <div class=\"pre-grid-view\">\n                <div class=\"d-flex justify-content-start all-media-boxes-content\">\n                  <div class=\"col-lg-12 col-md-12 col-sm-12 col-12\">\n                    <form [formGroup]=\"contributionForm\" (ngSubmit)=\"saveContribution()\">\n                      <div class=\"form-group mb-2\">\n                        <label class=\"form-lable-update\">Source</label>\n                        <ejs-dropdownlist\n                          [dataSource]=\"outsideContributionSources\"\n                          [fields]=\"selectFields\"\n                          formControlName=\"source\"\n                          placeholder=\"Select the source\"\n                          popupHeight=\"220px\"\n                        ></ejs-dropdownlist>\n                      </div>\n                      <div class=\"form-group mb-2\">\n                        <label class=\"form-lable-update\">Amount</label>\n                        <ejs-numerictextbox\n                          format=\"c2\"\n                          currency=\"USD\"\n                          decimals=\"2\"\n                          [min]=\"0.01\"\n                          formControlName=\"amount\"\n                        ></ejs-numerictextbox>\n                      </div>\n                      <div class=\"form-group mb-2\">\n                        <label class=\"form-lable-update\">Name</label>\n                        <ejs-textbox\n                          formControlName=\"giver_name\"\n                          placeholder=\"Name of the contributor\"\n                        ></ejs-textbox>\n                      </div>\n                      <div class=\"form-group mb-2\">\n                        <label class=\"form-lable-update\">Email</label>\n                        <ejs-textbox\n                          formControlName=\"giver_email\"\n                          placeholder=\"Email of the contributor\"\n                        ></ejs-textbox>\n                      </div>\n                      <div\n                        class=\"table-top-btns d-flex justify-content-start flex-lg-nowrap flex-wrap mt-4\"\n                      >\n                        <button\n                          ejs-button\n                          type=\"submit\"\n                          class=\"btn custom-btn greenBtn py-2 me-lg-3 me-md-0 me-sm-0 me-0 mb-3 w-lg-auto w-md-auto w-50\"\n                          [disabled]=\"!campaignId() || contributionForm.invalid || saving()\"\n                        >\n                          Submit\n                        </button>\n                      </div>\n                    </form>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </section>\n\n          <section\n            *ngIf=\"activeTab() === 'teams'\"\n            class=\"profile-settings web-campaign-tab-panel platform-team-fundraising\"\n          >\n            <div class=\"tabel-data table-preview-box section-tab-block\">\n              <div class=\"table-top-btns d-flex justify-content-between flex-wrap\">\n                <label class=\"campaign-search web-search-box mb-3\">\n                  <span class=\"sr-only\">Search teams</span>\n                  <ejs-textbox\n                    type=\"text\"\n                    placeholder=\"Search...\"\n                    [value]=\"teamSearch()\"\n                    (input)=\"teamSearch.set(inputValue($any($event.event)))\"\n                    [showClearButton]=\"true\"\n                  ></ejs-textbox>\n                  <span aria-hidden=\"true\"></span>\n                </label>\n                <button\n                  ejs-button\n                  type=\"button\"\n                  class=\"btn custom-btn addstoreBtn py-2 mb-3\"\n                  (click)=\"showTeamForm.set(!showTeamForm())\"\n                >\n                  {{ showTeamForm() ? 'Close' : 'Add Team' }}\n                </button>\n              </div>\n              @if (showTeamForm()) {\n                <ejs-tab\n                  [selectedItem]=\"teamEditorTab()\"\n                  (selected)=\"teamEditorTab.set($event.selectedIndex)\"\n                >\n                  <e-tabitems>\n                    <e-tabitem [header]=\"{ text: 'Information', iconCss: 'bi bi-info-circle' }\" />\n                    <e-tabitem\n                      [header]=\"{ text: 'Manage Members', iconCss: 'bi bi-people' }\"\n                      [disabled]=\"!editingTeamId().trim() || !campaignId().trim()\"\n                    />\n                  </e-tabitems>\n                </ejs-tab>\n                @if (teamEditorTab() === 1 && editingTeamId().trim() && campaignId().trim()) {\n                  <app-individual-team-captain\n                    [embedded]=\"true\"\n                    [memberCampaignId]=\"campaignId()\"\n                    [memberTeamId]=\"editingTeamId()\"\n                  />\n                  <button ejs-button type=\"button\" (click)=\"cancelTeamEdit()\">Back to Teams</button>\n                }\n              }\n              <form\n                *ngIf=\"showTeamForm() && teamEditorTab() === 0\"\n                [formGroup]=\"teamForm\"\n                (ngSubmit)=\"saveTeam()\"\n                class=\"edit-store-form-update web-team-form mb-4\"\n              >\n                <div class=\"form-row row w-100 m-0\">\n                  <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12 col-12\">\n                    <div class=\"row\">\n                      <div class=\"form-group mb-2 col-sm-12\">\n                        <label class=\"form-lable-update\">Team Name</label\n                        ><ejs-textbox formControlName=\"name\" placeholder=\"Team Name\"></ejs-textbox>\n                      </div>\n                      <div class=\"form-group mb-2 col-sm-12\">\n                        <label class=\"form-lable-update\">Team Captain</label\n                        ><ejs-textbox\n                          formControlName=\"captain_name\"\n                          placeholder=\"Team Captain\"\n                        ></ejs-textbox>\n                      </div>\n                      <div class=\"form-group mb-2 col-sm-12\">\n                        <label class=\"form-lable-update\">Team Captain Email</label\n                        ><ejs-textbox\n                          formControlName=\"captain_email\"\n                          placeholder=\"Team Captain Email\"\n                        ></ejs-textbox>\n                      </div>\n                    </div>\n                  </div>\n                  <div class=\"form-group mb-2 col-lg-6 col-md-10 col-sm-12 col-12\">\n                    <div class=\"row\">\n                      <div class=\"form-group mb-2 required-optional mt-2\">\n                        <label class=\"form-lable-update d-flex align-items-center\"\n                          ><span>Target Goal</span\n                          ><ejs-switch class=\"ms-2\" formControlName=\"has_target_goal\"></ejs-switch\n                        ></label>\n                        <ejs-numerictextbox\n                          placeholder=\"Target Goal Amount\"\n                          format=\"c2\"\n                          currency=\"USD\"\n                          decimals=\"2\"\n                          [min]=\"0\"\n                          formControlName=\"goal_amount\"\n                        ></ejs-numerictextbox>\n                      </div>\n                      <div class=\"form-group mb-2 col-sm-12\">\n                        <label class=\"form-lable-update\">Team Tag Line</label\n                        ><ejs-textbox\n                          formControlName=\"tagline\"\n                          placeholder=\"Team Tag Line\"\n                        ></ejs-textbox>\n                      </div>\n                      <div class=\"form-group mb-2 col-sm-12\">\n                        <label class=\"form-lable-update\">Team Message</label\n                        ><ejs-textbox\n                          [multiline]=\"true\"\n                          formControlName=\"message\"\n                          placeholder=\"Message\"\n                        ></ejs-textbox>\n                      </div>\n                    </div>\n                  </div>\n                  <div\n                    class=\"table-top-btns d-flex justify-content-end flex-lg-nowrap flex-wrap mt-4 col-sm-12\"\n                  >\n                    <button\n                      ejs-button\n                      type=\"submit\"\n                      class=\"btn custom-btn greenBtn py-2 me-2\"\n                      [disabled]=\"\n                        !campaignId() ||\n                        teamForm.invalid ||\n                        saving() ||\n                        teamLoading() ||\n                        teamLoadFailed()\n                      \"\n                    >\n                      Save Team\n                    </button>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn pinkBtn py-2\"\n                      (click)=\"cancelTeamEdit()\"\n                    >\n                      Cancel\n                    </button>\n                  </div>\n                </div>\n              </form>\n              <div class=\"table-responsive\">\n                <ejs-grid\n                  #platformDateGrid2\n                  [sortSettings]=\"{\n                    columns: [{ field: 'create_date_str', direction: 'Descending' }],\n                  }\"\n                  class=\"table table-striped table-bordered home-config-web-table-grid\"\n                  [dataSource]=\"filteredTeams()\"\n                  [allowPaging]=\"true\"\n                  [allowSorting]=\"true\"\n                  [pageSettings]=\"pageSettings\"\n                  [enableHover]=\"false\"\n                  [allowSelection]=\"false\"\n                >\n                  <e-columns>\n                    <e-column\n                      field=\"name\"\n                      headerText=\"Name\"\n                      width=\"150\"\n                      clipMode=\"EllipsisWithTooltip\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                    ></e-column>\n                    <e-column\n                      field=\"campaign_name\"\n                      headerText=\"Campaign Association\"\n                      width=\"150\"\n                      clipMode=\"EllipsisWithTooltip\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                    ></e-column>\n                    <e-column\n                      [sortComparer]=\"compareGridDates(platformDateGrid2, 'create_date_str')\"\n                      field=\"create_date_str\"\n                      headerText=\"Date Time\"\n                      width=\"150\"\n                      clipMode=\"EllipsisWithTooltip\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                    ></e-column>\n                    <e-column\n                      headerText=\"Action\"\n                      width=\"160\"\n                      textAlign=\"Center\"\n                      headerTextAlign=\"Center\"\n                    >\n                      <ng-template #template let-data>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn btn-apply editbtn p-0\"\n                          title=\"Edit Team\"\n                          (click)=\"editTeam(data)\"\n                        >\n                          <i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i>\n                        </button>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn btn-apply deleteBtnList btn-trash-action p-0 m-1\"\n                          title=\"Delete Team\"\n                          (click)=\"deleteTeam(data)\"\n                        >\n                          <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                        </button>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn btn-apply editbtn p-0 ms-1\"\n                          title=\"Open Team Page\"\n                          (click)=\"openTeamHome(data)\"\n                        >\n                          <i class=\"bi bi-box-arrow-up-right\" aria-hidden=\"true\"></i>\n                        </button>\n                      </ng-template>\n                    </e-column>\n                  </e-columns>\n                </ejs-grid>\n              </div>\n            </div>\n          </section>\n\n          <section\n            *ngIf=\"activeTab() === 'downloads'\"\n            class=\"profile-settings web-campaign-tab-panel\"\n          >\n            <div class=\"tabel-data table-preview-box web-downloads-panel\">\n              <div class=\"row\">\n                <div class=\"col-lg-6 col-md-12 col-sm-12 col-12 mb-4 p-0\">\n                  <h6 class=\"titlecard-donation text-center\">Download QR Code/Scan &amp; Give</h6>\n                  <div class=\"row mt-4\">\n                    <div class=\"col-lg-12 col-md-12 col-sm-12 col-12 mb-4\">\n                      <div class=\"report-card-donation\">\n                        <div class=\"card-donation-box p-0 grid-card-blog\">\n                          <div class=\"img-posters position-relative w-100\">\n                            <img\n                              src=\"/assets/home-page-configuration/download-poster-ftr.png\"\n                              alt=\"Poster Download\"\n                              class=\"carddonationImage\"\n                            />\n                          </div>\n                          <div class=\"downloadinfo_content\">\n                            <div>\n                              <h6 class=\"titlecard-donation\">Poster Download</h6>\n                              <p class=\"money-text-para mb-0\">\n                                Download a ready-to-print Scan To Donate poster to display anywhere.\n                              </p>\n                            </div>\n                            <button\n                              ejs-button\n                              type=\"button\"\n                              class=\"btn dwn-btns\"\n                              [disabled]=\"downloadingAsset()\"\n                              (click)=\"downloadAsset('campaign_poster', 'poster')\"\n                            >\n                              <span class=\"download-arrow\" aria-hidden=\"true\"></span>\n                              Download Poster\n                            </button>\n                          </div>\n                        </div>\n                      </div>\n                    </div>\n                    <div class=\"col-lg-12 col-md-12 col-sm-12 col-12 mb-4\">\n                      <div class=\"report-card-donation\">\n                        <div class=\"card-donation-box p-0 grid-card-blog\">\n                          <div class=\"img-posters position-relative w-100\">\n                            <img\n                              src=\"/assets/home-page-configuration/download-qr-code.png\"\n                              alt=\"QR Code Download\"\n                              class=\"carddonationImage\"\n                            />\n                          </div>\n                          <div class=\"downloadinfo_content\">\n                            <div>\n                              <h6 class=\"titlecard-donation\">QR Code Download</h6>\n                              <p class=\"money-text-para mb-0\">\n                                Create Scan To Donate experiences anywhere.\n                              </p>\n                            </div>\n                            <button\n                              ejs-button\n                              type=\"button\"\n                              class=\"btn dwn-btns\"\n                              [disabled]=\"downloadingAsset()\"\n                              (click)=\"downloadAsset('campaign_qrcode', 'qrcode')\"\n                            >\n                              <span class=\"download-arrow\" aria-hidden=\"true\"></span>\n                              Download QR Code\n                            </button>\n                          </div>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <div class=\"col-lg-6 col-md-12 col-sm-12 col-12 mb-4 p-0\">\n                  <h6 class=\"titlecard-donation text-center\">Intake Customizations</h6>\n                  <div class=\"row mt-4\">\n                    <div class=\"col-lg-12 col-md-12 col-sm-12 col-12 mb-4\">\n                      <div class=\"report-card-donation\">\n                        <div class=\"card-donation-box p-0 grid-card-blog\">\n                          <div class=\"img-posters position-relative w-100\">\n                            <img\n                              src=\"/assets/home-page-configuration/donate-button-download.png\"\n                              alt=\"HTML Button\"\n                              class=\"carddonationImage\"\n                            />\n                          </div>\n                          <div class=\"downloadinfo_content\">\n                            <div>\n                              <h6 class=\"titlecard-donation\">HTML Button</h6>\n                              <p class=\"money-text-para mb-0\">\n                                Place on your page to redirect to your customized donation page.\n                              </p>\n                            </div>\n                            <button\n                              ejs-button\n                              type=\"button\"\n                              class=\"btn dwn-btns\"\n                              [disabled]=\"downloadingAsset()\"\n                              (click)=\"downloadAsset('donate_button', 'donate_button')\"\n                            >\n                              <span class=\"download-arrow\" aria-hidden=\"true\"></span>\n                              Download Button\n                            </button>\n                          </div>\n                        </div>\n                      </div>\n                    </div>\n                    <div class=\"col-lg-12 col-md-12 col-sm-12 col-12 mb-4\">\n                      <div class=\"report-card-donation\">\n                        <div class=\"card-donation-box p-0 grid-card-blog\">\n                          <div class=\"img-posters position-relative w-100\">\n                            <img\n                              src=\"/assets/home-page-configuration/donwload-html.png\"\n                              alt=\"HTML Donation Page\"\n                              class=\"carddonationImage\"\n                            />\n                          </div>\n                          <div class=\"downloadinfo_content\">\n                            <div>\n                              <h6 class=\"titlecard-donation\">HTML Donation Page</h6>\n                              <p class=\"money-text-para mb-0\">\n                                Place on your page to iFrame the Donation Page.\n                              </p>\n                            </div>\n                            <button\n                              ejs-button\n                              type=\"button\"\n                              class=\"btn dwn-btns\"\n                              [disabled]=\"downloadingAsset()\"\n                              (click)=\"downloadAsset('donate_page', 'iframe')\"\n                            >\n                              <span class=\"download-arrow\" aria-hidden=\"true\"></span>\n                              Download iFrame Donation Page\n                            </button>\n                          </div>\n                        </div>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n              </div>\n            </div>\n            <div class=\"home-config-download-code\">\n              <button\n                ejs-button\n                type=\"button\"\n                class=\"btn dwn-btns\"\n                [disabled]=\"downloadingAsset()\"\n                (click)=\"downloadAsset('contact_qrcode', 'qrcode')\"\n              >\n                Download Contact QR Code\n              </button>\n              <button\n                ejs-button\n                type=\"button\"\n                class=\"btn dwn-btns\"\n                [disabled]=\"downloadingAsset()\"\n                (click)=\"downloadAsset('contact_block', 'iframe')\"\n              >\n                Download Contact Iframe\n              </button>\n              <button\n                *ngIf=\"campaignForm.controls.show_campaign.value\"\n                ejs-button\n                type=\"button\"\n                class=\"btn dwn-btns\"\n                [disabled]=\"downloadingAsset()\"\n                (click)=\"downloadAsset('donate_block', 'iframe')\"\n              >\n                Download Campaign Iframe\n              </button>\n            </div>\n          </section>\n        </section>\n      </div>\n    </article>\n  </section>\n  @if (downloadSnippet(); as snippet) {\n    <app-code-snippet-dialog [snippet]=\"snippet\" (closed)=\"downloadSnippet.set(null)\" />\n  }\n</main>\n" }]
    }], () => [], { fileInput: [{
            type: ViewChild,
            args: ['fileInput']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CampaignEditPage, { className: "CampaignEditPage", filePath: "src/app/features/campaign/campaign-edit.page.ts", lineNumber: 121 }); })();
function requiredTrimmedValidator(control) {
    const value = control.value;
    if (value === null || value === undefined || value === '')
        return { required: true };
    return typeof value === 'string' && value.trim().length === 0
        ? { required: true, whitespace: true }
        : null;
}
function positiveNumberValidator(control) {
    const value = control.value;
    if (value === null || value === undefined || value === '')
        return null;
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed > 0 ? null : { positiveNumber: true };
}
function defaultCallToActionButtons() {
    return {
        give_now: true,
        recurring_donation: true,
        pledge_future_donation: true,
        sponsor: true,
    };
}
function isCampaignTabId(value) {
    return (value === 'information' ||
        value === 'updates' ||
        value === 'intake' ||
        value === 'outside' ||
        value === 'teams' ||
        value === 'downloads');
}
function campaignIdOf(campaign) {
    return stringValue([campaign.qrcode_id, campaign.campaign_id, campaign.id].find((value) => value?.trim())).trim();
}
function updateIdOf(update) {
    return stringValue(update.update_id ?? update.id);
}
function publicCampaignUrlFor(campaign, campaignId, organizationId) {
    const existing = stringValue(campaign.campaign_url ?? campaign.url);
    return (existing ||
        (campaignId
            ? `${appEnvironment.campaignSiteUrl}/campaign?qrcode_id=${encodeURIComponent(campaignId)}&organizationid=${encodeURIComponent(organizationId)}`
            : ''));
}
function formatForApi(value) {
    if (!value)
        return '1-1-0001';
    const date = new Date(String(value));
    if (Number.isNaN(date.getTime()))
        return '1-1-0001';
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
}
function inputDateValue(value) {
    if (!value)
        return null;
    const parts = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value));
    const date = parts
        ? new Date(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3]))
        : new Date(String(value));
    if (Number.isNaN(date.getTime()) || date.getFullYear() < 1900)
        return null;
    return date;
}
function formatDisplayDate(value) {
    if (!value)
        return '-';
    const date = new Date(String(value));
    return Number.isNaN(date.getTime()) || date.getFullYear() < 1900
        ? '-'
        : new Intl.DateTimeFormat('en-US').format(date);
}
function numberOrNull(value) {
    const parsed = Number(value ?? NaN);
    return Number.isFinite(parsed) ? parsed : null;
}
function numberValue(value, fallback) {
    const parsed = Number(value ?? NaN);
    return Number.isFinite(parsed) ? parsed : fallback;
}
function booleanValue(value) {
    return value === true || value === 'true' || value === 1 || value === '1';
}
function recordValue(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value)
        ? value
        : null;
}
function recordFromResponse(response, key) {
    const record = recordValue(response);
    const keyed = recordValue(record?.[key]);
    return keyed ?? record ?? {};
}
function arrayFromResponse(response, key) {
    if (Array.isArray(response))
        return response;
    const record = recordValue(response);
    const keyed = record?.[key];
    if (Array.isArray(keyed))
        return keyed;
    const data = record?.['data'];
    if (Array.isArray(data))
        return data;
    const dataset = record?.['data_set'];
    return Array.isArray(dataset) ? dataset : [];
}
function stringValue(value) {
    return typeof value === 'string'
        ? value
        : value === null || value === undefined
            ? ''
            : String(value);
}
function splitCsv(value) {
    return stringValue(value)
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);
}
function filterRows(rows, search) {
    const needle = search.trim().toLowerCase();
    if (!needle)
        return rows;
    return rows.filter((row) => JSON.stringify(row).toLowerCase().includes(needle));
}
function toCampaignTeamRow(team) {
    return {
        ...team,
        create_date_str: team.create_date_str || formatDisplayDate(team.create_date),
    };
}
function sortByCreateDateDescending(left, right) {
    return new Date(right.create_date ?? 0).getTime() - new Date(left.create_date ?? 0).getTime();
}
function extractDownloadValue(response) {
    if (typeof response === 'string')
        return response;
    const record = recordValue(response);
    const value = record?.['html'] ??
        record?.['content'] ??
        record?.['url'] ??
        record?.['poster_url'] ??
        record?.['qrcode_url'] ??
        record?.['data'];
    return typeof value === 'string' ? value : '';
}
function errorMessage(error, fallback) {
    const record = recordValue(error);
    if (record && typeof record['message'] === 'string' && record['message'])
        return record['message'];
    const nested = recordValue(record?.['error']);
    if (nested && typeof nested['message'] === 'string' && nested['message'])
        return nested['message'];
    return fallback;
}
