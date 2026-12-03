import { DatePipe } from '@angular/common';
import { Component, Input, inject, signal } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { SupportService } from './support.service';
import { supportError } from './support.models';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
function IncidentActivityComponent_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 1);
    i0.ɵɵtext(1, "Loading activity\u2026");
    i0.ɵɵelementEnd();
} }
function IncidentActivityComponent_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "p", 4);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 5);
    i0.ɵɵlistener("click", function IncidentActivityComponent_Conditional_6_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.load(true)); });
    i0.ɵɵtext(3, "Retry activity");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.error());
} }
function IncidentActivityComponent_For_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li")(1, "div")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "p");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const event_r3 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(event_r3.action);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" \u00B7 ", i0.ɵɵpipeBind3(5, 5, event_r3.timestamp, "MMM d, y HH:mm:ss", "UTC"), " UTC");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", event_r3.actor, " \u00B7 Generation ", event_r3.generation.slice(0, 12));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(event_r3.details);
} }
function IncidentActivityComponent_ForEmpty_10_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "li");
    i0.ɵɵtext(1, "No recorded activity yet.");
    i0.ɵɵelementEnd();
} }
function IncidentActivityComponent_ForEmpty_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, IncidentActivityComponent_ForEmpty_10_Conditional_0_Template, 2, 0, "li");
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵconditional(!ctx_r1.loading() && !ctx_r1.error() ? 0 : -1);
} }
function IncidentActivityComponent_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 6);
    i0.ɵɵlistener("click", function IncidentActivityComponent_Conditional_11_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.load()); });
    i0.ɵɵtext(1, "Load older activity");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("disabled", ctx_r1.loading());
} }
export class IncidentActivityComponent {
    incidentId = '';
    revision = 0;
    service = inject(SupportService);
    request = 0;
    events = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "events" }] : /* istanbul ignore next */ []));
    cursor = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "cursor" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    ngOnChanges() { void this.load(true); }
    ngOnDestroy() { this.request++; }
    async load(reset = false) {
        const request = ++this.request;
        this.loading.set(true);
        this.error.set('');
        if (reset) {
            this.events.set([]);
            this.cursor.set('');
        }
        try {
            const response = await this.service.activity(this.incidentId, reset ? '' : this.cursor());
            if (request !== this.request)
                return;
            this.events.update(events => [...events, ...response.items]);
            this.cursor.set(response.next_cursor);
        }
        catch (error) {
            if (request === this.request)
                this.error.set(supportError(error));
        }
        finally {
            if (request === this.request)
                this.loading.set(false);
        }
    }
    static ɵfac = function IncidentActivityComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || IncidentActivityComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IncidentActivityComponent, selectors: [["app-incident-activity"]], inputs: { incidentId: "incidentId", revision: "revision" }, features: [i0.ɵɵNgOnChangesFeature], decls: 12, vars: 5, consts: [["aria-label", "Incident activity", 1, "platform-panel", "support-activity"], ["role", "status"], [1, "support-timeline"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", 3, "disabled"], ["role", "alert", 1, "alert", "alert-danger"], ["ejs-button", "", "type", "button", 3, "click"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", 3, "click", "disabled"]], template: function IncidentActivityComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "h3");
            i0.ɵɵtext(2, "Activity and internal notes");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "p");
            i0.ɵɵtext(4, "Newest first. Previous incident generations remain in this timeline. Events before Support tracking was enabled may not have a recorded history.");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(5, IncidentActivityComponent_Conditional_5_Template, 2, 0, "p", 1);
            i0.ɵɵconditionalCreate(6, IncidentActivityComponent_Conditional_6_Template, 4, 1);
            i0.ɵɵelementStart(7, "ol", 2);
            i0.ɵɵrepeaterCreate(8, IncidentActivityComponent_For_9_Template, 10, 9, "li", null, i0.ɵɵrepeaterTrackByIndex, false, IncidentActivityComponent_ForEmpty_10_Template, 1, 1);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(11, IncidentActivityComponent_Conditional_11_Template, 2, 1, "button", 3);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵattribute("aria-busy", ctx.loading());
            i0.ɵɵadvance(5);
            i0.ɵɵconditional(ctx.loading() ? 5 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.error() ? 6 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(ctx.events());
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.cursor() ? 11 : -1);
        } }, dependencies: [ButtonModule, i1.ButtonComponent, DatePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IncidentActivityComponent, [{
        type: Component,
        args: [{ selector: 'app-incident-activity', imports: [DatePipe, ButtonModule], template: "<section class=\"platform-panel support-activity\" aria-label=\"Incident activity\" [attr.aria-busy]=\"loading()\">\n  <h3>Activity and internal notes</h3>\n  <p>Newest first. Previous incident generations remain in this timeline. Events before Support tracking was enabled may not have a recorded history.</p>\n  @if (loading()) { <p role=\"status\">Loading activity\u2026</p> }\n  @if (error()) { <p role=\"alert\" class=\"alert alert-danger\">{{ error() }}</p><button ejs-button type=\"button\" (click)=\"load(true)\">Retry activity</button> }\n  <ol class=\"support-timeline\">\n    @for (event of events(); track $index) {\n      <li><div><strong>{{ event.action }}</strong> \u00B7 {{ event.timestamp | date:'MMM d, y HH:mm:ss':'UTC' }} UTC</div>\n        <div>{{ event.actor }} \u00B7 Generation {{ event.generation.slice(0, 12) }}</div><p>{{ event.details }}</p></li>\n    } @empty { @if (!loading() && !error()) { <li>No recorded activity yet.</li> } }\n  </ol>\n  @if (cursor()) { <button ejs-button type=\"button\" class=\"btn custom-btn lightBtn\" [disabled]=\"loading()\" (click)=\"load()\">Load older activity</button> }\n</section>\r\n" }]
    }], null, { incidentId: [{
            type: Input,
            args: [{ required: true }]
        }], revision: [{
            type: Input
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IncidentActivityComponent, { className: "IncidentActivityComponent", filePath: "src/app/features/operations/support/incident-activity.component.ts", lineNumber: 13 }); })();
