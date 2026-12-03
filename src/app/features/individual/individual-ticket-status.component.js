import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { IndividualService } from './individual.service';
import { activeSession, openDirections, numberValue, stringValue } from './individual-page-support';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
function IndividualTicketStatusComponent_Conditional_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 5);
    i0.ɵɵtext(1, "Ticket is already used.");
    i0.ɵɵelementEnd();
} }
function IndividualTicketStatusComponent_Conditional_27_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 9);
    i0.ɵɵlistener("click", function IndividualTicketStatusComponent_Conditional_27_Conditional_2_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.admit()); });
    i0.ɵɵtext(1, " Admit ");
    i0.ɵɵelementEnd();
} }
function IndividualTicketStatusComponent_Conditional_27_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 10);
    i0.ɵɵlistener("click", function IndividualTicketStatusComponent_Conditional_27_Conditional_3_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.directions()); });
    i0.ɵɵtext(1, " Get Direction ");
    i0.ɵɵelementEnd();
} }
function IndividualTicketStatusComponent_Conditional_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 6);
    i0.ɵɵtext(1, "Ticket is ready.");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(2, IndividualTicketStatusComponent_Conditional_27_Conditional_2_Template, 2, 0, "button", 7)(3, IndividualTicketStatusComponent_Conditional_27_Conditional_3_Template, 2, 0, "button", 8);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.session() ? 2 : 3);
} }
export class IndividualTicketStatusComponent {
    route = inject(ActivatedRoute);
    sessions = inject(AuthSessionService);
    individual = inject(IndividualService);
    ticketInfo = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "ticketInfo" }] : /* istanbul ignore next */ []));
    session = this.sessions.session;
    ticketId = '';
    ngOnInit() {
        this.ticketId = this.route.snapshot.queryParamMap.get('ticketid') ?? '';
        this.individual.getTicketStatus(this.ticketId).subscribe((info) => this.ticketInfo.set(info));
    }
    ticketTitle() {
        return stringValue(this.ticketInfo()?.['ticket_event']) || 'Ticket';
    }
    admit() {
        const session = activeSession(this.sessions);
        if (!session)
            return;
        this.individual
            .updateTicketStatus(session, this.ticketId, 'used')
            .subscribe(() => this.individual
            .getTicketStatus(this.ticketId)
            .subscribe((info) => this.ticketInfo.set(info)));
    }
    directions() {
        openDirections(stringValue(this.ticketInfo()?.['location_name']), this.ticketInfo()?.['location']);
    }
    stringValue = stringValue;
    numberValue = numberValue;
    static ɵfac = function IndividualTicketStatusComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || IndividualTicketStatusComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IndividualTicketStatusComponent, selectors: [["app-individual-ticket-status"]], decls: 28, vars: 12, consts: [[1, "inside-body-content", "individual-web-page"], [1, "individual-status-page"], [1, "individual-status-card"], [1, "individual-status-kicker"], [1, "individual-status-details"], [1, "individual-note-panel", "danger"], [1, "individual-note-panel", "success"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", "py-2"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "click"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", "py-2", 3, "click"]], template: function IndividualTicketStatusComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main", 0)(1, "section", 1)(2, "article", 2)(3, "span", 3);
            i0.ɵɵtext(4, "Ticket Information");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "h1");
            i0.ɵɵtext(6);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "p");
            i0.ɵɵtext(8);
            i0.ɵɵpipe(9, "date");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "p");
            i0.ɵɵtext(11);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "div", 4)(13, "span");
            i0.ɵɵtext(14, "Ticket Number ");
            i0.ɵɵelementStart(15, "strong");
            i0.ɵɵtext(16);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(17, "span");
            i0.ɵɵtext(18, "Admission ");
            i0.ɵɵelementStart(19, "strong");
            i0.ɵɵtext(20);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(21, "span");
            i0.ɵɵtext(22, "Price ");
            i0.ɵɵelementStart(23, "strong");
            i0.ɵɵtext(24);
            i0.ɵɵpipe(25, "currency");
            i0.ɵɵelementEnd()()();
            i0.ɵɵconditionalCreate(26, IndividualTicketStatusComponent_Conditional_26_Template, 2, 0, "div", 5)(27, IndividualTicketStatusComponent_Conditional_27_Template, 4, 1);
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.ticketTitle());
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(9, 7, ctx.stringValue(ctx.ticketInfo()?.["event_date"]), "EEEE - MMMM d, y h:mm a"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.stringValue(ctx.ticketInfo()?.["location_name"]));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.stringValue(ctx.ticketInfo()?.["ticket_number"]) || "- - - - -");
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.stringValue(ctx.ticketInfo()?.["ticket_type"]) || "-");
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(25, 10, ctx.numberValue(ctx.ticketInfo()?.["price"])));
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.stringValue(ctx.ticketInfo()?.["ticket_status"]) === "used" ? 26 : 27);
        } }, dependencies: [ButtonModule, i1.ButtonComponent, CurrencyPipe, DatePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IndividualTicketStatusComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-ticket-status', imports: [ButtonModule, CurrencyPipe, DatePipe], template: "<main class=\"inside-body-content individual-web-page\">\n  <section class=\"individual-status-page\">\n    <article class=\"individual-status-card\">\n      <span class=\"individual-status-kicker\">Ticket Information</span>\n      <h1>{{ ticketTitle() }}</h1>\n      <p>{{ stringValue(ticketInfo()?.['event_date']) | date: 'EEEE - MMMM d, y h:mm a' }}</p>\n      <p>{{ stringValue(ticketInfo()?.['location_name']) }}</p>\n      <div class=\"individual-status-details\">\n        <span\n          >Ticket Number\n          <strong>{{ stringValue(ticketInfo()?.['ticket_number']) || '- - - - -' }}</strong></span\n        >\n        <span\n          >Admission <strong>{{ stringValue(ticketInfo()?.['ticket_type']) || '-' }}</strong></span\n        >\n        <span\n          >Price <strong>{{ numberValue(ticketInfo()?.['price']) | currency }}</strong></span\n        >\n      </div>\n      @if (stringValue(ticketInfo()?.['ticket_status']) === 'used') {\n        <div class=\"individual-note-panel danger\">Ticket is already used.</div>\n      } @else {\n        <div class=\"individual-note-panel success\">Ticket is ready.</div>\n        @if (session()) {\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"btn custom-btn addstoreBtn py-2\"\n            (click)=\"admit()\"\n          >\n            Admit\n          </button>\n        } @else {\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"btn custom-btn lightBtn py-2\"\n            (click)=\"directions()\"\n          >\n            Get Direction\n          </button>\n        }\n      }\n    </article>\n  </section>\n</main>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IndividualTicketStatusComponent, { className: "IndividualTicketStatusComponent", filePath: "src/app/features/individual/individual-ticket-status.component.ts", lineNumber: 18 }); })();
