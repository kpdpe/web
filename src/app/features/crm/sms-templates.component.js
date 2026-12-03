import { Component, inject, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { confirmAction } from '../../shared/ui/confirm-action';
import { readSmsTemplates, writeSmsTemplates } from './sms-template.model';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-inputs";
const _forTrack0 = ($index, $item) => $item.value;
function SmsTemplatesComponent_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 1);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.message());
} }
function SmsTemplatesComponent_For_22_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 16);
    i0.ɵɵlistener("click", function SmsTemplatesComponent_For_22_Template_button_click_0_listener() { const token_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.addToken(token_r3.value)); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const token_r3 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("+ ", token_r3.label);
} }
function SmsTemplatesComponent_Conditional_24_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 17);
    i0.ɵɵlistener("click", function SmsTemplatesComponent_Conditional_24_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.cancelEdit()); });
    i0.ɵɵtext(1, "Cancel");
    i0.ɵɵelementEnd();
} }
function SmsTemplatesComponent_For_29_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 15)(1, "article", 18)(2, "h3");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p", 19);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 20)(7, "button", 21);
    i0.ɵɵlistener("click", function SmsTemplatesComponent_For_29_Template_button_click_7_listener() { const template_r6 = i0.ɵɵrestoreView(_r5).$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.useTemplate.emit(template_r6)); });
    i0.ɵɵtext(8, "Use in Composer");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "button", 17);
    i0.ɵɵlistener("click", function SmsTemplatesComponent_For_29_Template_button_click_9_listener() { const ɵ$index_54_r7 = i0.ɵɵrestoreView(_r5).$index; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.edit(ɵ$index_54_r7)); });
    i0.ɵɵelement(10, "i", 22);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "button", 17);
    i0.ɵɵlistener("click", function SmsTemplatesComponent_For_29_Template_button_click_11_listener() { const ɵ$index_54_r7 = i0.ɵɵrestoreView(_r5).$index; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.remove(ɵ$index_54_r7)); });
    i0.ɵɵelement(12, "i", 23);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const template_r6 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(template_r6.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(template_r6.body);
    i0.ɵɵadvance(4);
    i0.ɵɵattribute("aria-label", "Edit " + template_r6.name);
    i0.ɵɵadvance(2);
    i0.ɵɵattribute("aria-label", "Delete " + template_r6.name);
} }
function SmsTemplatesComponent_ForEmpty_30_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "No SMS templates saved. Create one above.");
    i0.ɵɵelementEnd();
} }
function SmsTemplatesComponent_ForEmpty_30_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, SmsTemplatesComponent_ForEmpty_30_Conditional_0_Template, 2, 0, "p");
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵconditional(!ctx_r0.loadFailed() ? 0 : -1);
} }
export class SmsTemplatesComponent {
    sessions = inject(AuthSessionService);
    fb = inject(FormBuilder);
    useTemplate = output();
    templates = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "templates" }] : /* istanbul ignore next */ []));
    message = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []));
    loadFailed = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loadFailed" }] : /* istanbul ignore next */ []));
    editingIndex = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editingIndex" }] : /* istanbul ignore next */ []));
    tokens = [
        { label: 'First Name', value: '{{first_name}}' },
        { label: 'Last Name', value: '{{last_name}}' },
        { label: 'Organization', value: '{{organization_name}}' },
    ];
    form = this.fb.nonNullable.group({
        name: ['', [Validators.required, Validators.pattern(/\S/)]],
        body: ['', [Validators.required, Validators.pattern(/\S/)]],
    });
    organizationId = '';
    ngOnInit() {
        this.organizationId = organizationIdFor(this.sessions.session());
        try {
            this.templates.set(readSmsTemplates(localStorage, this.organizationId));
        }
        catch {
            this.loadFailed.set(true);
            this.message.set('Unable to read saved SMS templates. Existing data has not been changed.');
        }
    }
    addToken(token) {
        this.form.controls.body.setValue(this.form.controls.body.value + token);
    }
    save() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            this.message.set('Please enter both a template name and message body.');
            return;
        }
        const value = this.form.getRawValue();
        const template = { name: value.name.trim(), body: value.body.trim() };
        const templates = [...this.templates()];
        const index = this.editingIndex();
        if (index === null)
            templates.unshift(template);
        else
            templates[index] = template;
        if (this.persist(templates)) {
            this.cancelEdit();
            this.message.set(index === null ? 'SMS template created.' : 'SMS template updated.');
        }
    }
    edit(index) {
        this.editingIndex.set(index);
        this.form.setValue(this.templates()[index]);
        this.message.set('');
    }
    cancelEdit() {
        this.editingIndex.set(null);
        this.form.reset();
    }
    async remove(index) {
        const template = this.templates()[index];
        if (!template || !(await confirmAction(`Delete template "${template.name}"?`)))
            return;
        if (this.persist(this.templates().filter((_, position) => position !== index))) {
            this.cancelEdit();
            this.message.set('SMS template deleted.');
        }
    }
    persist(templates) {
        if (this.loadFailed())
            return false;
        if (organizationIdFor(this.sessions.session()) !== this.organizationId) {
            this.message.set('Organization changed. Reopen SMS Templates before saving.');
            return false;
        }
        try {
            writeSmsTemplates(localStorage, this.organizationId, templates);
            this.templates.set(templates);
            return true;
        }
        catch {
            this.message.set('Unable to save templates in this browser. Your edits have been kept.');
            return false;
        }
    }
    static ɵfac = function SmsTemplatesComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SmsTemplatesComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SmsTemplatesComponent, selectors: [["app-sms-templates"]], outputs: { useTemplate: "useTemplate" }, decls: 31, vars: 8, consts: [[1, "platform-panel", "crm-outreach-content"], ["role", "status"], [3, "ngSubmit", "formGroup"], [1, "row", "g-3"], [1, "col-12"], ["for", "sms-template-name"], ["id", "sms-template-name", "formControlName", "name", "placeholder", "e.g. Volunteer Reminder, Urgent Appeal"], ["for", "sms-template-body"], ["id", "sms-template-body", "formControlName", "body", "placeholder", "Write reusable SMS message content...", 3, "multiline"], [1, "d-flex", "flex-wrap", "gap-2", "my-3"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "sms-template-token"], [1, "d-flex", "justify-content-end", "gap-2", "mb-4"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "sms-template-save", 3, "disabled"], [1, "sms-template-grid"], [1, "sms-template-cell"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "sms-template-token", 3, "click"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "lightBtn", 3, "click"], [1, "platform-panel", "p-3", "border", "rounded", "sms-template-card"], [1, "flex-grow-1"], [1, "sms-template-actions"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", "sms-template-use", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square", "text-success"], ["aria-hidden", "true", 1, "bi", "bi-trash2", "text-danger"]], template: function SmsTemplatesComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "h2");
            i0.ɵɵtext(2, "Reusable SMS Templates");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "p");
            i0.ɵɵtext(4, "Pre-built templates for common nonprofit communication scenarios.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p");
            i0.ɵɵtext(6, "Templates are saved for this organization in this browser only.");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(7, SmsTemplatesComponent_Conditional_7_Template, 2, 1, "p", 1);
            i0.ɵɵelementStart(8, "form", 2);
            i0.ɵɵlistener("ngSubmit", function SmsTemplatesComponent_Template_form_ngSubmit_8_listener() { return ctx.save(); });
            i0.ɵɵelementStart(9, "h3");
            i0.ɵɵtext(10);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "div", 3)(12, "div", 4)(13, "label", 5);
            i0.ɵɵtext(14, "Template Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(15, "ejs-textbox", 6);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "div", 4)(17, "label", 7);
            i0.ɵɵtext(18, "Message Body");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(19, "ejs-textbox", 8);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(20, "div", 9);
            i0.ɵɵrepeaterCreate(21, SmsTemplatesComponent_For_22_Template, 2, 1, "button", 10, _forTrack0);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "div", 11);
            i0.ɵɵconditionalCreate(24, SmsTemplatesComponent_Conditional_24_Template, 2, 0, "button", 12);
            i0.ɵɵelementStart(25, "button", 13);
            i0.ɵɵtext(26);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(27, "div", 14);
            i0.ɵɵrepeaterCreate(28, SmsTemplatesComponent_For_29_Template, 13, 4, "div", 15, i0.ɵɵrepeaterTrackByIndex, false, SmsTemplatesComponent_ForEmpty_30_Template, 1, 1);
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(7);
            i0.ɵɵconditional(ctx.message() ? 7 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.editingIndex() === null ? "Create New SMS Template" : "Edit SMS Template");
            i0.ɵɵadvance(5);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("multiline", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(ctx.tokens);
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.editingIndex() !== null ? 24 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.loadFailed());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.editingIndex() === null ? "Save Template" : "Update Template");
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(ctx.templates());
        } }, dependencies: [ReactiveFormsModule, i1.ɵNgNoValidate, i1.NgControlStatus, i1.NgControlStatusGroup, i1.FormGroupDirective, i1.FormControlName, ButtonModule, i2.ButtonComponent, TextBoxModule, i3.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SmsTemplatesComponent, [{
        type: Component,
        args: [{ selector: 'app-sms-templates', imports: [ReactiveFormsModule, ButtonModule, TextBoxModule], template: "<section class=\"platform-panel crm-outreach-content\">\r\n  <h2>Reusable SMS Templates</h2>\r\n  <p>Pre-built templates for common nonprofit communication scenarios.</p>\r\n  <p>Templates are saved for this organization in this browser only.</p>\r\n  @if (message()) { <p role=\"status\">{{ message() }}</p> }\r\n  <form [formGroup]=\"form\" (ngSubmit)=\"save()\">\r\n    <h3>{{ editingIndex() === null ? 'Create New SMS Template' : 'Edit SMS Template' }}</h3>\r\n    <div class=\"row g-3\">\r\n      <div class=\"col-12\">\r\n        <label for=\"sms-template-name\">Template Name</label>\r\n        <ejs-textbox id=\"sms-template-name\" formControlName=\"name\" placeholder=\"e.g. Volunteer Reminder, Urgent Appeal\" />\r\n      </div>\r\n      <div class=\"col-12\">\r\n        <label for=\"sms-template-body\">Message Body</label>\r\n        <ejs-textbox id=\"sms-template-body\" formControlName=\"body\" [multiline]=\"true\" placeholder=\"Write reusable SMS message content...\" />\r\n      </div>\r\n    </div>\r\n    <div class=\"d-flex flex-wrap gap-2 my-3\">\r\n      @for (token of tokens; track token.value) {\r\n        <button ejs-button type=\"button\" class=\"btn custom-btn sms-template-token\" (click)=\"addToken(token.value)\">+ {{ token.label }}</button>\r\n      }\r\n    </div>\r\n    <div class=\"d-flex justify-content-end gap-2 mb-4\">\r\n      @if (editingIndex() !== null) {\r\n        <button ejs-button type=\"button\" class=\"btn custom-btn lightBtn\" (click)=\"cancelEdit()\">Cancel</button>\r\n      }\r\n      <button ejs-button type=\"submit\" class=\"btn custom-btn sms-template-save\" [disabled]=\"loadFailed()\">{{ editingIndex() === null ? 'Save Template' : 'Update Template' }}</button>\r\n    </div>\r\n  </form>\r\n  <div class=\"sms-template-grid\">\r\n    @for (template of templates(); track $index; let index = $index) {\r\n      <div class=\"sms-template-cell\">\r\n        <article class=\"platform-panel p-3 border rounded sms-template-card\">\r\n          <h3>{{ template.name }}</h3>\r\n          <p class=\"flex-grow-1\">{{ template.body }}</p>\r\n          <div class=\"sms-template-actions\">\r\n            <button ejs-button type=\"button\" class=\"btn custom-btn greenBtn sms-template-use\" (click)=\"useTemplate.emit(template)\">Use in Composer</button>\r\n            <button ejs-button type=\"button\" class=\"btn custom-btn lightBtn\" [attr.aria-label]=\"'Edit ' + template.name\" (click)=\"edit(index)\"><i class=\"bi bi-pencil-square text-success\" aria-hidden=\"true\"></i></button>\r\n            <button ejs-button type=\"button\" class=\"btn custom-btn lightBtn\" [attr.aria-label]=\"'Delete ' + template.name\" (click)=\"remove(index)\"><i class=\"bi bi-trash2 text-danger\" aria-hidden=\"true\"></i></button>\r\n          </div>\r\n        </article>\r\n      </div>\r\n    } @empty {\r\n      @if (!loadFailed()) { <p>No SMS templates saved. Create one above.</p> }\r\n    }\r\n  </div>\r\n</section>\r\n", styles: ["/* Layout and controls use the shared global platform styles. */\n"] }]
    }], null, { useTemplate: [{ type: i0.Output, args: ["useTemplate"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SmsTemplatesComponent, { className: "SmsTemplatesComponent", filePath: "src/app/features/crm/sms-templates.component.ts", lineNumber: 15 }); })();
