import { Component, Input, computed, signal } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
function ReadMoreComponent_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 1);
    i0.ɵɵlistener("click", function ReadMoreComponent_Conditional_1_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.toggleContent()); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("link-readmore", !ctx_r1.expanded())("link-readless", ctx_r1.expanded());
    i0.ɵɵattribute("aria-expanded", ctx_r1.expanded());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.expanded() ? "Read Less" : "Read More", " ");
} }
export class ReadMoreComponent {
    content = '';
    limit = 120;
    completeWords = true;
    expanded = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "expanded" }] : /* istanbul ignore next */ []));
    fullContent = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "fullContent" }] : /* istanbul ignore next */ []));
    shortenedContent = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "shortenedContent" }] : /* istanbul ignore next */ []));
    canExpand = computed(() => this.shortenedContent() !== this.fullContent(), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "canExpand" }] : /* istanbul ignore next */ []));
    displayedContent = computed(() => this.expanded() ? this.fullContent() : this.shortenedContent(), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "displayedContent" }] : /* istanbul ignore next */ []));
    ngOnChanges() {
        const content = typeof this.content === 'string' ? this.content : '';
        const limit = Number.isFinite(this.limit) ? Math.max(0, Math.floor(this.limit)) : 120;
        this.fullContent.set(content);
        this.expanded.set(false);
        if (content.length <= limit) {
            this.shortenedContent.set(content);
            return;
        }
        const wordBoundary = content.slice(0, limit).lastIndexOf(' ');
        // A long first word must not disappear when no word boundary exists.
        const end = this.completeWords && wordBoundary > 0 ? wordBoundary : limit;
        this.shortenedContent.set(`${content.slice(0, end)}...`);
    }
    toggleContent() {
        this.expanded.update((expanded) => !expanded);
    }
    static ɵfac = function ReadMoreComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ReadMoreComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ReadMoreComponent, selectors: [["app-read-more"]], inputs: { content: "content", limit: "limit", completeWords: "completeWords" }, features: [i0.ɵɵNgOnChangesFeature], decls: 2, vars: 2, consts: [["ejs-button", "", "type", "button", "cssClass", "e-flat", 1, "read-more-toggle", 3, "link-readmore", "link-readless"], ["ejs-button", "", "type", "button", "cssClass", "e-flat", 1, "read-more-toggle", 3, "click"]], template: function ReadMoreComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵtext(0);
            i0.ɵɵconditionalCreate(1, ReadMoreComponent_Conditional_1_Template, 2, 6, "button", 0);
        } if (rf & 2) {
            i0.ɵɵtextInterpolate1("", ctx.displayedContent(), "\n");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.canExpand() ? 1 : -1);
        } }, dependencies: [ButtonModule, i1.ButtonComponent], styles: ["[_nghost-%COMP%] {\n  display: inline;\n  overflow-wrap: anywhere;\n}\n.read-more-toggle.e-btn[_ngcontent-%COMP%] {\n  padding: 0;\n  margin-left: 0.25em;\n  font: inherit;\n  text-transform: none;\n  color: inherit;\n  text-decoration: underline;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ReadMoreComponent, [{
        type: Component,
        args: [{ selector: 'app-read-more', imports: [ButtonModule], template: "{{ displayedContent() }}\n@if (canExpand()) {\n  <button\n    ejs-button\n    type=\"button\"\n    cssClass=\"e-flat\"\n    class=\"read-more-toggle\"\n    [class.link-readmore]=\"!expanded()\"\n    [class.link-readless]=\"expanded()\"\n    [attr.aria-expanded]=\"expanded()\"\n    (click)=\"toggleContent()\"\n  >\n    {{ expanded() ? 'Read Less' : 'Read More' }}\n  </button>\n}\n", styles: [":host {\n  display: inline;\n  overflow-wrap: anywhere;\n}\n.read-more-toggle.e-btn {\n  padding: 0;\n  margin-left: 0.25em;\n  font: inherit;\n  text-transform: none;\n  color: inherit;\n  text-decoration: underline;\n}\n"] }]
    }], null, { content: [{
            type: Input
        }], limit: [{
            type: Input
        }], completeWords: [{
            type: Input
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ReadMoreComponent, { className: "ReadMoreComponent", filePath: "src/app/shared/ui/read-more.component.ts", lineNumber: 10 }); })();
