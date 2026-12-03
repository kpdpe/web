import { GuideDialogComponent } from '../../shared/ui/guide-dialog.component';
import { CAMPAIGN_GUIDE_TOPICS } from '../../shared/ui/module-guide-topics';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { confirmAction } from '../../shared/ui/confirm-action';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { NgFor, NgIf } from '@angular/common';
import { Component, DestroyRef, ViewChild, inject, signal, effect, untracked } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EMPTY, Subject, catchError, finalize, firstValueFrom, switchMap, takeUntil } from 'rxjs';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { GridModule, PageService, SearchService, SortService, } from '@syncfusion/ej2-angular-grids';
import { appEnvironment } from '../../core/config/app-environment';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CampaignService } from './campaign.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-inputs";
import * as i2 from "@syncfusion/ej2-angular-grids";
import * as i3 from "@syncfusion/ej2-angular-buttons";
const _c0 = ["grid"];
const _c1 = () => ({ field: "startDate", direction: "Descending" });
const _c2 = a0 => [a0];
const _c3 = a0 => ({ columns: a0 });
const _c4 = () => [10, 20, 50];
const _c5 = a0 => ({ pageSize: 50, pageSizes: a0 });
function CampaignListPage_a_31_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 52);
    i0.ɵɵtext(1, "Go To Campaign Page");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("href", ctx_r0.organizationCampaignUrl(), i0.ɵɵsanitizeUrl);
} }
function CampaignListPage_button_36_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "button", 53);
    i0.ɵɵelement(1, "img", 54);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r2 = ctx.$implicit;
    i0.ɵɵclassProp("active", item_r2.id === "campaignlist");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(item_r2.label);
} }
function CampaignListPage_p_50_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 55);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("error", ctx_r0.statusType() === "error");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.statusMessage(), " ");
} }
function CampaignListPage_ng_template_62_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 56)(1, "button", 57);
    i0.ɵɵlistener("click", function CampaignListPage_ng_template_62_Template_button_click_1_listener() { const data_r4 = i0.ɵɵrestoreView(_r3).$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.editCampaign(data_r4.qrcodeId)); });
    i0.ɵɵelement(2, "i", 58);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 59);
    i0.ɵɵlistener("click", function CampaignListPage_ng_template_62_Template_button_click_3_listener() { const data_r4 = i0.ɵɵrestoreView(_r3).$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.deleteCampaign(data_r4.qrcodeId)); });
    i0.ɵɵelement(4, "i", 60);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r0.deletingCampaign());
} }
function CampaignListPage_Conditional_64_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-guide-dialog", 61);
    i0.ɵɵlistener("closed", function CampaignListPage_Conditional_64_Template_app_guide_dialog_closed_0_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.guideVisible.set(false)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("topics", ctx_r0.guideTopics);
} }
export class CampaignListPage {
    compareGridDates = compareGridDates;
    grid;
    sessions = inject(AuthSessionService);
    campaignService = inject(CampaignService);
    router = inject(Router);
    assetDownloads = inject(AssetDownloadService);
    downloadDestroyRef = inject(DestroyRef);
    cancelDownloads = new Subject();
    downloadingPoster = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "downloadingPoster" }] : /* istanbul ignore next */ []));
    guideVisible = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "guideVisible" }] : /* istanbul ignore next */ []));
    guideTopics = CAMPAIGN_GUIDE_TOPICS;
    deletingCampaign = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "deletingCampaign" }] : /* istanbul ignore next */ []));
    campaigns = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "campaigns" }] : /* istanbul ignore next */ []));
    statusMessage = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal('info', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    campaignListMenu = [
        { id: 'campaignlist', label: 'Campaigns', icon: PLATFORM_ICONS.campaigns },
    ];
    constructor() {
        effect((onCleanup) => {
            // Reading the shared session signal makes login/logout/context changes observable.
            organizationIdFor(this.sessions.session());
            const request = untracked(() => {
                this.cancelDownloads.next();
                this.campaigns.set([]);
                return this.loadCampaigns();
            });
            onCleanup(() => request?.unsubscribe());
        });
    }
    search(event) {
        const value = event.target instanceof HTMLInputElement ? event.target.value : '';
        this.grid?.search(value);
    }
    addCampaign() {
        void this.router.navigate(['/campaign/add']);
    }
    editCampaign(campaignId) {
        if (!campaignId) {
            this.setStatus('error', 'Campaign id is missing.');
            return;
        }
        void this.router.navigate(['/campaign/edit', campaignId]);
    }
    async deleteCampaign(campaignId) {
        if (!campaignId || this.deletingCampaign()) {
            return;
        }
        const session = this.sessions.session();
        const organizationId = organizationIdFor(session);
        if (!organizationId)
            return;
        this.deletingCampaign.set(true);
        try {
            if (!(await confirmAction('Delete this campaign?')))
                return;
            if (session !== this.sessions.session())
                return;
            this.setStatus('info', 'Checking campaign transactions...');
            const transactionCount = await firstValueFrom(this.campaignService.getTransactionCount(organizationId, campaignId));
            if (session !== this.sessions.session())
                return;
            if (transactionCount > 0) {
                this.setStatus('error', 'You cannot delete a campaign that has donations.');
                return;
            }
            // The API must independently enforce ownership and deletion eligibility.
            await firstValueFrom(this.campaignService.deleteCampaign(campaignId));
            if (session !== this.sessions.session())
                return;
            this.setStatus('info', 'Campaign deleted successfully.');
            this.loadCampaigns();
        }
        catch (error) {
            if (session === this.sessions.session()) {
                this.setStatus('error', errorMessage(error, 'Unable to delete campaign.'));
            }
        }
        finally {
            this.deletingCampaign.set(false);
        }
    }
    downloadPoster(campaignId) {
        const session = this.sessions.session();
        if (!session || !organizationIdFor(session) || !campaignId) {
            this.setStatus('error', 'Campaign id is missing.');
            return;
        }
        this.cancelDownloads.next();
        this.downloadingPoster.set(true);
        this.setStatus('info', 'Preparing download...');
        this.campaignService
            .getSponsorPoster(campaignId, {
            account_id: session.accountId,
            message: '',
        })
            .pipe(switchMap((response) => {
            if (session !== this.sessions.session())
                return EMPTY;
            if (response['email_notification'] === true) {
                this.setStatus('info', 'Sponsor poster has been sent to your email.');
                return EMPTY;
            }
            const url = response['poster_url'] ?? response['url'] ?? response['campaign_poster_url'];
            if (typeof url !== 'string' || !url.trim()) {
                throw new Error('The server did not return a poster download. Please retry.');
            }
            return this.assetDownloads.fetchBlob(url).pipe(catchError(() => {
                if (session !== this.sessions.session())
                    return EMPTY;
                this.assetDownloads.openFallback(url);
                this.setStatus('info', 'Opened the poster link. Use your browser to save the file.');
                return EMPTY;
            }));
        }), takeUntil(this.cancelDownloads), takeUntilDestroyed(this.downloadDestroyRef), finalize(() => this.downloadingPoster.set(false)))
            .subscribe({
            next: (blob) => {
                if (session !== this.sessions.session())
                    return;
                try {
                    this.assetDownloads.save(blob, 'poster');
                    this.setStatus('info', 'Download started.');
                }
                catch {
                    this.setStatus('error', 'Unable to save this file. Please retry.');
                }
            },
            error: (error) => {
                if (session === this.sessions.session()) {
                    this.setStatus('error', errorMessage(error, 'Unable to download poster.'));
                }
            },
        });
    }
    showCampaignPageLink() {
        return this.campaigns().some((campaign) => campaign.showCampaign);
    }
    organizationCampaignUrl() {
        const session = this.sessions.session();
        const organizationId = organizationIdFor(session);
        return `${appEnvironment.campaignSiteUrl}/home?organizationid=${encodeURIComponent(organizationId)}`;
    }
    loadCampaigns() {
        const session = this.sessions.session();
        const organizationId = organizationIdFor(session);
        if (!organizationId) {
            this.setStatus('error', 'No organization context is available.');
            return;
        }
        this.setStatus('info', 'Loading campaigns...');
        return this.campaignService.getCampaigns(organizationId).subscribe({
            next: (campaigns) => {
                if (organizationIdFor(this.sessions.session()) !== organizationId)
                    return;
                this.campaigns.set(arrayFromResponse(campaigns, 'campaigns').map((campaign) => toCampaignRow(campaign)));
                this.setStatus('info', this.campaigns().length ? '' : 'No campaigns to display.');
            },
            error: (error) => this.setStatus('error', errorMessage(error, 'Unable to load campaigns.')),
        });
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    static ɵfac = function CampaignListPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CampaignListPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CampaignListPage, selectors: [["app-campaign-list-page"]], viewQuery: function CampaignListPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.grid = _t.first);
        } }, features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService])], decls: 65, vars: 22, consts: [["platformDateGrid1", "", "grid", ""], ["template", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/management-console/campaign.webp", "alt", "", 1, "img-fluid", "topFeatures-icon-images", "w-100", "campaign-guide-image"], ["ejs-button", "", "type", "button", 1, "web-guide-me", "platform-guide-trigger", 3, "click"], ["src", "/assets/images/new-ui-image/learn-button.png", "alt", "Guide Me"], [1, "terms-sections-list", "web-campaign-list-section"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/dashboard", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3"], ["ejs-button", "", "target", "_blank", "rel", "noopener", "class", "btn custom-btn addstoreBtn py-2 mb-3", 3, "href", 4, "ngIf"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["aria-label", "Campaign sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "class", "web-campaign-menu-item", 3, "active", 4, "ngFor", "ngForOf"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], ["id", "v-event-n-order", "role", "tabpanel", 1, "tab-pane", "fade", "show", "active"], [1, "profile-settings"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid"], [1, "tabel-data", "table-preview-box"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-wrap"], [1, "campaign-search", "web-search-box"], [1, "sr-only"], ["type", "text", "placeholder", "Search...", 1, "searchtext", 3, "input", "showClearButton"], ["aria-hidden", "true"], ["ejs-button", "", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3", 3, "click"], ["class", "home-config-status", 3, "error", 4, "ngIf"], [1, "table-responsive", "table-shield-box"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "sortSettings", "dataSource", "allowSorting", "allowPaging", "pageSettings", "enableHover", "allowSelection"], ["field", "name", "headerText", "Campaign Name", "width", "145", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "description", "headerText", "Description", "width", "150", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "startDate", "headerText", "Start Date", "width", "100", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "endDate", "headerText", "End Date", "width", "100", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "goalAmount", "headerText", "Goal Amount", "width", "120", "format", "C2", "type", "number", "textAlign", "Right", "headerTextAlign", "Right"], ["headerText", "Actions", "width", "110", "textAlign", "Center", "headerTextAlign", "Center"], ["heading", "Guide Me \u2014 Campaign", 3, "topics"], ["ejs-button", "", "target", "_blank", "rel", "noopener", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3", 3, "href"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item"], ["src", "/assets/images/new-ui-image/campaign.png", "alt", "", "aria-hidden", "true"], [1, "home-config-status"], [1, "campaign-row-actions", "web-grid-actions"], ["ejs-button", "", "type", "button", "title", "Edit Campaign", "aria-label", "Edit Campaign", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "title", "Delete Campaign", "aria-label", "Delete Campaign", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], ["heading", "Guide Me \u2014 Campaign", 3, "closed", "topics"]], template: function CampaignListPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 2)(2, "section", 3)(3, "article", 4)(4, "div", 5)(5, "div", 6)(6, "div", 7)(7, "h1", 8);
            i0.ɵɵtext(8, " Campaign ");
            i0.ɵɵelementStart(9, "span", 9);
            i0.ɵɵtext(10, "Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 10)(12, "ol", 11)(13, "li", 12)(14, "a", 13);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 14);
            i0.ɵɵtext(17, "Campaign Management");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(18, "div", 6)(19, "div", 15)(20, "div", 16);
            i0.ɵɵelement(21, "img", 17);
            i0.ɵɵelementStart(22, "button", 18);
            i0.ɵɵlistener("click", function CampaignListPage_Template_button_click_22_listener() { return ctx.guideVisible.set(true); });
            i0.ɵɵelement(23, "img", 19);
            i0.ɵɵelementEnd()()()()()()();
            i0.ɵɵelementStart(24, "section", 20)(25, "article", 21)(26, "div", 22)(27, "div", 23)(28, "div", 24)(29, "a", 25);
            i0.ɵɵtext(30, "Go Back");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(31, CampaignListPage_a_31_Template, 2, 1, "a", 26);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(32, "div", 27)(33, "aside", 28)(34, "div", 29);
            i0.ɵɵtext(35, "Campaign");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(36, CampaignListPage_button_36_Template, 4, 3, "button", 30);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(37, "div", 31)(38, "div", 32)(39, "div", 33)(40, "div", 34)(41, "div", 35)(42, "div", 36)(43, "label", 37)(44, "span", 38);
            i0.ɵɵtext(45, "Search campaigns");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(46, "ejs-textbox", 39);
            i0.ɵɵlistener("input", function CampaignListPage_Template_ejs_textbox_input_46_listener($event) { return ctx.search($event.event); });
            i0.ɵɵelementEnd();
            i0.ɵɵelement(47, "span", 40);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(48, "a", 41);
            i0.ɵɵlistener("click", function CampaignListPage_Template_a_click_48_listener() { return ctx.addCampaign(); });
            i0.ɵɵtext(49, "Add Campaign");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(50, CampaignListPage_p_50_Template, 2, 3, "p", 42);
            i0.ɵɵelementStart(51, "div", 43)(52, "ejs-grid", 44, 0)(55, "e-columns");
            i0.ɵɵelement(56, "e-column", 45)(57, "e-column", 46)(58, "e-column", 47)(59, "e-column", 48)(60, "e-column", 49);
            i0.ɵɵelementStart(61, "e-column", 50);
            i0.ɵɵtemplate(62, CampaignListPage_ng_template_62_Template, 5, 1, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()()()()()()()()()()()()();
            i0.ɵɵconditionalCreate(64, CampaignListPage_Conditional_64_Template, 1, 1, "app-guide-dialog", 51);
        } if (rf & 2) {
            const platformDateGrid1_r6 = i0.ɵɵreference(53);
            i0.ɵɵadvance(31);
            i0.ɵɵproperty("ngIf", ctx.showCampaignPageLink());
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("ngForOf", ctx.campaignListMenu);
            i0.ɵɵadvance(10);
            i0.ɵɵproperty("showClearButton", true);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(17, _c3, i0.ɵɵpureFunction1(15, _c2, i0.ɵɵpureFunction0(14, _c1))))("dataSource", ctx.campaigns())("allowSorting", true)("allowPaging", true)("pageSettings", i0.ɵɵpureFunction1(20, _c5, i0.ɵɵpureFunction0(19, _c4)))("enableHover", false)("allowSelection", false);
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("sortComparer", ctx.compareGridDates(platformDateGrid1_r6, "startDate"));
            i0.ɵɵadvance();
            i0.ɵɵproperty("sortComparer", ctx.compareGridDates(platformDateGrid1_r6, "endDate"));
            i0.ɵɵadvance(5);
            i0.ɵɵconditional(ctx.guideVisible() ? 64 : -1);
        } }, dependencies: [AccountWorkspaceHeaderComponent,
            GuideDialogComponent,
            TextBoxModule, i1.TextBoxComponent, GridModule, i2.GridComponent, i2.ColumnDirective, i2.ColumnsDirective, i2.AggregateColumnDirective, i2.AggregateColumnsDirective, ButtonModule, i3.ButtonComponent, NgFor,
            NgIf,
            RouterLink], styles: ["[_nghost-%COMP%] { font-family: Poppins, sans-serif; }\n.web-campaign-page[_ngcontent-%COMP%]   .features-hero-section[_ngcontent-%COMP%] { padding: 50px 20px; background: #502488 url('/assets/web-source/images/new-ui-image/dasboard/management-consol-bg.png') center / cover; }\n.web-campaign-page[_ngcontent-%COMP%]   .features-hero-section[_ngcontent-%COMP%]::before { display: none; }\n.web-campaign-page[_ngcontent-%COMP%]   .features-hero-section[_ngcontent-%COMP%]   .container-new[_ngcontent-%COMP%] { min-height: 0; max-width: 1300px; padding: 0; }\n.web-campaign-page[_ngcontent-%COMP%]   .banner-title[_ngcontent-%COMP%] { font-family: inherit; font-size: 40px; line-height: 1.2; }\n.web-campaign-page[_ngcontent-%COMP%]   .button-video-icon-box[_ngcontent-%COMP%] { max-width: 110px; }\n.web-campaign-page[_ngcontent-%COMP%]   .campaign-guide-image[_ngcontent-%COMP%] { width: 110px !important; height: 100px; padding: 20px; box-shadow: none; }\n.web-campaign-page[_ngcontent-%COMP%]   .web-guide-me[_ngcontent-%COMP%] { background: transparent; border: 0; padding: 0; box-shadow: none; }\n.web-guide-me[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] { width: 110px; height: auto; }\n.web-campaign-page[_ngcontent-%COMP%]   .custom-btn[_ngcontent-%COMP%] { text-transform: none; font-family: inherit; font-size: 14px; box-shadow: none; border-radius: 6px; padding: 8px 20px; }\n.web-campaign-page[_ngcontent-%COMP%]   .lightBtn[_ngcontent-%COMP%] { background: #f3f3f3; color: #070b1c; border: 1px solid #070b1c; }\n.campaign-guide-content[_ngcontent-%COMP%] { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }\n.campaign-guide-content[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] { margin-bottom: 12px; }\n.campaign-guide-content[_ngcontent-%COMP%]   video[_ngcontent-%COMP%] { width: 100%; max-height: 300px; }\n@media (max-width: 767px) {\n  .web-campaign-page[_ngcontent-%COMP%]   .features-hero-section[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%] { display: block; }\n  .web-campaign-page[_ngcontent-%COMP%]   .features-hero-section[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] { width: 100%; padding-inline: 12px; }\n  .web-campaign-page[_ngcontent-%COMP%]   .banner-title[_ngcontent-%COMP%] { font-size: 24px; }\n  .web-campaign-page[_ngcontent-%COMP%]   .banner-title[_ngcontent-%COMP%]   .light-text[_ngcontent-%COMP%] { display: block; }\n  .web-campaign-page[_ngcontent-%COMP%]   .fetaures-side-hero-image[_ngcontent-%COMP%] { justify-content: flex-start !important; margin-top: 16px; }\n  .web-campaign-page[_ngcontent-%COMP%]   .action-buttons-top-table[_ngcontent-%COMP%]   .table-top-btns[_ngcontent-%COMP%] { display: grid; gap: 16px; }\n  .web-campaign-page[_ngcontent-%COMP%]   .action-buttons-top-table[_ngcontent-%COMP%]   .custom-btn[_ngcontent-%COMP%] { width: 100%; margin: 0; }\n  .web-campaign-page[_ngcontent-%COMP%]   .crm-data-imp-box[_ngcontent-%COMP%] { padding: 0 !important; }\n  .web-campaign-page[_ngcontent-%COMP%]   .table-preview-box[_ngcontent-%COMP%] { padding: 0; }\n  .web-campaign-page[_ngcontent-%COMP%]   #v-event-n-order[_ngcontent-%COMP%] { padding: 10px; }\n  .campaign-guide-content[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CampaignListPage, [{
        type: Component,
        args: [{ selector: 'app-campaign-list-page', imports: [
                    AccountWorkspaceHeaderComponent,
                    GuideDialogComponent,
                    TextBoxModule,
                    GridModule,
                    ButtonModule,
                    NgFor,
                    NgIf,
                    RouterLink,
                ], providers: [PageService, SearchService, SortService], template: "<app-account-workspace-header />\n\n<main class=\"inside-body-content campaign-admin web-campaign-page\">\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              Campaign <span class=\"light-text\">Management</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/dashboard\">Management Console</a>\n                </li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">Campaign Management</li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\">\n              <img\n                src=\"/assets/management-console/campaign.webp\"\n                alt=\"\"\n                class=\"img-fluid topFeatures-icon-images w-100 campaign-guide-image\"\n              />\n              <button\n                ejs-button\n                type=\"button\"\n                class=\"web-guide-me platform-guide-trigger\"\n                (click)=\"guideVisible.set(true)\"\n              >\n                <img src=\"/assets/images/new-ui-image/learn-button.png\" alt=\"Guide Me\" />\n              </button>\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list web-campaign-list-section\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              routerLink=\"/dashboard\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3\"\n              >Go Back</a\n            >\n            <a\n              ejs-button\n              *ngIf=\"showCampaignPageLink()\"\n              [href]=\"organizationCampaignUrl()\"\n              target=\"_blank\"\n              rel=\"noopener\"\n              class=\"btn custom-btn addstoreBtn py-2 mb-3\"\n              >Go To Campaign Page</a\n            >\n          </div>\n        </div>\n      </div>\n\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu\"\n          aria-label=\"Campaign sections\"\n        >\n          <div class=\"web-menu-section-heading\">Campaign</div>\n          <button\n            ejs-button\n            *ngFor=\"let item of campaignListMenu\"\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [class.active]=\"item.id === 'campaignlist'\"\n          >\n            <img src=\"/assets/images/new-ui-image/campaign.png\" alt=\"\" aria-hidden=\"true\" />\n            <span>{{ item.label }}</span>\n          </button>\n        </aside>\n        <div class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"tab-pane fade show active\" id=\"v-event-n-order\" role=\"tabpanel\">\n            <div class=\"profile-settings\">\n              <div class=\"crm-data-imp-box bg-light p-3 border-solid\">\n                <div class=\"tabel-data table-preview-box\">\n                  <div class=\"table-top-btns d-flex justify-content-start flex-wrap\">\n                    <label class=\"campaign-search web-search-box\">\n                      <span class=\"sr-only\">Search campaigns</span>\n                      <ejs-textbox\n                        class=\"searchtext\"\n                        type=\"text\"\n                        placeholder=\"Search...\"\n                        (input)=\"search($any($event.event))\"\n                        [showClearButton]=\"true\"\n                      ></ejs-textbox>\n                      <span aria-hidden=\"true\"></span>\n                    </label>\n                    <a\n                      ejs-button\n                      class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                      (click)=\"addCampaign()\"\n                      >Add Campaign</a\n                    >\n                  </div>\n\n                  <p\n                    *ngIf=\"statusMessage()\"\n                    class=\"home-config-status\"\n                    [class.error]=\"statusType() === 'error'\"\n                  >\n                    {{ statusMessage() }}\n                  </p>\n\n                  <div class=\"table-responsive table-shield-box\">\n                    <ejs-grid\n                      #platformDateGrid1\n                      [sortSettings]=\"{\n                        columns: [{ field: 'startDate', direction: 'Descending' }],\n                      }\"\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"campaigns()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"{ pageSize: 50, pageSizes: [10, 20, 50] }\"\n                      [enableHover]=\"false\"\n                      [allowSelection]=\"false\"\n                    >\n                      <e-columns>\n                        <e-column\n                          field=\"name\"\n                          headerText=\"Campaign Name\"\n                          width=\"145\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"description\"\n                          headerText=\"Description\"\n                          width=\"150\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          [sortComparer]=\"compareGridDates(platformDateGrid1, 'startDate')\"\n                          field=\"startDate\"\n                          headerText=\"Start Date\"\n                          width=\"100\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          [sortComparer]=\"compareGridDates(platformDateGrid1, 'endDate')\"\n                          field=\"endDate\"\n                          headerText=\"End Date\"\n                          width=\"100\"\n                          textAlign=\"Left\"\n                          headerTextAlign=\"Left\"\n                        ></e-column>\n                        <e-column\n                          field=\"goalAmount\"\n                          headerText=\"Goal Amount\"\n                          width=\"120\"\n                          format=\"C2\"\n                          type=\"number\"\n                          textAlign=\"Right\"\n                          headerTextAlign=\"Right\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Actions\"\n                          width=\"110\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <div class=\"campaign-row-actions web-grid-actions\">\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Edit Campaign\"\n                                aria-label=\"Edit Campaign\"\n                                (click)=\"editCampaign(data.qrcodeId)\"\n                              >\n                                <i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i>\n                              </button>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Delete Campaign\"\n                                aria-label=\"Delete Campaign\"\n                                [disabled]=\"deletingCampaign()\"\n                                (click)=\"deleteCampaign(data.qrcodeId)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n</main>\n@if (guideVisible()) {\n  <app-guide-dialog\n    heading=\"Guide Me \u2014 Campaign\"\n    [topics]=\"guideTopics\"\n    (closed)=\"guideVisible.set(false)\"\n  />\n}\n", styles: [":host { font-family: Poppins, sans-serif; }\n.web-campaign-page .features-hero-section { padding: 50px 20px; background: #502488 url('/assets/web-source/images/new-ui-image/dasboard/management-consol-bg.png') center / cover; }\n.web-campaign-page .features-hero-section::before { display: none; }\n.web-campaign-page .features-hero-section .container-new { min-height: 0; max-width: 1300px; padding: 0; }\n.web-campaign-page .banner-title { font-family: inherit; font-size: 40px; line-height: 1.2; }\n.web-campaign-page .button-video-icon-box { max-width: 110px; }\n.web-campaign-page .campaign-guide-image { width: 110px !important; height: 100px; padding: 20px; box-shadow: none; }\n.web-campaign-page .web-guide-me { background: transparent; border: 0; padding: 0; box-shadow: none; }\n.web-guide-me img { width: 110px; height: auto; }\n.web-campaign-page .custom-btn { text-transform: none; font-family: inherit; font-size: 14px; box-shadow: none; border-radius: 6px; padding: 8px 20px; }\n.web-campaign-page .lightBtn { background: #f3f3f3; color: #070b1c; border: 1px solid #070b1c; }\n.campaign-guide-content { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }\n.campaign-guide-content li { margin-bottom: 12px; }\n.campaign-guide-content video { width: 100%; max-height: 300px; }\n@media (max-width: 767px) {\n  .web-campaign-page .features-hero-section .row { display: block; }\n  .web-campaign-page .features-hero-section .row > div { width: 100%; padding-inline: 12px; }\n  .web-campaign-page .banner-title { font-size: 24px; }\n  .web-campaign-page .banner-title .light-text { display: block; }\n  .web-campaign-page .fetaures-side-hero-image { justify-content: flex-start !important; margin-top: 16px; }\n  .web-campaign-page .action-buttons-top-table .table-top-btns { display: grid; gap: 16px; }\n  .web-campaign-page .action-buttons-top-table .custom-btn { width: 100%; margin: 0; }\n  .web-campaign-page .crm-data-imp-box { padding: 0 !important; }\n  .web-campaign-page .table-preview-box { padding: 0; }\n  .web-campaign-page #v-event-n-order { padding: 10px; }\n  .campaign-guide-content { grid-template-columns: 1fr; }\n}\n"] }]
    }], () => [], { grid: [{
            type: ViewChild,
            args: ['grid']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CampaignListPage, { className: "CampaignListPage", filePath: "src/app/features/campaign/campaign-list.page.ts", lineNumber: 53 }); })();
function toCampaignRow(campaign) {
    const hasTimeframe = campaign.has_target_timeframe === true;
    const campaignId = stringValue([campaign.qrcode_id, campaign.campaign_id, campaign.id].find((value) => value?.trim())).trim();
    return {
        name: stringValue(campaign.name),
        description: stringValue(campaign.description),
        startDate: hasTimeframe ? formatDate(campaign.start_date) : '-',
        endDate: hasTimeframe ? formatDate(campaign.end_date) : '-',
        goalAmount: campaign.has_target_goal === true ? numberOrNull(campaign.goal_amount) : null,
        qrcodeId: campaignId,
        showCampaign: campaign.show_campaign === true ||
            campaign.is_published === true ||
            campaign.published === true,
    };
}
function formatDate(value) {
    if (!value) {
        return '-';
    }
    const date = new Date(String(value));
    if (Number.isNaN(date.getTime()) || date.getFullYear() < 1900) {
        return '-';
    }
    return new Intl.DateTimeFormat('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric',
    }).format(date);
}
function numberOrNull(value) {
    const parsed = Number(value ?? NaN);
    return Number.isFinite(parsed) ? parsed : null;
}
function arrayFromResponse(response, key) {
    if (Array.isArray(response))
        return response;
    const record = typeof response === 'object' && response !== null
        ? response
        : null;
    const keyed = record?.[key];
    if (Array.isArray(keyed))
        return keyed;
    const data = record?.['data'];
    if (Array.isArray(data))
        return data;
    const dataset = record?.['data_set'];
    return Array.isArray(dataset) ? dataset : [];
}
function stringValue(value) {
    return typeof value === 'string'
        ? value
        : value === null || value === undefined
            ? ''
            : String(value);
}
function errorMessage(error, fallback) {
    if (typeof error === 'object' && error !== null && 'message' in error) {
        const message = error.message;
        return typeof message === 'string' && message ? message : fallback;
    }
    return fallback;
}
