import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { CurrencyPipe, NgIf } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { objectFromApi, RaffleService } from './raffle.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-dropdowns";
import * as i4 from "@syncfusion/ej2-angular-inputs";
const _c0 = a0 => ["/raffle/edit", a0];
const _c1 = a0 => ["/raffle", a0, "prizes"];
const _c2 = a0 => ["/raffle/drawing", a0];
const _c3 = a0 => ["/raffle/winners", a0];
function RaffleWinnerDetailPage_p_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 44);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("error", ctx_r0.statusType() === "error");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function RaffleWinnerDetailPage_img_107_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 45);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("src", ctx_r0.winner().prizeDetails?.image_url, i0.ɵɵsanitizeUrl);
} }
export class RaffleWinnerDetailPage {
    sessions = inject(AuthSessionService);
    raffleService = inject(RaffleService);
    route = inject(ActivatedRoute);
    fb = inject(FormBuilder);
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    winnerStatuses = [
        { text: 'Claimed', value: 'claimed' },
        { text: 'Unclaim', value: 'unclaim' },
    ];
    winnerStatusFields = { text: 'text', value: 'value' };
    winnerForm = this.fb.nonNullable.group({
        first_name: [''],
        last_name: [''],
        email: ['', [Validators.required, Validators.email]],
        phone: ['', Validators.minLength(10)],
        status: ['', Validators.required],
    });
    winner = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "winner" }] : /* istanbul ignore next */ []));
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    raffleId = '';
    drawingId = '';
    ngOnInit() {
        this.raffleId = stringValue(this.route.snapshot.paramMap.get('raffleid'));
        this.drawingId = stringValue(this.route.snapshot.paramMap.get('drawingid'));
        this.loadWinner();
    }
    winnerName() {
        const contact = this.winner().winner_contact_info;
        return [contact?.first_name, contact?.last_name].filter(Boolean).join(' ');
    }
    saveWinner() {
        if (this.saving())
            return;
        if (this.winnerForm.invalid) {
            this.winnerForm.markAllAsTouched();
            this.setStatus('error', 'Enter a valid email, phone number and winner status.');
            return;
        }
        const winner = this.winner();
        const organization = this.organizationId();
        if (!organization ||
            !winner.event_id ||
            !winner.raffle_prize_id ||
            !winner.raffle_drawing_id ||
            !winner.raffle_ticket_id) {
            this.setStatus('error', 'Complete winner details have not loaded. Reload this page.');
            return;
        }
        const value = this.winnerForm.getRawValue();
        const contact = {
            first_name: value.first_name.trim(),
            last_name: value.last_name.trim(),
            email: value.email.trim(),
            phone: value.phone.trim(),
        };
        this.saving.set(true);
        this.raffleService
            .updateOrganizationRaffleWinner(organization, winner.event_id, winner.raffle_prize_id, winner.raffle_drawing_id, {
            raffle_drawing: {
                raffle_drawing_id: winner.raffle_drawing_id,
                event_id: winner.event_id,
                raffle_ticket_id: winner.raffle_ticket_id,
                raffle_prize_id: winner.raffle_prize_id,
                status_state: value.status,
                winner_contact_info: contact,
            },
        })
            .pipe(finalize(() => this.saving.set(false)))
            .subscribe({
            next: () => {
                this.winner.set({ ...winner, status_state: value.status, winner_contact_info: contact });
                this.setStatus('success', 'Winner details updated successfully.');
            },
            error: () => this.setStatus('error', 'Unable to update winner details.'),
        });
    }
    loadWinner() {
        const organizationId = this.organizationId();
        if (!organizationId || !this.raffleId || !this.drawingId) {
            this.setStatus('error', 'No raffle winner context is available.');
            return;
        }
        this.raffleService
            .getOrganizationRaffleWinnerDetails(organizationId, this.raffleId, this.drawingId)
            .subscribe({
            next: (response) => {
                this.winner.set(objectFromApi(response, 'winnerData', 'winner', 'drawing'));
                const winner = this.winner();
                this.winnerForm.patchValue({
                    first_name: winner.winner_contact_info?.first_name ?? '',
                    last_name: winner.winner_contact_info?.last_name ?? '',
                    email: winner.winner_contact_info?.email ?? '',
                    phone: winner.winner_contact_info?.phone ?? '',
                    status: winner.status_state ?? '',
                });
                this.setStatus('info', '');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load winner details.')),
        });
    }
    organizationId() {
        const session = this.sessions.session();
        return stringValue(organizationIdFor(session));
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    static ɵfac = function RaffleWinnerDetailPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || RaffleWinnerDetailPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: RaffleWinnerDetailPage, selectors: [["app-raffle-winner-detail-page"]], decls: 108, vars: 34, consts: [[1, "inside-body-content", "campaign-admin", "web-campaign-page", "web-campaign-edit-page", "raffle-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/raffle"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "terms-sections-list", "pt-4"], [1, "container-new"], ["class", "home-config-status", 3, "error", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], [1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "raffle-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "routerLink"], ["src", "/assets/images/new-ui-image/general-information.png", "alt", "", "aria-hidden", "true"], ["src", "/assets/images/new-ui-image/trophy.png", "alt", "", "aria-hidden", "true"], ["src", "/assets/images/new-ui-image/drawing.png", "alt", "", "aria-hidden", "true"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", "active", 3, "routerLink"], ["src", "/assets/images/new-ui-image/winners.png", "alt", "", "aria-hidden", "true"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "profile-settings"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid"], [1, "data-entries-store-lists", "right-side-form"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], [1, "lightBtnText", "boldtext", "py-2", "mb-3", "px-0", "me-auto", "align-self-center"], ["ejs-button", "", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "mb-3", "align-self-center", 3, "routerLink"], [1, "tabel-data", "table-preview-box", "raffle-form-card", "raffle-winner-card"], [1, "home-config-form", 3, "ngSubmit", "formGroup"], ["formControlName", "first_name"], ["formControlName", "last_name"], ["formControlName", "email", "type", "email"], ["formControlName", "phone", "type", "tel"], ["formControlName", "status", "popupHeight", "300px", 3, "dataSource", "fields", "allowFiltering", "zIndex"], ["ejs-button", "", "type", "submit", 3, "disabled"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-12", "col-12"], [1, "raffle-detail-list"], ["class", "raffle-winner-prize-image", "alt", "Prize", 3, "src", 4, "ngIf"], [1, "home-config-status"], ["alt", "Prize", 1, "raffle-winner-prize-image", 3, "src"]], template: function RaffleWinnerDetailPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 0)(2, "section", 1)(3, "article", 2)(4, "div", 3)(5, "h1", 4);
            i0.ɵɵtext(6, "Winner ");
            i0.ɵɵelementStart(7, "span", 5);
            i0.ɵɵtext(8, "Details");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(9, "nav", 6)(10, "ol", 7)(11, "li", 8)(12, "a", 9);
            i0.ɵɵtext(13, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(14, "li", 8)(15, "a", 10);
            i0.ɵɵtext(16, "Raffle Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(17, "li", 11);
            i0.ɵɵtext(18, "Winner Details");
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(19, "section", 12)(20, "article", 13);
            i0.ɵɵtemplate(21, RaffleWinnerDetailPage_p_21_Template, 2, 3, "p", 14);
            i0.ɵɵelementStart(22, "div", 15)(23, "aside", 16)(24, "div", 17);
            i0.ɵɵtext(25, "Raffle");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(26, "button", 18);
            i0.ɵɵelement(27, "img", 19);
            i0.ɵɵelementStart(28, "span");
            i0.ɵɵtext(29, "Information");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(30, "button", 18);
            i0.ɵɵelement(31, "img", 20);
            i0.ɵɵelementStart(32, "span");
            i0.ɵɵtext(33, "Raffle Prizes");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(34, "button", 18);
            i0.ɵɵelement(35, "img", 21);
            i0.ɵɵelementStart(36, "span");
            i0.ɵɵtext(37, "Raffle Drawing");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(38, "div", 17);
            i0.ɵɵtext(39, "Activity");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(40, "button", 22);
            i0.ɵɵelement(41, "img", 23);
            i0.ɵɵelementStart(42, "span");
            i0.ɵɵtext(43, "Raffle Winners");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(44, "section", 24)(45, "div", 25)(46, "div", 26)(47, "div", 27)(48, "div", 28)(49, "div", 29)(50, "a", 30);
            i0.ɵɵtext(51, "Winner Details");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(52, "a", 31);
            i0.ɵɵtext(53, "Go Back");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(54, "div", 32)(55, "form", 33);
            i0.ɵɵlistener("ngSubmit", function RaffleWinnerDetailPage_Template_form_ngSubmit_55_listener() { return ctx.saveWinner(); });
            i0.ɵɵelementStart(56, "label");
            i0.ɵɵtext(57, "First Name ");
            i0.ɵɵelement(58, "ejs-textbox", 34);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(59, "label");
            i0.ɵɵtext(60, "Last Name ");
            i0.ɵɵelement(61, "ejs-textbox", 35);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(62, "label");
            i0.ɵɵtext(63, "Email ");
            i0.ɵɵelement(64, "ejs-textbox", 36);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(65, "label");
            i0.ɵɵtext(66, "Phone ");
            i0.ɵɵelement(67, "ejs-textbox", 37);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(68, "label");
            i0.ɵɵtext(69, "Status ");
            i0.ɵɵelement(70, "ejs-dropdownlist", 38);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(71, "button", 39);
            i0.ɵɵtext(72);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(73, "div", 40)(74, "div", 41)(75, "dl", 42)(76, "dt");
            i0.ɵɵtext(77, "Ticket Number");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(78, "dd");
            i0.ɵɵtext(79);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(80, "dt");
            i0.ɵɵtext(81, "Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(82, "dd");
            i0.ɵɵtext(83);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(84, "dt");
            i0.ɵɵtext(85, "Email");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(86, "dd");
            i0.ɵɵtext(87);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(88, "dt");
            i0.ɵɵtext(89, "Phone");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(90, "dd");
            i0.ɵɵtext(91);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(92, "div", 41)(93, "dl", 42)(94, "dt");
            i0.ɵɵtext(95, "Prize");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(96, "dd");
            i0.ɵɵtext(97);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(98, "dt");
            i0.ɵɵtext(99, "Prize Value");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(100, "dd");
            i0.ɵɵtext(101);
            i0.ɵɵpipe(102, "currency");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(103, "dt");
            i0.ɵɵtext(104, "Status");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(105, "dd");
            i0.ɵɵtext(106);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(107, RaffleWinnerDetailPage_img_107_Template, 1, 1, "img", 43);
            i0.ɵɵelementEnd()()()()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(21);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(24, _c0, ctx.raffleId));
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(26, _c1, ctx.raffleId));
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(28, _c2, ctx.raffleId));
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(30, _c3, ctx.raffleId));
            i0.ɵɵadvance(12);
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(32, _c3, ctx.raffleId));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("formGroup", ctx.winnerForm);
            i0.ɵɵadvance(3);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("dataSource", ctx.winnerStatuses)("fields", ctx.winnerStatusFields)("allowFiltering", true)("zIndex", 1100);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.saving() || ctx.winnerForm.invalid);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.saving() ? "Saving\u2026" : "Update Winner", " ");
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate(ctx.winner().ticket_number || "-");
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.winnerName() || "-");
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.winner().winner_contact_info?.email || "-");
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.winner().winner_contact_info?.phone || "-");
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.winner().prizeDetails?.name || ctx.winner().prize_name || "-");
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate1(" ", ctx.winner().prizeDetails?.prize_value ? i0.ɵɵpipeBind2(102, 21, ctx.winner().prizeDetails?.prize_value, "USD") : "-", " ");
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.winner().status_state || "-");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.winner().prizeDetails?.image_url);
        } }, dependencies: [ReactiveFormsModule, i1.ɵNgNoValidate, i1.NgControlStatus, i1.NgControlStatusGroup, i1.FormGroupDirective, i1.FormControlName, AccountWorkspaceHeaderComponent,
            ButtonModule, i2.ButtonComponent, DropDownListModule, i3.DropDownListComponent, NgIf,
            RouterLink,
            TextBoxModule, i4.TextBoxComponent, CurrencyPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(RaffleWinnerDetailPage, [{
        type: Component,
        args: [{ selector: 'app-raffle-winner-detail-page', imports: [
                    ReactiveFormsModule,
                    AccountWorkspaceHeaderComponent,
                    ButtonModule,
                    CurrencyPipe,
                    DropDownListModule,
                    NgIf,
                    RouterLink,
                    TextBoxModule,
                ], template: "<app-account-workspace-header />\n\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page web-campaign-edit-page raffle-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"features-content position-relative\">\n        <h1 class=\"banner-title mb-4 text-white\">Winner <span class=\"light-text\">Details</span></h1>\n        <nav aria-label=\"breadcrumb\">\n          <ol class=\"breadcrumb breadcrumb-header\">\n            <li class=\"breadcrumb-item\"><a routerLink=\"/dashboard\">Management Console</a></li>\n            <li class=\"breadcrumb-item\"><a routerLink=\"/raffle\">Raffle Management</a></li>\n            <li class=\"breadcrumb-item active\" aria-current=\"page\">Winner Details</li>\n          </ol>\n        </nav>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list pt-4\">\n    <article class=\"container-new\">\n      <p\n        *ngIf=\"statusMessage()\"\n        class=\"home-config-status\"\n        [class.error]=\"statusType() === 'error'\"\n      >\n        {{ statusMessage() }}\n      </p>\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu raffle-sidebar\"\n        >\n          <div class=\"web-menu-section-heading\">Raffle</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [routerLink]=\"['/raffle/edit', raffleId]\"\n          >\n            <img\n              src=\"/assets/images/new-ui-image/general-information.png\"\n              alt=\"\"\n              aria-hidden=\"true\"\n            /><span>Information</span>\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [routerLink]=\"['/raffle', raffleId, 'prizes']\"\n          >\n            <img src=\"/assets/images/new-ui-image/trophy.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Raffle Prizes</span\n            >\n          </button>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [routerLink]=\"['/raffle/drawing', raffleId]\"\n          >\n            <img src=\"/assets/images/new-ui-image/drawing.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Raffle Drawing</span\n            >\n          </button>\n          <div class=\"web-menu-section-heading\">Activity</div>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item active\"\n            [routerLink]=\"['/raffle/winners', raffleId]\"\n          >\n            <img src=\"/assets/images/new-ui-image/winners.png\" alt=\"\" aria-hidden=\"true\" /><span\n              >Raffle Winners</span\n            >\n          </button>\n        </aside>\n        <section class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"profile-settings\">\n            <div class=\"crm-data-imp-box bg-light p-3 border-solid\">\n              <div class=\"data-entries-store-lists right-side-form\">\n                <div class=\"action-buttons-top-table\">\n                  <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n                    <a class=\"lightBtnText boldtext py-2 mb-3 px-0 me-auto align-self-center\"\n                      >Winner Details</a\n                    >\n                    <a\n                      ejs-button\n                      [routerLink]=\"['/raffle/winners', raffleId]\"\n                      class=\"ga-back-button btn custom-btn lightBtn py-2 mb-3 align-self-center\"\n                      >Go Back</a\n                    >\n                  </div>\n                </div>\n              </div>\n              <div class=\"tabel-data table-preview-box raffle-form-card raffle-winner-card\">\n                <form [formGroup]=\"winnerForm\" (ngSubmit)=\"saveWinner()\" class=\"home-config-form\">\n                  <label>First Name <ejs-textbox formControlName=\"first_name\"></ejs-textbox></label>\n                  <label>Last Name <ejs-textbox formControlName=\"last_name\"></ejs-textbox></label>\n                  <label\n                    >Email <ejs-textbox formControlName=\"email\" type=\"email\"></ejs-textbox\n                  ></label>\n                  <label\n                    >Phone <ejs-textbox formControlName=\"phone\" type=\"tel\"></ejs-textbox\n                  ></label>\n                  <label\n                    >Status\n                    <ejs-dropdownlist\n                      [dataSource]=\"winnerStatuses\"\n                      [fields]=\"winnerStatusFields\"\n                      formControlName=\"status\"\n                      [allowFiltering]=\"true\"\n                      popupHeight=\"300px\"\n                      [zIndex]=\"1100\"\n                    ></ejs-dropdownlist\n                  ></label>\n                  <button ejs-button type=\"submit\" [disabled]=\"saving() || winnerForm.invalid\">\n                    {{ saving() ? 'Saving\u2026' : 'Update Winner' }}\n                  </button>\n                </form>\n                <div class=\"row\">\n                  <div class=\"col-lg-6 col-md-6 col-sm-12 col-12\">\n                    <dl class=\"raffle-detail-list\">\n                      <dt>Ticket Number</dt>\n                      <dd>{{ winner().ticket_number || '-' }}</dd>\n                      <dt>Name</dt>\n                      <dd>{{ winnerName() || '-' }}</dd>\n                      <dt>Email</dt>\n                      <dd>{{ winner().winner_contact_info?.email || '-' }}</dd>\n                      <dt>Phone</dt>\n                      <dd>{{ winner().winner_contact_info?.phone || '-' }}</dd>\n                    </dl>\n                  </div>\n                  <div class=\"col-lg-6 col-md-6 col-sm-12 col-12\">\n                    <dl class=\"raffle-detail-list\">\n                      <dt>Prize</dt>\n                      <dd>{{ winner().prizeDetails?.name || winner().prize_name || '-' }}</dd>\n                      <dt>Prize Value</dt>\n                      <dd>\n                        {{\n                          winner().prizeDetails?.prize_value\n                            ? (winner().prizeDetails?.prize_value | currency: 'USD')\n                            : '-'\n                        }}\n                      </dd>\n                      <dt>Status</dt>\n                      <dd>{{ winner().status_state || '-' }}</dd>\n                    </dl>\n                    <img\n                      *ngIf=\"winner().prizeDetails?.image_url\"\n                      [src]=\"winner().prizeDetails?.image_url\"\n                      class=\"raffle-winner-prize-image\"\n                      alt=\"Prize\"\n                    />\n                  </div>\n                </div>\n              </div>\n            </div>\n          </div>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(RaffleWinnerDetailPage, { className: "RaffleWinnerDetailPage", filePath: "src/app/features/raffle/raffle-winner-detail.page.ts", lineNumber: 29 }); })();
function stringValue(value) {
    return typeof value === 'string'
        ? value
        : value === null || value === undefined
            ? ''
            : String(value);
}
function errorMessage(error, fallback) {
    if (typeof error === 'object' && error !== null) {
        const record = error;
        const nested = record['error'];
        if (typeof nested === 'object' &&
            nested !== null &&
            nested['message']) {
            return stringValue(nested['message']);
        }
        if (record['message']) {
            return stringValue(record['message']);
        }
    }
    return fallback;
}
