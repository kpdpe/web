import { confirmAction } from '../../shared/ui/confirm-action';
import { AccordionModule } from '@syncfusion/ej2-angular-navigations';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { GridModule, PageService, SortService, ToolbarService, SearchService, } from '@syncfusion/ej2-angular-grids';
import { firstValueFrom } from 'rxjs';
import { ResourceAttachmentComponent } from './resource-attachment.component';
import { publicAssetUrl, ResourceCenterService, } from '../../core/resource-center/resource-center.service';
import { appEnvironment } from '../../core/config/app-environment';
import { blankResource, ResourcePublishingService, } from '../../core/resource-center/resource-publishing.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-navigations";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@angular/forms";
import * as i4 from "@syncfusion/ej2-angular-dropdowns";
import * as i5 from "@syncfusion/ej2-angular-inputs";
import * as i6 from "@syncfusion/ej2-angular-grids";
const _c0 = () => ({ "aria-label": "Title" });
const _c1 = () => ({ "aria-label": "Format" });
const _c2 = () => ({ "aria-label": "Category" });
const _c3 = () => ({ "aria-label": "Summary" });
const _c4 = () => ({ "aria-label": "Article text or introduction" });
const _c5 = () => ({ "aria-label": "Author" });
const _c6 = () => ({ "aria-label": "Slug" });
const _c7 = () => ({ "aria-label": "Topics, separated by commas" });
const _c8 = () => ({ "aria-label": "Video URL" });
const _c9 = () => ({ "aria-label": "Article URL", "aria-describedby": "external-article-help" });
const _c10 = () => ({ "aria-label": "HTML document ID for CRM templates" });
const _c11 = () => ({ "aria-label": "PDF link for marketing emails" });
const _c12 = (a0, a1) => ["/resources/read", a0, a1];
const _c13 = () => ({ "aria-label": "Public resource link" });
const _forTrack0 = ($index, $item) => $item.kind;
function ResourceEditorPage_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 5);
    i0.ɵɵtext(1, " Local test preview. Resources and uploads are saved only on this computer. ");
    i0.ɵɵelementEnd();
} }
function ResourceEditorPage_ng_template_22_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 35);
    i0.ɵɵlistener("click", function ResourceEditorPage_ng_template_22_Conditional_2_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r6); const data_r4 = i0.ɵɵnextContext().$implicit; const ctx_r4 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r4.promote(data_r4)); });
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(1, "svg", 36);
    i0.ɵɵelement(2, "path", 37);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const data_r4 = i0.ɵɵnextContext().$implicit;
    const ctx_r4 = i0.ɵɵnextContext();
    i0.ɵɵproperty("disabled", ctx_r4.busy() || !ctx_r4.allowed() || data_r4.status === "archived");
    i0.ɵɵattribute("aria-label", "Promote " + data_r4.title + " to Production");
} }
function ResourceEditorPage_ng_template_22_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 28);
    i0.ɵɵlistener("click", function ResourceEditorPage_ng_template_22_Template_button_click_0_listener() { const data_r4 = i0.ɵɵrestoreView(_r3).$implicit; const ctx_r4 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r4.edit(data_r4.content_id)); });
    i0.ɵɵelement(1, "i", 29);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(2, ResourceEditorPage_ng_template_22_Conditional_2_Template, 3, 2, "button", 30);
    i0.ɵɵelementStart(3, "button", 31);
    i0.ɵɵlistener("click", function ResourceEditorPage_ng_template_22_Template_button_click_3_listener() { const data_r4 = i0.ɵɵrestoreView(_r3).$implicit; const ctx_r4 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r4.archive(data_r4)); });
    i0.ɵɵelement(4, "i", 32);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 33);
    i0.ɵɵlistener("click", function ResourceEditorPage_ng_template_22_Template_button_click_5_listener() { const data_r4 = i0.ɵɵrestoreView(_r3).$implicit; const ctx_r4 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r4.delete(data_r4)); });
    i0.ɵɵelement(6, "i", 34);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r4 = ctx.$implicit;
    const ctx_r4 = i0.ɵɵnextContext();
    i0.ɵɵproperty("disabled", ctx_r4.busy());
    i0.ɵɵattribute("aria-label", "Edit " + data_r4.title);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r4.canPromote ? 2 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r4.busy() || !ctx_r4.allowed() || data_r4.status === "archived");
    i0.ɵɵattribute("aria-label", "Archive " + data_r4.title);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r4.busy() || !ctx_r4.allowed());
    i0.ɵɵattribute("aria-label", "Permanently delete " + data_r4.title);
} }
function ResourceEditorPage_ng_template_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0, "No saved resources yet.");
} }
function ResourceEditorPage_Conditional_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 22);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r4 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r4.error());
} }
function ResourceEditorPage_Conditional_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 23);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r4 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r4.notice());
} }
function ResourceEditorPage_Conditional_29_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 38);
    i0.ɵɵlistener("click", function ResourceEditorPage_Conditional_29_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r7); const ctx_r4 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r4.load()); });
    i0.ɵɵtext(1, " Retry access ");
    i0.ɵɵelementEnd();
} }
function ResourceEditorPage_Conditional_30_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 25);
    i0.ɵɵtext(1, "Loading\u2026");
    i0.ɵɵelementEnd();
} }
function ResourceEditorPage_Conditional_31_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 39);
    i0.ɵɵlistener("click", function ResourceEditorPage_Conditional_31_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r8); const ctx_r4 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r4.cancelVideoUpload()); });
    i0.ɵɵtext(1, " Cancel video upload ");
    i0.ɵɵelementEnd();
} }
function ResourceEditorPage_Conditional_32_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0, " \u00B7 Unsaved changes ");
} }
function ResourceEditorPage_Conditional_32_Conditional_20_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label", 75);
    i0.ɵɵtext(1, "Article type");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "ejs-dropdownlist", 76);
    i0.ɵɵtwoWayListener("ngModelChange", function ResourceEditorPage_Conditional_32_Conditional_20_Template_ejs_dropdownlist_ngModelChange_2_listener($event) { i0.ɵɵrestoreView(_r10); const ctx_r4 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r4.selectedArticleType, $event) || (ctx_r4.selectedArticleType = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function ResourceEditorPage_Conditional_32_Conditional_20_Template_ejs_dropdownlist_ngModelChange_2_listener() { i0.ɵɵrestoreView(_r10); const ctx_r4 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r4.changed()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
} if (rf & 2) {
    const ctx_r4 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("popupHeight", ctx_r4.dropdownHeight(ctx_r4.articleOptions.length))("enabled", !ctx_r4.busy() && ctx_r4.allowed())("dataSource", ctx_r4.articleOptions)("fields", ctx_r4.optionFields);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r4.selectedArticleType);
    i0.ɵɵcontrol();
} }
function ResourceEditorPage_Conditional_32_Conditional_21_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 43)(1, "label", 77);
    i0.ɵɵtext(2, "Article URL");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ejs-textbox", 78);
    i0.ɵɵtwoWayListener("ngModelChange", function ResourceEditorPage_Conditional_32_Conditional_21_Template_ejs_textbox_ngModelChange_3_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r4 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r4.draft.external_url, $event) || (ctx_r4.draft.external_url = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function ResourceEditorPage_Conditional_32_Conditional_21_Template_ejs_textbox_ngModelChange_3_listener() { i0.ɵɵrestoreView(_r11); const ctx_r4 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r4.changed()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(4, "p", 79);
    i0.ɵɵtext(5, "Required. Read more opens this online article in a new tab. Article text and files are optional.");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r4 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(3, _c9))("enabled", !ctx_r4.busy() && ctx_r4.allowed());
    i0.ɵɵtwoWayProperty("ngModel", ctx_r4.draft.external_url);
    i0.ɵɵcontrol();
} }
function ResourceEditorPage_Conditional_32_Conditional_53_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "video", 80);
    i0.ɵɵlistener("error", function ResourceEditorPage_Conditional_32_Conditional_53_Template_video_error_0_listener() { i0.ɵɵrestoreView(_r12); const ctx_r4 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r4.videoPreviewError.set("Unable to play this video. Check its URL, access permissions, and encoding.")); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r4 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("src", ctx_r4.safeVideoUrl(), i0.ɵɵsanitizeUrl)("poster", ctx_r4.draft.hero_image_url);
} }
function ResourceEditorPage_Conditional_32_Conditional_54_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 68);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r4 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r4.videoPreviewError());
} }
function ResourceEditorPage_Conditional_32_For_63_Template(rf, ctx) { if (rf & 1) {
    const _r13 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-resource-attachment", 81);
    i0.ɵɵlistener("selectedFile", function ResourceEditorPage_Conditional_32_For_63_Template_app_resource_attachment_selectedFile_0_listener($event) { const attachment_r14 = i0.ɵɵrestoreView(_r13).$implicit; const ctx_r4 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r4.upload($event, attachment_r14.kind)); })("removed", function ResourceEditorPage_Conditional_32_For_63_Template_app_resource_attachment_removed_0_listener() { const attachment_r14 = i0.ɵɵrestoreView(_r13).$implicit; const ctx_r4 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r4.removeFile(attachment_r14.kind)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const attachment_r14 = ctx.$implicit;
    const ctx_r4 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("kind", attachment_r14.kind)("title", attachment_r14.title)("help", attachment_r14.help)("extensions", attachment_r14.extensions)("buttonLabel", attachment_r14.buttonLabel)("maxBytes", attachment_r14.maxBytes)("url", ctx_r4.attachmentUrl(attachment_r14.kind))("filename", attachment_r14.kind === "video" ? ctx_r4.draft.video_filename : ctx_r4.attachmentInfo()[attachment_r14.kind]?.name || "")("size", attachment_r14.kind === "video" ? ctx_r4.draft.video_size_bytes : ctx_r4.attachmentInfo()[attachment_r14.kind]?.size)("disabled", ctx_r4.busy() || !ctx_r4.allowed())("resourceKey", ctx_r4.draft.content_id)("progress", ctx_r4.uploadingKind() === attachment_r14.kind ? ctx_r4.uploadProgress() : "")("error", ctx_r4.uploadErrors()[attachment_r14.kind] || "");
} }
function ResourceEditorPage_Conditional_32_Conditional_64_ng_template_3_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 43)(1, "label", 83);
    i0.ɵɵtext(2, "Resource ID for CRM marketing templates");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-textbox", 84);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p", 66);
    i0.ɵɵtext(5, " Publish this resource, then select it in CRM Email Templates. The HTML stays in Resource Center. ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r4 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("readonly", true)("value", ctx_r4.draft.content_id);
} }
function ResourceEditorPage_Conditional_32_Conditional_64_ng_template_3_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 43)(1, "label", 85);
    i0.ɵɵtext(2, "HTML document ID for CRM templates");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-textbox", 86);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r4 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(4, _c10))("enabled", !ctx_r4.busy() && ctx_r4.allowed())("readonly", true)("value", ctx_r4.draft.html_document_id);
} }
function ResourceEditorPage_Conditional_32_Conditional_64_ng_template_3_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 43)(1, "label", 87);
    i0.ɵɵtext(2, "PDF link for marketing emails");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-textbox", 88);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r4 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(4, _c11))("enabled", !ctx_r4.busy() && ctx_r4.allowed())("readonly", true)("value", ctx_r4.draft.pdf_url);
} }
function ResourceEditorPage_Conditional_32_Conditional_64_ng_template_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, ResourceEditorPage_Conditional_32_Conditional_64_ng_template_3_Conditional_0_Template, 6, 2);
    i0.ɵɵconditionalCreate(1, ResourceEditorPage_Conditional_32_Conditional_64_ng_template_3_Conditional_1_Template, 4, 5, "div", 43);
    i0.ɵɵconditionalCreate(2, ResourceEditorPage_Conditional_32_Conditional_64_ng_template_3_Conditional_2_Template, 4, 5, "div", 43);
} if (rf & 2) {
    const ctx_r4 = i0.ɵɵnextContext(3);
    i0.ɵɵconditional(ctx_r4.draft.content_id ? 0 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r4.draft.html_document_id ? 1 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r4.draft.pdf_url ? 2 : -1);
} }
function ResourceEditorPage_Conditional_32_Conditional_64_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "ejs-accordion")(1, "e-accordionitems")(2, "e-accordionitem", 82);
    i0.ɵɵtemplate(3, ResourceEditorPage_Conditional_32_Conditional_64_ng_template_3_Template, 3, 3, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()();
} }
function ResourceEditorPage_Conditional_32_Conditional_68_Template(rf, ctx) { if (rf & 1) {
    const _r15 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 89);
    i0.ɵɵlistener("click", function ResourceEditorPage_Conditional_32_Conditional_68_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r15); const ctx_r4 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r4.publish(true)); });
    i0.ɵɵtext(1, " Publish resource ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r4 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r4.dirty());
} }
function ResourceEditorPage_Conditional_32_Conditional_69_Template(rf, ctx) { if (rf & 1) {
    const _r16 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 89);
    i0.ɵɵlistener("click", function ResourceEditorPage_Conditional_32_Conditional_69_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r16); const ctx_r4 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r4.publish(false)); });
    i0.ɵɵtext(1, " Unpublish ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "a", 90);
    i0.ɵɵtext(3, "View published page");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r4 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r4.dirty());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction2(2, _c12, ctx_r4.draft.content_id, ctx_r4.draft.slug));
} }
function ResourceEditorPage_Conditional_32_Conditional_70_Template(rf, ctx) { if (rf & 1) {
    const _r17 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 91);
    i0.ɵɵlistener("click", function ResourceEditorPage_Conditional_32_Conditional_70_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r17); const ctx_r4 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r4.archive()); });
    i0.ɵɵtext(1, " Archive ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r4 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r4.dirty());
} }
function ResourceEditorPage_Conditional_32_Conditional_71_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 43)(1, "label", 92);
    i0.ɵɵtext(2, "Public resource link");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(3, "ejs-textbox", 93);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r4 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(4, _c13))("enabled", !ctx_r4.busy() && ctx_r4.allowed())("readonly", true)("value", ctx_r4.publicLink());
} }
function ResourceEditorPage_Conditional_32_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 40);
    i0.ɵɵlistener("ngSubmit", function ResourceEditorPage_Conditional_32_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r9); const ctx_r4 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r4.save()); });
    i0.ɵɵelementStart(1, "fieldset", 41)(2, "legend");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p", 42);
    i0.ɵɵtext(5);
    i0.ɵɵconditionalCreate(6, ResourceEditorPage_Conditional_32_Conditional_6_Template, 1, 0);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 43)(8, "label", 44);
    i0.ɵɵtext(9, "Title");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "ejs-textbox", 45);
    i0.ɵɵtwoWayListener("ngModelChange", function ResourceEditorPage_Conditional_32_Template_ejs_textbox_ngModelChange_10_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r4 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r4.draft.title, $event) || (ctx_r4.draft.title = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function ResourceEditorPage_Conditional_32_Template_ejs_textbox_ngModelChange_10_listener() { i0.ɵɵrestoreView(_r9); const ctx_r4 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r4.changed()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div", 46)(12, "div", 43)(13, "label", 47);
    i0.ɵɵtext(14, "Format");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "ejs-dropdownlist", 48);
    i0.ɵɵtwoWayListener("ngModelChange", function ResourceEditorPage_Conditional_32_Template_ejs_dropdownlist_ngModelChange_15_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r4 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r4.selectedFormat, $event) || (ctx_r4.selectedFormat = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function ResourceEditorPage_Conditional_32_Template_ejs_dropdownlist_ngModelChange_15_listener() { i0.ɵɵrestoreView(_r9); const ctx_r4 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r4.changed()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "div", 43)(17, "label", 49);
    i0.ɵɵtext(18, "Category");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "ejs-dropdownlist", 50);
    i0.ɵɵtwoWayListener("ngModelChange", function ResourceEditorPage_Conditional_32_Template_ejs_dropdownlist_ngModelChange_19_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r4 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r4.draft.category, $event) || (ctx_r4.draft.category = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function ResourceEditorPage_Conditional_32_Template_ejs_dropdownlist_ngModelChange_19_listener() { i0.ɵɵrestoreView(_r9); const ctx_r4 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r4.changed()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(20, ResourceEditorPage_Conditional_32_Conditional_20_Template, 3, 5);
    i0.ɵɵconditionalCreate(21, ResourceEditorPage_Conditional_32_Conditional_21_Template, 6, 4, "div", 43);
    i0.ɵɵelementStart(22, "div", 43)(23, "label", 51);
    i0.ɵɵtext(24, "Summary");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "ejs-textbox", 52);
    i0.ɵɵtwoWayListener("ngModelChange", function ResourceEditorPage_Conditional_32_Template_ejs_textbox_ngModelChange_25_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r4 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r4.draft.summary, $event) || (ctx_r4.draft.summary = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function ResourceEditorPage_Conditional_32_Template_ejs_textbox_ngModelChange_25_listener() { i0.ɵɵrestoreView(_r9); const ctx_r4 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r4.changed()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "div", 43)(27, "label", 53);
    i0.ɵɵtext(28, "Article text or introduction");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "ejs-textbox", 54);
    i0.ɵɵtwoWayListener("ngModelChange", function ResourceEditorPage_Conditional_32_Template_ejs_textbox_ngModelChange_29_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r4 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r4.draft.body, $event) || (ctx_r4.draft.body = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function ResourceEditorPage_Conditional_32_Template_ejs_textbox_ngModelChange_29_listener() { i0.ɵɵrestoreView(_r9); const ctx_r4 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r4.changed()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "div", 46)(31, "div", 43)(32, "label", 55);
    i0.ɵɵtext(33, "Author");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "ejs-textbox", 56);
    i0.ɵɵtwoWayListener("ngModelChange", function ResourceEditorPage_Conditional_32_Template_ejs_textbox_ngModelChange_34_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r4 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r4.draft.author, $event) || (ctx_r4.draft.author = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function ResourceEditorPage_Conditional_32_Template_ejs_textbox_ngModelChange_34_listener() { i0.ɵɵrestoreView(_r9); const ctx_r4 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r4.changed()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(35, "div", 43)(36, "label", 57);
    i0.ɵɵtext(37, "Slug");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(38, "ejs-textbox", 58);
    i0.ɵɵtwoWayListener("ngModelChange", function ResourceEditorPage_Conditional_32_Template_ejs_textbox_ngModelChange_38_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r4 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r4.draft.slug, $event) || (ctx_r4.draft.slug = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function ResourceEditorPage_Conditional_32_Template_ejs_textbox_ngModelChange_38_listener() { i0.ɵɵrestoreView(_r9); const ctx_r4 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r4.changed()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(39, "div", 43)(40, "label", 59);
    i0.ɵɵtext(41, "Topics, separated by commas");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(42, "ejs-textbox", 60);
    i0.ɵɵlistener("ngModelChange", function ResourceEditorPage_Conditional_32_Template_ejs_textbox_ngModelChange_42_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r4 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r4.setTags($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(43, "label", 61)(44, "ejs-checkbox", 62);
    i0.ɵɵtwoWayListener("ngModelChange", function ResourceEditorPage_Conditional_32_Template_ejs_checkbox_ngModelChange_44_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r4 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r4.draft.featured, $event) || (ctx_r4.draft.featured = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function ResourceEditorPage_Conditional_32_Template_ejs_checkbox_ngModelChange_44_listener() { i0.ɵɵrestoreView(_r9); const ctx_r4 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r4.changed()); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵtext(45, " Feature this resource");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(46, "div", 63)(47, "div", 43)(48, "label", 64);
    i0.ɵɵtext(49, "Video URL");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(50, "ejs-textbox", 65);
    i0.ɵɵlistener("ngModelChange", function ResourceEditorPage_Conditional_32_Template_ejs_textbox_ngModelChange_50_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r4 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r4.setVideoUrl($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(51, "p", 66);
    i0.ɵɵtext(52, " Paste a direct HTTPS video link or upload an MP4 below. Use browser-ready H.264/AAC video. Uploaded videos are public marketing assets, even while the resource is a draft. ");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(53, ResourceEditorPage_Conditional_32_Conditional_53_Template, 1, 2, "video", 67);
    i0.ɵɵconditionalCreate(54, ResourceEditorPage_Conditional_32_Conditional_54_Template, 2, 1, "p", 68);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(55, "h2");
    i0.ɵɵtext(56, "Resource files");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(57, "p");
    i0.ɵɵtext(58, " Upload an HTML newsletter, a PDF, or both. HTML imports extract embedded images automatically. Images and PDFs can be up to 3 MiB each. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(59, "p");
    i0.ɵɵtext(60, " Uploaded files have shareable URLs, including files attached to drafts. Use this for public marketing materials. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(61, "div", 69);
    i0.ɵɵrepeaterCreate(62, ResourceEditorPage_Conditional_32_For_63_Template, 1, 13, "app-resource-attachment", 70, _forTrack0);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(64, ResourceEditorPage_Conditional_32_Conditional_64_Template, 5, 0, "ejs-accordion");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(65, "div", 71)(66, "button", 72);
    i0.ɵɵtext(67);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(68, ResourceEditorPage_Conditional_32_Conditional_68_Template, 2, 1, "button", 73);
    i0.ɵɵconditionalCreate(69, ResourceEditorPage_Conditional_32_Conditional_69_Template, 4, 5);
    i0.ɵɵconditionalCreate(70, ResourceEditorPage_Conditional_32_Conditional_70_Template, 2, 1, "button", 74);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(71, ResourceEditorPage_Conditional_32_Conditional_71_Template, 4, 5, "div", 43);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r4 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r4.busy() || !ctx_r4.allowed());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r4.draft.content_id ? "Edit resource" : "New draft");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" Status: ", ctx_r4.draft.status, " ");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r4.dirty() ? 6 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(50, _c0))("enabled", !ctx_r4.busy() && ctx_r4.allowed());
    i0.ɵɵtwoWayProperty("ngModel", ctx_r4.draft.title);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("popupHeight", ctx_r4.dropdownHeight(ctx_r4.formatOptions.length))("htmlAttributes", i0.ɵɵpureFunction0(51, _c1))("enabled", !ctx_r4.busy() && ctx_r4.allowed())("dataSource", ctx_r4.formatOptions)("fields", ctx_r4.optionFields);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r4.selectedFormat);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("popupHeight", ctx_r4.dropdownHeight(ctx_r4.categories().length))("htmlAttributes", i0.ɵɵpureFunction0(52, _c2))("enabled", !ctx_r4.busy() && ctx_r4.allowed())("dataSource", ctx_r4.categories())("fields", ctx_r4.categoryFields);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r4.draft.category);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r4.selectedFormat === "article" ? 20 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r4.draft.type === "external" ? 21 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(53, _c3))("enabled", !ctx_r4.busy() && ctx_r4.allowed())("multiline", true);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r4.draft.summary);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(54, _c4))("enabled", !ctx_r4.busy() && ctx_r4.allowed())("multiline", true);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r4.draft.body);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(55, _c5))("enabled", !ctx_r4.busy() && ctx_r4.allowed());
    i0.ɵɵtwoWayProperty("ngModel", ctx_r4.draft.author);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(56, _c6))("enabled", !ctx_r4.busy() && ctx_r4.allowed());
    i0.ɵɵtwoWayProperty("ngModel", ctx_r4.draft.slug);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(57, _c7))("enabled", !ctx_r4.busy() && ctx_r4.allowed())("ngModel", ctx_r4.draft.tags.join(", "));
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r4.draft.featured);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(58, _c8))("enabled", !ctx_r4.busy() && ctx_r4.allowed())("ngModel", ctx_r4.draft.video_url);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r4.safeVideoUrl() ? 53 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r4.videoPreviewError() ? 54 : -1);
    i0.ɵɵadvance(8);
    i0.ɵɵrepeater(ctx_r4.attachmentTypes);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r4.draft.html_document_id || ctx_r4.draft.pdf_url ? 64 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r4.draft.status === "published" ? "Save published changes" : "Save draft", " ");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r4.draft.content_id && ctx_r4.draft.status !== "published" ? 68 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r4.draft.content_id && ctx_r4.draft.status === "published" ? 69 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r4.draft.content_id && ctx_r4.draft.status !== "archived" ? 70 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r4.draft.content_id && ctx_r4.draft.status === "published" ? 71 : -1);
} }
export class ResourceEditorPage {
    localPreview = appEnvironment.localResourcePreview === true;
    publishing = inject(ResourcePublishingService);
    resources = inject(ResourceCenterService);
    canPromote = this.publishing.canPromote;
    pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
    dropdownHeight(optionCount) {
        const viewportHeight = typeof window === 'undefined' ? 800 : window.innerHeight;
        // Show the complete catalog when it fits; preserve scrolling on small screens.
        return `${Math.min(optionCount * 40 + 16, Math.max(160, viewportHeight - 120))}px`;
    }
    optionFields = { text: 'text', value: 'value' };
    categoryFields = { text: 'name', value: 'id' };
    formatOptions = [
        'newsletter',
        'article',
        'guide',
        'fundraising_tip',
        'product_update',
        'webinar',
        'case_study',
        'partner_resource',
        'ai_fundraising',
        'faq',
    ].map((value) => ({
        value,
        text: value.replaceAll('_', ' ').replace(/^./, (c) => c.toUpperCase()),
    }));
    articleOptions = [
        { value: 'article', text: 'Article' },
        { value: 'blog', text: 'Blog post' },
        { value: 'external', text: 'External Article' },
    ];
    items = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "items" }] : /* istanbul ignore next */ []));
    categories = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "categories" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    allowed = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "allowed" }] : /* istanbul ignore next */ []));
    dirty = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "dirty" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    notice = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "notice" }] : /* istanbul ignore next */ []));
    attachmentTypes = [
        {
            kind: 'video',
            title: 'Video recording',
            help: 'MP4 · Up to 1 GiB. Failed upload chunks retry automatically.',
            extensions: '.mp4',
            buttonLabel: 'Upload video',
            maxBytes: 1024 ** 3,
        },
        {
            kind: 'html',
            title: 'Newsletter HTML',
            help: 'HTML or HTM · Up to 20 MiB including embedded images.',
            extensions: '.html,.htm',
            buttonLabel: 'Upload HTML',
            maxBytes: 20 * 1024 * 1024,
        },
        {
            kind: 'pdf',
            title: 'PDF download',
            help: 'PDF · Up to 3 MiB. Available as a downloadable attachment.',
            extensions: '.pdf',
            buttonLabel: 'Upload PDF',
            maxBytes: 3 * 1024 * 1024,
        },
        {
            kind: 'cover',
            title: 'Cover image',
            help: 'PNG, JPG, GIF or WebP · Up to 3 MiB.',
            extensions: '.png,.jpg,.jpeg,.gif,.webp',
            buttonLabel: 'Upload image',
            maxBytes: 3 * 1024 * 1024,
        },
    ];
    attachmentInfo = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "attachmentInfo" }] : /* istanbul ignore next */ []));
    uploadingKind = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "uploadingKind" }] : /* istanbul ignore next */ []));
    uploadProgress = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "uploadProgress" }] : /* istanbul ignore next */ []));
    uploadErrors = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "uploadErrors" }] : /* istanbul ignore next */ []));
    draft = blankResource();
    videoPreviewError = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "videoPreviewError" }] : /* istanbul ignore next */ []));
    videoAbort;
    ngOnDestroy() {
        this.videoAbort?.abort();
    }
    cancelVideoUpload() {
        this.videoAbort?.abort();
    }
    safeVideoUrl() {
        return publicAssetUrl(this.draft.video_url);
    }
    setVideoUrl(value) {
        this.draft.video_url = value.trim();
        this.draft.video_document_id = '';
        this.draft.video_filename = '';
        this.draft.video_size_bytes = 0;
        this.videoPreviewError.set('');
        this.changed();
    }
    constructor() {
        void this.load();
    }
    async load() {
        await this.run(async () => {
            const [items, categories] = await Promise.all([
                this.publishing.list(),
                firstValueFrom(this.resources.getCategories()),
            ]);
            this.items.set(items);
            this.categories.set([...categories]);
            this.allowed.set(true);
        });
    }
    get selectedFormat() {
        return this.draft.type === 'external' ? 'article' : this.draft.type;
    }
    set selectedFormat(value) {
        this.draft.type = value;
        this.draft.article_type = value === 'article' ? 'article' : '';
        this.draft.external_url = '';
    }
    get selectedArticleType() {
        return this.draft.type === 'external' ? 'external' : this.draft.article_type || 'article';
    }
    set selectedArticleType(value) {
        this.draft.type = value === 'external' ? 'external' : 'article';
        this.draft.article_type = value === 'external' ? '' : value;
        if (value !== 'external')
            this.draft.external_url = '';
    }
    changed() {
        this.dirty.set(true);
        this.notice.set('');
    }
    setTags(value) {
        this.draft.tags = value
            .split(',')
            .map((tag) => tag.trim())
            .filter(Boolean);
        this.changed();
    }
    async newResource() {
        if (this.dirty() && !(await confirmAction('Discard unsaved changes?')))
            return;
        this.draft = blankResource();
        this.attachmentInfo.set({});
        this.uploadErrors.set({});
        this.dirty.set(false);
        this.error.set('');
        this.notice.set('');
    }
    async edit(id) {
        if (this.dirty() && !(await confirmAction('Discard unsaved changes?')))
            return;
        await this.run(async () => {
            this.draft = { ...blankResource(), ...(await this.publishing.get(id)) };
            this.attachmentInfo.set({});
            this.uploadErrors.set({});
            this.dirty.set(false);
        });
    }
    async save() {
        if (this.draft.video_url && !this.safeVideoUrl()) {
            this.error.set('Video URL must be an HTTPS URL without credentials.');
            return;
        }
        if (!this.draft.title.trim()) {
            this.error.set('Title is required.');
            return;
        }
        if (this.draft.title.length > 200 || this.draft.summary.length > 2000) {
            this.error.set('Title must be at most 200 characters and summary at most 2000 characters.');
            return;
        }
        await this.run(async () => {
            const id = await this.publishing.save(this.draft);
            this.draft = { ...blankResource(), ...(await this.publishing.get(id)) };
            this.dirty.set(false);
            this.items.set(await this.publishing.list());
            this.notice.set('Resource saved.');
        });
    }
    async publish(published) {
        await this.run(async () => {
            await this.publishing.setPublished(this.draft.content_id, published);
            this.draft = { ...blankResource(), ...(await this.publishing.get(this.draft.content_id)) };
            this.items.set(await this.publishing.list());
            this.notice.set(published
                ? 'Published. Your resource is available on the public website.'
                : 'Unpublished. The resource is now a draft.');
        });
    }
    async promote(item) {
        if (this.busy() || !this.allowed() || !this.canPromote || item.status === 'archived')
            return;
        if (this.dirty() && this.draft.content_id === item.content_id) {
            this.error.set('Save your changes before promoting this resource.');
            return;
        }
        if (!(await confirmAction(`Promote “${item.title}” to Production? This copies the saved resource and its files into a production draft. It does not publish it.`)))
            return;
        await this.run(async () => {
            const result = await this.publishing.promote(item.content_id);
            this.notice.set(result.reused
                ? `This revision was already promoted. Production resource ${result.content_id} is ${result.status}; it was not changed.`
                : `Production draft created: ${result.content_id}. Review and publish it from the production Resource Center.`);
        });
    }
    async archive(item = this.draft) {
        if (this.busy() || !this.allowed() || !item.content_id || item.status === 'archived')
            return;
        const discard = this.dirty() && this.draft.content_id === item.content_id
            ? ' Unsaved edits to this resource will be discarded.'
            : '';
        if (!(await confirmAction(`Archive “${item.title}”? This archives it and removes it from the public Resource Center. Existing file links remain available, and you can restore it later.${discard}`)))
            return;
        await this.run(async () => {
            await this.publishing.archive(item.content_id);
            if (this.draft.content_id === item.content_id) {
                this.draft = blankResource();
                this.attachmentInfo.set({});
                this.uploadErrors.set({});
                this.dirty.set(false);
            }
            this.items.update((items) => items.map((row) => row.content_id === item.content_id ? { ...row, status: 'archived' } : row));
            this.items.set(await this.publishing.list());
            this.notice.set('Resource archived and removed from the public Resource Center. Existing file links are unchanged.');
        });
    }
    async delete(item) {
        if (this.busy() || !this.allowed() || !item.content_id)
            return;
        const discard = this.dirty() && this.draft.content_id === item.content_id
            ? ' Unsaved edits to this resource will be discarded.'
            : '';
        if (!(await confirmAction(`Permanently delete “${item.title}”? This cannot be undone. Uploaded files remain available.${discard}`)))
            return;
        await this.run(async () => {
            await this.publishing.delete(item.content_id);
            if (this.draft.content_id === item.content_id) {
                this.draft = blankResource();
                this.attachmentInfo.set({});
                this.uploadErrors.set({});
                this.dirty.set(false);
            }
            this.items.update((items) => items.filter((row) => row.content_id !== item.content_id));
            this.notice.set('Resource permanently deleted. Uploaded files remain available.');
        });
    }
    attachmentUrl(kind) {
        if (kind === 'video')
            return this.draft.video_url;
        return kind === 'html'
            ? this.draft.html_url
            : kind === 'pdf'
                ? this.draft.pdf_url
                : this.draft.hero_image_url;
    }
    async upload(file, kind) {
        if (this.busy() || !this.allowed())
            return;
        this.uploadingKind.set(kind);
        this.uploadProgress.set('Uploading file…');
        this.uploadErrors.update((errors) => ({ ...errors, [kind]: '' }));
        await this.run(async () => {
            if (kind === 'video')
                this.videoAbort = new AbortController();
            const asset = kind === 'video'
                ? await this.publishing.uploadVideo(file, (percent) => this.uploadProgress.set(percent === 100 ? 'Upload complete' : `Uploading video: ${percent}%`), this.videoAbort.signal, this.draft.type)
                : kind === 'html'
                    ? await this.publishing.uploadNewsletter(file, (message) => this.uploadProgress.set(message), this.draft.type)
                    : await this.publishing.upload(file, this.draft.type);
            if (kind === 'video') {
                this.draft.video_document_id = asset.document_id;
                this.draft.video_url = asset.url;
                this.draft.video_filename = file.name;
                this.draft.video_size_bytes = asset.size_bytes;
                this.videoPreviewError.set('');
            }
            else if (kind === 'html') {
                this.draft.html_document_id = asset.document_id;
                this.draft.html_url = asset.url;
            }
            else if (kind === 'pdf') {
                this.draft.pdf_document_id = asset.document_id;
                this.draft.pdf_url = asset.url;
            }
            else {
                this.draft.hero_image_url = asset.url;
                this.draft.featured_image_url = asset.url;
            }
            this.attachmentInfo.update((info) => ({
                ...info,
                [kind]: { name: file.name, size: asset.size_bytes },
            }));
            this.changed();
            this.notice.set('File uploaded. Save the resource to keep this attachment.');
        });
        if (this.error())
            this.uploadErrors.update((errors) => ({ ...errors, [kind]: this.error() }));
        this.uploadingKind.set(null);
        this.uploadProgress.set('');
        this.videoAbort = undefined;
    }
    removeFile(kind) {
        if (this.busy() || !this.allowed())
            return;
        if (kind === 'video') {
            this.setVideoUrl('');
        }
        else if (kind === 'html') {
            this.draft.html_document_id = '';
            this.draft.html_url = '';
        }
        else if (kind === 'pdf') {
            this.draft.pdf_document_id = '';
            this.draft.pdf_url = '';
        }
        else {
            this.draft.hero_image_url = '';
            this.draft.featured_image_url = '';
        }
        this.attachmentInfo.update((info) => {
            const next = { ...info };
            delete next[kind];
            return next;
        });
        this.uploadErrors.update((errors) => ({ ...errors, [kind]: '' }));
        this.changed();
        this.notice.set('Attachment removed. Save the resource to keep this change.');
    }
    publicLink() {
        return `${window.location.origin}/resources/read/${encodeURIComponent(this.draft.content_id)}/${encodeURIComponent(this.draft.slug)}`;
    }
    async run(action) {
        if (this.busy())
            return;
        this.busy.set(true);
        this.error.set('');
        this.notice.set('');
        try {
            await action();
        }
        catch (error) {
            const failure = error;
            this.error.set(failure.error?.Message ||
                failure.error?.message ||
                (failure.status === 401 ? 'Sign in again to continue.' : failure.message) ||
                'The resource could not be saved. Please try again.');
            if (this.error().includes('publishing access'))
                this.allowed.set(false);
        }
        finally {
            this.busy.set(false);
        }
    }
    static ɵfac = function ResourceEditorPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ResourceEditorPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ResourceEditorPage, selectors: [["app-resource-editor-page"]], features: [i0.ɵɵProvidersFeature([PageService, SortService, ToolbarService, SearchService])], decls: 33, vars: 16, consts: [["resourceGrid", ""], ["template", ""], ["emptyRecordTemplate", ""], ["content", ""], [1, "terms-sections-list", "p-0", "resource-publishing"], ["role", "status", 1, "alert", "alert-info"], [1, "tabel-data", "table-preview-box", "bg-transparent"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-wrap", "operations-list-toolbar"], [1, "campaign-search", "web-search-box"], [1, "sr-only"], ["placeholder", "Search resources", 3, "input", "showClearButton"], ["aria-hidden", "true"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3", 3, "click", "disabled"], ["routerLink", "/resources", 1, "btn", "custom-btn", "lightBtn", "py-2", "ms-3", "mb-3"], [1, "table-responsive", "table-shield-box"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowSelection", "enableHover"], ["field", "title", "headerText", "Title", "width", "250", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "type", "headerText", "Format", "width", "150", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "category", "headerText", "Category", "width", "150", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "status", "headerText", "Status", "width", "120", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "290", "textAlign", "Center", "headerTextAlign", "Center"], [1, "tabel-data", "table-preview-box", "operations-edit-panel", "resource-form-card", "mt-4"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "status", 1, "alert", "alert-success"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", "py-2"], ["role", "status"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn"], [1, "edit-store-form-update"], ["ejs-button", "", "type", "button", "title", "Edit Resource", 1, "btn-apply", "editbtn", "resource-edit-action", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "title", "Promote to Production (creates a draft)", 1, "btn-apply", "resource-promote-action", 3, "disabled"], ["ejs-button", "", "type", "button", "title", "Archive resource", 1, "btn-apply", "resource-archive-action", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-archive"], ["ejs-button", "", "type", "button", "title", "Permanently delete resource", 1, "btn-apply", "resource-delete-action", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], ["ejs-button", "", "type", "button", "title", "Promote to Production (creates a draft)", 1, "btn-apply", "resource-promote-action", 3, "click", "disabled"], ["width", "22", "height", "22", "viewBox", "0 0 24 24", "fill", "none", "aria-hidden", "true", "focusable", "false"], ["d", "M12 16V3m-5 5 5-5 5 5M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", "py-2", 3, "click"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", 3, "click"], [1, "edit-store-form-update", 3, "ngSubmit"], [3, "disabled"], [1, "status-label"], [1, "resource-field"], ["for", "resource-field-1", 1, "form-lable-update"], ["id", "resource-field-1", "name", "title", "required", "", "maxlength", "200", 3, "ngModelChange", "htmlAttributes", "enabled", "ngModel"], [1, "editor-row"], ["for", "resource-type", 1, "form-lable-update"], ["id", "resource-type", "name", "type", 3, "ngModelChange", "popupHeight", "htmlAttributes", "enabled", "dataSource", "fields", "ngModel"], ["for", "resource-category", 1, "form-lable-update"], ["id", "resource-category", "name", "category", 3, "ngModelChange", "popupHeight", "htmlAttributes", "enabled", "dataSource", "fields", "ngModel"], ["for", "resource-field-2", 1, "form-lable-update"], ["id", "resource-field-2", "name", "summary", "rows", "3", "maxlength", "2000", 3, "ngModelChange", "htmlAttributes", "enabled", "multiline", "ngModel"], ["for", "resource-field-3", 1, "form-lable-update"], ["id", "resource-field-3", "name", "body", "rows", "8", 3, "ngModelChange", "htmlAttributes", "enabled", "multiline", "ngModel"], ["for", "resource-field-4", 1, "form-lable-update"], ["id", "resource-field-4", "name", "author", 3, "ngModelChange", "htmlAttributes", "enabled", "ngModel"], ["for", "resource-field-5", 1, "form-lable-update"], ["id", "resource-field-5", "name", "slug", "placeholder", "Generated from the title", 3, "ngModelChange", "htmlAttributes", "enabled", "ngModel"], ["for", "resource-field-6", 1, "form-lable-update"], ["id", "resource-field-6", "name", "tags", 3, "ngModelChange", "htmlAttributes", "enabled", "ngModel"], [1, "check"], ["name", "featured", 3, "ngModelChange", "ngModel"], [1, "uploads"], ["for", "resource-video-url", 1, "form-lable-update"], ["id", "resource-video-url", "name", "videoUrl", "placeholder", "https://resources.gogiveanywhere.com/webinars/video.mp4", 3, "ngModelChange", "htmlAttributes", "enabled", "ngModel"], [1, "text-muted"], ["controls", "", "playsinline", "", "preload", "metadata", "aria-label", "Resource video preview", 2, "width", "100%", "max-height", "420px", 3, "src", "poster"], ["role", "alert"], [1, "attachment-grid"], [3, "kind", "title", "help", "extensions", "buttonLabel", "maxBytes", "url", "filename", "size", "disabled", "resourceKey", "progress", "error"], [1, "editor-actions"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "greenBtn", "py-2"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", "py-2", 3, "disabled"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", "py-2", 3, "disabled"], ["for", "article-type", 1, "form-lable-update"], ["id", "article-type", "name", "articleType", 3, "ngModelChange", "popupHeight", "enabled", "dataSource", "fields", "ngModel"], ["for", "external-article-url", 1, "form-lable-update"], ["id", "external-article-url", "name", "externalUrl", "maxlength", "2048", "placeholder", "https://example.com/article", 3, "ngModelChange", "htmlAttributes", "enabled", "ngModel"], ["id", "external-article-help"], ["controls", "", "playsinline", "", "preload", "metadata", "aria-label", "Resource video preview", 2, "width", "100%", "max-height", "420px", 3, "error", "src", "poster"], [3, "selectedFile", "removed", "kind", "title", "help", "extensions", "buttonLabel", "maxBytes", "url", "filename", "size", "disabled", "resourceKey", "progress", "error"], ["header", "Links for marketing emails"], ["for", "resource-crm-id", 1, "form-lable-update"], ["id", "resource-crm-id", 3, "readonly", "value"], ["for", "resource-field-7", 1, "form-lable-update"], ["id", "resource-field-7", 3, "htmlAttributes", "enabled", "readonly", "value"], ["for", "resource-field-8", 1, "form-lable-update"], ["id", "resource-field-8", 3, "htmlAttributes", "enabled", "readonly", "value"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", "py-2", 3, "click", "disabled"], [1, "inline-link", 3, "routerLink"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", "py-2", 3, "click", "disabled"], ["for", "resource-field-9", 1, "form-lable-update"], ["id", "resource-field-9", 3, "htmlAttributes", "enabled", "readonly", "value"]], template: function ResourceEditorPage_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "section", 4);
            i0.ɵɵconditionalCreate(1, ResourceEditorPage_Conditional_1_Template, 2, 0, "p", 5);
            i0.ɵɵelementStart(2, "div", 6)(3, "div", 7)(4, "label", 8)(5, "span", 9);
            i0.ɵɵtext(6, "Search resources");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "ejs-textbox", 10);
            i0.ɵɵlistener("input", function ResourceEditorPage_Template_ejs_textbox_input_7_listener($event) { i0.ɵɵrestoreView(_r1); const resourceGrid_r2 = i0.ɵɵreference(15); return i0.ɵɵresetView(resourceGrid_r2.search($event.value || "")); });
            i0.ɵɵelementEnd();
            i0.ɵɵelement(8, "span", 11);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "button", 12);
            i0.ɵɵlistener("click", function ResourceEditorPage_Template_button_click_9_listener() { return ctx.newResource(); });
            i0.ɵɵtext(10, " Add Resource ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "a", 13);
            i0.ɵɵtext(12, "View public Resource Center");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(13, "div", 14)(14, "ejs-grid", 15, 0)(16, "e-columns");
            i0.ɵɵelement(17, "e-column", 16)(18, "e-column", 17)(19, "e-column", 18)(20, "e-column", 19);
            i0.ɵɵelementStart(21, "e-column", 20);
            i0.ɵɵtemplate(22, ResourceEditorPage_ng_template_22_Template, 7, 7, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(24, ResourceEditorPage_ng_template_24_Template, 1, 0, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(26, "div", 21);
            i0.ɵɵconditionalCreate(27, ResourceEditorPage_Conditional_27_Template, 2, 1, "p", 22);
            i0.ɵɵconditionalCreate(28, ResourceEditorPage_Conditional_28_Template, 2, 1, "p", 23);
            i0.ɵɵconditionalCreate(29, ResourceEditorPage_Conditional_29_Template, 2, 0, "button", 24);
            i0.ɵɵconditionalCreate(30, ResourceEditorPage_Conditional_30_Template, 2, 0, "p", 25);
            i0.ɵɵconditionalCreate(31, ResourceEditorPage_Conditional_31_Template, 2, 0, "button", 26);
            i0.ɵɵconditionalCreate(32, ResourceEditorPage_Conditional_32_Template, 72, 59, "form", 27);
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵattribute("aria-busy", ctx.busy());
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.localPreview ? 1 : -1);
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("showClearButton", true);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.busy() || !ctx.allowed());
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("dataSource", ctx.items())("allowSorting", true)("allowPaging", true)("pageSettings", ctx.pageSettings)("allowSelection", false)("enableHover", false);
            i0.ɵɵadvance(13);
            i0.ɵɵconditional(ctx.error() ? 27 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.notice() ? 28 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(!ctx.allowed() && !ctx.busy() ? 29 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.busy() ? 30 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.uploadingKind() === "video" ? 31 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.allowed() ? 32 : -1);
        } }, dependencies: [AccordionModule, i1.AccordionComponent, i1.AccordionItemDirective, i1.AccordionItemsDirective, CheckBoxModule, i2.CheckBoxComponent, ResourceAttachmentComponent,
            FormsModule, i3.ɵNgNoValidate, i3.NgControlStatus, i3.NgControlStatusGroup, i3.RequiredValidator, i3.MaxLengthValidator, i3.NgModel, i3.NgForm, RouterLink,
            ButtonModule, i2.ButtonComponent, DropDownListModule, i4.DropDownListComponent, TextBoxModule, i5.TextBoxComponent, GridModule, i6.GridComponent, i6.ColumnDirective, i6.ColumnsDirective, i6.AggregateColumnDirective, i6.AggregateColumnsDirective], styles: ["[_nghost-%COMP%] {\n  display: block;\n  min-width: 0;\n  width: 100%;\n}\n.resource-edit-action[_ngcontent-%COMP%] {\n  color: #24883b;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 40px;\n  min-height: 40px;\n  padding: 8px;\n}\n.resource-promote-action[_ngcontent-%COMP%] {\n  color: #54258b;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 40px;\n  min-height: 40px;\n  padding: 8px;\n  margin-left: 4px;\n}\n.resource-promote-action[_ngcontent-%COMP%]:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.resource-promote-action[_ngcontent-%COMP%]:hover:not(:disabled) {\n  color: #35135d;\n}\n.resource-delete-action[_ngcontent-%COMP%] {\n  color: #c9364f;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 40px;\n  min-height: 40px;\n  padding: 8px;\n  margin-left: 4px;\n}\n.resource-delete-action[_ngcontent-%COMP%]:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.resource-delete-action[_ngcontent-%COMP%]:hover:not(:disabled) {\n  color: #982139;\n}\n.resource-edit-action[_ngcontent-%COMP%]:hover {\n  color: #17642a;\n}\nfieldset[_ngcontent-%COMP%] {\n  border: 0;\n  padding: 0;\n  margin: 0;\n  min-width: 0;\n}\nlegend[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  margin-bottom: 1rem;\n}\nlabel[_ngcontent-%COMP%] {\n  display: block;\n  margin: 1rem 0 0.5rem;\n}\n.operations-list-toolbar[_ngcontent-%COMP%] {\n  align-items: flex-start;\n  gap: 0;\n}\n.operations-list-toolbar[_ngcontent-%COMP%]   .web-search-box[_ngcontent-%COMP%] {\n  margin: 0 0 1rem;\n}\n.operations-list-toolbar[_ngcontent-%COMP%]   .custom-btn[_ngcontent-%COMP%] {\n  min-height: 44px;\n  text-transform: none;\n}\n.editor-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n  gap: 0 24px;\n}\n.resource-field[_ngcontent-%COMP%] {\n  min-width: 0;\n  margin-bottom: 18px;\n}\n.resource-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  margin: 0 0 8px;\n}\n.check[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  align-items: center;\n}\n.uploads[_ngcontent-%COMP%] {\n  border-top: 1px solid #dee2e6;\n  margin-top: 1.5rem;\n  padding-top: 1rem;\n}\n.uploads[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n}\n.uploads[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  overflow-wrap: anywhere;\n}\n.editor-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  margin: 1.5rem 0;\n  align-items: center;\n}\n.attachment-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));\n  gap: 16px;\n  margin-top: 24px;\n}\n.attachment-marketing-links[_ngcontent-%COMP%] {\n  margin-top: 20px;\n  padding: 16px;\n  border: 1px solid #dfe3eb;\n  border-radius: 8px;\n}\n.attachment-marketing-links[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] {\n  cursor: pointer;\n  color: #54258b;\n  font-weight: 600;\n}\n.attachment-marketing-links[_ngcontent-%COMP%]   .resource-field[_ngcontent-%COMP%] {\n  margin-top: 16px;\n}\n.table-responsive[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n@media (max-width: 767px) {\n  .editor-row[_ngcontent-%COMP%] {\n    display: block;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ResourceEditorPage, [{
        type: Component,
        args: [{ selector: 'app-resource-editor-page', imports: [
                    AccordionModule,
                    CheckBoxModule,
                    ResourceAttachmentComponent,
                    FormsModule,
                    RouterLink,
                    ButtonModule,
                    DropDownListModule,
                    TextBoxModule,
                    GridModule,
                ], providers: [PageService, SortService, ToolbarService, SearchService], template: "<section\r\n  class=\"terms-sections-list p-0 resource-publishing\"\r\n  [attr.aria-busy]=\"busy()\"\r\n>\r\n  @if (localPreview) {\r\n  <p role=\"status\" class=\"alert alert-info\">\r\n    Local test preview. Resources and uploads are saved only on this computer.\r\n  </p>\r\n  }\r\n  <div class=\"tabel-data table-preview-box bg-transparent\">\r\n    <div\r\n      class=\"table-top-btns d-flex justify-content-start flex-wrap operations-list-toolbar\"\r\n    >\r\n      <label class=\"campaign-search web-search-box\">\r\n        <span class=\"sr-only\">Search resources</span>\r\n        <ejs-textbox\r\n          placeholder=\"Search resources\"\r\n          (input)=\"resourceGrid.search($event.value || '')\"\r\n          [showClearButton]=\"true\"\r\n        />\r\n        <span aria-hidden=\"true\"></span>\r\n      </label>\r\n      <button\r\n        ejs-button\r\n        type=\"button\"\r\n        class=\"btn custom-btn addstoreBtn py-2 mb-3\"\r\n        [disabled]=\"busy() || !allowed()\"\r\n        (click)=\"newResource()\"\r\n      >\r\n        Add Resource\r\n      </button>\r\n      <a routerLink=\"/resources\" class=\"btn custom-btn lightBtn py-2 ms-3 mb-3\"\r\n        >View public Resource Center</a\r\n      >\r\n    </div>\r\n    <div class=\"table-responsive table-shield-box\">\r\n      <ejs-grid\r\n        #resourceGrid\r\n        [dataSource]=\"items()\"\r\n        [allowSorting]=\"true\"\r\n        [allowPaging]=\"true\"\r\n        [pageSettings]=\"pageSettings\"\r\n        [allowSelection]=\"false\"\r\n        [enableHover]=\"false\"\r\n        class=\"campaign-sync-grid table table-striped table-bordered\"\r\n      >\r\n        <e-columns>\r\n          <e-column\r\n            field=\"title\"\r\n            headerText=\"Title\"\r\n            width=\"250\"\r\n            clipMode=\"EllipsisWithTooltip\"\r\n            textAlign=\"Left\"\r\n            headerTextAlign=\"Left\"\r\n          ></e-column>\r\n          <e-column\r\n            field=\"type\"\r\n            headerText=\"Format\"\r\n            width=\"150\"\r\n            textAlign=\"Left\"\r\n            headerTextAlign=\"Left\"\r\n          ></e-column>\r\n          <e-column\r\n            field=\"category\"\r\n            headerText=\"Category\"\r\n            width=\"150\"\r\n            textAlign=\"Left\"\r\n            headerTextAlign=\"Left\"\r\n          ></e-column>\r\n          <e-column\r\n            field=\"status\"\r\n            headerText=\"Status\"\r\n            width=\"120\"\r\n            textAlign=\"Left\"\r\n            headerTextAlign=\"Left\"\r\n          ></e-column>\r\n          <e-column\r\n            headerText=\"Action\"\r\n            width=\"290\"\r\n            textAlign=\"Center\"\r\n            headerTextAlign=\"Center\"\r\n          >\r\n            <ng-template #template let-data>\r\n              <button\r\n                ejs-button\r\n                type=\"button\"\r\n                class=\"btn-apply editbtn resource-edit-action\"\r\n                [disabled]=\"busy()\"\r\n                (click)=\"edit(data.content_id)\"\r\n                [attr.aria-label]=\"'Edit ' + data.title\"\r\n                title=\"Edit Resource\"\r\n              >\r\n                <i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i>\r\n              </button>\r\n              @if (canPromote) {\r\n              <button\r\n                ejs-button\r\n                type=\"button\"\r\n                class=\"btn-apply resource-promote-action\"\r\n                [disabled]=\"busy() || !allowed() || data.status === 'archived'\"\r\n                (click)=\"promote(data)\"\r\n                [attr.aria-label]=\"'Promote ' + data.title + ' to Production'\"\r\n                title=\"Promote to Production (creates a draft)\"\r\n              >\r\n                <svg\r\n                  width=\"22\"\r\n                  height=\"22\"\r\n                  viewBox=\"0 0 24 24\"\r\n                  fill=\"none\"\r\n                  aria-hidden=\"true\"\r\n                  focusable=\"false\"\r\n                >\r\n                  <path\r\n                    d=\"M12 16V3m-5 5 5-5 5 5M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5\"\r\n                    stroke=\"currentColor\"\r\n                    stroke-width=\"2\"\r\n                    stroke-linecap=\"round\"\r\n                    stroke-linejoin=\"round\"\r\n                  />\r\n                </svg>\r\n              </button>\r\n              }\r\n              <button\r\n                ejs-button\r\n                type=\"button\"\r\n                class=\"btn-apply resource-archive-action\"\r\n                [disabled]=\"busy() || !allowed() || data.status === 'archived'\"\r\n                (click)=\"archive(data)\"\r\n                [attr.aria-label]=\"'Archive ' + data.title\"\r\n                title=\"Archive resource\"\r\n              >\r\n                <i class=\"bi bi-archive\" aria-hidden=\"true\"></i>\r\n              </button>\r\n              <button\r\n                ejs-button\r\n                type=\"button\"\r\n                class=\"btn-apply resource-delete-action\"\r\n                [disabled]=\"busy() || !allowed()\"\r\n                (click)=\"delete(data)\"\r\n                [attr.aria-label]=\"'Permanently delete ' + data.title\"\r\n                title=\"Permanently delete resource\"\r\n              >\r\n                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\r\n              </button>\r\n            </ng-template>\r\n          </e-column>\r\n        </e-columns>\r\n        <ng-template #emptyRecordTemplate>No saved resources yet.</ng-template>\r\n      </ejs-grid>\r\n    </div>\r\n  </div>\r\n  <div\r\n    class=\"tabel-data table-preview-box operations-edit-panel resource-form-card mt-4\"\r\n  >\r\n    @if (error()) {\r\n    <p role=\"alert\" class=\"alert alert-danger\">{{ error() }}</p>\r\n    } @if (notice()) {\r\n    <p role=\"status\" class=\"alert alert-success\">{{ notice() }}</p>\r\n    } @if (!allowed() && !busy()) {\r\n    <button\r\n      ejs-button\r\n      type=\"button\"\r\n      class=\"btn custom-btn lightBtn py-2\"\r\n      (click)=\"load()\"\r\n    >\r\n      Retry access\r\n    </button>\r\n    } @if (busy()) {\r\n    <p role=\"status\">Loading\u2026</p>\r\n    } @if (uploadingKind() === 'video') {\r\n    <button\r\n      ejs-button\r\n      type=\"button\"\r\n      class=\"btn custom-btn lightBtn\"\r\n      (click)=\"cancelVideoUpload()\"\r\n    >\r\n      Cancel video upload\r\n    </button>\r\n    } @if (allowed()) {\r\n    <form class=\"edit-store-form-update\" (ngSubmit)=\"save()\">\r\n      <fieldset [disabled]=\"busy() || !allowed()\">\r\n        <legend>{{ draft.content_id ? 'Edit resource' : 'New draft' }}</legend>\r\n        <p class=\"status-label\">\r\n          Status: {{ draft.status }} @if (dirty()) { \u00B7 Unsaved changes }\r\n        </p>\r\n        <div class=\"resource-field\">\r\n          <label class=\"form-lable-update\" for=\"resource-field-1\">Title</label\r\n          ><ejs-textbox\r\n            id=\"resource-field-1\"\r\n            [htmlAttributes]=\"{ 'aria-label': 'Title' }\"\r\n            [enabled]=\"!busy() && allowed()\"\r\n            name=\"title\"\r\n            required\r\n            maxlength=\"200\"\r\n            [(ngModel)]=\"draft.title\"\r\n            (ngModelChange)=\"changed()\"\r\n          ></ejs-textbox>\r\n        </div>\r\n        <div class=\"editor-row\">\r\n          <div class=\"resource-field\">\r\n            <label class=\"form-lable-update\" for=\"resource-type\">Format</label>\r\n            <ejs-dropdownlist\r\n              id=\"resource-type\"\r\n              [popupHeight]=\"dropdownHeight(formatOptions.length)\"\r\n              [htmlAttributes]=\"{ 'aria-label': 'Format' }\"\r\n              name=\"type\"\r\n              [enabled]=\"!busy() && allowed()\"\r\n              [dataSource]=\"formatOptions\"\r\n              [fields]=\"optionFields\"\r\n              [(ngModel)]=\"selectedFormat\"\r\n              (ngModelChange)=\"changed()\"\r\n            ></ejs-dropdownlist>\r\n          </div>\r\n          <div class=\"resource-field\">\r\n            <label class=\"form-lable-update\" for=\"resource-category\"\r\n              >Category</label\r\n            >\r\n            <ejs-dropdownlist\r\n              id=\"resource-category\"\r\n              [popupHeight]=\"dropdownHeight(categories().length)\"\r\n              [htmlAttributes]=\"{ 'aria-label': 'Category' }\"\r\n              name=\"category\"\r\n              [enabled]=\"!busy() && allowed()\"\r\n              [dataSource]=\"categories()\"\r\n              [fields]=\"categoryFields\"\r\n              [(ngModel)]=\"draft.category\"\r\n              (ngModelChange)=\"changed()\"\r\n            ></ejs-dropdownlist>\r\n          </div>\r\n        </div>\r\n        @if (selectedFormat === 'article') {\r\n        <label class=\"form-lable-update\" for=\"article-type\">Article type</label>\r\n        <ejs-dropdownlist\r\n          id=\"article-type\"\r\n              [popupHeight]=\"dropdownHeight(articleOptions.length)\"\r\n          name=\"articleType\"\r\n          [enabled]=\"!busy() && allowed()\"\r\n          [dataSource]=\"articleOptions\"\r\n          [fields]=\"optionFields\"\r\n          [(ngModel)]=\"selectedArticleType\"\r\n          (ngModelChange)=\"changed()\"\r\n        ></ejs-dropdownlist>\r\n        }\r\n        @if (draft.type === 'external') {\r\n          <div class=\"resource-field\">\r\n            <label class=\"form-lable-update\" for=\"external-article-url\">Article URL</label>\r\n            <ejs-textbox id=\"external-article-url\" name=\"externalUrl\"\r\n              [htmlAttributes]=\"{ 'aria-label': 'Article URL', 'aria-describedby': 'external-article-help' }\"\r\n              [enabled]=\"!busy() && allowed()\" maxlength=\"2048\"\r\n              placeholder=\"https://example.com/article\"\r\n              [(ngModel)]=\"draft.external_url\" (ngModelChange)=\"changed()\"></ejs-textbox>\r\n            <p id=\"external-article-help\">Required. Read more opens this online article in a new tab. Article text and files are optional.</p>\r\n          </div>\r\n        }\r\n        <div class=\"resource-field\">\r\n          <label class=\"form-lable-update\" for=\"resource-field-2\">Summary</label\r\n          ><ejs-textbox\r\n            id=\"resource-field-2\"\r\n            [htmlAttributes]=\"{ 'aria-label': 'Summary' }\"\r\n            [enabled]=\"!busy() && allowed()\"\r\n            [multiline]=\"true\"\r\n            name=\"summary\"\r\n            rows=\"3\"\r\n            maxlength=\"2000\"\r\n            [(ngModel)]=\"draft.summary\"\r\n            (ngModelChange)=\"changed()\"\r\n          ></ejs-textbox>\r\n        </div>\r\n        <div class=\"resource-field\">\r\n          <label class=\"form-lable-update\" for=\"resource-field-3\"\r\n            >Article text or introduction</label\r\n          ><ejs-textbox\r\n            id=\"resource-field-3\"\r\n            [htmlAttributes]=\"{ 'aria-label': 'Article text or introduction' }\"\r\n            [enabled]=\"!busy() && allowed()\"\r\n            [multiline]=\"true\"\r\n            name=\"body\"\r\n            rows=\"8\"\r\n            [(ngModel)]=\"draft.body\"\r\n            (ngModelChange)=\"changed()\"\r\n          ></ejs-textbox>\r\n        </div>\r\n        <div class=\"editor-row\">\r\n          <div class=\"resource-field\">\r\n            <label class=\"form-lable-update\" for=\"resource-field-4\"\r\n              >Author</label\r\n            ><ejs-textbox\r\n              id=\"resource-field-4\"\r\n              [htmlAttributes]=\"{ 'aria-label': 'Author' }\"\r\n              [enabled]=\"!busy() && allowed()\"\r\n              name=\"author\"\r\n              [(ngModel)]=\"draft.author\"\r\n              (ngModelChange)=\"changed()\"\r\n            ></ejs-textbox>\r\n          </div>\r\n          <div class=\"resource-field\">\r\n            <label class=\"form-lable-update\" for=\"resource-field-5\">Slug</label\r\n            ><ejs-textbox\r\n              id=\"resource-field-5\"\r\n              [htmlAttributes]=\"{ 'aria-label': 'Slug' }\"\r\n              [enabled]=\"!busy() && allowed()\"\r\n              name=\"slug\"\r\n              [(ngModel)]=\"draft.slug\"\r\n              (ngModelChange)=\"changed()\"\r\n              placeholder=\"Generated from the title\"\r\n            ></ejs-textbox>\r\n          </div>\r\n        </div>\r\n        <div class=\"resource-field\">\r\n          <label class=\"form-lable-update\" for=\"resource-field-6\"\r\n            >Topics, separated by commas</label\r\n          ><ejs-textbox\r\n            id=\"resource-field-6\"\r\n            [htmlAttributes]=\"{ 'aria-label': 'Topics, separated by commas' }\"\r\n            [enabled]=\"!busy() && allowed()\"\r\n            name=\"tags\"\r\n            [ngModel]=\"draft.tags.join(', ')\"\r\n            (ngModelChange)=\"setTags($event)\"\r\n          ></ejs-textbox>\r\n        </div>\r\n        <label class=\"check\"\r\n          ><ejs-checkbox\r\n            name=\"featured\"\r\n            [(ngModel)]=\"draft.featured\"\r\n            (ngModelChange)=\"changed()\"\r\n          />\r\n          Feature this resource</label\r\n        >\r\n\r\n        <div class=\"uploads\">\r\n          <div class=\"resource-field\">\r\n            <label class=\"form-lable-update\" for=\"resource-video-url\"\r\n              >Video URL</label\r\n            >\r\n            <ejs-textbox\r\n              id=\"resource-video-url\"\r\n              name=\"videoUrl\"\r\n              [htmlAttributes]=\"{ 'aria-label': 'Video URL' }\"\r\n              [enabled]=\"!busy() && allowed()\"\r\n              [ngModel]=\"draft.video_url\"\r\n              (ngModelChange)=\"setVideoUrl($event)\"\r\n              placeholder=\"https://resources.gogiveanywhere.com/webinars/video.mp4\"\r\n            />\r\n            <p class=\"text-muted\">\r\n              Paste a direct HTTPS video link or upload an MP4 below. Use\r\n              browser-ready H.264/AAC video. Uploaded videos are public\r\n              marketing assets, even while the resource is a draft.\r\n            </p>\r\n            @if (safeVideoUrl()) {\r\n            <video\r\n              controls\r\n              playsinline\r\n              preload=\"metadata\"\r\n              [src]=\"safeVideoUrl()\"\r\n              [poster]=\"draft.hero_image_url\"\r\n              aria-label=\"Resource video preview\"\r\n              style=\"width: 100%; max-height: 420px\"\r\n              (error)=\"\r\n                    videoPreviewError.set(\r\n                      'Unable to play this video. Check its URL, access permissions, and encoding.'\r\n                    )\r\n                  \"\r\n            ></video>\r\n            } @if (videoPreviewError()) {\r\n            <p role=\"alert\">{{ videoPreviewError() }}</p>\r\n            }\r\n          </div>\r\n          <h2>Resource files</h2>\r\n          <p>\r\n            Upload an HTML newsletter, a PDF, or both. HTML imports extract\r\n            embedded images automatically. Images and PDFs can be up to 3 MiB\r\n            each.\r\n          </p>\r\n          <p>\r\n            Uploaded files have shareable URLs, including files attached to\r\n            drafts. Use this for public marketing materials.\r\n          </p>\r\n          <div class=\"attachment-grid\">\r\n            @for (attachment of attachmentTypes; track attachment.kind) {\r\n            <app-resource-attachment\r\n              [kind]=\"attachment.kind\"\r\n              [title]=\"attachment.title\"\r\n              [help]=\"attachment.help\"\r\n              [extensions]=\"attachment.extensions\"\r\n              [buttonLabel]=\"attachment.buttonLabel\"\r\n              [maxBytes]=\"attachment.maxBytes\"\r\n              [url]=\"attachmentUrl(attachment.kind)\"\r\n              [filename]=\"\r\n                    attachment.kind === 'video'\r\n                      ? draft.video_filename\r\n                      : attachmentInfo()[attachment.kind]?.name || ''\r\n                  \"\r\n              [size]=\"\r\n                    attachment.kind === 'video'\r\n                      ? draft.video_size_bytes\r\n                      : attachmentInfo()[attachment.kind]?.size\r\n                  \"\r\n              [disabled]=\"busy() || !allowed()\"\r\n              [resourceKey]=\"draft.content_id\"\r\n              [progress]=\"uploadingKind() === attachment.kind ? uploadProgress() : ''\"\r\n              [error]=\"uploadErrors()[attachment.kind] || ''\"\r\n              (selectedFile)=\"upload($event, attachment.kind)\"\r\n              (removed)=\"removeFile(attachment.kind)\"\r\n            />\r\n            }\r\n          </div>\r\n          @if (draft.html_document_id || draft.pdf_url) {\r\n          <ejs-accordion\r\n            ><e-accordionitems\r\n              ><e-accordionitem header=\"Links for marketing emails\"\r\n                ><ng-template #content>\r\n                  @if (draft.content_id) {\r\n                  <div class=\"resource-field\">\r\n                    <label class=\"form-lable-update\" for=\"resource-crm-id\"\r\n                      >Resource ID for CRM marketing templates</label\r\n                    ><ejs-textbox\r\n                      id=\"resource-crm-id\"\r\n                      [readonly]=\"true\"\r\n                      [value]=\"draft.content_id\"\r\n                    ></ejs-textbox>\r\n                  </div>\r\n                  <p class=\"text-muted\">\r\n                    Publish this resource, then select it in CRM Email\r\n                    Templates. The HTML stays in Resource Center.\r\n                  </p>\r\n                  } @if (draft.html_document_id) {\r\n                  <div class=\"resource-field\">\r\n                    <label class=\"form-lable-update\" for=\"resource-field-7\"\r\n                      >HTML document ID for CRM templates</label\r\n                    ><ejs-textbox\r\n                      id=\"resource-field-7\"\r\n                      [htmlAttributes]=\"{\r\n                              'aria-label': 'HTML document ID for CRM templates',\r\n                            }\"\r\n                      [enabled]=\"!busy() && allowed()\"\r\n                      [readonly]=\"true\"\r\n                      [value]=\"draft.html_document_id\"\r\n                    ></ejs-textbox>\r\n                  </div>\r\n                  } @if (draft.pdf_url) {\r\n                  <div class=\"resource-field\">\r\n                    <label class=\"form-lable-update\" for=\"resource-field-8\"\r\n                      >PDF link for marketing emails</label\r\n                    ><ejs-textbox\r\n                      id=\"resource-field-8\"\r\n                      [htmlAttributes]=\"{ 'aria-label': 'PDF link for marketing emails' }\"\r\n                      [enabled]=\"!busy() && allowed()\"\r\n                      [readonly]=\"true\"\r\n                      [value]=\"draft.pdf_url\"\r\n                    ></ejs-textbox>\r\n                  </div>\r\n                  }</ng-template\r\n                ></e-accordionitem\r\n              ></e-accordionitems\r\n            ></ejs-accordion\r\n          >\r\n          }\r\n        </div>\r\n        <div class=\"editor-actions\">\r\n          <button ejs-button type=\"submit\" class=\"btn custom-btn greenBtn py-2\">\r\n            {{ draft.status === 'published' ? 'Save published changes' : 'Save\r\n            draft' }}\r\n          </button>\r\n          @if (draft.content_id && draft.status !== 'published') {\r\n          <button\r\n            ejs-button\r\n            type=\"button\"\r\n            class=\"btn custom-btn lightBtn py-2\"\r\n            [disabled]=\"dirty()\"\r\n            (click)=\"publish(true)\"\r\n          >\r\n            Publish resource\r\n          </button>\r\n          } @if (draft.content_id && draft.status === 'published') {\r\n          <button\r\n            ejs-button\r\n            type=\"button\"\r\n            class=\"btn custom-btn lightBtn py-2\"\r\n            [disabled]=\"dirty()\"\r\n            (click)=\"publish(false)\"\r\n          >\r\n            Unpublish\r\n          </button>\r\n          <a\r\n            [routerLink]=\"['/resources/read', draft.content_id, draft.slug]\"\r\n            class=\"inline-link\"\r\n            >View published page</a\r\n          >\r\n          } @if (draft.content_id && draft.status !== 'archived') {\r\n          <button\r\n            ejs-button\r\n            type=\"button\"\r\n            class=\"btn custom-btn pinkBtn py-2\"\r\n            [disabled]=\"dirty()\"\r\n            (click)=\"archive()\"\r\n          >\r\n            Archive\r\n          </button>\r\n          }\r\n        </div>\r\n        @if (draft.content_id && draft.status === 'published') {\r\n        <div class=\"resource-field\">\r\n          <label class=\"form-lable-update\" for=\"resource-field-9\"\r\n            >Public resource link</label\r\n          ><ejs-textbox\r\n            id=\"resource-field-9\"\r\n            [htmlAttributes]=\"{ 'aria-label': 'Public resource link' }\"\r\n            [enabled]=\"!busy() && allowed()\"\r\n            [readonly]=\"true\"\r\n            [value]=\"publicLink()\"\r\n          ></ejs-textbox>\r\n        </div>\r\n        }\r\n      </fieldset>\r\n    </form>\r\n    }\r\n  </div>\r\n</section>\r\n", styles: [":host {\n  display: block;\n  min-width: 0;\n  width: 100%;\n}\n.resource-edit-action {\n  color: #24883b;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 40px;\n  min-height: 40px;\n  padding: 8px;\n}\n.resource-promote-action {\n  color: #54258b;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 40px;\n  min-height: 40px;\n  padding: 8px;\n  margin-left: 4px;\n}\n.resource-promote-action:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.resource-promote-action:hover:not(:disabled) {\n  color: #35135d;\n}\n.resource-delete-action {\n  color: #c9364f;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 40px;\n  min-height: 40px;\n  padding: 8px;\n  margin-left: 4px;\n}\n.resource-delete-action:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.resource-delete-action:hover:not(:disabled) {\n  color: #982139;\n}\n.resource-edit-action:hover {\n  color: #17642a;\n}\nfieldset {\n  border: 0;\n  padding: 0;\n  margin: 0;\n  min-width: 0;\n}\nlegend {\n  font-size: 1.25rem;\n  margin-bottom: 1rem;\n}\nlabel {\n  display: block;\n  margin: 1rem 0 0.5rem;\n}\n.operations-list-toolbar {\n  align-items: flex-start;\n  gap: 0;\n}\n.operations-list-toolbar .web-search-box {\n  margin: 0 0 1rem;\n}\n.operations-list-toolbar .custom-btn {\n  min-height: 44px;\n  text-transform: none;\n}\n.editor-row {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n  gap: 0 24px;\n}\n.resource-field {\n  min-width: 0;\n  margin-bottom: 18px;\n}\n.resource-field label {\n  margin: 0 0 8px;\n}\n.check {\n  display: flex;\n  gap: 0.5rem;\n  align-items: center;\n}\n.uploads {\n  border-top: 1px solid #dee2e6;\n  margin-top: 1.5rem;\n  padding-top: 1rem;\n}\n.uploads h2 {\n  font-size: 1.25rem;\n}\n.uploads p {\n  overflow-wrap: anywhere;\n}\n.editor-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  margin: 1.5rem 0;\n  align-items: center;\n}\n.attachment-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));\n  gap: 16px;\n  margin-top: 24px;\n}\n.attachment-marketing-links {\n  margin-top: 20px;\n  padding: 16px;\n  border: 1px solid #dfe3eb;\n  border-radius: 8px;\n}\n.attachment-marketing-links summary {\n  cursor: pointer;\n  color: #54258b;\n  font-weight: 600;\n}\n.attachment-marketing-links .resource-field {\n  margin-top: 16px;\n}\n.table-responsive {\n  overflow-x: auto;\n}\n@media (max-width: 767px) {\n  .editor-row {\n    display: block;\n  }\n}\n"] }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ResourceEditorPage, { className: "ResourceEditorPage", filePath: "src/app/features/resources/resource-editor.page.ts", lineNumber: 47 }); })();
