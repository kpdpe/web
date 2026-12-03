import { PLATFORM_ICONS } from "../../shared/ui/platform-icons";
import { AccountWorkspaceHeaderComponent } from "../../shared/layout/account-workspace-header.component";
import { organizationIdFor } from "../../core/auth/auth-session.service";
import { confirmAction } from "../../shared/ui/confirm-action";
import { FilePickerComponent } from "../../shared/ui/file-picker.component";
import { NgFor, NgIf } from "@angular/common";
import { Component, ViewChild, inject, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { DomSanitizer } from "@angular/platform-browser";
import { RouterLink } from "@angular/router";
import { ButtonModule, CheckBoxModule } from "@syncfusion/ej2-angular-buttons";
import { DialogModule } from "@syncfusion/ej2-angular-popups";
import { GridModule, PageService, SearchService, SelectionService, SortService, } from "@syncfusion/ej2-angular-grids";
import { MultiSelectModule } from "@syncfusion/ej2-angular-dropdowns";
import { TextBoxModule } from "@syncfusion/ej2-angular-inputs";
import { appEnvironment } from "../../core/config/app-environment";
import { AuthSessionService } from "../../core/auth/auth-session.service";
import { trustedResourceUrl } from "../../shared/security/trusted-resource-url";
import { TabSectionHeadingComponent } from "../../shared/ui/tab-section-heading/tab-section-heading.component";
import { CommunityService, arrayFromApi, objectFromApi, } from "./community.service";
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-popups";
import * as i3 from "@syncfusion/ej2-angular-grids";
import * as i4 from "@syncfusion/ej2-angular-dropdowns";
import * as i5 from "@angular/forms";
import * as i6 from "@syncfusion/ej2-angular-inputs";
const _c0 = ["memberGrid"];
function CommunityPage_li_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li", 16)(1, "a", 34);
    i0.ɵɵtext(2, "Community Management");
    i0.ɵɵelementEnd()();
} }
function CommunityPage_section_27_button_3_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 37);
    i0.ɵɵlistener("click", function CommunityPage_section_27_button_3_Template_button_click_0_listener() { const item_r2 = i0.ɵɵrestoreView(_r1).$implicit; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.setTab(item_r2.id)); });
    i0.ɵɵelement(1, "img", 38);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵclassProp("active", ctx_r2.activeTab() === item_r2.id);
    i0.ɵɵproperty("disabled", !ctx_r2.canOpen(item_r2.id));
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", item_r2.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r2.label);
} }
function CommunityPage_section_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 35)(1, "h2");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, CommunityPage_section_27_button_3_Template, 4, 5, "button", 36);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const section_r4 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(section_r4.label);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r2.communityItemsForSection(section_r4.id));
} }
function CommunityPage_p_30_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 39);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("error", ctx_r2.statusType() === "error");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r2.statusMessage(), " ");
} }
function CommunityPage_section_31_ng_container_26_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelement(1, "img", 58);
    i0.ɵɵelementStart(2, "button", 59);
    i0.ɵɵlistener("keydown", function CommunityPage_section_31_ng_container_26_Template_button_keydown_2_listener($event) { return $event.stopPropagation(); })("click", function CommunityPage_section_31_ng_container_26_Template_button_click_2_listener($event) { i0.ɵɵrestoreView(_r7); const ctx_r2 = i0.ɵɵnextContext(2); $event.stopPropagation(); return i0.ɵɵresetView(ctx_r2.removeImage($event)); });
    i0.ɵɵelement(3, "i", 60);
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", ctx_r2.imagePreview(), i0.ɵɵsanitizeUrl);
} }
function CommunityPage_section_31_ng_template_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "span", 61);
    i0.ɵɵelementStart(1, "span");
    i0.ɵɵtext(2, "Upload image or Drag image here");
    i0.ɵɵelementEnd();
} }
function CommunityPage_section_31_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 40)(1, "form", 41);
    i0.ɵɵlistener("ngSubmit", function CommunityPage_section_31_Template_form_ngSubmit_1_listener() { i0.ɵɵrestoreView(_r5); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.saveCommunity()); });
    i0.ɵɵelementStart(2, "div", 42)(3, "div", 43)(4, "div", 44)(5, "div", 45)(6, "label", 46);
    i0.ɵɵtext(7, "Display Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(8, "ejs-textbox", 47);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "div", 45)(10, "label", 46);
    i0.ɵɵtext(11, "Tagline");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(12, "ejs-textbox", 48);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "div", 45)(14, "label", 46);
    i0.ɵɵtext(15, "Community Introduction Video");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(16, "ejs-textbox", 49);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "div", 50)(18, "label", 46);
    i0.ɵɵtext(19, "Description");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(20, "ejs-textbox", 51);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(21, "div", 52)(22, "div", 45)(23, "label", 46);
    i0.ɵɵtext(24, "Main Community Image");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "div", 53);
    i0.ɵɵlistener("click", function CommunityPage_section_31_Template_div_click_25_listener() { i0.ɵɵrestoreView(_r5); const imageFile_r6 = i0.ɵɵreference(30); return i0.ɵɵresetView(imageFile_r6.click()); })("keydown.enter", function CommunityPage_section_31_Template_div_keydown_enter_25_listener() { i0.ɵɵrestoreView(_r5); const imageFile_r6 = i0.ɵɵreference(30); return i0.ɵɵresetView(imageFile_r6.click()); })("keydown.space", function CommunityPage_section_31_Template_div_keydown_space_25_listener($event) { i0.ɵɵrestoreView(_r5); const imageFile_r6 = i0.ɵɵreference(30); $event.preventDefault(); return i0.ɵɵresetView(imageFile_r6.click()); });
    i0.ɵɵtemplate(26, CommunityPage_section_31_ng_container_26_Template, 4, 1, "ng-container", 54)(27, CommunityPage_section_31_ng_template_27_Template, 3, 0, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "app-file-picker", 55, 2);
    i0.ɵɵlistener("selected", function CommunityPage_section_31_Template_app_file_picker_selected_29_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.selectImage($event)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(31, "div", 56)(32, "button", 57);
    i0.ɵɵtext(33);
    i0.ɵɵelementEnd()()()()()()();
} if (rf & 2) {
    const uploadPlaceholder_r8 = i0.ɵɵreference(28);
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r2.communityForm);
    i0.ɵɵadvance(7);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("ngIf", ctx_r2.imagePreview())("ngIfElse", uploadPlaceholder_r8);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("disabled", ctx_r2.communityForm.invalid);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r2.communityId() ? "Update" : "Save", " ");
} }
function CommunityPage_section_32_div_13_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 69);
    i0.ɵɵelement(1, "app-tab-section-heading", 70);
    i0.ɵɵelementStart(2, "div", 71)(3, "label", 72)(4, "ejs-textbox", 73);
    i0.ɵɵlistener("input", function CommunityPage_section_32_div_13_Template_ejs_textbox_input_4_listener($event) { i0.ɵɵrestoreView(_r10); const memberGrid_r11 = i0.ɵɵreference(7); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(memberGrid_r11?.search(ctx_r2.inputValue($event.event))); });
    i0.ɵɵelementEnd();
    i0.ɵɵelement(5, "span", 74);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "ejs-grid", 75, 3);
    i0.ɵɵlistener("rowSelected", function CommunityPage_section_32_div_13_Template_ejs_grid_rowSelected_6_listener($event) { i0.ɵɵrestoreView(_r10); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.selectMember($event)); })("rowDeselected", function CommunityPage_section_32_div_13_Template_ejs_grid_rowDeselected_6_listener($event) { i0.ɵɵrestoreView(_r10); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.deselectMember($event)); });
    i0.ɵɵelementStart(8, "e-columns");
    i0.ɵɵelement(9, "e-column", 76)(10, "e-column", 77)(11, "e-column", 78)(12, "e-column", 79);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "div", 80)(14, "button", 81);
    i0.ɵɵlistener("click", function CommunityPage_section_32_div_13_Template_button_click_14_listener() { i0.ɵɵrestoreView(_r10); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.removeSelectedMembers()); });
    i0.ɵɵtext(15, " Remove Selected Members ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "button", 81);
    i0.ɵɵlistener("click", function CommunityPage_section_32_div_13_Template_button_click_16_listener() { i0.ɵɵrestoreView(_r10); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.openMessageDialog()); });
    i0.ɵɵtext(17, " Message Selected Members ");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("showClearButton", true);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r2.communityMembers())("allowSorting", true)("allowPaging", true)("allowSelection", true)("selectionSettings", ctx_r2.selectionOptions)("pageSettings", ctx_r2.pageSettings)("enableHover", false);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("visible", false);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("disabled", ctx_r2.selectedMemberIds().length === 0);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r2.selectedMemberIds().length === 0);
} }
function CommunityPage_section_32_div_14_small_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 96);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Invalid Emails: ", ctx_r2.inviteForm.controls.enteredEmails.errors?.["invalidEmails"].join(", "));
} }
function CommunityPage_section_32_div_14_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 82);
    i0.ɵɵelement(1, "app-tab-section-heading", 83);
    i0.ɵɵelementStart(2, "form", 84)(3, "label", 46);
    i0.ɵɵtext(4, "Enter Email");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "ejs-textbox", 85);
    i0.ɵɵlistener("keydown.space", function CommunityPage_section_32_div_14_Template_ejs_textbox_keydown_space_5_listener($event) { i0.ɵɵrestoreView(_r12); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.addSemicolon($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(6, CommunityPage_section_32_div_14_small_6_Template, 2, 1, "small", 86);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 87)(8, "label", 46);
    i0.ɵɵtext(9, "Search Nonprofit Organization");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "div", 88)(11, "ejs-textbox", 89);
    i0.ɵɵlistener("input", function CommunityPage_section_32_div_14_Template_ejs_textbox_input_11_listener($event) { i0.ɵɵrestoreView(_r12); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.organizationSearch.set(ctx_r2.inputValue($event))); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "button", 81);
    i0.ɵɵlistener("click", function CommunityPage_section_32_div_14_Template_button_click_12_listener() { i0.ɵɵrestoreView(_r12); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.searchOrganizations()); });
    i0.ɵɵtext(13, " Search ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "button", 90);
    i0.ɵɵlistener("click", function CommunityPage_section_32_div_14_Template_button_click_14_listener() { i0.ɵɵrestoreView(_r12); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.resetOrganizationSearch()); });
    i0.ɵɵtext(15, " Reset ");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(16, "ejs-grid", 75, 4);
    i0.ɵɵlistener("rowSelected", function CommunityPage_section_32_div_14_Template_ejs_grid_rowSelected_16_listener($event) { i0.ɵɵrestoreView(_r12); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.selectOrganization($event)); })("rowDeselected", function CommunityPage_section_32_div_14_Template_ejs_grid_rowDeselected_16_listener($event) { i0.ɵɵrestoreView(_r12); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.deselectOrganization($event)); });
    i0.ɵɵelementStart(18, "e-columns");
    i0.ɵɵelement(19, "e-column", 91)(20, "e-column", 77)(21, "e-column", 92)(22, "e-column", 93)(23, "e-column", 94);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(24, "button", 95);
    i0.ɵɵlistener("click", function CommunityPage_section_32_div_14_Template_button_click_24_listener() { i0.ɵɵrestoreView(_r12); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.sendInvitations()); });
    i0.ɵɵtext(25, " Send Invitations ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("formGroup", ctx_r2.inviteForm);
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r2.inviteForm.controls.enteredEmails.touched && ctx_r2.inviteForm.controls.enteredEmails.errors?.["invalidEmails"]);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("value", ctx_r2.organizationSearch())("showClearButton", true);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", !ctx_r2.organizationSearch());
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r2.organizations())("allowSorting", true)("allowPaging", true)("allowSelection", true)("selectionSettings", ctx_r2.selectionOptions)("pageSettings", ctx_r2.pageSettings)("enableHover", false);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("visible", false);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("disabled", !ctx_r2.canSendInvitations());
} }
function CommunityPage_section_32_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 40)(1, "div", 62)(2, "nav", 63)(3, "button", 64);
    i0.ɵɵlistener("click", function CommunityPage_section_32_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r9); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.setMemberTab("manage")); });
    i0.ɵɵelement(4, "i", 65);
    i0.ɵɵtext(5, " Manage");
    i0.ɵɵelement(6, "br");
    i0.ɵɵtext(7, "Remove / Message Members ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "button", 64);
    i0.ɵɵlistener("click", function CommunityPage_section_32_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r9); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.setMemberTab("invite")); });
    i0.ɵɵelement(9, "i", 66);
    i0.ɵɵtext(10, " Invite");
    i0.ɵɵelement(11, "br");
    i0.ɵɵtext(12, "Send Invitation To Join ");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(13, CommunityPage_section_32_div_13_Template, 18, 11, "div", 67)(14, CommunityPage_section_32_div_14_Template, 26, 14, "div", 68);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵclassProp("active", ctx_r2.memberTab() === "manage");
    i0.ɵɵadvance(5);
    i0.ɵɵclassProp("active", ctx_r2.memberTab() === "invite");
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("ngIf", ctx_r2.memberTab() === "manage");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r2.memberTab() === "invite");
} }
function CommunityPage_section_33_div_8_button_5_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelement(1, "iframe", 108);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const item_r16 = i0.ɵɵnextContext().$implicit;
    const ctx_r2 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", ctx_r2.safeVideoUrl(item_r16), i0.ɵɵsanitizeResourceUrl);
} }
function CommunityPage_section_33_div_8_button_5_ng_template_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 58);
} if (rf & 2) {
    const item_r16 = i0.ɵɵnextContext().$implicit;
    const ctx_r2 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("src", ctx_r2.mediaImage(item_r16), i0.ɵɵsanitizeUrl);
} }
function CommunityPage_section_33_div_8_button_5_Template(rf, ctx) { if (rf & 1) {
    const _r15 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 107);
    i0.ɵɵlistener("click", function CommunityPage_section_33_div_8_button_5_Template_button_click_0_listener() { const item_r16 = i0.ɵɵrestoreView(_r15).$implicit; const ctx_r2 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r2.toggleMedia(item_r16)); });
    i0.ɵɵtemplate(1, CommunityPage_section_33_div_8_button_5_ng_container_1_Template, 2, 1, "ng-container", 54)(2, CommunityPage_section_33_div_8_button_5_ng_template_2_Template, 1, 1, "ng-template", null, 5, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementStart(4, "span");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r16 = ctx.$implicit;
    const imageCard_r17 = i0.ɵɵreference(3);
    const ctx_r2 = i0.ɵɵnextContext(3);
    i0.ɵɵclassProp("selected", ctx_r2.isMediaSelected(item_r16));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r2.activeTab() === "videos")("ngIfElse", imageCard_r17);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r2.mediaTitle(item_r16));
} }
function CommunityPage_section_33_div_8_Template(rf, ctx) { if (rf & 1) {
    const _r14 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 103)(1, "label", 46);
    i0.ɵɵtext(2, "Organizations");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ejs-multiselect", 104);
    i0.ɵɵlistener("change", function CommunityPage_section_33_div_8_Template_ejs_multiselect_change_3_listener($event) { i0.ɵɵrestoreView(_r14); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.loadAvailableMedia($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 105);
    i0.ɵɵtemplate(5, CommunityPage_section_33_div_8_button_5_Template, 6, 5, "button", 106);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 95);
    i0.ɵɵlistener("click", function CommunityPage_section_33_div_8_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r14); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.saveMediaSelection()); });
    i0.ɵɵtext(7, " Save ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r2.memberOptions())("fields", ctx_r2.optionFields)("value", ctx_r2.selectedOrganizationValues());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r2.availableMedia());
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r2.selectedMedia().length === 0);
} }
function CommunityPage_section_33_article_10_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelement(1, "iframe", 108);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const item_r19 = i0.ɵɵnextContext().$implicit;
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", ctx_r2.safeVideoUrl(item_r19), i0.ɵɵsanitizeResourceUrl);
} }
function CommunityPage_section_33_article_10_ng_template_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 58);
} if (rf & 2) {
    const item_r19 = i0.ɵɵnextContext().$implicit;
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("src", ctx_r2.mediaImage(item_r19), i0.ɵɵsanitizeUrl);
} }
function CommunityPage_section_33_article_10_Template(rf, ctx) { if (rf & 1) {
    const _r18 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 109);
    i0.ɵɵtemplate(1, CommunityPage_section_33_article_10_ng_container_1_Template, 2, 1, "ng-container", 54)(2, CommunityPage_section_33_article_10_ng_template_2_Template, 1, 1, "ng-template", null, 6, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementStart(4, "div")(5, "span");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "button", 110);
    i0.ɵɵlistener("click", function CommunityPage_section_33_article_10_Template_button_click_7_listener() { const item_r19 = i0.ɵɵrestoreView(_r18).$implicit; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.deleteSavedMedia(item_r19)); });
    i0.ɵɵelement(8, "i", 60);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const item_r19 = ctx.$implicit;
    const savedImageCard_r20 = i0.ɵɵreference(3);
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r2.activeTab() === "videos")("ngIfElse", savedImageCard_r20);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r2.mediaTitle(item_r19));
} }
function CommunityPage_section_33_Template(rf, ctx) { if (rf & 1) {
    const _r13 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 40)(1, "div", 62)(2, "div", 97)(3, "div", 98)(4, "h2");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 99);
    i0.ɵɵlistener("click", function CommunityPage_section_33_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r13); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.toggleAddMedia()); });
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(8, CommunityPage_section_33_div_8_Template, 8, 5, "div", 100);
    i0.ɵɵelementStart(9, "div", 101);
    i0.ɵɵtemplate(10, CommunityPage_section_33_article_10_Template, 9, 3, "article", 102);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate2("", ctx_r2.heroStrong(), " ", ctx_r2.heroLight());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r2.addMediaOpen() ? "Cancel" : ctx_r2.addMediaLabel(), " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r2.addMediaOpen());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r2.savedMedia());
} }
function CommunityPage_section_34_ng_template_10_button_0_Template(rf, ctx) { if (rf & 1) {
    const _r22 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 117);
    i0.ɵɵlistener("click", function CommunityPage_section_34_ng_template_10_button_0_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r22); const data_r23 = i0.ɵɵnextContext().$implicit; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.optOut(data_r23)); });
    i0.ɵɵtext(1, " Opt Out ");
    i0.ɵɵelementEnd();
} }
function CommunityPage_section_34_ng_template_10_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    const _r24 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-checkbox", 118);
    i0.ɵɵlistener("change", function CommunityPage_section_34_ng_template_10_ng_template_1_Template_ejs_checkbox_change_0_listener($event) { i0.ɵɵrestoreView(_r24); const data_r23 = i0.ɵɵnextContext().$implicit; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.toggleCommunity(data_r23, $event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r23 = i0.ɵɵnextContext().$implicit;
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("checked", ctx_r2.isSelectedCommunity(data_r23));
} }
function CommunityPage_section_34_ng_template_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, CommunityPage_section_34_ng_template_10_button_0_Template, 2, 0, "button", 116)(1, CommunityPage_section_34_ng_template_10_ng_template_1_Template, 1, 1, "ng-template", null, 8, i0.ɵɵtemplateRefExtractor);
} if (rf & 2) {
    const data_r23 = ctx.$implicit;
    const joinBox_r25 = i0.ɵɵreference(2);
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("ngIf", ctx_r2.isJoined(data_r23))("ngIfElse", joinBox_r25);
} }
function CommunityPage_section_34_Template(rf, ctx) { if (rf & 1) {
    const _r21 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 40)(1, "div", 62)(2, "div", 69)(3, "div", 71)(4, "label", 72)(5, "ejs-textbox", 73);
    i0.ɵɵlistener("input", function CommunityPage_section_34_Template_ejs_textbox_input_5_listener($event) { i0.ɵɵrestoreView(_r21); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.communitySearch.set(ctx_r2.inputValue($event.event))); });
    i0.ɵɵelementEnd();
    i0.ɵɵelement(6, "span", 74);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "ejs-grid", 111)(8, "e-columns")(9, "e-column", 112);
    i0.ɵɵtemplate(10, CommunityPage_section_34_ng_template_10_Template, 3, 2, "ng-template", null, 7, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(12, "e-column", 113)(13, "e-column", 114)(14, "e-column", 115);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(15, "button", 95);
    i0.ɵɵlistener("click", function CommunityPage_section_34_Template_button_click_15_listener() { i0.ɵɵrestoreView(_r21); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.joinSelectedCommunities()); });
    i0.ɵɵtext(16, " Send Request ");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("showClearButton", true);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r2.filteredCommunities())("allowSorting", true)("allowPaging", true)("allowSelection", false)("pageSettings", ctx_r2.pageSettings)("enableHover", false);
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("disabled", ctx_r2.selectedCommunityIds().length === 0);
} }
function CommunityPage_ng_template_36_Template(rf, ctx) { if (rf & 1) {
    const _r26 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 119);
    i0.ɵɵlistener("ngSubmit", function CommunityPage_ng_template_36_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r26); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.sendMessage()); });
    i0.ɵɵelementStart(1, "label", 46);
    i0.ɵɵtext(2, "To");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-textbox", 120);
    i0.ɵɵelementStart(4, "label", 46);
    i0.ɵɵtext(5, "Subject");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(6, "ejs-textbox", 121);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(7, "label", 46);
    i0.ɵɵtext(8, "Message");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(9, "ejs-textbox", 122);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(10, "div", 56)(11, "button", 123);
    i0.ɵɵtext(12, "Send");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵproperty("formGroup", ctx_r2.messageForm);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("readonly", true)("value", ctx_r2.selectedMembersDisplay());
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵcontrol();
} }
export class CommunityPage {
    memberGrid;
    fb = inject(FormBuilder);
    sessions = inject(AuthSessionService);
    community = inject(CommunityService);
    sanitizer = inject(DomSanitizer);
    activeTab = signal("info", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
    memberTab = signal("invite", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "memberTab" }] : /* istanbul ignore next */ []));
    communityId = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "communityId" }] : /* istanbul ignore next */ []));
    hasCommunity = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "hasCommunity" }] : /* istanbul ignore next */ []));
    imagePreview = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "imagePreview" }] : /* istanbul ignore next */ []));
    imageBase64 = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "imageBase64" }] : /* istanbul ignore next */ []));
    statusMessage = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal("info", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    communityMembers = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "communityMembers" }] : /* istanbul ignore next */ []));
    organizations = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "organizations" }] : /* istanbul ignore next */ []));
    selectedMemberIds = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedMemberIds" }] : /* istanbul ignore next */ []));
    selectedMembers = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedMembers" }] : /* istanbul ignore next */ []));
    selectedOrganizationIds = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedOrganizationIds" }] : /* istanbul ignore next */ []));
    selectedEmails = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedEmails" }] : /* istanbul ignore next */ []));
    organizationSearch = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "organizationSearch" }] : /* istanbul ignore next */ []));
    savedMedia = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "savedMedia" }] : /* istanbul ignore next */ []));
    availableMedia = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "availableMedia" }] : /* istanbul ignore next */ []));
    selectedMedia = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedMedia" }] : /* istanbul ignore next */ []));
    addMediaOpen = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "addMediaOpen" }] : /* istanbul ignore next */ []));
    memberOptions = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "memberOptions" }] : /* istanbul ignore next */ []));
    selectedOrganizationValues = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedOrganizationValues" }] : /* istanbul ignore next */ []));
    allCommunities = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "allCommunities" }] : /* istanbul ignore next */ []));
    joinedCommunityIds = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "joinedCommunityIds" }] : /* istanbul ignore next */ []));
    selectedCommunityIds = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedCommunityIds" }] : /* istanbul ignore next */ []));
    communitySearch = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "communitySearch" }] : /* istanbul ignore next */ []));
    messageDialogOpen = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "messageDialogOpen" }] : /* istanbul ignore next */ []));
    pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
    selectionOptions = {
        type: "Multiple",
        persistSelection: true,
        checkboxMode: "Default",
    };
    optionFields = { text: "name", value: "id" };
    navigationSections = [
        { id: "community", label: "Community" },
        { id: "content", label: "Resources" },
        { id: "growth", label: "Fundraising" },
    ];
    menu = [
        {
            id: "info",
            label: "Information",
            icon: PLATFORM_ICONS.generalInformation,
            section: "community",
        },
        {
            id: "members",
            label: "Members",
            icon: PLATFORM_ICONS.members,
            section: "community",
        },
        {
            id: "videos",
            label: "Bulletin Videos",
            icon: PLATFORM_ICONS.bulletinVideos,
            section: "content",
        },
        {
            id: "images",
            label: "Bulletin Images",
            icon: PLATFORM_ICONS.bulletinImages,
            section: "content",
        },
        {
            id: "spotlight",
            label: "Campaign Spotlight",
            icon: PLATFORM_ICONS.campaignSpotlight,
            section: "growth",
        },
    ];
    communityItemsForSection(section) {
        return this.menu.filter((item) => item.section === section);
    }
    communityForm = this.fb.group({
        displayName: ["", Validators.required],
        tagline: [""],
        video_url: [""],
        description: [""],
        image_url: [""],
    });
    inviteForm = this.fb.group({ enteredEmails: ["", validateEmails] });
    messageForm = this.fb.group({
        subject: ["", [Validators.required, noWhitespace]],
        message: ["", [Validators.required, noWhitespace]],
    });
    ngOnInit() {
        this.loadCommunity();
    }
    heroStrong() {
        return {
            info: "Community",
            members: "Members",
            videos: "Bulletin",
            images: "Bulletin",
            spotlight: "Campaign",
            join: "Join",
        }[this.activeTab()];
    }
    heroLight() {
        return {
            info: "Management",
            members: "",
            videos: "Videos",
            images: "Images",
            spotlight: "Spotlight",
            join: "Community",
        }[this.activeTab()];
    }
    canOpen(tab) {
        return tab === "info" || tab === "join" || this.hasCommunity();
    }
    setTab(tab) {
        if (!this.canOpen(tab))
            return this.setStatus("error", "Save community information before opening this section.");
        this.activeTab.set(tab);
        this.statusMessage.set("");
        if (tab === "members")
            this.loadMembers();
        if (tab === "videos" || tab === "images")
            this.loadSavedArtifacts();
        if (tab === "spotlight")
            this.loadSavedSpotlights();
        if (tab === "join")
            this.loadJoinCommunities();
    }
    setMemberTab(tab) {
        this.memberTab.set(tab);
        if (tab === "manage")
            this.loadMembers();
    }
    communityPublicUrl() {
        return `${appEnvironment.campaignSiteUrl}/community?organizationid=${encodeURIComponent(this.organizationId())}`;
    }
    saveCommunity() {
        this.communityForm.markAllAsTouched();
        if (this.communityForm.invalid)
            return;
        const organizationId = this.organizationId();
        const value = this.communityForm.getRawValue();
        const community = {
            account_id: organizationId,
            name: value.displayName,
            tagline: value.tagline,
            description: value.description,
            base64_image: this.imageBase64(),
            image_url: value.image_url,
            video_url: value.video_url,
        };
        const request = this.communityId()
            ? {
                account_id: organizationId,
                community_id: this.communityId(),
                community: { ...community, community_id: this.communityId() },
            }
            : { account_id: organizationId, community };
        const save$ = this.communityId()
            ? this.community.updateCommunityInfo(organizationId, this.communityId(), request)
            : this.community.saveCommunityInfo(organizationId, request);
        this.setStatus("info", "Saving community...");
        save$.subscribe({
            next: (response) => {
                const id = this.communityId() || stringValue(response);
                if (id)
                    this.communityId.set(id);
                this.hasCommunity.set(true);
                this.setStatus("success", "Community saved successfully.");
                this.loadCommunity();
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to save community.")),
        });
    }
    selectImage(file) {
        if (!file)
            return;
        const previewReader = new FileReader();
        previewReader.onload = () => this.imagePreview.set(stringValue(previewReader.result));
        previewReader.readAsDataURL(file);
        const binaryReader = new FileReader();
        binaryReader.onload = () => this.imageBase64.set(btoa(String(binaryReader.result ?? "")));
        binaryReader.readAsBinaryString(file);
    }
    removeImage(event) {
        event?.stopPropagation();
        this.imagePreview.set("");
        this.imageBase64.set("");
        this.communityForm.patchValue({ image_url: "" });
    }
    inputValue(event) {
        return event.target instanceof HTMLInputElement ? event.target.value : "";
    }
    addSemicolon(event) {
        const keyEvent = event;
        if (keyEvent.code !== "Space" && keyEvent.key !== " ")
            return;
        event.preventDefault();
        const value = this.inviteForm.controls.enteredEmails.value ?? "";
        if (value && !value.endsWith("; ") && !value.endsWith(";"))
            this.inviteForm.controls.enteredEmails.setValue(`${value}; `);
    }
    searchOrganizations() {
        const term = this.organizationSearch().trim().replaceAll("'", "''");
        let sql = "SELECT o.accountid as organizationid, o.organizationname as organizationname, o.email as organizationemail, o.ein as organizationein FROM organization o LEFT JOIN vwaccount a ON a.account_id = CAST(o.accountid AS VARCHAR) WHERE a.account_status ILIKE '%onboarded%'";
        if (term)
            sql += ` AND o.organizationname ILIKE '%${term}%'`;
        this.community.runSql(sql).subscribe({
            next: (response) => this.organizations.set((response.data_set ?? []).map((row) => ({
                organizationId: stringValue(row["organizationid"]),
                organizationName: stringValue(row["organizationname"]),
                organizationEmail: stringValue(row["organizationemail"]),
                organizationEIN: stringValue(row["organizationein"]),
            }))),
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to search organizations.")),
        });
    }
    resetOrganizationSearch() {
        this.organizationSearch.set("");
        this.organizations.set([]);
        this.selectedOrganizationIds.set([]);
        this.selectedEmails.set([]);
    }
    selectOrganization(event) {
        const rows = eventRows(event);
        this.selectedOrganizationIds.set(unique([
            ...this.selectedOrganizationIds(),
            ...rows.map((row) => stringValue(row["organizationId"])),
        ]));
        this.selectedEmails.set(unique([
            ...this.selectedEmails(),
            ...rows
                .map((row) => stringValue(row["organizationEmail"]))
                .filter(Boolean),
        ]));
    }
    deselectOrganization(event) {
        const ids = eventRows(event).map((row) => stringValue(row["organizationId"]));
        const emails = eventRows(event).map((row) => stringValue(row["organizationEmail"]));
        this.selectedOrganizationIds.set(this.selectedOrganizationIds().filter((id) => !ids.includes(id)));
        this.selectedEmails.set(this.selectedEmails().filter((email) => !emails.includes(email)));
    }
    canSendInvitations() {
        const typedEmails = emailsFromString(this.inviteForm.controls.enteredEmails.value ?? "");
        return (this.inviteForm.valid &&
            (typedEmails.length > 0 ||
                this.selectedEmails().length > 0 ||
                this.selectedOrganizationIds().length > 0));
    }
    sendInvitations() {
        this.inviteForm.markAllAsTouched();
        if (!this.canSendInvitations())
            return;
        const emails = unique([
            ...this.selectedEmails(),
            ...emailsFromString(this.inviteForm.controls.enteredEmails.value ?? ""),
        ]);
        const organizationIds = this.selectedOrganizationIds();
        const request = {
            account_id: this.organizationId(),
            community_id: this.communityId(),
            organization_id: "",
            email: "",
            organization_ids: [],
            emails: [],
        };
        if (emails.length === 1)
            request["email"] = emails[0];
        if (emails.length > 1)
            request["emails"] = emails;
        if (organizationIds.length === 1)
            request["organization_id"] = organizationIds[0];
        if (organizationIds.length > 1)
            request["organization_ids"] = organizationIds;
        this.community
            .sendEmailInvitations(this.organizationId(), this.communityId(), request)
            .subscribe({
            next: () => {
                this.inviteForm.reset();
                this.resetOrganizationSearch();
                this.setStatus("success", "Invitations sent successfully.");
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to send invitations.")),
        });
    }
    selectMember(event) {
        const rows = eventRows(event);
        this.selectedMemberIds.set(unique([
            ...this.selectedMemberIds(),
            ...rows.map((row) => stringValue(row["community_member_id"])),
        ]));
        this.selectedMembers.set(uniqueRecords([...this.selectedMembers(), ...rows], "community_member_id"));
    }
    deselectMember(event) {
        const ids = eventRows(event).map((row) => stringValue(row["community_member_id"]));
        this.selectedMemberIds.set(this.selectedMemberIds().filter((id) => !ids.includes(id)));
        this.selectedMembers.set(this.selectedMembers().filter((row) => !ids.includes(stringValue(row["community_member_id"]))));
    }
    async removeSelectedMembers() {
        if (!this.selectedMemberIds().length ||
            !(await confirmAction("Delete selected community members?")))
            return;
        const request = {
            account_id: this.organizationId(),
            community_id: this.communityId(),
            community_member_ids: this.selectedMemberIds(),
        };
        this.community
            .deleteCommunityMembers(this.organizationId(), this.communityId(), request)
            .subscribe({
            next: () => {
                this.selectedMemberIds.set([]);
                this.selectedMembers.set([]);
                this.loadMembers();
                this.setStatus("success", "Community members deleted successfully.");
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to delete community members.")),
        });
    }
    openMessageDialog() {
        this.messageDialogOpen.set(true);
    }
    selectedMembersDisplay() {
        return this.selectedMembers()
            .map((row) => stringValue(row["organization_name"]))
            .filter(Boolean)
            .join(", ");
    }
    sendMessage() {
        this.messageForm.markAllAsTouched();
        if (this.messageForm.invalid)
            return;
        const members = this.selectedMembers();
        const request = {
            account_id: this.organizationId(),
            to_account_id: "",
            to_account_name: members.length === 1
                ? stringValue(members[0]["organization_name"])
                : "",
            subject: this.messageForm.controls.subject.value?.trim(),
            message: this.messageForm.controls.message.value?.trim(),
            community_member_ids: members.map((row) => ({
                to_member_account_id: row["organization_id"],
            })),
        };
        this.community.createAccountMessage(request).subscribe({
            next: () => {
                this.messageDialogOpen.set(false);
                this.messageForm.reset();
                this.setStatus("success", "Message sent successfully.");
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to send message.")),
        });
    }
    toggleAddMedia() {
        this.addMediaOpen.set(!this.addMediaOpen());
        this.availableMedia.set([]);
        this.selectedMedia.set([]);
    }
    addMediaLabel() {
        return this.activeTab() === "spotlight"
            ? "Add Campaign Spotlight"
            : this.activeTab() === "videos"
                ? "Add Bulletin Videos"
                : "Add Bulletin Images";
    }
    loadAvailableMedia(event) {
        const values = Array.isArray(event.value)
            ? event.value.map(stringValue)
            : [];
        this.selectedOrganizationValues.set(values);
        const request = this.activeTab() === "spotlight"
            ? { member_ids: values }
            : { member_ids: values, artifact_type: this.artifactType() };
        const load$ = this.activeTab() === "spotlight"
            ? this.community.getSpotlightCampaignByOrganizationIds(this.organizationId(), this.communityId(), request)
            : this.community.getBulletinByOrganizationIds(this.organizationId(), this.communityId(), request);
        load$.subscribe({
            next: (response) => this.availableMedia.set(arrayFromApi(response, "artifacts", "spotlights", "campaigns", "data")),
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to load available content.")),
        });
    }
    toggleMedia(item) {
        const id = this.mediaId(item);
        const selected = this.selectedMedia();
        this.selectedMedia.set(selected.some((row) => this.mediaId(row) === id)
            ? selected.filter((row) => this.mediaId(row) !== id)
            : [...selected, item]);
    }
    isMediaSelected(item) {
        return this.selectedMedia().some((row) => this.mediaId(row) === this.mediaId(item));
    }
    saveMediaSelection() {
        const request = this.activeTab() === "spotlight"
            ? { spotlight_items: this.selectedMedia() }
            : { artifacts: this.selectedMedia() };
        const save$ = this.activeTab() === "spotlight"
            ? this.community.saveSpotlightCampaignForCommunity(this.organizationId(), this.communityId(), request)
            : this.community.saveBulletinForCommunity(this.organizationId(), this.communityId(), request);
        save$.subscribe({
            next: () => {
                this.addMediaOpen.set(false);
                this.selectedMedia.set([]);
                this.activeTab() === "spotlight"
                    ? this.loadSavedSpotlights()
                    : this.loadSavedArtifacts();
                this.setStatus("success", "Community content saved successfully.");
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to save community content.")),
        });
    }
    async deleteSavedMedia(item) {
        const id = stringValue(item["community_artifact_id"] ?? item["spotlight_item_id"] ?? item["id"]);
        if (!id || !(await confirmAction("Delete this community content?")))
            return;
        const delete$ = this.activeTab() === "spotlight"
            ? this.community.deleteSpotlightCampaignForCommunity(this.organizationId(), this.communityId(), id)
            : this.community.deleteBulletinForCommunity(this.organizationId(), this.communityId(), this.artifactType(), id);
        delete$.subscribe({
            next: () => this.activeTab() === "spotlight"
                ? this.loadSavedSpotlights()
                : this.loadSavedArtifacts(),
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to delete community content.")),
        });
    }
    mediaTitle(item) {
        return stringValue(item["name"] ??
            item["campaign_name"] ??
            item["description"] ??
            "Community content");
    }
    mediaImage(item) {
        return stringValue(item["artifact_url"] ??
            item["image_url"] ??
            "/assets/giveanywhere-logo.png");
    }
    safeVideoUrl(item) {
        const raw = stringValue(item["artifact_url"] ?? item["video_url"]);
        return trustedResourceUrl(raw, this.sanitizer);
    }
    filteredCommunities() {
        const search = this.communitySearch().trim().toLowerCase();
        return this.allCommunities().filter((row) => !search ||
            `${row["name"]} ${row["organization"]} ${row["ein"]}`
                .toLowerCase()
                .includes(search));
    }
    isJoined(row) {
        return this.joinedCommunityIds().includes(this.communityRowId(row));
    }
    isSelectedCommunity(row) {
        return this.selectedCommunityIds().includes(this.communityRowId(row));
    }
    toggleCommunity(row, event) {
        const id = this.communityRowId(row);
        if (!id)
            return;
        const selected = new Set(this.selectedCommunityIds());
        event.checked ? selected.add(id) : selected.delete(id);
        this.selectedCommunityIds.set([...selected]);
    }
    joinSelectedCommunities() {
        this.community
            .joinCommunityRequestForCommunity(this.organizationId(), {
            community_ids: this.selectedCommunityIds(),
        })
            .subscribe({
            next: () => {
                this.selectedCommunityIds.set([]);
                this.setStatus("success", "Community join request sent.");
                this.loadJoinCommunities();
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to send community join request.")),
        });
    }
    async optOut(row) {
        const ownerOrganizationId = stringValue(row["account_id"]);
        const communityId = this.communityRowId(row);
        if (!ownerOrganizationId ||
            !communityId ||
            !(await confirmAction("Opt out of this community?")))
            return;
        this.community
            .optOutOfCommunity(ownerOrganizationId, communityId, this.organizationId())
            .subscribe({
            next: () => this.loadJoinCommunities(),
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to opt out of the community.")),
        });
    }
    loadCommunity() {
        const organizationId = this.organizationId();
        if (!organizationId)
            return this.setStatus("error", "No organization context is available.");
        this.community.getCommunityByOrganizationId(organizationId).subscribe({
            next: (response) => {
                const owned = arrayFromApi(response, "communities", "data").find((row) => stringValue(row.account_id) === organizationId) ??
                    objectFromApi(response, "community");
                if (owned && (owned.community_id || owned.id)) {
                    this.patchCommunity(owned);
                    return;
                }
                this.loadOrganizationDefaults();
            },
            error: () => this.loadOrganizationDefaults(),
        });
    }
    loadOrganizationDefaults() {
        this.community.getOrganizationProfile(this.organizationId()).subscribe({
            next: (response) => {
                const profile = objectFromApi(response, "organization_profile", "profile");
                this.communityForm.patchValue({
                    displayName: stringValue(profile["display_name"]),
                    tagline: stringValue(profile["tag_line"]),
                    video_url: stringValue(profile["video_url"]),
                    description: stringValue(profile["description"]),
                    image_url: stringValue(profile["image_url"]),
                });
                this.imagePreview.set(stringValue(profile["image_url"]));
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to load community information.")),
        });
    }
    patchCommunity(community) {
        this.communityId.set(stringValue(community.community_id ?? community.id));
        this.hasCommunity.set(Boolean(this.communityId()));
        this.communityForm.patchValue({
            displayName: stringValue(community.name ?? community.displayName),
            tagline: stringValue(community.tagline),
            video_url: stringValue(community.video_url),
            description: stringValue(community.description),
            image_url: stringValue(community.image_url),
        });
        this.imagePreview.set(stringValue(community.image_url));
    }
    loadMembers() {
        if (!this.communityId())
            return;
        this.community
            .getCommunityMembers(this.organizationId(), this.communityId())
            .subscribe({
            next: (response) => {
                const members = arrayFromApi(response, "members", "community_members", "data");
                this.communityMembers.set(members);
                this.memberOptions.set([
                    { id: this.organizationId(), name: "Current Organization" },
                    ...members.map((row) => ({
                        ...row,
                        id: row["organization_id"],
                        name: row["organization_name"],
                    })),
                ]);
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to load community members.")),
        });
    }
    loadSavedArtifacts() {
        if (!this.communityId())
            return;
        this.loadMembers();
        this.community
            .getBulletinForCommunity(this.organizationId(), this.communityId(), this.artifactType())
            .subscribe({
            next: (response) => this.savedMedia.set(arrayFromApi(response, "artifacts", "data")),
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to load community content.")),
        });
    }
    loadSavedSpotlights() {
        if (!this.communityId())
            return;
        this.loadMembers();
        this.community
            .getSpotlightForCommunity(this.organizationId(), this.communityId())
            .subscribe({
            next: (response) => this.savedMedia.set(arrayFromApi(response, "spotlights", "campaigns", "data")),
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to load campaign spotlight.")),
        });
    }
    loadJoinCommunities() {
        this.community.getAllCommunities("active").subscribe({
            next: (response) => this.allCommunities.set(arrayFromApi(response, "communities", "data").map(toCommunityRow)),
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to load communities.")),
        });
        this.community
            .getOrganizationCommunityJoinedList(this.organizationId())
            .subscribe({
            next: (response) => this.joinedCommunityIds.set(arrayFromApi(response, "communities", "data")
                .map((row) => this.communityRowId(row))
                .filter(Boolean)),
            error: () => this.joinedCommunityIds.set([]),
        });
    }
    artifactType() {
        return this.activeTab() === "videos" ? "bulletin_video" : "bulletin_image";
    }
    mediaId(item) {
        return stringValue(item["artifact_id"] ?? item["campaign_id"] ?? item["id"]);
    }
    communityRowId(row) {
        return stringValue(row["community_id"] ?? row["id"]);
    }
    organizationId() {
        const session = this.sessions.session();
        return stringValue(organizationIdFor(session));
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    static ɵfac = function CommunityPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CommunityPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CommunityPage, selectors: [["app-community-page"]], viewQuery: function CommunityPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.memberGrid = _t.first);
        } }, features: [i0.ɵɵProvidersFeature([PageService, SearchService, SelectionService, SortService])], decls: 38, vars: 16, consts: [["content", ""], ["uploadPlaceholder", ""], ["imageFile", ""], ["memberGrid", ""], ["organizationGrid", ""], ["imageCard", ""], ["savedImageCard", ""], ["template", ""], ["joinBox", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "community-admin-page"], [1, "features-hero-section", "purple-block-background", "platform-community-banner"], [1, "container-new"], [1, "banner-title", "text-white"], [1, "light-text"], ["aria-label", "Breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["class", "breadcrumb-item", 4, "ngIf"], ["aria-current", "page", 1, "breadcrumb-item", "active"], ["src", "/assets/management-console/community-team.webp", "alt", "", 1, "platform-banner-image", "topFeatures-icon-images"], [1, "terms-sections-list", "web-campaign-list-section"], [1, "container-new", "community-workspace"], [1, "community-toolbar"], ["ejs-button", "", "routerLink", "/dashboard", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2"], ["ejs-button", "", "target", "_blank", "rel", "noopener", 1, "btn", "custom-btn", "community-purple-btn", "py-2", 3, "href"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs", "community-layout"], ["aria-label", "Community sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "community-sidebar"], ["class", "platform-tab-section", 4, "ngFor", "ngForOf"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [3, "title"], ["class", "home-config-status community-status", 3, "error", 4, "ngIf"], ["class", "profile-settings", 4, "ngIf"], ["width", "640px", "header", "Compose Message", 3, "close", "visible", "isModal", "showCloseIcon"], ["routerLink", "/community"], [1, "platform-tab-section"], ["ejs-button", "", "type", "button", "class", "web-campaign-menu-item", 3, "active", "disabled", "click", 4, "ngFor", "ngForOf"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "click", "disabled"], ["alt", "", "aria-hidden", "true", 3, "src"], [1, "home-config-status", "community-status"], [1, "profile-settings"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid", 3, "ngSubmit", "formGroup"], [1, "tabel-data", "table-preview-box", "community-form-panel"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-12", "col-12"], [1, "form-group", "mb-2"], [1, "form-lable-update"], ["formControlName", "displayName", "placeholder", "Display Name"], ["formControlName", "tagline", "placeholder", "Tag Line"], ["formControlName", "video_url", "placeholder", "YouTube Video Link"], [1, "form-group", "community-description-field"], ["formControlName", "description", "placeholder", "Describe Your Community", 3, "multiline"], [1, "col-lg-6", "col-md-6", "col-sm-12", "col-12", "community-media-column"], ["aria-label", "Choose community image", "role", "button", "tabindex", "0", 1, "web-upload-panel", "community-image-upload", 3, "click", "keydown.enter", "keydown.space"], [4, "ngIf", "ngIfElse"], ["hidden", "", "accept", ".jpg,.jpeg,.bmp,.gif,.png", 3, "selected"], [1, "community-form-actions"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "disabled"], ["alt", "", 3, "src"], ["aria-label", "Delete image", "ejs-button", "", "type", "button", "title", "Remove image", 1, "btn", "deleteBtnList", "btn-trash-action-image", "p-0", "platform-image-delete", 3, "keydown", "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], ["aria-hidden", "true", 1, "web-upload-cloud"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid"], [1, "community-inner-tabs"], ["ejs-button", "", "type", "button", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-people"], ["aria-hidden", "true", 1, "bi", "bi-person-plus"], ["class", "tabel-data table-preview-box", 4, "ngIf"], ["class", "tabel-data table-preview-box community-invite-panel", 4, "ngIf"], [1, "tabel-data", "table-preview-box"], ["title", "Members"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-wrap"], [1, "campaign-search", "web-search-box"], ["type", "text", "placeholder", "Search...", 1, "searchtext", 3, "input", "showClearButton"], ["aria-hidden", "true"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "rowSelected", "rowDeselected", "dataSource", "allowSorting", "allowPaging", "allowSelection", "selectionSettings", "pageSettings", "enableHover"], ["field", "community_member_id", "isPrimaryKey", "true", "textAlign", "Left", "headerTextAlign", "Left", 3, "visible"], ["type", "checkbox", "width", "50", "textAlign", "Center", "headerTextAlign", "Center"], ["field", "organization_name", "headerText", "Member", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "ein", "headerText", "EIN", "width", "110", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], [1, "community-form-actions", "justify-content-center"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "click", "disabled"], [1, "tabel-data", "table-preview-box", "community-invite-panel"], ["title", "Invite Members"], [3, "formGroup"], ["formControlName", "enteredEmails", "placeholder", "Enter one or more emails example: email1@gmail.com; email2@gmail.com;", 3, "keydown.space"], ["class", "e-error", 4, "ngIf"], [1, "community-organization-search"], [1, "platform-organization-search"], ["placeholder", "Search by Organization Name", 3, "input", "value", "showClearButton"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", "py-2", 3, "click"], ["field", "organizationId", "isPrimaryKey", "true", "textAlign", "Left", "headerTextAlign", "Left", 3, "visible"], ["field", "organizationName", "headerText", "Nonprofit", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "organizationEmail", "headerText", "Email", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "organizationEIN", "headerText", "EIN", "width", "110", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mt-3", 3, "click", "disabled"], [1, "e-error"], [1, "tabel-data", "table-preview-box", "community-media-panel"], [1, "d-flex", "justify-content-between", "align-items-start", "flex-wrap"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3", 3, "click"], ["class", "community-media-picker", 4, "ngIf"], [1, "community-card-grid", "saved"], ["class", "community-media-card saved", 4, "ngFor", "ngForOf"], [1, "community-media-picker"], ["placeholder", "Select Organizations", 3, "change", "dataSource", "fields", "value"], [1, "community-card-grid"], ["ejs-button", "", "type", "button", "class", "community-media-card", 3, "selected", "click", 4, "ngFor", "ngForOf"], ["ejs-button", "", "type", "button", 1, "community-media-card", 3, "click"], ["title", "Community video", "loading", "lazy", 3, "src"], [1, "community-media-card", "saved"], ["ejs-button", "", "type", "button", "title", "Delete", "aria-label", "Delete", 3, "click"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "dataSource", "allowSorting", "allowPaging", "allowSelection", "pageSettings", "enableHover"], ["headerText", "Action", "width", "90", "textAlign", "Center", "headerTextAlign", "Center"], ["field", "name", "headerText", "Community", "width", "260", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "organization", "headerText", "Nonprofit Name", "width", "220", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "ein", "headerText", "EIN", "width", "120", "textAlign", "Left", "headerTextAlign", "Left"], ["ejs-button", "", "type", "button", "class", "community-optout", 3, "click", 4, "ngIf", "ngIfElse"], ["ejs-button", "", "type", "button", 1, "community-optout", 3, "click"], [3, "change", "checked"], [1, "community-message-form", 3, "ngSubmit", "formGroup"], [3, "readonly", "value"], ["formControlName", "subject", "placeholder", "Enter your subject"], ["formControlName", "message", "placeholder", "Enter your message", 3, "multiline"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "addstoreBtn", "py-2"]], template: function CommunityPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 9)(2, "section", 10)(3, "div", 11)(4, "div")(5, "h1", 12);
            i0.ɵɵtext(6);
            i0.ɵɵelementStart(7, "span", 13);
            i0.ɵɵtext(8);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(9, "nav", 14)(10, "ol", 15)(11, "li", 16)(12, "a", 17);
            i0.ɵɵtext(13, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(14, CommunityPage_li_14_Template, 3, 0, "li", 18);
            i0.ɵɵelementStart(15, "li", 19);
            i0.ɵɵtext(16);
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelement(17, "img", 20);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(18, "section", 21)(19, "article", 22)(20, "div", 23)(21, "a", 24);
            i0.ɵɵtext(22, "Go Back");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "a", 25);
            i0.ɵɵtext(24, "Go To Community Page");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(25, "div", 26)(26, "aside", 27);
            i0.ɵɵtemplate(27, CommunityPage_section_27_Template, 4, 2, "section", 28);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(28, "section", 29);
            i0.ɵɵelement(29, "app-tab-section-heading", 30);
            i0.ɵɵtemplate(30, CommunityPage_p_30_Template, 2, 3, "p", 31)(31, CommunityPage_section_31_Template, 34, 6, "section", 32)(32, CommunityPage_section_32_Template, 15, 6, "section", 32)(33, CommunityPage_section_33_Template, 11, 5, "section", 32)(34, CommunityPage_section_34_Template, 17, 8, "section", 32);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(35, "ejs-dialog", 33);
            i0.ɵɵlistener("close", function CommunityPage_Template_ejs_dialog_close_35_listener() { return ctx.messageDialogOpen.set(false); });
            i0.ɵɵtemplate(36, CommunityPage_ng_template_36_Template, 13, 4, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" ", ctx.heroStrong(), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.heroLight());
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("ngIf", ctx.activeTab() !== "info");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate2(" ", ctx.heroStrong(), " ", ctx.heroLight(), " ");
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("href", ctx.communityPublicUrl(), i0.ɵɵsanitizeUrl);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("ngForOf", ctx.navigationSections);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("title", ctx.heroStrong() + " " + ctx.heroLight());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "info");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "members");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "videos" || ctx.activeTab() === "images" || ctx.activeTab() === "spotlight");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "join");
            i0.ɵɵadvance();
            i0.ɵɵproperty("visible", ctx.messageDialogOpen())("isModal", true)("showCloseIcon", true);
        } }, dependencies: [AccountWorkspaceHeaderComponent,
            FilePickerComponent,
            ButtonModule, i1.ButtonComponent, CheckBoxModule, i1.CheckBoxComponent, DialogModule, i2.DialogComponent, GridModule, i3.GridComponent, i3.ColumnDirective, i3.ColumnsDirective, i3.AggregateColumnDirective, i3.AggregateColumnsDirective, MultiSelectModule, i4.MultiSelectComponent, NgFor,
            NgIf,
            ReactiveFormsModule, i5.ɵNgNoValidate, i5.NgControlStatus, i5.NgControlStatusGroup, i5.FormGroupDirective, i5.FormControlName, RouterLink,
            TabSectionHeadingComponent,
            TextBoxModule, i6.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CommunityPage, [{
        type: Component,
        args: [{ selector: "app-community-page", imports: [
                    AccountWorkspaceHeaderComponent,
                    FilePickerComponent,
                    ButtonModule,
                    CheckBoxModule,
                    DialogModule,
                    GridModule,
                    MultiSelectModule,
                    NgFor,
                    NgIf,
                    ReactiveFormsModule,
                    RouterLink,
                    TabSectionHeadingComponent,
                    TextBoxModule,
                ], providers: [PageService, SearchService, SelectionService, SortService], template: "<app-account-workspace-header />\n<main class=\"inside-body-content campaign-admin web-campaign-page community-admin-page\">\n  <section class=\"features-hero-section purple-block-background platform-community-banner\">\n    <div class=\"container-new\">\n      <div>\n        <h1 class=\"banner-title text-white\">\n          {{ heroStrong() }} <span class=\"light-text\">{{ heroLight() }}</span>\n        </h1>\n        <nav aria-label=\"Breadcrumb\">\n          <ol class=\"breadcrumb breadcrumb-header\">\n            <li class=\"breadcrumb-item\">\n              <a routerLink=\"/dashboard\">Management Console</a>\n            </li>\n            <li class=\"breadcrumb-item\" *ngIf=\"activeTab() !== 'info'\">\n              <a routerLink=\"/community\">Community Management</a>\n            </li>\n            <li class=\"breadcrumb-item active\" aria-current=\"page\">\n              {{ heroStrong() }} {{ heroLight() }}\n            </li>\n          </ol>\n        </nav>\n      </div>\n      <img\n        class=\"platform-banner-image topFeatures-icon-images\"\n        src=\"/assets/management-console/community-team.webp\"\n        alt=\"\"\n      />\n    </div>\n  </section>\n  <section class=\"terms-sections-list web-campaign-list-section\">\n    <article class=\"container-new community-workspace\">\n      <div class=\"community-toolbar\">\n        <a ejs-button routerLink=\"/dashboard\" class=\"ga-back-button btn custom-btn lightBtn py-2\"\n          >Go Back</a\n        >\n        <a\n          ejs-button\n          [href]=\"communityPublicUrl()\"\n          target=\"_blank\"\n          rel=\"noopener\"\n          class=\"btn custom-btn community-purple-btn py-2\"\n          >Go To Community Page</a\n        >\n      </div>\n\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs community-layout\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu community-sidebar\"\n          aria-label=\"Community sections\"\n        >\n          <section *ngFor=\"let section of navigationSections\" class=\"platform-tab-section\">\n            <h2>{{ section.label }}</h2>\n            <button\n              ejs-button\n              *ngFor=\"let item of communityItemsForSection(section.id)\"\n              type=\"button\"\n              class=\"web-campaign-menu-item\"\n              [class.active]=\"activeTab() === item.id\"\n              [disabled]=\"!canOpen(item.id)\"\n              (click)=\"setTab(item.id)\"\n            >\n              <img [src]=\"item.icon\" alt=\"\" aria-hidden=\"true\" />\n              <span>{{ item.label }}</span>\n            </button>\n          </section>\n        </aside>\n        <section class=\"tab-content flex-auto profileSetting-list-Content\">\n          <app-tab-section-heading [title]=\"heroStrong() + ' ' + heroLight()\" />\n          <p\n            *ngIf=\"statusMessage()\"\n            class=\"home-config-status community-status\"\n            [class.error]=\"statusType() === 'error'\"\n          >\n            {{ statusMessage() }}\n          </p>\n\n          <section *ngIf=\"activeTab() === 'info'\" class=\"profile-settings\">\n            <form\n              class=\"crm-data-imp-box bg-light p-3 border-solid\"\n              [formGroup]=\"communityForm\"\n              (ngSubmit)=\"saveCommunity()\"\n            >\n              <div class=\"tabel-data table-preview-box community-form-panel\">\n                <div class=\"row\">\n                  <div class=\"col-lg-6 col-md-6 col-sm-12 col-12\">\n                    <div class=\"form-group mb-2\">\n                      <label class=\"form-lable-update\">Display Name</label>\n                      <ejs-textbox\n                        formControlName=\"displayName\"\n                        placeholder=\"Display Name\"\n                      ></ejs-textbox>\n                    </div>\n                    <div class=\"form-group mb-2\">\n                      <label class=\"form-lable-update\">Tagline</label>\n                      <ejs-textbox formControlName=\"tagline\" placeholder=\"Tag Line\"></ejs-textbox>\n                    </div>\n                    <div class=\"form-group mb-2\">\n                      <label class=\"form-lable-update\">Community Introduction Video</label>\n                      <ejs-textbox\n                        formControlName=\"video_url\"\n                        placeholder=\"YouTube Video Link\"\n                      ></ejs-textbox>\n                    </div>\n                    <div class=\"form-group community-description-field\">\n                      <label class=\"form-lable-update\">Description</label>\n                      <ejs-textbox\n                        [multiline]=\"true\"\n                        formControlName=\"description\"\n                        placeholder=\"Describe Your Community\"\n                      ></ejs-textbox>\n                    </div>\n                  </div>\n\n                  <div class=\"col-lg-6 col-md-6 col-sm-12 col-12 community-media-column\">\n                    <div class=\"form-group mb-2\">\n                      <label class=\"form-lable-update\">Main Community Image</label>\n                      <div\n                        class=\"web-upload-panel community-image-upload\"\n                        (click)=\"imageFile.click()\"\n                        (keydown.enter)=\"imageFile.click()\"\n                        (keydown.space)=\"$event.preventDefault(); imageFile.click()\"\n                        aria-label=\"Choose community image\"\n                        role=\"button\"\n                        tabindex=\"0\"\n                      >\n                        <ng-container *ngIf=\"imagePreview(); else uploadPlaceholder\">\n                          <img [src]=\"imagePreview()\" alt=\"\" />\n                          <button\n                            aria-label=\"Delete image\"\n                            ejs-button\n                            type=\"button\"\n                            class=\"btn deleteBtnList btn-trash-action-image p-0 platform-image-delete\"\n                            title=\"Remove image\"\n                            (keydown)=\"$event.stopPropagation()\"\n                            (click)=\"$event.stopPropagation(); removeImage($event)\"\n                          >\n                            <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                          </button>\n                        </ng-container>\n                        <ng-template #uploadPlaceholder>\n                          <span class=\"web-upload-cloud\" aria-hidden=\"true\"></span>\n                          <span>Upload image or Drag image here</span>\n                        </ng-template>\n                      </div>\n                      <app-file-picker\n                        #imageFile\n                        hidden\n                        accept=\".jpg,.jpeg,.bmp,.gif,.png\"\n                        (selected)=\"selectImage($event)\"\n                      ></app-file-picker>\n                    </div>\n                    <div class=\"community-form-actions\">\n                      <button\n                        ejs-button\n                        type=\"submit\"\n                        class=\"btn custom-btn addstoreBtn py-2\"\n                        [disabled]=\"communityForm.invalid\"\n                      >\n                        {{ communityId() ? 'Update' : 'Save' }}\n                      </button>\n                    </div>\n                  </div>\n                </div>\n              </div>\n            </form>\n          </section>\n\n          <section *ngIf=\"activeTab() === 'members'\" class=\"profile-settings\">\n            <div class=\"crm-data-imp-box bg-light p-3 border-solid\">\n              <nav class=\"community-inner-tabs\">\n                <button\n                  ejs-button\n                  type=\"button\"\n                  [class.active]=\"memberTab() === 'manage'\"\n                  (click)=\"setMemberTab('manage')\"\n                >\n                  <i class=\"bi bi-people\" aria-hidden=\"true\"></i> Manage<br />Remove / Message\n                  Members\n                </button>\n                <button\n                  ejs-button\n                  type=\"button\"\n                  [class.active]=\"memberTab() === 'invite'\"\n                  (click)=\"setMemberTab('invite')\"\n                >\n                  <i class=\"bi bi-person-plus\" aria-hidden=\"true\"></i> Invite<br />Send Invitation\n                  To Join\n                </button>\n              </nav>\n\n              <div *ngIf=\"memberTab() === 'manage'\" class=\"tabel-data table-preview-box\">\n                <app-tab-section-heading title=\"Members\" />\n                <div class=\"table-top-btns d-flex justify-content-start flex-wrap\">\n                  <label class=\"campaign-search web-search-box\"\n                    ><ejs-textbox\n                      class=\"searchtext\"\n                      type=\"text\"\n                      placeholder=\"Search...\"\n                      (input)=\"memberGrid?.search(inputValue($any($event.event)))\"\n                      [showClearButton]=\"true\"\n                    ></ejs-textbox\n                    ><span aria-hidden=\"true\"></span\n                  ></label>\n                </div>\n                <ejs-grid\n                  #memberGrid\n                  class=\"campaign-sync-grid table table-striped table-bordered\"\n                  [dataSource]=\"communityMembers()\"\n                  [allowSorting]=\"true\"\n                  [allowPaging]=\"true\"\n                  [allowSelection]=\"true\"\n                  [selectionSettings]=\"selectionOptions\"\n                  [pageSettings]=\"pageSettings\"\n                  [enableHover]=\"false\"\n                  (rowSelected)=\"selectMember($event)\"\n                  (rowDeselected)=\"deselectMember($event)\"\n                >\n                  <e-columns>\n                    <e-column\n                      field=\"community_member_id\"\n                      [visible]=\"false\"\n                      isPrimaryKey=\"true\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                    ></e-column>\n                    <e-column\n                      type=\"checkbox\"\n                      width=\"50\"\n                      textAlign=\"Center\"\n                      headerTextAlign=\"Center\"\n                    ></e-column>\n                    <e-column\n                      field=\"organization_name\"\n                      headerText=\"Member\"\n                      width=\"220\"\n                      clipMode=\"EllipsisWithTooltip\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                    ></e-column>\n                    <e-column\n                      field=\"ein\"\n                      headerText=\"EIN\"\n                      width=\"110\"\n                      clipMode=\"EllipsisWithTooltip\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                    ></e-column>\n                  </e-columns>\n                </ejs-grid>\n                <div class=\"community-form-actions justify-content-center\">\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"btn custom-btn addstoreBtn py-2\"\n                    [disabled]=\"selectedMemberIds().length === 0\"\n                    (click)=\"removeSelectedMembers()\"\n                  >\n                    Remove Selected Members\n                  </button>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"btn custom-btn addstoreBtn py-2\"\n                    [disabled]=\"selectedMemberIds().length === 0\"\n                    (click)=\"openMessageDialog()\"\n                  >\n                    Message Selected Members\n                  </button>\n                </div>\n              </div>\n\n              <div\n                *ngIf=\"memberTab() === 'invite'\"\n                class=\"tabel-data table-preview-box community-invite-panel\"\n              >\n                <app-tab-section-heading title=\"Invite Members\" />\n                <form [formGroup]=\"inviteForm\">\n                  <label class=\"form-lable-update\">Enter Email</label>\n                  <ejs-textbox\n                    formControlName=\"enteredEmails\"\n                    placeholder=\"Enter one or more emails example: email1@gmail.com; email2@gmail.com;\"\n                    (keydown.space)=\"addSemicolon($event)\"\n                  ></ejs-textbox>\n                  <small\n                    class=\"e-error\"\n                    *ngIf=\"\n                      inviteForm.controls.enteredEmails.touched &&\n                      inviteForm.controls.enteredEmails.errors?.['invalidEmails']\n                    \"\n                    >Invalid Emails:\n                    {{\n                      inviteForm.controls.enteredEmails.errors?.['invalidEmails'].join(\n                        ',\n                    '\n                      )\n                    }}</small\n                  >\n                </form>\n                <div class=\"community-organization-search\">\n                  <label class=\"form-lable-update\">Search Nonprofit Organization</label>\n                  <div class=\"platform-organization-search\">\n                    <ejs-textbox\n                      [value]=\"organizationSearch()\"\n                      placeholder=\"Search by Organization Name\"\n                      (input)=\"organizationSearch.set(inputValue($event))\"\n                      [showClearButton]=\"true\"\n                    ></ejs-textbox>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn addstoreBtn py-2\"\n                      [disabled]=\"!organizationSearch()\"\n                      (click)=\"searchOrganizations()\"\n                    >\n                      Search\n                    </button>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn lightBtn py-2\"\n                      (click)=\"resetOrganizationSearch()\"\n                    >\n                      Reset\n                    </button>\n                  </div>\n                </div>\n                <ejs-grid\n                  #organizationGrid\n                  class=\"campaign-sync-grid table table-striped table-bordered\"\n                  [dataSource]=\"organizations()\"\n                  [allowSorting]=\"true\"\n                  [allowPaging]=\"true\"\n                  [allowSelection]=\"true\"\n                  [selectionSettings]=\"selectionOptions\"\n                  [pageSettings]=\"pageSettings\"\n                  [enableHover]=\"false\"\n                  (rowSelected)=\"selectOrganization($event)\"\n                  (rowDeselected)=\"deselectOrganization($event)\"\n                >\n                  <e-columns>\n                    <e-column\n                      field=\"organizationId\"\n                      [visible]=\"false\"\n                      isPrimaryKey=\"true\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                    ></e-column>\n                    <e-column\n                      type=\"checkbox\"\n                      width=\"50\"\n                      textAlign=\"Center\"\n                      headerTextAlign=\"Center\"\n                    ></e-column>\n                    <e-column\n                      field=\"organizationName\"\n                      headerText=\"Nonprofit\"\n                      width=\"220\"\n                      clipMode=\"EllipsisWithTooltip\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                    ></e-column>\n                    <e-column\n                      field=\"organizationEmail\"\n                      headerText=\"Email\"\n                      width=\"220\"\n                      clipMode=\"EllipsisWithTooltip\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                    ></e-column>\n                    <e-column\n                      field=\"organizationEIN\"\n                      headerText=\"EIN\"\n                      width=\"110\"\n                      clipMode=\"EllipsisWithTooltip\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                    ></e-column>\n                  </e-columns>\n                </ejs-grid>\n                <button\n                  ejs-button\n                  type=\"button\"\n                  class=\"btn custom-btn addstoreBtn py-2 mt-3\"\n                  [disabled]=\"!canSendInvitations()\"\n                  (click)=\"sendInvitations()\"\n                >\n                  Send Invitations\n                </button>\n              </div>\n            </div>\n          </section>\n\n          <section\n            *ngIf=\"\n              activeTab() === 'videos' || activeTab() === 'images' || activeTab() === 'spotlight'\n            \"\n            class=\"profile-settings\"\n          >\n            <div class=\"crm-data-imp-box bg-light p-3 border-solid\">\n              <div class=\"tabel-data table-preview-box community-media-panel\">\n                <div class=\"d-flex justify-content-between align-items-start flex-wrap\">\n                  <h2>{{ heroStrong() }} {{ heroLight() }}</h2>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"btn custom-btn addstoreBtn py-2 mb-3\"\n                    (click)=\"toggleAddMedia()\"\n                  >\n                    {{ addMediaOpen() ? 'Cancel' : addMediaLabel() }}\n                  </button>\n                </div>\n\n                <div *ngIf=\"addMediaOpen()\" class=\"community-media-picker\">\n                  <label class=\"form-lable-update\">Organizations</label>\n                  <ejs-multiselect\n                    [dataSource]=\"memberOptions()\"\n                    [fields]=\"optionFields\"\n                    [value]=\"selectedOrganizationValues()\"\n                    placeholder=\"Select Organizations\"\n                    (change)=\"loadAvailableMedia($event)\"\n                  ></ejs-multiselect>\n                  <div class=\"community-card-grid\">\n                    <button\n                      ejs-button\n                      *ngFor=\"let item of availableMedia()\"\n                      type=\"button\"\n                      class=\"community-media-card\"\n                      [class.selected]=\"isMediaSelected(item)\"\n                      (click)=\"toggleMedia(item)\"\n                    >\n                      <ng-container *ngIf=\"activeTab() === 'videos'; else imageCard\">\n                        <iframe\n                          [src]=\"safeVideoUrl(item)\"\n                          title=\"Community video\"\n                          loading=\"lazy\"\n                        ></iframe>\n                      </ng-container>\n                      <ng-template #imageCard>\n                        <img [src]=\"mediaImage(item)\" alt=\"\" />\n                      </ng-template>\n                      <span>{{ mediaTitle(item) }}</span>\n                    </button>\n                  </div>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"btn custom-btn addstoreBtn py-2 mt-3\"\n                    [disabled]=\"selectedMedia().length === 0\"\n                    (click)=\"saveMediaSelection()\"\n                  >\n                    Save\n                  </button>\n                </div>\n\n                <div class=\"community-card-grid saved\">\n                  <article *ngFor=\"let item of savedMedia()\" class=\"community-media-card saved\">\n                    <ng-container *ngIf=\"activeTab() === 'videos'; else savedImageCard\">\n                      <iframe\n                        [src]=\"safeVideoUrl(item)\"\n                        title=\"Community video\"\n                        loading=\"lazy\"\n                      ></iframe>\n                    </ng-container>\n                    <ng-template #savedImageCard>\n                      <img [src]=\"mediaImage(item)\" alt=\"\" />\n                    </ng-template>\n                    <div>\n                      <span>{{ mediaTitle(item) }}</span>\n                      <button\n                        ejs-button\n                        type=\"button\"\n                        title=\"Delete\"\n                        aria-label=\"Delete\"\n                        (click)=\"deleteSavedMedia(item)\"\n                      >\n                        <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                      </button>\n                    </div>\n                  </article>\n                </div>\n              </div>\n            </div>\n          </section>\n\n          <section *ngIf=\"activeTab() === 'join'\" class=\"profile-settings\">\n            <div class=\"crm-data-imp-box bg-light p-3 border-solid\">\n              <div class=\"tabel-data table-preview-box\">\n                <div class=\"table-top-btns d-flex justify-content-start flex-wrap\">\n                  <label class=\"campaign-search web-search-box\"\n                    ><ejs-textbox\n                      class=\"searchtext\"\n                      type=\"text\"\n                      placeholder=\"Search...\"\n                      (input)=\"communitySearch.set(inputValue($any($event.event)))\"\n                      [showClearButton]=\"true\"\n                    ></ejs-textbox\n                    ><span aria-hidden=\"true\"></span\n                  ></label>\n                </div>\n                <ejs-grid\n                  class=\"campaign-sync-grid table table-striped table-bordered\"\n                  [dataSource]=\"filteredCommunities()\"\n                  [allowSorting]=\"true\"\n                  [allowPaging]=\"true\"\n                  [allowSelection]=\"false\"\n                  [pageSettings]=\"pageSettings\"\n                  [enableHover]=\"false\"\n                >\n                  <e-columns>\n                    <e-column\n                      headerText=\"Action\"\n                      width=\"90\"\n                      textAlign=\"Center\"\n                      headerTextAlign=\"Center\"\n                    >\n                      <ng-template #template let-data>\n                        <button\n                          ejs-button\n                          *ngIf=\"isJoined(data); else joinBox\"\n                          type=\"button\"\n                          class=\"community-optout\"\n                          (click)=\"optOut(data)\"\n                        >\n                          Opt Out\n                        </button>\n                        <ng-template #joinBox\n                          ><ejs-checkbox\n                            [checked]=\"isSelectedCommunity(data)\"\n                            (change)=\"toggleCommunity(data, $event)\"\n                          ></ejs-checkbox\n                        ></ng-template>\n                      </ng-template>\n                    </e-column>\n                    <e-column\n                      field=\"name\"\n                      headerText=\"Community\"\n                      width=\"260\"\n                      clipMode=\"EllipsisWithTooltip\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                    ></e-column>\n                    <e-column\n                      field=\"organization\"\n                      headerText=\"Nonprofit Name\"\n                      width=\"220\"\n                      clipMode=\"EllipsisWithTooltip\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                    ></e-column>\n                    <e-column\n                      field=\"ein\"\n                      headerText=\"EIN\"\n                      width=\"120\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                    ></e-column>\n                  </e-columns>\n                </ejs-grid>\n                <button\n                  ejs-button\n                  type=\"button\"\n                  class=\"btn custom-btn addstoreBtn py-2 mt-3\"\n                  [disabled]=\"selectedCommunityIds().length === 0\"\n                  (click)=\"joinSelectedCommunities()\"\n                >\n                  Send Request\n                </button>\n              </div>\n            </div>\n          </section>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n\n<ejs-dialog\n  [visible]=\"messageDialogOpen()\"\n  [isModal]=\"true\"\n  [showCloseIcon]=\"true\"\n  width=\"640px\"\n  header=\"Compose Message\"\n  (close)=\"messageDialogOpen.set(false)\"\n>\n  <ng-template #content>\n    <form class=\"community-message-form\" [formGroup]=\"messageForm\" (ngSubmit)=\"sendMessage()\">\n      <label class=\"form-lable-update\">To</label>\n      <ejs-textbox [readonly]=\"true\" [value]=\"selectedMembersDisplay()\"></ejs-textbox>\n      <label class=\"form-lable-update\">Subject</label>\n      <ejs-textbox formControlName=\"subject\" placeholder=\"Enter your subject\"></ejs-textbox>\n      <label class=\"form-lable-update\">Message</label>\n      <ejs-textbox\n        [multiline]=\"true\"\n        formControlName=\"message\"\n        placeholder=\"Enter your message\"\n      ></ejs-textbox>\n      <div class=\"community-form-actions\">\n        <button ejs-button type=\"submit\" class=\"btn custom-btn addstoreBtn py-2\">Send</button>\n      </div>\n    </form>\n  </ng-template>\n</ejs-dialog>\n" }]
    }], null, { memberGrid: [{
            type: ViewChild,
            args: ["memberGrid"]
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CommunityPage, { className: "CommunityPage", filePath: "src/app/features/community/community.page.ts", lineNumber: 69 }); })();
function eventRows(event) {
    return Array.isArray(event.data)
        ? event.data
        : typeof event.data === "object" && event.data !== null
            ? [event.data]
            : [];
}
function toCommunityRow(row) {
    return {
        ...row,
        community_id: stringValue(row["community_id"] ?? row["id"]),
        name: stringValue(row["name"] ?? row["community_name"] ?? row["display_name"]),
        organization: stringValue(row["organization_name"] ?? row["nonprofit_name"] ?? row["display_name"]),
        ein: stringValue(row["ein"] ?? row["EIN"]),
    };
}
function emailsFromString(value) {
    return value
        .split(";")
        .map((email) => email.trim())
        .filter(Boolean);
}
function validateEmails(control) {
    const value = stringValue(control.value);
    if (!value)
        return null;
    const invalidEmails = emailsFromString(value).filter((email) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
    return invalidEmails.length ? { invalidEmails } : null;
}
function noWhitespace(control) {
    const value = control.value;
    return typeof value === "string" && !value.trim()
        ? { whitespace: true }
        : null;
}
function unique(values) {
    return [...new Set(values.filter(Boolean))];
}
function uniqueRecords(values, idKey) {
    const seen = new Set();
    return values.filter((value) => {
        const id = stringValue(value[idKey]);
        if (!id || seen.has(id))
            return false;
        seen.add(id);
        return true;
    });
}
function stringValue(value) {
    return value === undefined || value === null ? "" : `${value}`.trim();
}
function errorMessage(error, fallback) {
    if (typeof error === "object" && error !== null) {
        const record = error;
        const message = record["message"] ??
            record["error"]?.["message"];
        if (typeof message === "string" && message.trim())
            return message;
    }
    return fallback;
}
