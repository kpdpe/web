import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import { ReadMoreComponent } from '../../shared/ui/read-more.component';
import { NgFor } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, PageService, SearchService, SortService } from '@syncfusion/ej2-angular-grids';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { SponsorshipService } from '../../shared/sponsorship/sponsorship.service';
import { IndividualService } from './individual.service';
import { activeSession, stringValue } from './individual-page-support';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
import * as i2 from "@syncfusion/ej2-angular-dropdowns";
import * as i3 from "@syncfusion/ej2-angular-grids";
import * as i4 from "@angular/forms";
import * as i5 from "@syncfusion/ej2-angular-inputs";
function IndividualSponsorNonprofitComponent_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 1);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function IndividualSponsorNonprofitComponent_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1, "Loading\u2026");
    i0.ɵɵelementEnd();
} }
function IndividualSponsorNonprofitComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1, "No nonprofits found.");
    i0.ɵɵelementEnd();
} }
function IndividualSponsorNonprofitComponent_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Please narrow down your search for better result.");
    i0.ɵɵelementEnd();
} }
function IndividualSponsorNonprofitComponent_Conditional_24_article_0_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 18);
    i0.ɵɵelement(1, "img", 21);
    i0.ɵɵelementStart(2, "h3");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵelement(5, "app-read-more", 22);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 11);
    i0.ɵɵlistener("click", function IndividualSponsorNonprofitComponent_Conditional_24_article_0_Template_button_click_6_listener() { const campaign_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.sponsor(campaign_r3)); });
    i0.ɵɵtext(7, " Sponsor ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const campaign_r3 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", ctx_r0.stringValue(campaign_r3["image_url"]) || "/assets/management-console/campaign.webp", i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.stringValue(campaign_r3["campaign"]) || ctx_r0.stringValue(campaign_r3["campaign_name"]), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("content", campaign_r3["description"])("limit", 120)("completeWords", true);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r0.busy() || ctx_r0.loadingCampaigns());
} }
function IndividualSponsorNonprofitComponent_Conditional_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtemplate(0, IndividualSponsorNonprofitComponent_Conditional_24_article_0_Template, 8, 6, "article", 20);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngForOf", ctx_r0.campaigns());
} }
function IndividualSponsorNonprofitComponent_Conditional_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 19);
    i0.ɵɵelement(1, "img", 23);
    i0.ɵɵelementStart(2, "h2");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.selectedOrganization() ? "No records to display" : "Select a nonprofit", " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.selectedOrganization() ? "No open campaigns are available yet. If this nonprofit is being imported, please try again after some time." : "Open campaigns for the selected organization will appear here.", " ");
} }
export class IndividualSponsorNonprofitComponent {
    sessions = inject(AuthSessionService);
    individual = inject(IndividualService);
    sponsorship = inject(SponsorshipService);
    router = inject(Router);
    destroyRef = inject(DestroyRef);
    selectionVersion = 0;
    countries = ['United States'];
    // Source assets/states.json, sorted as SponsorNonproitComponent does.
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
    campaigns = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "campaigns" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    loadingCampaigns = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loadingCampaigns" }] : /* istanbul ignore next */ []));
    searched = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "searched" }] : /* istanbul ignore next */ []));
    selectedOrganization = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedOrganization" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    form = new FormBuilder().group({
        country: ['United States', Validators.required],
        state: ['CA', Validators.required],
        keyword: ['', Validators.pattern(/\S/)],
    });
    stringValue = stringValue;
    searchOrganizations() {
        if (this.busy())
            return;
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            this.error.set('Select a country and state, and enter a keyword or leave it empty.');
            return;
        }
        this.orgRowDeselected();
        this.error.set('');
        this.organizationRows.set([]);
        this.searched.set(false);
        this.busy.set(true);
        const values = this.form.getRawValue();
        this.individual
            .searchOrganizations(values.country ?? '', values.state ?? '', values.keyword ?? '')
            .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.busy.set(false)))
            .subscribe({
            next: (rows) => {
                this.organizationRows.set(rows);
                this.searched.set(true);
            },
            error: () => this.error.set('Unable to search nonprofits. Please try again.'),
        });
    }
    async orgRowSelected(args) {
        const row = args.data;
        if (!row)
            return;
        const version = ++this.selectionVersion;
        this.campaigns.set([]);
        this.selectedOrganization.set(true);
        this.error.set('');
        this.loadingCampaigns.set(true);
        try {
            // Existing Find & Give contract also implements Web's EIN import and bounded reload.
            const campaigns = await this.individual.getDonationCampaigns(row);
            if (version === this.selectionVersion && !this.destroyRef.destroyed)
                this.campaigns.set(campaigns);
        }
        catch {
            if (version === this.selectionVersion && !this.destroyRef.destroyed) {
                this.error.set('Unable to load nonprofit campaigns. Please try again.');
            }
        }
        finally {
            if (version === this.selectionVersion && !this.destroyRef.destroyed)
                this.loadingCampaigns.set(false);
        }
    }
    orgRowDeselected() {
        this.selectionVersion++;
        this.campaigns.set([]);
        this.selectedOrganization.set(false);
        this.loadingCampaigns.set(false);
    }
    sponsor(campaign) {
        const session = activeSession(this.sessions);
        const organizationId = stringValue(campaign['owner_id'] ?? campaign['organization_id']);
        const qrcodeId = stringValue(campaign['qrcode_id']);
        if (this.busy())
            return;
        if (!session || !['individual', 'user'].includes(session.accountType.toLowerCase())) {
            this.error.set('Please sign in to an individual account to sponsor a nonprofit.');
            return;
        }
        if (!organizationId || !qrcodeId) {
            this.error.set('This campaign is missing its sponsorship information. Select the nonprofit again to retry.');
            return;
        }
        this.busy.set(true);
        this.error.set('');
        this.sponsorship
            .sponsorNonprofit(organizationId)
            .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.busy.set(false)))
            .subscribe({
            next: () => void this.router.navigate(['/sponsor', organizationId, qrcodeId]),
            error: () => {
                this.error.set('Unable to register sponsorship. Your selection has been kept. Please retry.');
            },
        });
    }
    static ɵfac = function IndividualSponsorNonprofitComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || IndividualSponsorNonprofitComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: IndividualSponsorNonprofitComponent, selectors: [["app-individual-sponsor-nonprofit"]], features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService])], decls: 26, vars: 14, consts: [["title", "Sponsor", "titleLight", "Nonprofit", "active", "sponsortracking", "heroImage", "/assets/individual-dashboard/donwload-QR.png"], ["role", "alert"], ["role", "status"], [1, "individual-donate-layout"], [1, "individual-section-title"], [1, "individual-web-card"], [1, "individual-donate-search", 3, "formGroup"], [1, "platform-organization-search"], ["popupHeight", "280px", "formControlName", "country", "placeholder", "Country", "cssClass", "individual-sync-control", 3, "allowFiltering", "dataSource"], ["popupHeight", "280px", "formControlName", "state", "placeholder", "State", "cssClass", "individual-sync-control", 3, "allowFiltering", "dataSource"], ["formControlName", "keyword", "placeholder", "Enter Nonprofit name or related keyword", "cssClass", "individual-sync-control"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "click", "disabled"], [1, "table-responsive", "table-shield-box", "individual-org-grid"], ["height", "260", 1, "campaign-sync-grid", 3, "rowSelected", "rowDeselected", "dataSource", "allowSorting", "enableStickyHeader"], ["field", "organizationName", "headerText", "Organization Name", "clipMode", "EllipsisWithTooltip", "width", "300", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "city", "headerText", "City", "clipMode", "EllipsisWithTooltip", "width", "150", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "state", "headerText", "State", "clipMode", "EllipsisWithTooltip", "width", "100", "textAlign", "Left", "headerTextAlign", "Left"], [1, "individual-campaign-column"], [1, "individual-campaign-card"], [1, "individual-empty-state"], ["class", "individual-campaign-card", 4, "ngFor", "ngForOf"], ["alt", "", "aria-hidden", "true", 3, "src"], [3, "content", "limit", "completeWords"], ["src", "/assets/individual-dashboard/find.png", "alt", ""]], template: function IndividualSponsorNonprofitComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "app-individual-feature-shell", 0);
            i0.ɵɵconditionalCreate(1, IndividualSponsorNonprofitComponent_Conditional_1_Template, 2, 1, "p", 1);
            i0.ɵɵconditionalCreate(2, IndividualSponsorNonprofitComponent_Conditional_2_Template, 2, 0, "p", 2);
            i0.ɵɵconditionalCreate(3, IndividualSponsorNonprofitComponent_Conditional_3_Template, 2, 0, "p", 2);
            i0.ɵɵconditionalCreate(4, IndividualSponsorNonprofitComponent_Conditional_4_Template, 2, 0, "p");
            i0.ɵɵelementStart(5, "div", 3)(6, "section")(7, "h2", 4);
            i0.ɵɵtext(8, "Nonprofits Search");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "div", 5)(10, "form", 6)(11, "div", 7);
            i0.ɵɵelement(12, "ejs-dropdownlist", 8);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelement(13, "ejs-dropdownlist", 9);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelement(14, "ejs-textbox", 10);
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(15, "button", 11);
            i0.ɵɵlistener("click", function IndividualSponsorNonprofitComponent_Template_button_click_15_listener() { return ctx.searchOrganizations(); });
            i0.ɵɵtext(16, " Search ");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(17, "div", 12)(18, "ejs-grid", 13);
            i0.ɵɵlistener("rowSelected", function IndividualSponsorNonprofitComponent_Template_ejs_grid_rowSelected_18_listener($event) { return ctx.orgRowSelected($event); })("rowDeselected", function IndividualSponsorNonprofitComponent_Template_ejs_grid_rowDeselected_18_listener() { return ctx.orgRowDeselected(); });
            i0.ɵɵelementStart(19, "e-columns");
            i0.ɵɵelement(20, "e-column", 14)(21, "e-column", 15)(22, "e-column", 16);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(23, "aside", 17);
            i0.ɵɵconditionalCreate(24, IndividualSponsorNonprofitComponent_Conditional_24_Template, 1, 1, "article", 18)(25, IndividualSponsorNonprofitComponent_Conditional_25_Template, 6, 2, "div", 19);
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.error() ? 1 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.busy() || ctx.loadingCampaigns() ? 2 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.searched() && !ctx.organizationRows().length ? 3 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.organizationRows().length > 100 ? 4 : -1);
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("allowFiltering", true)("dataSource", ctx.countries);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("allowFiltering", true)("dataSource", ctx.states);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.busy());
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("dataSource", ctx.organizationRows())("allowSorting", true)("enableStickyHeader", true);
            i0.ɵɵadvance(6);
            i0.ɵɵconditional(ctx.campaigns().length ? 24 : 25);
        } }, dependencies: [ReadMoreComponent,
            ButtonModule, i1.ButtonComponent, DropDownListModule, i2.DropDownListComponent, GridModule, i3.GridComponent, i3.ColumnDirective, i3.ColumnsDirective, i3.AggregateColumnDirective, i3.AggregateColumnsDirective, IndividualFeatureShellComponent,
            NgFor,
            ReactiveFormsModule, i4.ɵNgNoValidate, i4.NgControlStatus, i4.NgControlStatusGroup, i4.FormGroupDirective, i4.FormControlName, TextBoxModule, i5.TextBoxComponent], styles: [".individual-donate-layout[_ngcontent-%COMP%]    > section[_ngcontent-%COMP%], \n.individual-org-grid[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.individual-org-grid[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IndividualSponsorNonprofitComponent, [{
        type: Component,
        args: [{ selector: 'app-individual-sponsor-nonprofit', imports: [
                    ReadMoreComponent,
                    ButtonModule,
                    DropDownListModule,
                    GridModule,
                    IndividualFeatureShellComponent,
                    NgFor,
                    ReactiveFormsModule,
                    TextBoxModule,
                ], providers: [PageService, SearchService, SortService], template: "<app-individual-feature-shell\n  title=\"Sponsor\"\n  titleLight=\"Nonprofit\"\n  active=\"sponsortracking\"\n  heroImage=\"/assets/individual-dashboard/donwload-QR.png\"\n>\n  @if (error()) {\n    <p role=\"alert\">{{ error() }}</p>\n  }\n  @if (busy() || loadingCampaigns()) {\n    <p role=\"status\">Loading\u2026</p>\n  }\n  @if (searched() && !organizationRows().length) {\n    <p role=\"status\">No nonprofits found.</p>\n  }\n  @if (organizationRows().length > 100) {\n    <p>Please narrow down your search for better result.</p>\n  }\n  <div class=\"individual-donate-layout\">\n    <section>\n      <h2 class=\"individual-section-title\">Nonprofits Search</h2>\n      <div class=\"individual-web-card\">\n        <form [formGroup]=\"form\" class=\"individual-donate-search\">\n          <div class=\"platform-organization-search\">\n            <ejs-dropdownlist popupHeight=\"280px\" [allowFiltering]=\"true\"\n              formControlName=\"country\"\n              [dataSource]=\"countries\"\n              placeholder=\"Country\"\n              cssClass=\"individual-sync-control\"\n            ></ejs-dropdownlist>\n            <ejs-dropdownlist popupHeight=\"280px\" [allowFiltering]=\"true\"\n              formControlName=\"state\"\n              [dataSource]=\"states\"\n              placeholder=\"State\"\n              cssClass=\"individual-sync-control\"\n            ></ejs-dropdownlist>\n            <ejs-textbox\n              formControlName=\"keyword\"\n              placeholder=\"Enter Nonprofit name or related keyword\"\n              cssClass=\"individual-sync-control\"\n            ></ejs-textbox>\n            <button\n              ejs-button\n              type=\"button\"\n              class=\"btn custom-btn addstoreBtn py-2\"\n              (click)=\"searchOrganizations()\"\n              [disabled]=\"busy()\"\n            >\n              Search\n            </button>\n          </div>\n        </form>\n        <div class=\"table-responsive table-shield-box individual-org-grid\">\n          <ejs-grid\n            class=\"campaign-sync-grid\"\n            height=\"260\"\n            [dataSource]=\"organizationRows()\"\n            [allowSorting]=\"true\"\n            [enableStickyHeader]=\"true\"\n            (rowSelected)=\"orgRowSelected($event)\"\n            (rowDeselected)=\"orgRowDeselected()\"\n          >\n            <e-columns>\n              <e-column\n                field=\"organizationName\"\n                headerText=\"Organization Name\"\n                clipMode=\"EllipsisWithTooltip\"\n                width=\"300\"\n                textAlign=\"Left\"\n                headerTextAlign=\"Left\"\n              ></e-column>\n              <e-column\n                field=\"city\"\n                headerText=\"City\"\n                clipMode=\"EllipsisWithTooltip\"\n                width=\"150\"\n                textAlign=\"Left\"\n                headerTextAlign=\"Left\"\n              ></e-column>\n              <e-column\n                field=\"state\"\n                headerText=\"State\"\n                clipMode=\"EllipsisWithTooltip\"\n                width=\"100\"\n                textAlign=\"Left\"\n                headerTextAlign=\"Left\"\n              ></e-column>\n            </e-columns>\n          </ejs-grid>\n        </div>\n      </div>\n    </section>\n    <aside class=\"individual-campaign-column\">\n      @if (campaigns().length) {\n        <article\n          *ngFor=\"let campaign of campaigns()\"\n          class=\"individual-campaign-card\"\n        >\n          <img\n            [src]=\"\n              stringValue(campaign['image_url']) ||\n              '/assets/management-console/campaign.webp'\n            \"\n            alt=\"\"\n            aria-hidden=\"true\"\n          />\n          <h3>\n            {{\n              stringValue(campaign[\"campaign\"]) ||\n                stringValue(campaign[\"campaign_name\"])\n            }}\n          </h3>\n          <p>\n            <app-read-more\n              [content]=\"campaign['description']\"\n              [limit]=\"120\"\n              [completeWords]=\"true\"\n            />\n          </p>\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"btn custom-btn addstoreBtn py-2\"\n            (click)=\"sponsor(campaign)\"\n            [disabled]=\"busy() || loadingCampaigns()\"\n          >\n            Sponsor\n          </button>\n        </article>\n      } @else {\n        <div class=\"individual-empty-state\">\n          <img src=\"/assets/individual-dashboard/find.png\" alt=\"\" />\n          <h2>\n            {{\n              selectedOrganization()\n                ? \"No records to display\"\n                : \"Select a nonprofit\"\n            }}\n          </h2>\n          <p>\n            {{\n              selectedOrganization()\n                ? \"No open campaigns are available yet. If this nonprofit is being imported, please try again after some time.\"\n                : \"Open campaigns for the selected organization will appear here.\"\n            }}\n          </p>\n        </div>\n      }\n    </aside>\n  </div>\n</app-individual-feature-shell>\n", styles: [".individual-donate-layout > section,\n.individual-org-grid {\n  min-width: 0;\n}\n.individual-org-grid {\n  overflow-x: auto;\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(IndividualSponsorNonprofitComponent, { className: "IndividualSponsorNonprofitComponent", filePath: "src/app/features/individual/individual-sponsor-nonprofit.component.ts", lineNumber: 37 }); })();
