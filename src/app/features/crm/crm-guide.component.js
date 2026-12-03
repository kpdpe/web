import { GuideDialogComponent } from '../../shared/ui/guide-dialog.component';
import { Component, computed, input, signal } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
function CrmGuideComponent_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 2);
    i0.ɵɵlistener("click", function CrmGuideComponent_Conditional_0_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.visible.set(true)); });
    i0.ɵɵelement(1, "img", 3);
    i0.ɵɵelementEnd();
} }
function CrmGuideComponent_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-guide-dialog", 4);
    i0.ɵɵlistener("closed", function CrmGuideComponent_Conditional_1_Template_app_guide_dialog_closed_0_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.visible.set(false)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("topics", ctx_r1.guideTopics());
} }
const videoRoot = 'https://gany-content-145505076425.s3.us-east-1.amazonaws.com/00000000-0000-0000-0000-000000000000/video/';
// Exact video assets from Web origin/develop's shared crm-header template.
const guides = {
    contacts: [
        { title: 'Add CRM contacts', file: '4.+Contacts%2C+Add+CRM+contacts.mp4' },
        { title: 'Import contacts', file: '5.+Import+Contact+CVS+files+only..mp4' },
        { title: 'Export contacts', file: '6.+Export+Contacts.mp4' },
        {
            title: 'Download import template',
            file: '7.+Download+import+template.mp4',
        },
    ],
    contact: [{ title: 'Edit contact', file: '8.+Edit+CRM+contact.mp4' }],
    groups: [
        {
            title: 'Contact groups',
            file: '3.+Contact+Group%2C+Add+contact+group.mp4',
        },
    ],
    emailMarketing: [{ title: 'Send email', file: '1.+CRM+Send+Email.mp4' }],
    templates: [{ title: 'Email templates', file: '2.+Add+Email+Template.mp4' }],
    notes: [{ title: 'Manage notes', file: '9.+Manage+Notes%2C+Add+contact+notes.mp4' }],
    pledges: [
        {
            title: 'Manage pledges',
            file: '10.+Manage+pledge%2C+Add+contact+pledge..mp4',
        },
    ],
    documents: [
        {
            title: 'Manage documents',
            file: '11.+Manage+Document%2C+Add+contact+document.mp4',
        },
    ],
};
const topicAliases = {
    group: 'groups',
    email: 'emailMarketing',
    template: 'templates',
    note: 'notes',
    pledge: 'pledges',
    document: 'documents',
    payment: 'pledges',
    payments: 'pledges',
};
export class CrmGuideComponent {
    topic = input('contacts', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "topic" }] : /* istanbul ignore next */ []));
    visible = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "visible" }] : /* istanbul ignore next */ []));
    guideTopics = computed(() => this.videos().map((video) => ({ title: video.title, steps: [], video: video.url })), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "guideTopics" }] : /* istanbul ignore next */ []));
    videos = computed(() => (guides[topicAliases[this.topic()] ?? this.topic()] ?? []).map((video) => ({
        title: video.title,
        url: videoRoot + video.file,
    })), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "videos" }] : /* istanbul ignore next */ []));
    static ɵfac = function CrmGuideComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CrmGuideComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CrmGuideComponent, selectors: [["app-crm-guide"]], inputs: { topic: [1, "topic"] }, decls: 2, vars: 2, consts: [["ejs-button", "", "type", "button", "aria-label", "Guide Me", 1, "platform-guide-button", "platform-guide-trigger"], ["heading", "Guide Me \u2014 CRM", 3, "topics"], ["ejs-button", "", "type", "button", "aria-label", "Guide Me", 1, "platform-guide-button", "platform-guide-trigger", 3, "click"], ["src", "/assets/images/new-ui-image/learn-button.png", "alt", "Guide Me"], ["heading", "Guide Me \u2014 CRM", 3, "closed", "topics"]], template: function CrmGuideComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵconditionalCreate(0, CrmGuideComponent_Conditional_0_Template, 2, 0, "button", 0);
            i0.ɵɵconditionalCreate(1, CrmGuideComponent_Conditional_1_Template, 1, 1, "app-guide-dialog", 1);
        } if (rf & 2) {
            i0.ɵɵconditional(ctx.videos().length ? 0 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.visible() ? 1 : -1);
        } }, dependencies: [ButtonModule, i1.ButtonComponent, GuideDialogComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CrmGuideComponent, [{
        type: Component,
        args: [{ selector: 'app-crm-guide', imports: [ButtonModule, GuideDialogComponent], template: "@if (videos().length) {\n  <button\n    ejs-button\n    type=\"button\"\n    class=\"platform-guide-button platform-guide-trigger\"\n    aria-label=\"Guide Me\"\n    (click)=\"visible.set(true)\"\n  >\n    <img src=\"/assets/images/new-ui-image/learn-button.png\" alt=\"Guide Me\" />\n  </button>\n}\n@if (visible()) {\n  <app-guide-dialog\n    heading=\"Guide Me \u2014 CRM\"\n    [topics]=\"guideTopics()\"\n    (closed)=\"visible.set(false)\"\n  />\n}\n", styles: ["/* Shared presentation is defined in src/platform-ui.css. */\n"] }]
    }], null, { topic: [{ type: i0.Input, args: [{ isSignal: true, alias: "topic", required: false }] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CrmGuideComponent, { className: "CrmGuideComponent", filePath: "src/app/features/crm/crm-guide.component.ts", lineNumber: 58 }); })();
