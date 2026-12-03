import { PLATFORM_ICONS } from "../../shared/ui/platform-icons";
import { SmsCampaignsComponent } from "./sms-campaigns.component";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { DestroyRef } from "@angular/core";
import { compareGridDates } from "../../shared/ui/grid-date-sort";
import { organizationIdFor } from "../../core/auth/auth-session.service";
import { normalizeSocialPost, socialRecord, socialCallbackPlatform, } from "./social-post.model";
import { DialogModule } from "@syncfusion/ej2-angular-popups";
import { AccountWorkspaceHeaderComponent } from "../../shared/layout/account-workspace-header.component";
import { confirmAction } from "../../shared/ui/confirm-action";
import { NgFor, NgIf } from "@angular/common";
import { Component, ViewChild, inject, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { SwitchModule, ButtonModule } from "@syncfusion/ej2-angular-buttons";
import { DateTimePickerModule } from "@syncfusion/ej2-angular-calendars";
import { MultiSelectModule, DropDownListModule, } from "@syncfusion/ej2-angular-dropdowns";
import { GridModule, PageService, SearchService, SortService, } from "@syncfusion/ej2-angular-grids";
import { TextBoxModule } from "@syncfusion/ej2-angular-inputs";
import { TabModule, } from "@syncfusion/ej2-angular-navigations";
import { forkJoin, firstValueFrom } from "rxjs";
import { AuthSessionService } from "../../core/auth/auth-session.service";
import { arrayFromApi, crmId } from "./crm.service";
import { CrmOutreachService } from "./crm-outreach.service";
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-popups";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-calendars";
import * as i4 from "@syncfusion/ej2-angular-grids";
import * as i5 from "@syncfusion/ej2-angular-dropdowns";
import * as i6 from "@angular/forms";
import * as i7 from "@syncfusion/ej2-angular-navigations";
import * as i8 from "@syncfusion/ej2-angular-inputs";
const _c0 = ["socialGrid"];
const _c1 = () => ({ text: "Email", iconCss: "bi bi-envelope-fill" });
const _c2 = () => ({ text: "SMS", iconCss: "bi bi-chat-dots-fill" });
const _c3 = () => ({ text: "Social Media", iconCss: "bi bi-share-fill" });
const _c4 = () => ({ field: "scheduled_date_utc", direction: "Descending" });
const _c5 = a0 => [a0];
const _c6 = a0 => ({ columns: a0 });
const _c7 = () => ({ tab: "templates" });
function CrmOutreachPage_p_30_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 28);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("error", ctx_r0.statusType() === "error");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function CrmOutreachPage_section_31_div_30_article_24_small_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const connection_r4 = ctx.ngIf;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Connected as ", connection_r4["display_name"] || connection_r4["account_name"] || connection_r4["page_name"] || "Connected Account");
} }
function CrmOutreachPage_section_31_div_30_article_24_button_12_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 51);
    i0.ɵɵlistener("click", function CrmOutreachPage_section_31_div_30_article_24_button_12_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r5); const platform_r6 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.connect(platform_r6.id)); });
    i0.ɵɵelement(1, "i", 68);
    i0.ɵɵtext(2, " Connect");
    i0.ɵɵelementEnd();
} }
function CrmOutreachPage_section_31_div_30_article_24_button_13_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 69);
    i0.ɵɵlistener("click", function CrmOutreachPage_section_31_div_30_article_24_button_13_Template_button_click_0_listener() { const connection_r8 = i0.ɵɵrestoreView(_r7).ngIf; const platform_r6 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.disconnect(connection_r8, platform_r6.name)); });
    i0.ɵɵtext(1, " Disconnect ");
    i0.ɵɵelementEnd();
} }
function CrmOutreachPage_section_31_div_30_article_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 61)(1, "span", 62);
    i0.ɵɵelement(2, "i", 63);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div")(4, "h3");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(8, CrmOutreachPage_section_31_div_30_article_24_small_8_Template, 2, 1, "small", 64);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "div", 65)(10, "span");
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(12, CrmOutreachPage_section_31_div_30_article_24_button_12_Template, 3, 0, "button", 66)(13, CrmOutreachPage_section_31_div_30_article_24_button_13_Template, 2, 0, "button", 67);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const platform_r6 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵclassMap("crm-platform-mark " + platform_r6.id);
    i0.ɵɵadvance();
    i0.ɵɵclassMap("bi bi-" + platform_r6.id);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(platform_r6.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(platform_r6.description);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.connectionFor(platform_r6.id));
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("connected", ctx_r0.connectionFor(platform_r6.id));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.connectionFor(platform_r6.id) ? "Connected" : "Not connected");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r0.connectionFor(platform_r6.id));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.connectionFor(platform_r6.id));
} }
function CrmOutreachPage_section_31_div_30_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 47)(1, "div", 48)(2, "span", 49);
    i0.ɵɵelement(3, "i", 50);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div")(5, "h2");
    i0.ɵɵtext(6, "Social Connections ");
    i0.ɵɵelementStart(7, "small");
    i0.ɵɵtext(8, "Outreach");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "p");
    i0.ɵɵtext(10, " Connect your organization's social accounts to publish posts, grow your reach and monitor your outreach from one place. ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "button", 51);
    i0.ɵɵlistener("click", function CrmOutreachPage_section_31_div_30_Template_button_click_11_listener() { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.loadSocial()); });
    i0.ɵɵelement(12, "i", 52);
    i0.ɵɵtext(13, " Refresh ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "div", 53)(15, "div", 54)(16, "div")(17, "h2");
    i0.ɵɵtext(18, "Connected Social Platforms");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "p");
    i0.ɵɵtext(20, " Manage the social accounts connected to your organization. ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(21, "span", 55);
    i0.ɵɵelement(22, "i", 56);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(23, "div", 57);
    i0.ɵɵtemplate(24, CrmOutreachPage_section_31_div_30_article_24_Template, 14, 12, "article", 58);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "div", 59)(26, "span");
    i0.ɵɵelement(27, "i", 60);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "div")(29, "strong");
    i0.ɵɵtext(30, "Your accounts stay secure");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(31, "small");
    i0.ɵɵtext(32, "Connections are used only to manage your organization's social outreach and publishing activities.");
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(24);
    i0.ɵɵproperty("ngForOf", ctx_r0.platforms);
} }
function CrmOutreachPage_section_31_form_31_Conditional_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 75)(1, "strong");
    i0.ɵɵtext(2, "Instagram requires media for most post types.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ul")(4, "li");
    i0.ɵɵtext(5, " Provide a publicly accessible image URL (JPEG/PNG) or video URL (MP4) for feed posts, Reels, and carousels. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "li");
    i0.ɵɵtext(7, "Text-only posts cannot be published to Instagram.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "li");
    i0.ɵɵtext(9, "For carousel posts, add media URLs separated by commas.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "li");
    i0.ɵɵtext(11, " Connect a Professional/Business account linked to a Facebook Page. ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "p");
    i0.ɵɵtext(13, " Use direct, publicly accessible HTTPS URLs without redirects. ");
    i0.ɵɵelementEnd()();
} }
function CrmOutreachPage_section_31_form_31_div_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 73)(1, "label");
    i0.ɵɵtext(2, "Publish Date and Time");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-datetimepicker", 87);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
} }
function CrmOutreachPage_section_31_form_31_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 70);
    i0.ɵɵlistener("ngSubmit", function CrmOutreachPage_section_31_form_31_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.saveSocialPost()); });
    i0.ɵɵelementStart(1, "div", 54)(2, "div")(3, "h2");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6, "Create a draft, publish immediately, or schedule delivery.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(7, "div", 6)(8, "div", 71)(9, "label");
    i0.ɵɵtext(10, "Post Content");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(11, "ejs-textbox", 72);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "div", 73)(13, "label");
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(15, "ejs-textbox", 74);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(16, CrmOutreachPage_section_31_form_31_Conditional_16_Template, 14, 0, "div", 75);
    i0.ɵɵelementStart(17, "div", 76)(18, "label");
    i0.ɵɵtext(19, "Resource Type (optional)");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(20, "ejs-textbox", 77);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "div", 76)(22, "label");
    i0.ɵɵtext(23, "Resource ID (optional)");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(24, "ejs-textbox", 78);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "div", 76)(26, "label");
    i0.ɵɵtext(27, "Outreach Item ID (optional)");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(28, "ejs-textbox", 79);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "div", 73)(30, "label");
    i0.ɵɵtext(31, "Platforms");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(32, "ejs-multiselect", 80);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(33, "div", 81)(34, "label");
    i0.ɵɵtext(35, "Schedule Post");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(36, "ejs-switch", 82);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(37, CrmOutreachPage_section_31_form_31_div_37_Template, 4, 0, "div", 83);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(38, "div", 84)(39, "button", 69);
    i0.ɵɵlistener("click", function CrmOutreachPage_section_31_form_31_Template_button_click_39_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.resetSocialForm()); });
    i0.ɵɵtext(40, " Cancel");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(41, "button", 85);
    i0.ɵɵtext(42, " Save Draft");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(43, "button", 86);
    i0.ɵɵlistener("click", function CrmOutreachPage_section_31_form_31_Template_button_click_43_listener() { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.publishSocialForm()); });
    i0.ɵɵtext(44);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("formGroup", ctx_r0.socialForm);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.editingPostId() ? "Edit Post" : "Create Post");
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.instagramSelected ? "Media URL (Image or video URL for Instagram)" : "Destination URL");
    i0.ɵɵadvance();
    i0.ɵɵproperty("placeholder", ctx_r0.instagramSelected ? "https://cdn.example.com/images/campaign-photo.jpg" : "https://example.com/campaign/campaign_123");
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.instagramSelected ? 16 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r0.platforms)("fields", ctx_r0.platformFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.socialForm.controls.scheduled.value);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("disabled", ctx_r0.socialBusy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.socialBusy());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.socialForm.controls.scheduled.value ? "Schedule Post" : "Publish Now", " ");
} }
function CrmOutreachPage_section_31_div_32_ng_template_18_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 95)(1, "button", 96);
    i0.ɵɵlistener("click", function CrmOutreachPage_section_31_div_32_ng_template_18_Template_button_click_1_listener() { const data_r12 = i0.ɵɵrestoreView(_r11).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.editSocialPost(data_r12)); });
    i0.ɵɵelement(2, "i", 97);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 32);
    i0.ɵɵlistener("click", function CrmOutreachPage_section_31_div_32_ng_template_18_Template_button_click_3_listener() { const data_r12 = i0.ɵɵrestoreView(_r11).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.publishExisting(data_r12)); });
    i0.ɵɵtext(4, " Publish");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 32);
    i0.ɵɵlistener("click", function CrmOutreachPage_section_31_div_32_ng_template_18_Template_button_click_5_listener() { const data_r12 = i0.ɵɵrestoreView(_r11).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.cancelSocialPost(data_r12)); });
    i0.ɵɵtext(6, " Cancel");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "button", 32);
    i0.ɵɵlistener("click", function CrmOutreachPage_section_31_div_32_ng_template_18_Template_button_click_7_listener() { const data_r12 = i0.ɵɵrestoreView(_r11).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.viewPostDetails(data_r12)); });
    i0.ɵɵtext(8, " Status");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "button", 32);
    i0.ɵɵlistener("click", function CrmOutreachPage_section_31_div_32_ng_template_18_Template_button_click_9_listener() { const data_r12 = i0.ɵɵrestoreView(_r11).$implicit; const ctx_r0 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r0.viewPostDetails(data_r12, true)); });
    i0.ɵɵtext(10, " Analytics ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.socialBusy());
} }
function CrmOutreachPage_section_31_div_32_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 88)(1, "div", 54)(2, "div")(3, "h2");
    i0.ɵɵtext(4, "Posts & Deliveries");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6, "Review drafts, scheduled posts, and publication status.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "button", 51);
    i0.ɵɵlistener("click", function CrmOutreachPage_section_31_div_32_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r10); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.loadSocial()); });
    i0.ɵɵtext(8, " Refresh ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "ejs-grid", 89, 0)(12, "e-columns");
    i0.ɵɵelement(13, "e-column", 90)(14, "e-column", 91)(15, "e-column", 92)(16, "e-column", 93);
    i0.ɵɵelementStart(17, "e-column", 94);
    i0.ɵɵtemplate(18, CrmOutreachPage_section_31_div_32_ng_template_18_Template, 11, 1, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const platformDateGrid1_r13 = i0.ɵɵreference(10);
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(9);
    i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(9, _c6, i0.ɵɵpureFunction1(7, _c5, i0.ɵɵpureFunction0(6, _c4))))("dataSource", ctx_r0.socialPosts())("allowPaging", true)("allowSorting", true)("pageSettings", ctx_r0.pageSettings);
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid1_r13, "scheduled_date_utc"));
} }
function CrmOutreachPage_section_31_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 29)(1, "aside", 30)(2, "h2", 31);
    i0.ɵɵtext(3, "Social Media");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 32);
    i0.ɵɵlistener("click", function CrmOutreachPage_section_31_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.openSocialTab(0)); });
    i0.ɵɵelementStart(5, "span", 33);
    i0.ɵɵelement(6, "img", 34);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "span");
    i0.ɵɵtext(8, "Platforms");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "strong");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "button", 32);
    i0.ɵɵlistener("click", function CrmOutreachPage_section_31_Template_button_click_11_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.openSocialTab(1)); });
    i0.ɵɵelementStart(12, "span", 35);
    i0.ɵɵelement(13, "img", 36);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "span");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "button", 32);
    i0.ɵɵlistener("click", function CrmOutreachPage_section_31_Template_button_click_16_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.openSocialTab(2)); });
    i0.ɵɵelementStart(17, "span", 37);
    i0.ɵɵelement(18, "img", 38);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "span");
    i0.ɵɵtext(20, "Posts & Deliveries");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(21, "div", 39)(22, "ejs-tab", 40);
    i0.ɵɵlistener("selected", function CrmOutreachPage_section_31_Template_ejs_tab_selected_22_listener($event) { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectChannel($event)); });
    i0.ɵɵelementStart(23, "e-tabitems");
    i0.ɵɵelement(24, "e-tabitem", 41)(25, "e-tabitem", 41)(26, "e-tabitem", 41);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(27, "div", 42)(28, "a", 43);
    i0.ɵɵtext(29, "Go Back");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(30, CrmOutreachPage_section_31_div_30_Template, 33, 1, "div", 44)(31, CrmOutreachPage_section_31_form_31_Template, 45, 12, "form", 45)(32, CrmOutreachPage_section_31_div_32_Template, 20, 11, "div", 46);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵclassProp("active", ctx_r0.socialTab() === 0);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r0.connections().length);
    i0.ɵɵadvance();
    i0.ɵɵclassProp("active", ctx_r0.socialTab() === 1);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.editingPostId() ? "Edit Post" : "Create Post");
    i0.ɵɵadvance();
    i0.ɵɵclassProp("active", ctx_r0.socialTab() === 2);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("selectedItem", 2);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("header", i0.ɵɵpureFunction0(15, _c1));
    i0.ɵɵadvance();
    i0.ɵɵproperty("header", i0.ɵɵpureFunction0(16, _c2));
    i0.ɵɵadvance();
    i0.ɵɵproperty("header", i0.ɵɵpureFunction0(17, _c3));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngIf", ctx_r0.socialTab() === 0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.socialTab() === 1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.socialTab() === 2);
} }
function CrmOutreachPage_section_32_Template(rf, ctx) { if (rf & 1) {
    const _r14 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 98)(1, "aside", 99)(2, "h2", 31);
    i0.ɵɵtext(3, "SMS");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "a", 100)(5, "span", 101);
    i0.ɵɵelement(6, "i", 102);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "span");
    i0.ɵɵtext(8, "SMS Campaigns");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "a", 103);
    i0.ɵɵelement(10, "img", 104);
    i0.ɵɵelementStart(11, "span");
    i0.ɵɵtext(12, "SMS Templates");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "h2", 31);
    i0.ɵɵtext(14, "Contacts");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "a", 105);
    i0.ɵɵelement(16, "img", 106);
    i0.ɵɵelementStart(17, "span");
    i0.ɵɵtext(18, "Contact Groups");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "a", 107);
    i0.ɵɵelement(20, "img", 106);
    i0.ɵɵelementStart(21, "span");
    i0.ɵɵtext(22, "Contacts");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(23, "div", 108)(24, "ejs-tab", 40);
    i0.ɵɵlistener("selected", function CrmOutreachPage_section_32_Template_ejs_tab_selected_24_listener($event) { i0.ɵɵrestoreView(_r14); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectChannel($event)); });
    i0.ɵɵelementStart(25, "e-tabitems");
    i0.ɵɵelement(26, "e-tabitem", 41)(27, "e-tabitem", 41)(28, "e-tabitem", 41);
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(29, "app-sms-campaigns");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵclassProp("active", ctx_r0.smsView() !== "templates");
    i0.ɵɵattribute("aria-current", ctx_r0.smsView() !== "templates" ? "page" : null);
    i0.ɵɵadvance(5);
    i0.ɵɵclassProp("active", ctx_r0.smsView() === "templates");
    i0.ɵɵproperty("queryParams", i0.ɵɵpureFunction0(13, _c7));
    i0.ɵɵattribute("aria-current", ctx_r0.smsView() === "templates" ? "page" : null);
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("src", ctx_r0.navigationIcons.contactGroups, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("src", ctx_r0.navigationIcons.contacts, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("selectedItem", 1);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("header", i0.ɵɵpureFunction0(14, _c1));
    i0.ɵɵadvance();
    i0.ɵɵproperty("header", i0.ɵɵpureFunction0(15, _c2));
    i0.ɵɵadvance();
    i0.ɵɵproperty("header", i0.ɵɵpureFunction0(16, _c3));
} }
function CrmOutreachPage_Conditional_33_ng_template_1_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 110);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.details()?.["error_message"]);
} }
function CrmOutreachPage_Conditional_33_ng_template_1_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "ejs-grid", 111)(3, "e-columns");
    i0.ɵɵelement(4, "e-column", 112)(5, "e-column", 116)(6, "e-column", 117)(7, "e-column", 118)(8, "e-column", 119)(9, "e-column", 120);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate5(" Impressions: ", ctx_r0.details()?.["total_impressions"] ?? 0, " \u00B7 Clicks: ", ctx_r0.details()?.["total_clicks"] ?? 0, " \u00B7 Likes: ", ctx_r0.details()?.["total_likes"] ?? 0, " \u00B7 Shares: ", ctx_r0.details()?.["total_shares"] ?? 0, " \u00B7 Comments: ", ctx_r0.details()?.["total_comments"] ?? 0, " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.detailRows("platform_metrics"));
} }
function CrmOutreachPage_Conditional_33_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "p");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(4, CrmOutreachPage_Conditional_33_ng_template_1_Conditional_4_Template, 2, 1, "p", 110);
    i0.ɵɵconditionalCreate(5, CrmOutreachPage_Conditional_33_ng_template_1_Conditional_5_Template, 10, 6);
    i0.ɵɵelementStart(6, "ejs-grid", 111)(7, "e-columns");
    i0.ɵɵelement(8, "e-column", 112)(9, "e-column", 113)(10, "e-column", 114)(11, "e-column", 115);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.details()?.["content"]);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Status: ", ctx_r0.details()?.["status"] || ctx_r0.details()?.["post_status"]);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.details()?.["error_message"] ? 4 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.detailsTitle() === "Post Analytics" ? 5 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.detailRows("deliveries"));
} }
function CrmOutreachPage_Conditional_33_Template(rf, ctx) { if (rf & 1) {
    const _r15 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 109);
    i0.ɵɵlistener("close", function CrmOutreachPage_Conditional_33_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r15); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.details.set(null)); });
    i0.ɵɵtemplate(1, CrmOutreachPage_Conditional_33_ng_template_1_Template, 12, 5, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("header", ctx_r0.detailsTitle())("visible", true)("isModal", true)("showCloseIcon", true);
} }
export class CrmOutreachPage {
    destroyRef = inject(DestroyRef);
    smsView = signal("scheduled", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "smsView" }] : /* istanbul ignore next */ []));
    navigationIcons = PLATFORM_ICONS;
    compareGridDates = compareGridDates;
    socialGrid;
    fb = inject(FormBuilder);
    route = inject(ActivatedRoute);
    router = inject(Router);
    sessions = inject(AuthSessionService);
    outreach = inject(CrmOutreachService);
    socialBusy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "socialBusy" }] : /* istanbul ignore next */ []));
    details = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "details" }] : /* istanbul ignore next */ []));
    detailsTitle = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "detailsTitle" }] : /* istanbul ignore next */ []));
    editingMetadata = {};
    channel = signal("social", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "channel" }] : /* istanbul ignore next */ []));
    socialTab = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "socialTab" }] : /* istanbul ignore next */ []));
    connections = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "connections" }] : /* istanbul ignore next */ []));
    socialPosts = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "socialPosts" }] : /* istanbul ignore next */ []));
    editingPostId = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editingPostId" }] : /* istanbul ignore next */ []));
    statusMessage = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal("info", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    pageSettings = { pageSize: 20, pageSizes: [10, 20, 50] };
    platformFields = { text: "name", value: "id" };
    platforms = [
        {
            id: "facebook",
            name: "Facebook",
            short: "f",
            description: "Publish campaigns and updates to your Facebook account.",
        },
        {
            id: "instagram",
            name: "Instagram",
            short: "◎",
            description: "Share visual campaign stories with your Instagram audience.",
        },
        {
            id: "threads",
            name: "Threads",
            short: "Threads",
            description: "Publish updates, conversations, and outreach campaigns to your organization's Threads profile.",
        },
    ];
    socialForm = this.fb.group({
        content: ["", [Validators.required, Validators.pattern(/\S/)]],
        destination_url: [""],
        resource_type: [""],
        resource_id: [""],
        outreach_item_id: [""],
        platforms: this.fb.control([], {
            nonNullable: true,
            validators: Validators.required,
        }),
        scheduled: [false],
        scheduled_at: this.fb.control(null),
    });
    get instagramSelected() {
        return this.socialForm.controls.platforms.value.includes("instagram");
    }
    ngOnInit() {
        this.route.queryParamMap
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((params) => {
            this.smsView.set(params.get("tab") || "scheduled");
        });
        this.channel.set(this.route.snapshot.data["channel"] === "sms" ||
            this.route.snapshot.queryParamMap.get("channel") === "sms"
            ? "sms"
            : "social");
        const tab = this.route.snapshot.queryParamMap.get("tab");
        this.socialTab.set(tab === "composer" ? 1 : tab === "posts" ? 2 : 0);
        if (this.route.snapshot.queryParamMap.get("channel") === "email") {
            void this.router.navigateByUrl("/crm/email-marketing");
            return;
        }
        if (this.route.snapshot.data["callback"]) {
            this.completeCallback();
            return;
        }
        if (this.channel() === "social")
            this.loadSocial();
    }
    selectChannel(event) {
        const routes = ["/crm/email-marketing", "/crm/sms", "/crm/socialplatforms"];
        const route = routes[event.selectedIndex ?? 0];
        if (route && this.router.url.split("?")[0] !== route) {
            void this.router.navigateByUrl(route);
        }
    }
    selectSocialTab(event) {
        this.socialTab.set(event.selectedIndex ?? 0);
        if (this.socialTab() === 2)
            this.loadSocial();
    }
    openSocialTab(index) {
        this.socialTab.set(index);
        if (index === 2)
            this.loadSocial();
    }
    loadSocial() {
        const id = this.organizationId();
        if (!id)
            return this.setStatus("error", "No organization context is available.");
        forkJoin({
            connections: this.outreach.getSocialConnections(id),
            posts: this.outreach.getSocialPosts(id),
        }).subscribe({
            next: ({ connections, posts }) => {
                this.connections.set(arrayFromApi(connections, "social_connections", "connections", "items").map((c) => ({
                    ...c,
                    account_name: c["display_name"] ||
                        c["account_name"] ||
                        c["page_name"] ||
                        "Connected Account",
                })));
                this.socialPosts.set(arrayFromApi(posts, "social_posts", "posts", "items").map(normalizeSocialPost));
            },
            error: (error) => this.setStatus("error", this.errorMessage(error, "Unable to load social media data.")),
        });
    }
    connectionFor(platform) {
        return this.connections().find((item) => `${item["platform"] || ""}`.toLowerCase() === platform &&
            `${item["status"] || "connected"}`.toLowerCase() !== "disconnected");
    }
    connect(platform) {
        const id = this.organizationId();
        if (!id)
            return;
        const redirectUri = `${window.location.origin}/social/connections/callback`;
        sessionStorage.setItem("connecting_social_platform", platform);
        this.outreach
            .authorizeSocialConnection(id, platform, redirectUri)
            .subscribe({
            next: (response) => {
                const url = `${response["authorization_url"] || response["url"] || ""}`;
                if (url)
                    window.location.assign(url);
                else
                    this.setStatus("error", "The authorization URL was not returned.");
            },
            error: (error) => this.setStatus("error", this.errorMessage(error, `Unable to connect ${platform}.`)),
        });
    }
    async disconnect(connection, platformName) {
        const id = this.organizationId();
        const connectionId = crmId(connection, "social_connection_id", "id");
        if (!id ||
            !connectionId ||
            !(await confirmAction(`Disconnect ${platformName}?`)))
            return;
        this.outreach.disconnectSocialConnection(id, connectionId).subscribe({
            next: () => {
                this.setStatus("info", `${platformName} disconnected.`);
                this.loadSocial();
            },
            error: (error) => this.setStatus("error", this.errorMessage(error, "Unable to disconnect the account.")),
        });
    }
    saveSocialPost() {
        this.submitSocial(false);
    }
    publishSocialForm() {
        this.submitSocial(true);
    }
    async submitSocial(publish) {
        if (this.socialBusy())
            return;
        if (this.socialForm.invalid) {
            this.socialForm.markAllAsTouched();
            return this.setStatus("error", "Post content and at least one platform are required.");
        }
        const id = this.organizationId();
        if (!id)
            return;
        const value = this.socialForm.getRawValue();
        if (value.scheduled &&
            (!value.scheduled_at ||
                !Number.isFinite(value.scheduled_at.getTime()) ||
                value.scheduled_at.getTime() <= Date.now()))
            return this.setStatus("error", "Select a valid future schedule date.");
        const payload = {
            ...this.editingMetadata,
            resource_type: value.resource_type?.trim() || undefined,
            resource_id: value.resource_id?.trim() || undefined,
            outreach_item_id: value.outreach_item_id?.trim() || undefined,
            content: value.content?.trim(),
            destination_url: value.destination_url?.trim() || "",
            platforms: value.platforms,
        };
        const postId = this.editingPostId();
        this.socialBusy.set(true);
        try {
            const saved = normalizeSocialPost(await firstValueFrom(postId
                ? this.outreach.updateSocialPost(id, postId, payload)
                : this.outreach.createSocialPost(id, payload)));
            const savedId = crmId(saved, "social_post_id", "id") || postId;
            // Keep the saved ID when a later publish/schedule fails, so retry updates the same draft.
            if (savedId)
                this.editingPostId.set(savedId);
            if (!publish) {
                this.finishSocial("Post draft saved.");
                return;
            }
            if (!savedId) {
                this.setStatus("error", "The draft was saved without a post ID. Refresh Posts before publishing.");
                return;
            }
            await firstValueFrom(value.scheduled && value.scheduled_at
                ? this.outreach.scheduleSocialPost(id, savedId, value.scheduled_at.toISOString())
                : this.outreach.publishSocialPost(id, savedId));
            this.finishSocial(value.scheduled ? "Post scheduled." : "Post queued for publication.");
        }
        catch (error) {
            this.setStatus("error", this.errorMessage(error, "Unable to save or publish the post. Your draft is retained."));
        }
        finally {
            this.socialBusy.set(false);
        }
    }
    async editSocialPost(post) {
        if (this.socialBusy())
            return;
        const postId = crmId(post, "social_post_id", "id");
        if (!postId)
            return;
        this.socialBusy.set(true);
        try {
            const value = normalizeSocialPost(await firstValueFrom(this.outreach.getSocialPost(this.organizationId(), postId)));
            this.editingPostId.set(postId);
            this.editingMetadata = {
                resource_type: value["resource_type"],
                resource_id: value["resource_id"],
                outreach_item_id: value["outreach_item_id"],
            };
            const date = value["scheduled_date_utc"]
                ? new Date(String(value["scheduled_date_utc"]))
                : null;
            this.socialForm.patchValue({
                resource_type: String(value["resource_type"] || ""),
                resource_id: String(value["resource_id"] || ""),
                outreach_item_id: String(value["outreach_item_id"] || ""),
                content: String(value["content"] || ""),
                destination_url: String(value["destination_url"] || ""),
                platforms: Array.isArray(value["platforms"])
                    ? value["platforms"]
                    : [],
                scheduled: !!date && Number.isFinite(date.getTime()),
                scheduled_at: date && Number.isFinite(date.getTime()) ? date : null,
            });
            this.socialTab.set(1);
        }
        catch (error) {
            this.setStatus("error", this.errorMessage(error, "Unable to load post."));
        }
        finally {
            this.socialBusy.set(false);
        }
    }
    async publishExisting(post) {
        if (!(await confirmAction("Publish this post now?")))
            return;
        await this.runPostAction(post, "publish");
    }
    async cancelSocialPost(post) {
        if (!(await confirmAction("Cancel this post?")))
            return;
        await this.runPostAction(post, "cancel");
    }
    async runPostAction(post, action) {
        const id = this.organizationId();
        const postId = crmId(post, "social_post_id", "id");
        if (!id || !postId || this.socialBusy())
            return;
        this.socialBusy.set(true);
        try {
            await firstValueFrom(action === "publish"
                ? this.outreach.publishSocialPost(id, postId)
                : this.outreach.cancelSocialPost(id, postId));
            this.finishSocial(action === "publish"
                ? "Post queued for publication."
                : "Post cancelled.");
        }
        catch (error) {
            this.setStatus("error", this.errorMessage(error, "Unable to " + action + " the post."));
        }
        finally {
            this.socialBusy.set(false);
        }
    }
    async viewPostDetails(post, analytics = false) {
        const id = this.organizationId();
        const postId = crmId(post, "social_post_id", "id");
        if (!id || !postId || this.socialBusy())
            return;
        this.socialBusy.set(true);
        try {
            const result = await firstValueFrom(analytics
                ? this.outreach.getSocialPostAnalytics(id, postId)
                : this.outreach.getSocialPostStatus(id, postId));
            this.details.set(analytics ? socialRecord(result) : normalizeSocialPost(result));
            this.detailsTitle.set(analytics ? "Post Analytics" : "Post Status & Deliveries");
        }
        catch (error) {
            this.setStatus("error", this.errorMessage(error, "Unable to load post details."));
        }
        finally {
            this.socialBusy.set(false);
        }
    }
    detailRows(key) {
        const value = this.details()?.[key];
        return Array.isArray(value) ? value.map(socialRecord) : [];
    }
    resetSocialForm() {
        this.editingPostId.set("");
        this.editingMetadata = {};
        this.socialForm.reset({
            resource_type: "",
            resource_id: "",
            outreach_item_id: "",
            content: "",
            destination_url: "",
            platforms: [],
            scheduled: false,
            scheduled_at: null,
        });
    }
    completeCallback() {
        const params = this.route.snapshot.queryParamMap;
        const providerError = params.get("error_description") ||
            params.get("error") ||
            params.get("error_message");
        if (providerError)
            return this.setStatus("error", "Social authorization cancelled or failed: " + providerError);
        const id = this.organizationId();
        const code = params.get("code") || "";
        const platform = socialCallbackPlatform(params.get("state") || "", params.get("platform") ||
            sessionStorage.getItem("connecting_social_platform") ||
            "");
        if (!id || !code || !platform)
            return this.setStatus("error", "Organization, platform, or authorization code is missing. Please reconnect the account.");
        const redirectUri = window.location.origin + window.location.pathname;
        this.outreach
            .completeSocialCallback(id, platform, code, redirectUri)
            .subscribe({
            next: () => {
                sessionStorage.removeItem("connecting_social_platform");
                void this.router.navigateByUrl("/crm/socialplatforms");
            },
            error: (error) => this.setStatus("error", this.errorMessage(error, "Unable to complete the social connection.")),
        });
    }
    finishSocial(message) {
        this.setStatus("info", message);
        this.resetSocialForm();
        this.socialTab.set(2);
        this.loadSocial();
    }
    organizationId() {
        const session = this.sessions.session();
        return organizationIdFor(session);
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    errorMessage(error, fallback) {
        const value = error;
        return value?.error?.message || value?.message || fallback;
    }
    static ɵfac = function CrmOutreachPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CrmOutreachPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CrmOutreachPage, selectors: [["app-crm-outreach-page"]], viewQuery: function CrmOutreachPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.socialGrid = _t.first);
        } }, features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService])], decls: 34, vars: 6, consts: [["platformDateGrid1", "", "socialGrid", ""], ["template", ""], ["content", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "crm-admin-page", "crm-outreach-page"], [1, "features-hero-section", "purple-block-background", "crm-engagement-hero"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-8", "col-md-8", "col-sm-8", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/crm/email-marketing"], [1, "breadcrumb-item", "active"], [1, "col-lg-4", "col-md-4", "col-sm-4", "col-12", "align-self-center"], [1, "fetaures-side-hero-image", "text-end", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-column", "align-items-center"], ["src", "/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-crm.png", "alt", "", 1, "img-fluid", "topFeatures-icon-images", "w-100", "crm-guide-image"], [1, "web-guide-me", "platform-guide-trigger"], [1, "web-guide-camera"], [1, "container-new", "crm-outreach-workspace"], ["class", "home-config-status", 3, "error", 4, "ngIf"], ["class", "crm-social-workspace", 4, "ngIf"], ["class", "crm-sms-workspace", 4, "ngIf"], ["width", "850px", 3, "header", "visible", "isModal", "showCloseIcon"], [1, "home-config-status"], [1, "crm-social-workspace"], ["aria-label", "Social Media sections", 1, "crm-social-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", 3, "click"], [1, "crm-social-menu-icon", "platforms"], ["src", "/assets/images/new-ui-image/connect-account-1.png", "alt", "", "aria-hidden", "true"], [1, "crm-social-menu-icon", "create"], ["src", "/assets/images/new-ui-image/new-post.png", "alt", "", "aria-hidden", "true"], [1, "crm-social-menu-icon", "posts"], ["src", "/assets/images/new-ui-image/letters.png", "alt", "", "aria-hidden", "true"], [1, "crm-social-main"], ["cssClass", "crm-channel-tabs", 3, "selected", "selectedItem"], [3, "header"], [1, "crm-social-main-toolbar"], ["ejs-button", "", "routerLink", "/dashboard", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2"], ["class", "crm-social-connections", 4, "ngIf"], ["class", "crm-outreach-content crm-compose-form", 3, "formGroup", "ngSubmit", 4, "ngIf"], ["class", "crm-outreach-content", 4, "ngIf"], [1, "crm-social-connections"], [1, "crm-social-intro"], [1, "crm-social-share-icon"], ["aria-hidden", "true", 1, "bi", "bi-share-fill"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-arrow-clockwise"], [1, "crm-outreach-content", "crm-connected-platforms"], [1, "crm-section-heading"], [1, "crm-network-icon"], ["aria-hidden", "true", 1, "bi", "bi-diagram-3-fill"], [1, "crm-platform-list"], ["class", "crm-platform-row", 4, "ngFor", "ngForOf"], [1, "crm-social-security"], ["aria-hidden", "true", 1, "bi", "bi-shield-check"], [1, "crm-platform-row"], [1, "crm-platform-mark"], ["aria-hidden", "true"], [4, "ngIf"], [1, "crm-platform-actions"], ["ejs-button", "", "class", "btn custom-btn greenBtn", "type", "button", 3, "click", 4, "ngIf"], ["ejs-button", "", "class", "btn custom-btn lightBtn", "type", "button", 3, "click", 4, "ngIf"], ["aria-hidden", "true", 1, "bi", "bi-plus-circle-fill"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", 3, "click"], [1, "crm-outreach-content", "crm-compose-form", 3, "ngSubmit", "formGroup"], [1, "col-12"], ["formControlName", "content", "placeholder", "Write your social media post", 3, "multiline"], [1, "col-lg-6", "col-12"], ["formControlName", "destination_url", 3, "placeholder"], ["role", "note", 1, "col-12", "crm-instagram-advisory"], [1, "col-lg-4", "col-12"], ["formControlName", "resource_type", "placeholder", "e.g. campaign"], ["formControlName", "resource_id"], ["formControlName", "outreach_item_id"], ["formControlName", "platforms", "placeholder", "Select connected platforms", 3, "dataSource", "fields"], [1, "col-lg-6", "col-12", "crm-inline-switch"], ["formControlName", "scheduled"], ["class", "col-lg-6 col-12", 4, "ngIf"], [1, "crm-outreach-actions"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "crm-purple-btn", 3, "disabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", 3, "click", "disabled"], ["formControlName", "scheduled_at", "placeholder", "Select date and time"], [1, "crm-outreach-content"], [1, "campaign-sync-grid", 3, "sortSettings", "dataSource", "allowPaging", "allowSorting", "pageSettings"], ["field", "content", "headerText", "Content", "width", "260", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "platforms", "headerText", "Platforms", "width", "140", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "status", "headerText", "Status", "width", "110", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "scheduled_date_utc", "headerText", "Scheduled", "width", "150", "type", "dateTime", "format", "MM/dd/yyyy hh:mm a", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["headerText", "Action", "width", "380", "textAlign", "Center", "headerTextAlign", "Center"], [1, "crm-grid-actions"], ["ejs-button", "", "type", "button", "aria-label", "Edit", "title", "Edit", 1, "platform-edit-action", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], [1, "crm-sms-workspace"], ["aria-label", "SMS donor engagement sections", 1, "crm-sms-sidebar", "crm-sidebar", "web-campaign-submenu"], ["ejs-button", "", "routerLink", "/crm/sms", 1, "web-campaign-menu-item"], [1, "crm-sms-sidebar-icon"], ["aria-hidden", "true", 1, "bi", "bi-chat-dots-fill"], ["ejs-button", "", "routerLink", "/crm/sms", 1, "web-campaign-menu-item", 3, "queryParams"], ["src", "/assets/images/new-ui-image/email-template.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "routerLink", "/crm/contact-groups", 1, "web-campaign-menu-item"], ["alt", "", "aria-hidden", "true", 3, "src"], ["ejs-button", "", "routerLink", "/crm/contacts", 1, "web-campaign-menu-item"], [1, "crm-sms-main"], ["width", "850px", 3, "close", "header", "visible", "isModal", "showCloseIcon"], ["role", "alert"], [3, "dataSource"], ["field", "platform", "width", "130", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "status", "width", "120", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "external_post_url", "headerText", "Published Post", "width", "240", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "error_message", "headerText", "Error", "width", "240", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "impressions", "width", "110", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "clicks", "width", "100", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "likes", "width", "100", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "shares", "width", "100", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "comments", "width", "110", "textAlign", "Left", "headerTextAlign", "Left"]], template: function CrmOutreachPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 3)(2, "section", 4)(3, "article", 5)(4, "div", 6)(5, "div", 7)(6, "div", 8)(7, "h1", 9)(8, "strong");
            i0.ɵɵtext(9);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "span", 10);
            i0.ɵɵtext(11, "Engagement");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(12, "nav", 11)(13, "ol", 12)(14, "li", 13)(15, "a", 14);
            i0.ɵɵtext(16, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(17, "li", 13)(18, "a", 15);
            i0.ɵɵtext(19, "CRM");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(20, "li", 16);
            i0.ɵɵtext(21);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(22, "div", 17)(23, "div", 18)(24, "div", 19);
            i0.ɵɵelement(25, "img", 20);
            i0.ɵɵelementStart(26, "span", 21);
            i0.ɵɵelement(27, "span", 22);
            i0.ɵɵtext(28, " Guide Me");
            i0.ɵɵelementEnd()()()()()()();
            i0.ɵɵelementStart(29, "section", 23);
            i0.ɵɵtemplate(30, CrmOutreachPage_p_30_Template, 2, 3, "p", 24)(31, CrmOutreachPage_section_31_Template, 33, 18, "section", 25)(32, CrmOutreachPage_section_32_Template, 30, 17, "section", 26);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(33, CrmOutreachPage_Conditional_33_Template, 3, 4, "ejs-dialog", 27);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(9);
            i0.ɵɵtextInterpolate(ctx.channel() === "social" ? "Social Media" : "SMS");
            i0.ɵɵadvance(12);
            i0.ɵɵtextInterpolate1(" ", ctx.channel() === "social" ? "Social Media" : "SMS", " ");
            i0.ɵɵadvance(9);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.channel() === "social");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.channel() === "sms");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.details() ? 33 : -1);
        } }, dependencies: [SmsCampaignsComponent,
            DialogModule, i1.DialogComponent, AccountWorkspaceHeaderComponent,
            ButtonModule, i2.ButtonComponent, DateTimePickerModule, i3.DateTimePickerComponent, DropDownListModule,
            GridModule, i4.GridComponent, i4.ColumnDirective, i4.ColumnsDirective, i4.AggregateColumnDirective, i4.AggregateColumnsDirective, MultiSelectModule, i5.MultiSelectComponent, NgFor,
            NgIf,
            ReactiveFormsModule, i6.ɵNgNoValidate, i6.NgControlStatus, i6.NgControlStatusGroup, i6.FormGroupDirective, i6.FormControlName, RouterLink,
            SwitchModule, i2.SwitchComponent, TabModule, i7.TabComponent, i7.TabItemDirective, i7.TabItemsDirective, TextBoxModule, i8.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CrmOutreachPage, [{
        type: Component,
        args: [{ selector: "app-crm-outreach-page", imports: [
                    SmsCampaignsComponent,
                    DialogModule,
                    AccountWorkspaceHeaderComponent,
                    ButtonModule,
                    DateTimePickerModule,
                    DropDownListModule,
                    GridModule,
                    MultiSelectModule,
                    NgFor,
                    NgIf,
                    ReactiveFormsModule,
                    RouterLink,
                    SwitchModule,
                    TabModule,
                    TextBoxModule,
                ], providers: [PageService, SearchService, SortService], template: "<app-account-workspace-header />\n\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page crm-admin-page crm-outreach-page\"\n>\n  <section\n    class=\"features-hero-section purple-block-background crm-engagement-hero\"\n  >\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-8 col-md-8 col-sm-8 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              <strong\n                >{{ channel() === 'social' ? 'Social Media' : 'SMS' }}</strong\n              >\n              <span class=\"light-text\">Engagement</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/dashboard\">Management Console</a>\n                </li>\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/crm/email-marketing\">CRM</a>\n                </li>\n                <li class=\"breadcrumb-item active\">\n                  {{ channel() === 'social' ? 'Social Media' : 'SMS' }}\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-4 col-md-4 col-sm-4 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end d-flex justify-content-end\"\n          >\n            <div\n              class=\"button-video-icon-box d-flex flex-column align-items-center\"\n            >\n              <img\n                src=\"/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-crm.png\"\n                alt=\"\"\n                class=\"img-fluid topFeatures-icon-images w-100 crm-guide-image\"\n              />\n              <span class=\"web-guide-me platform-guide-trigger\"\n                ><span class=\"web-guide-camera\"></span> Guide Me</span\n              >\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"container-new crm-outreach-workspace\">\n    <p\n      *ngIf=\"statusMessage()\"\n      class=\"home-config-status\"\n      [class.error]=\"statusType() === 'error'\"\n    >\n      {{ statusMessage() }}\n    </p>\n\n    <section *ngIf=\"channel() === 'social'\" class=\"crm-social-workspace\">\n      <aside class=\"crm-social-sidebar\" aria-label=\"Social Media sections\">\n        <h2 class=\"web-menu-section-heading\">Social Media</h2>\n        <button\n          ejs-button\n          type=\"button\"\n          [class.active]=\"socialTab() === 0\"\n          (click)=\"openSocialTab(0)\"\n        >\n          <span class=\"crm-social-menu-icon platforms\"\n            ><img\n              src=\"/assets/images/new-ui-image/connect-account-1.png\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>Platforms</span><strong>{{ connections().length }}</strong>\n        </button>\n        <button\n          ejs-button\n          type=\"button\"\n          [class.active]=\"socialTab() === 1\"\n          (click)=\"openSocialTab(1)\"\n        >\n          <span class=\"crm-social-menu-icon create\"\n            ><img\n              src=\"/assets/images/new-ui-image/new-post.png\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>{{ editingPostId() ? 'Edit Post' : 'Create Post' }}</span>\n        </button>\n        <button\n          ejs-button\n          type=\"button\"\n          [class.active]=\"socialTab() === 2\"\n          (click)=\"openSocialTab(2)\"\n        >\n          <span class=\"crm-social-menu-icon posts\"\n            ><img\n              src=\"/assets/images/new-ui-image/letters.png\"\n              alt=\"\"\n              aria-hidden=\"true\" /></span\n          ><span>Posts &amp; Deliveries</span>\n        </button>\n      </aside>\n\n      <div class=\"crm-social-main\">\n        <ejs-tab\n          cssClass=\"crm-channel-tabs\"\n          [selectedItem]=\"2\"\n          (selected)=\"selectChannel($event)\"\n        >\n          <e-tabitems>\n            <e-tabitem\n              [header]=\"{ text: 'Email', iconCss: 'bi bi-envelope-fill' }\"\n            ></e-tabitem>\n            <e-tabitem\n              [header]=\"{ text: 'SMS', iconCss: 'bi bi-chat-dots-fill' }\"\n            ></e-tabitem>\n            <e-tabitem\n              [header]=\"{ text: 'Social Media', iconCss: 'bi bi-share-fill' }\"\n            ></e-tabitem>\n          </e-tabitems>\n        </ejs-tab>\n        <div class=\"crm-social-main-toolbar\">\n          <a\n            ejs-button\n            routerLink=\"/dashboard\"\n            class=\"ga-back-button btn custom-btn lightBtn py-2\"\n            >Go Back</a\n          >\n        </div>\n\n        <div *ngIf=\"socialTab() === 0\" class=\"crm-social-connections\">\n          <div class=\"crm-social-intro\">\n            <span class=\"crm-social-share-icon\"\n              ><i class=\"bi bi-share-fill\" aria-hidden=\"true\"></i\n            ></span>\n            <div>\n              <h2>Social Connections <small>Outreach</small></h2>\n              <p>\n                Connect your organization's social accounts to publish posts,\n                grow your reach and monitor your outreach from one place.\n              </p>\n            </div>\n            <button\n              ejs-button\n              class=\"btn custom-btn greenBtn\"\n              type=\"button\"\n              (click)=\"loadSocial()\"\n            >\n              <i class=\"bi bi-arrow-clockwise\" aria-hidden=\"true\"></i> Refresh\n            </button>\n          </div>\n          <div class=\"crm-outreach-content crm-connected-platforms\">\n            <div class=\"crm-section-heading\">\n              <div>\n                <h2>Connected Social Platforms</h2>\n                <p>\n                  Manage the social accounts connected to your organization.\n                </p>\n              </div>\n              <span class=\"crm-network-icon\"\n                ><i class=\"bi bi-diagram-3-fill\" aria-hidden=\"true\"></i\n              ></span>\n            </div>\n            <div class=\"crm-platform-list\">\n              <article\n                *ngFor=\"let platform of platforms\"\n                class=\"crm-platform-row\"\n              >\n                <span\n                  class=\"crm-platform-mark\"\n                  [class]=\"'crm-platform-mark ' + platform.id\"\n                  ><i [class]=\"'bi bi-' + platform.id\" aria-hidden=\"true\"></i\n                ></span>\n                <div>\n                  <h3>{{ platform.name }}</h3>\n                  <p>{{ platform.description }}</p>\n                  <small *ngIf=\"connectionFor(platform.id) as connection\"\n                    >Connected as {{ connection['display_name'] ||\n                    connection['account_name'] || connection['page_name'] ||\n                    'Connected Account' }}</small\n                  >\n                </div>\n                <div class=\"crm-platform-actions\">\n                  <span [class.connected]=\"connectionFor(platform.id)\"\n                    >{{ connectionFor(platform.id) ? 'Connected' : 'Not\n                    connected' }}</span\n                  ><button\n                    ejs-button\n                    *ngIf=\"!connectionFor(platform.id)\"\n                    class=\"btn custom-btn greenBtn\"\n                    type=\"button\"\n                    (click)=\"connect(platform.id)\"\n                  >\n                    <i class=\"bi bi-plus-circle-fill\" aria-hidden=\"true\"></i>\n                    Connect</button\n                  ><button\n                    ejs-button\n                    *ngIf=\"connectionFor(platform.id) as connection\"\n                    class=\"btn custom-btn lightBtn\"\n                    type=\"button\"\n                    (click)=\"disconnect(connection, platform.name)\"\n                  >\n                    Disconnect\n                  </button>\n                </div>\n              </article>\n            </div>\n            <div class=\"crm-social-security\">\n              <span><i class=\"bi bi-shield-check\" aria-hidden=\"true\"></i></span>\n              <div>\n                <strong>Your accounts stay secure</strong\n                ><small\n                  >Connections are used only to manage your organization's\n                  social outreach and publishing activities.</small\n                >\n              </div>\n            </div>\n          </div>\n        </div>\n\n        <form\n          *ngIf=\"socialTab() === 1\"\n          class=\"crm-outreach-content crm-compose-form\"\n          [formGroup]=\"socialForm\"\n          (ngSubmit)=\"saveSocialPost()\"\n        >\n          <div class=\"crm-section-heading\">\n            <div>\n              <h2>{{ editingPostId() ? 'Edit Post' : 'Create Post' }}</h2>\n              <p>Create a draft, publish immediately, or schedule delivery.</p>\n            </div>\n          </div>\n          <div class=\"row\">\n            <div class=\"col-12\">\n              <label>Post Content</label\n              ><ejs-textbox\n                [multiline]=\"true\"\n                formControlName=\"content\"\n                placeholder=\"Write your social media post\"\n              ></ejs-textbox>\n            </div>\n            <div class=\"col-lg-6 col-12\">\n              <label\n                >{{ instagramSelected ? 'Media URL (Image or video URL for\n                Instagram)' : 'Destination URL' }}</label\n              ><ejs-textbox\n                formControlName=\"destination_url\"\n                [placeholder]=\"instagramSelected ? 'https://cdn.example.com/images/campaign-photo.jpg' : 'https://example.com/campaign/campaign_123'\"\n              ></ejs-textbox>\n            </div>\n            @if (instagramSelected) {\n            <div class=\"col-12 crm-instagram-advisory\" role=\"note\">\n              <strong>Instagram requires media for most post types.</strong>\n              <ul>\n                <li>\n                  Provide a publicly accessible image URL (JPEG/PNG) or video\n                  URL (MP4) for feed posts, Reels, and carousels.\n                </li>\n                <li>Text-only posts cannot be published to Instagram.</li>\n                <li>For carousel posts, add media URLs separated by commas.</li>\n                <li>\n                  Connect a Professional/Business account linked to a Facebook\n                  Page.\n                </li>\n              </ul>\n              <p>\n                Use direct, publicly accessible HTTPS URLs without redirects.\n              </p>\n            </div>\n            }\n            <div class=\"col-lg-4 col-12\">\n              <label>Resource Type (optional)</label\n              ><ejs-textbox\n                formControlName=\"resource_type\"\n                placeholder=\"e.g. campaign\"\n              />\n            </div>\n            <div class=\"col-lg-4 col-12\">\n              <label>Resource ID (optional)</label\n              ><ejs-textbox formControlName=\"resource_id\" />\n            </div>\n            <div class=\"col-lg-4 col-12\">\n              <label>Outreach Item ID (optional)</label\n              ><ejs-textbox formControlName=\"outreach_item_id\" />\n            </div>\n            <div class=\"col-lg-6 col-12\">\n              <label>Platforms</label\n              ><ejs-multiselect\n                [dataSource]=\"platforms\"\n                [fields]=\"platformFields\"\n                formControlName=\"platforms\"\n                placeholder=\"Select connected platforms\"\n              ></ejs-multiselect>\n            </div>\n            <div class=\"col-lg-6 col-12 crm-inline-switch\">\n              <label>Schedule Post</label\n              ><ejs-switch formControlName=\"scheduled\"></ejs-switch>\n            </div>\n            <div\n              *ngIf=\"socialForm.controls.scheduled.value\"\n              class=\"col-lg-6 col-12\"\n            >\n              <label>Publish Date and Time</label\n              ><ejs-datetimepicker\n                formControlName=\"scheduled_at\"\n                placeholder=\"Select date and time\"\n              ></ejs-datetimepicker>\n            </div>\n          </div>\n          <div class=\"crm-outreach-actions\">\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"btn custom-btn lightBtn\"\n              (click)=\"resetSocialForm()\"\n            >\n              Cancel</button\n            ><button\n              ejs-button\n              type=\"submit\"\n              class=\"btn custom-btn crm-purple-btn\"\n              [disabled]=\"socialBusy()\"\n            >\n              Save Draft</button\n            ><button\n              ejs-button\n              type=\"button\"\n              class=\"btn custom-btn addstoreBtn\"\n              [disabled]=\"socialBusy()\"\n              (click)=\"publishSocialForm()\"\n            >\n              {{ socialForm.controls.scheduled.value ? 'Schedule Post' :\n              'Publish Now' }}\n            </button>\n          </div>\n        </form>\n\n        <div *ngIf=\"socialTab() === 2\" class=\"crm-outreach-content\">\n          <div class=\"crm-section-heading\">\n            <div>\n              <h2>Posts & Deliveries</h2>\n              <p>Review drafts, scheduled posts, and publication status.</p>\n            </div>\n            <button\n              ejs-button\n              class=\"btn custom-btn greenBtn\"\n              type=\"button\"\n              (click)=\"loadSocial()\"\n            >\n              Refresh\n            </button>\n          </div>\n          <ejs-grid\n            #platformDateGrid1\n            [sortSettings]=\"{ columns: [{ field: 'scheduled_date_utc', direction: 'Descending' }] }\"\n            #socialGrid\n            class=\"campaign-sync-grid\"\n            [dataSource]=\"socialPosts()\"\n            [allowPaging]=\"true\"\n            [allowSorting]=\"true\"\n            [pageSettings]=\"pageSettings\"\n          >\n            <e-columns>\n              <e-column\n                field=\"content\"\n                headerText=\"Content\"\n                width=\"260\"\n                clipMode=\"EllipsisWithTooltip\"\n                textAlign=\"Left\"\n                headerTextAlign=\"Left\"\n              ></e-column>\n              <e-column\n                field=\"platforms\"\n                headerText=\"Platforms\"\n                width=\"140\"\n                textAlign=\"Left\"\n                headerTextAlign=\"Left\"\n              ></e-column>\n              <e-column\n                field=\"status\"\n                headerText=\"Status\"\n                width=\"110\"\n                textAlign=\"Left\"\n                headerTextAlign=\"Left\"\n              ></e-column>\n              <e-column\n                [sortComparer]=\"compareGridDates(platformDateGrid1, 'scheduled_date_utc')\"\n                field=\"scheduled_date_utc\"\n                headerText=\"Scheduled\"\n                width=\"150\"\n                type=\"dateTime\"\n                format=\"MM/dd/yyyy hh:mm a\"\n                textAlign=\"Left\"\n                headerTextAlign=\"Left\"\n              ></e-column>\n              <e-column\n                headerText=\"Action\"\n                width=\"380\"\n                textAlign=\"Center\"\n                headerTextAlign=\"Center\"\n                ><ng-template #template let-data\n                  ><div class=\"crm-grid-actions\">\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      [disabled]=\"socialBusy()\"\n                      (click)=\"editSocialPost(data)\"\n                      class=\"platform-edit-action\"\n                      aria-label=\"Edit\"\n                      title=\"Edit\"\n                    >\n                      <i\n                        class=\"bi bi-pencil-square\"\n                        aria-hidden=\"true\"\n                      ></i></button\n                    ><button\n                      ejs-button\n                      type=\"button\"\n                      (click)=\"publishExisting(data)\"\n                    >\n                      Publish</button\n                    ><button\n                      ejs-button\n                      type=\"button\"\n                      (click)=\"cancelSocialPost(data)\"\n                    >\n                      Cancel</button\n                    ><button\n                      ejs-button\n                      type=\"button\"\n                      (click)=\"viewPostDetails(data)\"\n                    >\n                      Status</button\n                    ><button\n                      ejs-button\n                      type=\"button\"\n                      (click)=\"viewPostDetails(data, true)\"\n                    >\n                      Analytics\n                    </button>\n                  </div></ng-template\n                ></e-column\n              >\n            </e-columns>\n          </ejs-grid>\n        </div>\n      </div>\n    </section>\n\n    <section *ngIf=\"channel() === 'sms'\" class=\"crm-sms-workspace\">\n      <aside\n        class=\"crm-sms-sidebar crm-sidebar web-campaign-submenu\"\n        aria-label=\"SMS donor engagement sections\"\n      >\n        <h2 class=\"web-menu-section-heading\">SMS</h2>\n        <a\n          ejs-button\n          routerLink=\"/crm/sms\"\n          class=\"web-campaign-menu-item\"\n          [class.active]=\"smsView() !== 'templates'\"\n          [attr.aria-current]=\"smsView() !== 'templates' ? 'page' : null\"\n        >\n          <span class=\"crm-sms-sidebar-icon\"\n            ><i class=\"bi bi-chat-dots-fill\" aria-hidden=\"true\"></i></span\n          ><span>SMS Campaigns</span>\n        </a>\n        <a\n          ejs-button\n          routerLink=\"/crm/sms\"\n          [queryParams]=\"{ tab: 'templates' }\"\n          class=\"web-campaign-menu-item\"\n          [class.active]=\"smsView() === 'templates'\"\n          [attr.aria-current]=\"smsView() === 'templates' ? 'page' : null\"\n        >\n          <img\n            src=\"/assets/images/new-ui-image/email-template.png\"\n            alt=\"\"\n            aria-hidden=\"true\"\n          />\n          <span>SMS Templates</span>\n        </a>\n        <h2 class=\"web-menu-section-heading\">Contacts</h2>\n        <a\n          ejs-button\n          routerLink=\"/crm/contact-groups\"\n          class=\"web-campaign-menu-item\"\n        >\n          <img\n            [src]=\"navigationIcons.contactGroups\"\n            alt=\"\"\n            aria-hidden=\"true\"\n          />\n          <span>Contact Groups</span>\n        </a>\n        <a ejs-button routerLink=\"/crm/contacts\" class=\"web-campaign-menu-item\">\n          <img [src]=\"navigationIcons.contacts\" alt=\"\" aria-hidden=\"true\" />\n          <span>Contacts</span>\n        </a>\n      </aside>\n      <div class=\"crm-sms-main\">\n        <ejs-tab\n          cssClass=\"crm-channel-tabs\"\n          [selectedItem]=\"1\"\n          (selected)=\"selectChannel($event)\"\n        >\n          <e-tabitems>\n            <e-tabitem\n              [header]=\"{ text: 'Email', iconCss: 'bi bi-envelope-fill' }\"\n            ></e-tabitem>\n            <e-tabitem\n              [header]=\"{ text: 'SMS', iconCss: 'bi bi-chat-dots-fill' }\"\n            ></e-tabitem>\n            <e-tabitem\n              [header]=\"{ text: 'Social Media', iconCss: 'bi bi-share-fill' }\"\n            ></e-tabitem>\n          </e-tabitems>\n        </ejs-tab>\n        <app-sms-campaigns />\n      </div>\n    </section>\n  </section>\n  @if (details()) {\n  <ejs-dialog\n    [header]=\"detailsTitle()\"\n    [visible]=\"true\"\n    [isModal]=\"true\"\n    [showCloseIcon]=\"true\"\n    width=\"850px\"\n    (close)=\"details.set(null)\"\n  >\n    <ng-template #content>\n      <p>{{ details()?.['content'] }}</p>\n      <p>Status: {{ details()?.['status'] || details()?.['post_status'] }}</p>\n      @if (details()?.['error_message']) {\n      <p role=\"alert\">{{ details()?.['error_message'] }}</p>\n      } @if (detailsTitle() === 'Post Analytics') {\n      <p>\n        Impressions: {{ details()?.['total_impressions'] ?? 0 }} \u00B7 Clicks: {{\n        details()?.['total_clicks'] ?? 0 }} \u00B7 Likes: {{\n        details()?.['total_likes'] ?? 0 }} \u00B7 Shares: {{\n        details()?.['total_shares'] ?? 0 }} \u00B7 Comments: {{\n        details()?.['total_comments'] ?? 0 }}\n      </p>\n      <ejs-grid [dataSource]=\"detailRows('platform_metrics')\"\n        ><e-columns\n          ><e-column\n            field=\"platform\"\n            width=\"130\"\n            textAlign=\"Left\"\n            headerTextAlign=\"Left\" /><e-column\n            field=\"impressions\"\n            width=\"110\"\n            textAlign=\"Left\"\n            headerTextAlign=\"Left\" /><e-column\n            field=\"clicks\"\n            width=\"100\"\n            textAlign=\"Left\"\n            headerTextAlign=\"Left\" /><e-column\n            field=\"likes\"\n            width=\"100\"\n            textAlign=\"Left\"\n            headerTextAlign=\"Left\" /><e-column\n            field=\"shares\"\n            width=\"100\"\n            textAlign=\"Left\"\n            headerTextAlign=\"Left\" /><e-column\n            field=\"comments\"\n            width=\"110\"\n            textAlign=\"Left\"\n            headerTextAlign=\"Left\" /></e-columns\n      ></ejs-grid>\n      }\n      <ejs-grid [dataSource]=\"detailRows('deliveries')\"\n        ><e-columns\n          ><e-column\n            field=\"platform\"\n            width=\"130\"\n            textAlign=\"Left\"\n            headerTextAlign=\"Left\" /><e-column\n            field=\"status\"\n            width=\"120\"\n            textAlign=\"Left\"\n            headerTextAlign=\"Left\" /><e-column\n            field=\"external_post_url\"\n            headerText=\"Published Post\"\n            width=\"240\"\n            textAlign=\"Left\"\n            headerTextAlign=\"Left\" /><e-column\n            field=\"error_message\"\n            headerText=\"Error\"\n            width=\"240\"\n            textAlign=\"Left\"\n            headerTextAlign=\"Left\" /></e-columns\n      ></ejs-grid>\n    </ng-template>\n  </ejs-dialog>\n  }\n</main>\n" }]
    }], null, { socialGrid: [{
            type: ViewChild,
            args: ["socialGrid"]
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CrmOutreachPage, { className: "CrmOutreachPage", filePath: "src/app/features/crm/crm-outreach.page.ts", lineNumber: 67 }); })();
