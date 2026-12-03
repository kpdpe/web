import { compareGridDates } from "../../shared/ui/grid-date-sort";
import { PLATFORM_ICONS } from "../../shared/ui/platform-icons";
import { AccountWorkspaceHeaderComponent } from "../../shared/layout/account-workspace-header.component";
import { NgClass, NgFor, NgIf } from "@angular/common";
import { Component, computed, inject, signal } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { ButtonModule, SwitchModule } from "@syncfusion/ej2-angular-buttons";
import { DropDownListModule } from "@syncfusion/ej2-angular-dropdowns";
import { GridModule, PageService, SortService, } from "@syncfusion/ej2-angular-grids";
import { ColorPickerModule, NumericTextBoxModule, TextBoxModule, } from "@syncfusion/ej2-angular-inputs";
import { AccordionModule } from "@syncfusion/ej2-angular-navigations";
import { TabSectionHeadingComponent } from "../../shared/ui/tab-section-heading/tab-section-heading.component";
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-navigations";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-inputs";
import * as i4 from "@syncfusion/ej2-angular-dropdowns";
import * as i5 from "@syncfusion/ej2-angular-grids";
const _c0 = a0 => ({ active: a0 });
const _c1 = () => ({ field: "date", direction: "Descending" });
const _c2 = a0 => [a0];
const _c3 = a0 => ({ columns: a0 });
function PostLoginModulePage_span_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 36);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.config().titleLight);
} }
function PostLoginModulePage_button_32_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 37);
    i0.ɵɵlistener("click", function PostLoginModulePage_button_32_Template_button_click_0_listener() { const tab_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.activeTab.set(tab_r3.id)); });
    i0.ɵɵelement(1, "img", 38);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const tab_r3 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction1(3, _c0, ctx_r0.activeTab() === tab_r3.id));
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", tab_r3.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(tab_r3.label);
} }
function PostLoginModulePage_div_36_p_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 54);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.config().emptyMessage, " ");
} }
function PostLoginModulePage_div_36_ng_template_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "button", 55);
    i0.ɵɵelement(1, "i", 56);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 57);
    i0.ɵɵelement(3, "i", 58);
    i0.ɵɵelementEnd();
} }
function PostLoginModulePage_div_36_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 39)(1, "div", 40)(2, "label", 41)(3, "span", 42);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "ejs-textbox", 43);
    i0.ɵɵlistener("input", function PostLoginModulePage_div_36_Template_ejs_textbox_input_5_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.searchTerm.set(ctx_r0.inputValue($event.event))); });
    i0.ɵɵelementEnd();
    i0.ɵɵelement(6, "span", 44);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "button", 45);
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(9, PostLoginModulePage_div_36_p_9_Template, 2, 1, "p", 46);
    i0.ɵɵelementStart(10, "div", 47)(11, "ejs-grid", 48, 0)(13, "e-columns");
    i0.ɵɵelement(14, "e-column", 49)(15, "e-column", 50)(16, "e-column", 51)(17, "e-column", 52);
    i0.ɵɵelementStart(18, "e-column", 53);
    i0.ɵɵtemplate(19, PostLoginModulePage_div_36_ng_template_19_Template, 4, 0, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const platformDateGrid1_r5 = i0.ɵɵreference(12);
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("Search ", ctx_r0.activeTabLabel());
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", ctx_r0.searchTerm())("showClearButton", true);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.config().addLabel, " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.filteredRows().length === 0);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("sortSettings", i0.ɵɵpureFunction1(16, _c3, i0.ɵɵpureFunction1(14, _c2, i0.ɵɵpureFunction0(13, _c1))))("dataSource", ctx_r0.filteredRows())("allowPaging", true)("allowSorting", true)("pageSettings", ctx_r0.pageSettings)("enableHover", false)("allowSelection", false);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("sortComparer", ctx_r0.compareGridDates(platformDateGrid1_r5, "date"));
} }
function PostLoginModulePage_div_37_ng_template_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtext(1, "Color");
    i0.ɵɵelementEnd();
} }
function PostLoginModulePage_div_37_ng_template_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 63)(1, "div", 64)(2, "label");
    i0.ɵɵtext(3, "Background Color");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 65);
    i0.ɵɵelement(5, "input", 66);
    i0.ɵɵelementStart(6, "span");
    i0.ɵɵtext(7, "#502488");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "p");
    i0.ɵɵtext(9, "Note: Affects the background.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "div", 64)(11, "label");
    i0.ɵɵtext(12, "Primary Color");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "div", 65);
    i0.ɵɵelement(14, "input", 67);
    i0.ɵɵelementStart(15, "span");
    i0.ɵɵtext(16, "#3AB04C");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(17, "p");
    i0.ɵɵtext(18, " Note: Affects the header and interactive elements. ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "label", 68)(20, "span");
    i0.ɵɵtext(21, "Apply branding");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(22, "ejs-switch", 69);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(22);
    i0.ɵɵproperty("checked", true);
} }
function PostLoginModulePage_div_37_ng_template_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div");
    i0.ɵɵtext(1, "Layout");
    i0.ɵɵelementEnd();
} }
function PostLoginModulePage_div_37_ng_template_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 63);
    i0.ɵɵelement(1, "ejs-dropdownlist", 70);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r0.layoutOptions);
} }
function PostLoginModulePage_div_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 59)(1, "div", 7)(2, "div", 60)(3, "ejs-accordion")(4, "e-accordionitems")(5, "e-accordionitem", 61);
    i0.ɵɵtemplate(6, PostLoginModulePage_div_37_ng_template_6_Template, 2, 0, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor)(8, PostLoginModulePage_div_37_ng_template_8_Template, 23, 1, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "e-accordionitem");
    i0.ɵɵtemplate(11, PostLoginModulePage_div_37_ng_template_11_Template, 2, 0, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor)(13, PostLoginModulePage_div_37_ng_template_13_Template, 2, 1, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(15, "div", 60)(16, "div", 62);
    i0.ɵɵelement(17, "img", 38);
    i0.ɵɵelementStart(18, "h3");
    i0.ɵɵtext(19);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "p");
    i0.ɵɵtext(21, "Preview the selected branded experience.");
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(17);
    i0.ɵɵproperty("src", ctx_r0.config().icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.fullTitle());
} }
function PostLoginModulePage_div_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 71)(1, "div", 7)(2, "div", 72)(3, "h6", 73);
    i0.ɵɵtext(4, " Download QR Code/Scan & Give ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 74)(6, "div", 75)(7, "div", 76);
    i0.ɵɵelement(8, "img", 77);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "div", 78)(10, "div")(11, "h6", 79);
    i0.ɵɵtext(12, "QR Code Download");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "p", 80);
    i0.ɵɵtext(14, " Create Scan To Donate experiences anywhere. ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(15, "button", 81);
    i0.ɵɵelement(16, "span", 82);
    i0.ɵɵtext(17, " Download QR Code ");
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵelementStart(18, "div", 72)(19, "h6", 73);
    i0.ɵɵtext(20, "HTML Blocks");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "div", 74)(22, "div", 75)(23, "div", 76);
    i0.ɵɵelement(24, "img", 83);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "div", 78)(26, "div")(27, "h6", 79);
    i0.ɵɵtext(28, "HTML Block");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "p", 80);
    i0.ɵɵtext(30, " Place on your page to iFrame the selected page. ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(31, "button", 81);
    i0.ɵɵelement(32, "span", 82);
    i0.ɵɵtext(33, " Download HTML Block ");
    i0.ɵɵelementEnd()()()()()()();
} }
const iconRoot = "/assets/management-console/";
const homeIconRoot = "/assets/home-page-configuration/";
const moduleConfigs = {
    store: {
        key: "store",
        titleStrong: "Store",
        titleLight: "Management",
        icon: `${iconRoot}store.webp`,
        guideClass: "store",
        addLabel: "Add Store",
        emptyMessage: "No stores to display.",
        tabs: [
            {
                id: "storefronts",
                label: "Storefronts",
                icon: `${iconRoot}store.webp`,
            },
            { id: "items", label: "Items", icon: `${homeIconRoot}web-intake.png` },
            { id: "inventory", label: "Inventory", icon: PLATFORM_ICONS.inventory },
            {
                id: "attributes",
                label: "Attributes",
                icon: PLATFORM_ICONS.attributes,
            },
            { id: "orders", label: "Orders", icon: PLATFORM_ICONS.orders },
            { id: "downloads", label: "Downloads", icon: PLATFORM_ICONS.downloads },
        ],
    },
    event: {
        key: "event",
        titleStrong: "Event",
        titleLight: "Management",
        icon: `${iconRoot}event.webp`,
        guideClass: "event",
        addLabel: "Add Event",
        emptyMessage: "No events to display.",
        tabs: [
            { id: "events", label: "Events", icon: PLATFORM_ICONS.events },
            {
                id: "tickets",
                label: "Ticket Types",
                icon: PLATFORM_ICONS.ticketTypes,
            },
            { id: "promo", label: "Promo Codes", icon: PLATFORM_ICONS.promoCodes },
            { id: "orders", label: "Orders", icon: PLATFORM_ICONS.orders },
            { id: "downloads", label: "Downloads", icon: PLATFORM_ICONS.downloads },
        ],
    },
    raffle: {
        key: "raffle",
        titleStrong: "Raffle",
        titleLight: "Management",
        icon: `${iconRoot}raffel.webp`,
        guideClass: "raffle",
        addLabel: "Add Raffle",
        emptyMessage: "No raffles to display.",
        tabs: [
            { id: "raffles", label: "Raffles", icon: `${iconRoot}raffel.webp` },
            { id: "prizes", label: "Prizes", icon: PLATFORM_ICONS.prizes },
            { id: "drawing", label: "Drawing", icon: PLATFORM_ICONS.drawing },
            { id: "winners", label: "Winners", icon: PLATFORM_ICONS.winners },
            { id: "downloads", label: "Downloads", icon: PLATFORM_ICONS.downloads },
        ],
    },
    auction: {
        key: "auction",
        titleStrong: "Auction",
        titleLight: "Management",
        icon: `${iconRoot}auction.webp`,
        guideClass: "auction",
        addLabel: "Add Auction",
        emptyMessage: "No auctions to display.",
        tabs: [
            { id: "auctions", label: "Auctions", icon: PLATFORM_ICONS.auctions },
            {
                id: "items",
                label: "Auction Items",
                icon: PLATFORM_ICONS.auctionItems,
            },
            { id: "bids", label: "Bids", icon: `${homeIconRoot}audience.png` },
            { id: "winners", label: "Winners", icon: PLATFORM_ICONS.winners },
            { id: "downloads", label: "Downloads", icon: PLATFORM_ICONS.downloads },
        ],
    },
    class: {
        key: "class",
        titleStrong: "Class",
        titleLight: "Management",
        icon: `${iconRoot}time-management.png`,
        guideClass: "class",
        addLabel: "Add Class",
        emptyMessage: "No classes to display.",
        tabs: [
            { id: "classes", label: "Classes", icon: PLATFORM_ICONS.classes },
            {
                id: "enrollment",
                label: "Enrollment",
                icon: PLATFORM_ICONS.enrollment,
            },
            { id: "orders", label: "Orders", icon: PLATFORM_ICONS.orders },
            {
                id: "providers",
                label: "Service Providers",
                icon: PLATFORM_ICONS.serviceProviders,
            },
            { id: "downloads", label: "Downloads", icon: PLATFORM_ICONS.downloads },
        ],
    },
    reports: {
        key: "reports",
        titleStrong: "Reporting",
        titleLight: "",
        icon: `${iconRoot}near-real.webp`,
        guideClass: "reports",
        addLabel: "Run Report",
        emptyMessage: "No report rows to display.",
        tabs: [
            { id: "summary", label: "Summary", icon: `${iconRoot}near-real.webp` },
            {
                id: "campaigns",
                label: "Campaign Summary",
                icon: PLATFORM_ICONS.campaignSummary,
            },
            {
                id: "donors",
                label: "Donor Summary",
                icon: PLATFORM_ICONS.donorSummary,
            },
            {
                id: "newdonors",
                label: "New Donor List",
                icon: PLATFORM_ICONS.newDonorList,
            },
        ],
    },
    staffmember: {
        key: "staffmember",
        titleStrong: "Staff Member",
        titleLight: "Management",
        icon: `${iconRoot}staff-member.webp`,
        guideClass: "staff",
        addLabel: "Add Staff Member",
        emptyMessage: "No staff members to display.",
        tabs: [
            {
                id: "staff",
                label: "Staff Members",
                icon: `${iconRoot}staff-member.webp`,
            },
            {
                id: "roles",
                label: "Access Privileges",
                icon: `${homeIconRoot}audience.png`,
            },
        ],
    },
    crm: {
        key: "crm",
        titleStrong: "CRM",
        titleLight: "",
        icon: `${iconRoot}crm.webp`,
        guideClass: "crm",
        addLabel: "Add Contact",
        emptyMessage: "No CRM records to display.",
        tabs: [
            {
                id: "email-marketing",
                label: "Email Marketing",
                icon: PLATFORM_ICONS.emailMarketing,
            },
            { id: "contacts", label: "Contacts", icon: PLATFORM_ICONS.contacts },
            {
                id: "pledges",
                label: "Pledge Donations",
                icon: `${homeIconRoot}web-intake.png`,
            },
            {
                id: "templates",
                label: "Templates",
                icon: `${homeIconRoot}images.png`,
            },
        ],
    },
    community: {
        key: "community",
        titleStrong: "Community",
        titleLight: "",
        icon: `${iconRoot}community-team.webp`,
        guideClass: "community",
        addLabel: "Add Community",
        emptyMessage: "No community records to display.",
        tabs: [
            {
                id: "community",
                label: "Community",
                icon: `${iconRoot}community-team.webp`,
            },
            { id: "members", label: "Members", icon: PLATFORM_ICONS.members },
            { id: "spotlight", label: "Spotlight", icon: PLATFORM_ICONS.spotlight },
            {
                id: "videos",
                label: "Videos",
                icon: `${homeIconRoot}videos-media.png`,
            },
            { id: "images", label: "Images", icon: `${homeIconRoot}images.png` },
        ],
    },
    personalization: {
        key: "personalization",
        titleStrong: "Personalization",
        titleLight: "",
        icon: `${iconRoot}painting.webp`,
        guideClass: "personalization",
        addLabel: "Save Theme",
        emptyMessage: "No personalization records to display.",
        tabs: [
            {
                id: "home",
                label: "Home Page Personalization",
                icon: `${iconRoot}painting.webp`,
            },
            {
                id: "theme",
                label: "Theme Settings",
                icon: `${homeIconRoot}audience.png`,
            },
        ],
    },
    operations: {
        key: "operations",
        titleStrong: "Operations",
        titleLight: "",
        icon: `${iconRoot}operational-system.webp`,
        guideClass: "operations",
        addLabel: "Add Task",
        emptyMessage: "No operations records to display.",
        tabs: [
            {
                id: "tasks",
                label: "Operations",
                icon: `${iconRoot}operational-system.webp`,
            },
            {
                id: "configuration",
                label: "Configuration",
                icon: `${homeIconRoot}audience.png`,
            },
        ],
    },
};
export class PostLoginModulePage {
    compareGridDates = compareGridDates;
    route = inject(ActivatedRoute);
    pageSettings = { pageSize: 20, pageSizes: [20, 50, 100] };
    layoutOptions = ["Default", "Compact", "Expanded"];
    searchTerm = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "searchTerm" }] : /* istanbul ignore next */ []));
    config = computed(() => {
        const key = String(this.route.snapshot.data["moduleKey"] ?? "store");
        return moduleConfigs[key] ?? moduleConfigs.store;
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "config" }] : /* istanbul ignore next */ []));
    activeTab = signal(this.config().tabs[0]?.id ?? "items", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
    rows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rows" }] : /* istanbul ignore next */ []));
    fullTitle = computed(() => `${this.config().titleStrong}${this.config().titleLight ? ` ${this.config().titleLight}` : ""}`, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "fullTitle" }] : /* istanbul ignore next */ []));
    filteredRows = computed(() => filterRows(this.rows(), this.searchTerm()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "filteredRows" }] : /* istanbul ignore next */ []));
    activeTabLabel = computed(() => this.config().tabs.find((tab) => tab.id === this.activeTab())?.label ??
        this.fullTitle(), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTabLabel" }] : /* istanbul ignore next */ []));
    inputValue(event) {
        return event.target instanceof HTMLInputElement ? event.target.value : "";
    }
    static ɵfac = function PostLoginModulePage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || PostLoginModulePage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: PostLoginModulePage, selectors: [["app-post-login-module-page"]], features: [i0.ɵɵProvidersFeature([PageService, SortService])], decls: 39, vars: 9, consts: [["platformDateGrid1", ""], ["template", ""], ["header", ""], ["content", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "post-login-module-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-6", "col-md-6", "col-sm-6", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], ["class", "light-text", 4, "ngIf"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["alt", "", 1, "img-fluid", "topFeatures-icon-images", "w-100", "module-guide-image", 3, "src"], [1, "learnmoreBtn", "platform-guide-trigger"], ["aria-hidden", "true", 1, "web-guide-camera"], [1, "terms-sections-list"], [1, "container-new"], [1, "action-buttons-top-table", "web-campaign-actions"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/dashboard", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3"], [1, "campaign-edit-grid"], ["aria-label", "Module sections", 1, "accounts-tabs"], ["ejs-button", "", "type", "button", "class", "web-campaign-menu-item", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "campaign-edit-content"], [3, "title"], [1, "profile-settings", "web-campaign-tab-panel"], ["class", "tabel-data table-preview-box section-tab-block", 4, "ngIf"], ["class", "tabel-data table-preview-box web-module-settings-panel", 4, "ngIf"], ["class", "tabel-data table-preview-box web-downloads-panel", 4, "ngIf"], [1, "light-text"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "click", "ngClass"], ["alt", "", 3, "src"], [1, "tabel-data", "table-preview-box", "section-tab-block"], [1, "table-top-btns", "d-flex", "justify-content-between", "flex-wrap"], [1, "campaign-search", "web-search-box", "mb-3"], [1, "sr-only"], ["type", "text", "placeholder", "Search...", 3, "input", "value", "showClearButton"], ["aria-hidden", "true"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3"], ["class", "post-login-empty-message", 4, "ngIf"], [1, "table-responsive"], [1, "table", "table-striped", "table-bordered", "home-config-web-table-grid", 3, "sortSettings", "dataSource", "allowPaging", "allowSorting", "pageSettings", "enableHover", "allowSelection"], ["field", "name", "headerText", "Name", "width", "150", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "description", "headerText", "Description", "width", "180", "clipMode", "EllipsisWithTooltip", "textAlign", "Left", "headerTextAlign", "Left"], ["field", "date", "headerText", "Date Time", "width", "120", "textAlign", "Left", "headerTextAlign", "Left", 3, "sortComparer"], ["field", "status", "headerText", "Status", "width", "110", "textAlign", "Left", "headerTextAlign", "Left"], ["headerText", "Action", "width", "120", "textAlign", "Center", "headerTextAlign", "Center"], [1, "post-login-empty-message"], ["ejs-button", "", "type", "button", "title", "Edit", 1, "btn", "btn-apply", "editbtn", "p-0"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "title", "Delete", 1, "btn", "btn-apply", "deleteBtnList", "btn-trash-action", "p-0", "m-1"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], [1, "tabel-data", "table-preview-box", "web-module-settings-panel"], [1, "col-lg-6", "col-md-12", "col-sm-12", "col-12"], ["expanded", "true"], [1, "post-login-preview-card"], [1, "home-config-accordion-content"], [1, "home-config-color-setting"], [1, "home-config-color-field"], ["ejs-colorpicker", "", "type", "color", "value", "#502488", "mode", "Palette"], ["ejs-colorpicker", "", "type", "color", "value", "#3AB04C", "mode", "Palette"], [1, "home-config-checkline"], [3, "checked"], ["placeholder", "Select layout", 3, "dataSource"], [1, "tabel-data", "table-preview-box", "web-downloads-panel"], [1, "col-lg-6", "col-md-12", "col-sm-12", "col-12", "mb-4", "p-0"], [1, "titlecard-donation", "text-center"], [1, "report-card-donation", "mt-4"], [1, "card-donation-box", "p-0", "grid-card-blog"], [1, "img-posters", "position-relative", "w-100"], ["src", "/assets/home-page-configuration/download-qr-code.png", "alt", "QR Code Download", 1, "carddonationImage"], [1, "downloadinfo_content"], [1, "titlecard-donation"], [1, "money-text-para", "mb-0"], ["ejs-button", "", "type", "button", 1, "btn", "dwn-btns"], ["aria-hidden", "true", 1, "download-arrow"], ["src", "/assets/home-page-configuration/donwload-html.png", "alt", "HTML Block", 1, "carddonationImage"]], template: function PostLoginModulePage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 4)(2, "section", 5)(3, "article", 6)(4, "div", 7)(5, "div", 8)(6, "div", 9)(7, "h1", 10);
            i0.ɵɵtext(8);
            i0.ɵɵtemplate(9, PostLoginModulePage_span_9_Template, 2, 1, "span", 11);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "nav", 12)(11, "ol", 13)(12, "li", 14)(13, "a", 15);
            i0.ɵɵtext(14, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(15, "li", 16);
            i0.ɵɵtext(16);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(17, "div", 8)(18, "div", 17)(19, "div", 18);
            i0.ɵɵelement(20, "img", 19);
            i0.ɵɵelementStart(21, "span", 20);
            i0.ɵɵelement(22, "span", 21);
            i0.ɵɵtext(23, " Guide Me");
            i0.ɵɵelementEnd()()()()()()();
            i0.ɵɵelementStart(24, "section", 22)(25, "article", 23)(26, "div", 24)(27, "div", 25)(28, "a", 26);
            i0.ɵɵtext(29, "Go Back");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(30, "div", 27)(31, "aside", 28);
            i0.ɵɵtemplate(32, PostLoginModulePage_button_32_Template, 4, 5, "button", 29);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(33, "section", 30);
            i0.ɵɵelement(34, "app-tab-section-heading", 31);
            i0.ɵɵelementStart(35, "section", 32);
            i0.ɵɵtemplate(36, PostLoginModulePage_div_36_Template, 21, 18, "div", 33)(37, PostLoginModulePage_div_37_Template, 22, 2, "div", 34)(38, PostLoginModulePage_div_38_Template, 34, 0, "div", 35);
            i0.ɵɵelementEnd()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", ctx.config().titleStrong, " ");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.config().titleLight);
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate1(" ", ctx.fullTitle(), " ");
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("src", ctx.config().icon, i0.ɵɵsanitizeUrl);
            i0.ɵɵadvance(12);
            i0.ɵɵproperty("ngForOf", ctx.config().tabs);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("title", ctx.activeTabLabel());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.activeTab() !== "downloads" && ctx.activeTab() !== "theme");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "theme");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "downloads");
        } }, dependencies: [AccountWorkspaceHeaderComponent,
            AccordionModule, i1.AccordionComponent, i1.AccordionItemDirective, i1.AccordionItemsDirective, ButtonModule, i2.ButtonComponent, ColorPickerModule, i3.ColorPickerComponent, DropDownListModule, i4.DropDownListComponent, GridModule, i5.GridComponent, i5.ColumnDirective, i5.ColumnsDirective, i5.AggregateColumnDirective, i5.AggregateColumnsDirective, NgClass,
            NgFor,
            NgIf,
            NumericTextBoxModule,
            RouterLink,
            SwitchModule, i2.SwitchComponent, TabSectionHeadingComponent,
            TextBoxModule, i3.TextBoxComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PostLoginModulePage, [{
        type: Component,
        args: [{ selector: "app-post-login-module-page", imports: [
                    AccountWorkspaceHeaderComponent,
                    AccordionModule,
                    ButtonModule,
                    ColorPickerModule,
                    DropDownListModule,
                    GridModule,
                    NgClass,
                    NgFor,
                    NgIf,
                    NumericTextBoxModule,
                    RouterLink,
                    SwitchModule,
                    TabSectionHeadingComponent,
                    TextBoxModule,
                ], providers: [PageService, SortService], template: "<app-account-workspace-header />\n\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page post-login-module-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              {{ config().titleStrong }}\n              <span class=\"light-text\" *ngIf=\"config().titleLight\"\n                >{{ config().titleLight }}</span\n              >\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/dashboard\">Management Console</a>\n                </li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  {{ fullTitle() }}\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-6 col-md-6 col-sm-6 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div\n              class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\"\n            >\n              <img\n                [src]=\"config().icon\"\n                alt=\"\"\n                class=\"img-fluid topFeatures-icon-images w-100 module-guide-image\"\n              />\n              <span class=\"learnmoreBtn platform-guide-trigger\"><span class=\"web-guide-camera\" aria-hidden=\"true\"></span> Guide Me</span>\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list\">\n    <article class=\"container-new\">\n      <div class=\"action-buttons-top-table web-campaign-actions\">\n        <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n          <a\n            ejs-button\n            routerLink=\"/dashboard\"\n            class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3\"\n            >Go Back</a\n          >\n        </div>\n      </div>\n\n      <div class=\"campaign-edit-grid\">\n        <aside class=\"accounts-tabs\" aria-label=\"Module sections\">\n          <button\n            ejs-button\n            *ngFor=\"let tab of config().tabs\"\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [ngClass]=\"{ active: activeTab() === tab.id }\"\n            (click)=\"activeTab.set(tab.id)\"\n          >\n            <img [src]=\"tab.icon\" alt=\"\" />\n            <span>{{ tab.label }}</span>\n          </button>\n        </aside>\n\n        <section class=\"campaign-edit-content\">\n          <app-tab-section-heading [title]=\"activeTabLabel()\" />\n          <section class=\"profile-settings web-campaign-tab-panel\">\n            <div\n              class=\"tabel-data table-preview-box section-tab-block\"\n              *ngIf=\"activeTab() !== 'downloads' && activeTab() !== 'theme'\"\n            >\n              <div\n                class=\"table-top-btns d-flex justify-content-between flex-wrap\"\n              >\n                <label class=\"campaign-search web-search-box mb-3\">\n                  <span class=\"sr-only\">Search {{ activeTabLabel() }}</span>\n                  <ejs-textbox\n                    type=\"text\"\n                    placeholder=\"Search...\"\n                    [value]=\"searchTerm()\"\n                    (input)=\"searchTerm.set(inputValue($any($event.event)))\"\n                    [showClearButton]=\"true\"\n                  ></ejs-textbox>\n                  <span aria-hidden=\"true\"></span>\n                </label>\n                <button\n                  ejs-button\n                  type=\"button\"\n                  class=\"btn custom-btn addstoreBtn py-2 mb-3\"\n                >\n                  {{ config().addLabel }}\n                </button>\n              </div>\n\n              <p\n                class=\"post-login-empty-message\"\n                *ngIf=\"filteredRows().length === 0\"\n              >\n                {{ config().emptyMessage }}\n              </p>\n              <div class=\"table-responsive\">\n                <ejs-grid #platformDateGrid1\n                  [sortSettings]=\"{ columns: [{ field: 'date', direction: 'Descending' }] }\"\n                  class=\"table table-striped table-bordered home-config-web-table-grid\"\n                  [dataSource]=\"filteredRows()\"\n                  [allowPaging]=\"true\"\n                  [allowSorting]=\"true\"\n                  [pageSettings]=\"pageSettings\"\n                  [enableHover]=\"false\"\n                  [allowSelection]=\"false\"\n                >\n                  <e-columns>\n                    <e-column\n                      field=\"name\"\n                      headerText=\"Name\"\n                      width=\"150\"\n                      clipMode=\"EllipsisWithTooltip\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                    ></e-column>\n                    <e-column\n                      field=\"description\"\n                      headerText=\"Description\"\n                      width=\"180\"\n                      clipMode=\"EllipsisWithTooltip\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                    ></e-column>\n                    <e-column\n                      [sortComparer]=\"compareGridDates(platformDateGrid1, 'date')\"\n                      field=\"date\"\n                      headerText=\"Date Time\"\n                      width=\"120\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                    ></e-column>\n                    <e-column\n                      field=\"status\"\n                      headerText=\"Status\"\n                      width=\"110\"\n                      textAlign=\"Left\"\n                      headerTextAlign=\"Left\"\n                    ></e-column>\n                    <e-column\n                      headerText=\"Action\"\n                      width=\"120\"\n                      textAlign=\"Center\"\n                      headerTextAlign=\"Center\"\n                    >\n                      <ng-template #template>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn btn-apply editbtn p-0\"\n                          title=\"Edit\"\n                        >\n                          <i class=\"bi bi-pencil-square\" aria-hidden=\"true\"></i>\n                        </button>\n                        <button\n                          ejs-button\n                          type=\"button\"\n                          class=\"btn btn-apply deleteBtnList btn-trash-action p-0 m-1\"\n                          title=\"Delete\"\n                        >\n                          <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                        </button>\n                      </ng-template>\n                    </e-column>\n                  </e-columns>\n                </ejs-grid>\n              </div>\n            </div>\n\n            <div\n              class=\"tabel-data table-preview-box web-module-settings-panel\"\n              *ngIf=\"activeTab() === 'theme'\"\n            >\n              <div class=\"row\">\n                <div class=\"col-lg-6 col-md-12 col-sm-12 col-12\">\n                  <ejs-accordion>\n                    <e-accordionitems>\n                      <e-accordionitem expanded=\"true\">\n                        <ng-template #header><div>Color</div></ng-template>\n                        <ng-template #content>\n                          <div class=\"home-config-accordion-content\">\n                            <div class=\"home-config-color-setting\">\n                              <label>Background Color</label>\n                              <div class=\"home-config-color-field\">\n                                <input\n                                  ejs-colorpicker\n                                  type=\"color\"\n                                  value=\"#502488\"\n                                  mode=\"Palette\"\n                                /><span>#502488</span>\n                              </div>\n                              <p>Note: Affects the background.</p>\n                            </div>\n                            <div class=\"home-config-color-setting\">\n                              <label>Primary Color</label>\n                              <div class=\"home-config-color-field\">\n                                <input\n                                  ejs-colorpicker\n                                  type=\"color\"\n                                  value=\"#3AB04C\"\n                                  mode=\"Palette\"\n                                /><span>#3AB04C</span>\n                              </div>\n                              <p>\n                                Note: Affects the header and interactive\n                                elements.\n                              </p>\n                            </div>\n                            <label class=\"home-config-checkline\"\n                              ><span>Apply branding</span\n                              ><ejs-switch [checked]=\"true\"></ejs-switch\n                            ></label>\n                          </div>\n                        </ng-template>\n                      </e-accordionitem>\n                      <e-accordionitem\n                        ><ng-template #header><div>Layout</div></ng-template\n                        ><ng-template #content\n                          ><div class=\"home-config-accordion-content\">\n                            <ejs-dropdownlist\n                              [dataSource]=\"layoutOptions\"\n                              placeholder=\"Select layout\"\n                            ></ejs-dropdownlist></div></ng-template\n                      ></e-accordionitem>\n                    </e-accordionitems>\n                  </ejs-accordion>\n                </div>\n                <div class=\"col-lg-6 col-md-12 col-sm-12 col-12\">\n                  <div class=\"post-login-preview-card\">\n                    <img [src]=\"config().icon\" alt=\"\" />\n                    <h3>{{ fullTitle() }}</h3>\n                    <p>Preview the selected branded experience.</p>\n                  </div>\n                </div>\n              </div>\n            </div>\n\n            <div\n              class=\"tabel-data table-preview-box web-downloads-panel\"\n              *ngIf=\"activeTab() === 'downloads'\"\n            >\n              <div class=\"row\">\n                <div class=\"col-lg-6 col-md-12 col-sm-12 col-12 mb-4 p-0\">\n                  <h6 class=\"titlecard-donation text-center\">\n                    Download QR Code/Scan &amp; Give\n                  </h6>\n                  <div class=\"report-card-donation mt-4\">\n                    <div class=\"card-donation-box p-0 grid-card-blog\">\n                      <div class=\"img-posters position-relative w-100\">\n                        <img\n                          src=\"/assets/home-page-configuration/download-qr-code.png\"\n                          alt=\"QR Code Download\"\n                          class=\"carddonationImage\"\n                        />\n                      </div>\n                      <div class=\"downloadinfo_content\">\n                        <div>\n                          <h6 class=\"titlecard-donation\">QR Code Download</h6>\n                          <p class=\"money-text-para mb-0\">\n                            Create Scan To Donate experiences anywhere.\n                          </p>\n                        </div>\n                        <button ejs-button type=\"button\" class=\"btn dwn-btns\">\n                          <span\n                            class=\"download-arrow\"\n                            aria-hidden=\"true\"\n                          ></span>\n                          Download QR Code\n                        </button>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n                <div class=\"col-lg-6 col-md-12 col-sm-12 col-12 mb-4 p-0\">\n                  <h6 class=\"titlecard-donation text-center\">HTML Blocks</h6>\n                  <div class=\"report-card-donation mt-4\">\n                    <div class=\"card-donation-box p-0 grid-card-blog\">\n                      <div class=\"img-posters position-relative w-100\">\n                        <img\n                          src=\"/assets/home-page-configuration/donwload-html.png\"\n                          alt=\"HTML Block\"\n                          class=\"carddonationImage\"\n                        />\n                      </div>\n                      <div class=\"downloadinfo_content\">\n                        <div>\n                          <h6 class=\"titlecard-donation\">HTML Block</h6>\n                          <p class=\"money-text-para mb-0\">\n                            Place on your page to iFrame the selected page.\n                          </p>\n                        </div>\n                        <button ejs-button type=\"button\" class=\"btn dwn-btns\">\n                          <span\n                            class=\"download-arrow\"\n                            aria-hidden=\"true\"\n                          ></span>\n                          Download HTML Block\n                        </button>\n                      </div>\n                    </div>\n                  </div>\n                </div>\n              </div>\n            </div>\n          </section>\n        </section>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(PostLoginModulePage, { className: "PostLoginModulePage", filePath: "src/app/features/post-login-module/post-login-module.page.ts", lineNumber: 333 }); })();
function filterRows(rows, term) {
    const normalized = term.trim().toLowerCase();
    if (!normalized) {
        return rows;
    }
    return rows.filter((row) => Object.values(row).some((value) => value.toLowerCase().includes(normalized)));
}
