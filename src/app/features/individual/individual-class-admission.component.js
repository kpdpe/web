import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { IndividualService } from './individual.service';
import { activeSession, openDirections, numberValue, stringValue } from './individual-page-support';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
function IndividualClassAdmissionComponent_Conditional_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 5);
    i0.ɵɵtext(1, "Admission is already used.");
    i0.ɵɵelementEnd();
} }
function IndividualClassAdmissionComponent_Conditional_23_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 9);
    i0.ɵɵlistener("click", function IndividualClassAdmissionComponent_Conditional_23_Conditional_2_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.admit()); });
    i0.ɵɵtext(1, " Admit ");
    i0.ɵɵelementEnd();
} }
function IndividualClassAdmissionComponent_Conditional_23_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 10);
    i0.ɵɵlistener("click", function IndividualClassAdmissionComponent_Conditional_23_Conditional_3_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.directions()); });
    i0.ɵɵtext(1, " Get Direction ");
    i0.ɵɵelementEnd();
} }
function IndividualClassAdmissionComponent_Conditional_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 6);
    i0.ɵɵtext(1, "Admission is ready.");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(2, IndividualClassAdmissionComponent_Conditional_23_Conditional_2_Template, 2, 0, "button", 7)(3, IndividualClassAdmissionComponent_Conditional_23_Conditional_3_Template, 2, 0, "button", 8);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.session() ? 2 : 3);
} }
export class IndividualClassAdmissionComponent {
    route = inject(ActivatedRoute);
    sessions = inject(AuthSessionService);
    individual = inject(IndividualService);
    admissionInfo = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "admissionInfo" }] : /* istanbul ignore next */ []));
    session = this.sessions.session;
    admissionId = '';
    ngOnInit() {
        this.admissionId = this.route.snapshot.queryParamMap.get('admissionid') ?? '';
        this.individual
            .getClassAdmission(this.admissionId)
            .subscribe((info) => this.admissionInfo.set(info));
    }
    admit() {
        const session = activeSession(this.sessions);
        if (!session)
            return;
        this.individual
            .updateClassAdmission(session, this.admissionId, 'used')
            .subscribe(() => this.individual
            .getClassAdmission(this.admissionId)
            .subscribe((info) => this.admissionInfo.set(info)));
    }
    directions() {
        openDirections(stringValue(this.admissionInfo()?.['location_name']), this.admissionInfo()?.['location']);
    }
    stringValue = stringValue;
    numberValue = numberValue;
    static ɵfac = function IndividualClassAdmissionComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || IndividualClassAdmissionComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IndividualClassAdmissionComponent, selectors: [["app-individual-class-admission"]], decls: 24, vars: 11, consts: [[1, "inside-body-content", "individual-web-page"], [1, "individual-status-page"], [1, "individual-status-card"], [1, "individual-status-kicker"], [1, "individual-status-details"], [1, "individual-note-panel", "danger"], [1, "individual-note-panel", "success"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", "py-2"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "click"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", "py-2", 3, "click"]], template: function IndividualClassAdmissionComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main", 0)(1, "section", 1)(2, "article", 2)(3, "span", 3);
            i0.ɵɵtext(4, "Class Admission Information");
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
            i0.ɵɵtext(18, "Price ");
            i0.ɵɵelementStart(19, "strong");
            i0.ɵɵtext(20);
            i0.ɵɵpipe(21, "currency");
            i0.ɵɵelementEnd()()();
            i0.ɵɵconditionalCreate(22, IndividualClassAdmissionComponent_Conditional_22_Template, 2, 0, "div", 5)(23, IndividualClassAdmissionComponent_Conditional_23_Template, 4, 1);
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.stringValue(ctx.admissionInfo()?.["class"]) || "Class Admission");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind2(9, 6, ctx.stringValue(ctx.admissionInfo()?.["class_start_datetime"]), "EEEE - MMMM d, y h:mm a"), " ");
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.stringValue(ctx.admissionInfo()?.["location_name"]));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.stringValue(ctx.admissionInfo()?.["class_number"]) || "- - - - -");
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(21, 9, ctx.numberValue(ctx.admissionInfo()?.["price"])));
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.stringValue(ctx.admissionInfo()?.["signup_status"]) === "used" ? 22 : 23);
        } }, dependencies: [ButtonModule, i1.ButtonComponent, CurrencyPipe, DatePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IndividualClassAdmissionComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-class-admission', imports: [ButtonModule, CurrencyPipe, DatePipe], template: "<main class=\"inside-body-content individual-web-page\">\n  <section class=\"individual-status-page\">\n    <article class=\"individual-status-card\">\n      <span class=\"individual-status-kicker\">Class Admission Information</span>\n      <h1>{{ stringValue(admissionInfo()?.['class']) || 'Class Admission' }}</h1>\n      <p>\n        {{\n          stringValue(admissionInfo()?.['class_start_datetime']) | date: 'EEEE - MMMM d, y h:mm a'\n        }}\n      </p>\n      <p>{{ stringValue(admissionInfo()?.['location_name']) }}</p>\n      <div class=\"individual-status-details\">\n        <span\n          >Ticket Number\n          <strong>{{ stringValue(admissionInfo()?.['class_number']) || '- - - - -' }}</strong></span\n        >\n        <span\n          >Price <strong>{{ numberValue(admissionInfo()?.['price']) | currency }}</strong></span\n        >\n      </div>\n      @if (stringValue(admissionInfo()?.['signup_status']) === 'used') {\n        <div class=\"individual-note-panel danger\">Admission is already used.</div>\n      } @else {\n        <div class=\"individual-note-panel success\">Admission is ready.</div>\n        @if (session()) {\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"btn custom-btn addstoreBtn py-2\"\n            (click)=\"admit()\"\n          >\n            Admit\n          </button>\n        } @else {\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"btn custom-btn lightBtn py-2\"\n            (click)=\"directions()\"\n          >\n            Get Direction\n          </button>\n        }\n      }\n    </article>\n  </section>\n</main>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IndividualClassAdmissionComponent, { className: "IndividualClassAdmissionComponent", filePath: "src/app/features/individual/individual-class-admission.component.ts", lineNumber: 18 }); })();
