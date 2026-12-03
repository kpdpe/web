import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { OperationsAccessService } from '../../../core/auth/operations-access.service';
import { AccountWorkspaceHeaderComponent } from '../../../shared/layout/account-workspace-header.component';
import { ManagementBannerComponent } from '../../../shared/layout/management-banner.component';
import { SupportComponent } from './support.component';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-navigations";
const _forTrack0 = ($index, $item) => $item.key;
function SupportLandingPage_Conditional_8_For_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "e-tabitem", 8);
} if (rf & 2) {
    const tab_r3 = ctx.$implicit;
    i0.ɵɵproperty("header", tab_r3);
} }
function SupportLandingPage_Conditional_8_For_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-operations-support", 9);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("mode", ctx_r1.view())("initialFilters", ctx_r1.initialFilters())("initialCase", ctx_r1.initialCase())("syncUrl", true);
} }
function SupportLandingPage_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-tab", 7);
    i0.ɵɵlistener("selected", function SupportLandingPage_Conditional_8_Template_ejs_tab_selected_0_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.select($event.selectedIndex)); });
    i0.ɵɵelementStart(1, "e-tabitems");
    i0.ɵɵrepeaterCreate(2, SupportLandingPage_Conditional_8_For_3_Template, 1, 1, "e-tabitem", 8, _forTrack0);
    i0.ɵɵelementEnd()();
    i0.ɵɵrepeaterCreate(4, SupportLandingPage_Conditional_8_For_5_Template, 1, 4, "app-operations-support", 9, i0.ɵɵrepeaterTrackByIdentity);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("selectedItem", ctx_r1.index());
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.tabs);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.contextKey());
} }
function SupportLandingPage_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 6);
    i0.ɵɵtext(1, "Platform Account access is required.");
    i0.ɵɵelementEnd();
} }
export class SupportLandingPage {
    operations = inject(OperationsAccessService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    allowed = computed(() => {
        const access = this.operations.access();
        return access.allowed && (access.can_delegate || access.is_platform_operator);
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "allowed" }] : /* istanbul ignore next */ []));
    view = signal('overview', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "view" }] : /* istanbul ignore next */ []));
    initialFilters = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "initialFilters" }] : /* istanbul ignore next */ []));
    initialCase = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "initialCase" }] : /* istanbul ignore next */ []));
    contextKey = computed(() => [JSON.stringify(this.initialFilters()) + this.view() + this.initialCase()], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "contextKey" }] : /* istanbul ignore next */ []));
    tabs = [
        { text: 'Overview', iconCss: 'bi bi-grid', key: 'overview' },
        { text: 'Platform Incidents', iconCss: 'bi bi-exclamation-triangle', key: 'platform' },
        { text: 'Channel Support', iconCss: 'bi bi-headset', key: 'channel' },
        { text: 'All Cases', iconCss: 'bi bi-list-ul', key: 'all' },
        { text: 'Reports', iconCss: 'bi bi-bar-chart', key: 'reports' },
    ];
    index = computed(() => this.tabs.findIndex(tab => tab.key === this.view()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "index" }] : /* istanbul ignore next */ []));
    constructor() {
        this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe(params => {
            const view = params.get('view') ?? 'overview';
            this.view.set(this.tabs.some(tab => tab.key === view) ? view : 'overview');
            const filters = {};
            for (const key of ['q', 'status', 'severity', 'service', 'assignee', 'sort', 'resolved_today', 'created_from', 'created_to', 'channel', 'organization', 'record', 'case_type']) {
                const value = params.get(key);
                if (value !== null)
                    filters[key] = value;
            }
            if (this.view() === 'platform')
                filters.case_type = 'listener';
            if (this.view() === 'channel')
                filters.case_type = 'channel';
            this.initialFilters.set(filters);
            this.initialCase.set(params.get('case') ?? '');
        });
    }
    select(index) {
        const tab = this.tabs[index];
        if (!tab || tab.key === this.view())
            return;
        void this.router.navigate([], { relativeTo: this.route, queryParamsHandling: 'merge', queryParams: { view: tab.key, case_type: null, case: null, channel: null } });
    }
    static ɵfac = function SupportLandingPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SupportLandingPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SupportLandingPage, selectors: [["app-support-landing"]], decls: 10, vars: 2, consts: [[1, "inside-body-content", "platform-page", "campaign-admin", "platform-support-page"], ["icon", "bi bi-headset management-module-icon", "heading", "Operations", "suffix", "Support", "sectionLabel", "Operations", "image", "/assets/management-console/near-real.webp", "subtitle", "Monitor and manage platform incidents and channel support cases.", 3, "showGuide"], [1, "terms-sections-list"], [1, "container-new"], [1, "platform-page-actions"], ["routerLink", "/dashboard", 1, "ga-back-button", "btn", "custom-btn", "lightBtn"], ["role", "alert"], [3, "selected", "selectedItem"], [3, "header"], [3, "mode", "initialFilters", "initialCase", "syncUrl"]], template: function SupportLandingPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 0);
            i0.ɵɵelement(2, "app-management-banner", 1);
            i0.ɵɵelementStart(3, "section", 2)(4, "article", 3)(5, "div", 4)(6, "a", 5);
            i0.ɵɵtext(7, "Go Back");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(8, SupportLandingPage_Conditional_8_Template, 6, 1)(9, SupportLandingPage_Conditional_9_Template, 2, 0, "p", 6);
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("showGuide", false);
            i0.ɵɵadvance(6);
            i0.ɵɵconditional(ctx.allowed() ? 8 : 9);
        } }, dependencies: [RouterLink, TabModule, i1.TabComponent, i1.TabItemDirective, i1.TabItemsDirective, AccountWorkspaceHeaderComponent, ManagementBannerComponent, SupportComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SupportLandingPage, [{
        type: Component,
        args: [{ selector: 'app-support-landing', imports: [RouterLink, TabModule, AccountWorkspaceHeaderComponent, ManagementBannerComponent, SupportComponent], template: "<app-account-workspace-header />\r\n<main class=\"inside-body-content platform-page campaign-admin platform-support-page\">\r\n  <app-management-banner icon=\"bi bi-headset management-module-icon\" heading=\"Operations\" suffix=\"Support\" sectionLabel=\"Operations\" image=\"/assets/management-console/near-real.webp\" subtitle=\"Monitor and manage platform incidents and channel support cases.\" [showGuide]=\"false\" />\r\n  <section class=\"terms-sections-list\"><article class=\"container-new\">\r\n    <div class=\"platform-page-actions\"><a routerLink=\"/dashboard\" class=\"ga-back-button btn custom-btn lightBtn\">Go Back</a></div>\r\n    @if (allowed()) {\r\n      <ejs-tab [selectedItem]=\"index()\" (selected)=\"select($event.selectedIndex)\"><e-tabitems>\r\n        @for (tab of tabs; track tab.key) { <e-tabitem [header]=\"tab\" /> }\r\n      </e-tabitems></ejs-tab>\r\n      @for (key of contextKey(); track key) {\r\n        <app-operations-support [mode]=\"view()\" [initialFilters]=\"initialFilters()\" [initialCase]=\"initialCase()\" [syncUrl]=\"true\" />\r\n      }\r\n    } @else { <p role=\"alert\">Platform Account access is required.</p> }\r\n  </article></section>\r\n</main>\r\n", styles: ["/* Shared Operations layout and scoped global styles provide page rendering. */\r\n"] }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SupportLandingPage, { className: "SupportLandingPage", filePath: "src/app/features/operations/support/support-landing.page.ts", lineNumber: 17 }); })();
