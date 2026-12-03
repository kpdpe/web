import { DOCUMENT } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { finalize } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@syncfusion/ej2-angular-inputs";
const _c0 = () => ({ "aria-label": "First Name" });
const _c1 = () => ({ "aria-label": "Last Name" });
const _c2 = () => ({ "aria-label": "Business Email" });
const _c3 = () => ({ "aria-label": "Phone Number" });
const _c4 = () => ({ "aria-label": "Job Title" });
const _c5 = () => ({ "aria-label": "Company Name" });
const _c6 = () => ({ "aria-label": "Website" });
const _c7 = () => ({ "aria-label": "LinkedIn Profile (Optional)" });
const _c8 = () => ({ "aria-label": "Country" });
const _c9 = () => ({ "aria-label": "State / Province" });
const _c10 = () => ({ "aria-labelledby": "partner-organization-type-label" });
const _c11 = () => ({ "aria-label": "Primary Services" });
const _c12 = () => ({ "aria-label": "Organizations You Serve" });
const _c13 = () => ({ "aria-label": "Nonprofit Clients" });
const _c14 = () => ({ "aria-label": "Why would you like to join the Partner Network?" });
function BecomePartnerComponent_Conditional_291_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 104);
    i0.ɵɵtext(1, "First Name is required.");
    i0.ɵɵelementEnd();
} }
function BecomePartnerComponent_Conditional_296_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 104);
    i0.ɵɵtext(1, "Last Name is required.");
    i0.ɵɵelementEnd();
} }
function BecomePartnerComponent_Conditional_301_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 104);
    i0.ɵɵtext(1, "Enter a valid business email.");
    i0.ɵɵelementEnd();
} }
function BecomePartnerComponent_Conditional_306_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 104);
    i0.ɵɵtext(1, "Phone Number is required.");
    i0.ɵɵelementEnd();
} }
function BecomePartnerComponent_Conditional_389_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 150);
    i0.ɵɵtext(1, "Application submitted successfully.");
    i0.ɵɵelementEnd();
} }
function BecomePartnerComponent_Conditional_390_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 104);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.errorMessage());
} }
export class BecomePartnerComponent {
    document = inject(DOCUMENT);
    api = inject(ApiClientService);
    destroyRef = inject(DestroyRef);
    fb = inject(FormBuilder).nonNullable;
    submitting = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "submitting" }] : /* istanbul ignore next */ []));
    isFormSubmitted = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isFormSubmitted" }] : /* istanbul ignore next */ []));
    errorMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
    organizationTypes = [
        'Consultant',
        'Marketing Agency',
        'Digital Agency',
        'Nonprofit Association',
        'Community Foundation',
        'Chamber of Commerce',
        'Technology Company',
        'Financial Institution',
        'Other',
    ];
    // Field names and default values are the source AccountService contact request contract.
    contactForm = this.fb.group({
        username: [''],
        subject: ['Become Partner Application'],
        email: ['', [Validators.required, Validators.email]],
        phone: ['', Validators.required],
        first_name: ['', Validators.required],
        last_name: ['', Validators.required],
        job_title: [''],
        company_name: [''],
        website: [''],
        linkedin_profile: [''],
        country: [''],
        state: [''],
        organization_type: [''],
        about_organization: [''],
        appname: [''],
        runway: this.fb.control(''),
        nonprofit_clients: this.fb.control(''),
        referral_partnerships: [false],
        consulting_services: [false],
        implementation_services: [false],
        co_marketing_opportunities: [false],
        technology_integrations: [false],
        white_label_solutions: [false],
        corporate_giving: [false],
        community_partnerships: [false],
        not_sure_yet: [false],
    });
    scrollToApplication() {
        this.document
            .getElementById('partner-application')
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    onSubmit() {
        if (this.submitting())
            return;
        this.isFormSubmitted.set(false);
        this.errorMessage.set('');
        if (this.contactForm.invalid) {
            this.contactForm.markAllAsTouched();
            this.errorMessage.set('Complete the required contact fields and enter a valid business email.');
            return;
        }
        this.submitting.set(true);
        // The existing MyAccountService contact DTO requires a message field absent from
        // this source request. Reuse the shared API client without changing that service.
        this.api
            .post('user/contactus', this.contactForm.getRawValue())
            .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.submitting.set(false)))
            .subscribe({
            next: () => {
                this.isFormSubmitted.set(true);
                // Non-nullable defaults preserve subject and checkbox booleans on a new application.
                this.contactForm.reset();
            },
            error: () => this.errorMessage.set('Failed to submit request. Please try again.'),
        });
    }
    static ɵfac = function BecomePartnerComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || BecomePartnerComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: BecomePartnerComponent, selectors: [["app-become-partner"]], hostAttrs: [1, "partner-brand-page"], decls: 403, vars: 43, consts: [[1, "inside-body-content"], [1, "partner-join-hero", "voilet-bg", "text-white", "position-relative", "overflow-hidden"], [1, "container", "position-relative"], [1, "partner-join-hero-grid"], [1, "col-lg-6"], [1, "d-inline-flex", "align-items-center", "gap-2", "mb-4"], [1, "badge", "green-bg", "green-txt", "px-3", "py-2", "rounded-pill"], [1, "display-4", "fw-bold", "lh-sm", "mb-3"], [1, "yellow-txt"], [1, "lead", "text-white", "mb-3", "fw-bold"], [1, "partner-visual-1", "para", "fs-6", "mb-4"], [1, "d-flex", "flex-wrap", "gap-3", "mb-4"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", "px-5", 3, "click"], ["routerLink", "/contactus", "queryParamsHandling", "preserve", 1, "btn", "custom-btn", "greenBtn"], [1, "position-relative"], [1, "partner-visual-2", "rounded-4", "overflow-hidden", "shadow-lg", "position-relative"], [1, "py-5", "position-relative", "overflow-hidden"], [1, "container"], [1, "text-center", "mb-5"], [1, "badge", "green-bg", "green-txt", "px-3", "py-2", "rounded-pill", "mb-3"], [1, "fw-bold", "mb-2"], [1, "para", "mb-0"], [1, "partner-journey-grid"], [1, "col-md-6", "col-lg-3"], [1, "partner-visual-3", "position-relative", "h-100", "p-4", "rounded-4"], [1, "partner-visual-4", "position-absolute"], [1, "partner-visual-5", "d-flex", "align-items-center", "justify-content-center", "rounded-4", "mb-4"], [1, "bi", "bi-file-earmark-check", "fs-4"], [1, "small", "fw-bold", "voilet-txt"], [1, "fw-bold", "mt-2", "mb-3"], [1, "small", "text-muted", "mb-0"], [1, "mt-4", "small", "fw-semibold", "txt-color"], [1, "bi", "bi-arrow-up-right", "ms-1"], [1, "partner-visual-6", "position-relative", "h-100", "p-4", "rounded-4"], [1, "partner-visual-7", "position-absolute"], [1, "partner-visual-8", "d-flex", "align-items-center", "justify-content-center", "rounded-4", "mb-4"], [1, "bi", "bi-chat-heart", "fs-4"], [1, "partner-visual-9", "small", "fw-bold"], [1, "partner-visual-10", "mt-4", "small", "fw-semibold"], [1, "partner-visual-11", "position-relative", "h-100", "p-4", "rounded-4", "overflow-hidden"], [1, "partner-visual-12", "position-absolute", "rounded-circle"], [1, "partner-visual-13", "position-absolute"], [1, "partner-visual-14", "d-flex", "align-items-center", "justify-content-center", "rounded-4", "mb-4"], [1, "bi", "bi-stars", "fs-4"], [1, "small", "fw-bold", "text-white-50"], [1, "small", "text-white-50", "mb-0"], [1, "mt-4", "small", "fw-semibold", "text-white"], [1, "bi", "bi-check-circle-fill", "ms-1"], [1, "partner-visual-15", "position-relative", "h-100", "p-4", "rounded-4"], [1, "partner-visual-16", "position-absolute"], [1, "partner-visual-17", "d-flex", "align-items-center", "justify-content-center", "rounded-4", "mb-4"], [1, "bi", "bi-rocket-takeoff", "fs-4"], [1, "partner-visual-18", "small", "fw-bold"], [1, "partner-visual-19", "mt-4", "small", "fw-semibold"], [1, "row", "justify-content-center", "mt-5"], [1, "col-lg-8"], [1, "partner-visual-20", "d-flex", "flex-column", "flex-sm-row", "align-items-center", "justify-content-center", "gap-3", "text-center", "p-3", "rounded-4"], [1, "partner-visual-21", "d-flex", "align-items-center", "justify-content-center", "rounded-circle"], [1, "bi", "bi-hand-thumbs-up"], [1, "fw-bold", "small", "text-lg-start", "text-md-start", "text-sm-center", "text-center"], [1, "small", "text-muted", "text-lg-start", "text-md-start", "text-sm-center", "text-center"], ["id", "partner-support-benefits", "aria-labelledby", "partner-support-title", 1, "partner-support-benefits"], [1, "partner-support-inner"], [1, "partner-support-heading"], [1, "eyebrow"], ["id", "partner-support-title"], [1, "partner-support-intro"], ["aria-label", "Your partner advantage"], [1, "partner-support-grid"], ["aria-hidden", "true", 1, "bi", "bi-cash-stack"], ["aria-hidden", "true", 1, "bi", "bi-person-check"], ["aria-hidden", "true", 1, "bi", "bi-mortarboard"], ["aria-hidden", "true", 1, "bi", "bi-megaphone"], ["aria-hidden", "true", 1, "bi", "bi-speedometer2"], ["aria-hidden", "true", 1, "bi", "bi-share"], ["aria-hidden", "true", 1, "bi", "bi-map"], ["aria-hidden", "true", 1, "bi", "bi-lightning-charge"], [1, "partner-support-closing"], [1, "py-5", "bg-light"], ["id", "partner-tiers", 1, "partner-tier-grid"], [1, "col-lg-4"], [1, "bg-white", "border", "rounded-4", "p-4", "h-100"], [1, "fw-bold"], [1, "small", "text-muted", "mb-3"], [1, "list-unstyled", "small", "mb-0"], [1, "mb-2"], [1, "bi", "bi-check", "text-success", "me-2"], [1, "partner-visual-49", "bg-white", "border", "border-2", "rounded-4", "p-4", "h-100"], [1, "partner-visual-50", "badge", "rounded-pill", "mb-2"], [1, "text-center", "mt-4"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", "px-4", 3, "click"], ["id", "partner-application", 1, "partner-visual-51", "py-5"], [1, "row", "justify-content-center", "text-center", "mb-5"], [1, "partner-visual-52", "badge", "rounded-pill", "px-3", "py-2", "mb-3"], [1, "fw-bold", "mb-3"], [1, "row", "justify-content-center"], [1, "col-xl-10"], [1, "card", "border-0", "shadow", "rounded-4"], [1, "card-body", "p-4", "p-lg-5", 3, "ngSubmit", "formGroup"], [1, "fw-bold", "mb-4"], [1, "row", "g-3"], [1, "col-md-6"], ["for", "first_name", 1, "form-label"], ["id", "first_name", "type", "text", "formControlName", "first_name", 3, "htmlAttributes"], ["role", "alert", 1, "field-error"], ["for", "last_name", 1, "form-label"], ["id", "last_name", "type", "text", "formControlName", "last_name", 3, "htmlAttributes"], ["for", "email", 1, "form-label"], ["id", "email", "type", "email", "formControlName", "email", 3, "htmlAttributes"], ["for", "phone", 1, "form-label"], ["id", "phone", "type", "tel", "formControlName", "phone", 3, "htmlAttributes"], [1, "col-12"], ["for", "job_title", 1, "form-label"], ["id", "job_title", "type", "text", "formControlName", "job_title", 3, "htmlAttributes"], [1, "my-4"], ["for", "company_name", 1, "form-label"], ["id", "company_name", "type", "text", "formControlName", "company_name", 3, "htmlAttributes"], ["for", "website", 1, "form-label"], ["id", "website", "type", "url", "formControlName", "website", 3, "htmlAttributes"], ["for", "linkedin_profile", 1, "form-label"], ["id", "linkedin_profile", "type", "url", "formControlName", "linkedin_profile", 3, "htmlAttributes"], [1, "col-md-3"], ["for", "country", 1, "form-label"], ["id", "country", "type", "text", "formControlName", "country", 3, "htmlAttributes"], ["for", "state", 1, "form-label"], ["id", "state", "type", "text", "formControlName", "state", 3, "htmlAttributes"], ["id", "partner-organization-type-label", "for", "organization_type_input", 1, "form-label"], ["id", "organization_type", "formControlName", "organization_type", "placeholder", "Select Organization Type", 3, "htmlAttributes", "dataSource"], ["for", "appname", 1, "form-label"], ["id", "appname", "type", "text", "formControlName", "appname", 3, "htmlAttributes"], ["for", "runway", 1, "form-label"], ["id", "runway", "formControlName", "runway", "format", "n0", 3, "htmlAttributes", "decimals"], ["for", "nonprofit_clients", 1, "form-label"], ["id", "nonprofit_clients", "formControlName", "nonprofit_clients", "format", "n0", 3, "htmlAttributes", "decimals"], ["for", "about_organization", 1, "form-label"], ["id", "about_organization", "formControlName", "about_organization", 3, "htmlAttributes", "multiline"], [1, "text-muted", "small", "mb-3"], [1, "row"], [1, "col-md-4"], [1, "form-check", "mb-2"], ["formControlName", "referral_partnerships", "label", "Referral Partnerships"], ["formControlName", "consulting_services", "label", "Consulting Services"], ["formControlName", "implementation_services", "label", "Implementation Services"], ["formControlName", "co_marketing_opportunities", "label", "Co-Marketing Opportunities"], ["formControlName", "technology_integrations", "label", "Technology Integrations"], ["formControlName", "white_label_solutions", "label", "White-Label Solutions"], ["formControlName", "corporate_giving", "label", "Corporate Giving"], ["formControlName", "community_partnerships", "label", "Community Partnerships"], ["formControlName", "not_sure_yet", "label", "I'm Not Sure Yet"], ["ejs-button", "", "type", "submit", 1, "btn", "custom-btn", "greenBtn", "px-5", 3, "disabled"], ["role", "status", 1, "mt-3", "text-success"], [1, "py-5"], [1, "row", "justify-content-center", "text-center"], [1, "partner-visual-53", "badge", "rounded-pill", "px-3", "py-2", "mb-3"], [1, "para", "mb-4"], ["routerLink", "/contactus", "queryParamsHandling", "preserve", 1, "btn", "custom-btn", "greenBtn", "px-4"]], template: function BecomePartnerComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main", 0)(1, "section", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6);
            i0.ɵɵtext(7, " Become a Partner ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(8, "h1", 7);
            i0.ɵɵtext(9, " Let's Build Your ");
            i0.ɵɵelementStart(10, "span", 8);
            i0.ɵɵtext(11, "Partnership");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(12, "p", 9);
            i0.ɵɵtext(13, " Your path to a meaningful partnership starts here. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "p", 10);
            i0.ɵɵtext(15, " Tell us about your business, and we'll help you find the right partnership path to start serving nonprofits, create meaningful impact, and grow with GiveAnywhere. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "div", 11)(17, "button", 12);
            i0.ɵɵlistener("click", function BecomePartnerComponent_Template_button_click_17_listener() { return ctx.scrollToApplication(); });
            i0.ɵɵtext(18, " Start Your Application ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "a", 13);
            i0.ɵɵtext(20, " Schedule a Partnership Consultation ");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(21, "div", 4)(22, "div", 14);
            i0.ɵɵelement(23, "div", 15);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(24, "section", 16)(25, "div", 17)(26, "div", 18)(27, "span", 19);
            i0.ɵɵtext(28, " Simple. Guided. Built for You. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(29, "h2", 20);
            i0.ɵɵtext(30, "Your Partner Journey Starts Here");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(31, "p", 21);
            i0.ɵɵtext(32, "Joining the Partner Network is simple.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(33, "div", 22)(34, "div", 23)(35, "div", 24)(36, "div", 25);
            i0.ɵɵtext(37, "01");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(38, "div", 26);
            i0.ɵɵelement(39, "i", 27);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(40, "span", 28);
            i0.ɵɵtext(41, " STEP ONE ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(42, "h5", 29);
            i0.ɵɵtext(43, "Apply");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(44, "p", 30);
            i0.ɵɵtext(45, " Tell us about your business and how you help organizations succeed. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(46, "div", 31);
            i0.ɵɵtext(47, " Start here ");
            i0.ɵɵelement(48, "i", 32);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(49, "div", 23)(50, "div", 33)(51, "div", 34);
            i0.ɵɵtext(52, "02");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(53, "div", 35);
            i0.ɵɵelement(54, "i", 36);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(55, "span", 37);
            i0.ɵɵtext(56, " STEP TWO ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(57, "h5", 29);
            i0.ɵɵtext(58, "Meet Our Team");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(59, "p", 30);
            i0.ɵɵtext(60, " We'll learn about your goals and recommend the partnership path that's right for you. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(61, "div", 38);
            i0.ɵɵtext(62, " Find your fit ");
            i0.ɵɵelement(63, "i", 32);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(64, "div", 23)(65, "div", 39);
            i0.ɵɵelement(66, "div", 40);
            i0.ɵɵelementStart(67, "div", 41);
            i0.ɵɵtext(68, "03");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(69, "div", 42);
            i0.ɵɵelement(70, "i", 43);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(71, "span", 44);
            i0.ɵɵtext(72, " STEP THREE ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(73, "h5", 29);
            i0.ɵɵtext(74, "Welcome to the Network");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(75, "p", 45);
            i0.ɵɵtext(76, " Receive onboarding, training, and partner resources designed to help you succeed. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(77, "div", 46);
            i0.ɵɵtext(78, " You're in ");
            i0.ɵɵelement(79, "i", 47);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(80, "div", 23)(81, "div", 48)(82, "div", 49);
            i0.ɵɵtext(83, "04");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(84, "div", 50);
            i0.ɵɵelement(85, "i", 51);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(86, "span", 52);
            i0.ɵɵtext(87, " STEP FOUR ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(88, "h5", 29);
            i0.ɵɵtext(89, "Launch Your First Referral");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(90, "p", 30);
            i0.ɵɵtext(91, " We'll support you as you introduce organizations to GiveAnywhere. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(92, "div", 53);
            i0.ɵɵtext(93, " Make an impact ");
            i0.ɵɵelement(94, "i", 32);
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(95, "div", 54)(96, "div", 55)(97, "div", 56)(98, "div", 57);
            i0.ɵɵelement(99, "i", 58);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(100, "div")(101, "div", 59);
            i0.ɵɵtext(102, " We're with you every step of the way. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(103, "div", 60);
            i0.ɵɵtext(104, " From your first application to your first successful referral. ");
            i0.ɵɵelementEnd()()()()()()();
            i0.ɵɵelementStart(105, "section", 61)(106, "div", 62)(107, "header", 63)(108, "p", 64);
            i0.ɵɵtext(109, "Partner Benefits");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(110, "h2", 65);
            i0.ɵɵtext(111, "What You'll Receive");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(112, "p");
            i0.ɵɵtext(113, "Everything you need to build a successful partnership, grow your reach, and create meaningful impact.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(114, "div", 66)(115, "div")(116, "h3");
            i0.ɵɵtext(117, "More Than a Partnership");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(118, "p");
            i0.ɵɵtext(119, "Get the people, resources, tools, and opportunities you need to confidently grow your nonprofit network.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(120, "ul", 67)(121, "li");
            i0.ɵɵtext(122, "Expert Support");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(123, "li");
            i0.ɵɵtext(124, "Growth Tools");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(125, "li");
            i0.ɵɵtext(126, "Marketing");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(127, "div", 68)(128, "article");
            i0.ɵɵelement(129, "i", 69);
            i0.ɵɵelementStart(130, "h3");
            i0.ɵɵtext(131, "Referral Commissions");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(132, "p");
            i0.ɵɵtext(133, "Competitive recurring referral commissions.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(134, "article");
            i0.ɵɵelement(135, "i", 70);
            i0.ɵɵelementStart(136, "h3");
            i0.ɵɵtext(137, "Dedicated Success Manager");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(138, "p");
            i0.ɵɵtext(139, "Guidance from a dedicated Partner Success Manager.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(140, "article");
            i0.ɵɵelement(141, "i", 71);
            i0.ɵɵelementStart(142, "h3");
            i0.ɵɵtext(143, "Onboarding & Certification");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(144, "p");
            i0.ɵɵtext(145, "Training and resources designed for your success.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(146, "article");
            i0.ɵɵelement(147, "i", 72);
            i0.ɵɵelementStart(148, "h3");
            i0.ɵɵtext(149, "Sales & Marketing");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(150, "p");
            i0.ɵɵtext(151, "Sales enablement and marketing resources.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(152, "article");
            i0.ɵɵelement(153, "i", 73);
            i0.ɵɵelementStart(154, "h3");
            i0.ɵɵtext(155, "Referral Dashboard");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(156, "p");
            i0.ɵɵtext(157, "Track referrals through your partner dashboard.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(158, "article");
            i0.ɵɵelement(159, "i", 74);
            i0.ɵɵelementStart(160, "h3");
            i0.ɵɵtext(161, "Co-Marketing");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(162, "p");
            i0.ɵɵtext(163, "Joint marketing opportunities with GiveAnywhere.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(164, "article");
            i0.ɵɵelement(165, "i", 75);
            i0.ɵɵelementStart(166, "h3");
            i0.ɵɵtext(167, "Product Roadmap");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(168, "p");
            i0.ɵɵtext(169, "Product updates and roadmap previews.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(170, "article");
            i0.ɵɵelement(171, "i", 76);
            i0.ɵɵelementStart(172, "h3");
            i0.ɵɵtext(173, "Early Access");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(174, "p");
            i0.ɵɵtext(175, "Early access to future partner tools.");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(176, "p", 77);
            i0.ɵɵtext(177, "Built to help you succeed. Our success is measured by ");
            i0.ɵɵelementStart(178, "strong");
            i0.ɵɵtext(179, "the impact our partners help create.");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(180, "section", 78)(181, "div", 17)(182, "div", 18)(183, "h2", 20);
            i0.ɵɵtext(184, "Grow With Us");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(185, "p", 21);
            i0.ɵɵtext(186, " Wherever you begin, the Partner Network is designed to grow alongside your business. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(187, "div", 79)(188, "div", 80)(189, "div", 81)(190, "h5", 82);
            i0.ɵɵtext(191, "Registered Partner");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(192, "p", 83);
            i0.ɵɵtext(193, " Perfect for organizations beginning their partnership journey. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(194, "ul", 84)(195, "li", 85);
            i0.ɵɵelement(196, "i", 86);
            i0.ɵɵtext(197, "Partner onboarding");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(198, "li", 85);
            i0.ɵɵelement(199, "i", 86);
            i0.ɵɵtext(200, "Training");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(201, "li", 85);
            i0.ɵɵelement(202, "i", 86);
            i0.ɵɵtext(203, "Marketing resources");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(204, "li", 85);
            i0.ɵɵelement(205, "i", 86);
            i0.ɵɵtext(206, "Referral tracking");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(207, "li", 85);
            i0.ɵɵelement(208, "i", 86);
            i0.ɵɵtext(209, "Standard referral commissions ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(210, "li");
            i0.ɵɵelement(211, "i", 86);
            i0.ɵɵtext(212, "Dedicated support");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(213, "div", 80)(214, "div", 87)(215, "span", 88);
            i0.ɵɵtext(216, "Most Popular");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(217, "h5", 82);
            i0.ɵɵtext(218, "Growth Partner");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(219, "p", 83);
            i0.ɵɵtext(220, " Designed for partners consistently helping nonprofits succeed. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(221, "ul", 84)(222, "li", 85);
            i0.ɵɵelement(223, "i", 86);
            i0.ɵɵtext(224, "Enhanced referral opportunities ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(225, "li", 85);
            i0.ɵɵelement(226, "i", 86);
            i0.ɵɵtext(227, "Joint marketing campaigns ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(228, "li", 85);
            i0.ɵɵelement(229, "i", 86);
            i0.ɵɵtext(230, "Sales collaboration");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(231, "li", 85);
            i0.ɵɵelement(232, "i", 86);
            i0.ɵɵtext(233, "Early access to new features ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(234, "li");
            i0.ɵɵelement(235, "i", 86);
            i0.ɵɵtext(236, "Expanded partner resources");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(237, "div", 80)(238, "div", 81)(239, "h5", 82);
            i0.ɵɵtext(240, "Strategic Partner");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(241, "p", 83);
            i0.ɵɵtext(242, "Our highest level of collaboration.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(243, "ul", 84)(244, "li", 85);
            i0.ɵɵelement(245, "i", 86);
            i0.ɵɵtext(246, "Executive relationship management ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(247, "li", 85);
            i0.ɵɵelement(248, "i", 86);
            i0.ɵɵtext(249, "Joint business planning ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(250, "li", 85);
            i0.ɵɵelement(251, "i", 86);
            i0.ɵɵtext(252, "Custom partnership agreements ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(253, "li", 85);
            i0.ɵɵelement(254, "i", 86);
            i0.ɵɵtext(255, "White-label opportunities ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(256, "li", 85);
            i0.ɵɵelement(257, "i", 86);
            i0.ɵɵtext(258, "API collaboration");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(259, "li", 85);
            i0.ɵɵelement(260, "i", 86);
            i0.ɵɵtext(261, "Co-investment marketing initiatives ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(262, "li");
            i0.ɵɵelement(263, "i", 86);
            i0.ɵɵtext(264, "Preferred partnership opportunities ");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(265, "div", 89)(266, "p", 83);
            i0.ɵɵtext(267, " Not sure which tier fits? Apply and we'll help you find the right one. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(268, "button", 90);
            i0.ɵɵlistener("click", function BecomePartnerComponent_Template_button_click_268_listener() { return ctx.scrollToApplication(); });
            i0.ɵɵtext(269, " Start Your Application ");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(270, "section", 91)(271, "div", 17)(272, "div", 92)(273, "div", 55)(274, "span", 93);
            i0.ɵɵtext(275, " Partner Application ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(276, "h2", 94);
            i0.ɵɵtext(277, "Ready to Join?");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(278, "p", 21);
            i0.ɵɵtext(279, " Complete this short application and we'll help determine the partnership that's the best fit for your business. ");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(280, "div", 95)(281, "div", 96)(282, "div", 97)(283, "form", 98);
            i0.ɵɵlistener("ngSubmit", function BecomePartnerComponent_Template_form_ngSubmit_283_listener() { return ctx.onSubmit(); });
            i0.ɵɵelementStart(284, "h5", 99);
            i0.ɵɵtext(285, "Contact Information");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(286, "div", 100)(287, "div", 101)(288, "label", 102);
            i0.ɵɵtext(289, "First Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(290, "ejs-textbox", 103);
            i0.ɵɵcontrolCreate();
            i0.ɵɵconditionalCreate(291, BecomePartnerComponent_Conditional_291_Template, 2, 0, "p", 104);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(292, "div", 101)(293, "label", 105);
            i0.ɵɵtext(294, "Last Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(295, "ejs-textbox", 106);
            i0.ɵɵcontrolCreate();
            i0.ɵɵconditionalCreate(296, BecomePartnerComponent_Conditional_296_Template, 2, 0, "p", 104);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(297, "div", 101)(298, "label", 107);
            i0.ɵɵtext(299, "Business Email");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(300, "ejs-textbox", 108);
            i0.ɵɵcontrolCreate();
            i0.ɵɵconditionalCreate(301, BecomePartnerComponent_Conditional_301_Template, 2, 0, "p", 104);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(302, "div", 101)(303, "label", 109);
            i0.ɵɵtext(304, "Phone Number");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(305, "ejs-textbox", 110);
            i0.ɵɵcontrolCreate();
            i0.ɵɵconditionalCreate(306, BecomePartnerComponent_Conditional_306_Template, 2, 0, "p", 104);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(307, "div", 111)(308, "label", 112);
            i0.ɵɵtext(309, "Job Title");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(310, "ejs-textbox", 113);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(311, "hr", 114);
            i0.ɵɵelementStart(312, "h5", 99);
            i0.ɵɵtext(313, "Company Information");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(314, "div", 100)(315, "div", 101)(316, "label", 115);
            i0.ɵɵtext(317, "Company Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(318, "ejs-textbox", 116);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(319, "div", 101)(320, "label", 117);
            i0.ɵɵtext(321, "Website");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(322, "ejs-textbox", 118);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(323, "div", 101)(324, "label", 119);
            i0.ɵɵtext(325, "LinkedIn Profile (Optional)");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(326, "ejs-textbox", 120);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(327, "div", 121)(328, "label", 122);
            i0.ɵɵtext(329, "Country");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(330, "ejs-textbox", 123);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(331, "div", 121)(332, "label", 124);
            i0.ɵɵtext(333, "State / Province");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(334, "ejs-textbox", 125);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(335, "hr", 114);
            i0.ɵɵelementStart(336, "h5", 94);
            i0.ɵɵtext(337, "About Your Business");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(338, "div", 100)(339, "div", 101)(340, "label", 126);
            i0.ɵɵtext(341, "Organization Type");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(342, "ejs-dropdownlist", 127);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(343, "div", 101)(344, "label", 128);
            i0.ɵɵtext(345, "Primary Services");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(346, "ejs-textbox", 129);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(347, "div", 101)(348, "label", 130);
            i0.ɵɵtext(349, "Organizations You Serve");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(350, "ejs-numerictextbox", 131);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(351, "div", 101)(352, "label", 132);
            i0.ɵɵtext(353, "Nonprofit Clients");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(354, "ejs-numerictextbox", 133);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(355, "div", 111)(356, "label", 134);
            i0.ɵɵtext(357, "Why would you like to join the Partner Network?");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(358, "ejs-textbox", 135);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(359, "hr", 114);
            i0.ɵɵelementStart(360, "h5", 20);
            i0.ɵɵtext(361, "Partnership Interests");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(362, "p", 136);
            i0.ɵɵtext(363, "Select all that apply.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(364, "div", 137)(365, "div", 138)(366, "div", 139);
            i0.ɵɵelement(367, "ejs-checkbox", 140);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(368, "div", 139);
            i0.ɵɵelement(369, "ejs-checkbox", 141);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(370, "div", 139);
            i0.ɵɵelement(371, "ejs-checkbox", 142);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(372, "div", 138)(373, "div", 139);
            i0.ɵɵelement(374, "ejs-checkbox", 143);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(375, "div", 139);
            i0.ɵɵelement(376, "ejs-checkbox", 144);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(377, "div", 139);
            i0.ɵɵelement(378, "ejs-checkbox", 145);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(379, "div", 138)(380, "div", 139);
            i0.ɵɵelement(381, "ejs-checkbox", 146);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(382, "div", 139);
            i0.ɵɵelement(383, "ejs-checkbox", 147);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(384, "div", 139);
            i0.ɵɵelement(385, "ejs-checkbox", 148);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(386, "div", 89)(387, "button", 149);
            i0.ɵɵtext(388);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(389, BecomePartnerComponent_Conditional_389_Template, 2, 0, "p", 150);
            i0.ɵɵconditionalCreate(390, BecomePartnerComponent_Conditional_390_Template, 2, 1, "p", 104);
            i0.ɵɵelementEnd()()()()()()();
            i0.ɵɵelementStart(391, "section", 151)(392, "div", 17)(393, "div", 152)(394, "div", 55)(395, "span", 153);
            i0.ɵɵtext(396, " Not Ready Yet? ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(397, "h2", 94);
            i0.ɵɵtext(398, "Every Great Partnership Starts With a Conversation");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(399, "p", 154);
            i0.ɵɵtext(400, " If you'd like to learn more about the Partner Network, we'd love to hear about your business, answer your questions, and explore how we can grow together. ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(401, "a", 155);
            i0.ɵɵtext(402, " Schedule a Partnership Consultation ");
            i0.ɵɵelementEnd()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(283);
            i0.ɵɵproperty("formGroup", ctx.contactForm);
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(28, _c0));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.contactForm.controls.first_name.touched && ctx.contactForm.controls.first_name.invalid ? 291 : -1);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(29, _c1));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.contactForm.controls.last_name.touched && ctx.contactForm.controls.last_name.invalid ? 296 : -1);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(30, _c2));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.contactForm.controls.email.touched && ctx.contactForm.controls.email.invalid ? 301 : -1);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(31, _c3));
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.contactForm.controls.phone.touched && ctx.contactForm.controls.phone.invalid ? 306 : -1);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(32, _c4));
            i0.ɵɵcontrol();
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(33, _c5));
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(34, _c6));
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(35, _c7));
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(36, _c8));
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(37, _c9));
            i0.ɵɵcontrol();
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(38, _c10))("dataSource", ctx.organizationTypes);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(39, _c11));
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(40, _c12))("decimals", 0);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(41, _c13))("decimals", 0);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("htmlAttributes", i0.ɵɵpureFunction0(42, _c14))("multiline", true);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(9);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.submitting());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.submitting() ? "Submitting\u2026" : "Submit Application", " ");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.isFormSubmitted() ? 389 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.errorMessage() ? 390 : -1);
        } }, dependencies: [ReactiveFormsModule, i1.ɵNgNoValidate, i1.NgControlStatus, i1.NgControlStatusGroup, i1.FormGroupDirective, i1.FormControlName, RouterLink,
            ButtonModule, i2.ButtonComponent, CheckBoxModule, i2.CheckBoxComponent, DropDownListModule, i3.DropDownListComponent, NumericTextBoxModule, i4.NumericTextBoxComponent, TextBoxModule, i4.TextBoxComponent], styles: ["@import './partners-source.css';\n\n.partner-visual-1[_ngcontent-%COMP%] {\n  max-width: 600px;\n}\n\n.partner-visual-2[_ngcontent-%COMP%] {\n  min-height: 380px;\n  background: url('/assets/partner-community-collaboration.png');\n  background-size: cover;\n  background-position: center;\n  border: 1px solid rgba(255, 255, 255, 0.15);\n}\n\n.partner-visual-3[_ngcontent-%COMP%] {\n  background: linear-gradient(145deg, rgba(80, 36, 136, 0.1), rgba(80, 36, 136, 0.03));\n  border: 1px solid rgba(80, 36, 136, 0.1);\n}\n\n.partner-visual-4[_ngcontent-%COMP%] {\n  top: 15px;\n  right: 20px;\n  font-size: 48px;\n  line-height: 1;\n  font-weight: 800;\n  color: rgba(80, 36, 136, 0.08);\n}\n\n.partner-visual-5[_ngcontent-%COMP%] {\n  width: 58px;\n  height: 58px;\n  background: var(--%NS%primary-color);\n  color: #fff;\n}\n\n.partner-visual-6[_ngcontent-%COMP%] {\n  background: linear-gradient(145deg, rgba(0, 105, 87, 0.1), rgba(0, 105, 87, 0.03));\n  border: 1px solid rgba(0, 105, 87, 0.1);\n}\n\n.partner-visual-7[_ngcontent-%COMP%] {\n  top: 15px;\n  right: 20px;\n  font-size: 48px;\n  line-height: 1;\n  font-weight: 800;\n  color: rgba(0, 105, 87, 0.08);\n}\n\n.partner-visual-8[_ngcontent-%COMP%] {\n  width: 58px;\n  height: 58px;\n  background: var(--%NS%green-color);\n  color: #fff;\n}\n\n.partner-visual-9[_ngcontent-%COMP%] {\n  color: var(--%NS%green-color);\n}\n\n.partner-visual-10[_ngcontent-%COMP%] {\n  color: var(--%NS%green-color);\n}\n\n.partner-visual-11[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-color);\n  color: #fff;\n  box-shadow: 0 12px 30px rgba(80, 36, 136, 0.18);\n}\n\n.partner-visual-12[_ngcontent-%COMP%] {\n  width: 150px;\n  height: 150px;\n  right: -75px;\n  top: -75px;\n  background: rgba(255, 255, 255, 0.08);\n}\n\n.partner-visual-13[_ngcontent-%COMP%] {\n  top: 15px;\n  right: 20px;\n  font-size: 48px;\n  line-height: 1;\n  font-weight: 800;\n  color: rgba(255, 255, 255, 0.1);\n}\n\n.partner-visual-14[_ngcontent-%COMP%] {\n  width: 58px;\n  height: 58px;\n  background: rgba(255, 255, 255, 0.14);\n  color: #fff;\n}\n\n.partner-visual-15[_ngcontent-%COMP%] {\n  background: linear-gradient(145deg, rgba(199, 0, 57, 0.09), rgba(199, 0, 57, 0.025));\n  border: 1px solid rgba(199, 0, 57, 0.1);\n}\n\n.partner-visual-16[_ngcontent-%COMP%] {\n  top: 15px;\n  right: 20px;\n  font-size: 48px;\n  line-height: 1;\n  font-weight: 800;\n  color: rgba(199, 0, 57, 0.08);\n}\n\n.partner-visual-17[_ngcontent-%COMP%] {\n  width: 58px;\n  height: 58px;\n  background: var(--%NS%primary-color);\n  color: #fff;\n}\n\n.partner-visual-18[_ngcontent-%COMP%] {\n  color: var(--%NS%primary-color);\n}\n\n.partner-visual-19[_ngcontent-%COMP%] {\n  color: var(--%NS%primary-color);\n}\n\n.partner-visual-20[_ngcontent-%COMP%] {\n  background: rgba(80, 36, 136, 0.05);\n  border: 1px solid rgba(80, 36, 136, 0.08);\n}\n\n.partner-visual-21[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  background: var(--%NS%green-color);\n  color: #fff;\n  flex-shrink: 0;\n}\n\n.partner-visual-22[_ngcontent-%COMP%] {\n  background: var(--%NS%voilet-color);\n}\n\n.partner-visual-23[_ngcontent-%COMP%] {\n  width: 420px;\n  height: 420px;\n  top: -230px;\n  right: -150px;\n  background: rgba(255, 255, 255, 0.05);\n}\n\n.partner-visual-24[_ngcontent-%COMP%] {\n  width: 280px;\n  height: 280px;\n  bottom: -170px;\n  left: -120px;\n  background: rgba(255, 255, 255, 0.04);\n}\n\n.partner-visual-25[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.1);\n  color: #fff;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n}\n\n.partner-visual-26[_ngcontent-%COMP%] {\n  max-width: 720px;\n}\n\n.partner-visual-27[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.09);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n}\n\n.partner-visual-28[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  background: rgba(255, 255, 255, 0.12);\n}\n\n.partner-visual-29[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.13);\n  border: 1px solid rgba(255, 255, 255, 0.18);\n}\n\n.partner-visual-30[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  background: rgba(255, 255, 255, 0.12);\n}\n\n.partner-visual-31[_ngcontent-%COMP%] {\n  background: linear-gradient(145deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.08));\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);\n}\n\n.partner-visual-32[_ngcontent-%COMP%] {\n  width: 240px;\n  height: 240px;\n  top: -120px;\n  right: -100px;\n  background: rgba(255, 255, 255, 0.06);\n}\n\n.partner-visual-33[_ngcontent-%COMP%] {\n  width: 180px;\n  height: 180px;\n  bottom: -90px;\n  left: -80px;\n  background: rgba(255, 255, 255, 0.05);\n}\n\n.partner-visual-34[_ngcontent-%COMP%] {\n  width: 92px;\n  height: 92px;\n}\n\n.partner-visual-35[_ngcontent-%COMP%] {\n  font-size: 38px;\n}\n\n.partner-visual-36[_ngcontent-%COMP%] {\n  max-width: 430px;\n}\n\n.partner-visual-37[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.1);\n}\n\n.partner-visual-38[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.1);\n}\n\n.partner-visual-39[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.1);\n}\n\n.partner-visual-40[_ngcontent-%COMP%] {\n  border-top: 1px solid rgba(255, 255, 255, 0.1);\n}\n\n.partner-visual-41[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.09);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n}\n\n.partner-visual-42[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  background: rgba(255, 255, 255, 0.12);\n}\n\n.partner-visual-43[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.09);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n}\n\n.partner-visual-44[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  background: rgba(255, 255, 255, 0.12);\n}\n\n.partner-visual-45[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.07);\n  border: 1px solid rgba(255, 255, 255, 0.09);\n}\n\n.partner-visual-46[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.07);\n  border: 1px solid rgba(255, 255, 255, 0.09);\n}\n\n.partner-visual-47[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.07);\n  border: 1px solid rgba(255, 255, 255, 0.09);\n}\n\n.partner-visual-48[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.07);\n  border: 1px solid rgba(255, 255, 255, 0.09);\n}\n\n.partner-visual-49[_ngcontent-%COMP%] {\n  border-color: var(--%NS%primary-color) !important;\n}\n\n.partner-visual-50[_ngcontent-%COMP%] {\n  background: var(--%NS%primary-color);\n  color: #fff;\n}\n\n.partner-visual-51[_ngcontent-%COMP%] {\n  background: rgba(80, 36, 136, 0.06);\n}\n\n.partner-visual-52[_ngcontent-%COMP%] {\n  background: rgba(199, 0, 57, 0.1);\n  color: var(--%NS%primary-color);\n}\n\n.partner-visual-53[_ngcontent-%COMP%] {\n  background: rgba(199, 0, 57, 0.1);\n  color: var(--%NS%primary-color);\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(BecomePartnerComponent, [{
        type: Component,
        args: [{ selector: 'app-become-partner', host: { class: 'partner-brand-page' }, imports: [
                    ReactiveFormsModule,
                    RouterLink,
                    ButtonModule,
                    CheckBoxModule,
                    DropDownListModule,
                    NumericTextBoxModule,
                    TextBoxModule,
                ], template: "<main class=\"inside-body-content\">\n  <!-- Hero -->\n  <section class=\"partner-join-hero voilet-bg text-white position-relative overflow-hidden\">\n    <!-- Decorative Background Elements -->\n\n    <div class=\"container position-relative\">\n      <div class=\"partner-join-hero-grid\">\n        <!-- Left Content -->\n        <div class=\"col-lg-6\">\n          <!-- Small Label -->\n          <div class=\"d-inline-flex align-items-center gap-2 mb-4\">\n            <span class=\"badge green-bg green-txt px-3 py-2 rounded-pill\"> Become a Partner </span>\n          </div>\n\n          <!-- Heading -->\n          <h1 class=\"display-4 fw-bold lh-sm mb-3\">\n            Let's Build Your <span class=\"yellow-txt\">Partnership</span>\n          </h1>\n\n          <!-- Intro -->\n          <p class=\"lead text-white mb-3 fw-bold\">\n            Your path to a meaningful partnership starts here.\n          </p>\n\n          <p class=\"partner-visual-1 para fs-6 mb-4\">\n            Tell us about your business, and we'll help you find the right partnership path to start\n            serving nonprofits, create meaningful impact, and grow with GiveAnywhere.\n          </p>\n\n          <!-- Buttons -->\n          <div class=\"d-flex flex-wrap gap-3 mb-4\">\n            <button\n              ejs-button\n              type=\"button\"\n              (click)=\"scrollToApplication()\"\n              class=\"btn custom-btn pinkBtn px-5\"\n            >\n              Start Your Application\n            </button>\n\n            <a\n              routerLink=\"/contactus\"\n              queryParamsHandling=\"preserve\"\n              class=\"btn custom-btn greenBtn\"\n            >\n              Schedule a Partnership Consultation\n            </a>\n          </div>\n        </div>\n\n        <!-- Right Image -->\n        <div class=\"col-lg-6\">\n          <div class=\"position-relative\">\n            <!-- Image -->\n            <div\n              class=\"partner-visual-2 rounded-4 overflow-hidden shadow-lg position-relative\"\n            ></div>\n          </div>\n        </div>\n      </div>\n    </div>\n  </section>\n\n  <!-- Partner Journey -->\n  <section class=\"py-5 position-relative overflow-hidden\">\n    <div class=\"container\">\n      <!-- Heading -->\n      <div class=\"text-center mb-5\">\n        <span class=\"badge green-bg green-txt px-3 py-2 rounded-pill mb-3\">\n          Simple. Guided. Built for You.\n        </span>\n\n        <h2 class=\"fw-bold mb-2\">Your Partner Journey Starts Here</h2>\n\n        <p class=\"para mb-0\">Joining the Partner Network is simple.</p>\n      </div>\n\n      <!-- Creative Journey Cards -->\n      <div class=\"partner-journey-grid\">\n        <!-- 01 -->\n        <div class=\"col-md-6 col-lg-3\">\n          <div class=\"partner-visual-3 position-relative h-100 p-4 rounded-4\">\n            <!-- Number -->\n            <div class=\"partner-visual-4 position-absolute\">01</div>\n\n            <!-- Icon -->\n            <div\n              class=\"partner-visual-5 d-flex align-items-center justify-content-center rounded-4 mb-4\"\n            >\n              <i class=\"bi bi-file-earmark-check fs-4\"></i>\n            </div>\n\n            <span class=\"small fw-bold voilet-txt\"> STEP ONE </span>\n\n            <h5 class=\"fw-bold mt-2 mb-3\">Apply</h5>\n\n            <p class=\"small text-muted mb-0\">\n              Tell us about your business and how you help organizations succeed.\n            </p>\n\n            <div class=\"mt-4 small fw-semibold txt-color\">\n              Start here\n              <i class=\"bi bi-arrow-up-right ms-1\"></i>\n            </div>\n          </div>\n        </div>\n\n        <!-- 02 -->\n        <div class=\"col-md-6 col-lg-3\">\n          <div class=\"partner-visual-6 position-relative h-100 p-4 rounded-4\">\n            <div class=\"partner-visual-7 position-absolute\">02</div>\n\n            <div\n              class=\"partner-visual-8 d-flex align-items-center justify-content-center rounded-4 mb-4\"\n            >\n              <i class=\"bi bi-chat-heart fs-4\"></i>\n            </div>\n\n            <span class=\"partner-visual-9 small fw-bold\"> STEP TWO </span>\n\n            <h5 class=\"fw-bold mt-2 mb-3\">Meet Our Team</h5>\n\n            <p class=\"small text-muted mb-0\">\n              We'll learn about your goals and recommend the partnership path that's right for you.\n            </p>\n\n            <div class=\"partner-visual-10 mt-4 small fw-semibold\">\n              Find your fit\n              <i class=\"bi bi-arrow-up-right ms-1\"></i>\n            </div>\n          </div>\n        </div>\n\n        <!-- 03 Featured -->\n        <div class=\"col-md-6 col-lg-3\">\n          <div class=\"partner-visual-11 position-relative h-100 p-4 rounded-4 overflow-hidden\">\n            <!-- Decorative Circle -->\n            <div class=\"partner-visual-12 position-absolute rounded-circle\"></div>\n\n            <div class=\"partner-visual-13 position-absolute\">03</div>\n\n            <div\n              class=\"partner-visual-14 d-flex align-items-center justify-content-center rounded-4 mb-4\"\n            >\n              <i class=\"bi bi-stars fs-4\"></i>\n            </div>\n\n            <span class=\"small fw-bold text-white-50\"> STEP THREE </span>\n\n            <h5 class=\"fw-bold mt-2 mb-3\">Welcome to the Network</h5>\n\n            <p class=\"small text-white-50 mb-0\">\n              Receive onboarding, training, and partner resources designed to help you succeed.\n            </p>\n\n            <div class=\"mt-4 small fw-semibold text-white\">\n              You're in\n              <i class=\"bi bi-check-circle-fill ms-1\"></i>\n            </div>\n          </div>\n        </div>\n\n        <!-- 04 -->\n        <div class=\"col-md-6 col-lg-3\">\n          <div class=\"partner-visual-15 position-relative h-100 p-4 rounded-4\">\n            <div class=\"partner-visual-16 position-absolute\">04</div>\n\n            <div\n              class=\"partner-visual-17 d-flex align-items-center justify-content-center rounded-4 mb-4\"\n            >\n              <i class=\"bi bi-rocket-takeoff fs-4\"></i>\n            </div>\n\n            <span class=\"partner-visual-18 small fw-bold\"> STEP FOUR </span>\n\n            <h5 class=\"fw-bold mt-2 mb-3\">Launch Your First Referral</h5>\n\n            <p class=\"small text-muted mb-0\">\n              We'll support you as you introduce organizations to GiveAnywhere.\n            </p>\n\n            <div class=\"partner-visual-19 mt-4 small fw-semibold\">\n              Make an impact\n              <i class=\"bi bi-arrow-up-right ms-1\"></i>\n            </div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Bottom Highlight -->\n      <div class=\"row justify-content-center mt-5\">\n        <div class=\"col-lg-8\">\n          <div\n            class=\"partner-visual-20 d-flex flex-column flex-sm-row align-items-center justify-content-center gap-3 text-center p-3 rounded-4\"\n          >\n            <div\n              class=\"partner-visual-21 d-flex align-items-center justify-content-center rounded-circle\"\n            >\n              <i class=\"bi bi-hand-thumbs-up\"></i>\n            </div>\n\n            <div>\n              <div class=\"fw-bold small text-lg-start text-md-start text-sm-center text-center\">\n                We're with you every step of the way.\n              </div>\n\n              <div class=\"small text-muted text-lg-start text-md-start text-sm-center text-center\">\n                From your first application to your first successful referral.\n              </div>\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"partner-support-benefits\" id=\"partner-support-benefits\" aria-labelledby=\"partner-support-title\">\n    <div class=\"partner-support-inner\">\n      <header class=\"partner-support-heading\">\n        <p class=\"eyebrow\">Partner Benefits</p>\n        <h2 id=\"partner-support-title\">What You'll Receive</h2>\n        <p>Everything you need to build a successful partnership, grow your reach, and create meaningful impact.</p>\n      </header>\n      <div class=\"partner-support-intro\">\n        <div>\n          <h3>More Than a Partnership</h3>\n          <p>Get the people, resources, tools, and opportunities you need to confidently grow your nonprofit network.</p>\n        </div>\n        <ul aria-label=\"Your partner advantage\"><li>Expert Support</li><li>Growth Tools</li><li>Marketing</li></ul>\n      </div>\n      <div class=\"partner-support-grid\">\n        <article>\n          <i class=\"bi bi-cash-stack\" aria-hidden=\"true\"></i>\n          <h3>Referral Commissions</h3>\n          <p>Competitive recurring referral commissions.</p>\n        </article>\n        <article>\n          <i class=\"bi bi-person-check\" aria-hidden=\"true\"></i>\n          <h3>Dedicated Success Manager</h3>\n          <p>Guidance from a dedicated Partner Success Manager.</p>\n        </article>\n        <article>\n          <i class=\"bi bi-mortarboard\" aria-hidden=\"true\"></i>\n          <h3>Onboarding &amp; Certification</h3>\n          <p>Training and resources designed for your success.</p>\n        </article>\n        <article>\n          <i class=\"bi bi-megaphone\" aria-hidden=\"true\"></i>\n          <h3>Sales &amp; Marketing</h3>\n          <p>Sales enablement and marketing resources.</p>\n        </article>\n        <article>\n          <i class=\"bi bi-speedometer2\" aria-hidden=\"true\"></i>\n          <h3>Referral Dashboard</h3>\n          <p>Track referrals through your partner dashboard.</p>\n        </article>\n        <article>\n          <i class=\"bi bi-share\" aria-hidden=\"true\"></i>\n          <h3>Co-Marketing</h3>\n          <p>Joint marketing opportunities with GiveAnywhere.</p>\n        </article>\n        <article>\n          <i class=\"bi bi-map\" aria-hidden=\"true\"></i>\n          <h3>Product Roadmap</h3>\n          <p>Product updates and roadmap previews.</p>\n        </article>\n        <article>\n          <i class=\"bi bi-lightning-charge\" aria-hidden=\"true\"></i>\n          <h3>Early Access</h3>\n          <p>Early access to future partner tools.</p>\n        </article>\n      </div>\n      <p class=\"partner-support-closing\">Built to help you succeed. Our success is measured by <strong>the impact our partners help create.</strong></p>\n    </div>\n  </section>\n\n  <!-- Grow With Us -->\n  <section class=\"py-5 bg-light\">\n    <div class=\"container\">\n      <div class=\"text-center mb-5\">\n        <h2 class=\"fw-bold mb-2\">Grow With Us</h2>\n        <p class=\"para mb-0\">\n          Wherever you begin, the Partner Network is designed to grow alongside your business.\n        </p>\n      </div>\n\n      <div class=\"partner-tier-grid\" id=\"partner-tiers\">\n        <div class=\"col-lg-4\">\n          <div class=\"bg-white border rounded-4 p-4 h-100\">\n            <h5 class=\"fw-bold\">Registered Partner</h5>\n            <p class=\"small text-muted mb-3\">\n              Perfect for organizations beginning their partnership journey.\n            </p>\n            <ul class=\"list-unstyled small mb-0\">\n              <li class=\"mb-2\"><i class=\"bi bi-check text-success me-2\"></i>Partner onboarding</li>\n              <li class=\"mb-2\"><i class=\"bi bi-check text-success me-2\"></i>Training</li>\n              <li class=\"mb-2\"><i class=\"bi bi-check text-success me-2\"></i>Marketing resources</li>\n              <li class=\"mb-2\"><i class=\"bi bi-check text-success me-2\"></i>Referral tracking</li>\n              <li class=\"mb-2\">\n                <i class=\"bi bi-check text-success me-2\"></i>Standard referral commissions\n              </li>\n              <li><i class=\"bi bi-check text-success me-2\"></i>Dedicated support</li>\n            </ul>\n          </div>\n        </div>\n\n        <div class=\"col-lg-4\">\n          <div class=\"partner-visual-49 bg-white border border-2 rounded-4 p-4 h-100\">\n            <span class=\"partner-visual-50 badge rounded-pill mb-2\">Most Popular</span>\n            <h5 class=\"fw-bold\">Growth Partner</h5>\n            <p class=\"small text-muted mb-3\">\n              Designed for partners consistently helping nonprofits succeed.\n            </p>\n            <ul class=\"list-unstyled small mb-0\">\n              <li class=\"mb-2\">\n                <i class=\"bi bi-check text-success me-2\"></i>Enhanced referral opportunities\n              </li>\n              <li class=\"mb-2\">\n                <i class=\"bi bi-check text-success me-2\"></i>Joint marketing campaigns\n              </li>\n              <li class=\"mb-2\"><i class=\"bi bi-check text-success me-2\"></i>Sales collaboration</li>\n              <li class=\"mb-2\">\n                <i class=\"bi bi-check text-success me-2\"></i>Early access to new features\n              </li>\n              <li><i class=\"bi bi-check text-success me-2\"></i>Expanded partner resources</li>\n            </ul>\n          </div>\n        </div>\n\n        <div class=\"col-lg-4\">\n          <div class=\"bg-white border rounded-4 p-4 h-100\">\n            <h5 class=\"fw-bold\">Strategic Partner</h5>\n            <p class=\"small text-muted mb-3\">Our highest level of collaboration.</p>\n            <ul class=\"list-unstyled small mb-0\">\n              <li class=\"mb-2\">\n                <i class=\"bi bi-check text-success me-2\"></i>Executive relationship management\n              </li>\n              <li class=\"mb-2\">\n                <i class=\"bi bi-check text-success me-2\"></i>Joint business planning\n              </li>\n              <li class=\"mb-2\">\n                <i class=\"bi bi-check text-success me-2\"></i>Custom partnership agreements\n              </li>\n              <li class=\"mb-2\">\n                <i class=\"bi bi-check text-success me-2\"></i>White-label opportunities\n              </li>\n              <li class=\"mb-2\"><i class=\"bi bi-check text-success me-2\"></i>API collaboration</li>\n              <li class=\"mb-2\">\n                <i class=\"bi bi-check text-success me-2\"></i>Co-investment marketing initiatives\n              </li>\n              <li>\n                <i class=\"bi bi-check text-success me-2\"></i>Preferred partnership opportunities\n              </li>\n            </ul>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"text-center mt-4\">\n        <p class=\"small text-muted mb-3\">\n          Not sure which tier fits? Apply and we'll help you find the right one.\n        </p>\n        <button\n          ejs-button\n          type=\"button\"\n          (click)=\"scrollToApplication()\"\n          class=\"btn custom-btn pinkBtn px-4\"\n        >\n          Start Your Application\n        </button>\n      </div>\n    </div>\n  </section>\n\n  <!-- Partner Application -->\n  <section id=\"partner-application\" class=\"partner-visual-51 py-5\">\n    <div class=\"container\">\n      <div class=\"row justify-content-center text-center mb-5\">\n        <div class=\"col-lg-8\">\n          <span class=\"partner-visual-52 badge rounded-pill px-3 py-2 mb-3\">\n            Partner Application\n          </span>\n\n          <h2 class=\"fw-bold mb-3\">Ready to Join?</h2>\n\n          <p class=\"para mb-0\">\n            Complete this short application and we'll help determine the partnership that's the best\n            fit for your business.\n          </p>\n        </div>\n      </div>\n\n      <div class=\"row justify-content-center\">\n        <div class=\"col-xl-10\">\n          <div class=\"card border-0 shadow rounded-4\">\n            <form [formGroup]=\"contactForm\" (ngSubmit)=\"onSubmit()\" class=\"card-body p-4 p-lg-5\">\n              <h5 class=\"fw-bold mb-4\">Contact Information</h5>\n              <div class=\"row g-3\">\n                <div class=\"col-md-6\">\n                  <label class=\"form-label\" for=\"first_name\">First Name</label>\n                  <ejs-textbox\n                    id=\"first_name\"\n                    [htmlAttributes]=\"{ 'aria-label': 'First Name' }\"\n                    type=\"text\"\n                    formControlName=\"first_name\"\n                  ></ejs-textbox>\n                  @if (\n                    contactForm.controls.first_name.touched &&\n                    contactForm.controls.first_name.invalid\n                  ) {\n                    <p class=\"field-error\" role=\"alert\">First Name is required.</p>\n                  }\n                </div>\n                <div class=\"col-md-6\">\n                  <label class=\"form-label\" for=\"last_name\">Last Name</label>\n                  <ejs-textbox\n                    id=\"last_name\"\n                    [htmlAttributes]=\"{ 'aria-label': 'Last Name' }\"\n                    type=\"text\"\n                    formControlName=\"last_name\"\n                  ></ejs-textbox>\n                  @if (\n                    contactForm.controls.last_name.touched && contactForm.controls.last_name.invalid\n                  ) {\n                    <p class=\"field-error\" role=\"alert\">Last Name is required.</p>\n                  }\n                </div>\n                <div class=\"col-md-6\">\n                  <label class=\"form-label\" for=\"email\">Business Email</label>\n                  <ejs-textbox\n                    id=\"email\"\n                    [htmlAttributes]=\"{ 'aria-label': 'Business Email' }\"\n                    type=\"email\"\n                    formControlName=\"email\"\n                  ></ejs-textbox>\n                  @if (contactForm.controls.email.touched && contactForm.controls.email.invalid) {\n                    <p class=\"field-error\" role=\"alert\">Enter a valid business email.</p>\n                  }\n                </div>\n                <div class=\"col-md-6\">\n                  <label class=\"form-label\" for=\"phone\">Phone Number</label>\n                  <ejs-textbox\n                    id=\"phone\"\n                    [htmlAttributes]=\"{ 'aria-label': 'Phone Number' }\"\n                    type=\"tel\"\n                    formControlName=\"phone\"\n                  ></ejs-textbox>\n                  @if (contactForm.controls.phone.touched && contactForm.controls.phone.invalid) {\n                    <p class=\"field-error\" role=\"alert\">Phone Number is required.</p>\n                  }\n                </div>\n                <div class=\"col-12\">\n                  <label class=\"form-label\" for=\"job_title\">Job Title</label>\n                  <ejs-textbox\n                    id=\"job_title\"\n                    [htmlAttributes]=\"{ 'aria-label': 'Job Title' }\"\n                    type=\"text\"\n                    formControlName=\"job_title\"\n                  ></ejs-textbox>\n                </div>\n              </div>\n\n              <hr class=\"my-4\" />\n\n              <h5 class=\"fw-bold mb-4\">Company Information</h5>\n              <div class=\"row g-3\">\n                <div class=\"col-md-6\">\n                  <label class=\"form-label\" for=\"company_name\">Company Name</label>\n                  <ejs-textbox\n                    id=\"company_name\"\n                    [htmlAttributes]=\"{ 'aria-label': 'Company Name' }\"\n                    type=\"text\"\n                    formControlName=\"company_name\"\n                  ></ejs-textbox>\n                </div>\n                <div class=\"col-md-6\">\n                  <label class=\"form-label\" for=\"website\">Website</label>\n                  <ejs-textbox\n                    id=\"website\"\n                    [htmlAttributes]=\"{ 'aria-label': 'Website' }\"\n                    type=\"url\"\n                    formControlName=\"website\"\n                  ></ejs-textbox>\n                </div>\n                <div class=\"col-md-6\">\n                  <label class=\"form-label\" for=\"linkedin_profile\"\n                    >LinkedIn Profile (Optional)</label\n                  >\n                  <ejs-textbox\n                    id=\"linkedin_profile\"\n                    [htmlAttributes]=\"{ 'aria-label': 'LinkedIn Profile (Optional)' }\"\n                    type=\"url\"\n                    formControlName=\"linkedin_profile\"\n                  ></ejs-textbox>\n                </div>\n                <div class=\"col-md-3\">\n                  <label class=\"form-label\" for=\"country\">Country</label>\n                  <ejs-textbox\n                    id=\"country\"\n                    [htmlAttributes]=\"{ 'aria-label': 'Country' }\"\n                    type=\"text\"\n                    formControlName=\"country\"\n                  ></ejs-textbox>\n                </div>\n                <div class=\"col-md-3\">\n                  <label class=\"form-label\" for=\"state\">State / Province</label>\n                  <ejs-textbox\n                    id=\"state\"\n                    [htmlAttributes]=\"{ 'aria-label': 'State / Province' }\"\n                    type=\"text\"\n                    formControlName=\"state\"\n                  ></ejs-textbox>\n                </div>\n              </div>\n\n              <hr class=\"my-4\" />\n\n              <h5 class=\"fw-bold mb-3\">About Your Business</h5>\n              <div class=\"row g-3\">\n                <div class=\"col-md-6\">\n                  <label\n                    id=\"partner-organization-type-label\"\n                    class=\"form-label\"\n                    for=\"organization_type_input\"\n                    >Organization Type</label\n                  >\n                  <ejs-dropdownlist\n                    id=\"organization_type\"\n                    [htmlAttributes]=\"{ 'aria-labelledby': 'partner-organization-type-label' }\"\n                    formControlName=\"organization_type\"\n                    [dataSource]=\"organizationTypes\"\n                    placeholder=\"Select Organization Type\"\n                  ></ejs-dropdownlist>\n                </div>\n                <div class=\"col-md-6\">\n                  <label class=\"form-label\" for=\"appname\">Primary Services</label>\n                  <ejs-textbox\n                    id=\"appname\"\n                    [htmlAttributes]=\"{ 'aria-label': 'Primary Services' }\"\n                    type=\"text\"\n                    formControlName=\"appname\"\n                  ></ejs-textbox>\n                </div>\n                <div class=\"col-md-6\">\n                  <label class=\"form-label\" for=\"runway\">Organizations You Serve</label>\n                  <ejs-numerictextbox\n                    id=\"runway\"\n                    [htmlAttributes]=\"{ 'aria-label': 'Organizations You Serve' }\"\n                    formControlName=\"runway\"\n                    format=\"n0\"\n                    [decimals]=\"0\"\n                  ></ejs-numerictextbox>\n                </div>\n                <div class=\"col-md-6\">\n                  <label class=\"form-label\" for=\"nonprofit_clients\">Nonprofit Clients</label>\n                  <ejs-numerictextbox\n                    id=\"nonprofit_clients\"\n                    [htmlAttributes]=\"{ 'aria-label': 'Nonprofit Clients' }\"\n                    formControlName=\"nonprofit_clients\"\n                    format=\"n0\"\n                    [decimals]=\"0\"\n                  ></ejs-numerictextbox>\n                </div>\n                <div class=\"col-12\">\n                  <label class=\"form-label\" for=\"about_organization\"\n                    >Why would you like to join the Partner Network?</label\n                  >\n                  <ejs-textbox\n                    id=\"about_organization\"\n                    [htmlAttributes]=\"{\n                      'aria-label': 'Why would you like to join the Partner Network?',\n                    }\"\n                    [multiline]=\"true\"\n                    formControlName=\"about_organization\"\n                  ></ejs-textbox>\n                </div>\n              </div>\n\n              <hr class=\"my-4\" />\n\n              <h5 class=\"fw-bold mb-2\">Partnership Interests</h5>\n              <p class=\"text-muted small mb-3\">Select all that apply.</p>\n\n              <div class=\"row\">\n                <div class=\"col-md-4\">\n                  <div class=\"form-check mb-2\">\n                    <ejs-checkbox\n                      formControlName=\"referral_partnerships\"\n                      label=\"Referral Partnerships\"\n                    ></ejs-checkbox>\n                  </div>\n                  <div class=\"form-check mb-2\">\n                    <ejs-checkbox\n                      formControlName=\"consulting_services\"\n                      label=\"Consulting Services\"\n                    ></ejs-checkbox>\n                  </div>\n                  <div class=\"form-check mb-2\">\n                    <ejs-checkbox\n                      formControlName=\"implementation_services\"\n                      label=\"Implementation Services\"\n                    ></ejs-checkbox>\n                  </div>\n                </div>\n\n                <div class=\"col-md-4\">\n                  <div class=\"form-check mb-2\">\n                    <ejs-checkbox\n                      formControlName=\"co_marketing_opportunities\"\n                      label=\"Co-Marketing Opportunities\"\n                    ></ejs-checkbox>\n                  </div>\n                  <div class=\"form-check mb-2\">\n                    <ejs-checkbox\n                      formControlName=\"technology_integrations\"\n                      label=\"Technology Integrations\"\n                    ></ejs-checkbox>\n                  </div>\n                  <div class=\"form-check mb-2\">\n                    <ejs-checkbox\n                      formControlName=\"white_label_solutions\"\n                      label=\"White-Label Solutions\"\n                    ></ejs-checkbox>\n                  </div>\n                </div>\n\n                <div class=\"col-md-4\">\n                  <div class=\"form-check mb-2\">\n                    <ejs-checkbox\n                      formControlName=\"corporate_giving\"\n                      label=\"Corporate Giving\"\n                    ></ejs-checkbox>\n                  </div>\n                  <div class=\"form-check mb-2\">\n                    <ejs-checkbox\n                      formControlName=\"community_partnerships\"\n                      label=\"Community Partnerships\"\n                    ></ejs-checkbox>\n                  </div>\n                  <div class=\"form-check mb-2\">\n                    <ejs-checkbox\n                      formControlName=\"not_sure_yet\"\n                      label=\"I'm Not Sure Yet\"\n                    ></ejs-checkbox>\n                  </div>\n                </div>\n              </div>\n\n              <div class=\"text-center mt-4\">\n                <button\n                  ejs-button\n                  type=\"submit\"\n                  [disabled]=\"submitting()\"\n                  class=\"btn custom-btn greenBtn px-5\"\n                >\n                  {{ submitting() ? 'Submitting\u2026' : 'Submit Application' }}\n                </button>\n                @if (isFormSubmitted()) {\n                  <p class=\"mt-3 text-success\" role=\"status\">Application submitted successfully.</p>\n                }\n                @if (errorMessage()) {\n                  <p class=\"field-error\" role=\"alert\">{{ errorMessage() }}</p>\n                }\n              </div>\n            </form>\n          </div>\n        </div>\n      </div>\n    </div>\n  </section>\n\n  <!-- Final Consultation CTA -->\n  <section class=\"py-5\">\n    <div class=\"container\">\n      <div class=\"row justify-content-center text-center\">\n        <div class=\"col-lg-8\">\n          <span class=\"partner-visual-53 badge rounded-pill px-3 py-2 mb-3\"> Not Ready Yet? </span>\n\n          <h2 class=\"fw-bold mb-3\">Every Great Partnership Starts With a Conversation</h2>\n\n          <p class=\"para mb-4\">\n            If you'd like to learn more about the Partner Network, we'd love to hear about your\n            business, answer your questions, and explore how we can grow together.\n          </p>\n\n          <a\n            routerLink=\"/contactus\"\n            queryParamsHandling=\"preserve\"\n            class=\"btn custom-btn greenBtn px-4\"\n          >\n            Schedule a Partnership Consultation\n          </a>\n        </div>\n      </div>\n    </div>\n  </section>\n</main>\n", styles: ["@import './partners-source.css';\n\n.partner-visual-1 {\n  max-width: 600px;\n}\n\n.partner-visual-2 {\n  min-height: 380px;\n  background: url('/assets/partner-community-collaboration.png');\n  background-size: cover;\n  background-position: center;\n  border: 1px solid rgba(255, 255, 255, 0.15);\n}\n\n.partner-visual-3 {\n  background: linear-gradient(145deg, rgba(80, 36, 136, 0.1), rgba(80, 36, 136, 0.03));\n  border: 1px solid rgba(80, 36, 136, 0.1);\n}\n\n.partner-visual-4 {\n  top: 15px;\n  right: 20px;\n  font-size: 48px;\n  line-height: 1;\n  font-weight: 800;\n  color: rgba(80, 36, 136, 0.08);\n}\n\n.partner-visual-5 {\n  width: 58px;\n  height: 58px;\n  background: var(--primary-color);\n  color: #fff;\n}\n\n.partner-visual-6 {\n  background: linear-gradient(145deg, rgba(0, 105, 87, 0.1), rgba(0, 105, 87, 0.03));\n  border: 1px solid rgba(0, 105, 87, 0.1);\n}\n\n.partner-visual-7 {\n  top: 15px;\n  right: 20px;\n  font-size: 48px;\n  line-height: 1;\n  font-weight: 800;\n  color: rgba(0, 105, 87, 0.08);\n}\n\n.partner-visual-8 {\n  width: 58px;\n  height: 58px;\n  background: var(--green-color);\n  color: #fff;\n}\n\n.partner-visual-9 {\n  color: var(--green-color);\n}\n\n.partner-visual-10 {\n  color: var(--green-color);\n}\n\n.partner-visual-11 {\n  background: var(--primary-color);\n  color: #fff;\n  box-shadow: 0 12px 30px rgba(80, 36, 136, 0.18);\n}\n\n.partner-visual-12 {\n  width: 150px;\n  height: 150px;\n  right: -75px;\n  top: -75px;\n  background: rgba(255, 255, 255, 0.08);\n}\n\n.partner-visual-13 {\n  top: 15px;\n  right: 20px;\n  font-size: 48px;\n  line-height: 1;\n  font-weight: 800;\n  color: rgba(255, 255, 255, 0.1);\n}\n\n.partner-visual-14 {\n  width: 58px;\n  height: 58px;\n  background: rgba(255, 255, 255, 0.14);\n  color: #fff;\n}\n\n.partner-visual-15 {\n  background: linear-gradient(145deg, rgba(199, 0, 57, 0.09), rgba(199, 0, 57, 0.025));\n  border: 1px solid rgba(199, 0, 57, 0.1);\n}\n\n.partner-visual-16 {\n  top: 15px;\n  right: 20px;\n  font-size: 48px;\n  line-height: 1;\n  font-weight: 800;\n  color: rgba(199, 0, 57, 0.08);\n}\n\n.partner-visual-17 {\n  width: 58px;\n  height: 58px;\n  background: var(--primary-color);\n  color: #fff;\n}\n\n.partner-visual-18 {\n  color: var(--primary-color);\n}\n\n.partner-visual-19 {\n  color: var(--primary-color);\n}\n\n.partner-visual-20 {\n  background: rgba(80, 36, 136, 0.05);\n  border: 1px solid rgba(80, 36, 136, 0.08);\n}\n\n.partner-visual-21 {\n  width: 42px;\n  height: 42px;\n  background: var(--green-color);\n  color: #fff;\n  flex-shrink: 0;\n}\n\n.partner-visual-22 {\n  background: var(--voilet-color);\n}\n\n.partner-visual-23 {\n  width: 420px;\n  height: 420px;\n  top: -230px;\n  right: -150px;\n  background: rgba(255, 255, 255, 0.05);\n}\n\n.partner-visual-24 {\n  width: 280px;\n  height: 280px;\n  bottom: -170px;\n  left: -120px;\n  background: rgba(255, 255, 255, 0.04);\n}\n\n.partner-visual-25 {\n  background: rgba(255, 255, 255, 0.1);\n  color: #fff;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n}\n\n.partner-visual-26 {\n  max-width: 720px;\n}\n\n.partner-visual-27 {\n  background: rgba(255, 255, 255, 0.09);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n}\n\n.partner-visual-28 {\n  width: 48px;\n  height: 48px;\n  background: rgba(255, 255, 255, 0.12);\n}\n\n.partner-visual-29 {\n  background: rgba(255, 255, 255, 0.13);\n  border: 1px solid rgba(255, 255, 255, 0.18);\n}\n\n.partner-visual-30 {\n  width: 48px;\n  height: 48px;\n  background: rgba(255, 255, 255, 0.12);\n}\n\n.partner-visual-31 {\n  background: linear-gradient(145deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.08));\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);\n}\n\n.partner-visual-32 {\n  width: 240px;\n  height: 240px;\n  top: -120px;\n  right: -100px;\n  background: rgba(255, 255, 255, 0.06);\n}\n\n.partner-visual-33 {\n  width: 180px;\n  height: 180px;\n  bottom: -90px;\n  left: -80px;\n  background: rgba(255, 255, 255, 0.05);\n}\n\n.partner-visual-34 {\n  width: 92px;\n  height: 92px;\n}\n\n.partner-visual-35 {\n  font-size: 38px;\n}\n\n.partner-visual-36 {\n  max-width: 430px;\n}\n\n.partner-visual-37 {\n  background: rgba(255, 255, 255, 0.1);\n}\n\n.partner-visual-38 {\n  background: rgba(255, 255, 255, 0.1);\n}\n\n.partner-visual-39 {\n  background: rgba(255, 255, 255, 0.1);\n}\n\n.partner-visual-40 {\n  border-top: 1px solid rgba(255, 255, 255, 0.1);\n}\n\n.partner-visual-41 {\n  background: rgba(255, 255, 255, 0.09);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n}\n\n.partner-visual-42 {\n  width: 48px;\n  height: 48px;\n  background: rgba(255, 255, 255, 0.12);\n}\n\n.partner-visual-43 {\n  background: rgba(255, 255, 255, 0.09);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n}\n\n.partner-visual-44 {\n  width: 48px;\n  height: 48px;\n  background: rgba(255, 255, 255, 0.12);\n}\n\n.partner-visual-45 {\n  background: rgba(255, 255, 255, 0.07);\n  border: 1px solid rgba(255, 255, 255, 0.09);\n}\n\n.partner-visual-46 {\n  background: rgba(255, 255, 255, 0.07);\n  border: 1px solid rgba(255, 255, 255, 0.09);\n}\n\n.partner-visual-47 {\n  background: rgba(255, 255, 255, 0.07);\n  border: 1px solid rgba(255, 255, 255, 0.09);\n}\n\n.partner-visual-48 {\n  background: rgba(255, 255, 255, 0.07);\n  border: 1px solid rgba(255, 255, 255, 0.09);\n}\n\n.partner-visual-49 {\n  border-color: var(--primary-color) !important;\n}\n\n.partner-visual-50 {\n  background: var(--primary-color);\n  color: #fff;\n}\n\n.partner-visual-51 {\n  background: rgba(80, 36, 136, 0.06);\n}\n\n.partner-visual-52 {\n  background: rgba(199, 0, 57, 0.1);\n  color: var(--primary-color);\n}\n\n.partner-visual-53 {\n  background: rgba(199, 0, 57, 0.1);\n  color: var(--primary-color);\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(BecomePartnerComponent, { className: "BecomePartnerComponent", filePath: "src/app/features/partners/become-partner.component.ts", lineNumber: 27 }); })();
