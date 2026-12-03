import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import { ReadMoreComponent } from '../../shared/ui/read-more.component';
import { CampaignService } from '../campaign/campaign.service';
import { firstValueFrom } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NgFor } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, RadioButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, PageService, SearchService, SortService } from '@syncfusion/ej2-angular-grids';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { IndividualService, } from './individual.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-dropdowns";
import * as i3 from "@syncfusion/ej2-angular-grids";
import * as i4 from "@angular/forms";
import * as i5 from "@syncfusion/ej2-angular-inputs";
function IndividualDonateComponent_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 4);
    i0.ɵɵtext(1, "Please wait\u2026");
    i0.ɵɵelementEnd();
} }
function IndividualDonateComponent_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 5);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function IndividualDonateComponent_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 4);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.notice());
} }
function IndividualDonateComponent_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 13);
    i0.ɵɵelement(1, "ejs-dropdownlist", 21);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelement(2, "ejs-dropdownlist", 22);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelement(3, "ejs-textbox", 23);
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(4, "button", 24);
    i0.ɵɵlistener("click", function IndividualDonateComponent_Conditional_18_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.searchOrganizations()); });
    i0.ɵɵtext(5, " Search ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("allowFiltering", true)("dataSource", ctx_r0.countries);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("allowFiltering", true)("dataSource", ctx_r0.states);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵcontrol();
} }
function IndividualDonateComponent_Conditional_26_article_0_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 20);
    i0.ɵɵelement(1, "img", 26);
    i0.ɵɵelementStart(2, "h3");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵelement(5, "app-read-more", 27);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 28);
    i0.ɵɵlistener("click", function IndividualDonateComponent_Conditional_26_article_0_Template_button_click_6_listener() { const campaign_r4 = i0.ɵɵrestoreView(_r3).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.givingKind() ? ctx_r0.selectGivingCampaign(campaign_r4) : ctx_r0.donate(campaign_r4)); });
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const campaign_r4 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", campaign_r4["image_url"], i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(campaign_r4["campaign"] || campaign_r4["name"]);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("content", campaign_r4["description"])("limit", 120)("completeWords", true);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.givingKind() ? "Set Up " + ctx_r0.givingLabel : "Donate Now", " ");
} }
function IndividualDonateComponent_Conditional_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, IndividualDonateComponent_Conditional_26_article_0_Template, 8, 7, "article", 25);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngForOf", ctx_r0.campaignCards());
} }
export class IndividualDonateComponent {
    sessions = inject(AuthSessionService);
    individual = inject(IndividualService);
    campaigns = inject(CampaignService);
    selectionVersion = 0;
    route = inject(ActivatedRoute);
    router = inject(Router);
    destroyRef = inject(DestroyRef);
    givingKind = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "givingKind" }] : /* istanbul ignore next */ []));
    get givingLabel() {
        return 'Pledge';
    }
    get backRoute() {
        return this.givingKind() === 'pledge'
            ? '/individualdashboard/pledgedonation'
            : '/individualdashboard';
    }
    selectGivingCampaign(campaign) {
        const kind = this.givingKind();
        if (!kind || this.busy())
            return;
        const campaignId = String(campaign['qrcode_id'] || campaign['campaign_id'] || '').trim();
        if (!campaignId) {
            this.error.set('This campaign is missing its giving information. Select the nonprofit again to retry.');
            return;
        }
        void this.router.navigate(['/individual/pledgedonation', campaignId]);
    }
    countries = ['United States'];
    states = [
        'AE',
        'AK',
        'AL',
        'AP',
        'AR',
        'AS',
        'AZ',
        'CA',
        'CO',
        'CT',
        'DC',
        'DE',
        'FL',
        'FM',
        'GA',
        'GU',
        'HI',
        'IA',
        'ID',
        'IL',
        'IN',
        'KS',
        'KY',
        'LA',
        'MA',
        'MD',
        'ME',
        'MI',
        'MN',
        'MO',
        'MP',
        'MS',
        'MT',
        'NC',
        'ND',
        'NE',
        'NH',
        'NJ',
        'NM',
        'NV',
        'NY',
        'OH',
        'OK',
        'OR',
        'PA',
        'PR',
        'PW',
        'RI',
        'SC',
        'SD',
        'TN',
        'TX',
        'UT',
        'VA',
        'VI',
        'VT',
        'WA',
        'WI',
        'WV',
        'WY',
    ];
    organizationRows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "organizationRows" }] : /* istanbul ignore next */ []));
    campaignCards = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "campaignCards" }] : /* istanbul ignore next */ []));
    selectedOrganization = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedOrganization" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    notice = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "notice" }] : /* istanbul ignore next */ []));
    form = new FormBuilder().group({
        type: ['support'],
        country: ['United States'],
        state: ['CA'],
        keyword: [''],
    });
    constructor() {
        this.form.controls.type.valueChanges.pipe(takeUntilDestroyed()).subscribe((type) => {
            this.selectionVersion++;
            this.campaignCards.set([]);
            this.selectedOrganization.set(null);
            this.organizationRows.set([]);
            this.error.set('');
            this.notice.set('');
            if (type === 'support')
                this.loadSupportedOrganizations();
        });
    }
    ngOnInit() {
        this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
            const kind = params.get('givingKind');
            this.givingKind.set(kind === 'pledge' ? kind : null);
        });
        this.loadSupportedOrganizations();
    }
    loadSupportedOrganizations() {
        const session = this.sessions.session();
        if (!session)
            return;
        this.busy.set(true);
        this.individual.getSupportedOrganizations(session).subscribe({
            next: (rows) => {
                if (this.form.controls.type.value === 'support')
                    this.organizationRows.set(rows);
                this.busy.set(false);
            },
            error: () => {
                this.error.set('Unable to load supported organizations. Please try again.');
                this.busy.set(false);
            },
        });
    }
    searchOrganizations() {
        const values = this.form.getRawValue();
        if (!values.country || !values.state) {
            this.error.set('Select a country and state.');
            return;
        }
        this.selectionVersion++;
        this.campaignCards.set([]);
        this.selectedOrganization.set(null);
        this.busy.set(true);
        this.error.set('');
        this.notice.set('');
        this.individual
            .searchOrganizations(values.country, values.state, values.keyword ?? '')
            .subscribe({
            next: (rows) => {
                if (this.form.controls.type.value === 'other')
                    this.organizationRows.set(rows);
                this.busy.set(false);
            },
            error: () => {
                this.error.set('Unable to search organizations. Please try again.');
                this.busy.set(false);
            },
        });
    }
    async selectOrganization(event) {
        const organization = event.data;
        if (!organization || Array.isArray(organization))
            return;
        const selection = ++this.selectionVersion;
        this.selectedOrganization.set(organization);
        this.campaignCards.set([]);
        this.error.set('');
        this.notice.set('');
        this.busy.set(true);
        try {
            const campaigns = await this.individual.getDonationCampaigns(organization);
            if (selection !== this.selectionVersion)
                return;
            this.campaignCards.set(campaigns);
            if (!campaigns.length)
                this.notice.set(organization.ein
                    ? 'The organization import may still be in progress. Select the nonprofit again shortly.'
                    : 'This nonprofit has no available campaigns.');
        }
        catch {
            if (selection === this.selectionVersion)
                this.error.set('Unable to load this nonprofit’s campaigns. Please try again.');
        }
        finally {
            if (selection === this.selectionVersion)
                this.busy.set(false);
        }
    }
    async donate(campaign) {
        const payerId = this.sessions.session()?.accountId;
        const qrcodeId = String(campaign['qrcode_id'] || campaign['campaign_id'] || '').trim();
        if (this.busy())
            return;
        if (!payerId || !qrcodeId) {
            this.error.set(!payerId
                ? 'Please sign in before donating.'
                : 'This campaign has no donation link. Select another campaign or contact the nonprofit.');
            return;
        }
        const selection = this.selectionVersion;
        this.busy.set(true);
        this.error.set('');
        try {
            const response = await firstValueFrom(this.campaigns.getQRCodeURL(qrcodeId));
            if (selection !== this.selectionVersion || payerId !== this.sessions.session()?.accountId)
                return;
            const url = new URL(response);
            if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password)
                throw new Error('Invalid donation URL');
            url.searchParams.set('payeraccountid', payerId);
            this.openDonationPage(url.toString());
        }
        catch {
            this.error.set('Unable to open the donation page. Please try again.');
        }
        finally {
            this.busy.set(false);
        }
    }
    openDonationPage(url) {
        const checkout = window.open(url, '_blank');
        if (checkout) {
            checkout.opener = null;
        }
        else {
            // Async QR lookup can outlast the browser's popup permission. Never leave
            // Donate looking inert when a new checkout tab has been blocked.
            window.location.assign(url);
        }
    }
    static ɵfac = function IndividualDonateComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || IndividualDonateComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IndividualDonateComponent, selectors: [["app-individual-donate"]], features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService])], decls: 27, vars: 13, consts: [["title", "Find", "heroImage", "/assets/individual-dashboard/find.png", 3, "titleLight", "active"], [1, "quick-donate-toolbar"], [1, "individual-section-title"], ["ejs-button", "", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", 3, "routerLink"], ["role", "status"], ["role", "alert"], [1, "individual-donate-layout", "quick-donate-layout"], [1, "individual-web-card"], [1, "individual-card-title"], [1, "individual-donate-search", 3, "formGroup"], [1, "individual-radio-row"], ["label", "Causes I currently support", "name", "causeSupport", "value", "support", "formControlName", "type"], ["label", "Or, all others", "name", "causeSupport", "value", "other", "formControlName", "type"], [1, "platform-organization-search"], [1, "table-responsive", "table-shield-box", "individual-org-grid"], ["height", "300", 1, "campaign-sync-grid", 3, "rowSelected", "dataSource", "allowSorting", "enableStickyHeader"], ["field", "organizationName", "headerText", "Organization Name", "clipMode", "EllipsisWithTooltip", "width", "300", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "city", "headerText", "City", "clipMode", "EllipsisWithTooltip", "width", "150", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "state", "headerText", "State", "clipMode", "EllipsisWithTooltip", "width", "100", "textAlign", "Left", "headerTextAlign", "Left"], [1, "individual-campaign-column"], [1, "individual-campaign-card"], ["popupHeight", "280px", "formControlName", "country", "placeholder", "Country", "cssClass", "individual-sync-control", 3, "allowFiltering", "dataSource"], ["popupHeight", "280px", "formControlName", "state", "placeholder", "State", "cssClass", "individual-sync-control", 3, "allowFiltering", "dataSource"], ["formControlName", "keyword", "placeholder", "Enter Non-profit's name or related keyword", "cssClass", "individual-sync-control"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "click"], ["class", "individual-campaign-card", 4, "ngFor", "ngForOf"], ["alt", "", "aria-hidden", "true", 3, "src"], [3, "content", "limit", "completeWords"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "click", "disabled"]], template: function IndividualDonateComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "app-individual-feature-shell", 0)(1, "div", 1)(2, "h2", 2);
            i0.ɵɵtext(3);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "a", 3);
            i0.ɵɵtext(5, "Go Back");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(6, IndividualDonateComponent_Conditional_6_Template, 2, 0, "p", 4);
            i0.ɵɵconditionalCreate(7, IndividualDonateComponent_Conditional_7_Template, 2, 1, "p", 5);
            i0.ɵɵconditionalCreate(8, IndividualDonateComponent_Conditional_8_Template, 2, 1, "p", 4);
            i0.ɵɵelementStart(9, "div", 6)(10, "section")(11, "div", 7)(12, "strong", 8);
            i0.ɵɵtext(13, "Non-profit Organizations");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "form", 9)(15, "div", 10);
            i0.ɵɵelement(16, "ejs-radiobutton", 11);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelement(17, "ejs-radiobutton", 12);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(18, IndividualDonateComponent_Conditional_18_Template, 6, 4, "div", 13);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "div", 14)(20, "ejs-grid", 15);
            i0.ɵɵlistener("rowSelected", function IndividualDonateComponent_Template_ejs_grid_rowSelected_20_listener($event) { return ctx.selectOrganization($event); });
            i0.ɵɵelementStart(21, "e-columns");
            i0.ɵɵelement(22, "e-column", 16)(23, "e-column", 17)(24, "e-column", 18);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(25, "aside", 19);
            i0.ɵɵconditionalCreate(26, IndividualDonateComponent_Conditional_26_Template, 1, 1, "article", 20);
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵproperty("titleLight", ctx.givingKind() ? "& " + ctx.givingLabel : "& Give")("active", ctx.givingKind() === "pledge" ? "pledgedonation" : "individualdonor");
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", ctx.givingKind() ? "Select a nonprofit and campaign" : "Quick Donate", " ");
            i0.ɵɵadvance();
            i0.ɵɵproperty("routerLink", ctx.backRoute);
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.busy() ? 6 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.error() ? 7 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.notice() ? 8 : -1);
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(2);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.form.value.type === "other" ? 18 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("dataSource", ctx.organizationRows())("allowSorting", true)("enableStickyHeader", true);
            i0.ɵɵadvance(6);
            i0.ɵɵconditional(ctx.selectedOrganization() ? 26 : -1);
        } }, dependencies: [ReadMoreComponent,
            ButtonModule, i1.ButtonComponent, DropDownListModule, i2.DropDownListComponent, GridModule, i3.GridComponent, i3.ColumnDirective, i3.ColumnsDirective, i3.AggregateColumnDirective, i3.AggregateColumnsDirective, IndividualFeatureShellComponent,
            NgFor,
            RadioButtonModule, i1.RadioButtonComponent, ReactiveFormsModule, i4.ɵNgNoValidate, i4.NgControlStatus, i4.NgControlStatusGroup, i4.FormGroupDirective, i4.FormControlName, RouterLink,
            TextBoxModule, i5.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IndividualDonateComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-donate', imports: [
                    ReadMoreComponent,
                    ButtonModule,
                    DropDownListModule,
                    GridModule,
                    IndividualFeatureShellComponent,
                    NgFor,
                    RadioButtonModule,
                    ReactiveFormsModule,
                    RouterLink,
                    TextBoxModule,
                ], providers: [PageService, SearchService, SortService], template: "<app-individual-feature-shell\n  title=\"Find\"\n  [titleLight]=\"givingKind() ? '& ' + givingLabel : '& Give'\"\n  [active]=\"givingKind() === 'pledge' ? 'pledgedonation' : 'individualdonor'\"\n  heroImage=\"/assets/individual-dashboard/find.png\"\n>\n  <div class=\"quick-donate-toolbar\">\n    <h2 class=\"individual-section-title\">\n      {{ givingKind() ? 'Select a nonprofit and campaign' : 'Quick Donate' }}\n    </h2>\n    <a ejs-button [routerLink]=\"backRoute\" class=\"ga-back-button btn custom-btn lightBtn py-2\"\n      >Go Back</a\n    >\n  </div>\n  @if (busy()) {\n    <p role=\"status\">Please wait\u2026</p>\n  }\n  @if (error()) {\n    <p role=\"alert\">{{ error() }}</p>\n  }\n  @if (notice()) {\n    <p role=\"status\">{{ notice() }}</p>\n  }\n  <div class=\"individual-donate-layout quick-donate-layout\">\n    <section>\n      <div class=\"individual-web-card\">\n        <strong class=\"individual-card-title\">Non-profit Organizations</strong>\n        <form [formGroup]=\"form\" class=\"individual-donate-search\">\n          <div class=\"individual-radio-row\">\n            <ejs-radiobutton\n              label=\"Causes I currently support\"\n              name=\"causeSupport\"\n              value=\"support\"\n              formControlName=\"type\"\n            ></ejs-radiobutton>\n            <ejs-radiobutton\n              label=\"Or, all others\"\n              name=\"causeSupport\"\n              value=\"other\"\n              formControlName=\"type\"\n            ></ejs-radiobutton>\n          </div>\n          @if (form.value.type === 'other') {\n            <div class=\"platform-organization-search\">\n              <ejs-dropdownlist\n                popupHeight=\"280px\"\n                [allowFiltering]=\"true\"\n                formControlName=\"country\"\n                [dataSource]=\"countries\"\n                placeholder=\"Country\"\n                cssClass=\"individual-sync-control\"\n              ></ejs-dropdownlist>\n              <ejs-dropdownlist\n                popupHeight=\"280px\"\n                [allowFiltering]=\"true\"\n                formControlName=\"state\"\n                [dataSource]=\"states\"\n                placeholder=\"State\"\n                cssClass=\"individual-sync-control\"\n              ></ejs-dropdownlist>\n              <ejs-textbox\n                formControlName=\"keyword\"\n                placeholder=\"Enter Non-profit's name or related keyword\"\n                cssClass=\"individual-sync-control\"\n              ></ejs-textbox>\n              <button\n                ejs-button\n                type=\"button\"\n                class=\"btn custom-btn addstoreBtn py-2\"\n                (click)=\"searchOrganizations()\"\n              >\n                Search\n              </button>\n            </div>\n          }\n        </form>\n\n        <div class=\"table-responsive table-shield-box individual-org-grid\">\n          <ejs-grid\n            class=\"campaign-sync-grid\"\n            height=\"300\"\n            [dataSource]=\"organizationRows()\"\n            [allowSorting]=\"true\"\n            [enableStickyHeader]=\"true\"\n            (rowSelected)=\"selectOrganization($event)\"\n          >\n            <e-columns>\n              <e-column\n                field=\"organizationName\"\n                headerText=\"Organization Name\"\n                clipMode=\"EllipsisWithTooltip\"\n                width=\"300\"\n                textAlign=\"Left\"\n                headerTextAlign=\"Left\"\n              ></e-column>\n              <e-column\n                field=\"city\"\n                headerText=\"City\"\n                clipMode=\"EllipsisWithTooltip\"\n                width=\"150\"\n                textAlign=\"Left\"\n                headerTextAlign=\"Left\"\n              ></e-column>\n              <e-column\n                field=\"state\"\n                headerText=\"State\"\n                clipMode=\"EllipsisWithTooltip\"\n                width=\"100\"\n                textAlign=\"Left\"\n                headerTextAlign=\"Left\"\n              ></e-column>\n            </e-columns>\n          </ejs-grid>\n        </div>\n      </div>\n    </section>\n\n    <aside class=\"individual-campaign-column\">\n      @if (selectedOrganization()) {\n        <article *ngFor=\"let campaign of campaignCards()\" class=\"individual-campaign-card\">\n          <img [src]=\"campaign['image_url']\" alt=\"\" aria-hidden=\"true\" />\n          <h3>{{ campaign['campaign'] || campaign['name'] }}</h3>\n          <p>\n            <app-read-more\n              [content]=\"campaign['description']\"\n              [limit]=\"120\"\n              [completeWords]=\"true\"\n            />\n          </p>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"btn custom-btn addstoreBtn py-2\"\n            [disabled]=\"busy()\"\n            (click)=\"givingKind() ? selectGivingCampaign(campaign) : donate(campaign)\"\n          >\n            {{ givingKind() ? 'Set Up ' + givingLabel : 'Donate Now' }}\n          </button>\n        </article>\n      }\n    </aside>\n  </div>\n</app-individual-feature-shell>\n" }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IndividualDonateComponent, { className: "IndividualDonateComponent", filePath: "src/app/features/individual/donate.component.ts", lineNumber: 39 }); })();
