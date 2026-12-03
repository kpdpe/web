import { Component, ViewChild, input, output } from '@angular/core';
import { UploaderModule, } from '@syncfusion/ej2-angular-inputs';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-inputs";
const _c0 = ["uploader"];
/** Syncfusion file selection for editors with their own upload button and preview. */
export class FilePickerComponent {
    uploader;
    accept = input('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "accept" }] : /* istanbul ignore next */ []));
    selected = output();
    clear() {
        this.uploader?.clearAll();
    }
    click() {
        this.uploader?.clearAll();
        const element = this.uploader?.element;
        if (element instanceof HTMLInputElement)
            element.click();
    }
    select(event) {
        const file = event.filesData?.[0];
        if (file && file.statusCode !== '0' && file.rawFile instanceof File)
            this.selected.emit(file.rawFile);
    }
    static ɵfac = function FilePickerComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || FilePickerComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: FilePickerComponent, selectors: [["app-file-picker"]], viewQuery: function FilePickerComponent_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.uploader = _t.first);
        } }, inputs: { accept: [1, "accept"] }, outputs: { selected: "selected" }, decls: 2, vars: 3, consts: [["uploader", ""], [3, "selected", "autoUpload", "multiple", "allowedExtensions"]], template: function FilePickerComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "ejs-uploader", 1, 0);
            i0.ɵɵlistener("selected", function FilePickerComponent_Template_ejs_uploader_selected_0_listener($event) { return ctx.select($event); });
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵproperty("autoUpload", false)("multiple", false)("allowedExtensions", ctx.accept());
        } }, dependencies: [UploaderModule, i1.UploaderComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(FilePickerComponent, [{
        type: Component,
        args: [{ selector: 'app-file-picker', imports: [UploaderModule], template: "<ejs-uploader\n  #uploader\n  [autoUpload]=\"false\"\n  [multiple]=\"false\"\n  [allowedExtensions]=\"accept()\"\n  (selected)=\"select($event)\"\n/>\n" }]
    }], null, { uploader: [{
            type: ViewChild,
            args: ['uploader']
        }], accept: [{ type: i0.Input, args: [{ isSignal: true, alias: "accept", required: false }] }], selected: [{ type: i0.Output, args: ["selected"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(FilePickerComponent, { className: "FilePickerComponent", filePath: "src/app/shared/ui/file-picker.component.ts", lineNumber: 15 }); })();
