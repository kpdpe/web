import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MyAccountService } from '../my-account/my-account.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
function ContactPage_Conditional_55_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 18);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.statusMessage());
} }
export class ContactPage {
    accounts = inject(MyAccountService);
    submitting = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "submitting" }] : /* istanbul ignore next */ []));
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    submit(form) {
        if (this.submitting())
            return;
        if (form.invalid) {
            form.control.markAllAsTouched();
            this.statusMessage.set('Complete the required fields before submitting.');
            return;
        }
        const value = form.value;
        this.submitting.set(true);
        this.statusMessage.set('');
        this.accounts
            .userContactUsRequest({
            username: value['name'],
            email: value['email'],
            phone: value['phone'],
            subject: value['subject'],
            message: [
                value['organization'] ? `Organization: ${value['organization']}` : '',
                value['message'],
            ]
                .filter(Boolean)
                .join('\n\n'),
        })
            .subscribe({
            next: () => {
                form.resetForm();
                this.submitting.set(false);
                this.statusMessage.set('Your inquiry was submitted. Our team will follow up soon.');
            },
            error: () => {
                this.submitting.set(false);
                this.statusMessage.set('We could not submit your inquiry. Email support@gogiveanywhere.com or try again.');
            },
        });
    }
    static ɵfac = function ContactPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ContactPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ContactPage, selectors: [["app-contact-page"]], decls: 56, vars: 3, consts: [["inquiryForm", "ngForm"], [1, "page-hero", "compact"], [1, "eyebrow"], [1, "lede"], [1, "section-block", "contact-layout"], [1, "contact-card"], [1, "contact-methods"], ["href", "tel:+19493426501"], ["href", "mailto:support@gogiveanywhere.com"], ["aria-label", "GiveAnywhere inquiry form", 1, "inquiry-form", 3, "ngSubmit"], ["name", "name", "autocomplete", "name", "ngModel", ""], ["name", "email", "type", "email", "autocomplete", "email", "ngModel", "", "required", "", "email", ""], ["name", "phone", "type", "tel", "autocomplete", "tel", "ngModel", "", "required", "", "pattern", "[0-9]{10}"], ["name", "organization", "autocomplete", "organization", "ngModel", ""], ["name", "subject", "ngModel", "", "required", ""], [1, "full"], ["name", "message", "rows", "6", "placeholder", "Tell us what you are trying to accomplish.", "ngModel", "", "required", ""], ["type", "submit", 1, "button", 3, "disabled"], ["role", "status", 1, "full"]], template: function ContactPage_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "section", 1)(1, "p", 2);
            i0.ɵɵtext(2, "Contact");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "h1");
            i0.ɵɵtext(4, "Talk with a real person about your fundraiser.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p", 3);
            i0.ɵɵtext(6, " Share the campaign, event, partnership, or support need you are working on. Our team will help you find a practical next step. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "section", 4)(8, "div", 5)(9, "p", 2);
            i0.ɵɵtext(10, "Direct support");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "h2");
            i0.ɵɵtext(12, "Fundraising help from real people.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "p");
            i0.ɵɵtext(14, " Use this page for demo requests, nonprofit account support, pricing questions, partnership inquiries, or platform guidance. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "div", 6)(16, "article")(17, "strong");
            i0.ɵɵtext(18, "Phone");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "a", 7);
            i0.ɵɵtext(20, "(949) 342-6501");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(21, "article")(22, "strong");
            i0.ɵɵtext(23, "Email");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(24, "a", 8);
            i0.ɵɵtext(25, "support@gogiveanywhere.com");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(26, "article")(27, "strong");
            i0.ɵɵtext(28, "Office");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(29, "span");
            i0.ɵɵtext(30, "2512 Chambers Rd, Suite #105, Tustin, CA 92780");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(31, "form", 9, 0);
            i0.ɵɵlistener("ngSubmit", function ContactPage_Template_form_ngSubmit_31_listener() { i0.ɵɵrestoreView(_r1); const inquiryForm_r2 = i0.ɵɵreference(32); return i0.ɵɵresetView(ctx.submit(inquiryForm_r2)); });
            i0.ɵɵelementStart(33, "label");
            i0.ɵɵtext(34, "Name");
            i0.ɵɵelement(35, "input", 10);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(36, "label");
            i0.ɵɵtext(37, "Email");
            i0.ɵɵelement(38, "input", 11);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(39, "label");
            i0.ɵɵtext(40, "Phone");
            i0.ɵɵelement(41, "input", 12);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(42, "small");
            i0.ɵɵtext(43, "Enter a 10-digit phone number.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(44, "label");
            i0.ɵɵtext(45, "Organization");
            i0.ɵɵelement(46, "input", 13);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(47, "label");
            i0.ɵɵtext(48, "Subject");
            i0.ɵɵelement(49, "input", 14);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(50, "label", 15);
            i0.ɵɵtext(51, "Message");
            i0.ɵɵelement(52, "textarea", 16);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(53, "button", 17);
            i0.ɵɵtext(54);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(55, ContactPage_Conditional_55_Template, 2, 1, "p", 18);
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(35);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(5);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.submitting());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.submitting() ? "Sending..." : "Submit Inquiry", " ");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.statusMessage() ? 55 : -1);
        } }, dependencies: [FormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.PatternValidator, i1.EmailValidator, i1.NgModel, i1.NgForm], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ContactPage, [{
        type: Component,
        args: [{ selector: 'app-contact-page', imports: [FormsModule], template: "<section class=\"page-hero compact\">\n  <p class=\"eyebrow\">Contact</p>\n  <h1>Talk with a real person about your fundraiser.</h1>\n  <p class=\"lede\">\n    Share the campaign, event, partnership, or support need you are working on. Our team will help\n    you find a practical next step.\n  </p>\n</section>\n\n<section class=\"section-block contact-layout\">\n  <div class=\"contact-card\">\n    <p class=\"eyebrow\">Direct support</p>\n    <h2>Fundraising help from real people.</h2>\n    <p>\n      Use this page for demo requests, nonprofit account support, pricing questions, partnership\n      inquiries, or platform guidance.\n    </p>\n    <div class=\"contact-methods\">\n      <article>\n        <strong>Phone</strong>\n        <a href=\"tel:+19493426501\">(949) 342-6501</a>\n      </article>\n      <article>\n        <strong>Email</strong>\n        <a href=\"mailto:support@gogiveanywhere.com\">support&#64;gogiveanywhere.com</a>\n      </article>\n      <article>\n        <strong>Office</strong>\n        <span>2512 Chambers Rd, Suite #105, Tustin, CA 92780</span>\n      </article>\n    </div>\n  </div>\n\n  <form\n    #inquiryForm=\"ngForm\"\n    class=\"inquiry-form\"\n    aria-label=\"GiveAnywhere inquiry form\"\n    (ngSubmit)=\"submit(inquiryForm)\"\n  >\n    <label>Name<input name=\"name\" autocomplete=\"name\" ngModel /></label>\n    <label\n      >Email<input name=\"email\" type=\"email\" autocomplete=\"email\" ngModel required email\n    /></label>\n    <label\n      >Phone<input\n        name=\"phone\"\n        type=\"tel\"\n        autocomplete=\"tel\"\n        ngModel\n        required\n        pattern=\"[0-9]{10}\"\n      /><small>Enter a 10-digit phone number.</small></label\n    >\n    <label>Organization<input name=\"organization\" autocomplete=\"organization\" ngModel /></label>\n    <label>Subject<input name=\"subject\" ngModel required /></label>\n    <label class=\"full\"\n      >Message<textarea\n        name=\"message\"\n        rows=\"6\"\n        placeholder=\"Tell us what you are trying to accomplish.\"\n        ngModel\n        required\n      ></textarea>\n    </label>\n    <button class=\"button\" type=\"submit\" [disabled]=\"submitting()\">\n      {{ submitting() ? 'Sending...' : 'Submit Inquiry' }}\n    </button>\n    @if (statusMessage()) {\n      <p class=\"full\" role=\"status\">{{ statusMessage() }}</p>\n    }\n  </form>\n</section>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ContactPage, { className: "ContactPage", filePath: "src/app/features/contact/contact.page.ts", lineNumber: 11 }); })();
