import { CrmGuideComponent } from "./crm-guide.component";
import { PLATFORM_ICONS } from "../../shared/ui/platform-icons";
import { organizationIdFor } from "../../core/auth/auth-session.service";
import { firstValueFrom, finalize, from, switchMap } from "rxjs";
import { AssetDownloadService } from "../../shared/downloads/asset-download.service";
import { DialogModule } from "@syncfusion/ej2-angular-popups";
import { AccountWorkspaceHeaderComponent } from "../../shared/layout/account-workspace-header.component";
import { FilePickerComponent } from "../../shared/ui/file-picker.component";
import { NgFor, NgIf } from "@angular/common";
import { Component, DestroyRef, ViewChild, inject, signal, } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators, } from "@angular/forms";
import { confirmAction } from "../../shared/ui/confirm-action";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { ButtonModule, SwitchModule } from "@syncfusion/ej2-angular-buttons";
import { DatePickerModule, TimePickerModule, } from "@syncfusion/ej2-angular-calendars";
import { DropDownListModule, MultiSelectModule, } from "@syncfusion/ej2-angular-dropdowns";
import { NumericTextBoxModule, TextBoxModule, } from "@syncfusion/ej2-angular-inputs";
import { TabModule, } from "@syncfusion/ej2-angular-navigations";
import { HtmlEditorService, ImageService, LinkService, RichTextEditorModule, ToolbarService, } from "@syncfusion/ej2-angular-richtexteditor";
import { AuthSessionService } from "../../core/auth/auth-session.service";
import { CampaignService } from "../campaign/campaign.service";
import { EventService } from "../event/event.service";
import { RaffleService } from "../raffle/raffle.service";
import { StoreService } from "../store/store.service";
import { AuctionService } from "../auction/auction.service";
import { ResourceCenterService } from "../../core/resource-center/resource-center.service";
import { TabSectionHeadingComponent } from "../../shared/ui/tab-section-heading/tab-section-heading.component";
import { marketingTemplatePayload } from "./marketing-template";
import { sanitizeTemplateBody, templateBodyRequired, } from "./crm-template-body";
import { CrmService, arrayFromApi, crmId, objectFromApi } from "./crm.service";
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-popups";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-calendars";
import * as i4 from "@syncfusion/ej2-angular-dropdowns";
import * as i5 from "@syncfusion/ej2-angular-inputs";
import * as i6 from "@angular/forms";
import * as i7 from "@syncfusion/ej2-angular-richtexteditor";
import * as i8 from "@syncfusion/ej2-angular-navigations";
const _c0 = ["templateBodyEditor"];
const _c1 = a0 => ["/crm/contacts", a0, "text-messages"];
const _c2 = () => ({ "aria-labelledby": "template-body-label", "aria-describedby": "template-body-error" });
const _forTrack0 = ($index, $item) => $item.token;
function CrmEditPage_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "link", 43);
} }
function CrmEditPage_li_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li", 16)(1, "a", 18);
    i0.ɵɵtext(2, "Donor Engagement");
    i0.ɵɵelementEnd()();
} }
function CrmEditPage_div_30_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 44)(1, "div", 45)(2, "div", 46)(3, "a", 47);
    i0.ɵɵtext(4, "Go Back");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "a", 48);
    i0.ɵɵtext(6, "Go To Home Page");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("routerLink", ctx_r0.backRoute());
} }
function CrmEditPage_aside_32_ng_container_1_div_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 55);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r2 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", item_r2.id === "contact" ? "Contacts" : "Communications", " ");
} }
function CrmEditPage_aside_32_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtemplate(1, CrmEditPage_aside_32_ng_container_1_div_1_Template, 2, 1, "div", 52);
    i0.ɵɵelementStart(2, "button", 53);
    i0.ɵɵelement(3, "img", 54);
    i0.ɵɵelementStart(4, "span");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", item_r2.id === "contact" || item_r2.id === "email");
    i0.ɵɵadvance();
    i0.ɵɵclassProp("active", item_r2.id === ctx_r0.editType());
    i0.ɵɵproperty("routerLink", item_r2.route);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", item_r2.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r2.label);
} }
function CrmEditPage_aside_32_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 51);
    i0.ɵɵelement(1, "i", 56);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3, "Text Messages");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(1, _c1, ctx_r0.contactId()));
} }
function CrmEditPage_aside_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "aside", 49);
    i0.ɵɵtemplate(1, CrmEditPage_aside_32_ng_container_1_Template, 6, 6, "ng-container", 50);
    i0.ɵɵconditionalCreate(2, CrmEditPage_aside_32_Conditional_2_Template, 4, 3, "a", 51);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r0.menu);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.contactId() ? 2 : -1);
} }
function CrmEditPage_div_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 57)(1, "h2");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 58);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", ctx_r0.isEdit() ? "Edit" : "Add", " ", ctx_r0.title());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.saveLabel(), " ");
} }
function CrmEditPage_div_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 59)(1, "h2");
    i0.ɵɵtext(2, "Send Email");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "a", 60);
    i0.ɵɵtext(4, "Go Back");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("routerLink", ctx_r0.backRoute());
} }
function CrmEditPage_p_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 61);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("error", ctx_r0.statusType() === "error");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function CrmEditPage_ng_container_40_div_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 63)(1, "label", 64);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-textbox", 72);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const field_r3 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(field_r3.label);
    i0.ɵɵadvance();
    i0.ɵɵproperty("formControlName", field_r3.name)("placeholder", field_r3.label);
    i0.ɵɵcontrol();
} }
function CrmEditPage_ng_container_40_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 9);
    i0.ɵɵtemplate(2, CrmEditPage_ng_container_40_div_2_Template, 4, 3, "div", 62);
    i0.ɵɵelementStart(3, "div", 63)(4, "label", 64);
    i0.ɵɵtext(5, "Date Of Birth");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(6, "ejs-datepicker", 65);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 63)(8, "label", 64);
    i0.ɵɵtext(9, "Contact Type");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(10, "ejs-dropdownlist", 66);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div", 63)(12, "label", 64);
    i0.ɵɵtext(13, "Contact Groups");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(14, "ejs-multiselect", 67);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "div", 68)(16, "div")(17, "label", 64);
    i0.ɵɵtext(18, "Email Opt In");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(19, "ejs-switch", 69);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "div")(21, "label", 64);
    i0.ɵɵtext(22, "Phone Opt In");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(23, "ejs-switch", 70);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "div")(25, "label", 64);
    i0.ɵɵtext(26, "Mail Opt In");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(27, "ejs-switch", 71);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r0.contactFields);
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r0.contactTypes);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r0.groupOptions())("fields", ctx_r0.optionFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(5);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
} }
function CrmEditPage_ng_container_41_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 9)(2, "div", 63)(3, "label", 64);
    i0.ɵɵtext(4, "Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(5, "ejs-textbox", 73);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 63)(7, "label", 64);
    i0.ɵɵtext(8, "Type");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(9, "ejs-dropdownlist", 74);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "div", 75)(11, "label", 64);
    i0.ɵɵtext(12, "Description");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(13, "ejs-textbox", 76);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "div", 75)(15, "label", 64);
    i0.ɵɵtext(16, "Contacts");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(17, "ejs-multiselect", 77);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r0.groupTypes);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r0.contactOptions())("fields", ctx_r0.optionFields);
    i0.ɵɵcontrol();
} }
function CrmEditPage_ng_container_42_div_6_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 63)(1, "label", 64);
    i0.ɵɵtext(2, "Document");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 81);
    i0.ɵɵlistener("click", function CrmEditPage_ng_container_42_div_6_Template_div_click_3_listener() { i0.ɵɵrestoreView(_r4); const fileInput_r5 = i0.ɵɵreference(8); return i0.ɵɵresetView(fileInput_r5.click()); })("keydown.enter", function CrmEditPage_ng_container_42_div_6_Template_div_keydown_enter_3_listener() { i0.ɵɵrestoreView(_r4); const fileInput_r5 = i0.ɵɵreference(8); return i0.ɵɵresetView(fileInput_r5.click()); });
    i0.ɵɵelement(4, "span", 82);
    i0.ɵɵelementStart(5, "span");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "app-file-picker", 83, 0);
    i0.ɵɵlistener("selected", function CrmEditPage_ng_container_42_div_6_Template_app_file_picker_selected_7_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectFile($event)); });
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r0.selectedFileName() || "Upload document or Drag document here");
} }
function CrmEditPage_ng_container_42_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 9)(2, "div", 63)(3, "label", 64);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(5, "ejs-textbox", 78);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(6, CrmEditPage_ng_container_42_div_6_Template, 9, 1, "div", 79);
    i0.ɵɵelementStart(7, "div", 75)(8, "label", 64);
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(10, "ejs-textbox", 80);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.editType() === "note" ? "Title" : "Name");
    i0.ɵɵadvance();
    i0.ɵɵproperty("placeholder", ctx_r0.editType() === "note" ? "Note title" : "Document name");
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.editType() === "document");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.editType() === "note" ? "Note" : "Description");
    i0.ɵɵadvance();
    i0.ɵɵproperty("multiline", true)("placeholder", ctx_r0.editType() === "note" ? "Your note" : "Your document description");
    i0.ɵɵcontrol();
} }
function CrmEditPage_ng_container_43_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 9)(2, "div", 63)(3, "label", 64);
    i0.ɵɵtext(4, "Campaign Association");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(5, "ejs-dropdownlist", 84);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 63)(7, "label", 64);
    i0.ɵɵtext(8, "Date");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(9, "ejs-datepicker", 85);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "div", 63)(11, "label", 64);
    i0.ɵɵtext(12, "Pledge Amount");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(13, "ejs-numerictextbox", 86);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "div", 63)(15, "label", 64);
    i0.ɵɵtext(16, "Donation Received");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(17, "ejs-numerictextbox", 87);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("dataSource", ctx_r0.campaignOptions())("fields", ctx_r0.optionFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("min", 0);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("min", 0);
    i0.ɵɵcontrol();
} }
function CrmEditPage_ng_container_44_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 9)(2, "div", 63)(3, "label", 64);
    i0.ɵɵtext(4, "From Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(5, "ejs-textbox", 88);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 63)(7, "label", 64);
    i0.ɵɵtext(8, "Email");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(9, "ejs-textbox", 89);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    i0.ɵɵadvance(5);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
} }
function CrmEditPage_ng_container_45_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label", 101);
    i0.ɵɵtext(1, "Start from a template");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "ejs-dropdownlist", 102);
    i0.ɵɵlistener("change", function CrmEditPage_ng_container_45_Conditional_1_Template_ejs_dropdownlist_change_2_listener($event) { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectInheritedTemplate($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4, " Choosing a template replaces the message and actions but keeps your new template name. ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r0.templateOptions())("fields", ctx_r0.inheritedTemplateFields)("allowFiltering", true);
} }
function CrmEditPage_ng_container_45_Conditional_27_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 106);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.resourceLoadError());
} }
function CrmEditPage_ng_container_45_Conditional_27_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "p", 105);
    i0.ɵɵtext(3, " Newsletter links: [RESOURCE_URL] and [RESOURCE_PDF_URL]. These tokens can be used in the uploaded HTML. ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" Linked resource: ", ctx_r0.form.controls.resource_id.value, " ");
} }
function CrmEditPage_ng_container_45_Conditional_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 75)(1, "label", 103);
    i0.ɵɵtext(2, "Resource Center newsletter");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-dropdownlist", 104);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(4, "p", 105);
    i0.ɵɵtext(5, " Uses the published HTML from Resource Center when sending. Clear the selection to use the email body. ");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(6, CrmEditPage_ng_container_45_Conditional_27_Conditional_6_Template, 2, 1, "p", 106);
    i0.ɵɵconditionalCreate(7, CrmEditPage_ng_container_45_Conditional_27_Conditional_7_Template, 4, 1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.resourceOptions())("fields", ctx_r0.resourceFields)("allowFiltering", true)("showClearButton", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r0.resourceLoadError() ? 6 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.form.controls.resource_id.value ? 7 : -1);
} }
function CrmEditPage_ng_container_45_div_28_small_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 110);
    i0.ɵɵtext(1, " Body is required. Enter message text or a template token. ");
    i0.ɵɵelementEnd();
} }
function CrmEditPage_ng_container_45_div_28_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 75)(1, "label", 107);
    i0.ɵɵtext(2, "Body");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ejs-richtexteditor", 108, 1);
    i0.ɵɵlistener("actionBegin", function CrmEditPage_ng_container_45_div_28_Template_ejs_richtexteditor_actionBegin_3_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.onTemplateEditorAction($event)); })("drop", function CrmEditPage_ng_container_45_div_28_Template_ejs_richtexteditor_drop_3_listener($event) { return $event.preventDefault(); })("dragstart", function CrmEditPage_ng_container_45_div_28_Template_ejs_richtexteditor_dragstart_3_listener($event) { return $event.preventDefault(); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵtemplate(5, CrmEditPage_ng_container_45_div_28_small_5_Template, 2, 0, "small", 109);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("height", 500)("toolbarSettings", ctx_r0.templateToolbar)("enableHtmlSanitizer", true)("enableHtmlEncode", false)("htmlAttributes", i0.ɵɵpureFunction0(6, _c2));
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.form.controls.body.invalid && (ctx_r0.form.controls.body.touched || ctx_r0.form.controls.body.dirty));
} }
function CrmEditPage_ng_container_45_Conditional_29_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 112);
    i0.ɵɵtext(1, "Reading flyer image\u2026");
    i0.ɵɵelementEnd();
} }
function CrmEditPage_ng_container_45_Conditional_29_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 106);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.flyerImageError());
} }
function CrmEditPage_ng_container_45_Conditional_29_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelement(0, "img", 113);
    i0.ɵɵelementStart(1, "button", 114);
    i0.ɵɵlistener("click", function CrmEditPage_ng_container_45_Conditional_29_Conditional_7_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r10); i0.ɵɵnextContext(); const flyerPicker_r11 = i0.ɵɵreference(4); const ctx_r0 = i0.ɵɵnextContext(2); ctx_r0.resetFlyerImage(); return i0.ɵɵresetView(flyerPicker_r11.clear()); });
    i0.ɵɵtext(2, " Reset image selection ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("src", ctx_r0.flyerImageUrl(), i0.ɵɵsanitizeUrl);
} }
function CrmEditPage_ng_container_45_Conditional_29_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 100)(1, "label", 64);
    i0.ɵɵtext(2, "Flyer Image");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "app-file-picker", 111, 2);
    i0.ɵɵlistener("selected", function CrmEditPage_ng_container_45_Conditional_29_Template_app_file_picker_selected_3_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectFlyerImage($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(5, CrmEditPage_ng_container_45_Conditional_29_Conditional_5_Template, 2, 0, "p", 112);
    i0.ɵɵconditionalCreate(6, CrmEditPage_ng_container_45_Conditional_29_Conditional_6_Template, 2, 1, "p", 106);
    i0.ɵɵconditionalCreate(7, CrmEditPage_ng_container_45_Conditional_29_Conditional_7_Template, 3, 1);
    i0.ɵɵelementStart(8, "p");
    i0.ɵɵtext(9, " Choose an image to add or replace the flyer. Reset restores the saved image, if any. ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(5);
    i0.ɵɵconditional(ctx_r0.flyerImageLoading() ? 5 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.flyerImageError() ? 6 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.flyerImageUrl() ? 7 : -1);
} }
function CrmEditPage_ng_container_45_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵconditionalCreate(1, CrmEditPage_ng_container_45_Conditional_1_Template, 5, 3);
    i0.ɵɵelementStart(2, "button", 90);
    i0.ɵɵlistener("click", function CrmEditPage_ng_container_45_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r6); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.viewTemplateTokens()); });
    i0.ɵɵtext(3, " View Tokens ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 91);
    i0.ɵɵlistener("click", function CrmEditPage_ng_container_45_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r6); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.previewTemplate()); });
    i0.ɵɵtext(5, " Preview Email ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 9)(7, "div", 63)(8, "label", 64);
    i0.ɵɵtext(9, "Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(10, "ejs-textbox", 92);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div", 63)(12, "label", 64);
    i0.ɵɵtext(13, "Type");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(14, "ejs-dropdownlist", 93);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "div", 75)(16, "label", 64);
    i0.ɵɵtext(17, "Subject");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(18, "ejs-textbox", 94);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "div", 75)(20, "label", 95);
    i0.ɵɵtext(21, "Description");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(22, "ejs-textbox", 96);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "div", 63)(24, "label", 97);
    i0.ɵɵtext(25, "Email purpose");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(26, "ejs-dropdownlist", 98);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(27, CrmEditPage_ng_container_45_Conditional_27_Template, 8, 6, "div", 75);
    i0.ɵɵtemplate(28, CrmEditPage_ng_container_45_div_28_Template, 6, 7, "div", 99);
    i0.ɵɵconditionalCreate(29, CrmEditPage_ng_container_45_Conditional_29_Template, 10, 3, "div", 100);
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵconditional(!ctx_r0.isEdit() ? 1 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r0.templatePreviewLoading());
    i0.ɵɵadvance(6);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r0.templateTypes);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("dataSource", ctx_r0.emailTypes);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.form.controls.email_type.value === "marketing" ? 27 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.form.controls.template_type.value !== "flyer" && (!ctx_r0.form.controls.resource_id.value || ctx_r0.form.controls.email_type.value !== "marketing"));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.form.controls.template_type.value === "flyer" ? 29 : -1);
} }
function CrmEditPage_Conditional_46_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 106);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.templateActionsError());
} }
function CrmEditPage_Conditional_46_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, " Trackable Actions are available with a paid subscription. ");
    i0.ɵɵelementEnd();
} }
function CrmEditPage_Conditional_46_For_16_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r14 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Action Type");
    i0.ɵɵelementStart(2, "ejs-dropdownlist", 122);
    i0.ɵɵlistener("change", function CrmEditPage_Conditional_46_For_16_Conditional_3_Template_ejs_dropdownlist_change_2_listener($event) { i0.ɵɵrestoreView(_r14); const ɵ$index_469_r15 = i0.ɵɵnextContext().$index; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectTemplateAction(ɵ$index_469_r15, $event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r0.templateActionOptions())("fields", ctx_r0.templateActionFields);
    i0.ɵɵcontrol();
} }
function CrmEditPage_Conditional_46_For_16_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Name");
    i0.ɵɵelement(2, "ejs-textbox", 73);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵcontrol();
} }
function CrmEditPage_Conditional_46_For_16_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Tag Line");
    i0.ɵɵelement(2, "ejs-textbox", 76);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("multiline", true);
    i0.ɵɵcontrol();
} }
function CrmEditPage_Conditional_46_For_16_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 120);
    i0.ɵɵtext(1, " Complete all required fields for this action. ");
    i0.ɵɵelementEnd();
} }
function CrmEditPage_Conditional_46_For_16_Template(rf, ctx) { if (rf & 1) {
    const _r13 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "fieldset", 117)(1, "legend");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(3, CrmEditPage_Conditional_46_For_16_Conditional_3_Template, 3, 2, "label")(4, CrmEditPage_Conditional_46_For_16_Conditional_4_Template, 3, 0, "label");
    i0.ɵɵconditionalCreate(5, CrmEditPage_Conditional_46_For_16_Conditional_5_Template, 3, 1, "label");
    i0.ɵɵelementStart(6, "label");
    i0.ɵɵtext(7, "Button Text");
    i0.ɵɵelement(8, "ejs-textbox", 118);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "label");
    i0.ɵɵtext(10, "Button URL");
    i0.ɵɵelement(11, "ejs-textbox", 119);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(12, CrmEditPage_Conditional_46_For_16_Conditional_12_Template, 2, 0, "p", 120);
    i0.ɵɵelementStart(13, "button", 121);
    i0.ɵɵlistener("click", function CrmEditPage_Conditional_46_For_16_Template_button_click_13_listener() { const ɵ$index_469_r15 = i0.ɵɵrestoreView(_r13).$index; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.removeTemplateAction(ɵ$index_469_r15)); });
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const action_r16 = ctx.$implicit;
    const ɵ$index_469_r15 = ctx.$index;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("formGroup", action_r16);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Action ", ɵ$index_469_r15 + 1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(action_r16.controls.trackable.value ? 3 : 4);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r0.form.controls.template_type.value !== "flyer" ? 5 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("readonly", action_r16.controls.trackable.value);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(action_r16.invalid && action_r16.touched ? 12 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" Remove Action ", ɵ$index_469_r15 + 1, " ");
} }
function CrmEditPage_Conditional_46_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 39)(1, "h2");
    i0.ɵɵtext(2, "Call To Action");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4, " Append up to three actions to the end of your email. Links are disabled in Preview Mode. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "label");
    i0.ɵɵtext(6, "Header");
    i0.ɵɵelement(7, "ejs-textbox", 115);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(8, CrmEditPage_Conditional_46_Conditional_8_Template, 2, 1, "p", 106);
    i0.ɵɵelementStart(9, "div", 116)(10, "button", 91);
    i0.ɵɵlistener("click", function CrmEditPage_Conditional_46_Template_button_click_10_listener() { i0.ɵɵrestoreView(_r12); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.addTemplateAction(true)); });
    i0.ɵɵtext(11, " Add Trackable Action ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "button", 91);
    i0.ɵɵlistener("click", function CrmEditPage_Conditional_46_Template_button_click_12_listener() { i0.ɵɵrestoreView(_r12); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.addTemplateAction(false)); });
    i0.ɵɵtext(13, " Add Call-To-Action ");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(14, CrmEditPage_Conditional_46_Conditional_14_Template, 2, 0, "p");
    i0.ɵɵrepeaterCreate(15, CrmEditPage_Conditional_46_For_16_Template, 15, 7, "fieldset", 117, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("formGroup", ctx_r0.callToActionForm);
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("readonly", ctx_r0.form.controls.template_type.value === "flyer");
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.templateActionsError() ? 8 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", !ctx_r0.canAddTrackableAction() || ctx_r0.callToActionForm.controls.actions.length >= 3);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.callToActionForm.controls.actions.length >= 3);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(!ctx_r0.canAddTrackableAction() ? 14 : -1);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.callToActionForm.controls.actions.controls);
} }
function CrmEditPage_ng_container_47_ng_template_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 134);
    i0.ɵɵtext(1, "One Time");
    i0.ɵɵelementEnd();
} }
function CrmEditPage_ng_container_47_ng_template_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 135);
    i0.ɵɵtext(1, "Schedule");
    i0.ɵɵelementEnd();
} }
function CrmEditPage_ng_container_47_ng_template_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 135);
    i0.ɵɵtext(1, "Trigger");
    i0.ɵɵelementEnd();
} }
function CrmEditPage_ng_container_47_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "ejs-multiselect", 127);
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("dataSource", ctx_r0.sendableEmailTemplates())("fields", ctx_r0.optionFields);
    i0.ɵɵcontrol();
} }
function CrmEditPage_ng_container_47_Conditional_19_Template(rf, ctx) { if (rf & 1) {
    const _r18 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dropdownlist", 136);
    i0.ɵɵlistener("change", function CrmEditPage_ng_container_47_Conditional_19_Template_ejs_dropdownlist_change_0_listener() { i0.ɵɵrestoreView(_r18); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.selectEmailTemplate()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("dataSource", ctx_r0.sendableEmailTemplates())("fields", ctx_r0.optionFields);
    i0.ɵɵcontrol();
} }
function CrmEditPage_ng_container_47_div_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 63)(1, "label", 64);
    i0.ɵɵtext(2, "Description");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-textbox", 137);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("multiline", true)("readonly", true);
    i0.ɵɵcontrol();
} }
function CrmEditPage_ng_container_47_div_25_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "ejs-multiselect", 139);
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("dataSource", ctx_r0.emailGroupOptions())("fields", ctx_r0.optionFields);
    i0.ɵɵcontrol();
} }
function CrmEditPage_ng_container_47_div_25_Template(rf, ctx) { if (rf & 1) {
    const _r19 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 63)(1, "label", 64);
    i0.ɵɵtext(2, "To");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ejs-dropdownlist", 138);
    i0.ɵɵlistener("change", function CrmEditPage_ng_container_47_div_25_Template_ejs_dropdownlist_change_3_listener() { i0.ɵɵrestoreView(_r19); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.loadEmailGroups()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(4, CrmEditPage_ng_container_47_div_25_Conditional_4_Template, 1, 2, "ejs-multiselect", 139);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.emailRecipientTypes)("fields", ctx_r0.optionFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.form.controls.email_group_type.value !== "all" ? 4 : -1);
} }
function CrmEditPage_ng_container_47_Conditional_26_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, " No active channel events are available for this template. ");
    i0.ɵɵelementEnd();
} }
function CrmEditPage_ng_container_47_Conditional_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 75)(1, "label", 64);
    i0.ɵɵtext(2, "Running Channel Event");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-dropdownlist", 140);
    i0.ɵɵcontrolCreate();
    i0.ɵɵconditionalCreate(4, CrmEditPage_ng_container_47_Conditional_26_Conditional_4_Template, 2, 0, "p");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r0.emailEventOptions())("fields", ctx_r0.optionFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(!ctx_r0.emailEventOptions().length ? 4 : -1);
} }
function CrmEditPage_ng_container_47_div_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 63)(1, "label", 64);
    i0.ɵɵtext(2, "Schedule Date");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-datepicker", 141);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵcontrol();
} }
function CrmEditPage_ng_container_47_Conditional_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, " Emails are scheduled by date. The API does not support a specific send time. ");
    i0.ɵɵelementEnd();
} }
function CrmEditPage_ng_container_47_Conditional_29_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, " Scheduling and data-driven emails require a paid subscription. ");
    i0.ɵɵelementEnd();
} }
function CrmEditPage_ng_container_47_Conditional_30_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 106);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.emailLookupError());
} }
function CrmEditPage_ng_container_47_button_36_Template(rf, ctx) { if (rf & 1) {
    const _r20 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 142);
    i0.ɵɵlistener("click", function CrmEditPage_ng_container_47_button_36_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r20); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.previewEmail()); });
    i0.ɵɵtext(1, " Preview Email ");
    i0.ɵɵelementEnd();
} }
function CrmEditPage_ng_container_47_Template(rf, ctx) { if (rf & 1) {
    const _r17 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "ejs-tab", 123);
    i0.ɵɵlistener("selected", function CrmEditPage_ng_container_47_Template_ejs_tab_selected_1_listener($event) { i0.ɵɵrestoreView(_r17); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.selectEmailMode($event)); });
    i0.ɵɵelementStart(2, "e-tabitems")(3, "e-tabitem", 124);
    i0.ɵɵtemplate(4, CrmEditPage_ng_container_47_ng_template_4_Template, 2, 0, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "e-tabitem", 124);
    i0.ɵɵtemplate(7, CrmEditPage_ng_container_47_ng_template_7_Template, 2, 0, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "e-tabitem", 124);
    i0.ɵɵtemplate(10, CrmEditPage_ng_container_47_ng_template_10_Template, 2, 0, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(12, "div", 125);
    i0.ɵɵelement(13, "app-tab-section-heading", 126);
    i0.ɵɵelementStart(14, "div", 9)(15, "div", 63)(16, "label", 64);
    i0.ɵɵtext(17, "Template");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(18, CrmEditPage_ng_container_47_Conditional_18_Template, 1, 2, "ejs-multiselect", 127)(19, CrmEditPage_ng_container_47_Conditional_19_Template, 1, 2, "ejs-dropdownlist", 128);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "div", 63)(21, "label", 64);
    i0.ɵɵtext(22, "From");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(23, "ejs-dropdownlist", 129);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(24, CrmEditPage_ng_container_47_div_24_Template, 4, 2, "div", 79)(25, CrmEditPage_ng_container_47_div_25_Template, 5, 3, "div", 79);
    i0.ɵɵconditionalCreate(26, CrmEditPage_ng_container_47_Conditional_26_Template, 5, 3, "div", 75);
    i0.ɵɵtemplate(27, CrmEditPage_ng_container_47_div_27_Template, 4, 0, "div", 79);
    i0.ɵɵconditionalCreate(28, CrmEditPage_ng_container_47_Conditional_28_Template, 2, 0, "p");
    i0.ɵɵconditionalCreate(29, CrmEditPage_ng_container_47_Conditional_29_Template, 2, 0, "p");
    i0.ɵɵconditionalCreate(30, CrmEditPage_ng_container_47_Conditional_30_Template, 2, 1, "p", 106);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(31, "div", 130)(32, "button", 131);
    i0.ɵɵtext(33);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "a", 132);
    i0.ɵɵtext(35, "Cancel");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(36, CrmEditPage_ng_container_47_button_36_Template, 2, 0, "button", 133);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("selectedItem", ctx_r0.emailMode());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.isEdit() && ctx_r0.emailMode() !== 0);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r0.isEdit() && ctx_r0.emailMode() !== 1);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r0.isEdit() && ctx_r0.emailMode() !== 2);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("title", ctx_r0.emailMode() === 0 ? "One-Time Email" : ctx_r0.emailMode() === 1 ? "Scheduled Email" : "Triggered Email");
    i0.ɵɵadvance(5);
    i0.ɵɵconditional(ctx_r0.emailMode() === 2 ? 18 : 19);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("dataSource", ctx_r0.verifiedEmailSenders())("fields", ctx_r0.optionFields);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.emailMode() !== 2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.emailMode() !== 2);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.emailHasEventSelection() ? 26 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.emailMode() === 1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.emailMode() === 1 ? 28 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.emailMode() !== 0 ? 29 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.emailLookupError() ? 30 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.emailMode() === 0 ? "Send" : ctx_r0.emailMode() === 1 ? "Schedule" : "Save Trigger", " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", ctx_r0.backRoute());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.emailMode() !== 2);
} }
function CrmEditPage_div_48_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 143)(1, "button", 144);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "a", 145);
    i0.ɵɵtext(4, "Cancel");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.saveLabel(), " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", ctx_r0.backRoute());
} }
function CrmEditPage_Conditional_49_ng_template_1_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 112);
    i0.ɵɵtext(1, "Loading token definitions\u2026");
    i0.ɵɵelementEnd();
} }
function CrmEditPage_Conditional_49_ng_template_1_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 106);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.tokenError());
} }
function CrmEditPage_Conditional_49_ng_template_1_For_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li")(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const entry_r22 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(entry_r22.token);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", entry_r22.definition);
} }
function CrmEditPage_Conditional_49_ng_template_1_ForEmpty_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵtext(1, "This template has no defined tokens.");
    i0.ɵɵelementEnd();
} }
function CrmEditPage_Conditional_49_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, CrmEditPage_Conditional_49_ng_template_1_Conditional_0_Template, 2, 0, "p", 112);
    i0.ɵɵconditionalCreate(1, CrmEditPage_Conditional_49_ng_template_1_Conditional_1_Template, 2, 1, "p", 106);
    i0.ɵɵelementStart(2, "ul");
    i0.ɵɵrepeaterCreate(3, CrmEditPage_Conditional_49_ng_template_1_For_4_Template, 4, 2, "li", null, _forTrack0, false, CrmEditPage_Conditional_49_ng_template_1_ForEmpty_5_Template, 2, 0, "li");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵconditional(ctx_r0.tokenLoading() ? 0 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.tokenError() ? 1 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.tokenDefinitions());
} }
function CrmEditPage_Conditional_49_Template(rf, ctx) { if (rf & 1) {
    const _r21 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 146);
    i0.ɵɵlistener("close", function CrmEditPage_Conditional_49_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r21); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.closeTemplateTokens()); });
    i0.ɵɵtemplate(1, CrmEditPage_Conditional_49_ng_template_1_Template, 6, 3, "ng-template", null, 4, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("visible", true)("isModal", true)("showCloseIcon", true);
} }
function CrmEditPage_Conditional_50_ng_template_1_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 112);
    i0.ɵɵtext(1, "Loading email preview\u2026");
    i0.ɵɵelementEnd();
} }
function CrmEditPage_Conditional_50_ng_template_1_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 106);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.templatePreviewError());
} }
function CrmEditPage_Conditional_50_ng_template_1_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "iframe", 148);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("srcdoc", ctx_r0.templatePreviewHtml(), i0.ɵɵsanitizeHtml);
} }
function CrmEditPage_Conditional_50_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Action links are disabled in Preview Mode. No email is sent.");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(2, CrmEditPage_Conditional_50_ng_template_1_Conditional_2_Template, 2, 0, "p", 112);
    i0.ɵɵconditionalCreate(3, CrmEditPage_Conditional_50_ng_template_1_Conditional_3_Template, 2, 1, "p", 106);
    i0.ɵɵconditionalCreate(4, CrmEditPage_Conditional_50_ng_template_1_Conditional_4_Template, 1, 1, "iframe", 148);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r0.templatePreviewLoading() ? 2 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.templatePreviewError() ? 3 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.templatePreviewHtml() ? 4 : -1);
} }
function CrmEditPage_Conditional_50_Template(rf, ctx) { if (rf & 1) {
    const _r23 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-dialog", 147);
    i0.ɵɵlistener("close", function CrmEditPage_Conditional_50_Template_ejs_dialog_close_0_listener() { i0.ɵɵrestoreView(_r23); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.closeTemplatePreview()); });
    i0.ɵɵtemplate(1, CrmEditPage_Conditional_50_ng_template_1_Template, 5, 3, "ng-template", null, 4, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("visible", true)("isModal", true)("showCloseIcon", true);
} }
export class CrmEditPage {
    destroyRef = inject(DestroyRef);
    templateBodyEditor;
    templateToolbar = {
        items: [
            "Bold",
            "Italic",
            "Underline",
            "StrikeThrough",
            "|",
            "FontName",
            "FontSize",
            "FontColor",
            "BackgroundColor",
            "|",
            "SubScript",
            "SuperScript",
            "|",
            "LowerCase",
            "UpperCase",
            "|",
            "Formats",
            "Alignments",
            "|",
            "OrderedList",
            "UnorderedList",
            "|",
            "Indent",
            "Outdent",
            "|",
            "CreateLink",
            "|",
            "ClearFormat",
            "|",
            "Undo",
            "Redo",
        ],
    };
    fb = inject(FormBuilder);
    route = inject(ActivatedRoute);
    router = inject(Router);
    sessions = inject(AuthSessionService);
    crm = inject(CrmService);
    campaigns = inject(CampaignService);
    events = inject(EventService);
    raffles = inject(RaffleService);
    stores = inject(StoreService);
    auctions = inject(AuctionService);
    emailOrganizationId = "";
    emailActorId = "";
    emailGroupRequest;
    emailEventRequest;
    savedTriggers = {};
    emailTriggersLoaded = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "emailTriggersLoaded" }] : /* istanbul ignore next */ []));
    emailGroupOptions = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "emailGroupOptions" }] : /* istanbul ignore next */ []));
    emailEventOptions = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "emailEventOptions" }] : /* istanbul ignore next */ []));
    emailLookupError = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "emailLookupError" }] : /* istanbul ignore next */ []));
    emailRecipientTypes = [
        { id: "all", name: "All Contacts" },
        { id: "managed", name: "Managed Group" },
        { id: "segmented", name: "Segmented Group" },
    ];
    resources = inject(ResourceCenterService);
    assets = inject(AssetDownloadService);
    resourceOptions = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "resourceOptions" }] : /* istanbul ignore next */ []));
    resourceLoadError = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "resourceLoadError" }] : /* istanbul ignore next */ []));
    resourceFields = { text: "title", value: "id" };
    emailTypes = [
        "marketing",
        "schedule",
        "trigger",
        "ad-hoc",
        "outreach-schedule",
        "platform",
        "selection",
    ];
    editType = signal("contact", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editType" }] : /* istanbul ignore next */ []));
    emailMode = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "emailMode" }] : /* istanbul ignore next */ []));
    statusMessage = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal("info", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    groupOptions = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "groupOptions" }] : /* istanbul ignore next */ []));
    contactOptions = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "contactOptions" }] : /* istanbul ignore next */ []));
    campaignOptions = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "campaignOptions" }] : /* istanbul ignore next */ []));
    fromEmailOptions = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "fromEmailOptions" }] : /* istanbul ignore next */ []));
    templateOptions = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "templateOptions" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    templatePreviewVisible = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "templatePreviewVisible" }] : /* istanbul ignore next */ []));
    templatePreviewLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "templatePreviewLoading" }] : /* istanbul ignore next */ []));
    templatePreviewHtml = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "templatePreviewHtml" }] : /* istanbul ignore next */ []));
    templatePreviewError = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "templatePreviewError" }] : /* istanbul ignore next */ []));
    previewRequest;
    loadedTemplate = {};
    flyerImageUrl = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "flyerImageUrl" }] : /* istanbul ignore next */ []));
    flyerImageLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "flyerImageLoading" }] : /* istanbul ignore next */ []));
    flyerImageError = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "flyerImageError" }] : /* istanbul ignore next */ []));
    flyerImageData = "";
    flyerReader;
    templateActionOptions = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "templateActionOptions" }] : /* istanbul ignore next */ []));
    templateActionsError = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "templateActionsError" }] : /* istanbul ignore next */ []));
    templateActionFields = { text: "name", value: "action_id" };
    callToActionForm = new FormGroup({
        title: new FormControl("", { nonNullable: true }),
        actions: new FormArray([]),
    });
    previousGroupIds = [];
    contactGroupsLoaded = false;
    selectedDocument;
    selectedFileName = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedFileName" }] : /* istanbul ignore next */ []));
    optionFields = { text: "name", value: "id" };
    contactTypes = [
        "Donor",
        "Prospect",
        "Volunteer",
        "Sponsor",
        "Other",
    ];
    groupTypes = ["Static", "Dynamic", "Imported", "Segmentation"];
    templateTypes = [
        "custom",
        "marketing",
        "flyer",
        "outreach",
        "default",
    ];
    inheritedTemplateFields = {
        text: "name",
        value: "id",
        groupBy: "template_group",
    };
    tokenDialogVisible = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "tokenDialogVisible" }] : /* istanbul ignore next */ []));
    tokenLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "tokenLoading" }] : /* istanbul ignore next */ []));
    tokenError = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "tokenError" }] : /* istanbul ignore next */ []));
    tokenDefinitions = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "tokenDefinitions" }] : /* istanbul ignore next */ []));
    tokenRequest;
    contactFields = [
        { name: "first_name", label: "First Name" },
        { name: "last_name", label: "Last Name" },
        { name: "email", label: "Email" },
        { name: "phone", label: "Phone" },
        { name: "social_handle", label: "Social Handle" },
        { name: "address", label: "Address" },
        { name: "address2", label: "Address 2" },
        { name: "city", label: "City" },
        { name: "state", label: "State" },
        { name: "country", label: "Country" },
        { name: "postalcode", label: "Postal Code" },
        { name: "gender", label: "Gender" },
        { name: "marritalstatus", label: "Marital Status" },
        { name: "contactowner", label: "Contact Owner" },
        { name: "preferredcontact", label: "Preferred Contact Method" },
    ];
    menu = [
        {
            id: "contact",
            label: "Contacts",
            route: "/crm/contacts",
            icon: PLATFORM_ICONS.contacts,
        },
        {
            id: "group",
            label: "Contact Groups",
            route: "/crm/contact-groups",
            icon: PLATFORM_ICONS.contactGroups,
        },
        {
            id: "email",
            label: "Email Marketing",
            route: "/crm/email-marketing",
            icon: PLATFORM_ICONS.emailMarketing,
        },
        {
            id: "template",
            label: "Email Templates",
            route: "/crm/email-templates",
            icon: PLATFORM_ICONS.emailTemplates,
        },
    ];
    form = this.fb.group({
        first_name: [""],
        last_name: [""],
        email: [""],
        phone: [""],
        social_handle: ["", Validators.pattern(/^@\S+$/)],
        address: [""],
        address2: [""],
        city: [""],
        state: [""],
        country: [""],
        postalcode: [""],
        dob: [null],
        gender: [""],
        marritalstatus: [""],
        contacttype: [""],
        contactowner: [""],
        contactgroup: [[]],
        preferredcontact: [""],
        emailoptin: [true],
        phoneoptin: [true],
        mailoptin: [true],
        name: [""],
        group_type: ["Static"],
        contacts: [[]],
        title: [""],
        description: [""],
        campaign_id: [""],
        due_date: [null],
        pledge_amount: [0],
        donation_amount: [0],
        from_name: [""],
        from_email_address: [""],
        template_type: ["custom"],
        email_type: ["marketing"],
        resource_id: [""],
        template_type_id: [""],
        tokens: [""],
        subject: [""],
        body: [""],
        from_email_address_id: [""],
        email_template_id: [""],
        email_group_type: ["managed"],
        email_event_id: [""],
        email_trigger_template_ids: [[]],
        contact_group_ids: [[]],
        notify_date: [null],
        notify_time: [null],
    });
    ngOnInit() {
        this.destroyRef.onDestroy(() => {
            this.previewRequest?.unsubscribe();
            this.flyerReader?.abort();
            this.tokenRequest?.unsubscribe();
        });
        const type = this.route.snapshot.data["editType"];
        if (isCrmEditType(type))
            this.editType.set(type);
        if (this.editType() === "contact") {
            for (const key of ["first_name", "last_name"]) {
                this.form.controls[key].setValidators([
                    Validators.required,
                    Validators.pattern(/\S/),
                ]);
                this.form.controls[key].updateValueAndValidity();
            }
            this.form.controls.email.setValidators([
                Validators.required,
                Validators.email,
            ]);
            this.form.controls.email.updateValueAndValidity();
        }
        if (this.editType() === "email") {
            this.emailOrganizationId = this.organizationId();
            this.emailActorId = this.sessions.session()?.accountId || "";
            const emailType = this.route.snapshot.paramMap.get("type");
            this.emailMode.set(emailType === "trigger" ? 2 : emailType === "schedule" ? 1 : 0);
            this.loadEmailGroups();
            this.crm
                .getEmailTriggers(this.emailOrganizationId)
                .pipe(takeUntilDestroyed(this.destroyRef))
                .subscribe({
                next: (response) => {
                    if (this.organizationId() !== this.emailOrganizationId)
                        return;
                    this.savedTriggers =
                        objectFromApi(response);
                    this.emailTriggersLoaded.set(true);
                    this.restoreEmailTriggers();
                },
                error: () => this.emailLookupError.set("Unable to load email triggers. Reload before changing triggers."),
            });
        }
        if (this.editType() === "template") {
            const organizationId = this.organizationId();
            if (organizationId)
                this.crm
                    .getEmailTemplateActions(organizationId)
                    .pipe(takeUntilDestroyed(this.destroyRef))
                    .subscribe({
                    next: (response) => {
                        if (this.organizationId() === organizationId)
                            this.templateActionOptions.set(arrayFromApi(response, "actions"));
                    },
                    error: () => this.templateActionsError.set("Unable to load trackable actions. Reload before adding one."),
                });
            for (const key of ["name", "subject", "description"]) {
                this.form.controls[key].setValidators([
                    Validators.required,
                    Validators.pattern(/\S/),
                ]);
                this.form.controls[key].updateValueAndValidity();
            }
            this.form.controls.body.setValidators(templateBodyRequired);
            this.form.controls.body.updateValueAndValidity();
            for (const key of [
                "email_type",
                "resource_id",
                "template_type",
            ]) {
                this.form.controls[key].valueChanges
                    .pipe(takeUntilDestroyed(this.destroyRef))
                    .subscribe(() => {
                    for (const action of this.callToActionForm.controls.actions
                        .controls) {
                        action.controls.description.setValidators(this.form.controls.template_type.value === "flyer"
                            ? []
                            : [Validators.required, Validators.pattern(/\S/)]);
                        action.controls.description.updateValueAndValidity({
                            emitEvent: false,
                        });
                    }
                    this.form.controls.body.updateValueAndValidity({
                        emitEvent: false,
                    });
                });
            }
            this.resources.getContentItems().subscribe({
                next: (items) => this.resourceOptions.set(items.filter((item) => Boolean(item.htmlUrl))),
                error: () => this.resourceLoadError.set("Unable to load published resources. Reload this page to try again."),
            });
        }
        this.loadLookups();
        this.loadRecord();
        if (this.editType() === "contact" && this.primaryId())
            this.crm
                .getContactGroups(this.organizationId(), this.primaryId())
                .subscribe({
                next: (r) => {
                    this.previousGroupIds = arrayFromApi(r, "groups", "contact_groups", "contactgroups")
                        .map((g) => crmId(g, "contact_group_id", "id"))
                        .filter(Boolean);
                    this.contactGroupsLoaded = true;
                    this.form.controls.contactgroup.setValue([
                        ...this.previousGroupIds,
                    ]);
                },
                error: () => this.setStatus("error", "Unable to load contact groups. Reload before changing membership."),
            });
    }
    isEdit() {
        return Boolean(this.primaryId());
    }
    title() {
        return {
            contact: "Contact",
            group: "Contact Group",
            note: "Contact Note",
            pledge: "Contact Pledge",
            document: "Contact Document",
            fromEmail: "From Email",
            template: "Email Template",
            email: "Email",
            payment: "Pledge Donation",
        }[this.editType()];
    }
    saveLabel() {
        return this.editType() === "email" ? "Send" : `Save ${this.title()}`;
    }
    backRoute() {
        const contactId = this.contactId();
        if (this.editType() === "note")
            return ["/crm/contacts", contactId, "contact-notes"];
        if (this.editType() === "pledge")
            return ["/crm/contacts", contactId, "contact-pledges"];
        if (this.editType() === "document")
            return ["/crm/contacts", contactId, "contact-documents"];
        if (this.editType() === "payment")
            return [
                "/crm/contacts",
                contactId,
                "contact-pledge",
                "donate",
                this.pledgeId(),
            ];
        if (this.editType() === "group")
            return ["/crm/contact-groups"];
        if (this.editType() === "fromEmail")
            return ["/crm/email-marketing/from-emails"];
        if (this.editType() === "template")
            return ["/crm/email-templates"];
        if (this.editType() === "email")
            return ["/crm/email-marketing"];
        return ["/crm/contacts"];
    }
    selectFile(file) {
        if (!/\.(jpg|png|jpeg|docx|pdf)$/i.test(file.name)) {
            this.setStatus("error", "Select a JPG, PNG, JPEG, DOCX, or PDF file.");
            return;
        }
        this.selectedDocument = file;
        this.selectedFileName.set(file?.name ?? "");
        this.form.patchValue({
            title: file?.name ?? this.form.controls.title.value ?? "",
        });
    }
    previewEmail() {
        const template = this.templateOptions().find((item) => item["id"] === this.form.controls.email_template_id.value);
        if (!template) {
            this.setStatus("error", "Select a template before previewing.");
            return;
        }
        this.previewTemplate(template);
    }
    selectInheritedTemplate(event) {
        if (this.isEdit())
            return;
        const template = this.templateOptions().find((item) => item["id"] === event.value);
        if (!template)
            return;
        const draftName = this.form.controls.name.value;
        this.flyerReader?.abort();
        this.patchRecord(template);
        this.form.patchValue({
            name: draftName,
            template_type_id: stringValue(template["id"]),
        });
        // The create endpoint accepts image bytes, not another template's stored URL.
        if (template["template_type"] === "flyer") {
            this.flyerImageUrl.set("");
            this.flyerImageError.set("Choose an image for the new flyer template.");
        }
    }
    viewTemplateTokens() {
        const organizationId = this.organizationId();
        if (!organizationId || this.tokenLoading())
            return;
        const tokens = [
            ...new Set((this.form.controls.tokens.value || "")
                .split(",")
                .map((token) => token.trim())
                .filter(Boolean)),
        ];
        this.tokenDialogVisible.set(true);
        this.tokenError.set("");
        this.tokenDefinitions.set(tokens.map((token) => ({ token, definition: "" })));
        if (!tokens.length)
            return;
        this.tokenLoading.set(true);
        this.tokenRequest = this.crm
            .getTokenGlossary(organizationId)
            .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.tokenLoading.set(false)))
            .subscribe({
            next: (response) => {
                if (this.organizationId() !== organizationId) {
                    this.closeTemplateTokens();
                    return;
                }
                const glossary = arrayFromApi(response, "tokens");
                this.tokenDefinitions.set(tokens.map((token) => ({
                    token,
                    definition: stringValue(glossary.find((entry) => entry["token"] === token)?.["definition"]),
                })));
            },
            error: () => this.tokenError.set("Unable to load token definitions. Your template tokens are shown below."),
        });
    }
    closeTemplateTokens() {
        this.tokenRequest?.unsubscribe();
        this.tokenDefinitions.set([]);
        this.tokenDialogVisible.set(false);
    }
    selectFlyerImage(file) {
        this.flyerReader?.abort();
        this.flyerImageLoading.set(false);
        this.flyerImageError.set("");
        if (!/\.(jpg|jpeg|bmp|gif|png)$/i.test(file.name) ||
            (file.type && !/^image\/(jpeg|bmp|x-ms-bmp|gif|png)$/i.test(file.type))) {
            this.flyerImageError.set("Select a JPG, JPEG, BMP, GIF, or PNG image.");
            return;
        }
        if (!file.size) {
            this.flyerImageError.set("The selected image is empty. Choose another image.");
            return;
        }
        const organizationId = this.organizationId();
        const reader = new FileReader();
        this.flyerReader = reader;
        this.flyerImageLoading.set(true);
        reader.onload = () => {
            if (this.destroyRef.destroyed ||
                this.flyerReader !== reader ||
                this.organizationId() !== organizationId)
                return;
            this.flyerImageLoading.set(false);
            const result = typeof reader.result === "string" ? reader.result : "";
            const comma = result.indexOf(",");
            if (comma < 0 || !result.slice(comma + 1)) {
                this.flyerImageError.set("Unable to read this image. Choose another image.");
                return;
            }
            this.flyerImageData = result.slice(comma + 1);
            this.flyerImageUrl.set(result);
        };
        reader.onerror = () => {
            if (this.flyerReader !== reader || this.destroyRef.destroyed)
                return;
            this.flyerImageLoading.set(false);
            this.flyerImageError.set("Unable to read this image. Your previous image has been retained.");
        };
        reader.readAsDataURL(file);
    }
    resetFlyerImage() {
        this.flyerReader?.abort();
        this.flyerReader = undefined;
        this.flyerImageData = "";
        this.flyerImageLoading.set(false);
        this.flyerImageError.set("");
        this.flyerImageUrl.set(this.isEdit() ? stringValue(this.loadedTemplate["flyer_image_url"]) : "");
    }
    previewTemplate(selectedTemplate) {
        if ((!selectedTemplate && this.editType() !== "template") ||
            this.templatePreviewLoading())
            return;
        const organizationId = this.organizationId();
        if (!organizationId) {
            this.setStatus("error", "No organization context is available.");
            return;
        }
        this.templatePreviewHtml.set("");
        this.templatePreviewError.set("");
        this.templatePreviewVisible.set(true);
        if (selectedTemplate
            ? selectedTemplate["email_type"] === "marketing" &&
                selectedTemplate["resource_id"]
            : this.form.controls.email_type.value === "marketing" &&
                this.form.controls.resource_id.value) {
            this.previewPublishedResource(stringValue(selectedTemplate
                ? selectedTemplate["resource_id"]
                : this.form.controls.resource_id.value), organizationId);
            return;
        }
        const actionSection = this.callToActionForm.getRawValue();
        actionSection.actions = this.callToActionForm.controls.actions.controls
            .filter((action) => action.valid)
            .map((action) => action.getRawValue());
        const request = {
            action_section: selectedTemplate
                ? selectedTemplate["action_section"] || { title: "", actions: [] }
                : actionSection,
        };
        if (this.sessions.session()?.accountType.toLowerCase() === "staff")
            request["owner_account_id"] = organizationId;
        const body = sanitizeTemplateBody(selectedTemplate
            ? selectedTemplate["message"]
            : (this.templateBodyEditor?.getHtml() ?? this.form.controls.body.value));
        this.templatePreviewLoading.set(true);
        this.previewRequest = this.crm
            .previewEmailTemplateHtml(organizationId, request)
            .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.templatePreviewLoading.set(false)))
            .subscribe({
            next: (response) => {
                if (this.organizationId() !== organizationId) {
                    this.closeTemplatePreview();
                    return;
                }
                const preview = objectFromApi(response);
                if (typeof preview["template_html"] !== "string" ||
                    !preview["template_html"].trim()) {
                    this.templatePreviewError.set("The preview service returned no email layout. Please try again.");
                    return;
                }
                let message = body;
                if ((selectedTemplate
                    ? selectedTemplate["template_type"]
                    : this.form.controls.template_type.value) === "flyer") {
                    const image = document.createElement("img");
                    image.alt = "Flyer Image";
                    const imageUrl = selectedTemplate
                        ? stringValue(selectedTemplate["flyer_image_url"])
                        : this.flyerImageUrl();
                    if (/^https?:\/\//i.test(imageUrl) ||
                        /^data:image\//i.test(imageUrl))
                        image.src = imageUrl;
                    message = image.outerHTML;
                }
                const html = preview["template_html"]
                    .replaceAll("[MESSAGE]", message)
                    .replaceAll("[ACTIONS]", stringValue(preview["action_html"]));
                this.showInertTemplateHtml(html);
            },
            error: () => this.templatePreviewError.set("Unable to load the email preview. Your draft has been retained."),
        });
    }
    closeTemplatePreview() {
        this.previewRequest?.unsubscribe();
        this.templatePreviewHtml.set("");
        this.templatePreviewVisible.set(false);
    }
    previewPublishedResource(resourceId, organizationId) {
        this.templatePreviewLoading.set(true);
        this.previewRequest = this.resources
            .getContentItem(resourceId)
            .pipe(switchMap((resource) => {
            if (!resource?.htmlUrl)
                throw new Error("The published resource has no available HTML.");
            return this.assets.fetchBlob(resource.htmlUrl);
        }), switchMap((blob) => {
            if (blob.size > 3 * 1024 * 1024)
                throw new Error("Resource HTML exceeds the supported 3 MiB limit.");
            return from(blob.arrayBuffer());
        }), takeUntilDestroyed(this.destroyRef), finalize(() => this.templatePreviewLoading.set(false)))
            .subscribe({
            next: (bytes) => {
                if (this.organizationId() !== organizationId) {
                    this.closeTemplatePreview();
                    return;
                }
                try {
                    const html = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
                    if (!html.trim())
                        throw new Error("Empty HTML");
                    this.showInertTemplateHtml(html);
                }
                catch {
                    this.templatePreviewError.set("The resource must contain nonempty UTF-8 HTML.");
                }
            },
            error: () => this.templatePreviewError.set("Unable to preview the published Resource Center HTML. Check that it is published and its HTML asset is accessible."),
        });
    }
    showInertTemplateHtml(html) {
        const fragment = document.createElement("template");
        fragment.innerHTML = sanitizeTemplateBody(html);
        // Preview must never activate a transactional or tracked link.
        fragment.content.querySelectorAll("a").forEach((link) => {
            link.removeAttribute("href");
            link.removeAttribute("target");
        });
        fragment.content
            .querySelectorAll("form, iframe, object, embed, base, meta[http-equiv]")
            .forEach((element) => element.remove());
        this.templatePreviewHtml.set(fragment.innerHTML);
    }
    canAddTrackableAction() {
        return (this.sessions.session()?.subscriptionInfo?.["subscription"] !== "free");
    }
    addTemplateAction(trackable) {
        const actions = this.callToActionForm.controls.actions;
        if (actions.length >= 3 || (trackable && !this.canAddTrackableAction()))
            return;
        actions.push(createTemplateAction({ trackable }, this.form.controls.template_type.value === "flyer"));
    }
    async removeTemplateAction(index) {
        const actions = this.callToActionForm.controls.actions;
        const action = actions.at(index);
        const organizationId = this.organizationId();
        if (!action || !(await confirmAction("Remove this call to action?")))
            return;
        if (this.destroyRef.destroyed ||
            this.organizationId() !== organizationId ||
            actions.at(index) !== action)
            return;
        actions.removeAt(index);
    }
    selectTemplateAction(index, event) {
        const action = this.callToActionForm.controls.actions.at(index);
        const selected = this.templateActionOptions().find((item) => item["action_id"] === event.value);
        if (!action || !action.controls.trackable.value)
            return;
        action.patchValue({
            name: stringValue(selected?.["name"]),
            description: stringValue(selected?.["description"]),
            action_label: stringValue(selected?.["action_label"]),
            action_url: stringValue(selected?.["action_url"]),
            action_id: stringValue(selected?.["action_id"]),
        });
    }
    selectEmailMode(event) {
        if (this.isEdit() && event.selectedIndex !== this.emailMode())
            return;
        this.emailMode.set(event.selectedIndex ?? 0);
        if (this.emailMode() === 2)
            this.restoreEmailTriggers();
        this.closeTemplatePreview();
    }
    sendableEmailTemplates() {
        return this.templateOptions().filter((template) => this.emailMode() === 2
            ? template["email_type"] === "trigger"
            : (template["email_type"] === "schedule" ||
                template["email_type"] === "marketing") &&
                template["sendable"] === true);
    }
    verifiedEmailSenders() {
        return this.fromEmailOptions().filter((sender) => sender["status_state"] === "verified" || sender["verified"] === true);
    }
    loadEmailGroups(preserveSelection = false) {
        this.emailGroupRequest?.unsubscribe();
        this.emailGroupOptions.set([]);
        if (!preserveSelection)
            this.form.controls.contact_group_ids.setValue([]);
        const groupType = this.form.controls.email_group_type.value;
        if (groupType !== "managed" && groupType !== "segmented")
            return;
        const organizationId = this.organizationId();
        this.emailGroupRequest = this.crm
            .getGroupsByType(organizationId, groupType)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
            next: (response) => {
                if (this.organizationId() === organizationId)
                    this.emailGroupOptions.set(toOptions(response, ["contactgroups", "contact_groups", "groups"], ["contact_group_id", "id"]));
            },
            error: () => this.emailLookupError.set("Unable to load recipient groups. Choose the recipient type again to retry."),
        });
    }
    selectEmailTemplate() {
        this.emailEventRequest?.unsubscribe();
        this.emailEventOptions.set([]);
        this.form.controls.email_event_id.setValue("");
        this.closeTemplatePreview();
        const template = this.templateOptions().find((item) => item["id"] === this.form.controls.email_template_id.value);
        this.form.controls.body.setValue(stringValue(template?.["description"]));
        if (this.emailMode() !== 0)
            return;
        const organizationId = this.organizationId();
        const eventType = template?.["event_type"];
        const request = eventType === "campaign"
            ? this.campaigns.getCampaigns(organizationId)
            : eventType === "ticket"
                ? this.events.getOrganizationEvents(organizationId)
                : eventType === "raffle"
                    ? this.raffles.getOrganizationRaffles(organizationId)
                    : eventType === "store"
                        ? this.stores.getOrganizationStores(organizationId)
                        : eventType === "auction"
                            ? this.auctions.getOrganizationAuctions(organizationId)
                            : undefined;
        if (!request)
            return;
        this.emailEventRequest = request
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
            next: (response) => {
                if (this.organizationId() === organizationId)
                    this.emailEventOptions.set(toOptions(response, ["campaigns", "events", "raffles", "storefronts", "auctions"], ["campaign_id", "qrcode_id", "id"]).filter((event) => event["status_state"] === "running"));
            },
            error: () => this.emailLookupError.set("Unable to load running channel events. Select the template again to retry."),
        });
    }
    emailHasEventSelection() {
        const template = this.templateOptions().find((item) => item["id"] === this.form.controls.email_template_id.value);
        return (this.emailMode() === 0 &&
            ["campaign", "ticket", "raffle", "store", "auction"].includes(stringValue(template?.["event_type"])));
    }
    restoreEmailTriggers() {
        if (this.emailMode() !== 2 || !this.emailTriggersLoaded())
            return;
        this.form.controls.email_trigger_template_ids.setValue(this.templateOptions()
            .filter((template) => this.savedTriggers[stringValue(template["trigger_type"])] === true)
            .map((template) => stringValue(template["id"])));
        this.form.controls.from_email_address_id.setValue(stringValue(this.savedTriggers["sender_email_address_id"]));
    }
    saveEmailWorkflow() {
        const organizationId = this.organizationId();
        const actorId = this.sessions.session()?.accountId || "";
        if (!organizationId ||
            organizationId !== this.emailOrganizationId ||
            actorId !== this.emailActorId) {
            this.setStatus("error", "Your account context changed. Reload before sending or scheduling email.");
            return;
        }
        const value = this.form.getRawValue();
        const sender = this.verifiedEmailSenders().find((sender) => sender["id"] === value.from_email_address_id);
        const template = this.sendableEmailTemplates().find((template) => template["id"] === value.email_template_id);
        if (!sender || (this.emailMode() !== 2 && !template)) {
            this.setStatus("error", "Choose a verified sender and an available template.");
            return;
        }
        let request;
        if (this.emailMode() === 2) {
            if (!this.emailTriggersLoaded()) {
                this.setStatus("error", "Reload email triggers before saving.");
                return;
            }
            const selected = value.email_trigger_template_ids || [];
            const templates = this.sendableEmailTemplates();
            if (!selected.length ||
                selected.some((id) => !templates.some((template) => template["id"] === id))) {
                this.setStatus("error", "Select at least one available trigger.");
                return;
            }
            const triggers = {
                ...this.savedTriggers,
                sender_email_address_id: sender["id"],
            };
            for (const template of templates) {
                const triggerType = stringValue(template["trigger_type"]);
                if (triggerType && template["template_type"] !== "na")
                    triggers[triggerType] = selected.includes(stringValue(template["id"]));
            }
            request = this.crm.updateEmailTriggers(organizationId, {
                account_id: actorId,
                owner_account_id: organizationId,
                email_triggers: triggers,
            });
        }
        else {
            const groupType = value.email_group_type;
            const groups = groupType === "all" ? [organizationId] : value.contact_group_ids || [];
            if (!["all", "managed", "segmented"].includes(groupType || "") ||
                !groups.length ||
                (groupType !== "all" &&
                    groups.some((id) => !this.emailGroupOptions().some((group) => group["id"] === id)))) {
                this.setStatus("error", "Choose an available recipient group or All Contacts.");
                return;
            }
            if (this.emailMode() === 1) {
                const date = value.notify_date;
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                if (!(date instanceof Date) ||
                    !Number.isFinite(date.getTime()) ||
                    date < today) {
                    this.setStatus("error", "Choose today or a future schedule date.");
                    return;
                }
                const body = {
                    schedule_notification: {
                        group_type: groupType,
                        group_ids: groups,
                        contact_group_ids: groups,
                        from_address: sender["email_address"] ||
                            sender["from_email_address"] ||
                            sender["email"],
                        from_address_id: sender["id"],
                        template_id: value.email_template_id,
                        notify_date: `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`,
                    },
                };
                request = this.primaryId()
                    ? this.crm.updateEmailSchedule(organizationId, this.primaryId(), body)
                    : this.crm.saveEmailSchedule(organizationId, body);
            }
            else {
                if (this.emailHasEventSelection() &&
                    !this.emailEventOptions().some((event) => event["id"] === value.email_event_id)) {
                    this.setStatus("error", "Choose an active channel event for this template.");
                    return;
                }
                request = this.crm.sendEmail(organizationId, {
                    group_ids: groups,
                    email_address_id: sender["id"],
                    email_template_id: value.email_template_id,
                    email_type: "ad-hoc",
                    group_type: groupType,
                    event_id: value.email_event_id || undefined,
                    event_type: template?.["event_type"],
                });
            }
        }
        this.saving.set(true);
        request
            .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.saving.set(false)))
            .subscribe({
            next: () => {
                if (this.organizationId() === organizationId &&
                    this.sessions.session()?.accountId === actorId)
                    void this.router.navigate(this.backRoute());
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to save the email request. Your selections have been retained.")),
        });
    }
    save() {
        if (this.saving())
            return;
        if (this.editType() === "email") {
            this.saveEmailWorkflow();
            return;
        }
        if (this.editType() === "template" &&
            this.form.controls.template_type.value === "flyer" &&
            (this.flyerImageLoading() || !this.flyerImageUrl())) {
            this.setStatus("error", this.flyerImageLoading()
                ? "Wait for the flyer image to finish loading."
                : "Select a flyer image before saving.");
            return;
        }
        if (this.editType() === "template" && this.callToActionForm.invalid) {
            this.callToActionForm.markAllAsTouched();
            this.setStatus("error", "Complete the name, tag line, button text and URL for each call to action.");
            return;
        }
        if (this.editType() === "template") {
            // Read the current HTML even if Save is invoked before the editor's blur event.
            const body = this.templateBodyEditor?.getHtml() ?? this.form.controls.body.value;
            this.form.controls.body.setValue(sanitizeTemplateBody(body));
        }
        if (this.editType() === "contact")
            this.form.controls.social_handle.setValue(this.form.controls.social_handle.value?.trim() || "");
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return this.setStatus("error", this.editType() === "template"
                ? "Enter a template name, subject, and body. Include a description."
                : "Enter valid contact details. Social handles must start with @.");
        }
        const orgId = this.organizationId();
        if (!orgId)
            return this.setStatus("error", "No organization context is available.");
        const contactId = this.contactId();
        const id = this.primaryId();
        const payload = this.payload();
        const type = this.editType();
        if (type === "contact") {
            void this.saveContact();
            return;
        }
        if (type === "document") {
            void this.saveDocument();
            return;
        }
        const request = type === "group"
            ? id
                ? this.crm.updateGroup(orgId, id, payload)
                : this.crm.saveGroup(orgId, payload)
            : type === "note"
                ? id
                    ? this.crm.updateNote(orgId, contactId, id, payload)
                    : this.crm.saveNote(orgId, contactId, payload)
                : type === "pledge"
                    ? id
                        ? this.crm.updatePledge(orgId, contactId, id, payload)
                        : this.crm.savePledge(orgId, contactId, payload)
                    : type === "fromEmail"
                        ? id
                            ? this.crm.updateFromEmail(orgId, id, payload)
                            : this.crm.saveFromEmail(orgId, payload)
                        : type === "template"
                            ? id
                                ? this.crm.updateEmailTemplate(orgId, id, payload)
                                : this.crm.saveEmailTemplate(orgId, payload)
                            : type === "payment"
                                ? this.crm.savePledgePayment(orgId, contactId, this.pledgeId(), payload)
                                : this.emailMode() === 0
                                    ? this.crm.sendEmail(orgId, payload)
                                    : this.emailMode() === 2
                                        ? this.crm.triggerEmail(orgId, payload)
                                        : id
                                            ? this.crm.updateEmailSchedule(orgId, id, payload)
                                            : this.crm.saveEmailSchedule(orgId, payload);
        this.setStatus("info", "Saving...");
        request.subscribe({
            next: () => {
                this.setStatus("info", "Saved successfully.");
                void this.router.navigate(this.backRoute());
            },
            error: (error) => this.setStatus("error", errorMessage(error, `Unable to save ${this.title().toLowerCase()}.`)),
        });
    }
    async saveContact() {
        if (this.primaryId() && !this.contactGroupsLoaded) {
            this.setStatus("error", "Wait for contact groups to load, or reload this page before saving.");
            return;
        }
        this.saving.set(true);
        const org = this.organizationId();
        const id = this.primaryId();
        const v = this.form.getRawValue();
        const session = this.sessions.session();
        const actor = session?.accountId || org;
        try {
            const contacts = arrayFromApi(await firstValueFrom(this.crm.getContacts(org)), "contacts", "crm_contacts");
            if (contacts.some((c) => String(c["email"] || "").toLowerCase() ===
                (v.email || "").trim().toLowerCase() &&
                crmId(c, "contact_id", "id") !== id)) {
                this.setStatus("error", "Email already exists for this organization.");
                return;
            }
            const text = (value) => value?.trim() || "";
            const donor_contact = {
                contact_id: id || undefined,
                organization_id: org,
                first_name: text(v.first_name),
                last_name: text(v.last_name),
                email: text(v.email),
                phone: text(v.phone),
                social_handle: text(v.social_handle),
                address_line_1: text(v.address),
                address_line_2: text(v.address2),
                city: text(v.city),
                state: text(v.state),
                country: text(v.country),
                contact_type: text(v.contacttype),
                contact_owner: text(v.contactowner),
                postal_code: text(v.postalcode),
                dob: v.dob,
                gender: text(v.gender),
                marrital_status: text(v.marritalstatus),
                preferred_contact: text(v.preferredcontact),
                mail_optin: v.mailoptin,
                phone_optin: v.phoneoptin,
                email_optin: v.emailoptin,
            };
            const body = {
                account_id: actor,
                owner_account_id: org,
                ...(id ? { contact_id: id } : {}),
                donor_contact,
            };
            const response = await firstValueFrom(id
                ? this.crm.updateContact(org, id, body)
                : this.crm.saveContact(org, body));
            const saved = objectFromApi(response, "donor_contact", "contact");
            const savedId = id || crmId(saved, "contact_id", "donor_contact_id", "id");
            const selected = v.contactgroup || [];
            if (!savedId && selected.length) {
                this.setStatus("error", "Contact saved, but no contact ID was returned. Open it from Contacts to assign groups.");
                return;
            }
            const added = selected.filter((g) => !this.previousGroupIds.includes(g));
            const removed = this.previousGroupIds.filter((g) => !selected.includes(g));
            if (added.length) {
                await firstValueFrom(this.crm.saveContactGroups(org, savedId, {
                    account_id: actor,
                    owner_account_id: org,
                    contact_id: savedId,
                    group_ids: added,
                }));
                this.previousGroupIds.push(...added);
            }
            if (removed.length) {
                await firstValueFrom(this.crm.deleteContactGroups(org, savedId, {
                    account_id: actor,
                    owner_account_id: org,
                    contact_id: savedId,
                    group_ids: removed,
                }));
                this.previousGroupIds = this.previousGroupIds.filter((g) => !removed.includes(g));
            }
            this.setStatus("info", "Contact saved successfully.");
            void this.router.navigate(this.backRoute());
        }
        catch (error) {
            this.setStatus("error", errorMessage(error, "Unable to save contact or groups. Please reload before retrying."));
        }
        finally {
            this.saving.set(false);
        }
    }
    async saveDocument() {
        const org = this.organizationId();
        const contactId = this.contactId();
        const id = this.primaryId();
        const v = this.form.getRawValue();
        if (!v.title?.trim() || (!id && !this.selectedDocument)) {
            this.setStatus("error", "Enter a document name and select a file.");
            return;
        }
        this.saving.set(true);
        const contact_document = {
            organization_id: org,
            donor_contact_id: contactId,
            name: v.title.trim(),
            description: v.description,
            ...(id
                ? {
                    donor_contact_document_id: id,
                    last_update: new Date().toISOString(),
                }
                : {}),
        };
        try {
            const body = {
                account_id: org,
                owner_account_id: org,
                contact_id: contactId,
                contact_document,
                ...(id
                    ? { document_id: id }
                    : { filename: this.selectedDocument?.name }),
            };
            const response = await firstValueFrom(id
                ? this.crm.updateDocument(org, contactId, id, body)
                : this.crm.saveDocument(org, contactId, body));
            if (!id && this.selectedDocument) {
                const data = objectFromApi(response);
                const url = data["presigned_url"];
                if (typeof url !== "string" || !url)
                    throw new Error("The upload URL was not returned.");
                // Signed storage URLs must not receive the application's authorization headers.
                const upload = await fetch(url, {
                    method: "PUT",
                    body: this.selectedDocument,
                    headers: {
                        "Content-Type": this.selectedDocument.type || "application/octet-stream",
                    },
                });
                if (!upload.ok)
                    throw new Error("Document upload failed. Please reload before retrying.");
            }
            this.setStatus("info", "Document saved successfully.");
            void this.router.navigate(this.backRoute());
        }
        catch (error) {
            this.setStatus("error", errorMessage(error, "Unable to save document."));
        }
        finally {
            this.saving.set(false);
        }
    }
    loadRecord() {
        const orgId = this.organizationId();
        const contactId = this.contactId();
        const id = this.primaryId();
        if (!orgId || !id)
            return;
        const type = this.editType();
        if (type === "email" && this.emailMode() === 2)
            return;
        const request = type === "contact"
            ? this.crm.getContact(orgId, id)
            : type === "group"
                ? this.crm.getGroup(orgId, id)
                : type === "note"
                    ? this.crm.getNote(orgId, contactId, id)
                    : type === "pledge"
                        ? this.crm.getPledge(orgId, contactId, id)
                        : type === "document"
                            ? this.crm.getDocument(orgId, contactId, id)
                            : type === "fromEmail"
                                ? this.crm.getFromEmail(orgId, id)
                                : type === "template"
                                    ? this.crm.getEmailTemplate(orgId, id)
                                    : this.crm.getEmailSchedule(orgId, id);
        request.subscribe({
            next: (response) => this.patchRecord(response),
            error: (error) => this.setStatus("error", errorMessage(error, `Unable to load ${this.title().toLowerCase()}.`)),
        });
    }
    loadLookups() {
        const orgId = this.organizationId();
        if (!orgId)
            return;
        this.crm.getGroups(orgId).subscribe({
            next: (response) => this.groupOptions.set(toOptions(response, ["contactgroups", "contact_groups", "groups"], ["contact_group_id", "id"])),
        });
        this.crm.getContacts(orgId).subscribe({
            next: (response) => this.contactOptions.set(toOptions(response, ["contacts", "crm_contacts"], ["contact_id", "donor_contact_id", "id"])),
        });
        this.campaigns.getCampaigns(orgId).subscribe({
            next: (response) => this.campaignOptions.set(toOptions(response, ["campaigns"], ["qrcode_id", "campaign_id", "id"])),
        });
        this.crm.getFromEmails(orgId).subscribe({
            next: (response) => this.fromEmailOptions.set(toOptions(response, ["email_addresses", "addresses", "emails"], ["email_address_id", "address_id", "id"])),
        });
        this.crm.getEmailTemplates(orgId).subscribe({
            next: (response) => {
                this.templateOptions.set(toOptions(response, ["email_templates", "templates"], ["email_template_id", "emailtemplateid", "id"]).map((template) => ({
                    ...template,
                    template_group: template["organization_id"] ===
                        "00000000-0000-0000-0000-000000000000"
                        ? "Default"
                        : "Customized",
                })));
                this.restoreEmailTriggers();
            },
        });
    }
    patchRecord(response) {
        const record = objectFromApi(response, "donor_contact", "contact", "contact_group", "note", "pledge", "document", "email", "email_template", "template", "schedule", "schedule_notification");
        if (this.editType() === "template") {
            this.loadedTemplate = record;
            this.flyerImageData = "";
            this.flyerImageUrl.set(stringValue(record["flyer_image_url"]));
            const section = record["action_section"];
            this.callToActionForm.controls.title.setValue(stringValue(section?.["title"]));
            this.callToActionForm.controls.actions.clear();
            if (Array.isArray(section?.["actions"])) {
                for (const action of section["actions"]) {
                    if (action && typeof action === "object")
                        this.callToActionForm.controls.actions.push(createTemplateAction(action, record["template_type"] === "flyer"));
                }
            }
        }
        this.form.patchValue({
            ...record,
            address: stringValue(record["address_line_1"] ?? record["address"]),
            address2: stringValue(record["address_line_2"] ?? record["address2"]),
            postalcode: stringValue(record["postal_code"] ?? record["postalcode"]),
            contacttype: stringValue(record["contact_type"] ?? record["contacttype"]),
            contactowner: stringValue(record["contact_owner"] ?? record["contactowner"]),
            marritalstatus: stringValue(record["marrital_status"] ?? record["marritalstatus"]),
            preferredcontact: stringValue(record["preferred_contact"] ?? record["preferredcontact"]),
            body: this.editType() === "template"
                ? sanitizeTemplateBody(record["message"] ?? record["body"])
                : stringValue(record["message"] ?? record["body"]),
            resource_id: stringValue(record["resource_id"]).trim(),
            email_type: stringValue(record["email_type"] || "schedule").toLowerCase(),
            template_type: stringValue(record["template_type"] || "custom").toLowerCase(),
            title: stringValue(record["title"] ?? record["name"]),
            description: stringValue(record["description"] ?? record["note"]),
            contactgroup: this.contactGroupsLoaded
                ? [...this.previousGroupIds]
                : valueArray(record["contactgroup"] ??
                    record["contact_group_ids"] ??
                    record["groups"]),
            contacts: valueArray(record["contacts"] ?? record["contact_ids"]),
            contact_group_ids: valueArray(record["contact_group_ids"] ?? record["groups"]),
            emailoptin: boolValue(record["emailoptin"] ?? record["email_optin"] ?? record["email_opt_in"], true),
            phoneoptin: boolValue(record["phoneoptin"] ?? record["phone_optin"] ?? record["phone_opt_in"], true),
            mailoptin: boolValue(record["mailoptin"] ?? record["mail_optin"] ?? record["mail_opt_in"], true),
            due_date: dateValue(record["due_date"] ?? record["date"]),
            dob: dateValue(record["dob"]),
            notify_date: dateValue(record["notify_date"]),
        });
        if (this.editType() === "email") {
            this.form.patchValue({
                email_template_id: stringValue(record["template_id"]),
                from_email_address_id: stringValue(record["from_address_id"]),
                email_group_type: stringValue(record["group_type"] || "managed"),
            });
            this.loadEmailGroups(true);
        }
    }
    payload() {
        const value = this.form.getRawValue();
        if (this.editType() === "template")
            return {
                ...marketingTemplatePayload(value),
                ...(!this.isEdit() && this.loadedTemplate["event_type"]
                    ? { event_type: this.loadedTemplate["event_type"] }
                    : {}),
                ...(value.template_type === "flyer"
                    ? {
                        message: "",
                        flyer_image: this.flyerImageData,
                        flyer_image_url: "",
                    }
                    : {}),
                action_section: this.callToActionForm.getRawValue(),
            };
        if (this.editType() === "note")
            return { title: value.title, note: value.description };
        if (this.editType() === "document")
            return {
                name: value.title,
                description: value.description,
                doc: this.selectedFileName(),
            };
        if (this.editType() === "payment")
            return {
                campaign_id: value.campaign_id,
                date: value.due_date,
                amount: value.pledge_amount,
                donation_amount: value.donation_amount,
            };
        return value;
    }
    onTemplateEditorAction(event) {
        const type = event.originalEvent?.type ?? event.type;
        if (type === "drop" || type === "dragstart")
            event.cancel = true;
    }
    primaryId() {
        return (this.route.snapshot.paramMap.get("contactid") ??
            this.route.snapshot.paramMap.get("contact_group_id") ??
            this.route.snapshot.paramMap.get("donor_contact_note_id") ??
            this.route.snapshot.paramMap.get("donor_pledge_id") ??
            this.route.snapshot.paramMap.get("donor_contact_document_id") ??
            this.route.snapshot.paramMap.get("address_id") ??
            this.route.snapshot.paramMap.get("emailtemplateid") ??
            this.route.snapshot.paramMap.get("id") ??
            "");
    }
    contactId() {
        return (this.route.snapshot.paramMap.get("contact_id") ??
            this.route.snapshot.paramMap.get("contactid") ??
            "");
    }
    pledgeId() {
        return this.route.snapshot.paramMap.get("donor_pledge_id") ?? "";
    }
    organizationId() {
        const session = this.sessions.session();
        return stringValue(organizationIdFor(session));
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    static ɵfac = function CrmEditPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CrmEditPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CrmEditPage, selectors: [["app-crm-edit-page"]], viewQuery: function CrmEditPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.templateBodyEditor = _t.first);
        } }, features: [i0.ɵɵProvidersFeature([ToolbarService, LinkService, ImageService, HtmlEditorService])], decls: 51, vars: 27, consts: [["fileInput", ""], ["templateBodyEditor", ""], ["flyerPicker", ""], ["headerText", ""], ["content", ""], ["rel", "stylesheet", "href", "/assets/vendor/syncfusion/richtexteditor/material.css"], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "crm-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-8", "col-md-8", "col-sm-8", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/crm/email-marketing"], ["class", "breadcrumb-item", 4, "ngIf"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "col-lg-4", "col-md-4", "col-sm-4", "col-12", "align-self-center"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-crm.png", "alt", "", 1, "img-fluid", "topFeatures-icon-images", "w-100", "crm-guide-image"], [3, "topic"], [1, "terms-sections-list", "web-campaign-list-section"], [1, "container-new"], ["class", "data-entries-store-lists", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["class", "nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu crm-sidebar", 4, "ngIf"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "profile-settings"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid", "crm-edit-form", 3, "ngSubmit", "formGroup"], [1, "tabel-data", "table-preview-box", "crm-form-card"], ["class", "d-flex justify-content-between align-items-center flex-wrap crm-form-title-row", 4, "ngIf"], ["class", "crm-send-email-title-row", 4, "ngIf"], ["class", "home-config-status", 3, "error", 4, "ngIf"], [4, "ngIf"], [1, "crm-template-actions", 3, "formGroup"], ["class", "crm-form-actions", 4, "ngIf"], ["header", "Template Tokens", "width", "600px", 3, "visible", "isModal", "showCloseIcon"], ["header", "Preview Email", "width", "850px", 3, "visible", "isModal", "showCloseIcon"], ["rel", "stylesheet", "href", i0.ɵɵtrustConstantResourceUrl `/assets/vendor/syncfusion/richtexteditor/material.css`], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3", 3, "routerLink"], ["ejs-button", "", "routerLink", "/home", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3"], [1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "crm-sidebar"], [4, "ngFor", "ngForOf"], ["ejs-button", "", 1, "web-campaign-menu-item", 3, "routerLink"], ["class", "web-menu-section-heading", 4, "ngIf"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "routerLink"], ["alt", "", "aria-hidden", "true", 3, "src"], [1, "web-menu-section-heading"], ["aria-hidden", "true", 1, "bi", "bi-chat-dots-fill"], [1, "d-flex", "justify-content-between", "align-items-center", "flex-wrap", "crm-form-title-row"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3"], [1, "crm-send-email-title-row"], ["ejs-button", "", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", 3, "routerLink"], [1, "home-config-status"], ["class", "col-lg-6 col-md-6 col-12", 4, "ngFor", "ngForOf"], [1, "col-lg-6", "col-md-6", "col-12"], [1, "form-lable-update"], ["formControlName", "dob", "placeholder", "MM/DD/YYYY"], ["formControlName", "contacttype", "placeholder", "Select Contact Type", 3, "dataSource"], ["formControlName", "contactgroup", "placeholder", "Select Contact Groups", 3, "dataSource", "fields"], [1, "col-lg-6", "col-md-6", "col-12", "crm-switch-stack"], ["formControlName", "emailoptin"], ["formControlName", "phoneoptin"], ["formControlName", "mailoptin"], [3, "formControlName", "placeholder"], ["formControlName", "name", "placeholder", "Name"], ["formControlName", "group_type", "placeholder", "Select Group Type", 3, "dataSource"], [1, "col-12"], ["formControlName", "description", "placeholder", "Description", 3, "multiline"], ["formControlName", "contacts", "placeholder", "Select Contacts", 3, "dataSource", "fields"], ["formControlName", "title", 3, "placeholder"], ["class", "col-lg-6 col-md-6 col-12", 4, "ngIf"], ["formControlName", "description", 3, "multiline", "placeholder"], ["tabindex", "0", "role", "button", 1, "web-upload-panel", "crm-document-upload", 3, "click", "keydown.enter"], ["aria-hidden", "true", 1, "web-upload-cloud"], [1, "visually-hidden", 3, "selected"], ["formControlName", "campaign_id", "placeholder", "Select Campaign", 3, "dataSource", "fields"], ["formControlName", "due_date", "placeholder", "MM/DD/YYYY"], ["format", "c2", "currency", "USD", "formControlName", "pledge_amount", "placeholder", "Pledge Amount", 3, "min"], ["format", "c2", "currency", "USD", "formControlName", "donation_amount", "placeholder", "Donation Received", 3, "min"], ["formControlName", "from_name", "placeholder", "From Name"], ["formControlName", "from_email_address", "placeholder", "Email"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", 3, "click"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", 3, "click", "disabled"], ["formControlName", "name", "placeholder", "Template Name"], ["formControlName", "template_type", "placeholder", "Select Type", 3, "dataSource"], ["formControlName", "subject", "placeholder", "Subject"], ["for", "template-description", 1, "form-lable-update"], ["id", "template-description", "formControlName", "description", "placeholder", "Template description", 3, "multiline"], ["for", "template-email-type", 1, "form-lable-update"], ["id", "template-email-type", "formControlName", "email_type", "placeholder", "Email purpose", 3, "dataSource"], ["class", "col-12", 4, "ngIf"], [1, "col-12", "crm-flyer-image"], ["for", "inherited-template", 1, "form-lable-update"], ["id", "inherited-template", "placeholder", "Choose a default or customized template", 3, "change", "dataSource", "fields", "allowFiltering"], ["for", "template-resource", 1, "form-lable-update"], ["id", "template-resource", "formControlName", "resource_id", "placeholder", "Select a published resource with HTML", 3, "dataSource", "fields", "allowFiltering", "showClearButton"], [1, "text-muted"], ["role", "alert"], ["id", "template-body-label", 1, "form-lable-update"], ["id", "template-body", "cssClass", "crm-template-body", "formControlName", "body", "placeholder", "Email body", 3, "actionBegin", "drop", "dragstart", "height", "toolbarSettings", "enableHtmlSanitizer", "enableHtmlEncode", "htmlAttributes"], ["id", "template-body-error", "class", "e-error", "role", "alert", 4, "ngIf"], ["id", "template-body-error", "role", "alert", 1, "e-error"], ["accept", ".jpg,.jpeg,.bmp,.gif,.png", 3, "selected"], ["role", "status"], ["alt", "Selected flyer image", 3, "src"], ["ejs-button", "", "type", "button", 3, "click"], ["formControlName", "title", "placeholder", "Other ways to help...", 3, "readonly"], [1, "crm-template-action-buttons"], [1, "crm-template-action", 3, "formGroup"], ["formControlName", "action_label", "placeholder", "Action Label"], ["formControlName", "action_url", "placeholder", "Action URL", 3, "readonly"], ["role", "alert", 1, "e-error"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", 3, "click"], ["formControlName", "action_id", "placeholder", "Select Action Type", 3, "change", "dataSource", "fields"], ["cssClass", "crm-email-mode-tabs", 3, "selected", "selectedItem"], [3, "disabled"], [1, "crm-send-email-panel"], [3, "title"], ["formControlName", "email_trigger_template_ids", "placeholder", "Select Events", 3, "dataSource", "fields"], ["formControlName", "email_template_id", "placeholder", "Select Template", 3, "dataSource", "fields"], ["formControlName", "from_email_address_id", "placeholder", "Select From", 3, "dataSource", "fields"], [1, "crm-send-email-actions"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "greenBtn", "py-2"], ["ejs-button", "", 1, "btn", "custom-btn", "pinkBtn", "py-2", 3, "routerLink"], ["ejs-button", "", "type", "button", "class", "btn custom-btn greenBtn py-2", 3, "click", 4, "ngIf"], [1, "crm-email-tab-label", "crm-email-tab-label--single"], [1, "crm-email-tab-label"], ["formControlName", "email_template_id", "placeholder", "Select Template", 3, "change", "dataSource", "fields"], ["formControlName", "body", "placeholder", "Description", 3, "multiline", "readonly"], ["formControlName", "email_group_type", "placeholder", "Recipient type", 3, "change", "dataSource", "fields"], ["formControlName", "contact_group_ids", "placeholder", "Select To", 3, "dataSource", "fields"], ["formControlName", "email_event_id", "placeholder", "Select active channel event", 3, "dataSource", "fields"], ["formControlName", "notify_date", "placeholder", "Select Date"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "py-2", 3, "click"], [1, "crm-form-actions"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "addstoreBtn", "py-2"], ["ejs-button", "", 1, "btn", "custom-btn", "lightBtn", "py-2", 3, "routerLink"], ["header", "Template Tokens", "width", "600px", 3, "close", "visible", "isModal", "showCloseIcon"], ["header", "Preview Email", "width", "850px", 3, "close", "visible", "isModal", "showCloseIcon"], ["title", "Email content preview", "sandbox", "", 1, "crm-email-preview", 3, "srcdoc"]], template: function CrmEditPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵconditionalCreate(1, CrmEditPage_Conditional_1_Template, 1, 0, "link", 5);
            i0.ɵɵelementStart(2, "main", 6)(3, "section", 7)(4, "article", 8)(5, "div", 9)(6, "div", 10)(7, "div", 11)(8, "h1", 12);
            i0.ɵɵtext(9);
            i0.ɵɵelementStart(10, "span", 13);
            i0.ɵɵtext(11);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(12, "nav", 14)(13, "ol", 15)(14, "li", 16)(15, "a", 17);
            i0.ɵɵtext(16, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(17, "li", 16)(18, "a", 18);
            i0.ɵɵtext(19, "CRM");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(20, CrmEditPage_li_20_Template, 3, 0, "li", 19);
            i0.ɵɵelementStart(21, "li", 20);
            i0.ɵɵtext(22);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(23, "div", 21)(24, "div", 22)(25, "div", 23);
            i0.ɵɵelement(26, "img", 24)(27, "app-crm-guide", 25);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(28, "section", 26)(29, "article", 27);
            i0.ɵɵtemplate(30, CrmEditPage_div_30_Template, 7, 1, "div", 28);
            i0.ɵɵelementStart(31, "div", 29);
            i0.ɵɵtemplate(32, CrmEditPage_aside_32_Template, 3, 2, "aside", 30);
            i0.ɵɵelementStart(33, "div", 31)(34, "div", 32)(35, "form", 33);
            i0.ɵɵlistener("ngSubmit", function CrmEditPage_Template_form_ngSubmit_35_listener() { return ctx.save(); });
            i0.ɵɵelementStart(36, "div", 34);
            i0.ɵɵtemplate(37, CrmEditPage_div_37_Template, 5, 3, "div", 35)(38, CrmEditPage_div_38_Template, 5, 1, "div", 36)(39, CrmEditPage_p_39_Template, 2, 3, "p", 37)(40, CrmEditPage_ng_container_40_Template, 28, 4, "ng-container", 38)(41, CrmEditPage_ng_container_41_Template, 18, 4, "ng-container", 38)(42, CrmEditPage_ng_container_42_Template, 11, 6, "ng-container", 38)(43, CrmEditPage_ng_container_43_Template, 18, 4, "ng-container", 38)(44, CrmEditPage_ng_container_44_Template, 10, 0, "ng-container", 38)(45, CrmEditPage_ng_container_45_Template, 30, 8, "ng-container", 38);
            i0.ɵɵconditionalCreate(46, CrmEditPage_Conditional_46_Template, 17, 6, "section", 39);
            i0.ɵɵtemplate(47, CrmEditPage_ng_container_47_Template, 37, 18, "ng-container", 38)(48, CrmEditPage_div_48_Template, 5, 2, "div", 40);
            i0.ɵɵelementEnd()()()()()()()();
            i0.ɵɵconditionalCreate(49, CrmEditPage_Conditional_49_Template, 3, 3, "ejs-dialog", 41);
            i0.ɵɵconditionalCreate(50, CrmEditPage_Conditional_50_Template, 3, 3, "ejs-dialog", 42);
        } if (rf & 2) {
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.editType() === "template" ? 1 : -1);
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.editType() === "email" ? "Send" : ctx.isEdit() ? "Edit" : "Add", " ");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.title());
            i0.ɵɵadvance(9);
            i0.ɵɵproperty("ngIf", ctx.editType() === "email");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1(" ", ctx.editType() === "email" ? "Send Email" : ctx.title(), " ");
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("topic", ctx.editType());
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.editType() !== "email");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.editType() !== "email");
            i0.ɵɵadvance();
            i0.ɵɵclassProp("crm-send-email-content", ctx.editType() === "email");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance();
            i0.ɵɵclassProp("crm-send-email-card", ctx.editType() === "email");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.editType() !== "email");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.editType() === "email");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.editType() === "contact");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.editType() === "group");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.editType() === "note" || ctx.editType() === "document");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.editType() === "pledge" || ctx.editType() === "payment");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.editType() === "fromEmail");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.editType() === "template");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.editType() === "template" ? 46 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.editType() === "email");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.editType() !== "email");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.tokenDialogVisible() ? 49 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.templatePreviewVisible() ? 50 : -1);
        } }, dependencies: [CrmGuideComponent,
            DialogModule, i1.DialogComponent, AccountWorkspaceHeaderComponent,
            FilePickerComponent,
            ButtonModule, i2.ButtonComponent, DatePickerModule, i3.DatePickerComponent, DropDownListModule, i4.DropDownListComponent, MultiSelectModule, i4.MultiSelectComponent, NgFor,
            NgIf,
            NumericTextBoxModule, i5.NumericTextBoxComponent, ReactiveFormsModule, i6.ɵNgNoValidate, i6.NgControlStatus, i6.NgControlStatusGroup, i6.FormGroupDirective, i6.FormControlName, RichTextEditorModule, i7.RichTextEditorComponent, RouterLink,
            SwitchModule, i2.SwitchComponent, TextBoxModule, i5.TextBoxComponent, TimePickerModule,
            TabModule, i8.TabComponent, i8.TabItemDirective, i8.TabItemsDirective, TabSectionHeadingComponent], styles: ["[_nghost-%COMP%]   ejs-richtexteditor.crm-template-body[_ngcontent-%COMP%] {\n  display: block;\n  min-width: 0;\n  max-width: 100%;\n}\n.crm-email-preview[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 500px;\n  border: 1px solid #dadada;\n}\n.crm-template-actions[_ngcontent-%COMP%] {\n  margin-top: 1.5rem;\n  min-width: 0;\n}\n.crm-template-actions[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 1rem;\n}\n.crm-template-action-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  margin: 1rem 0;\n}\n.crm-template-action[_ngcontent-%COMP%] {\n  border: 1px solid #dadada;\n  border-radius: 6px;\n  padding: 1rem;\n  margin: 1rem 0;\n  min-width: 0;\n}\n.crm-flyer-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  max-width: 100%;\n  max-height: 420px;\n  object-fit: contain;\n  margin: 16px 0;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CrmEditPage, [{
        type: Component,
        args: [{ selector: "app-crm-edit-page", imports: [
                    CrmGuideComponent,
                    DialogModule,
                    AccountWorkspaceHeaderComponent,
                    FilePickerComponent,
                    ButtonModule,
                    DatePickerModule,
                    DropDownListModule,
                    MultiSelectModule,
                    NgFor,
                    NgIf,
                    NumericTextBoxModule,
                    ReactiveFormsModule,
                    RichTextEditorModule,
                    RouterLink,
                    SwitchModule,
                    TextBoxModule,
                    TimePickerModule,
                    TabModule,
                    TabSectionHeadingComponent,
                ], providers: [ToolbarService, LinkService, ImageService, HtmlEditorService], template: "<app-account-workspace-header />\n@if (editType() === 'template') {\n<link\n  rel=\"stylesheet\"\n  href=\"/assets/vendor/syncfusion/richtexteditor/material.css\"\n/>\n}\n\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page crm-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-8 col-md-8 col-sm-8 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              {{ editType() === 'email' ? 'Send' : isEdit() ? 'Edit' : 'Add' }}\n              <span class=\"light-text\">{{ title() }}</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/dashboard\">Management Console</a>\n                </li>\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/crm/email-marketing\">CRM</a>\n                </li>\n                <li class=\"breadcrumb-item\" *ngIf=\"editType() === 'email'\">\n                  <a routerLink=\"/crm/email-marketing\">Donor Engagement</a>\n                </li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  {{ editType() === 'email' ? 'Send Email' : title() }}\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-4 col-md-4 col-sm-4 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div\n              class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\"\n            >\n              <img\n                src=\"/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-crm.png\"\n                alt=\"\"\n                class=\"img-fluid topFeatures-icon-images w-100 crm-guide-image\"\n              />\n              <app-crm-guide [topic]=\"editType()\" />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list web-campaign-list-section\">\n    <article class=\"container-new\">\n      <div *ngIf=\"editType() !== 'email'\" class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              [routerLink]=\"backRoute()\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3\"\n              >Go Back</a\n            >\n            <a\n              ejs-button\n              routerLink=\"/home\"\n              class=\"btn custom-btn addstoreBtn py-2 mb-3\"\n              >Go To Home Page</a\n            >\n          </div>\n        </div>\n      </div>\n\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          *ngIf=\"editType() !== 'email'\"\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu crm-sidebar\"\n        >\n          <ng-container *ngFor=\"let item of menu\">\n            <div\n              *ngIf=\"item.id === 'contact' || item.id === 'email'\"\n              class=\"web-menu-section-heading\"\n            >\n              {{ item.id === 'contact' ? 'Contacts' : 'Communications' }}\n            </div>\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"web-campaign-menu-item\"\n              [class.active]=\"item.id === editType()\"\n              [routerLink]=\"item.route\"\n            >\n              <img [src]=\"item.icon\" alt=\"\" aria-hidden=\"true\" />\n              <span>{{ item.label }}</span>\n            </button>\n          </ng-container>\n          @if (contactId()) {\n          <a\n            ejs-button\n            class=\"web-campaign-menu-item\"\n            [routerLink]=\"['/crm/contacts', contactId(), 'text-messages']\"\n          >\n            <i class=\"bi bi-chat-dots-fill\" aria-hidden=\"true\"></i\n            ><span>Text Messages</span>\n          </a>\n          }\n        </aside>\n        <div\n          class=\"tab-content flex-auto profileSetting-list-Content\"\n          [class.crm-send-email-content]=\"editType() === 'email'\"\n        >\n          <div class=\"profile-settings\">\n            <form\n              class=\"crm-data-imp-box bg-light p-3 border-solid crm-edit-form\"\n              [formGroup]=\"form\"\n              (ngSubmit)=\"save()\"\n            >\n              <div\n                class=\"tabel-data table-preview-box crm-form-card\"\n                [class.crm-send-email-card]=\"editType() === 'email'\"\n              >\n                <div\n                  *ngIf=\"editType() !== 'email'\"\n                  class=\"d-flex justify-content-between align-items-center flex-wrap crm-form-title-row\"\n                >\n                  <h2>{{ isEdit() ? 'Edit' : 'Add' }} {{ title() }}</h2>\n                  <button\n                    ejs-button\n                    type=\"submit\"\n                    class=\"btn custom-btn addstoreBtn py-2 mb-3\"\n                  >\n                    {{ saveLabel() }}\n                  </button>\n                </div>\n                <div\n                  *ngIf=\"editType() === 'email'\"\n                  class=\"crm-send-email-title-row\"\n                >\n                  <h2>Send Email</h2>\n                  <a\n                    ejs-button\n                    [routerLink]=\"backRoute()\"\n                    class=\"ga-back-button btn custom-btn lightBtn py-2\"\n                    >Go Back</a\n                  >\n                </div>\n\n                <p\n                  *ngIf=\"statusMessage()\"\n                  class=\"home-config-status\"\n                  [class.error]=\"statusType() === 'error'\"\n                >\n                  {{ statusMessage() }}\n                </p>\n\n                <ng-container *ngIf=\"editType() === 'contact'\">\n                  <div class=\"row\">\n                    <div\n                      class=\"col-lg-6 col-md-6 col-12\"\n                      *ngFor=\"let field of contactFields\"\n                    >\n                      <label class=\"form-lable-update\">{{ field.label }}</label>\n                      <ejs-textbox\n                        [formControlName]=\"field.name\"\n                        [placeholder]=\"field.label\"\n                      ></ejs-textbox>\n                    </div>\n                    <div class=\"col-lg-6 col-md-6 col-12\">\n                      <label class=\"form-lable-update\">Date Of Birth</label>\n                      <ejs-datepicker\n                        formControlName=\"dob\"\n                        placeholder=\"MM/DD/YYYY\"\n                      ></ejs-datepicker>\n                    </div>\n                    <div class=\"col-lg-6 col-md-6 col-12\">\n                      <label class=\"form-lable-update\">Contact Type</label>\n                      <ejs-dropdownlist\n                        [dataSource]=\"contactTypes\"\n                        formControlName=\"contacttype\"\n                        placeholder=\"Select Contact Type\"\n                      ></ejs-dropdownlist>\n                    </div>\n                    <div class=\"col-lg-6 col-md-6 col-12\">\n                      <label class=\"form-lable-update\">Contact Groups</label>\n                      <ejs-multiselect\n                        [dataSource]=\"groupOptions()\"\n                        [fields]=\"optionFields\"\n                        formControlName=\"contactgroup\"\n                        placeholder=\"Select Contact Groups\"\n                      ></ejs-multiselect>\n                    </div>\n                    <div class=\"col-lg-6 col-md-6 col-12 crm-switch-stack\">\n                      <div>\n                        <label class=\"form-lable-update\">Email Opt In</label\n                        ><ejs-switch formControlName=\"emailoptin\"></ejs-switch>\n                      </div>\n                      <div>\n                        <label class=\"form-lable-update\">Phone Opt In</label\n                        ><ejs-switch formControlName=\"phoneoptin\"></ejs-switch>\n                      </div>\n                      <div>\n                        <label class=\"form-lable-update\">Mail Opt In</label\n                        ><ejs-switch formControlName=\"mailoptin\"></ejs-switch>\n                      </div>\n                    </div>\n                  </div>\n                </ng-container>\n\n                <ng-container *ngIf=\"editType() === 'group'\">\n                  <div class=\"row\">\n                    <div class=\"col-lg-6 col-md-6 col-12\">\n                      <label class=\"form-lable-update\">Name</label>\n                      <ejs-textbox\n                        formControlName=\"name\"\n                        placeholder=\"Name\"\n                      ></ejs-textbox>\n                    </div>\n                    <div class=\"col-lg-6 col-md-6 col-12\">\n                      <label class=\"form-lable-update\">Type</label>\n                      <ejs-dropdownlist\n                        [dataSource]=\"groupTypes\"\n                        formControlName=\"group_type\"\n                        placeholder=\"Select Group Type\"\n                      ></ejs-dropdownlist>\n                    </div>\n                    <div class=\"col-12\">\n                      <label class=\"form-lable-update\">Description</label>\n                      <ejs-textbox\n                        [multiline]=\"true\"\n                        formControlName=\"description\"\n                        placeholder=\"Description\"\n                      ></ejs-textbox>\n                    </div>\n                    <div class=\"col-12\">\n                      <label class=\"form-lable-update\">Contacts</label>\n                      <ejs-multiselect\n                        [dataSource]=\"contactOptions()\"\n                        [fields]=\"optionFields\"\n                        formControlName=\"contacts\"\n                        placeholder=\"Select Contacts\"\n                      ></ejs-multiselect>\n                    </div>\n                  </div>\n                </ng-container>\n\n                <ng-container\n                  *ngIf=\"editType() === 'note' || editType() === 'document'\"\n                >\n                  <div class=\"row\">\n                    <div class=\"col-lg-6 col-md-6 col-12\">\n                      <label class=\"form-lable-update\"\n                        >{{ editType() === 'note' ? 'Title' : 'Name' }}</label\n                      >\n                      <ejs-textbox\n                        formControlName=\"title\"\n                        [placeholder]=\"editType() === 'note' ? 'Note title' : 'Document name'\"\n                      ></ejs-textbox>\n                    </div>\n                    <div\n                      class=\"col-lg-6 col-md-6 col-12\"\n                      *ngIf=\"editType() === 'document'\"\n                    >\n                      <label class=\"form-lable-update\">Document</label>\n                      <div\n                        class=\"web-upload-panel crm-document-upload\"\n                        (click)=\"fileInput.click()\"\n                        (keydown.enter)=\"fileInput.click()\"\n                        tabindex=\"0\"\n                        role=\"button\"\n                      >\n                        <span\n                          class=\"web-upload-cloud\"\n                          aria-hidden=\"true\"\n                        ></span>\n                        <span\n                          >{{ selectedFileName() || 'Upload document or Drag\n                          document here' }}</span\n                        >\n                      </div>\n                      <app-file-picker\n                        #fileInput\n                        class=\"visually-hidden\"\n                        (selected)=\"selectFile($event)\"\n                      ></app-file-picker>\n                    </div>\n                    <div class=\"col-12\">\n                      <label class=\"form-lable-update\"\n                        >{{ editType() === 'note' ? 'Note' : 'Description'\n                        }}</label\n                      >\n                      <ejs-textbox\n                        [multiline]=\"true\"\n                        formControlName=\"description\"\n                        [placeholder]=\"\n                          editType() === 'note' ? 'Your note' : 'Your document description'\n                        \"\n                      ></ejs-textbox>\n                    </div>\n                  </div>\n                </ng-container>\n\n                <ng-container\n                  *ngIf=\"editType() === 'pledge' || editType() === 'payment'\"\n                >\n                  <div class=\"row\">\n                    <div class=\"col-lg-6 col-md-6 col-12\">\n                      <label class=\"form-lable-update\"\n                        >Campaign Association</label\n                      >\n                      <ejs-dropdownlist\n                        [dataSource]=\"campaignOptions()\"\n                        [fields]=\"optionFields\"\n                        formControlName=\"campaign_id\"\n                        placeholder=\"Select Campaign\"\n                      ></ejs-dropdownlist>\n                    </div>\n                    <div class=\"col-lg-6 col-md-6 col-12\">\n                      <label class=\"form-lable-update\">Date</label>\n                      <ejs-datepicker\n                        formControlName=\"due_date\"\n                        placeholder=\"MM/DD/YYYY\"\n                      ></ejs-datepicker>\n                    </div>\n                    <div class=\"col-lg-6 col-md-6 col-12\">\n                      <label class=\"form-lable-update\">Pledge Amount</label>\n                      <ejs-numerictextbox\n                        format=\"c2\"\n                        [min]=\"0\"\n                        currency=\"USD\"\n                        formControlName=\"pledge_amount\"\n                        placeholder=\"Pledge Amount\"\n                      ></ejs-numerictextbox>\n                    </div>\n                    <div class=\"col-lg-6 col-md-6 col-12\">\n                      <label class=\"form-lable-update\">Donation Received</label>\n                      <ejs-numerictextbox\n                        format=\"c2\"\n                        [min]=\"0\"\n                        currency=\"USD\"\n                        formControlName=\"donation_amount\"\n                        placeholder=\"Donation Received\"\n                      ></ejs-numerictextbox>\n                    </div>\n                  </div>\n                </ng-container>\n\n                <ng-container *ngIf=\"editType() === 'fromEmail'\">\n                  <div class=\"row\">\n                    <div class=\"col-lg-6 col-md-6 col-12\">\n                      <label class=\"form-lable-update\">From Name</label>\n                      <ejs-textbox\n                        formControlName=\"from_name\"\n                        placeholder=\"From Name\"\n                      ></ejs-textbox>\n                    </div>\n                    <div class=\"col-lg-6 col-md-6 col-12\">\n                      <label class=\"form-lable-update\">Email</label>\n                      <ejs-textbox\n                        formControlName=\"from_email_address\"\n                        placeholder=\"Email\"\n                      ></ejs-textbox>\n                    </div>\n                  </div>\n                </ng-container>\n\n                <ng-container *ngIf=\"editType() === 'template'\">\n                  @if (!isEdit()) {\n                  <label class=\"form-lable-update\" for=\"inherited-template\"\n                    >Start from a template</label\n                  >\n                  <ejs-dropdownlist\n                    id=\"inherited-template\"\n                    [dataSource]=\"templateOptions()\"\n                    [fields]=\"inheritedTemplateFields\"\n                    [allowFiltering]=\"true\"\n                    placeholder=\"Choose a default or customized template\"\n                    (change)=\"selectInheritedTemplate($event)\"\n                  />\n                  <p>\n                    Choosing a template replaces the message and actions but\n                    keeps your new template name.\n                  </p>\n                  }\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"btn custom-btn lightBtn\"\n                    (click)=\"viewTemplateTokens()\"\n                  >\n                    View Tokens\n                  </button>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"btn custom-btn\"\n                    (click)=\"previewTemplate()\"\n                    [disabled]=\"templatePreviewLoading()\"\n                  >\n                    Preview Email\n                  </button>\n                  <div class=\"row\">\n                    <div class=\"col-lg-6 col-md-6 col-12\">\n                      <label class=\"form-lable-update\">Name</label>\n                      <ejs-textbox\n                        formControlName=\"name\"\n                        placeholder=\"Template Name\"\n                      ></ejs-textbox>\n                    </div>\n                    <div class=\"col-lg-6 col-md-6 col-12\">\n                      <label class=\"form-lable-update\">Type</label>\n                      <ejs-dropdownlist\n                        [dataSource]=\"templateTypes\"\n                        formControlName=\"template_type\"\n                        placeholder=\"Select Type\"\n                      ></ejs-dropdownlist>\n                    </div>\n                    <div class=\"col-12\">\n                      <label class=\"form-lable-update\">Subject</label>\n                      <ejs-textbox\n                        formControlName=\"subject\"\n                        placeholder=\"Subject\"\n                      ></ejs-textbox>\n                    </div>\n                    <div class=\"col-12\">\n                      <label\n                        class=\"form-lable-update\"\n                        for=\"template-description\"\n                        >Description</label\n                      >\n                      <ejs-textbox\n                        id=\"template-description\"\n                        formControlName=\"description\"\n                        [multiline]=\"true\"\n                        placeholder=\"Template description\"\n                      />\n                    </div>\n                    <div class=\"col-lg-6 col-md-6 col-12\">\n                      <label class=\"form-lable-update\" for=\"template-email-type\"\n                        >Email purpose</label\n                      >\n                      <ejs-dropdownlist\n                        id=\"template-email-type\"\n                        [dataSource]=\"emailTypes\"\n                        formControlName=\"email_type\"\n                        placeholder=\"Email purpose\"\n                      ></ejs-dropdownlist>\n                    </div>\n                    @if (form.controls.email_type.value === 'marketing') {\n                    <div class=\"col-12\">\n                      <label class=\"form-lable-update\" for=\"template-resource\"\n                        >Resource Center newsletter</label\n                      >\n                      <ejs-dropdownlist\n                        id=\"template-resource\"\n                        [dataSource]=\"resourceOptions()\"\n                        [fields]=\"resourceFields\"\n                        [allowFiltering]=\"true\"\n                        [showClearButton]=\"true\"\n                        formControlName=\"resource_id\"\n                        placeholder=\"Select a published resource with HTML\"\n                      ></ejs-dropdownlist>\n                      <p class=\"text-muted\">\n                        Uses the published HTML from Resource Center when\n                        sending. Clear the selection to use the email body.\n                      </p>\n                      @if (resourceLoadError()) {\n                      <p role=\"alert\">{{ resourceLoadError() }}</p>\n                      } @if (form.controls.resource_id.value) {\n                      <p>\n                        Linked resource: {{ form.controls.resource_id.value }}\n                      </p>\n                      <p class=\"text-muted\">\n                        Newsletter links: [RESOURCE_URL] and [RESOURCE_PDF_URL].\n                        These tokens can be used in the uploaded HTML.\n                      </p>\n                      }\n                    </div>\n                    }\n                    <div\n                      class=\"col-12\"\n                      *ngIf=\"\n                        form.controls.template_type.value !== 'flyer' &&\n                        (!form.controls.resource_id.value ||\n                          form.controls.email_type.value !== 'marketing')\n                      \"\n                    >\n                      <label id=\"template-body-label\" class=\"form-lable-update\"\n                        >Body</label\n                      >\n                      <ejs-richtexteditor\n                        #templateBodyEditor\n                        id=\"template-body\"\n                        cssClass=\"crm-template-body\"\n                        formControlName=\"body\"\n                        [height]=\"500\"\n                        [toolbarSettings]=\"templateToolbar\"\n                        [enableHtmlSanitizer]=\"true\"\n                        [enableHtmlEncode]=\"false\"\n                        [htmlAttributes]=\"{\n                          'aria-labelledby': 'template-body-label',\n                          'aria-describedby': 'template-body-error',\n                        }\"\n                        (actionBegin)=\"onTemplateEditorAction($event)\"\n                        (drop)=\"$event.preventDefault()\"\n                        (dragstart)=\"$event.preventDefault()\"\n                        placeholder=\"Email body\"\n                      ></ejs-richtexteditor>\n                      <small\n                        id=\"template-body-error\"\n                        class=\"e-error\"\n                        role=\"alert\"\n                        *ngIf=\"\n                          form.controls.body.invalid &&\n                          (form.controls.body.touched || form.controls.body.dirty)\n                        \"\n                      >\n                        Body is required. Enter message text or a template\n                        token.\n                      </small>\n                    </div>\n                    @if (form.controls.template_type.value === 'flyer') {\n                    <div class=\"col-12 crm-flyer-image\">\n                      <label class=\"form-lable-update\">Flyer Image</label>\n                      <app-file-picker\n                        #flyerPicker\n                        accept=\".jpg,.jpeg,.bmp,.gif,.png\"\n                        (selected)=\"selectFlyerImage($event)\"\n                      />\n                      @if (flyerImageLoading()) {\n                      <p role=\"status\">Reading flyer image\u2026</p>\n                      } @if (flyerImageError()) {\n                      <p role=\"alert\">{{ flyerImageError() }}</p>\n                      } @if (flyerImageUrl()) {\n                      <img [src]=\"flyerImageUrl()\" alt=\"Selected flyer image\" />\n                      <button\n                        ejs-button\n                        type=\"button\"\n                        (click)=\"resetFlyerImage(); flyerPicker.clear()\"\n                      >\n                        Reset image selection\n                      </button>\n                      }\n                      <p>\n                        Choose an image to add or replace the flyer. Reset\n                        restores the saved image, if any.\n                      </p>\n                    </div>\n                    }\n                  </div>\n                </ng-container>\n\n                @if (editType() === 'template') {\n                <section\n                  class=\"crm-template-actions\"\n                  [formGroup]=\"callToActionForm\"\n                >\n                  <h2>Call To Action</h2>\n                  <p>\n                    Append up to three actions to the end of your email. Links\n                    are disabled in Preview Mode.\n                  </p>\n                  <label\n                    >Header<ejs-textbox\n                      formControlName=\"title\"\n                      placeholder=\"Other ways to help...\"\n                      [readonly]=\"form.controls.template_type.value === 'flyer'\"\n                    ></ejs-textbox\n                  ></label>\n                  @if (templateActionsError()) {\n                  <p role=\"alert\">{{ templateActionsError() }}</p>\n                  }\n                  <div class=\"crm-template-action-buttons\">\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn\"\n                      (click)=\"addTemplateAction(true)\"\n                      [disabled]=\"\n                          !canAddTrackableAction() || callToActionForm.controls.actions.length >= 3\n                        \"\n                    >\n                      Add Trackable Action\n                    </button>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn\"\n                      (click)=\"addTemplateAction(false)\"\n                      [disabled]=\"callToActionForm.controls.actions.length >= 3\"\n                    >\n                      Add Call-To-Action\n                    </button>\n                  </div>\n                  @if (!canAddTrackableAction()) {\n                  <p>\n                    Trackable Actions are available with a paid subscription.\n                  </p>\n                  } @for ( action of callToActionForm.controls.actions.controls;\n                  track action; let index = $index ) {\n                  <fieldset class=\"crm-template-action\" [formGroup]=\"action\">\n                    <legend>Action {{ index + 1 }}</legend>\n                    @if (action.controls.trackable.value) {\n                    <label\n                      >Action Type<ejs-dropdownlist\n                        [dataSource]=\"templateActionOptions()\"\n                        [fields]=\"templateActionFields\"\n                        formControlName=\"action_id\"\n                        placeholder=\"Select Action Type\"\n                        (change)=\"selectTemplateAction(index, $event)\"\n                      ></ejs-dropdownlist\n                    ></label>\n                    } @else {\n                    <label\n                      >Name<ejs-textbox\n                        formControlName=\"name\"\n                        placeholder=\"Name\"\n                      ></ejs-textbox\n                    ></label>\n                    } @if (form.controls.template_type.value !== 'flyer') {\n                    <label\n                      >Tag Line<ejs-textbox\n                        formControlName=\"description\"\n                        [multiline]=\"true\"\n                        placeholder=\"Description\"\n                      ></ejs-textbox\n                    ></label>\n                    }\n                    <label\n                      >Button Text<ejs-textbox\n                        formControlName=\"action_label\"\n                        placeholder=\"Action Label\"\n                      ></ejs-textbox\n                    ></label>\n                    <label\n                      >Button URL<ejs-textbox\n                        formControlName=\"action_url\"\n                        placeholder=\"Action URL\"\n                        [readonly]=\"action.controls.trackable.value\"\n                      ></ejs-textbox\n                    ></label>\n                    @if (action.invalid && action.touched) {\n                    <p class=\"e-error\" role=\"alert\">\n                      Complete all required fields for this action.\n                    </p>\n                    }\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn pinkBtn\"\n                      (click)=\"removeTemplateAction(index)\"\n                    >\n                      Remove Action {{ index + 1 }}\n                    </button>\n                  </fieldset>\n                  }\n                </section>\n                }\n\n                <ng-container *ngIf=\"editType() === 'email'\">\n                  <ejs-tab\n                    cssClass=\"crm-email-mode-tabs\"\n                    [selectedItem]=\"emailMode()\"\n                    (selected)=\"selectEmailMode($event)\"\n                  >\n                    <e-tabitems>\n                      <e-tabitem [disabled]=\"isEdit() && emailMode() !== 0\">\n                        <ng-template #headerText>\n                          <span\n                            class=\"crm-email-tab-label crm-email-tab-label--single\"\n                            >One Time</span\n                          >\n                        </ng-template>\n                      </e-tabitem>\n                      <e-tabitem [disabled]=\"isEdit() && emailMode() !== 1\">\n                        <ng-template #headerText>\n                          <span class=\"crm-email-tab-label\">Schedule</span>\n                        </ng-template>\n                      </e-tabitem>\n                      <e-tabitem [disabled]=\"isEdit() && emailMode() !== 2\">\n                        <ng-template #headerText>\n                          <span class=\"crm-email-tab-label\">Trigger</span>\n                        </ng-template>\n                      </e-tabitem>\n                    </e-tabitems>\n                  </ejs-tab>\n\n                  <div class=\"crm-send-email-panel\">\n                    <app-tab-section-heading\n                      [title]=\"\n                        emailMode() === 0\n                          ? 'One-Time Email'\n                          : emailMode() === 1\n                            ? 'Scheduled Email'\n                            : 'Triggered Email'\n                      \"\n                    />\n                    <div class=\"row\">\n                      <div class=\"col-lg-6 col-md-6 col-12\">\n                        <label class=\"form-lable-update\">Template</label>\n                        @if (emailMode() === 2) {\n                        <ejs-multiselect\n                          [dataSource]=\"sendableEmailTemplates()\"\n                          [fields]=\"optionFields\"\n                          formControlName=\"email_trigger_template_ids\"\n                          placeholder=\"Select Events\"\n                        />\n                        } @else {\n                        <ejs-dropdownlist\n                          [dataSource]=\"sendableEmailTemplates()\"\n                          [fields]=\"optionFields\"\n                          formControlName=\"email_template_id\"\n                          (change)=\"selectEmailTemplate()\"\n                          placeholder=\"Select Template\"\n                        ></ejs-dropdownlist>\n                        }\n                      </div>\n                      <div class=\"col-lg-6 col-md-6 col-12\">\n                        <label class=\"form-lable-update\">From</label>\n                        <ejs-dropdownlist\n                          [dataSource]=\"verifiedEmailSenders()\"\n                          [fields]=\"optionFields\"\n                          formControlName=\"from_email_address_id\"\n                          placeholder=\"Select From\"\n                        ></ejs-dropdownlist>\n                      </div>\n                      <div\n                        *ngIf=\"emailMode() !== 2\"\n                        class=\"col-lg-6 col-md-6 col-12\"\n                      >\n                        <label class=\"form-lable-update\">Description</label>\n                        <ejs-textbox\n                          [multiline]=\"true\"\n                          formControlName=\"body\"\n                          [readonly]=\"true\"\n                          placeholder=\"Description\"\n                        ></ejs-textbox>\n                      </div>\n                      <div\n                        *ngIf=\"emailMode() !== 2\"\n                        class=\"col-lg-6 col-md-6 col-12\"\n                      >\n                        <label class=\"form-lable-update\">To</label>\n                        <ejs-dropdownlist\n                          [dataSource]=\"emailRecipientTypes\"\n                          [fields]=\"optionFields\"\n                          formControlName=\"email_group_type\"\n                          (change)=\"loadEmailGroups()\"\n                          placeholder=\"Recipient type\"\n                        />\n                        @if (form.controls.email_group_type.value !== 'all') {\n                        <ejs-multiselect\n                          [dataSource]=\"emailGroupOptions()\"\n                          [fields]=\"optionFields\"\n                          formControlName=\"contact_group_ids\"\n                          placeholder=\"Select To\"\n                        ></ejs-multiselect>\n                        }\n                      </div>\n                      @if (emailHasEventSelection()) {\n                      <div class=\"col-12\">\n                        <label class=\"form-lable-update\"\n                          >Running Channel Event</label\n                        >\n                        <ejs-dropdownlist\n                          [dataSource]=\"emailEventOptions()\"\n                          [fields]=\"optionFields\"\n                          formControlName=\"email_event_id\"\n                          placeholder=\"Select active channel event\"\n                        />\n                        @if (!emailEventOptions().length) {\n                        <p>\n                          No active channel events are available for this\n                          template.\n                        </p>\n                        }\n                      </div>\n                      }\n                      <div\n                        *ngIf=\"emailMode() === 1\"\n                        class=\"col-lg-6 col-md-6 col-12\"\n                      >\n                        <label class=\"form-lable-update\">Schedule Date</label>\n                        <ejs-datepicker\n                          formControlName=\"notify_date\"\n                          placeholder=\"Select Date\"\n                        ></ejs-datepicker>\n                      </div>\n                      @if (emailMode() === 1) {\n                      <p>\n                        Emails are scheduled by date. The API does not support a\n                        specific send time.\n                      </p>\n                      } @if (emailMode() !== 0) {\n                      <p>\n                        Scheduling and data-driven emails require a paid\n                        subscription.\n                      </p>\n                      } @if (emailLookupError()) {\n                      <p role=\"alert\">{{ emailLookupError() }}</p>\n                      }\n                    </div>\n\n                    <div class=\"crm-send-email-actions\">\n                      <button\n                        ejs-button\n                        type=\"submit\"\n                        class=\"btn custom-btn greenBtn py-2\"\n                      >\n                        {{ emailMode() === 0 ? 'Send' : emailMode() === 1 ?\n                        'Schedule' : 'Save Trigger' }}\n                      </button>\n                      <a\n                        ejs-button\n                        [routerLink]=\"backRoute()\"\n                        class=\"btn custom-btn pinkBtn py-2\"\n                        >Cancel</a\n                      >\n                      <button\n                        *ngIf=\"emailMode() !== 2\"\n                        ejs-button\n                        type=\"button\"\n                        class=\"btn custom-btn greenBtn py-2\"\n                        (click)=\"previewEmail()\"\n                      >\n                        Preview Email\n                      </button>\n                    </div>\n                  </div>\n                </ng-container>\n\n                <div *ngIf=\"editType() !== 'email'\" class=\"crm-form-actions\">\n                  <button\n                    ejs-button\n                    type=\"submit\"\n                    class=\"btn custom-btn addstoreBtn py-2\"\n                  >\n                    {{ saveLabel() }}\n                  </button>\n                  <a\n                    ejs-button\n                    [routerLink]=\"backRoute()\"\n                    class=\"btn custom-btn lightBtn py-2\"\n                    >Cancel</a\n                  >\n                </div>\n              </div>\n            </form>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n</main>\n@if (tokenDialogVisible()) {\n<ejs-dialog\n  header=\"Template Tokens\"\n  [visible]=\"true\"\n  [isModal]=\"true\"\n  [showCloseIcon]=\"true\"\n  width=\"600px\"\n  (close)=\"closeTemplateTokens()\"\n>\n  <ng-template #content>\n    @if (tokenLoading()) {\n    <p role=\"status\">Loading token definitions\u2026</p>\n    } @if (tokenError()) {\n    <p role=\"alert\">{{ tokenError() }}</p>\n    }\n    <ul>\n      @for (entry of tokenDefinitions(); track entry.token) {\n      <li><strong>{{ entry.token }}</strong> {{ entry.definition }}</li>\n      } @empty {\n      <li>This template has no defined tokens.</li>\n      }\n    </ul>\n  </ng-template>\n</ejs-dialog>\n} @if (templatePreviewVisible()) {\n<ejs-dialog\n  header=\"Preview Email\"\n  [visible]=\"true\"\n  [isModal]=\"true\"\n  [showCloseIcon]=\"true\"\n  width=\"850px\"\n  (close)=\"closeTemplatePreview()\"\n>\n  <ng-template #content>\n    <p>Action links are disabled in Preview Mode. No email is sent.</p>\n    @if (templatePreviewLoading()) {\n    <p role=\"status\">Loading email preview\u2026</p>\n    } @if (templatePreviewError()) {\n    <p role=\"alert\">{{ templatePreviewError() }}</p>\n    } @if (templatePreviewHtml()) {\n    <iframe\n      class=\"crm-email-preview\"\n      title=\"Email content preview\"\n      sandbox=\"\"\n      [srcdoc]=\"templatePreviewHtml()\"\n    ></iframe>\n    }\n  </ng-template>\n</ejs-dialog>\n}\n", styles: [":host ejs-richtexteditor.crm-template-body {\n  display: block;\n  min-width: 0;\n  max-width: 100%;\n}\n.crm-email-preview {\n  width: 100%;\n  min-height: 500px;\n  border: 1px solid #dadada;\n}\n.crm-template-actions {\n  margin-top: 1.5rem;\n  min-width: 0;\n}\n.crm-template-actions label {\n  display: block;\n  margin-bottom: 1rem;\n}\n.crm-template-action-buttons {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  margin: 1rem 0;\n}\n.crm-template-action {\n  border: 1px solid #dadada;\n  border-radius: 6px;\n  padding: 1rem;\n  margin: 1rem 0;\n  min-width: 0;\n}\n.crm-flyer-image img {\n  display: block;\n  max-width: 100%;\n  max-height: 420px;\n  object-fit: contain;\n  margin: 16px 0;\n}\n"] }]
    }], null, { templateBodyEditor: [{
            type: ViewChild,
            args: ["templateBodyEditor"]
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CrmEditPage, { className: "CrmEditPage", filePath: "src/app/features/crm/crm-edit.page.ts", lineNumber: 110 }); })();
function isCrmEditType(value) {
    return (value === "contact" ||
        value === "group" ||
        value === "note" ||
        value === "pledge" ||
        value === "document" ||
        value === "fromEmail" ||
        value === "template" ||
        value === "email" ||
        value === "payment");
}
function createTemplateAction(value = {}, flyer = false) {
    const required = [Validators.required, Validators.pattern(/\S/)];
    const trackable = value["trackable"] === true;
    return new FormGroup({
        name: new FormControl(stringValue(value["name"]), {
            nonNullable: true,
            validators: required,
        }),
        description: new FormControl(stringValue(value["description"]), {
            nonNullable: true,
            validators: flyer ? [] : required,
        }),
        action_label: new FormControl(stringValue(value["action_label"]), {
            nonNullable: true,
            validators: required,
        }),
        action_url: new FormControl(stringValue(value["action_url"]), {
            nonNullable: true,
            validators: required,
        }),
        action_id: new FormControl(stringValue(value["action_id"]), {
            nonNullable: true,
            validators: trackable ? required : [],
        }),
        trackable: new FormControl(trackable, { nonNullable: true }),
    });
}
function toOptions(response, keys, idKeys) {
    return arrayFromApi(response, ...keys).map((row) => ({
        ...row,
        id: crmId(row, ...idKeys),
        name: optionName(row),
    }));
}
function optionName(row) {
    const explicitName = stringValue(row["name"]);
    if (explicitName)
        return explicitName;
    const personName = `${stringValue(row["first_name"])} ${stringValue(row["last_name"])}`.trim();
    if (personName)
        return personName;
    return stringValue(row["email_address"] ??
        row["email"] ??
        row["subject"] ??
        row["from_email_address"]);
}
function valueArray(value) {
    if (Array.isArray(value))
        return value
            .map((item) => typeof item === "object" && item !== null
            ? crmId(item, "id", "contact_group_id", "contact_id")
            : stringValue(item))
            .filter(Boolean);
    if (value === undefined || value === null || value === "")
        return [];
    return [stringValue(value)];
}
function dateValue(value) {
    if (!value)
        return null;
    const calendarDate = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(stringValue(value));
    if (calendarDate)
        return new Date(Number(calendarDate[1]), Number(calendarDate[2]) - 1, Number(calendarDate[3]));
    const date = new Date(stringValue(value));
    return Number.isNaN(date.getTime()) ? null : date;
}
function boolValue(value, fallback) {
    if (typeof value === "boolean")
        return value;
    if (value === 1 || value === "1" || value === "true")
        return true;
    if (value === 0 || value === "0" || value === "false")
        return false;
    return fallback;
}
function stringValue(value) {
    return value === undefined || value === null ? "" : `${value}`;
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
