import { Component, inject, input, output, signal } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AssetDownloadService } from './asset-download.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-popups";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-inputs";
const _c0 = () => ({ rows: "10", spellcheck: "false" });
export class CodeSnippetDialogComponent {
    snippet = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "snippet" }] : /* istanbul ignore next */ []));
    closed = output();
    message = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []));
    copying = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "copying" }] : /* istanbul ignore next */ []));
    downloads = inject(AssetDownloadService);
    async copy() {
        if (this.copying())
            return;
        this.copying.set(true);
        try {
            await navigator.clipboard.writeText(this.snippet().code);
            this.message.set('Code snippet copied to clipboard.');
        }
        catch {
            this.message.set('Unable to copy automatically. Select the code below and copy it manually.');
        }
        finally {
            this.copying.set(false);
        }
    }
    download() {
        try {
            this.downloads.saveHtml(this.snippet().code, this.snippet().filename);
            this.message.set('HTML download started.');
        }
        catch {
            this.message.set('Unable to download the code. You can still copy it from this dialog.');
        }
    }
    static ɵfac = function CodeSnippetDialogComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CodeSnippetDialogComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CodeSnippetDialogComponent, selectors: [["app-code-snippet-dialog"]], inputs: { snippet: [1, "snippet"] }, outputs: { closed: "closed" }, decls: 15, vars: 12, consts: [["header", "HTML Code Snippet", "width", "760px", "cssClass", "platform-code-snippet-dialog", 3, "close", "visible", "isModal", "showCloseIcon", "closeOnEscape"], ["for", "download-snippet-code"], ["id", "download-snippet-code", 3, "multiline", "readonly", "value", "htmlAttributes"], ["role", "status"], [1, "platform-code-snippet-actions"], ["ejs-button", "", "type", "button", "cssClass", "e-primary", 3, "click", "disabled"], ["ejs-button", "", "type", "button", "cssClass", "e-primary", 3, "click"], ["ejs-button", "", "type", "button", 3, "click"]], template: function CodeSnippetDialogComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "ejs-dialog", 0);
            i0.ɵɵlistener("close", function CodeSnippetDialogComponent_Template_ejs_dialog_close_0_listener() { return ctx.closed.emit(); });
            i0.ɵɵelementStart(1, "p");
            i0.ɵɵtext(2, "Copy this code into your website, or download it as an HTML file.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "label", 1);
            i0.ɵɵtext(4, "HTML code");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(5, "ejs-textbox", 2);
            i0.ɵɵelementStart(6, "p", 3);
            i0.ɵɵtext(7);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "div", 4)(9, "button", 5);
            i0.ɵɵlistener("click", function CodeSnippetDialogComponent_Template_button_click_9_listener() { return ctx.copy(); });
            i0.ɵɵtext(10);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "button", 6);
            i0.ɵɵlistener("click", function CodeSnippetDialogComponent_Template_button_click_11_listener() { return ctx.download(); });
            i0.ɵɵtext(12, "Download HTML");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "button", 7);
            i0.ɵɵlistener("click", function CodeSnippetDialogComponent_Template_button_click_13_listener() { return ctx.closed.emit(); });
            i0.ɵɵtext(14, "Close");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵproperty("visible", true)("isModal", true)("showCloseIcon", true)("closeOnEscape", true);
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("multiline", true)("readonly", true)("value", ctx.snippet().code)("htmlAttributes", i0.ɵɵpureFunction0(11, _c0));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.message());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.copying());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.copying() ? "Copying\u2026" : "Copy");
        } }, dependencies: [DialogModule, i1.DialogComponent, ButtonModule, i2.ButtonComponent, TextBoxModule, i3.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CodeSnippetDialogComponent, [{
        type: Component,
        args: [{ selector: 'app-code-snippet-dialog', imports: [DialogModule, ButtonModule, TextBoxModule], template: "<ejs-dialog header=\"HTML Code Snippet\" [visible]=\"true\" [isModal]=\"true\"\n  width=\"760px\" cssClass=\"platform-code-snippet-dialog\" [showCloseIcon]=\"true\"\n  [closeOnEscape]=\"true\" (close)=\"closed.emit()\">\n  <p>Copy this code into your website, or download it as an HTML file.</p>\n  <label for=\"download-snippet-code\">HTML code</label>\n  <ejs-textbox id=\"download-snippet-code\" [multiline]=\"true\" [readonly]=\"true\"\n    [value]=\"snippet().code\" [htmlAttributes]=\"{ rows: '10', spellcheck: 'false' }\" />\n  <p role=\"status\">{{ message() }}</p>\n  <div class=\"platform-code-snippet-actions\">\n    <button ejs-button type=\"button\" cssClass=\"e-primary\" [disabled]=\"copying()\" (click)=\"copy()\">{{ copying() ? 'Copying\u2026' : 'Copy' }}</button>\n    <button ejs-button type=\"button\" cssClass=\"e-primary\" (click)=\"download()\">Download HTML</button>\n    <button ejs-button type=\"button\" (click)=\"closed.emit()\">Close</button>\n  </div>\n</ejs-dialog>\n", styles: ["/* Rendering is defined in platform-ui.css. */\n"] }]
    }], null, { snippet: [{ type: i0.Input, args: [{ isSignal: true, alias: "snippet", required: true }] }], closed: [{ type: i0.Output, args: ["closed"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CodeSnippetDialogComponent, { className: "CodeSnippetDialogComponent", filePath: "src/app/shared/downloads/code-snippet-dialog.component.ts", lineNumber: 18 }); })();
