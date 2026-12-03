import { Component, EventEmitter, Input, Output, signal, } from '@angular/core';
import { UploaderModule } from '@syncfusion/ej2-angular-inputs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-inputs";
import * as i2 from "@syncfusion/ej2-angular-buttons";
const _c0 = a0 => ({ "aria-label": a0 });
const _c1 = a0 => ({ browse: a0 });
function ResourceAttachmentComponent_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelement(0, "rect", 14)(1, "circle", 15)(2, "path", 16);
} }
function ResourceAttachmentComponent_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelement(0, "path", 4);
} }
function ResourceAttachmentComponent_Conditional_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 9);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("src", ctx_r0.url, i0.ɵɵsanitizeUrl);
} }
function ResourceAttachmentComponent_Conditional_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 10);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.url ? "Drop a file to replace" : "Drag and drop a file here");
} }
function ResourceAttachmentComponent_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 12);
    i0.ɵɵelement(1, "progress");
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵattribute("aria-label", "Uploading " + ctx_r0.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.progress);
} }
function ResourceAttachmentComponent_Conditional_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 13);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.validationError() || ctx_r0.error);
} }
function ResourceAttachmentComponent_Conditional_20_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.fileSize());
} }
function ResourceAttachmentComponent_Conditional_20_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 17)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(3, ResourceAttachmentComponent_Conditional_20_Conditional_3_Template, 2, 1, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 18)(5, "a", 19);
    i0.ɵɵtext(6);
    i0.ɵɵelementStart(7, "span", 20);
    i0.ɵɵtext(8, "\u2197");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "button", 21);
    i0.ɵɵlistener("click", function ResourceAttachmentComponent_Conditional_20_Template_button_click_9_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.removed.emit()); });
    i0.ɵɵtext(10, " Remove ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.filename || ctx_r0.storedName());
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.size !== undefined ? 3 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("href", ctx_r0.url, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", ctx_r0.kind === "video" ? "View video" : ctx_r0.kind === "pdf" ? "View PDF" : ctx_r0.kind === "html" ? "Preview HTML" : "View image", " ");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r0.disabled);
    i0.ɵɵattribute("aria-label", "Remove " + ctx_r0.title);
} }
export class ResourceAttachmentComponent {
    kind = 'html';
    title = '';
    help = '';
    extensions = '';
    buttonLabel = 'Upload file';
    maxBytes = 3 * 1024 * 1024;
    url = '';
    filename = '';
    size;
    disabled = false;
    progress = '';
    error = '';
    resourceKey = '';
    selectedFile = new EventEmitter();
    removed = new EventEmitter();
    validationError = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "validationError" }] : /* istanbul ignore next */ []));
    ngOnChanges(changes) {
        if (changes['url'] || changes['resourceKey'])
            this.validationError.set('');
    }
    select(event) {
        // Our authenticated JSON API owns the upload; do not submit a second multipart request.
        event.cancel = true;
        if (this.disabled)
            return;
        this.validationError.set('');
        const selected = event.filesData[0];
        if (!selected)
            return;
        const extension = '.' + selected.name.split('.').pop()?.toLowerCase();
        if (!this.extensions.split(',').includes(extension)) {
            this.validationError.set('Choose a supported file type: ' + this.extensions);
            return;
        }
        if (selected.size < 1 || selected.size > this.maxBytes) {
            this.validationError.set(`Choose a file between 1 byte and ${this.maxBytes / 1024 / 1024} MiB.`);
            return;
        }
        if (!(selected.rawFile instanceof Blob)) {
            this.validationError.set('The file could not be read. Please select it again.');
            return;
        }
        this.selectedFile.emit(new File([selected.rawFile], selected.name, { type: selected.rawFile.type }));
    }
    storedName() {
        try {
            return decodeURIComponent(new URL(this.url).pathname.split('/').pop() || '') || this.title;
        }
        catch {
            return this.title;
        }
    }
    fileSize() {
        return this.size < 1024 * 1024
            ? `${Math.max(1, Math.round(this.size / 1024))} KB`
            : `${(this.size / 1024 / 1024).toFixed(1)} MiB`;
    }
    static ɵfac = function ResourceAttachmentComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ResourceAttachmentComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ResourceAttachmentComponent, selectors: [["app-resource-attachment"]], inputs: { kind: "kind", title: "title", help: "help", extensions: "extensions", buttonLabel: "buttonLabel", maxBytes: "maxBytes", url: "url", filename: "filename", size: "size", disabled: "disabled", progress: "progress", error: "error", resourceKey: "resourceKey" }, outputs: { selectedFile: "selectedFile", removed: "removed" }, features: [i0.ɵɵNgOnChangesFeature], decls: 21, vars: 30, consts: [["dropArea", ""], [1, "attachment-card"], ["aria-hidden", "true", 1, "attachment-icon"], ["width", "24", "height", "24", "viewBox", "0 0 24 24", "fill", "none"], ["d", "M14 3H5v18h14V8l-5-5Zm0 0v5h5M8 12h8M8 16h6", "stroke", "currentColor", "stroke-width", "1.7", "stroke-linejoin", "round"], [3, "id"], [1, "attachment-state"], [1, "attachment-help"], [1, "attachment-dropzone"], ["alt", "Current resource cover", 1, "attachment-thumbnail", 3, "src"], [1, "drop-hint"], [3, "selected", "id", "htmlAttributes", "multiple", "autoUpload", "showFileList", "allowedExtensions", "minFileSize", "maxFileSize", "enabled", "dropArea", "buttons"], ["role", "status", 1, "attachment-progress"], ["role", "alert", 1, "attachment-error"], ["x", "3", "y", "3", "width", "18", "height", "18", "rx", "3", "stroke", "currentColor", "stroke-width", "1.7"], ["cx", "8", "cy", "8", "r", "1.5", "fill", "currentColor"], ["d", "m4 17 5-5 4 4 3-3 5 5", "stroke", "currentColor", "stroke-width", "1.7"], [1, "attachment-file"], [1, "attachment-actions"], ["target", "_blank", "rel", "noopener noreferrer", 3, "href"], ["aria-hidden", "true"], ["ejs-button", "", "type", "button", "cssClass", "e-flat", 3, "click", "disabled"]], template: function ResourceAttachmentComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 1)(1, "header")(2, "span", 2);
            i0.ɵɵnamespaceSVG();
            i0.ɵɵelementStart(3, "svg", 3);
            i0.ɵɵconditionalCreate(4, ResourceAttachmentComponent_Conditional_4_Template, 3, 0)(5, ResourceAttachmentComponent_Conditional_5_Template, 1, 0, ":svg:path", 4);
            i0.ɵɵelementEnd()();
            i0.ɵɵnamespaceHTML();
            i0.ɵɵelementStart(6, "div")(7, "h3", 5);
            i0.ɵɵtext(8);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "span", 6);
            i0.ɵɵtext(10);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(11, "p", 7);
            i0.ɵɵtext(12);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "div", 8, 0);
            i0.ɵɵconditionalCreate(15, ResourceAttachmentComponent_Conditional_15_Template, 1, 1, "img", 9)(16, ResourceAttachmentComponent_Conditional_16_Template, 2, 1, "p", 10);
            i0.ɵɵelementStart(17, "ejs-uploader", 11);
            i0.ɵɵlistener("selected", function ResourceAttachmentComponent_Template_ejs_uploader_selected_17_listener($event) { return ctx.select($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(18, ResourceAttachmentComponent_Conditional_18_Template, 4, 2, "div", 12);
            i0.ɵɵconditionalCreate(19, ResourceAttachmentComponent_Conditional_19_Template, 2, 1, "p", 13);
            i0.ɵɵconditionalCreate(20, ResourceAttachmentComponent_Conditional_20_Template, 11, 6);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            const dropArea_r3 = i0.ɵɵreference(14);
            i0.ɵɵattribute("aria-labelledby", ctx.kind + "-attachment-title")("aria-busy", !!ctx.progress);
            i0.ɵɵadvance(4);
            i0.ɵɵconditional(ctx.kind === "cover" ? 4 : 5);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("id", ctx.kind + "-attachment-title");
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.title);
            i0.ɵɵadvance();
            i0.ɵɵclassProp("attached", !!ctx.url);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.url ? "Attached" : "Optional");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.help);
            i0.ɵɵadvance();
            i0.ɵɵclassProp("has-preview", ctx.kind === "cover" && !!ctx.url);
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.kind === "cover" && ctx.url ? 15 : 16);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("id", ctx.kind + "-attachment-upload")("htmlAttributes", i0.ɵɵpureFunction1(26, _c0, ctx.title))("multiple", false)("autoUpload", false)("showFileList", false)("allowedExtensions", ctx.extensions)("minFileSize", 1)("maxFileSize", ctx.maxBytes)("enabled", !ctx.disabled)("dropArea", dropArea_r3)("buttons", i0.ɵɵpureFunction1(28, _c1, ctx.url ? "Replace file" : ctx.buttonLabel));
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.progress ? 18 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.validationError() || ctx.error ? 19 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.url ? 20 : -1);
        } }, dependencies: [UploaderModule, i1.UploaderComponent, ButtonModule, i2.ButtonComponent], styles: ["[_nghost-%COMP%] {\n  display: block;\n  min-width: 0;\n}\n.attachment-card[_ngcontent-%COMP%] {\n  height: 100%;\n  box-sizing: border-box;\n  padding: 20px;\n  border: 1px solid #dfe3eb;\n  border-radius: 10px;\n  background: #fff;\n  display: flex;\n  flex-direction: column;\n}\nheader[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n}\n.attachment-icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 44px;\n  height: 44px;\n  flex: 0 0 44px;\n  border-radius: 10px;\n  color: #54258b;\n  background: #f3eef8;\n}\nh3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  line-height: 1.4;\n  margin: 0 0 3px;\n  font-weight: 700;\n  color: #07142f;\n}\n.attachment-state[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #637084;\n}\n.attachment-state.attached[_ngcontent-%COMP%] {\n  color: #23783b;\n  font-weight: 600;\n}\n.attachment-help[_ngcontent-%COMP%] {\n  font-size: 13px;\n  line-height: 1.6;\n  color: #637084;\n  margin: 16px 0;\n  min-height: 42px;\n}\n.attachment-dropzone[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  min-height: 144px;\n  padding: 16px 10px;\n  border: 1px dashed #bcb0d0;\n  border-radius: 8px;\n  background: #fbf9fd;\n}\n.drop-hint[_ngcontent-%COMP%] {\n  margin: 0;\n  text-align: center;\n  color: #637084;\n  font-size: 13px;\n}\n.attachment-thumbnail[_ngcontent-%COMP%] {\n  width: 100%;\n  max-height: 144px;\n  object-fit: contain;\n  border-radius: 4px;\n}\n.attachment-file[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: 13px;\n  margin-top: 16px;\n  overflow-wrap: anywhere;\n}\n.attachment-file[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #637084;\n}\n.attachment-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding-top: 12px;\n  margin-top: auto;\n}\n.attachment-actions[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #54258b;\n  font-size: 13px;\n  font-weight: 600;\n  text-decoration: none;\n}\n.attachment-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  color: #b42d44;\n  text-transform: none;\n}\n.attachment-progress[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 6px;\n  font-size: 12px;\n  color: #54258b;\n  margin-top: 14px;\n}\nprogress[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 6px;\n  accent-color: #54258b;\n}\n.attachment-error[_ngcontent-%COMP%] {\n  color: #b42d44;\n  font-size: 13px;\n  margin: 12px 0 0;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ResourceAttachmentComponent, [{
        type: Component,
        args: [{ selector: 'app-resource-attachment', imports: [UploaderModule, ButtonModule], template: "<section\n  class=\"attachment-card\"\n  [attr.aria-labelledby]=\"kind + '-attachment-title'\"\n  [attr.aria-busy]=\"!!progress\"\n>\n  <header>\n    <span class=\"attachment-icon\" aria-hidden=\"true\">\n      <svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\">\n        @if (kind === 'cover') {\n          <rect\n            x=\"3\"\n            y=\"3\"\n            width=\"18\"\n            height=\"18\"\n            rx=\"3\"\n            stroke=\"currentColor\"\n            stroke-width=\"1.7\"\n          />\n          <circle cx=\"8\" cy=\"8\" r=\"1.5\" fill=\"currentColor\" />\n          <path d=\"m4 17 5-5 4 4 3-3 5 5\" stroke=\"currentColor\" stroke-width=\"1.7\" />\n        } @else {\n          <path\n            d=\"M14 3H5v18h14V8l-5-5Zm0 0v5h5M8 12h8M8 16h6\"\n            stroke=\"currentColor\"\n            stroke-width=\"1.7\"\n            stroke-linejoin=\"round\"\n          />\n        }\n      </svg>\n    </span>\n    <div>\n      <h3 [id]=\"kind + '-attachment-title'\">{{ title }}</h3>\n      <span class=\"attachment-state\" [class.attached]=\"!!url\">{{\n        url ? 'Attached' : 'Optional'\n      }}</span>\n    </div>\n  </header>\n  <p class=\"attachment-help\">{{ help }}</p>\n  <div #dropArea class=\"attachment-dropzone\" [class.has-preview]=\"kind === 'cover' && !!url\">\n    @if (kind === 'cover' && url) {\n      <img class=\"attachment-thumbnail\" [src]=\"url\" alt=\"Current resource cover\" />\n    } @else {\n      <p class=\"drop-hint\">{{ url ? 'Drop a file to replace' : 'Drag and drop a file here' }}</p>\n    }\n    <ejs-uploader\n      [id]=\"kind + '-attachment-upload'\"\n      [htmlAttributes]=\"{ 'aria-label': title }\"\n      [multiple]=\"false\"\n      [autoUpload]=\"false\"\n      [showFileList]=\"false\"\n      [allowedExtensions]=\"extensions\"\n      [minFileSize]=\"1\"\n      [maxFileSize]=\"maxBytes\"\n      [enabled]=\"!disabled\"\n      [dropArea]=\"dropArea\"\n      [buttons]=\"{ browse: url ? 'Replace file' : buttonLabel }\"\n      (selected)=\"select($event)\"\n    ></ejs-uploader>\n  </div>\n  @if (progress) {\n    <div class=\"attachment-progress\" role=\"status\">\n      <progress [attr.aria-label]=\"'Uploading ' + title\"></progress><span>{{ progress }}</span>\n    </div>\n  }\n  @if (validationError() || error) {\n    <p class=\"attachment-error\" role=\"alert\">{{ validationError() || error }}</p>\n  }\n  @if (url) {\n    <div class=\"attachment-file\">\n      <strong>{{ filename || storedName() }}</strong>\n      @if (size !== undefined) {\n        <span>{{ fileSize() }}</span>\n      }\n    </div>\n    <div class=\"attachment-actions\">\n      <a [href]=\"url\" target=\"_blank\" rel=\"noopener noreferrer\"\n        >{{\n          kind === 'video'\n            ? 'View video'\n            : kind === 'pdf'\n              ? 'View PDF'\n              : kind === 'html'\n                ? 'Preview HTML'\n                : 'View image'\n        }}\n        <span aria-hidden=\"true\">\u2197</span></a\n      >\n      <button\n        ejs-button\n        type=\"button\"\n        cssClass=\"e-flat\"\n        [disabled]=\"disabled\"\n        (click)=\"removed.emit()\"\n        [attr.aria-label]=\"'Remove ' + title\"\n      >\n        Remove\n      </button>\n    </div>\n  }\n</section>\n", styles: [":host {\n  display: block;\n  min-width: 0;\n}\n.attachment-card {\n  height: 100%;\n  box-sizing: border-box;\n  padding: 20px;\n  border: 1px solid #dfe3eb;\n  border-radius: 10px;\n  background: #fff;\n  display: flex;\n  flex-direction: column;\n}\nheader {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n}\n.attachment-icon {\n  display: grid;\n  place-items: center;\n  width: 44px;\n  height: 44px;\n  flex: 0 0 44px;\n  border-radius: 10px;\n  color: #54258b;\n  background: #f3eef8;\n}\nh3 {\n  font-size: 16px;\n  line-height: 1.4;\n  margin: 0 0 3px;\n  font-weight: 700;\n  color: #07142f;\n}\n.attachment-state {\n  font-size: 12px;\n  color: #637084;\n}\n.attachment-state.attached {\n  color: #23783b;\n  font-weight: 600;\n}\n.attachment-help {\n  font-size: 13px;\n  line-height: 1.6;\n  color: #637084;\n  margin: 16px 0;\n  min-height: 42px;\n}\n.attachment-dropzone {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  min-height: 144px;\n  padding: 16px 10px;\n  border: 1px dashed #bcb0d0;\n  border-radius: 8px;\n  background: #fbf9fd;\n}\n.drop-hint {\n  margin: 0;\n  text-align: center;\n  color: #637084;\n  font-size: 13px;\n}\n.attachment-thumbnail {\n  width: 100%;\n  max-height: 144px;\n  object-fit: contain;\n  border-radius: 4px;\n}\n.attachment-file {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: 13px;\n  margin-top: 16px;\n  overflow-wrap: anywhere;\n}\n.attachment-file span {\n  color: #637084;\n}\n.attachment-actions {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding-top: 12px;\n  margin-top: auto;\n}\n.attachment-actions a {\n  color: #54258b;\n  font-size: 13px;\n  font-weight: 600;\n  text-decoration: none;\n}\n.attachment-actions button {\n  color: #b42d44;\n  text-transform: none;\n}\n.attachment-progress {\n  display: grid;\n  gap: 6px;\n  font-size: 12px;\n  color: #54258b;\n  margin-top: 14px;\n}\nprogress {\n  width: 100%;\n  height: 6px;\n  accent-color: #54258b;\n}\n.attachment-error {\n  color: #b42d44;\n  font-size: 13px;\n  margin: 12px 0 0;\n}\n"] }]
    }], null, { kind: [{
            type: Input
        }], title: [{
            type: Input
        }], help: [{
            type: Input
        }], extensions: [{
            type: Input
        }], buttonLabel: [{
            type: Input
        }], maxBytes: [{
            type: Input
        }], url: [{
            type: Input
        }], filename: [{
            type: Input
        }], size: [{
            type: Input
        }], disabled: [{
            type: Input
        }], progress: [{
            type: Input
        }], error: [{
            type: Input
        }], resourceKey: [{
            type: Input
        }], selectedFile: [{
            type: Output
        }], removed: [{
            type: Output
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ResourceAttachmentComponent, { className: "ResourceAttachmentComponent", filePath: "src/app/features/resources/resource-attachment.component.ts", lineNumber: 22 }); })();
