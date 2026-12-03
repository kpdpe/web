import { Component, computed, effect, inject, input, output, signal, viewChild, } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-popups";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
const _c0 = ["instructions"];
const _c1 = a0 => [a0];
function GuideDialogComponent_ng_template_1_Conditional_0_Conditional_7_For_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const step_r3 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(step_r3);
} }
function GuideDialogComponent_ng_template_1_Conditional_0_Conditional_7_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 15);
    i0.ɵɵlistener("click", function GuideDialogComponent_ng_template_1_Conditional_0_Conditional_7_Conditional_10_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.expanded.set(!ctx_r1.expanded())); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵattribute("aria-expanded", ctx_r1.expanded())("aria-controls", ctx_r1.id + "-instructions");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.expanded() ? "Less" : "\u2026 More", " ");
} }
function GuideDialogComponent_ng_template_1_Conditional_0_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h3", 10);
    i0.ɵɵelement(1, "i", 11);
    i0.ɵɵtext(2, " Step-by-step instructions ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p", 12);
    i0.ɵɵtext(4, " Follow these steps to complete this task at your own pace. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 13)(6, "ol", null, 1);
    i0.ɵɵrepeaterCreate(8, GuideDialogComponent_ng_template_1_Conditional_0_Conditional_7_For_9_Template, 2, 1, "li", null, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(10, GuideDialogComponent_ng_template_1_Conditional_0_Conditional_7_Conditional_10_Template, 2, 3, "button", 14);
} if (rf & 2) {
    const current_r5 = i0.ɵɵnextContext();
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(5);
    i0.ɵɵclassProp("is-expanded", ctx_r1.expanded())("has-overflow", ctx_r1.overflowing() && !ctx_r1.expanded());
    i0.ɵɵproperty("id", ctx_r1.id + "-instructions");
    i0.ɵɵadvance(3);
    i0.ɵɵrepeater(current_r5.steps);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.overflowing() ? 10 : -1);
} }
function GuideDialogComponent_ng_template_1_Conditional_0_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 8);
    i0.ɵɵtext(1, "Watch the walkthrough below for this topic.");
    i0.ɵɵelementEnd();
} }
function GuideDialogComponent_ng_template_1_Conditional_0_Conditional_9_For_7_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "video", 17);
} if (rf & 2) {
    const current_r5 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("src", current_r5.video, i0.ɵɵsanitizeUrl);
    i0.ɵɵattribute("aria-label", current_r5.title + " video walkthrough");
} }
function GuideDialogComponent_ng_template_1_Conditional_0_Conditional_9_For_7_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "iframe", 18);
} if (rf & 2) {
    const current_r5 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("src", ctx, i0.ɵɵsanitizeResourceUrl)("title", current_r5.title + " video walkthrough");
} }
function GuideDialogComponent_ng_template_1_Conditional_0_Conditional_9_For_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, GuideDialogComponent_ng_template_1_Conditional_0_Conditional_9_For_7_Conditional_0_Template, 1, 2, "video", 17)(1, GuideDialogComponent_ng_template_1_Conditional_0_Conditional_9_For_7_Conditional_1_Template, 1, 2, "iframe", 18);
} if (rf & 2) {
    let tmp_15_0;
    const current_r5 = i0.ɵɵnextContext(2);
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵconditional(current_r5.video ? 0 : (tmp_15_0 = ctx_r1.embedUrl()) ? 1 : -1, tmp_15_0);
} }
function GuideDialogComponent_ng_template_1_Conditional_0_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 9)(1, "h3");
    i0.ɵɵelement(2, "i", 16);
    i0.ɵɵtext(3, " Video walkthrough");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5, "Follow along at your own pace. Pause or replay any step.");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(6, GuideDialogComponent_ng_template_1_Conditional_0_Conditional_9_For_7_Template, 2, 1, null, null, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const current_r5 = i0.ɵɵnextContext();
    i0.ɵɵadvance(6);
    i0.ɵɵrepeater(i0.ɵɵpureFunction1(0, _c1, current_r5.video || current_r5.embed));
} }
function GuideDialogComponent_ng_template_1_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 3)(1, "label", 4);
    i0.ɵɵtext(2, "Help topic");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ejs-dropdownlist", 5);
    i0.ɵɵlistener("change", function GuideDialogComponent_ng_template_1_Conditional_0_Template_ejs_dropdownlist_change_3_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.selectTopic($event.value)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "section", 6)(5, "h2", 7);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(7, GuideDialogComponent_ng_template_1_Conditional_0_Conditional_7_Template, 11, 6)(8, GuideDialogComponent_ng_template_1_Conditional_0_Conditional_8_Template, 2, 0, "p", 8);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(9, GuideDialogComponent_ng_template_1_Conditional_0_Conditional_9_Template, 8, 2, "section", 9);
} if (rf & 2) {
    const current_r5 = ctx;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("for", ctx_r1.id + "-topic");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("id", ctx_r1.id + "-topic")("dataSource", ctx_r1.titles())("value", current_r5.title)("allowFiltering", true)("zIndex", 1100);
    i0.ɵɵadvance();
    i0.ɵɵattribute("aria-labelledby", ctx_r1.id + "-title");
    i0.ɵɵadvance();
    i0.ɵɵproperty("id", ctx_r1.id + "-title");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(current_r5.title);
    i0.ɵɵadvance();
    i0.ɵɵconditional(current_r5.steps.length ? 7 : 8);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(current_r5.video || ctx_r1.embedUrl() ? 9 : -1);
} }
function GuideDialogComponent_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, GuideDialogComponent_ng_template_1_Conditional_0_Template, 10, 11);
} if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵconditional((tmp_2_0 = ctx_r1.topic()) ? 0 : -1, tmp_2_0);
} }
let guideId = 0;
export class GuideDialogComponent {
    heading = input('Guide Me', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "heading" }] : /* istanbul ignore next */ []));
    topics = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "topics" }] : /* istanbul ignore next */ []));
    initialTopic = input('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "initialTopic" }] : /* istanbul ignore next */ []));
    closed = output();
    selected = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selected" }] : /* istanbul ignore next */ []));
    expanded = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "expanded" }] : /* istanbul ignore next */ []));
    overflowing = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "overflowing" }] : /* istanbul ignore next */ []));
    id = 'platform-guide-' + ++guideId;
    instructions = viewChild('instructions', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "instructions" }] : /* istanbul ignore next */ []));
    topic = computed(() => this.topics().find((topic) => topic.title === (this.selected() || this.initialTopic())) ??
        this.topics()[0], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "topic" }] : /* istanbul ignore next */ []));
    titles = computed(() => this.topics().map((topic) => topic.title), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "titles" }] : /* istanbul ignore next */ []));
    sanitizer = inject(DomSanitizer);
    embedUrl = computed(() => {
        const value = this.topic()?.embed;
        if (!value)
            return null;
        const url = new URL(value);
        if (url.origin !== 'https://www.youtube.com' || !url.pathname.startsWith('/embed/'))
            return null;
        return this.sanitizer.bypassSecurityTrustResourceUrl(value);
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "embedUrl" }] : /* istanbul ignore next */ []));
    constructor() {
        effect((onCleanup) => {
            const list = this.instructions()?.nativeElement;
            if (!list) {
                this.overflowing.set(false);
                return;
            }
            // Observe wrapped content, including changes caused by narrow screens and font loading.
            const measure = () => this.overflowing.set(list.scrollHeight > 192);
            const observer = new ResizeObserver(measure);
            observer.observe(list);
            measure();
            onCleanup(() => observer.disconnect());
        });
    }
    selectTopic(title) {
        this.selected.set(title);
        this.expanded.set(false);
    }
    static ɵfac = function GuideDialogComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || GuideDialogComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: GuideDialogComponent, selectors: [["app-guide-dialog"]], viewQuery: function GuideDialogComponent_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuerySignal(ctx.instructions, _c0, 5);
        } if (rf & 2) {
            i0.ɵɵqueryAdvance();
        } }, inputs: { heading: [1, "heading"], topics: [1, "topics"], initialTopic: [1, "initialTopic"] }, outputs: { closed: "closed" }, decls: 3, vars: 5, consts: [["content", ""], ["instructions", ""], ["width", "850px", "height", "780px", "cssClass", "platform-guide-dialog", 3, "close", "visible", "header", "isModal", "showCloseIcon", "allowDragging"], [1, "platform-guide-topic-picker"], [3, "for"], ["popupHeight", "260px", 3, "change", "id", "dataSource", "value", "allowFiltering", "zIndex"], [1, "platform-guide-text"], [3, "id"], [1, "platform-guide-video-only"], ["aria-label", "Video walkthrough", 1, "platform-guide-media"], [1, "platform-guide-section-heading"], ["aria-hidden", "true", 1, "bi", "bi-list-ol"], [1, "platform-guide-section-subline"], ["tabindex", "0", "aria-label", "Instructions; use More to show all steps", 1, "platform-guide-preview", 3, "id"], ["ejs-button", "", "type", "button", 1, "platform-guide-more"], ["ejs-button", "", "type", "button", 1, "platform-guide-more", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-play-circle"], ["controls", "", "preload", "metadata", 3, "src"], ["loading", "lazy", "allowfullscreen", "", "referrerpolicy", "strict-origin-when-cross-origin", 3, "src", "title"]], template: function GuideDialogComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "ejs-dialog", 2);
            i0.ɵɵlistener("close", function GuideDialogComponent_Template_ejs_dialog_close_0_listener() { return ctx.closed.emit(); });
            i0.ɵɵtemplate(1, GuideDialogComponent_ng_template_1_Template, 1, 1, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵproperty("visible", true)("header", ctx.heading())("isModal", true)("showCloseIcon", true)("allowDragging", false);
        } }, dependencies: [ButtonModule, i1.ButtonComponent, DialogModule, i2.DialogComponent, DropDownListModule, i3.DropDownListComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(GuideDialogComponent, [{
        type: Component,
        args: [{ selector: 'app-guide-dialog', imports: [ButtonModule, DialogModule, DropDownListModule], template: "<ejs-dialog\n  [visible]=\"true\"\n  [header]=\"heading()\"\n  width=\"850px\"\n  height=\"780px\"\n  [isModal]=\"true\"\n  [showCloseIcon]=\"true\"\n  [allowDragging]=\"false\"\n  (close)=\"closed.emit()\"\n  cssClass=\"platform-guide-dialog\"\n>\n  <ng-template #content>\n    @if (topic(); as current) {\n      <div class=\"platform-guide-topic-picker\">\n        <label [for]=\"id + '-topic'\">Help topic</label>\n        <ejs-dropdownlist\n          [id]=\"id + '-topic'\"\n          [dataSource]=\"titles()\"\n          [value]=\"current.title\"\n          (change)=\"selectTopic($event.value)\"\n          [allowFiltering]=\"true\"\n          popupHeight=\"260px\"\n          [zIndex]=\"1100\"\n        />\n      </div>\n      <section class=\"platform-guide-text\" [attr.aria-labelledby]=\"id + '-title'\">\n        <h2 [id]=\"id + '-title'\">{{ current.title }}</h2>\n        @if (current.steps.length) {\n          <h3 class=\"platform-guide-section-heading\">\n            <i class=\"bi bi-list-ol\" aria-hidden=\"true\"></i> Step-by-step instructions\n          </h3>\n          <p class=\"platform-guide-section-subline\">\n            Follow these steps to complete this task at your own pace.\n          </p>\n          <div\n            class=\"platform-guide-preview\"\n            [class.is-expanded]=\"expanded()\"\n            [class.has-overflow]=\"overflowing() && !expanded()\"\n            [id]=\"id + '-instructions'\"\n            tabindex=\"0\"\n            aria-label=\"Instructions; use More to show all steps\"\n          >\n            <ol #instructions>\n              @for (step of current.steps; track $index) {\n                <li>{{ step }}</li>\n              }\n            </ol>\n          </div>\n          @if (overflowing()) {\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"platform-guide-more\"\n              [attr.aria-expanded]=\"expanded()\"\n              [attr.aria-controls]=\"id + '-instructions'\"\n              (click)=\"expanded.set(!expanded())\"\n            >\n              {{ expanded() ? 'Less' : '\u2026 More' }}\n            </button>\n          }\n        } @else {\n          <p class=\"platform-guide-video-only\">Watch the walkthrough below for this topic.</p>\n        }\n      </section>\n      @if (current.video || embedUrl()) {\n        <section class=\"platform-guide-media\" aria-label=\"Video walkthrough\">\n          <h3><i class=\"bi bi-play-circle\" aria-hidden=\"true\"></i> Video walkthrough</h3>\n          <p>Follow along at your own pace. Pause or replay any step.</p>\n          @for (source of [current.video || current.embed]; track source) {\n            @if (current.video) {\n              <video\n                [src]=\"current.video\"\n                controls\n                preload=\"metadata\"\n                [attr.aria-label]=\"current.title + ' video walkthrough'\"\n              ></video>\n            } @else if (embedUrl(); as embed) {\n              <iframe\n                [src]=\"embed\"\n                [title]=\"current.title + ' video walkthrough'\"\n                loading=\"lazy\"\n                allowfullscreen\n                referrerpolicy=\"strict-origin-when-cross-origin\"\n              ></iframe>\n            }\n          }\n        </section>\n      }\n    }\n  </ng-template>\n</ejs-dialog>\n", styles: ["/* Guide Me appearance is shared in src/platform-ui.css. */\n"] }]
    }], () => [], { heading: [{ type: i0.Input, args: [{ isSignal: true, alias: "heading", required: false }] }], topics: [{ type: i0.Input, args: [{ isSignal: true, alias: "topics", required: true }] }], initialTopic: [{ type: i0.Input, args: [{ isSignal: true, alias: "initialTopic", required: false }] }], closed: [{ type: i0.Output, args: ["closed"] }], instructions: [{ type: i0.ViewChild, args: ['instructions', { isSignal: true }] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(GuideDialogComponent, { className: "GuideDialogComponent", filePath: "src/app/shared/ui/guide-dialog.component.ts", lineNumber: 31 }); })();
