import { CrmGuideComponent } from "./crm-guide.component";
import { compareGridDates } from "../../shared/ui/grid-date-sort";
import { PLATFORM_ICONS } from "../../shared/ui/platform-icons";
import { organizationIdFor } from "../../core/auth/auth-session.service";
import { AccountWorkspaceHeaderComponent } from "../../shared/layout/account-workspace-header.component";
import { confirmAction } from "../../shared/ui/confirm-action";
import { TextBoxModule } from "@syncfusion/ej2-angular-inputs";
import { NgFor, NgIf } from "@angular/common";
import { Component, ViewChild, computed, inject, signal, } from "@angular/core";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { ButtonModule } from "@syncfusion/ej2-angular-buttons";
import { GridModule, PageService, SearchService, SortService, } from "@syncfusion/ej2-angular-grids";
import { AuthSessionService } from "../../core/auth/auth-session.service";
import { CrmService, arrayFromApi, crmId } from "./crm.service";
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-inputs";
import * as i2 from "@syncfusion/ej2-angular-buttons";
import * as i3 from "@syncfusion/ej2-angular-grids";
const _c0 = ["grid"];
const _c1 = a0 => ["/crm/contacts", a0, "text-messages"];
function CrmContactActivityPage_button_39_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 49);
    i0.ɵɵlistener("click", function CrmContactActivityPage_button_39_Template_button_click_0_listener() { const item_r2 = i0.ɵɵrestoreView(_r1).$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.go(item_r2.id)); });
    i0.ɵɵelement(1, "img", 50);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("active", ctx_r2.activityType() === item_r2.id);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", item_r2.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r2.label);
} }
function CrmContactActivityPage_button_54_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 51);
    i0.ɵɵlistener("click", function CrmContactActivityPage_button_54_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r4); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.addRecord()); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r2.addLabel(), " ");
} }
function CrmContactActivityPage_p_55_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 52);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("error", ctx_r2.statusType() === "error");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r2.statusMessage(), " ");
} }
function CrmContactActivityPage_e_column_60_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "e-column", 53);
} if (rf & 2) {
    const column_r5 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext();
    const grid_r6 = i0.ɵɵreference(58);
    i0.ɵɵproperty("field", column_r5.field)("headerText", column_r5.header)("width", column_r5.width)("textAlign", column_r5.type === "number" ? "Right" : "Left")("headerTextAlign", column_r5.type === "number" ? "Right" : "Left")("sortComparer", column_r5.type === "dateTime" ? ctx_r2.compareGridDates(grid_r6, column_r5.field) : undefined)("type", column_r5.type)("format", column_r5.format);
} }
function CrmContactActivityPage_ng_template_62_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 58);
    i0.ɵɵlistener("click", function CrmContactActivityPage_ng_template_62_button_1_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r7); const data_r8 = i0.ɵɵnextContext().$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.editRecord(data_r8)); });
    i0.ɵɵelement(1, "i", 59);
    i0.ɵɵelementEnd();
} }
function CrmContactActivityPage_ng_template_62_button_2_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 60);
    i0.ɵɵlistener("click", function CrmContactActivityPage_ng_template_62_button_2_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r9); const data_r8 = i0.ɵɵnextContext().$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.openPayments(data_r8)); });
    i0.ɵɵelement(1, "span", 61);
    i0.ɵɵelementEnd();
} }
function CrmContactActivityPage_ng_template_62_button_3_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 62);
    i0.ɵɵlistener("click", function CrmContactActivityPage_ng_template_62_button_3_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r10); const data_r8 = i0.ɵɵnextContext().$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.deleteRecord(data_r8)); });
    i0.ɵɵelement(1, "i", 63);
    i0.ɵɵelementEnd();
} }
function CrmContactActivityPage_ng_template_62_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 54);
    i0.ɵɵtemplate(1, CrmContactActivityPage_ng_template_62_button_1_Template, 2, 0, "button", 55)(2, CrmContactActivityPage_ng_template_62_button_2_Template, 2, 0, "button", 56)(3, CrmContactActivityPage_ng_template_62_button_3_Template, 2, 0, "button", 57);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r2.canEdit());
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r2.activityType() === "pledges");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r2.canEdit());
} }
export class CrmContactActivityPage {
    compareGridDates = compareGridDates;
    defaultDateSort = computed(() => {
        const dateField = {
            groups: "",
            notes: "create_date",
            documents: "last_update",
            pledges: "due_date",
            payments: "date",
        }[this.activityType()];
        return {
            columns: dateField
                ? [{ field: dateField, direction: "Descending" }]
                : [],
        };
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "defaultDateSort" }] : /* istanbul ignore next */ []));
    grid;
    sessions = inject(AuthSessionService);
    route = inject(ActivatedRoute);
    router = inject(Router);
    crm = inject(CrmService);
    activityType = signal("notes", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activityType" }] : /* istanbul ignore next */ []));
    rows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rows" }] : /* istanbul ignore next */ []));
    statusMessage = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal("info", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    pageSettings = { pageSize: 20, pageSizes: [10, 20, 50] };
    menu = [
        {
            id: "groups",
            label: "Contact Groups",
            icon: PLATFORM_ICONS.contactGroups,
        },
        {
            id: "notes",
            label: "Contact Notes",
            icon: PLATFORM_ICONS.contactNotes,
        },
        {
            id: "pledges",
            label: "Contact Pledges",
            icon: PLATFORM_ICONS.contactPledges,
        },
        {
            id: "documents",
            label: "Contact Documents",
            icon: PLATFORM_ICONS.contactDocuments,
        },
    ];
    ngOnInit() {
        const type = this.route.snapshot.data["activityType"];
        if (isActivityType(type))
            this.activityType.set(type);
        this.load();
    }
    title() {
        return {
            groups: "Contact Groups",
            notes: "Contact Notes",
            pledges: "Contact Pledges",
            documents: "Contact Documents",
            payments: "Pledge Donation History",
        }[this.activityType()];
    }
    columns() {
        switch (this.activityType()) {
            case "groups":
                return [
                    { field: "name", header: "Name", width: "180" },
                    { field: "description", header: "Description", width: "240" },
                    { field: "group_type", header: "Type", width: "120" },
                ];
            case "pledges":
                return [
                    { field: "campaign_name", header: "Campaign", width: "190" },
                    {
                        field: "pledge_amount",
                        header: "Pledge Amount",
                        width: "130",
                        type: "number",
                        format: "C2",
                    },
                    {
                        field: "donation_amount",
                        header: "Donation Received",
                        width: "150",
                        type: "number",
                        format: "C2",
                    },
                    {
                        field: "due_date",
                        header: "Due Date",
                        width: "130",
                        type: "dateTime",
                        format: "MM/dd/yyyy",
                    },
                ];
            case "documents":
                return [
                    { field: "name", header: "Name", width: "190" },
                    { field: "description", header: "Description", width: "250" },
                    {
                        field: "create_date",
                        header: "Created",
                        width: "140",
                        type: "dateTime",
                        format: "MM/dd/yyyy hh:mm a",
                    },
                    {
                        field: "last_update",
                        header: "Modified",
                        width: "140",
                        type: "dateTime",
                        format: "MM/dd/yyyy hh:mm a",
                    },
                ];
            case "payments":
                return [
                    {
                        field: "date",
                        header: "Date",
                        width: "140",
                        type: "dateTime",
                        format: "MM/dd/yyyy",
                    },
                    {
                        field: "amount",
                        header: "Pledge Amount",
                        width: "140",
                        type: "number",
                        format: "C2",
                    },
                    {
                        field: "donation_amount",
                        header: "Donation Amount",
                        width: "150",
                        type: "number",
                        format: "C2",
                    },
                    { field: "status", header: "Status", width: "130" },
                ];
            default:
                return [
                    { field: "title", header: "Title", width: "190" },
                    { field: "note", header: "Note", width: "300" },
                    {
                        field: "create_date",
                        header: "Created",
                        width: "150",
                        type: "dateTime",
                        format: "MM/dd/yyyy hh:mm a",
                    },
                ];
        }
    }
    addLabel() {
        return {
            groups: "Assign Group",
            notes: "Add Note",
            pledges: "Add Pledge",
            documents: "Add Document",
            payments: "Add Donation",
        }[this.activityType()];
    }
    canAdd() {
        return this.activityType() !== "groups";
    }
    canEdit() {
        return (this.activityType() !== "groups" && this.activityType() !== "payments");
    }
    search(event) {
        const value = event.target instanceof HTMLInputElement ? event.target.value : "";
        this.grid?.search(value);
    }
    go(type) {
        const contactId = this.contactId();
        const slug = type === "groups"
            ? "contact-groups"
            : type === "notes"
                ? "contact-notes"
                : type === "pledges"
                    ? "contact-pledges"
                    : "contact-documents";
        void this.router.navigate(["/crm/contacts", contactId, slug]);
    }
    addRecord() {
        const contactId = this.contactId();
        const type = this.activityType();
        const route = type === "notes"
            ? ["/crm/contacts", contactId, "contact-note", "add"]
            : type === "pledges"
                ? ["/crm/contacts", contactId, "contact-pledge", "add"]
                : type === "documents"
                    ? ["/crm/contacts", contactId, "contact-document", "add"]
                    : type === "payments"
                        ? [
                            "/crm/contacts",
                            contactId,
                            "contact-pledge",
                            "donate",
                            this.pledgeId(),
                            "pledge-donation",
                            "add",
                        ]
                        : ["/crm/contacts", contactId, "contact-groups"];
        void this.router.navigate(route);
    }
    editRecord(row) {
        const contactId = this.contactId();
        const type = this.activityType();
        const id = crmId(row, "donor_contact_note_id", "donor_pledge_id", "donor_contact_document_id", "id");
        if (!id)
            return this.setStatus("error", "Record id is missing.");
        const route = type === "notes"
            ? ["/crm/contacts", contactId, "contact-note", "edit", id]
            : type === "pledges"
                ? ["/crm/contacts", contactId, "contact-pledge", "edit", id]
                : type === "documents"
                    ? ["/crm/contacts", contactId, "contact-document", "edit", id]
                    : [];
        if (route.length)
            void this.router.navigate(route);
    }
    openPayments(row) {
        const pledgeId = crmId(row, "donor_pledge_id", "pledge_id", "id");
        if (pledgeId)
            void this.router.navigate([
                "/crm/contacts",
                this.contactId(),
                "contact-pledge",
                "donate",
                pledgeId,
            ]);
    }
    async deleteRecord(row) {
        if (!(await confirmAction("Delete this CRM record?")))
            return;
        const orgId = this.organizationId();
        const contactId = this.contactId();
        const type = this.activityType();
        const id = crmId(row, "donor_contact_note_id", "donor_pledge_id", "donor_contact_document_id", "id");
        if (!orgId || !contactId || !id)
            return this.setStatus("error", "Record id is missing.");
        const request = type === "notes"
            ? this.crm.deleteNote(orgId, contactId, id)
            : type === "pledges"
                ? this.crm.deletePledge(orgId, contactId, id)
                : type === "documents"
                    ? this.crm.deleteDocument(orgId, contactId, id)
                    : null;
        if (!request)
            return;
        request.subscribe({
            next: () => {
                this.setStatus("info", "Record deleted successfully.");
                this.load();
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to delete CRM record.")),
        });
    }
    load() {
        const orgId = this.organizationId();
        const contactId = this.contactId();
        const pledgeId = this.pledgeId();
        if (!orgId || !contactId)
            return this.setStatus("error", "No organization or contact context is available.");
        this.setStatus("info", "Loading CRM records...");
        const type = this.activityType();
        const request = type === "groups"
            ? this.crm.getContactGroups(orgId, contactId)
            : type === "notes"
                ? this.crm.getNotes(orgId, contactId)
                : type === "pledges"
                    ? this.crm.getPledges(orgId, contactId)
                    : type === "documents"
                        ? this.crm.getDocuments(orgId, contactId)
                        : this.crm.getPledgePayments(orgId, contactId, pledgeId);
        request.subscribe({
            next: (response) => {
                const rows = arrayFromApi(response, "groups", "notes", "pledges", "documents", "payments", "crm_contact_notes", "crm_contact_pledges", "crm_contact_documents");
                this.rows.set(rows);
                this.setStatus("info", rows.length ? "" : "No records to display.");
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to load CRM records.")),
        });
    }
    organizationId() {
        const session = this.sessions.session();
        return stringValue(organizationIdFor(session));
    }
    contactId() {
        return this.route.snapshot.paramMap.get("contact_id") ?? "";
    }
    pledgeId() {
        return this.route.snapshot.paramMap.get("donor_pledge_id") ?? "";
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    static ɵfac = function CrmContactActivityPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CrmContactActivityPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CrmContactActivityPage, selectors: [["app-crm-contact-activity-page"]], viewQuery: function CrmContactActivityPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.grid = _t.first);
        } }, features: [i0.ɵɵProvidersFeature([PageService, SearchService, SortService])], decls: 64, vars: 19, consts: [["grid", ""], ["template", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "crm-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-8", "col-md-8", "col-sm-8", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/crm/contacts"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "col-lg-4", "col-md-4", "col-sm-4", "col-12", "align-self-center"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-crm.png", "alt", "", 1, "img-fluid", "topFeatures-icon-images", "w-100", "crm-guide-image"], [3, "topic"], [1, "terms-sections-list", "web-campaign-list-section"], [1, "container-new"], [1, "data-entries-store-lists"], [1, "action-buttons-top-table"], [1, "table-top-btns", "d-flex", "justify-content-end", "flex-wrap"], ["ejs-button", "", "routerLink", "/crm/contacts", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", "me-lg-3", "me-md-3", "me-sm-3", "me-0", "mb-3"], ["ejs-button", "", "routerLink", "/home", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "mb-3"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs"], ["aria-label", "Contact sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "crm-sidebar"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", "class", "web-campaign-menu-item", 3, "active", "click", 4, "ngFor", "ngForOf"], ["ejs-button", "", 1, "web-campaign-menu-item", 3, "routerLink"], ["aria-hidden", "true", 1, "bi", "bi-chat-dots-fill"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], [1, "profile-settings"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid"], [1, "tabel-data", "table-preview-box"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-wrap"], [1, "campaign-search", "web-search-box"], [1, "sr-only"], ["type", "text", "placeholder", "Search...", 1, "searchtext", 3, "input", "showClearButton"], ["aria-hidden", "true"], ["ejs-button", "", "type", "button", "class", "btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3", 3, "click", 4, "ngIf"], ["class", "home-config-status", 3, "error", 4, "ngIf"], [1, "table-responsive", "table-shield-box"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "sortSettings", "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowSelection", "enableHover"], ["clipMode", "EllipsisWithTooltip", 3, "field", "headerText", "width", "textAlign", "headerTextAlign", "sortComparer", "type", "format", 4, "ngFor", "ngForOf"], ["headerText", "Action", "width", "150", "textAlign", "Center", "headerTextAlign", "Center"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "click"], ["alt", "", "aria-hidden", "true", 3, "src"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", "ms-lg-3", "ms-md-3", "ms-sm-3", "ms-0", "mb-3", 3, "click"], [1, "home-config-status"], ["clipMode", "EllipsisWithTooltip", 3, "field", "headerText", "width", "textAlign", "headerTextAlign", "sortComparer", "type", "format"], [1, "campaign-row-actions", "web-grid-actions"], ["ejs-button", "", "type", "button", "title", "Edit", "aria-label", "Edit", 3, "click", 4, "ngIf"], ["ejs-button", "", "type", "button", "title", "Donation History", "aria-label", "Donation History", 3, "click", 4, "ngIf"], ["ejs-button", "", "type", "button", "title", "Delete", "aria-label", "Delete", 3, "click", 4, "ngIf"], ["ejs-button", "", "type", "button", "title", "Edit", "aria-label", "Edit", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "title", "Donation History", "aria-label", "Donation History", 3, "click"], ["aria-hidden", "true", 1, "web-action-icon", "crm-action-note"], ["ejs-button", "", "type", "button", "title", "Delete", "aria-label", "Delete", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-trash2"]], template: function CrmContactActivityPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 2)(2, "section", 3)(3, "article", 4)(4, "div", 5)(5, "div", 6)(6, "div", 7)(7, "h1", 8);
            i0.ɵɵtext(8, " CRM ");
            i0.ɵɵelementStart(9, "span", 9);
            i0.ɵɵtext(10);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "nav", 10)(12, "ol", 11)(13, "li", 12)(14, "a", 13);
            i0.ɵɵtext(15, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "li", 12)(17, "a", 14);
            i0.ɵɵtext(18, "CRM Management");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "li", 15);
            i0.ɵɵtext(20);
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(21, "div", 16)(22, "div", 17)(23, "div", 18);
            i0.ɵɵelement(24, "img", 19)(25, "app-crm-guide", 20);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(26, "section", 21)(27, "article", 22)(28, "div", 23)(29, "div", 24)(30, "div", 25)(31, "a", 26);
            i0.ɵɵtext(32, "Go Back");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(33, "a", 27);
            i0.ɵɵtext(34, "Go To Home Page");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(35, "div", 28)(36, "aside", 29)(37, "div", 30);
            i0.ɵɵtext(38, "Contact Activity");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(39, CrmContactActivityPage_button_39_Template, 4, 4, "button", 31);
            i0.ɵɵelementStart(40, "a", 32);
            i0.ɵɵelement(41, "i", 33);
            i0.ɵɵelementStart(42, "span");
            i0.ɵɵtext(43, "Text Messages");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(44, "div", 34)(45, "div", 35)(46, "div", 36)(47, "div", 37)(48, "div", 38)(49, "label", 39)(50, "span", 40);
            i0.ɵɵtext(51);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(52, "ejs-textbox", 41);
            i0.ɵɵlistener("input", function CrmContactActivityPage_Template_ejs_textbox_input_52_listener($event) { return ctx.search($event.event); });
            i0.ɵɵelementEnd();
            i0.ɵɵelement(53, "span", 42);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(54, CrmContactActivityPage_button_54_Template, 2, 1, "button", 43);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(55, CrmContactActivityPage_p_55_Template, 2, 3, "p", 44);
            i0.ɵɵelementStart(56, "div", 45)(57, "ejs-grid", 46, 0)(59, "e-columns");
            i0.ɵɵtemplate(60, CrmContactActivityPage_e_column_60_Template, 1, 8, "e-column", 47);
            i0.ɵɵelementStart(61, "e-column", 48);
            i0.ɵɵtemplate(62, CrmContactActivityPage_ng_template_62_Template, 4, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()()()()()()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(10);
            i0.ɵɵtextInterpolate(ctx.title());
            i0.ɵɵadvance(10);
            i0.ɵɵtextInterpolate1(" ", ctx.title(), " ");
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("topic", ctx.activityType());
            i0.ɵɵadvance(14);
            i0.ɵɵproperty("ngForOf", ctx.menu);
            i0.ɵɵadvance();
            i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(17, _c1, ctx.contactId()));
            i0.ɵɵadvance(11);
            i0.ɵɵtextInterpolate1("Search ", ctx.title());
            i0.ɵɵadvance();
            i0.ɵɵproperty("showClearButton", true);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.canAdd());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("sortSettings", ctx.defaultDateSort())("dataSource", ctx.rows())("allowSorting", true)("allowPaging", true)("pageSettings", ctx.pageSettings)("allowSelection", false)("enableHover", false);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngForOf", ctx.columns());
        } }, dependencies: [CrmGuideComponent,
            AccountWorkspaceHeaderComponent,
            TextBoxModule, i1.TextBoxComponent, ButtonModule, i2.ButtonComponent, GridModule, i3.GridComponent, i3.ColumnDirective, i3.ColumnsDirective, i3.AggregateColumnDirective, i3.AggregateColumnsDirective, NgFor,
            NgIf,
            RouterLink], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CrmContactActivityPage, [{
        type: Component,
        args: [{ selector: "app-crm-contact-activity-page", imports: [
                    CrmGuideComponent,
                    AccountWorkspaceHeaderComponent,
                    TextBoxModule,
                    ButtonModule,
                    GridModule,
                    NgFor,
                    NgIf,
                    RouterLink,
                ], providers: [PageService, SearchService, SortService], template: "<app-account-workspace-header />\n\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page crm-admin-page\"\n>\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-8 col-md-8 col-sm-8 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              CRM <span class=\"light-text\">{{ title() }}</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/dashboard\">Management Console</a>\n                </li>\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/crm/contacts\">CRM Management</a>\n                </li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  {{ title() }}\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-4 col-md-4 col-sm-4 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div\n              class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\"\n            >\n              <img\n                src=\"/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-crm.png\"\n                alt=\"\"\n                class=\"img-fluid topFeatures-icon-images w-100 crm-guide-image\"\n              />\n              <app-crm-guide [topic]=\"activityType()\" />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list web-campaign-list-section\">\n    <article class=\"container-new\">\n      <div class=\"data-entries-store-lists\">\n        <div class=\"action-buttons-top-table\">\n          <div class=\"table-top-btns d-flex justify-content-end flex-wrap\">\n            <a\n              ejs-button\n              routerLink=\"/crm/contacts\"\n              class=\"ga-back-button btn custom-btn lightBtn py-2 me-lg-3 me-md-3 me-sm-3 me-0 mb-3\"\n              >Go Back</a\n            >\n            <a\n              ejs-button\n              routerLink=\"/home\"\n              class=\"btn custom-btn addstoreBtn py-2 mb-3\"\n              >Go To Home Page</a\n            >\n          </div>\n        </div>\n      </div>\n\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu crm-sidebar\"\n          aria-label=\"Contact sections\"\n        >\n          <div class=\"web-menu-section-heading\">Contact Activity</div>\n          <button\n            ejs-button\n            *ngFor=\"let item of menu\"\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [class.active]=\"activityType() === item.id\"\n            (click)=\"go(item.id)\"\n          >\n            <img [src]=\"item.icon\" alt=\"\" aria-hidden=\"true\" />\n            <span>{{ item.label }}</span>\n          </button>\n          <a\n            ejs-button\n            class=\"web-campaign-menu-item\"\n            [routerLink]=\"['/crm/contacts', contactId(), 'text-messages']\"\n          >\n            <i class=\"bi bi-chat-dots-fill\" aria-hidden=\"true\"></i\n            ><span>Text Messages</span>\n          </a>\n        </aside>\n        <div class=\"tab-content flex-auto profileSetting-list-Content\">\n          <div class=\"profile-settings\">\n            <div class=\"crm-data-imp-box bg-light p-3 border-solid\">\n              <div class=\"tabel-data table-preview-box\">\n                <div\n                  class=\"table-top-btns d-flex justify-content-start flex-wrap\"\n                >\n                  <label class=\"campaign-search web-search-box\">\n                    <span class=\"sr-only\">Search {{ title() }}</span>\n                    <ejs-textbox\n                      class=\"searchtext\"\n                      type=\"text\"\n                      placeholder=\"Search...\"\n                      (input)=\"search($any($event.event))\"\n                      [showClearButton]=\"true\"\n                    ></ejs-textbox>\n                    <span aria-hidden=\"true\"></span>\n                  </label>\n                  <button\n                    ejs-button\n                    *ngIf=\"canAdd()\"\n                    type=\"button\"\n                    class=\"btn custom-btn addstoreBtn py-2 ms-lg-3 ms-md-3 ms-sm-3 ms-0 mb-3\"\n                    (click)=\"addRecord()\"\n                  >\n                    {{ addLabel() }}\n                  </button>\n                </div>\n                <p\n                  *ngIf=\"statusMessage()\"\n                  class=\"home-config-status\"\n                  [class.error]=\"statusType() === 'error'\"\n                >\n                  {{ statusMessage() }}\n                </p>\n                <div class=\"table-responsive table-shield-box\">\n                  <ejs-grid\n                    [sortSettings]=\"defaultDateSort()\"\n                    #grid\n                    class=\"campaign-sync-grid table table-striped table-bordered\"\n                    [dataSource]=\"rows()\"\n                    [allowSorting]=\"true\"\n                    [allowPaging]=\"true\"\n                    [pageSettings]=\"pageSettings\"\n                    [allowSelection]=\"false\"\n                    [enableHover]=\"false\"\n                  >\n                    <e-columns>\n                      <e-column\n                        *ngFor=\"let column of columns()\"\n                        [field]=\"column.field\"\n                        [headerText]=\"column.header\"\n                        [width]=\"column.width\"\n                        [textAlign]=\"column.type === 'number' ? 'Right' : 'Left'\"\n                        [headerTextAlign]=\"column.type === 'number' ? 'Right' : 'Left'\"\n                        [sortComparer]=\"column.type === 'dateTime' ? compareGridDates(grid, column.field) : undefined\"\n                        clipMode=\"EllipsisWithTooltip\"\n                        [type]=\"column.type\"\n                        [format]=\"column.format\"\n                      ></e-column>\n                      <e-column\n                        headerText=\"Action\"\n                        width=\"150\"\n                        textAlign=\"Center\"\n                        headerTextAlign=\"Center\"\n                      >\n                        <ng-template #template let-data>\n                          <div class=\"campaign-row-actions web-grid-actions\">\n                            <button\n                              ejs-button\n                              type=\"button\"\n                              *ngIf=\"canEdit()\"\n                              title=\"Edit\"\n                              aria-label=\"Edit\"\n                              (click)=\"editRecord(data)\"\n                            >\n                              <i\n                                class=\"bi bi-pencil-square\"\n                                aria-hidden=\"true\"\n                              ></i>\n                            </button>\n                            <button\n                              ejs-button\n                              type=\"button\"\n                              *ngIf=\"activityType() === 'pledges'\"\n                              title=\"Donation History\"\n                              aria-label=\"Donation History\"\n                              (click)=\"openPayments(data)\"\n                            >\n                              <span\n                                class=\"web-action-icon crm-action-note\"\n                                aria-hidden=\"true\"\n                              ></span>\n                            </button>\n                            <button\n                              ejs-button\n                              *ngIf=\"canEdit()\"\n                              type=\"button\"\n                              title=\"Delete\"\n                              aria-label=\"Delete\"\n                              (click)=\"deleteRecord(data)\"\n                            >\n                              <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                            </button>\n                          </div>\n                        </ng-template>\n                      </e-column>\n                    </e-columns>\n                  </ejs-grid>\n                </div>\n              </div>\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, { grid: [{
            type: ViewChild,
            args: ["grid"]
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CrmContactActivityPage, { className: "CrmContactActivityPage", filePath: "src/app/features/crm/crm-contact-activity.page.ts", lineNumber: 54 }); })();
function isActivityType(value) {
    return (value === "groups" ||
        value === "notes" ||
        value === "pledges" ||
        value === "documents" ||
        value === "payments");
}
function stringValue(value) {
    return value === undefined || value === null ? "" : `${value}`;
}
function errorMessage(error, fallback) {
    if (typeof error === "object" && error !== null) {
        const record = error;
        const message = record["message"] ??
            record["error"]?.["message"];
        if (typeof message === "string" && message.trim())
            return message;
    }
    return fallback;
}
