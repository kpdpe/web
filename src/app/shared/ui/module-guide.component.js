import { GuideDialogComponent } from './guide-dialog.component';
import { EVENT_GUIDE_TOPICS, RAFFLE_GUIDE_TOPICS, AUCTION_GUIDE_TOPICS, CLASS_GUIDE_TOPICS, } from './four-module-guide-topics';
import { Component, computed, input, signal } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { CAMPAIGN_GUIDE_TOPICS, HOME_GUIDE_TOPICS } from './module-guide-topics';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
function ModuleGuideComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-guide-dialog", 3);
    i0.ɵɵlistener("closed", function ModuleGuideComponent_Conditional_3_Template_app_guide_dialog_closed_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.visible.set(false)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("heading", ctx_r1.heading())("topics", ctx_r1.topics())("initialTopic", ctx_r1.selected());
} }
export class ModuleGuideComponent {
    module = input('campaign', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "module" }] : /* istanbul ignore next */ []));
    heading = computed(() => 'Guide Me — ' +
        {
            home: 'Home Page',
            campaign: 'Campaign',
            event: 'Event',
            raffle: 'Raffle',
            auction: 'Auction',
            class: 'Class / Workshop',
        }[this.module()], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "heading" }] : /* istanbul ignore next */ []));
    visible = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "visible" }] : /* istanbul ignore next */ []));
    selected = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selected" }] : /* istanbul ignore next */ []));
    topics = computed(() => ({
        home: HOME_GUIDE_TOPICS,
        campaign: CAMPAIGN_GUIDE_TOPICS,
        event: EVENT_GUIDE_TOPICS,
        raffle: RAFFLE_GUIDE_TOPICS,
        auction: AUCTION_GUIDE_TOPICS,
        class: CLASS_GUIDE_TOPICS,
    })[this.module()], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "topics" }] : /* istanbul ignore next */ []));
    titles = computed(() => this.topics().map((topic) => topic.title), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "titles" }] : /* istanbul ignore next */ []));
    topic = computed(() => this.topics().find((topic) => topic.title === this.selected()) ?? this.topics()[0], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "topic" }] : /* istanbul ignore next */ []));
    static ɵfac = function ModuleGuideComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ModuleGuideComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ModuleGuideComponent, selectors: [["app-module-guide"]], inputs: { module: [1, "module"] }, decls: 4, vars: 1, consts: [["ejs-button", "", "type", "button", 1, "web-guide-me", "platform-guide-trigger", 3, "click"], ["aria-hidden", "true", 1, "web-guide-camera"], [3, "heading", "topics", "initialTopic"], [3, "closed", "heading", "topics", "initialTopic"]], template: function ModuleGuideComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "button", 0);
            i0.ɵɵlistener("click", function ModuleGuideComponent_Template_button_click_0_listener() { return ctx.visible.set(true); });
            i0.ɵɵelement(1, "span", 1);
            i0.ɵɵtext(2, " Guide Me\n");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(3, ModuleGuideComponent_Conditional_3_Template, 1, 3, "app-guide-dialog", 2);
        } if (rf & 2) {
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.visible() ? 3 : -1);
        } }, dependencies: [ButtonModule, i1.ButtonComponent, GuideDialogComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ModuleGuideComponent, [{
        type: Component,
        args: [{ selector: 'app-module-guide', imports: [ButtonModule, GuideDialogComponent], template: "<button ejs-button type=\"button\" class=\"web-guide-me platform-guide-trigger\" (click)=\"visible.set(true)\">\n  <span class=\"web-guide-camera\" aria-hidden=\"true\"></span> Guide Me\n</button>\n@if (visible()) {\n  <app-guide-dialog\n    [heading]=\"heading()\"\n    [topics]=\"topics()\"\n    [initialTopic]=\"selected()\"\n    (closed)=\"visible.set(false)\"\n  />\n}\n" }]
    }], null, { module: [{ type: i0.Input, args: [{ isSignal: true, alias: "module", required: false }] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ModuleGuideComponent, { className: "ModuleGuideComponent", filePath: "src/app/shared/ui/module-guide.component.ts", lineNumber: 17 }); })();
