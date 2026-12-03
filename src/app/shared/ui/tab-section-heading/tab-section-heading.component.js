import { Component, Input } from '@angular/core';
import * as i0 from "@angular/core";
function TabSectionHeadingComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵdomElementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.description);
} }
export class TabSectionHeadingComponent {
    title = '';
    description = '';
    static ɵfac = function TabSectionHeadingComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || TabSectionHeadingComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: TabSectionHeadingComponent, selectors: [["app-tab-section-heading"]], inputs: { title: "title", description: "description" }, decls: 4, vars: 2, consts: [[1, "tab-section-heading"]], template: function TabSectionHeadingComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "header", 0)(1, "h2");
            i0.ɵɵtext(2);
            i0.ɵɵdomElementEnd();
            i0.ɵɵconditionalCreate(3, TabSectionHeadingComponent_Conditional_3_Template, 2, 1, "p");
            i0.ɵɵdomElementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.title);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.description ? 3 : -1);
        } }, styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n.tab-section-heading[_ngcontent-%COMP%] {\n  margin: 0 0 20px;\n}\n.tab-section-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #05091d;\n  font-size: 20px;\n  font-weight: 800;\n  line-height: 1.3;\n  margin: 0;\n}\n.tab-section-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #566074;\n  font-size: 13px;\n  line-height: 1.5;\n  margin: 5px 0 0;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(TabSectionHeadingComponent, [{
        type: Component,
        args: [{ selector: 'app-tab-section-heading', template: "<header class=\"tab-section-heading\">\n  <h2>{{ title }}</h2>\n  @if (description) {\n    <p>{{ description }}</p>\n  }\n</header>\n", styles: [":host {\n  display: block;\n}\n.tab-section-heading {\n  margin: 0 0 20px;\n}\n.tab-section-heading h2 {\n  color: #05091d;\n  font-size: 20px;\n  font-weight: 800;\n  line-height: 1.3;\n  margin: 0;\n}\n.tab-section-heading p {\n  color: #566074;\n  font-size: 13px;\n  line-height: 1.5;\n  margin: 5px 0 0;\n}\n"] }]
    }], null, { title: [{
            type: Input,
            args: [{ required: true }]
        }], description: [{
            type: Input
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(TabSectionHeadingComponent, { className: "TabSectionHeadingComponent", filePath: "src/app/shared/ui/tab-section-heading/tab-section-heading.component.ts", lineNumber: 8 }); })();
