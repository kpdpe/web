import { Location } from "@angular/common";
import { firstValueFrom } from "rxjs";
import { MultiSelectModule, CheckBoxSelectionService, } from "@syncfusion/ej2-angular-dropdowns";
import { FilePickerComponent } from "../../shared/ui/file-picker.component";
import { CONTACT_EXPORT_COLUMNS, validateContactCsv } from "./crm-contact-csv";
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
import { ExcelExportService, SelectionService, GridModule, PageService, SearchService, SortService, } from "@syncfusion/ej2-angular-grids";
import { TabModule, } from "@syncfusion/ej2-angular-navigations";
import { AuthSessionService } from "../../core/auth/auth-session.service";
import { TabSectionHeadingComponent } from "../../shared/ui/tab-section-heading/tab-section-heading.component";
import { CrmService, arrayFromApi, crmId, } from "./crm.service";
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-dropdowns";
import * as i2 from "@syncfusion/ej2-angular-inputs";
import * as i3 from "@syncfusion/ej2-angular-buttons";
import * as i4 from "@syncfusion/ej2-angular-grids";
import * as i5 from "@syncfusion/ej2-angular-navigations";
const _c0 = ["grid"];
const _c1 = () => ["communications", "contacts"];
const _c2 = () => ({ text: "Email", iconCss: "bi bi-envelope-fill" });
const _c3 = () => ({ text: "SMS", iconCss: "bi bi-chat-dots-fill" });
const _c4 = () => ({ text: "Social Media", iconCss: "bi bi-share-fill" });
const _c5 = a0 => [a0];
const _c6 = () => ({ type: "Multiple", checkboxOnly: true });
const _forTrack0 = ($index, $item) => $item.id;
function CrmManagementPage_For_32_For_3_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 50);
    i0.ɵɵlistener("click", function CrmManagementPage_For_32_For_3_Conditional_0_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r1); const item_r2 = i0.ɵɵnextContext().$implicit; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.setTab(item_r2.id)); });
    i0.ɵɵelement(1, "img", 51);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r2 = i0.ɵɵnextContext().$implicit;
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵclassProp("active", ctx_r2.activeTab() === item_r2.id);
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", item_r2.icon, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r2.label);
} }
function CrmManagementPage_For_32_For_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, CrmManagementPage_For_32_For_3_Conditional_0_Template, 4, 4, "button", 49);
} if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const section_r4 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵconditional(item_r2.section === section_r4 ? 0 : -1);
} }
function CrmManagementPage_For_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h2", 48);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(2, CrmManagementPage_For_32_For_3_Template, 1, 1, null, null, _forTrack0);
} if (rf & 2) {
    const section_r4 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", section_r4 === "communications" ? "Email" : "Contacts", " ");
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r2.menu);
} }
function CrmManagementPage_button_45_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 52);
    i0.ɵɵlistener("click", function CrmManagementPage_button_45_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r5); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.addRecord()); });
    i0.ɵɵtext(1, " Send Email ");
    i0.ɵɵelementEnd();
} }
function CrmManagementPage_a_46_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 53);
    i0.ɵɵelement(1, "span", 54);
    i0.ɵɵtext(2, " Sender Addresses");
    i0.ɵɵelementEnd();
} }
function CrmManagementPage_button_47_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 52);
    i0.ɵɵlistener("click", function CrmManagementPage_button_47_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r6); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.addRecord()); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r2.addLabel(), " ");
} }
function CrmManagementPage_Conditional_49_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-file-picker", 55, 0);
    i0.ɵɵlistener("selected", function CrmManagementPage_Conditional_49_Template_app_file_picker_selected_0_listener($event) { i0.ɵɵrestoreView(_r7); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.importContacts($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "div", 56)(3, "button", 57);
    i0.ɵɵlistener("click", function CrmManagementPage_Conditional_49_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r7); const contactCsvPicker_r8 = i0.ɵɵreference(1); return i0.ɵɵresetView(contactCsvPicker_r8.click()); });
    i0.ɵɵelement(4, "i", 58);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 59);
    i0.ɵɵlistener("click", function CrmManagementPage_Conditional_49_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r7); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.exportContacts()); });
    i0.ɵɵelement(7, "i", 60);
    i0.ɵɵtext(8, " Export Contact ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "a", 61);
    i0.ɵɵelement(10, "i", 62);
    i0.ɵɵtext(11, " Download Import Template ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r2.importing());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r2.importing() ? "Importing\u2026" : "Import Contact (CSV)", " ");
} }
function CrmManagementPage_div_50_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 63)(1, "button", 64);
    i0.ɵɵlistener("click", function CrmManagementPage_div_50_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r9); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.setEmailMarketingView("scheduled")); });
    i0.ɵɵelement(2, "i", 65);
    i0.ɵɵtext(3, " Scheduled ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 64);
    i0.ɵɵlistener("click", function CrmManagementPage_div_50_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r9); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.setEmailMarketingView("sent")); });
    i0.ɵɵelement(5, "i", 66);
    i0.ɵɵtext(6, " Sent ");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵclassProp("active", ctx_r2.emailMarketingView() === "scheduled");
    i0.ɵɵadvance(3);
    i0.ɵɵclassProp("active", ctx_r2.emailMarketingView() === "sent");
} }
function CrmManagementPage_app_tab_section_heading_51_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-tab-section-heading", 31);
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵproperty("title", ctx_r2.emailMarketingView() === "scheduled" ? "Scheduled Emails" : "Sent Emails");
} }
function CrmManagementPage_Conditional_59_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 67)(1, "label", 68);
    i0.ɵɵtext(2, "Group Filter :");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "ejs-multiselect", 69);
    i0.ɵɵlistener("change", function CrmManagementPage_Conditional_59_Template_ejs_multiselect_change_3_listener($event) { i0.ɵɵrestoreView(_r10); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.filterContactGroups($event.value)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "button", 70);
    i0.ɵɵlistener("click", function CrmManagementPage_Conditional_59_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r10); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.deleteSelectedContacts()); });
    i0.ɵɵelement(5, "i", 71);
    i0.ɵɵtext(6, " Selected ");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("dataSource", ctx_r2.contactGroups())("fields", ctx_r2.contactGroupFields)("value", ctx_r2.selectedGroups())("showDropDownIcon", true)("showSelectAll", true)("allowFiltering", true);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r2.deletingContacts());
} }
function CrmManagementPage_p_60_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 72);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("error", ctx_r2.statusType() === "error");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r2.statusMessage(), " ");
} }
function CrmManagementPage_For_63_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "e-column", 74);
} }
function CrmManagementPage_For_63_e_column_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "e-column", 77);
} if (rf & 2) {
    const column_r12 = ctx.$implicit;
    i0.ɵɵnextContext();
    const grid_r13 = i0.ɵɵreference(1);
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵproperty("field", column_r12.field)("headerText", column_r12.header)("width", column_r12.width)("textAlign", column_r12.type === "number" ? "Right" : "Left")("headerTextAlign", column_r12.type === "number" ? "Right" : "Left")("sortComparer", column_r12.type === "dateTime" ? ctx_r2.compareGridDates(grid_r13, column_r12.field) : undefined)("type", column_r12.type)("format", column_r12.format);
} }
function CrmManagementPage_For_63_ng_template_6_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r15 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 83);
    i0.ɵɵlistener("click", function CrmManagementPage_For_63_ng_template_6_button_1_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r15); const data_r16 = i0.ɵɵnextContext().$implicit; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.openChild(data_r16, "contact-notes")); });
    i0.ɵɵelement(1, "span", 84);
    i0.ɵɵelementEnd();
} }
function CrmManagementPage_For_63_ng_template_6_Template(rf, ctx) { if (rf & 1) {
    const _r14 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 78);
    i0.ɵɵtemplate(1, CrmManagementPage_For_63_ng_template_6_button_1_Template, 2, 0, "button", 79);
    i0.ɵɵelementStart(2, "button", 80);
    i0.ɵɵlistener("click", function CrmManagementPage_For_63_ng_template_6_Template_button_click_2_listener() { const data_r16 = i0.ɵɵrestoreView(_r14).$implicit; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.editRecord(data_r16)); });
    i0.ɵɵelement(3, "i", 81);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 82);
    i0.ɵɵlistener("click", function CrmManagementPage_For_63_ng_template_6_Template_button_click_4_listener() { const data_r16 = i0.ɵɵrestoreView(_r14).$implicit; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.deleteRecord(data_r16)); });
    i0.ɵɵelement(5, "i", 71);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r2.activeTab() === "contacts");
} }
function CrmManagementPage_For_63_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "ejs-grid", 73, 1);
    i0.ɵɵlistener("excelQueryCellInfo", function CrmManagementPage_For_63_Template_ejs_grid_excelQueryCellInfo_0_listener($event) { i0.ɵɵrestoreView(_r11); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.exportContactCell($event)); });
    i0.ɵɵelementStart(2, "e-columns");
    i0.ɵɵconditionalCreate(3, CrmManagementPage_For_63_Conditional_3_Template, 1, 0, "e-column", 74);
    i0.ɵɵtemplate(4, CrmManagementPage_For_63_e_column_4_Template, 1, 8, "e-column", 75);
    i0.ɵɵelementStart(5, "e-column", 76);
    i0.ɵɵtemplate(6, CrmManagementPage_For_63_ng_template_6_Template, 6, 1, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵproperty("sortSettings", ctx_r2.defaultDateSort())("dataSource", ctx_r2.rows())("allowSorting", true)("allowPaging", true)("pageSettings", ctx_r2.pageSettings)("allowSelection", ctx_r2.activeTab() === "contacts")("selectionSettings", i0.ɵɵpureFunction0(11, _c6))("allowExcelExport", ctx_r2.activeTab() === "contacts")("enableHover", false);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r2.activeTab() === "contacts" ? 3 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r2.columns());
} }
export class CrmManagementPage {
    compareGridDates = compareGridDates;
    defaultDateSort = computed(() => {
        const dateField = this.activeTab() === "emailMarketing"
            ? this.emailMarketingView() === "sent"
                ? "sent_timestamp"
                : "notify_date"
            : this.activeTab() === "pledges"
                ? "due_date"
                : "";
        return {
            columns: dateField
                ? [{ field: dateField, direction: "Descending" }]
                : [],
        };
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "defaultDateSort" }] : /* istanbul ignore next */ []));
    grid;
    location = inject(Location);
    contactGroups = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "contactGroups" }] : /* istanbul ignore next */ []));
    selectedGroups = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedGroups" }] : /* istanbul ignore next */ []));
    importing = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "importing" }] : /* istanbul ignore next */ []));
    deletingContacts = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "deletingContacts" }] : /* istanbul ignore next */ []));
    contactGroupFields = { text: "name", value: "contact_group_id" };
    loadVersion = 0;
    sessions = inject(AuthSessionService);
    crm = inject(CrmService);
    router = inject(Router);
    route = inject(ActivatedRoute);
    activeTab = signal("contacts", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
    emailMarketingView = signal("scheduled", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "emailMarketingView" }] : /* istanbul ignore next */ []));
    rows = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rows" }] : /* istanbul ignore next */ []));
    statusMessage = signal("", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    statusType = signal("info", /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusType" }] : /* istanbul ignore next */ []));
    pageSettings = { pageSize: 20, pageSizes: [10, 20, 50] };
    menu = [
        {
            id: "emailMarketing",
            label: "Donor Engagement",
            icon: PLATFORM_ICONS.donorEngagement,
            section: "communications",
        },
        {
            id: "templates",
            label: "Email Template",
            icon: PLATFORM_ICONS.emailTemplate,
            section: "communications",
        },
        {
            id: "groups",
            label: "Contact Groups",
            icon: PLATFORM_ICONS.contactGroups,
            section: "contacts",
        },
        {
            id: "contacts",
            label: "Contacts",
            icon: PLATFORM_ICONS.contacts,
            section: "contacts",
        },
    ];
    ngOnInit() {
        const routeTab = this.route.snapshot.data["crmTab"];
        if (routeTab === "contacts" ||
            routeTab === "groups" ||
            routeTab === "emailMarketing" ||
            routeTab === "fromEmails" ||
            routeTab === "templates") {
            this.activeTab.set(routeTab);
        }
        const url = this.router.url;
        if (url.includes("contact-groups"))
            this.activeTab.set("groups");
        if (url.includes("email-marketing"))
            this.activeTab.set("emailMarketing");
        if (url.includes("email-templates"))
            this.activeTab.set("templates");
        if (url.includes("from-emails"))
            this.activeTab.set("fromEmails");
        if (url.includes("pledgedonation-history"))
            this.activeTab.set("pledges");
        this.load();
    }
    columns() {
        switch (this.activeTab()) {
            case "groups":
                return [
                    { field: "name", header: "Name", width: "180" },
                    { field: "description", header: "Description", width: "240" },
                    { field: "group_type", header: "Type", width: "120" },
                    {
                        field: "contact_count",
                        header: "Contacts",
                        width: "110",
                        type: "number",
                    },
                ];
            case "emailMarketing":
                return this.emailMarketingView() === "sent"
                    ? [
                        {
                            field: "sent_timestamp",
                            header: "Sent Date",
                            width: "145",
                            type: "dateTime",
                            format: "MM/dd/yyyy",
                        },
                        { field: "contact_group_names", header: "To", width: "180" },
                        { field: "subject", header: "Subject", width: "260" },
                        {
                            field: "recipient_count",
                            header: "Recipients",
                            width: "110",
                            type: "number",
                        },
                    ]
                    : [
                        {
                            field: "notify_date",
                            header: "Scheduled Date",
                            width: "145",
                            type: "dateTime",
                            format: "MM/dd/yyyy",
                        },
                        { field: "contact_group_names", header: "To", width: "180" },
                        { field: "subject", header: "Subject", width: "260" },
                        {
                            field: "recipient_count",
                            header: "Recipients",
                            width: "110",
                            type: "number",
                        },
                    ];
            case "fromEmails":
                return [
                    { field: "from_email_address", header: "Email", width: "220" },
                    { field: "from_name", header: "From Name", width: "180" },
                    { field: "status", header: "Status", width: "130" },
                ];
            case "templates":
                return [
                    { field: "name", header: "Name", width: "210" },
                    { field: "subject", header: "Subject", width: "260" },
                    { field: "template_type", header: "Type", width: "140" },
                ];
            case "pledges":
                return [
                    { field: "donor_name", header: "Name", width: "180" },
                    { field: "campaign_name", header: "Campaign", width: "220" },
                    {
                        field: "pledge_amount",
                        header: "Amount",
                        width: "120",
                        type: "number",
                        format: "C2",
                    },
                    {
                        field: "due_date",
                        header: "Due Date",
                        width: "140",
                        type: "dateTime",
                        format: "MM/dd/yyyy",
                    },
                ];
            default:
                return [
                    { field: "first_name", header: "First Name", width: "130" },
                    { field: "last_name", header: "Last Name", width: "130" },
                    { field: "email", header: "Email", width: "220" },
                    { field: "phone", header: "Phone", width: "130" },
                    { field: "contact_type", header: "Contact Type", width: "130" },
                    { field: "state", header: "State", width: "90" },
                ];
        }
    }
    addLabel() {
        return {
            contacts: "Add CRM Contact",
            groups: "Add Group",
            emailMarketing: "Create Email",
            fromEmails: "Add From Email",
            templates: "Add Template",
            pledges: "Add Pledge",
        }[this.activeTab()];
    }
    activeLabel() {
        return (this.menu.find((item) => item.id === this.activeTab())?.label ?? "CRM");
    }
    setTab(tab) {
        this.activeTab.set(tab);
        if (tab === "emailMarketing")
            this.emailMarketingView.set("scheduled");
        this.rows.set([]);
        this.load();
    }
    setEmailMarketingView(view) {
        this.emailMarketingView.set(view);
        this.rows.set([]);
        this.load();
    }
    selectChannel(event) {
        const routes = ["/crm/email-marketing", "/crm/sms", "/crm/socialplatforms"];
        const route = routes[event.selectedIndex ?? 0];
        if (route && route !== this.router.url)
            void this.router.navigateByUrl(route);
    }
    search(event) {
        const value = event.target instanceof HTMLInputElement ? event.target.value : "";
        this.grid?.search(value);
    }
    goBack() {
        if (this.activeTab() === "contacts")
            this.location.back();
        else
            void this.router.navigateByUrl("/dashboard");
    }
    addRecord() {
        const tab = this.activeTab();
        const route = tab === "contacts"
            ? ["/crm/contacts/add"]
            : tab === "groups"
                ? ["/crm/contact-group/add"]
                : tab === "emailMarketing"
                    ? ["/crm/email/create"]
                    : tab === "fromEmails"
                        ? ["/crm/email-marketing/from-emails/add"]
                        : tab === "templates"
                            ? ["/crm/email-templates/add"]
                            : ["/crm/contacts/add"];
        void this.router.navigate(route);
    }
    editRecord(row) {
        const route = this.editRoute(row);
        if (route.length)
            void this.router.navigate(route);
    }
    openChild(row, child) {
        const contactId = crmId(row, "contact_id", "donor_contact_id", "id");
        if (contactId)
            void this.router.navigate(["/crm/contacts", contactId, child]);
    }
    async deleteRecord(row) {
        if (!(await confirmAction("Delete this CRM record?")))
            return;
        const orgId = this.organizationId();
        if (!orgId)
            return this.setStatus("error", "No organization context is available.");
        const tab = this.activeTab();
        const id = this.recordId(row);
        if (!id)
            return this.setStatus("error", "Record id is missing.");
        const request = tab === "contacts"
            ? this.crm.deleteContact(orgId, id)
            : tab === "groups"
                ? this.crm.deleteGroup(orgId, id)
                : tab === "emailMarketing"
                    ? this.crm.deleteEmailSchedule(orgId, id)
                    : tab === "fromEmails"
                        ? this.crm.deleteFromEmail(orgId, id)
                        : tab === "templates"
                            ? this.crm.deleteEmailTemplate(orgId, id)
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
    async importContacts(file) {
        if (this.importing())
            return;
        const orgId = this.organizationId();
        if (!orgId)
            return this.setStatus("error", "No organization context is available.");
        this.importing.set(true);
        try {
            if (!file.name.toLowerCase().endsWith(".csv"))
                throw new Error("Please select a CSV file to import contacts.");
            const content = await file.text();
            validateContactCsv(content);
            const session = this.sessions.session();
            const response = (await firstValueFrom(this.crm.importContacts(orgId, {
                account_id: orgId,
                ...(session?.accountType.toLowerCase().includes("staff")
                    ? { owner_account_id: orgId }
                    : {}),
                file_content: content,
            })));
            if (response?.Url) {
                const upload = await fetch(response.Url, {
                    method: "PUT",
                    body: file,
                    headers: { "Content-Type": "application/octet-stream" },
                    credentials: "omit",
                });
                if (!upload.ok)
                    throw new Error("Contacts were submitted, but the CSV upload failed. Refresh contacts before retrying.");
            }
            if (this.activeTab() === "contacts")
                this.load();
            this.setStatus("info", response?.message || "CRM contacts imported successfully.");
        }
        catch (error) {
            this.setStatus("error", errorMessage(error, "Unable to import contacts."));
        }
        finally {
            this.importing.set(false);
        }
    }
    exportContacts() {
        void this.grid?.csvExport({
            fileName: "My_CRM_Contacts.csv",
            columns: CONTACT_EXPORT_COLUMNS,
        });
    }
    exportContactCell(event) {
        if (event.column.field !== "dob")
            return;
        const value = String(event.value ?? "");
        const date = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
        event.value =
            date && date[1] !== "0001"
                ? Number(date[2]) + "/" + Number(date[3]) + "/" + date[1]
                : "";
    }
    filterContactGroups(value) {
        this.selectedGroups.set(value ?? []);
        this.grid?.clearSelection();
        this.load();
    }
    async deleteSelectedContacts() {
        if (this.deletingContacts())
            return;
        const records = (this.grid?.getSelectedRecords() ?? []);
        const ids = records.map((row) => crmId(row, "contact_id")).filter(Boolean);
        if (ids.length < 2)
            return this.setStatus("error", "Please select at least two contacts to delete.");
        const orgId = this.organizationId();
        if (!orgId)
            return this.setStatus("error", "No organization context is available.");
        this.deletingContacts.set(true);
        try {
            if (!(await confirmAction("Are you sure you want to delete selected contacts?")))
                return;
            await firstValueFrom(this.crm.deleteContacts(orgId, ids));
            this.grid?.clearSelection();
            if (this.activeTab() === "contacts")
                this.load();
        }
        catch (error) {
            this.setStatus("error", errorMessage(error, "Unable to delete selected contacts."));
        }
        finally {
            this.deletingContacts.set(false);
        }
    }
    load() {
        const orgId = this.organizationId();
        if (!orgId) {
            this.setStatus("error", "No organization context is available.");
            return;
        }
        this.setStatus("info", "Loading CRM records...");
        const tab = this.activeTab();
        const version = ++this.loadVersion;
        if (tab === "contacts") {
            this.crm.getGroups(orgId).subscribe({
                next: (response) => this.contactGroups.set([
                    ...arrayFromApi(response, "contactgroups", "contact_groups", "groups"),
                ]),
                error: (error) => this.setStatus("error", errorMessage(error, "Unable to load contact groups.")),
            });
        }
        const request = tab === "contacts"
            ? this.selectedGroups().length
                ? this.crm.getContactsFromGroups(orgId, this.selectedGroups())
                : this.crm.getContacts(orgId)
            : tab === "groups"
                ? this.crm.getGroups(orgId)
                : tab === "emailMarketing"
                    ? this.emailMarketingView() === "sent"
                        ? this.crm.getSentEmails(orgId)
                        : this.crm.getEmailSchedules(orgId)
                    : tab === "fromEmails"
                        ? this.crm.getFromEmails(orgId)
                        : tab === "templates"
                            ? this.crm.getEmailTemplates(orgId)
                            : this.crm.getContacts(orgId);
        request.subscribe({
            next: (response) => {
                if (version !== this.loadVersion)
                    return;
                const results = this.rowsFor(tab, response);
                const rows = tab === "contacts" && this.selectedGroups().length
                    ? [
                        ...new Map(results.map((row) => [crmId(row, "contact_id"), row])).values(),
                    ]
                    : results;
                this.rows.set(rows);
                this.setStatus("info", rows.length ? "" : "No records to display.");
            },
            error: (error) => this.setStatus("error", errorMessage(error, "Unable to load CRM records.")),
        });
    }
    rowsFor(tab, response) {
        if (tab === "groups")
            return arrayFromApi(response, "contactgroups", "contact_groups", "groups");
        if (tab === "emailMarketing")
            return arrayFromApi(response, "email_schedules", "sent_emails", "schedules", "notifications", "emails");
        if (tab === "fromEmails")
            return arrayFromApi(response, "email_addresses", "addresses", "emails");
        if (tab === "templates")
            return arrayFromApi(response, "email_templates", "templates");
        return arrayFromApi(response, "contacts", "crm_contacts");
    }
    editRoute(row) {
        const tab = this.activeTab();
        const id = this.recordId(row);
        if (!id)
            return [];
        if (tab === "contacts")
            return ["/crm/contacts/edit", id];
        if (tab === "groups")
            return ["/crm/contact-group/edit", id];
        if (tab === "emailMarketing")
            return [
                "/crm/email/edit",
                id,
                stringValue(row["type"] ?? row["notification_type"] ?? "schedule") ||
                    "schedule",
            ];
        if (tab === "fromEmails")
            return ["/crm/email-marketing/from-emails/edit", id];
        if (tab === "templates")
            return ["/crm/email-templates/edit", id];
        return [];
    }
    recordId(row) {
        return crmId(row, "contact_id", "donor_contact_id", "contact_group_id", "notification_id", "address_id", "email_template_id", "emailtemplateid", "donor_pledge_id", "id");
    }
    organizationId() {
        const session = this.sessions.session();
        return stringValue(organizationIdFor(session));
    }
    setStatus(type, message) {
        this.statusType.set(type);
        this.statusMessage.set(message);
    }
    static ɵfac = function CrmManagementPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CrmManagementPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CrmManagementPage, selectors: [["app-crm-management-page"]], viewQuery: function CrmManagementPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.grid = _t.first);
        } }, features: [i0.ɵɵProvidersFeature([
                PageService,
                SearchService,
                SortService,
                ExcelExportService,
                SelectionService,
                CheckBoxSelectionService,
            ])], decls: 64, vars: 22, consts: [["contactCsvPicker", ""], ["grid", ""], ["template", ""], [1, "inside-body-content", "campaign-admin", "web-campaign-page", "crm-admin-page"], [1, "features-hero-section", "purple-block-background", "crm-engagement-hero"], [1, "container-new", "topheader-feature-relative"], [1, "row"], [1, "col-lg-8", "col-md-8", "col-sm-8", "col-12", "align-self-center"], [1, "features-content", "position-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], ["aria-label", "breadcrumb"], [1, "breadcrumb", "breadcrumb-header"], [1, "breadcrumb-item"], ["routerLink", "/dashboard"], ["routerLink", "/crm/contacts"], ["aria-current", "page", 1, "breadcrumb-item", "active"], [1, "col-lg-4", "col-md-4", "col-sm-4", "col-12", "align-self-center"], [1, "fetaures-side-hero-image", "text-end", "position-relative", "d-flex", "justify-content-end"], [1, "button-video-icon-box", "d-flex", "flex-wrap", "flex-column", "align-items-center"], ["src", "/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-crm.png", "alt", "", 1, "img-fluid", "topFeatures-icon-images", "w-100", "crm-guide-image"], [3, "topic"], [1, "terms-sections-list", "web-campaign-list-section"], [1, "container-new", "crm-workspace"], [1, "d-flex", "align-items-start", "flex-lg-nowrap", "flex-md-nowrap", "flex-sm-wrap", "flex-wrap", "w-100", "accounts-tabs", "crm-layout"], ["aria-label", "CRM sections", 1, "nav", "flex-lg-column", "flex-md-column", "flex-sm-row", "flex-row", "nav-pills", "me-0", "w-auto", "sub-menu-list", "p-0", "web-campaign-submenu", "crm-sidebar"], [1, "tab-content", "flex-auto", "profileSetting-list-Content"], ["cssClass", "crm-channel-tabs", 3, "selected", "selectedItem"], [3, "header"], ["role", "tabpanel", 1, "tab-pane", "fade", "show", "active"], [1, "profile-settings"], [3, "title"], [1, "crm-toolbar"], ["ejs-button", "", "type", "button", 1, "ga-back-button", "btn", "custom-btn", "lightBtn", "py-2", 3, "click"], ["ejs-button", "", "type", "button", "class", "btn custom-btn addstoreBtn py-2", 3, "click", 4, "ngIf"], ["ejs-button", "", "routerLink", "/crm/email-marketing/from-emails", "class", "btn custom-btn crm-purple-btn py-2", 4, "ngIf"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid"], ["class", "crm-email-tabs", "role", "tablist", "aria-label", "Email marketing views", 4, "ngIf"], [3, "title", 4, "ngIf"], [1, "tabel-data", "table-preview-box"], [1, "table-top-btns", "d-flex", "justify-content-start", "flex-wrap", "align-items-start"], [1, "campaign-search", "web-search-box"], [1, "sr-only"], ["type", "text", 1, "searchtext", 3, "input", "placeholder", "showClearButton"], ["aria-hidden", "true"], ["class", "home-config-status", 3, "error", 4, "ngIf"], [1, "table-responsive", "table-shield-box"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "sortSettings", "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowSelection", "selectionSettings", "allowExcelExport", "enableHover"], [1, "web-menu-section-heading"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "active"], ["ejs-button", "", "type", "button", 1, "web-campaign-menu-item", 3, "click"], ["alt", "", "aria-hidden", "true", 3, "src"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "addstoreBtn", "py-2", 3, "click"], ["ejs-button", "", "routerLink", "/crm/email-marketing/from-emails", 1, "btn", "custom-btn", "crm-purple-btn", "py-2"], ["aria-hidden", "true", 1, "crm-envelope-icon"], ["accept", ".csv", 1, "crm-contact-file-picker", 3, "selected"], [1, "crm-contact-actions", "d-flex", "justify-content-end", "flex-wrap", "gap-3"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "greenBtn", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-cloud-download-fill"], ["ejs-button", "", "type", "button", 1, "btn", "custom-btn", "pinkBtn", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-cloud-upload-fill"], ["ejs-button", "", "href", "/assets/crm_contact_import_template.csv", "download", "CRM_Contact_Import_template.csv", 1, "btn", "custom-btn"], ["aria-hidden", "true", 1, "bi", "bi-file-arrow-down-fill"], ["role", "tablist", "aria-label", "Email marketing views", 1, "crm-email-tabs"], ["ejs-button", "", "type", "button", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-calendar-event"], ["aria-hidden", "true", 1, "bi", "bi-send"], [1, "crm-contact-group-filter"], ["for", "crm-contact-groups"], ["id", "crm-contact-groups", "placeholder", "Select Groups", "mode", "CheckBox", "filterBarPlaceholder", "Search Group", "unSelectAllText", "Deselect All", 3, "change", "dataSource", "fields", "value", "showDropDownIcon", "showSelectAll", "allowFiltering"], ["ejs-button", "", "type", "button", "aria-label", "Delete selected contacts", 1, "btn", "custom-btn", "pinkBtn", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-trash2"], [1, "home-config-status"], [1, "campaign-sync-grid", "table", "table-striped", "table-bordered", 3, "excelQueryCellInfo", "sortSettings", "dataSource", "allowSorting", "allowPaging", "pageSettings", "allowSelection", "selectionSettings", "allowExcelExport", "enableHover"], ["type", "checkbox", "width", "50", "textAlign", "Center", "headerTextAlign", "Center"], ["clipMode", "EllipsisWithTooltip", 3, "field", "headerText", "width", "textAlign", "headerTextAlign", "sortComparer", "type", "format", 4, "ngFor", "ngForOf"], ["headerText", "Action", "width", "150", "textAlign", "Center", "headerTextAlign", "Center"], ["clipMode", "EllipsisWithTooltip", 3, "field", "headerText", "width", "textAlign", "headerTextAlign", "sortComparer", "type", "format"], [1, "campaign-row-actions", "web-grid-actions"], ["ejs-button", "", "type", "button", "title", "Contact Notes", "aria-label", "Contact Notes", 3, "click", 4, "ngIf"], ["ejs-button", "", "type", "button", "title", "Edit", "aria-label", "Edit", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-pencil-square"], ["ejs-button", "", "type", "button", "title", "Delete", "aria-label", "Delete", 3, "click"], ["ejs-button", "", "type", "button", "title", "Contact Notes", "aria-label", "Contact Notes", 3, "click"], ["aria-hidden", "true", 1, "web-action-icon", "crm-action-note"]], template: function CrmManagementPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 3)(2, "section", 4)(3, "article", 5)(4, "div", 6)(5, "div", 7)(6, "div", 8)(7, "h1", 9)(8, "strong");
            i0.ɵɵtext(9, "Donor");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "span", 10);
            i0.ɵɵtext(11, "Engagement");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(12, "nav", 11)(13, "ol", 12)(14, "li", 13)(15, "a", 14);
            i0.ɵɵtext(16, "Management Console");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(17, "li", 13)(18, "a", 15);
            i0.ɵɵtext(19, "CRM");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(20, "li", 16);
            i0.ɵɵtext(21, " Donor Engagement ");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(22, "div", 17)(23, "div", 18)(24, "div", 19);
            i0.ɵɵelement(25, "img", 20)(26, "app-crm-guide", 21);
            i0.ɵɵelementEnd()()()()()();
            i0.ɵɵelementStart(27, "section", 22)(28, "article", 23)(29, "div", 24)(30, "aside", 25);
            i0.ɵɵrepeaterCreate(31, CrmManagementPage_For_32_Template, 4, 1, null, null, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(33, "div", 26)(34, "ejs-tab", 27);
            i0.ɵɵlistener("selected", function CrmManagementPage_Template_ejs_tab_selected_34_listener($event) { return ctx.selectChannel($event); });
            i0.ɵɵelementStart(35, "e-tabitems");
            i0.ɵɵelement(36, "e-tabitem", 28)(37, "e-tabitem", 28)(38, "e-tabitem", 28);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(39, "div", 29)(40, "div", 30);
            i0.ɵɵelement(41, "app-tab-section-heading", 31);
            i0.ɵɵelementStart(42, "div", 32)(43, "button", 33);
            i0.ɵɵlistener("click", function CrmManagementPage_Template_button_click_43_listener() { return ctx.goBack(); });
            i0.ɵɵtext(44, " Go Back ");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(45, CrmManagementPage_button_45_Template, 2, 0, "button", 34)(46, CrmManagementPage_a_46_Template, 3, 0, "a", 35)(47, CrmManagementPage_button_47_Template, 2, 1, "button", 34);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(48, "div", 36);
            i0.ɵɵconditionalCreate(49, CrmManagementPage_Conditional_49_Template, 12, 2);
            i0.ɵɵtemplate(50, CrmManagementPage_div_50_Template, 7, 4, "div", 37)(51, CrmManagementPage_app_tab_section_heading_51_Template, 1, 1, "app-tab-section-heading", 38);
            i0.ɵɵelementStart(52, "div", 39)(53, "div", 40)(54, "label", 41)(55, "span", 42);
            i0.ɵɵtext(56, "Search CRM");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(57, "ejs-textbox", 43);
            i0.ɵɵlistener("input", function CrmManagementPage_Template_ejs_textbox_input_57_listener($event) { return ctx.search($event.event); });
            i0.ɵɵelementEnd();
            i0.ɵɵelement(58, "span", 44);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(59, CrmManagementPage_Conditional_59_Template, 7, 7);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(60, CrmManagementPage_p_60_Template, 2, 3, "p", 45);
            i0.ɵɵelementStart(61, "div", 46);
            i0.ɵɵrepeaterCreate(62, CrmManagementPage_For_63_Template, 8, 12, "ejs-grid", 47, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵelementEnd()()()()()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(26);
            i0.ɵɵproperty("topic", ctx.activeTab());
            i0.ɵɵadvance(5);
            i0.ɵɵrepeater(i0.ɵɵpureFunction0(16, _c1));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("selectedItem", 0);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("header", i0.ɵɵpureFunction0(17, _c2));
            i0.ɵɵadvance();
            i0.ɵɵproperty("header", i0.ɵɵpureFunction0(18, _c3));
            i0.ɵɵadvance();
            i0.ɵɵproperty("header", i0.ɵɵpureFunction0(19, _c4));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("title", ctx.activeLabel());
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "emailMarketing");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "emailMarketing");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() !== "emailMarketing");
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.activeTab() === "contacts" ? 49 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "emailMarketing");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.activeTab() === "emailMarketing");
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("placeholder", "Search " + ctx.activeLabel() + "\u2026")("showClearButton", true);
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.activeTab() === "contacts" ? 59 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.statusMessage());
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(i0.ɵɵpureFunction1(20, _c5, ctx.activeTab() + ":" + ctx.emailMarketingView()));
        } }, dependencies: [FilePickerComponent,
            MultiSelectModule, i1.MultiSelectComponent, CrmGuideComponent,
            AccountWorkspaceHeaderComponent,
            TextBoxModule, i2.TextBoxComponent, ButtonModule, i3.ButtonComponent, GridModule, i4.GridComponent, i4.ColumnDirective, i4.ColumnsDirective, i4.AggregateColumnDirective, i4.AggregateColumnsDirective, NgFor,
            NgIf,
            RouterLink,
            TabModule, i5.TabComponent, i5.TabItemDirective, i5.TabItemsDirective, TabSectionHeadingComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CrmManagementPage, [{
        type: Component,
        args: [{ selector: "app-crm-management-page", imports: [
                    FilePickerComponent,
                    MultiSelectModule,
                    CrmGuideComponent,
                    AccountWorkspaceHeaderComponent,
                    TextBoxModule,
                    ButtonModule,
                    GridModule,
                    NgFor,
                    NgIf,
                    RouterLink,
                    TabModule,
                    TabSectionHeadingComponent,
                ], providers: [
                    PageService,
                    SearchService,
                    SortService,
                    ExcelExportService,
                    SelectionService,
                    CheckBoxSelectionService,
                ], template: "<app-account-workspace-header />\n\n<main\n  class=\"inside-body-content campaign-admin web-campaign-page crm-admin-page\"\n>\n  <section\n    class=\"features-hero-section purple-block-background crm-engagement-hero\"\n  >\n    <article class=\"container-new topheader-feature-relative\">\n      <div class=\"row\">\n        <div class=\"col-lg-8 col-md-8 col-sm-8 col-12 align-self-center\">\n          <div class=\"features-content position-relative\">\n            <h1 class=\"banner-title mb-4 text-white\">\n              <strong>Donor</strong> <span class=\"light-text\">Engagement</span>\n            </h1>\n            <nav aria-label=\"breadcrumb\">\n              <ol class=\"breadcrumb breadcrumb-header\">\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/dashboard\">Management Console</a>\n                </li>\n                <li class=\"breadcrumb-item\">\n                  <a routerLink=\"/crm/contacts\">CRM</a>\n                </li>\n                <li class=\"breadcrumb-item active\" aria-current=\"page\">\n                  Donor Engagement\n                </li>\n              </ol>\n            </nav>\n          </div>\n        </div>\n        <div class=\"col-lg-4 col-md-4 col-sm-4 col-12 align-self-center\">\n          <div\n            class=\"fetaures-side-hero-image text-end position-relative d-flex justify-content-end\"\n          >\n            <div\n              class=\"button-video-icon-box d-flex flex-wrap flex-column align-items-center\"\n            >\n              <img\n                src=\"/assets/web-source/images/new-ui-image/features/inner-sder/sideImg-crm.png\"\n                alt=\"\"\n                class=\"img-fluid topFeatures-icon-images w-100 crm-guide-image\"\n              />\n              <app-crm-guide [topic]=\"activeTab()\" />\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n\n  <section class=\"terms-sections-list web-campaign-list-section\">\n    <article class=\"container-new crm-workspace\">\n      <div\n        class=\"d-flex align-items-start flex-lg-nowrap flex-md-nowrap flex-sm-wrap flex-wrap w-100 accounts-tabs crm-layout\"\n      >\n        <aside\n          class=\"nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu crm-sidebar\"\n          aria-label=\"CRM sections\"\n        >\n          @for (section of ['communications', 'contacts']; track section) {\n          <h2 class=\"web-menu-section-heading\">\n            {{ section === 'communications' ? 'Email' : 'Contacts' }}\n          </h2>\n          @for (item of menu; track item.id) { @if (item.section === section) {\n          <button\n            ejs-button\n            type=\"button\"\n            class=\"web-campaign-menu-item\"\n            [class.active]=\"activeTab() === item.id\"\n            (click)=\"setTab(item.id)\"\n          >\n            <img [src]=\"item.icon\" alt=\"\" aria-hidden=\"true\" />\n            <span>{{ item.label }}</span>\n          </button>\n          } } }\n        </aside>\n        <div class=\"tab-content flex-auto profileSetting-list-Content\">\n          <ejs-tab\n            cssClass=\"crm-channel-tabs\"\n            [selectedItem]=\"0\"\n            (selected)=\"selectChannel($event)\"\n          >\n            <e-tabitems>\n              <e-tabitem\n                [header]=\"{ text: 'Email', iconCss: 'bi bi-envelope-fill' }\"\n              ></e-tabitem>\n              <e-tabitem\n                [header]=\"{ text: 'SMS', iconCss: 'bi bi-chat-dots-fill' }\"\n              ></e-tabitem>\n              <e-tabitem\n                [header]=\"{ text: 'Social Media', iconCss: 'bi bi-share-fill' }\"\n              ></e-tabitem>\n            </e-tabitems>\n          </ejs-tab>\n          <div class=\"tab-pane fade show active\" role=\"tabpanel\">\n            <div class=\"profile-settings\">\n              <app-tab-section-heading [title]=\"activeLabel()\" />\n              <div class=\"crm-toolbar\">\n                <button\n                  ejs-button\n                  type=\"button\"\n                  (click)=\"goBack()\"\n                  class=\"ga-back-button btn custom-btn lightBtn py-2\"\n                >\n                  Go Back\n                </button>\n                <button\n                  ejs-button\n                  *ngIf=\"activeTab() === 'emailMarketing'\"\n                  type=\"button\"\n                  class=\"btn custom-btn addstoreBtn py-2\"\n                  (click)=\"addRecord()\"\n                >\n                  Send Email\n                </button>\n                <a\n                  ejs-button\n                  *ngIf=\"activeTab() === 'emailMarketing'\"\n                  routerLink=\"/crm/email-marketing/from-emails\"\n                  class=\"btn custom-btn crm-purple-btn py-2\"\n                  ><span class=\"crm-envelope-icon\" aria-hidden=\"true\"></span>\n                  Sender Addresses</a\n                >\n                <button\n                  ejs-button\n                  *ngIf=\"activeTab() !== 'emailMarketing'\"\n                  type=\"button\"\n                  class=\"btn custom-btn addstoreBtn py-2\"\n                  (click)=\"addRecord()\"\n                >\n                  {{ addLabel() }}\n                </button>\n              </div>\n\n              <div class=\"crm-data-imp-box bg-light p-3 border-solid\">\n                @if (activeTab() === 'contacts') {\n                <app-file-picker\n                  #contactCsvPicker\n                  class=\"crm-contact-file-picker\"\n                  accept=\".csv\"\n                  (selected)=\"importContacts($event)\"\n                />\n                <div\n                  class=\"crm-contact-actions d-flex justify-content-end flex-wrap gap-3\"\n                >\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"btn custom-btn greenBtn\"\n                    [disabled]=\"importing()\"\n                    (click)=\"contactCsvPicker.click()\"\n                  >\n                    <i class=\"bi bi-cloud-download-fill\" aria-hidden=\"true\"></i>\n                    {{ importing() ? 'Importing\u2026' : 'Import Contact (CSV)' }}\n                  </button>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    class=\"btn custom-btn pinkBtn\"\n                    (click)=\"exportContacts()\"\n                  >\n                    <i class=\"bi bi-cloud-upload-fill\" aria-hidden=\"true\"></i>\n                    Export Contact\n                  </button>\n                  <a\n                    ejs-button\n                    class=\"btn custom-btn\"\n                    href=\"/assets/crm_contact_import_template.csv\"\n                    download=\"CRM_Contact_Import_template.csv\"\n                  >\n                    <i\n                      class=\"bi bi-file-arrow-down-fill\"\n                      aria-hidden=\"true\"\n                    ></i>\n                    Download Import Template\n                  </a>\n                </div>\n                }\n                <div\n                  *ngIf=\"activeTab() === 'emailMarketing'\"\n                  class=\"crm-email-tabs\"\n                  role=\"tablist\"\n                  aria-label=\"Email marketing views\"\n                >\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    [class.active]=\"emailMarketingView() === 'scheduled'\"\n                    (click)=\"setEmailMarketingView('scheduled')\"\n                  >\n                    <i class=\"bi bi-calendar-event\" aria-hidden=\"true\"></i>\n                    Scheduled\n                  </button>\n                  <button\n                    ejs-button\n                    type=\"button\"\n                    [class.active]=\"emailMarketingView() === 'sent'\"\n                    (click)=\"setEmailMarketingView('sent')\"\n                  >\n                    <i class=\"bi bi-send\" aria-hidden=\"true\"></i> Sent\n                  </button>\n                </div>\n                <app-tab-section-heading\n                  *ngIf=\"activeTab() === 'emailMarketing'\"\n                  [title]=\"\n                    emailMarketingView() === 'scheduled' ? 'Scheduled Emails' : 'Sent Emails'\n                  \"\n                />\n\n                <div class=\"tabel-data table-preview-box\">\n                  <div\n                    class=\"table-top-btns d-flex justify-content-start flex-wrap align-items-start\"\n                  >\n                    <label class=\"campaign-search web-search-box\">\n                      <span class=\"sr-only\">Search CRM</span>\n                      <ejs-textbox\n                        class=\"searchtext\"\n                        type=\"text\"\n                        [placeholder]=\"'Search ' + activeLabel() + '\u2026'\"\n                        (input)=\"search($any($event.event))\"\n                        [showClearButton]=\"true\"\n                      ></ejs-textbox>\n                      <span aria-hidden=\"true\"></span>\n                    </label>\n                    @if (activeTab() === 'contacts') {\n                    <div class=\"crm-contact-group-filter\">\n                      <label for=\"crm-contact-groups\">Group Filter :</label>\n                      <ejs-multiselect\n                        id=\"crm-contact-groups\"\n                        [dataSource]=\"contactGroups()\"\n                        [fields]=\"contactGroupFields\"\n                        [value]=\"selectedGroups()\"\n                        placeholder=\"Select Groups\"\n                        mode=\"CheckBox\"\n                        [showDropDownIcon]=\"true\"\n                        [showSelectAll]=\"true\"\n                        [allowFiltering]=\"true\"\n                        filterBarPlaceholder=\"Search Group\"\n                        unSelectAllText=\"Deselect All\"\n                        (change)=\"filterContactGroups($any($event.value))\"\n                      />\n                    </div>\n                    <button\n                      ejs-button\n                      type=\"button\"\n                      class=\"btn custom-btn pinkBtn\"\n                      aria-label=\"Delete selected contacts\"\n                      [disabled]=\"deletingContacts()\"\n                      (click)=\"deleteSelectedContacts()\"\n                    >\n                      <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i> Selected\n                    </button>\n                    }\n                  </div>\n\n                  <p\n                    *ngIf=\"statusMessage()\"\n                    class=\"home-config-status\"\n                    [class.error]=\"statusType() === 'error'\"\n                  >\n                    {{ statusMessage() }}\n                  </p>\n\n                  <div class=\"table-responsive table-shield-box\">\n                    @for (gridContext of [activeTab() + ':' +\n                    emailMarketingView()]; track gridContext) {\n                    <ejs-grid\n                      [sortSettings]=\"defaultDateSort()\"\n                      #grid\n                      class=\"campaign-sync-grid table table-striped table-bordered\"\n                      [dataSource]=\"rows()\"\n                      [allowSorting]=\"true\"\n                      [allowPaging]=\"true\"\n                      [pageSettings]=\"pageSettings\"\n                      [allowSelection]=\"activeTab() === 'contacts'\"\n                      [selectionSettings]=\"{ type: 'Multiple', checkboxOnly: true }\"\n                      [allowExcelExport]=\"activeTab() === 'contacts'\"\n                      (excelQueryCellInfo)=\"exportContactCell($event)\"\n                      [enableHover]=\"false\"\n                    >\n                      <e-columns>\n                        @if (activeTab() === 'contacts') {\n                        <e-column\n                          type=\"checkbox\"\n                          width=\"50\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        />\n                        }\n                        <e-column\n                          *ngFor=\"let column of columns()\"\n                          [field]=\"column.field\"\n                          [headerText]=\"column.header\"\n                          [width]=\"column.width\"\n                          [textAlign]=\"column.type === 'number' ? 'Right' : 'Left'\"\n                          [headerTextAlign]=\"column.type === 'number' ? 'Right' : 'Left'\"\n                          [sortComparer]=\"column.type === 'dateTime' ? compareGridDates(grid, column.field) : undefined\"\n                          clipMode=\"EllipsisWithTooltip\"\n                          [type]=\"column.type\"\n                          [format]=\"column.format\"\n                        ></e-column>\n                        <e-column\n                          headerText=\"Action\"\n                          width=\"150\"\n                          textAlign=\"Center\"\n                          headerTextAlign=\"Center\"\n                        >\n                          <ng-template #template let-data>\n                            <div class=\"campaign-row-actions web-grid-actions\">\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                *ngIf=\"activeTab() === 'contacts'\"\n                                title=\"Contact Notes\"\n                                aria-label=\"Contact Notes\"\n                                (click)=\"openChild(data, 'contact-notes')\"\n                              >\n                                <span\n                                  class=\"web-action-icon crm-action-note\"\n                                  aria-hidden=\"true\"\n                                ></span>\n                              </button>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Edit\"\n                                aria-label=\"Edit\"\n                                (click)=\"editRecord(data)\"\n                              >\n                                <i\n                                  class=\"bi bi-pencil-square\"\n                                  aria-hidden=\"true\"\n                                ></i>\n                              </button>\n                              <button\n                                ejs-button\n                                type=\"button\"\n                                title=\"Delete\"\n                                aria-label=\"Delete\"\n                                (click)=\"deleteRecord(data)\"\n                              >\n                                <i class=\"bi bi-trash2\" aria-hidden=\"true\"></i>\n                              </button>\n                            </div>\n                          </ng-template>\n                        </e-column>\n                      </e-columns>\n                    </ejs-grid>\n                    }\n                  </div>\n                </div>\n              </div>\n            </div>\n          </div>\n        </div>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, { grid: [{
            type: ViewChild,
            args: ["grid"]
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CrmManagementPage, { className: "CrmManagementPage", filePath: "src/app/features/crm/crm-management.page.ts", lineNumber: 104 }); })();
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
